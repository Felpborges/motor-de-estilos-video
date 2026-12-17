// Planos, câmera e transições. É aqui que mora o ritmo das referências:
//
//   · quase nenhum corte seco: toda troca de CENÁRIO é uma fusão de 6 a 9 quadros, com a câmera andando dos dois
//     lados e um leve clarão no meio;
//   · dentro do cenário não se corta: a câmera VIAJA de um enquadramento a outro em 6 a 33 quadros, com curva em
//     sino (acelera e freia);
//   · nenhum enquadramento fica parado: deriva linear de 3 a 12 % por segundo (aproxima ou afasta).
//
// Tudo é medido em QUADROS (30 por segundo), porque as cartelas da legenda e as palavras da voz também são.
//
// planos.json → { fps, frames, planos: [ {
//     id, f0,                      quadro em que o plano começa (o fim é o f0 do próximo)
//     cena, luz,                   nome do cenário e do estado de luz (lib/mundo.js › LUZ)
//     entrada: { tipo: "fusao" | "casada" | "clarao" | "corte", quadros: 7 },   clarao = salto de tempo ou lugar (8 q)
//     foco: { alvo: [x,y,z], abertura: 0.05 },      profundidade de campo (sem foco = tudo nítido, como nos gerais)
//     estacoes: [ {                enquadramentos dentro do plano, ligados por viagem de câmera
//        f: 0,                     quadro RELATIVO ao início do plano em que a câmera já está neste enquadramento
//        viagem: 12,               quadros da viagem que chega aqui (a 1ª estação não tem)
//        por: [ cam, ... ],        (opcional) enquadramentos por onde a viagem passa sem parar (contornar, subir, atravessar)
//        cam: { az, el, dist, alvo: [x,y,z], fov, rolo },
//        ate: { ... },             (opcional) para onde a câmera deriva até a próxima viagem ou o fim do plano
//        deriva: 6,                (se não houver `ate`) % por segundo: + aproxima, − afasta. Padrão: +5
//        curva: "sino" | "freia" | "acelera" | "linear"     curva da viagem (padrão: sino)
//     } ] } ] }
import { entreCameras, porCaminho } from './camera.js';

const CURVA = {
  sino: k => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2,
  freia: k => 1 - Math.pow(1 - k, 3),
  acelera: k => k * k * k,
  linear: k => k,
};
const cl = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);

export function prepararPlanos(doc) {
  const fps = doc.fps || 30, P = doc.planos;
  P.forEach((p, i) => {
    p.i = i; p.f1 = i + 1 < P.length ? P[i + 1].f0 : doc.frames;
    p.entrada = i === 0 ? { tipo: 'corte', quadros: 0 } : { tipo: 'fusao', quadros: p.entrada?.tipo === 'clarao' ? 8 : 7, ...(p.entrada || {}) };
    if (p.entrada.tipo === 'corte') p.entrada.quadros = 0;
    if (!p.estacoes || !p.estacoes.length) throw new Error(`plano ${p.id}: falta "estacoes"`);
    p.estacoes.forEach((e, k) => {
      e.f = e.f || 0; e.viagem = k === 0 ? 0 : (e.viagem ?? 12);
      if (k > 0 && e.f - e.viagem < p.estacoes[k - 1].f) throw new Error(`plano ${p.id}: a viagem da estação ${k} começa antes da estação anterior`);
    });
  });
  return { fps, frames: doc.frames, planos: P, cartelas: doc.cartelas || [], marcos: doc.marcos || {}, legenda: doc.legenda, relogio: doc.relogio || null };
}

