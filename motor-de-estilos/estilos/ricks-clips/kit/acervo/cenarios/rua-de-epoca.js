// CENÁRIO DO ACERVO · rua-de-epoca — rua de cidade americana do século XIX (Chicago, 1861): chão de lama com sulcos e
// poças, calçada velha de tábuas sobre estacas, uma fileira de fachadas de tijolo e de madeira pintada (armazém,
// barbearia, selaria), a casinha de madeira de porta baixa, lampiões de gás, barris, o esgoto parado num poção e, se
// pedir, o HOTEL de tijolo de 5 andares no meio (porta de verdade que abre, janelas do 2º andar abertas com sala atrás
// para pôr hóspedes). Tem a "rua nova" (o aterro que sobe a rua até a faixa vermelha) e a estaca de nível com a faixa
// vermelha a 2,0 m (0,2 da calçada velha + 1,8 da subida). Origem: hotel-chicago.
// Rodada 3: poças com reflexo pintado e borda irregular de lama molhada; pedras do aterro sem contorno nem sombra
// deslocada; oitão da casinha fechado com tábuas; céu pintado (degradê e nuvens) num painel ao fundo; hóspede como sombra difusa (cabeça e ombros desfocados) atrás da vidraça das janelas pintadas; letreiro do hotel na platibanda (y HA + 1,15).
//
// Contrato: export default function (K, op = {}) → { grupo, p, base }; grupo SEM traço.
// op: {
//   hotel: true,                 // o hotel no meio (x −4,6 a 4,6); false = mais duas fachadas comuns no lugar
//   letreiro: 'HOTEL',           // texto do letreiro do topo
//   estacaX: 1.7,                // x da estaca de nível (z −1,4); null = sem estaca
//   lotado: true,                // as janelas pintadas dos andares de cima todas com um hóspede contra a luz (false = só algumas)
//   casinha: true,               // a casinha de madeira em x 11,9 (porta de casa da carroça; sobe no p04)
//   esgoto: true,                // o cano de esgoto e o poção esverdeado em x −9
// }
// p: hotel (grupo: suba com p.hotel.position.y), porta (comPivo: abre com p.abrir(k) 0..1, para fora), salaJanelas
//    (piso a 3,3 m atrás das janelas abertas do 2º andar, z −4,2: hóspedes em y 3,3), corredor (atrás da porta),
//    casinha (grupo: suba com position.y), estaca, fileira (fachadas vizinhas), calcadaVelha, bolhas (3 esferas do
//    esgoto), pocas, rua(h, xa, xb) = o aterro novo com topo em h entre xa e xb (h 0 esconde; h 2,0 = nível novo),
//    NIVEL (2,0: a faixa vermelha e a soleira depois da subida), SOLEIRA (0,2: a soleira antes), linhaNivel (a risca
//    vermelha de giz nas fachadas na altura NIVEL, fora do hotel; escondida no base()).
// base(): hotel e casinha no chão, porta fechada, rua nova escondida, bolhas paradas.
// Medidas: frente das fachadas em z −3; calçada velha de z −3 a −1,9 com topo em 0,2; a rua de lama vai de z −1,9 em
// diante. Porta do hotel 1,4 × 2,7 m em x 0; janelas abertas do 2º andar em x ±1,1 e ±3,3, de y 4,2 a 5,7.
// Enquadramentos que funcionaram: hotel inteiro em contra-plongée az 0, el −2, dist 26, alvo [0; 8; −3], fov 40;
// porta az 0, el 6, dist 5,5, alvo [0; 1,4; −3]; geral da rua em plongée az 25, el 26, dist 18, alvo [2; 1; 0];
// ao longo da rua (a cidade plana) az −70, el 6, dist 16, alvo [−8; 1,2; 0], fov 40.
// Luz: é exterior com céu (dia, nublado, entardecer, amanhecer, noite). As fachadas e o fundo reagem à luz (toon).
import { manchar, lapis, rnd } from '../../lib/oficina.js';

const FONTE = '"Montserrat", "Arial Black", sans-serif';
const ZF = -3, SOLEIRA = 0.2, NIVEL = 2.0;

// ---------------------------------------------------------------------------------- pinturas de fachada
function tijolos(g, w, h, { cor = '#9a4a32', escala = 1, semente = 1 } = {}) {
  g.fillStyle = '#6a3a2a'; g.fillRect(0, 0, w, h);
  const bh = 10 * escala, bw = 30 * escala;
  for (let r = 0, y = 0; y < h; r++, y += bh) for (let x = -((r % 2) * bw / 2); x < w; x += bw) {
    const k = rnd(r * 131 + x * 0.37 + semente);
    g.fillStyle = `hsl(${12 + k * 10}, ${42 + k * 12}%, ${30 + k * 10}%)`; g.fillRect(x + 1, y + 1, bw - 2, bh - 2);
  }
  manchar(g, w, h, { n: 120, forca: 0.06, semente, tam: 0.12, pinceladas: 60 });
  if (cor) { g.globalAlpha = 0.25; g.fillStyle = cor; g.fillRect(0, 0, w, h); g.globalAlpha = 1; }
}
function tabuasV(g, w, h, cor, semente = 1) {
  g.fillStyle = cor; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(30,18,10,.5)'; g.lineWidth = 3; const n = Math.round(w / 22);
  for (let i = 1; i < n; i++) lapis(g, i * w / n, 0, i * w / n, h, 1.5, i + semente);
  manchar(g, w, h, { n: 80, forca: 0.07, semente, tam: 0.14, pinceladas: 90 });
}
function janela(g, x, y, jw, jh, { luz = true, cortina = '#e9dcc0', silhueta = false, moldura = '#efe6d2', semente = 0 } = {}) {
  g.fillStyle = moldura; g.fillRect(x - jw * 0.12, y - jh * 0.1, jw * 1.24, jh * 1.18);
  const vid = g.createLinearGradient(0, y, 0, y + jh); if (luz) { vid.addColorStop(0, '#ffd98a'); vid.addColorStop(1, '#c9863a'); } else { vid.addColorStop(0, '#3b4a5e'); vid.addColorStop(1, '#1e2632'); }
  g.fillStyle = vid; g.fillRect(x, y, jw, jh);
  // a silhueta de um hóspede contra a luz: cabeça redonda (o mesmo desenho dos bonecos) e ombros, escura e nítida
  // rodada 4: o hóspede é uma SOMBRA DIFUSA atrás da vidraça (cabeça e ombros desfocados, morna), não um ícone chapado
  if (silhueta) { const cx = x + jw * (0.4 + rnd(semente) * 0.2); g.save(); g.filter = `blur(${Math.max(2, jw * 0.04)}px)`; g.fillStyle = 'rgba(78,32,14,.78)';
    g.beginPath(); g.arc(cx, y + jh * 0.45, jw * 0.2, 0, 7); g.fill(); g.beginPath(); g.ellipse(cx, y + jh * 1.0, jw * 0.32, jh * 0.34, 0, Math.PI, 0); g.fill(); g.restore(); }
  g.fillStyle = cortina; g.beginPath(); g.moveTo(x, y); g.lineTo(x + jw * 0.3, y); g.quadraticCurveTo(x + jw * 0.12, y + jh * 0.5, x + jw * 0.2, y + jh); g.lineTo(x, y + jh); g.fill();
  g.beginPath(); g.moveTo(x + jw, y); g.lineTo(x + jw * 0.7, y); g.quadraticCurveTo(x + jw * 0.88, y + jh * 0.5, x + jw * 0.8, y + jh); g.lineTo(x + jw, y + jh); g.fill();
  g.fillStyle = moldura; g.fillRect(x + jw * 0.47, y, jw * 0.06, jh); g.fillRect(x, y + jh * 0.48, jw, jh * 0.05);
  g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x - jw * 0.12, y + jh * 1.04, jw * 1.24, jh * 0.05);
}
function letreiro(g, txt, x, y, lw, lh, fundo = '#2f2a24', tinta = '#efe2bf') {
  g.fillStyle = fundo; g.fillRect(x, y, lw, lh); g.strokeStyle = tinta; g.lineWidth = lh * 0.06; g.strokeRect(x + lh * 0.1, y + lh * 0.1, lw - lh * 0.2, lh * 0.8);
  g.fillStyle = tinta; g.font = `900 ${lh * 0.5}px ${FONTE}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, x + lw / 2, y + lh * 0.55, lw * 0.86);
}

export default function ruaDeEpoca(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon, chao, painel } = mundo;
  const { rb, bx, cyl, sph, canvasTex, comPivo, torno } = formas;
  const grupo = new THREE.Group(), p = { NIVEL, SOLEIRA };
  const PXM = 110;                                                    // pixels de textura por metro nas fachadas

  // ------------------------------------------------------------------ chão de lama (sem semFundo: quem afunda some nele)
  const lama = chao('#5a4030', 200, { rep: 26, desenhar: (g, w, h) => {
    g.fillStyle = '#5e4232'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { const x = rnd(i) * w, y = rnd(i + 50) * h, r = w * (0.03 + rnd(i + 9) * 0.08); const d = g.createRadialGradient(x, y, 0, x, y, r); const c = rnd(i + 3) > 0.5 ? '40,26,16' : '120,92,66'; d.addColorStop(0, `rgba(${c},.45)`); d.addColorStop(1, `rgba(${c},0)`); g.fillStyle = d; g.beginPath(); g.ellipse(x, y, r, r * 0.6, rnd(i + 7) * 3, 0, 7); g.fill(); }
    manchar(g, w, h, { n: 160, forca: 0.1, semente: 31, tam: 0.12 });
    g.lineCap = 'round';
    for (let i = 0; i < 5; i++) { const y0 = h * (0.12 + i * 0.19); g.strokeStyle = 'rgba(32,20,12,.5)'; g.lineWidth = w * (0.01 + rnd(i) * 0.008); g.beginPath(); g.moveTo(0, y0); for (let x = 0; x <= w; x += w / 8) g.quadraticCurveTo(x + w / 16, y0 + (rnd(i * 9 + x) - 0.5) * h * 0.06, x + w / 8, y0 + (rnd(i * 13 + x) - 0.5) * h * 0.04); g.stroke();
      g.strokeStyle = 'rgba(160,130,100,.22)'; g.lineWidth = w * 0.004; g.beginPath(); g.moveTo(0, y0 + h * 0.012); for (let x = 0; x <= w; x += w / 8) g.quadraticCurveTo(x + w / 16, y0 + h * 0.012 + (rnd(i * 9 + x) - 0.5) * h * 0.06, x + w / 8, y0 + h * 0.012 + (rnd(i * 13 + x) - 0.5) * h * 0.04); g.stroke(); }
    for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(${rnd(i) > 0.5 ? '35,22,14' : '140,112,84'},.35)`; g.beginPath(); g.ellipse(rnd(i + 200) * w, rnd(i + 300) * h, w * 0.006, w * 0.004, 0, 0, 7); g.fill(); }
  } });
  grupo.add(lama);
  // poças (o céu refletido, cinza-azulado)
  p.pocas = new THREE.Group(); grupo.add(p.pocas);
  // rodada 3: a poça deixou de ser um polígono chapado: a água REFLETE (o céu claro ao fundo, faixas de brilho, o reflexo
  // escuro das fachadas e anéis de onda) e tem uma borda irregular de lama molhada por baixo (mais larga que a água)
  const texPoca = canvasTex(512, 320, (g, w, h) => {
    const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, '#a9b8c6'); d.addColorStop(0.55, '#7d8c9b'); d.addColorStop(1, '#55616e'); g.fillStyle = d; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(40,30,28,.35)'; for (let i = 0; i < 6; i++) { const x = w * (0.05 + i * 0.16 + rnd(i) * 0.05); g.fillRect(x, 0, w * (0.08 + rnd(i + 4) * 0.05), h * (0.32 + rnd(i + 8) * 0.25)); }
    g.strokeStyle = 'rgba(240,248,255,.32)'; g.lineCap = 'round'; for (let i = 0; i < 4; i++) { g.lineWidth = h * (0.025 + rnd(i + 20) * 0.02); g.beginPath(); const y = h * (0.45 + i * 0.12); g.moveTo(w * (0.18 + rnd(i) * 0.2), y); g.lineTo(w * (0.5 + rnd(i + 3) * 0.3), y - h * 0.04); g.stroke(); }
    g.strokeStyle = 'rgba(230,240,250,.16)'; g.lineWidth = h * 0.01; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(w * (0.3 + rnd(i + 40) * 0.4), h * (0.5 + rnd(i + 41) * 0.3), w * (0.05 + i * 0.04), h * (0.03 + i * 0.025), 0, 0, 7); g.stroke(); }
  }, { repetir: false });
  const matPoca = toon(0xffffff, { mapa: texPoca, emissivo: '#1c2026' }), matBorda = toon('#3a2617');
  const formaPoca = (r, s, esc, fase) => { const sh = new THREE.Shape(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, rr = esc * r * (1 + 0.22 * Math.sin(a * 3 + s) + 0.1 * Math.sin(a * 7 + s * 2) + fase * (0.09 * Math.sin(a * 11 + s * 5) + 0.06 * Math.sin(a * 17 + s))); if (i) sh.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * 0.6); else sh.moveTo(rr, 0); } return sh; };
  for (const [x, z, r, s] of [[-2.5, 1.2, 1.1, 1], [3.6, 2.8, 0.8, 2], [-6.5, 3.5, 1.3, 3], [8.6, 1.4, 1.0, 4], [1, 5.5, 1.4, 5], [-12, 1.6, 1.2, 6], [14, 3.2, 1.1, 7]]) {
    const geo = new THREE.ShapeGeometry(formaPoca(r, s, 1, 0)), uv = geo.attributes.uv, ps = geo.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, ps.getX(i) / (2.8 * r) + 0.5, ps.getY(i) / (1.7 * r) + 0.5);
    const m = new THREE.Mesh(geo, matPoca); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.014, z); m.receiveShadow = true; m.userData.semTraco = true; p.pocas.add(m);
    const b = new THREE.Mesh(new THREE.ShapeGeometry(formaPoca(r, s, 1.16, 1)), matBorda); b.rotation.x = -Math.PI / 2; b.position.set(x, 0.009, z); b.receiveShadow = true; b.userData.semTraco = true; p.pocas.add(b);
  }


  // ------------------------------------------------------------------ calçada velha de tábuas sobre estacas (z −3 a −1,9)
  const texTab = canvasTex(1024, 128, (g, w, h) => { g.fillStyle = '#8a6a4a'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(40,24,12,.6)'; g.lineWidth = 3; for (let i = 1; i < 40; i++) lapis(g, i * w / 40, 0, i * w / 40 + 2, h, 1, i); manchar(g, w, h, { n: 60, forca: 0.08, semente: 9, tam: 0.1, pinceladas: 40 }); });
  texTab.repeat.set(6, 1);
  const matTab = toon(0xffffff, { mapa: texTab }), matEst = toon('#4e3522');
  p.calcadaVelha = new THREE.Group(); grupo.add(p.calcadaVelha);
  p.calcadaVelha.add(rb(120, 0.07, 1.1, matTab, 0, SOLEIRA - 0.035, -2.45, 0.01));
  for (let x = -58; x <= 58; x += 2.4) p.calcadaVelha.add(rb(0.12, SOLEIRA, 0.12, matEst, x, SOLEIRA / 2 - 0.05, -1.95, 0.01));

  // ------------------------------------------------------------------ fachadas vizinhas (fileira)
  p.fileira = new THREE.Group(); grupo.add(p.fileira);
  const fachada = (cx, larg, alt, desenhar, corLado, { alvo = p.fileira, beiral = '#3a2a20' } = {}) => {
    const f = new THREE.Group();
    const frente = painel(larg, alt, desenhar, { px: Math.min(2048, Math.round(larg * PXM)), emissivo: false });
    frente.position.set(0, alt / 2, 0.01); frente.receiveShadow = true; f.add(frente);
    f.add(bx(-larg / 2, larg / 2, 0, alt, -6, 0, toon(corLado)));
    f.add(rb(larg + 0.3, 0.3, 0.5, toon(beiral), 0, alt + 0.05, 0.12, 0.02));
    f.position.set(cx, 0, ZF); alvo.add(f); return f;
  };
  const casaMadeira = (cor, nome, andares = 2, semente = 1, corLetreiro = '#2f2a24') => (g, w, h) => {
    tabuasV(g, w, h, cor, semente); const m = w / 4.6;
    for (let a = 0; a < andares; a++) { const y = h - m * (1.3 + a * 3.2) - m * 1.6; for (const k of [0.18, 0.6]) janela(g, w * k, y, m * 0.9, m * 1.5, { luz: (a + semente) % 2 === 0, semente: semente + a, cortina: '#d8cdb0' }); }
    g.fillStyle = '#3a2618'; g.fillRect(w * 0.42, h - m * 2.4, m * 1.1, m * 2.4); g.fillStyle = 'rgba(255,220,150,.25)'; g.fillRect(w * 0.44, h - m * 2.3, m * 0.4, m * 1.0);
    if (nome) letreiro(g, nome, w * 0.12, h - m * (andares * 3.2 + 0.7), w * 0.76, m * 0.75, corLetreiro);
  };
  const casaTijolo = (andares = 3, semente = 1, nome = null) => (g, w, h) => {
    tijolos(g, w, h, { semente }); const m = w / 4.6;
    for (let a = 0; a < andares; a++) { const y = h - m * (1.6 + a * 3) - m * 1.5; for (const k of [0.12, 0.42, 0.72]) janela(g, w * k, y, m * 0.8, m * 1.4, { luz: rnd(a + k * 7 + semente) > 0.5, semente: a + semente }); }
    g.fillStyle = '#2e1e16'; g.fillRect(w * 0.43, h - m * 2.5, m * 1.0, m * 2.5);
    if (nome) letreiro(g, nome, w * 0.15, h - m * (andares * 3 + 1.0), w * 0.7, m * 0.7, '#e9dfc6', '#2f2a24');
  };
  // esquerda
  fachada(-7.2, 4.6, 8.4, casaMadeira('#6f8a7a', 'ARMAZÉM', 2, 2), '#4e6256');
  fachada(-11.6, 4.2, 10.5, casaTijolo(3, 5), '#5a3226');
  fachada(-16, 4.6, 7.6, casaMadeira('#b08a4a', 'SELARIA', 2, 3), '#7a5e32');
  fachada(-20.5, 4.4, 11, casaTijolo(3, 8), '#4e3024');
  for (let i = 0; i < 9; i++) { const x = -25.2 - i * 4.6, alt = 6.5 + rnd(i + 40) * 5; fachada(x, 4.6, alt, i % 2 ? casaTijolo(Math.floor(alt / 3.3), 11 + i) : casaMadeira(['#8a7a5a', '#7a8a9a', '#9a6a52'][i % 3], null, 2, 12 + i), '#4a3a2e'); }
  // direita
  fachada(7.2, 4.6, 9.2, casaMadeira('#a65a3a', 'BARBEARIA', 2, 4), '#7a4028');
  fachada(16.4, 4.6, 10, casaTijolo(3, 9, 'BANCO'), '#5a3226');
  for (let i = 0; i < 6; i++) { const x = 21 + i * 4.6, alt = 6 + rnd(i + 60) * 5; fachada(x, 4.6, alt, i % 2 ? casaMadeira(['#7a8a6a', '#9a7a5a'][i % 2], null, 2, 20 + i) : casaTijolo(Math.floor(alt / 3.3), 21 + i), '#4a3a2e'); }

  // a casinha de madeira (porta de casa ao nível da lama; sobe inteira no p04)
  p.casinha = new THREE.Group(); grupo.add(p.casinha);
  if (op.casinha !== false) {
    fachada(11.9, 4.4, 5.6, (g, w, h) => {
      tabuasV(g, w, h, '#c9b48a', 7); const m = w / 4.4;
      janela(g, w * 0.08, h - m * 3.6, m * 1.0, m * 1.3, { luz: false, cortina: '#b8463a', moldura: '#f4ecd8' }); janela(g, w * 0.68, h - m * 3.6, m * 1.0, m * 1.3, { luz: false, cortina: '#b8463a', moldura: '#f4ecd8' });
      g.fillStyle = '#f4ecd8'; g.fillRect(w * 0.37, h - m * 2.5, m * 1.15, m * 2.5); g.fillStyle = '#6a3a24'; g.fillRect(w * 0.39, h - m * 2.42, m * 0.95, m * 2.42);
      g.strokeStyle = 'rgba(30,15,8,.6)'; g.lineWidth = 4; g.strokeRect(w * 0.42, h - m * 2.25, m * 0.36, m * 0.9); g.strokeRect(w * 0.54, h - m * 2.25, m * 0.36, m * 0.9); g.strokeRect(w * 0.42, h - m * 1.2, m * 0.36, m * 0.95); g.strokeRect(w * 0.54, h - m * 1.2, m * 0.36, m * 0.95);
      g.fillStyle = '#d9b03a'; g.beginPath(); g.arc(w * 0.6, h - m * 1.3, m * 0.05, 0, 7); g.fill();
    }, '#8a7a5a', { alvo: p.casinha, beiral: '#5a3a28' });
    // telhado de duas águas
    const tel = toon('#5a3a2a'); for (const s of [-1, 1]) { const t = rb(2.6, 0.12, 6.4, tel, 11.9 + s * 1.1, 6.3, -6, 0.02); t.rotation.z = -s * 0.62; p.casinha.add(t); }
    p.casinha.add(rb(0.9, 0.12, 0.5, toon('#7a5a3a'), 11.9, 0.06, -2.75, 0.01));
    // o oitão (rodada 4): o triângulo entre a fachada e as duas águas, fechado com tábuas verticais e com traço (antes o céu
    // aparecia entre os dois pranchões do telhado)
    { const sh = new THREE.Shape(); sh.moveTo(-2.25, 0); sh.lineTo(2.25, 0); sh.lineTo(0, 1.5); sh.lineTo(-2.25, 0);
      const texO = canvasTex(512, 192, (g, w, h) => { tabuasV(g, w, h, '#b9a27a', 11); g.fillStyle = '#5a3a28'; g.beginPath(); g.arc(w / 2, h * 0.55, h * 0.13, 0, 7); g.fill(); g.strokeStyle = '#efe6d2'; g.lineWidth = 6; g.stroke(); }, { repetir: false });
      const geo = new THREE.ShapeGeometry(sh), uv = geo.attributes.uv, ps = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, ps.getX(i) / 4.5 + 0.5, ps.getY(i) / 1.5);
      const o = new THREE.Mesh(geo, toon(0xffffff, { mapa: texO })); o.position.set(11.9, 5.58, ZF + 0.02); p.casinha.add(o);
      const o2 = o.clone(); o2.position.z = ZF - 6.2; o2.rotation.y = Math.PI; p.casinha.add(o2); }
  }
  // o céu pintado (rodada 4: o fundo era azul chapado): degradê do zênite para o horizonte claro, nuvens em pinceladas
  { const ceu = painel(160, 46, (g, w, h) => { const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, '#3f78bf'); d.addColorStop(0.55, '#7fb0dc'); d.addColorStop(1, '#d9e8ef'); g.fillStyle = d; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) { const x = rnd(i + 900) * w, y = h * (0.15 + rnd(i + 950) * 0.55), r = w * (0.02 + rnd(i + 990) * 0.04); const n = g.createRadialGradient(x, y, 0, x, y, r); n.addColorStop(0, 'rgba(255,255,255,.55)'); n.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = n; g.beginPath(); g.ellipse(x, y, r * 2.2, r * 0.7, 0, 0, 7); g.fill(); }
      manchar(g, w, h, { n: 40, forca: 0.04, semente: 77, tam: 0.25 }); }, { px: 2048 });
    ceu.position.set(0, 21, -34); ceu.material.fog = false; grupo.add(ceu); }

  // ------------------------------------------------------------------ o hotel
  p.hotel = new THREE.Group(); grupo.add(p.hotel);
  const HL = 9.2, HA = 16, JAN = [-3.3, -1.1, 1.1, 3.3];
  if (op.hotel !== false) {
    const W = 1024, H = Math.round(W * HA / HL), mx = W / HL;
    const X = x => (x + HL / 2) * mx, Y = y => H - y * mx;
    const tex = canvasTex(W, H, (g, w, h) => {
      tijolos(g, w, h, { semente: 3, escala: 1.15 });
      g.fillStyle = '#d9c9a4';                                            // pedra: cunhais, faixas de andar, base
      for (const s of [0, 1]) for (let y = 0; y < HA; y += 0.7) g.fillRect(s ? X(HL / 2) - mx * 0.5 : 0, Y(y + 0.35), mx * 0.5, mx * 0.33);
      for (const y of [3.4, 6.6, 9.8, 13]) { g.fillRect(0, Y(y + 0.22), w, mx * 0.22); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, Y(y), w, mx * 0.06); g.fillStyle = '#d9c9a4'; }
      g.fillRect(0, Y(0.9), w, mx * 0.9);
      manchar(g, w, h, { n: 40, forca: 0.05, semente: 8, tam: 0.2 });
      // térreo: duas vitrines grandes ao lado da porta
      for (const s of [-1, 1]) janela(g, X(s * 2.6) - mx * 0.9, Y(3.0), mx * 1.8, mx * 1.9, { luz: true, cortina: '#c9a86a', moldura: '#3a2a20' });
      // 3º, 4º e 5º andares: janelas pintadas, algumas com gente
      for (const [a, y] of [[3, 7.4], [4, 10.6], [5, 13.8]]) for (const x of JAN) janela(g, X(x) - mx * 0.5, Y(y + 1.5), mx * 1.0, mx * 1.5, { luz: true, silhueta: op.lotado !== false || rnd(a * 7 + x) > 0.45, semente: a * 3 + x, cortina: '#efe2c4' });
      // os buracos: porta e janelas abertas do 2º andar
      g.clearRect(X(-0.7), Y(SOLEIRA + 2.7), mx * 1.4, mx * 2.7);
      for (const x of JAN) g.clearRect(X(x) - mx * 0.5, Y(5.7), mx * 1.0, mx * 1.5);
    }, { repetir: false });
    const mat = toon(0xffffff, { mapa: tex }); mat.alphaTest = 0.5; mat.transparent = false;
    const frente = new THREE.Mesh(new THREE.PlaneGeometry(HL, HA), mat); frente.position.set(0, HA / 2, ZF + 0.01); frente.receiveShadow = true; frente.userData.semTraco = true; p.hotel.add(frente);
    // corpo (laterais, fundo, laje) e os relevos que dão volume
    const tij = toon('#7a3a2a'), pedra = toon('#d9c9a4'), escuro = toon('#2a1a14');
    p.hotel.add(bx(-HL / 2, -HL / 2 + 0.3, 0, HA, -14, ZF, tij), bx(HL / 2 - 0.3, HL / 2, 0, HA, -14, ZF, tij), bx(-HL / 2, HL / 2, 0, HA, -14, -13.7, tij));
    p.hotel.add(rb(HL + 0.6, 0.5, 0.7, pedra, 0, HA + 0.1, ZF + 0.15, 0.03));
    for (const y of [3.4, 6.6, 9.8, 13]) p.hotel.add(rb(HL + 0.2, 0.18, 0.22, pedra, 0, y + 0.11, ZF + 0.1, 0.02));
    // moldura das janelas abertas e da porta
    const branco = toon('#efe6d2');
    for (const x of JAN) { p.hotel.add(rb(1.2, 0.12, 0.3, branco, x, 4.14, ZF + 0.1, 0.02), rb(1.2, 0.12, 0.16, branco, x, 5.76, ZF + 0.06, 0.02), rb(0.1, 1.6, 0.14, branco, x - 0.55, 4.95, ZF + 0.06, 0.01), rb(0.1, 1.6, 0.14, branco, x + 0.55, 4.95, ZF + 0.06, 0.01)); }
    p.hotel.add(rb(0.22, 3.1, 0.3, pedra, -0.86, SOLEIRA + 1.45, ZF + 0.12, 0.02), rb(0.22, 3.1, 0.3, pedra, 0.86, SOLEIRA + 1.45, ZF + 0.12, 0.02), rb(2.1, 0.3, 0.34, pedra, 0, SOLEIRA + 2.95, ZF + 0.14, 0.02));
    // sala atrás das janelas abertas (piso a 3,3 m, parede de papel de parede iluminada)
    p.salaJanelas = new THREE.Group(); p.hotel.add(p.salaJanelas);
    const pap = painel(HL - 0.6, 3.2, (g, w, h) => { g.fillStyle = '#e8c99a'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(170,70,50,.35)'; g.lineWidth = w * 0.006; for (let i = 0; i < 30; i++) lapis(g, i * w / 30, 0, i * w / 30, h, 2, i); manchar(g, w, h, { n: 40, forca: 0.06, semente: 2, tam: 0.2 }); const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, 'rgba(60,30,10,.35)'); d.addColorStop(0.5, 'rgba(0,0,0,0)'); g.fillStyle = d; g.fillRect(0, 0, w, h); }, { px: 1024 });
    pap.position.set(0, 3.3 + 1.6, -5.2); p.salaJanelas.add(pap);
    p.salaJanelas.add(bx(-HL / 2 + 0.3, HL / 2 - 0.3, 3.1, 3.3, -5.3, ZF, toon('#6a4a30')), bx(-HL / 2 + 0.3, HL / 2 - 0.3, 6.4, 6.6, -5.3, ZF, toon('#3a2a20')));
    p.salaJanelas.add(bx(-HL / 2 + 0.3, HL / 2 - 0.3, 0, 3.1, -3.3, ZF - 0.01, escuro));       // tapa o térreo por dentro
    // corredor atrás da porta (saguão morno: escada e luz)
    p.corredor = new THREE.Group(); p.hotel.add(p.corredor);
    const sag = painel(2.4, 3.1, (g, w, h) => { const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, '#d89a5a'); d.addColorStop(1, '#7a4a2a'); g.fillStyle = d; g.fillRect(0, 0, w, h);
      g.fillStyle = '#8a5430'; for (let i = 0; i < 8; i++) g.fillRect(w * (0.5 + i * 0.05), h * (0.9 - i * 0.09), w * 0.5, h * 0.09); g.fillStyle = 'rgba(255,236,180,.7)'; g.beginPath(); g.arc(w * 0.3, h * 0.25, w * 0.16, 0, 7); g.fill(); manchar(g, w, h, { n: 30, forca: 0.06, semente: 6, tam: 0.2 }); }, { px: 512 });
    sag.position.set(0, SOLEIRA + 1.55, -5.4); p.corredor.add(sag);
    p.corredor.add(bx(-1.2, 1.2, 0, SOLEIRA, -5.5, ZF, toon('#6a4428')), bx(-1.2, -1.1, 0, 3.4, -5.5, ZF, escuro), bx(1.1, 1.2, 0, 3.4, -5.5, ZF, escuro), bx(-1.2, 1.2, 3.1, 3.4, -5.5, ZF, escuro));
    // a porta (abre para fora, para a calçada): dobradiça no lado esquerdo
    const texPorta = canvasTex(256, 512, (g, w, h) => { g.fillStyle = '#5a2e1a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a140a'; g.lineWidth = 8; g.strokeRect(w * 0.12, h * 0.08, w * 0.76, h * 0.36); g.strokeRect(w * 0.12, h * 0.52, w * 0.76, h * 0.4); g.fillStyle = '#ffd98a'; g.fillRect(w * 0.2, h * 0.12, w * 0.6, h * 0.25); g.strokeStyle = '#5a2e1a'; g.beginPath(); g.moveTo(w * 0.5, h * 0.12); g.lineTo(w * 0.5, h * 0.37); g.stroke(); manchar(g, w, h, { n: 20, forca: 0.06, semente: 3, tam: 0.2 }); g.fillStyle = '#d9b03a'; g.beginPath(); g.arc(w * 0.82, h * 0.52, w * 0.05, 0, 7); g.fill(); }, { repetir: false });
    const folha = rb(1.38, 2.68, 0.08, toon(0xffffff, { mapa: texPorta }), 0.69, 1.34, 0, 0.01);
    p.porta = comPivo(folha, new THREE.Vector3(0, 0, 0)); p.porta.position.set(-0.69, SOLEIRA + 0.01, ZF - 0.02); p.hotel.add(p.porta);
    p.abrir = k => { p.porta.rotation.y = -k * 1.75; };
    // letreiro
    const placa = painel(6.4, 1.3, (g, w, h) => { g.fillStyle = '#6e1f22'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e9c46a'; g.lineWidth = h * 0.05; g.strokeRect(h * 0.08, h * 0.08, w - h * 0.16, h * 0.84); g.fillStyle = '#f4e6c0'; g.font = `900 ${h * 0.62}px ${FONTE}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(op.letreiro || 'HOTEL', w / 2, h * 0.56, w * 0.9); }, { px: 1024, emissivo: false });
    placa.position.set(0, HA + 1.15, ZF + 0.2); p.hotel.add(placa); p.hotel.add(rb(6.6, 1.5, 0.12, toon('#3a1a14'), 0, HA + 1.15, ZF + 0.12, 0.02));      // na platibanda, acima do último andar (rodada 3: cortava as janelas)
    for (const s2 of [-1, 1]) p.hotel.add(rb(0.14, 0.6, 0.14, toon('#3a1a14'), s2 * 2.6, HA + 0.35, ZF + 0.14, 0.01));       // os pés da placa
    // lampiões de gás na frente do hotel
  } else {
    fachada(-2.3, 4.6, 9, casaTijolo(3, 30), '#5a3226'); fachada(2.3, 4.6, 8, casaMadeira('#8a9a7a', null, 2, 31), '#5a6a4a');
  }

  // ------------------------------------------------------------------ objetos de rua
  const ferro = toon('#26282e'), vidro = toon('#ffe7a8', { emissivo: '#5a4010' });
  const lampiao = (x, z) => { const l = new THREE.Group(); l.add(cyl(0.06, 0.08, 3.2, ferro, 0, 1.6, 0, 10)); l.add(rb(0.3, 0.42, 0.3, vidro, 0, 3.45, 0, 0.03)); l.add(cyl(0.02, 0.2, 0.16, ferro, 0, 3.74, 0, 8)); l.position.set(x, 0, z); grupo.add(l); return l; };
  lampiao(-5.1, -1.75); lampiao(5.1, -1.75); lampiao(-14, -1.75); lampiao(14.2, -1.75);
  const barril = (x, z, r = 0) => { const b = torno([[0.001, 0], [0.26, 0], [0.31, 0.35], [0.26, 0.72], [0.001, 0.72]], toon('#7a5030'), 20); b.position.set(x, 0, z); b.rotation.y = r; grupo.add(b); for (const y of [0.12, 0.6]) grupo.add(cyl(0.29, 0.29, 0.04, ferro, x, y, z, 20)); };
  barril(-4.0, -1.4); barril(-3.4, -1.55, 1); barril(9.7, -1.4); barril(-8.8, -1.4, 2);
  for (const [x, z, s] of [[-17, -1.5, 0.6], [4.0, -1.45, 0.55], [17.5, -1.5, 0.7]]) grupo.add(rb(s, s, s, toon('#a07a4a'), x, s / 2, z, 0.02));
  // trave de amarrar cavalo
  grupo.add(rb(2.4, 0.1, 0.1, toon('#5a3a22'), -9.5, 1.0, -1.2, 0.01), rb(0.12, 1.0, 0.12, toon('#5a3a22'), -10.6, 0.5, -1.2, 0.01), rb(0.12, 1.0, 0.12, toon('#5a3a22'), -8.4, 0.5, -1.2, 0.01));

  // ------------------------------------------------------------------ o esgoto parado (cano de madeira e poção verde)
  p.bolhas = [];
  if (op.esgoto !== false) {
    // o cano de barro: textura de barro com manchas, limo verde embaixo, duas cintas de ferro e a boca escura em degradê
    const texCano = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#9a7452'; g.fillRect(0, 0, w, h); manchar(g, w, h, { n: 70, forca: 0.1, semente: 12, tam: 0.15, pinceladas: 90 });
      const d = g.createLinearGradient(0, 0, w, 0); for (const [o, c] of [[0, 'rgba(40,60,20,.7)'], [0.12, 'rgba(70,90,40,.3)'], [0.3, 'rgba(0,0,0,0)'], [0.7, 'rgba(0,0,0,0)'], [0.88, 'rgba(70,90,40,.3)'], [1, 'rgba(40,60,20,.7)']]) d.addColorStop(o, c); g.fillStyle = d; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(60,36,20,.45)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) lapis(g, rnd(i) * w, rnd(i + 3) * h * 0.6, rnd(i) * w + 40, rnd(i + 3) * h * 0.6 + 20, 3, i); });
    const cano = cyl(0.27, 0.27, 1.1, toon(0xffffff, { mapa: texCano }), -6.0, 0.2, -1.5, 28); cano.rotation.x = Math.PI / 2; grupo.add(cano);
    for (const z of [-1.75, -1.05]) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.025, 8, 28), toon('#3a3430')); c.position.set(-6.0, 0.2, z); grupo.add(c); }
    const texBoca = canvasTex(128, 128, (g, w, h) => { const d = g.createRadialGradient(w * 0.5, h * 0.45, 0, w / 2, h / 2, w / 2); d.addColorStop(0, '#000000'); d.addColorStop(0.6, '#120a04'); d.addColorStop(0.85, '#3a2414'); d.addColorStop(1, '#5a3a22'); g.fillStyle = d; g.fillRect(0, 0, w, h); }, { repetir: false });
    const boca = new THREE.Mesh(new THREE.CircleGeometry(0.24, 28), toon(0xffffff, { mapa: texBoca })); boca.position.set(-6.0, 0.2, -0.94); boca.userData.semTraco = true; grupo.add(boca);
    // o fio de esgoto escorrendo da boca para o poção (fita curva, verde-escuro)
    const curva = new THREE.CatmullRomCurve3([new THREE.Vector3(-6.0, 0.06, -0.95), new THREE.Vector3(-6.02, 0.03, -0.8), new THREE.Vector3(-6.05, 0.018, -0.55)]);
    const fio = new THREE.Mesh(new THREE.TubeGeometry(curva, 12, 0.05, 6, false), toon('#4e6a2a', { emissivo: '#10160a' })); fio.scale.y = 0.5; fio.userData.semTraco = true; grupo.add(fio);
    // o poção: forma irregular com degradê (centro escuro, borda de espuma clara), manchas de limo e reflexos
    const texEsg = canvasTex(512, 512, (g, w, h) => {
      const d = g.createRadialGradient(w * 0.48, h * 0.5, 0, w / 2, h / 2, w * 0.5); d.addColorStop(0, '#34421a'); d.addColorStop(0.6, '#4e6026'); d.addColorStop(0.85, '#7a8a3e'); d.addColorStop(1, '#a4a866'); g.fillStyle = d; g.fillRect(0, 0, w, h);
      manchar(g, w, h, { n: 40, forca: 0.08, semente: 5, tam: 0.18, pinceladas: 40 });
      for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${rnd(i) > 0.5 ? '150,160,80' : '40,50,16'},.5)`; g.beginPath(); g.ellipse(rnd(i + 20) * w, rnd(i + 40) * h, 6 + rnd(i) * 22, 4 + rnd(i + 1) * 10, rnd(i + 2) * 3, 0, 7); g.fill(); }
      g.strokeStyle = 'rgba(255,255,230,.55)'; g.lineWidth = 6; g.lineCap = 'round'; for (const [x, y, l] of [[0.32, 0.36, 0.16], [0.6, 0.62, 0.1], [0.45, 0.7, 0.07]]) { g.beginPath(); g.moveTo(w * x, h * y); g.lineTo(w * (x + l), h * (y - l * 0.3)); g.stroke(); }
    }, { repetir: false });
    texEsg.repeat.set(0.5, 0.5 / 0.7); texEsg.offset.set(0.5, 0.5); texEsg.wrapS = texEsg.wrapT = THREE.ClampToEdgeWrapping;
    const sh = new THREE.Shape(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, rr = 1.0 * (1 + 0.2 * Math.sin(a * 3 + 1) + 0.08 * Math.sin(a * 8)); if (i) sh.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * 0.7); else sh.moveTo(rr, 0); }
    const esg = new THREE.Mesh(new THREE.ShapeGeometry(sh), toon(0xffffff, { mapa: texEsg, emissivo: '#0a0e04' })); esg.rotation.x = -Math.PI / 2; esg.position.set(-6.0, 0.014, -0.25); esg.userData.semTraco = true; grupo.add(esg);
    // a borda do poção: um contorno de lama mais escura, levemente alto (lê como poça funda)
    const borda = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sh.getPoints(40).map(v => new THREE.Vector3(v.x * 1.02, 0, -v.y * 1.02)), true), 80, 0.035, 6, true), toon('#3a2618')); borda.scale.y = 0.5; borda.position.set(-6.0, 0.016, -0.25); grupo.add(borda);
    const mb = toon('#8e9c52', { emissivo: '#121806' }); for (let i = 0; i < 4; i++) { const b = sph(0.035 + (i % 3) * 0.012, mb, -6.35 + i * 0.28, 0.02, -0.15 + (i % 2) * 0.32, 14); grupo.add(b); p.bolhas.push(b); }
  }

  // ------------------------------------------------------------------ a estaca de nível (a faixa vermelha = o nível novo)
  p.estaca = new THREE.Group(); grupo.add(p.estaca);
  if (op.estacaX !== null) {
    const texE = canvasTex(64, 512, (g, w, h) => { g.fillStyle = '#c9a874'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1a10'; for (let i = 1; i < 10; i++) g.fillRect(0, h - i * h / 10 * (1 / 1.3), w * (i % 2 ? 0.4 : 0.8), 4); manchar(g, w, h, { n: 10, forca: 0.08, semente: 2, tam: 0.4 }); }, { repetir: false });
    p.estaca.add(rb(0.13, 2.6, 0.13, toon(0xffffff, { mapa: texE }), 0, 1.3, 0, 0.01));
    const verm = toon('#d8362a', { emissivo: '#3a0804' });
    p.faixa = rb(0.17, 0.12, 0.17, verm, 0, NIVEL, 0, 0.01); p.estaca.add(p.faixa);
    p.estaca.add(rb(0.5, 0.05, 0.05, verm, 0.22, NIVEL, 0, 0.01));                 // a "seta" de nível para o lado da porta
    p.estaca.position.set(op.estacaX ?? 1.7, 0, -1.4);
  }

  // ------------------------------------------------------------------ a linha de nível (cor-código) pintada nas fachadas
  // uma risca vermelha de giz na altura NIVEL ao longo das fachadas: a meta do aterro. p.linhaNivel (escondida no base()).
  p.linhaNivel = new THREE.Group(); grupo.add(p.linhaNivel);
  { const verm = toon('#d8362a', { emissivo: '#3a0804' }); for (const [xa, xb] of [[-30, -4.7], [4.7, 30]]) p.linhaNivel.add(rb(xb - xa, 0.09, 0.03, verm, (xa + xb) / 2, NIVEL, ZF + 0.06, 0.005)); }
  // ------------------------------------------------------------------ a rua nova (aterro de pedrisco com muro de tábuas)
  // o topo do aterro: terra batida clara com manchas grandes, sulcos de roda, pedrisco esparso e umas pedras maiores
  // (rodada 2: o pedrisco uniforme lia "chapado")
  const texTopo = canvasTex(1024, 1024, (g, w, h) => {
    g.fillStyle = '#b09468'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { const x = rnd(i + 70) * w, y = rnd(i + 90) * h, r = w * (0.05 + rnd(i + 11) * 0.12), c = rnd(i + 5) > 0.5 ? '120,92,60' : '210,186,140'; const d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, `rgba(${c},.45)`); d.addColorStop(1, `rgba(${c},0)`); g.fillStyle = d; g.beginPath(); g.ellipse(x, y, r, r * 0.6, rnd(i) * 3, 0, 7); g.fill(); }
    manchar(g, w, h, { n: 120, forca: 0.08, semente: 4, tam: 0.14, pinceladas: 160 });
    g.lineCap = 'round'; for (const y0 of [0.3, 0.38, 0.68, 0.76]) { g.strokeStyle = 'rgba(90,64,40,.35)'; g.lineWidth = w * 0.012; g.beginPath(); g.moveTo(0, h * y0); for (let x = 0; x <= w; x += w / 8) g.lineTo(x, h * y0 + (rnd(x + y0 * 99) - 0.5) * h * 0.02); g.stroke(); }
    for (let i = 0; i < 380; i++) { g.fillStyle = `hsl(30, ${12 + rnd(i) * 10}%, ${38 + rnd(i + 1) * 30}%)`; g.beginPath(); g.ellipse(rnd(i + 3) * w, rnd(i + 7) * h, 3 + rnd(i + 2) * 5, 2 + rnd(i + 5) * 4, rnd(i) * 3, 0, 7); g.fill(); }
    // as pedras maiores: seixo pintado (luz em cima, sombra DENTRO da pedra, sem contorno e sem sombra deslocada; a sombra
    // deslocada esticada pelo repeat lia como oval com "rabicho" — rodada 3)
    for (let i = 0; i < 26; i++) { const x = rnd(i + 500) * w, y = rnd(i + 600) * h, r = 6 + rnd(i + 700) * 8, l = 50 + rnd(i) * 16;
      const d = g.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r * 1.05); d.addColorStop(0, `hsl(30, 16%, ${l + 14}%)`); d.addColorStop(0.7, `hsl(28, 14%, ${l}%)`); d.addColorStop(1, `hsl(26, 16%, ${l - 18}%)`);
      g.fillStyle = d; g.beginPath(); for (let k = 0; k <= 9; k++) { const a = k / 9 * Math.PI * 2, rr = r * (0.85 + 0.2 * rnd(i * 13 + k)); k ? g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.8) : g.moveTo(x + rr, y); } g.closePath(); g.fill(); }
  });
  texTopo.repeat.set(14, 5);
  const texMuro = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#7a5a3a'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(30,18,8,.6)'; g.lineWidth = 6; for (let i = 1; i < 5; i++) lapis(g, 0, h * i / 5, w, h * i / 5, 2, i); for (let i = 1; i < 8; i++) lapis(g, i * w / 8, 0, i * w / 8, h, 2, i + 9); manchar(g, w, h, { n: 20, forca: 0.08, semente: 2, tam: 0.2 }); });
  texMuro.repeat.set(12, 1);
  const texCalc = texTab.clone(); texCalc.repeat.set(30, 1); texCalc.needsUpdate = true;
  const matTopo = toon(0xffffff, { mapa: texTopo }), matMuro = toon(0xffffff, { mapa: texMuro }), matCalc = toon(0xffffff, { mapa: texCalc });
  const geoRua = new THREE.BoxGeometry(1, 1, 40); geoRua.translate(0.5, 0.5, 20);
  p.ruaNova = new THREE.Mesh(geoRua, [matMuro, matMuro, matTopo, matMuro, matMuro, matMuro]); p.ruaNova.receiveShadow = true; p.ruaNova.castShadow = true; grupo.add(p.ruaNova);
  const geoCalc = new THREE.BoxGeometry(1, 1, 1.1); geoCalc.translate(0.5, 0.5, 0.55);
  p.calcadaNova = new THREE.Mesh(geoCalc, [matMuro, matMuro, matCalc, matMuro, matMuro, matMuro]); p.calcadaNova.receiveShadow = true; grupo.add(p.calcadaNova);
  p.rua = (h, xa = -60, xb = 60) => {
    const vis = h > 0.01; p.ruaNova.visible = p.calcadaNova.visible = vis; if (!vis) return;
    p.ruaNova.position.set(xa, 0, -1.9); p.ruaNova.scale.set(xb - xa, h, 1);
    p.calcadaNova.position.set(xa, 0, -3.0); p.calcadaNova.scale.set(xb - xa, h, 1);
  };

  // ------------------------------------------------------------------ fundo: a cidade plana até o horizonte
  const horizonte = painel(200, 22, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    for (const [cor, base, alt, n, s] of [['#8a8f9e', 0.86, 0.22, 70, 1], ['#6f7484', 0.9, 0.16, 50, 2]]) { g.fillStyle = cor; let x = 0; let i = 0; while (x < w) { const bw = w / n * (0.6 + rnd(i + s * 50)), bh = h * alt * (0.3 + rnd(i + s * 90)); g.fillRect(x, h * base - bh, bw, bh + h * 0.2); if (rnd(i + 3) > 0.93) g.fillRect(x + bw * 0.4, h * base - bh - h * 0.2, bw * 0.2, h * 0.2); x += bw; i++; } }
    g.fillStyle = '#7d8292'; g.fillRect(0, h * 0.9, w, h * 0.1);
  }, { px: 2048, emissivo: false });
  horizonte.position.set(0, -1, -60); grupo.add(horizonte);
  const horizonteL = horizonte.clone(); horizonteL.position.set(-80, -1, 0); horizonteL.rotation.y = Math.PI / 2; grupo.add(horizonteL);
  const horizonteR = horizonte.clone(); horizonteR.position.set(80, -1, 0); horizonteR.rotation.y = -Math.PI / 2; grupo.add(horizonteR);

  function base() {
    p.hotel.position.y = 0; p.casinha.position.y = 0; p.fileira.position.y = 0; p.calcadaVelha.position.y = 0;
    if (p.abrir) p.abrir(0); p.rua(0); p.estaca.visible = true; p.pocas.visible = true; p.linhaNivel.visible = false;
    p.bolhas.forEach(b => { b.scale.setScalar(1); b.position.y = 0.02; });
  }
  base();
  return { grupo, p, base };
}