// "relogio": a voz foi trocada depois da animação pronta (ferramentas/trocar_voz.py). Os pares [quadro novo, quadro
// antigo] marcam a mesma palavra nas duas vozes; esta função leva o quadro novo ao antigo por uma curva monótona e
// lisa (Fritsch-Carlson), para a ação escrita na voz antiga andar no compasso da nova sem tranco de velocidade.
export function criarRelogio(pares) {
  const X = pares.map(p => p[0]), Y = pares.map(p => p[1]), n = X.length;
  const h = [], d = [], m = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) { h.push(X[i + 1] - X[i]); d.push((Y[i + 1] - Y[i]) / h[i]); }
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) continue;
    const w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1];
    m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
  }
  return x => {
    if (x <= X[0]) return Y[0] + (x - X[0]) * m[0];
    if (x >= X[n - 1]) return Y[n - 1] + (x - X[n - 1]) * m[n - 1];
    let i = 0; while (x >= X[i + 1]) i++;
    const t = (x - X[i]) / h[i], t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * Y[i] + (t3 - 2 * t2 + t) * h[i] * m[i] + (-2 * t3 + 3 * t2) * Y[i + 1] + (t3 - t2) * h[i] * m[i + 1];
  };
}

// deriva de uma estação no instante q (quadros desde a estação; pode ser negativo ou passar do fim, durante a fusão)
function derivar(e, q, dur, fps) {
  if (e.ate) return entreCameras(e.cam, e.ate, q / Math.max(1, dur));     // extrapola de propósito: a câmera não para na fusão
  const taxa = (e.deriva ?? 5) / 100;                                       // fração por segundo
  return { ...e.cam, dist: e.cam.dist * Math.pow(1 - taxa, q / fps) };
}

// câmera do plano no quadro relativo q (float)
export function cameraDoPlano(p, q, fps = 30) {
  const E = p.estacoes, durPlano = p.f1 - p.f0;
  let k = 0; while (k + 1 < E.length && q >= E[k + 1].f - E[k + 1].viagem) k++;
  const e = E[k], fimDeriva = k + 1 < E.length ? E[k + 1].f - E[k + 1].viagem : durPlano;
  if (k > 0 && q < e.f) {                                                   // em viagem para a estação k
    const ant = E[k - 1], iniV = e.f - e.viagem;
    const sai = derivar(ant, iniV - ant.f, iniV - ant.f, fps);              // de onde a câmera parte (fim da deriva anterior)
    const u = (q - iniV) / e.viagem;
    const w = (CURVA[e.curva] || CURVA.sino)(cl(u));
    return e.por ? porCaminho([sai, ...e.por, e.cam], w) : entreCameras(sai, e.cam, w);      // `por`: pontos de passagem da viagem
  }
  return derivar(e, q - e.f, fimDeriva - e.f, fps);
}

// Que planos estão na tela no quadro f (float): { a, b, k } com k = 0..1 a parte de b já revelada. Sem fusão, só a.
export function emCena(planos, f) {
  let i = 0; while (i + 1 < planos.length && f >= planos[i + 1].f0) i++;
  const p = planos[i], prox = planos[i + 1];
  const nA = p.entrada.quadros, nB = prox ? prox.entrada.quadros : 0;
  // a fusão é centrada na fronteira: metade antes, metade depois
  if (i > 0 && nA > 0 && f < p.f0 + nA / 2) return { a: planos[i - 1], b: p, k: cl((f - (p.f0 - nA / 2)) / nA) };
  if (prox && nB > 0 && f >= prox.f0 - nB / 2) return { a: p, b: prox, k: cl((f - (prox.f0 - nB / 2)) / nB) };
  return { a: p, b: null, k: 0 };
}

// cartela da legenda no quadro f (inteiro). As cartelas são contíguas: nunca há quadro sem legenda.
export function cartelaEm(cartelas, f) {
  let lo = 0, hi = cartelas.length - 1, r = null;
  while (lo <= hi) { const m = (lo + hi) >> 1; if (cartelas[m].f0 <= f) { r = cartelas[m]; lo = m + 1; } else hi = m - 1; }
  return r;
}

// Momentos-chave para os cards de revisão: o meio de cada enquadramento (estação) de cada plano.
export function momentos(doc) {
  const out = [];
  for (const p of doc.planos) {
    p.estacoes.forEach((e, k) => {
      const fim = k + 1 < p.estacoes.length ? p.estacoes[k + 1].f - p.estacoes[k + 1].viagem : p.f1 - p.f0;
      const q = Math.round((e.f + fim) / 2);
      out.push({ id: `${p.id}${p.estacoes.length > 1 ? String.fromCharCode(97 + k) : ''}`, t: (p.f0 + q) / doc.fps, f: p.f0 + q });
    });
  }
  return out;
}
