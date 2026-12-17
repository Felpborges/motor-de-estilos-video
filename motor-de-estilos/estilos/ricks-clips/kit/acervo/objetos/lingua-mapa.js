// OBJETO DO ACERVO · lingua-mapa — a língua desenhada como MAPA (o "mapa da língua" da escola): uma língua achatada de
// pele rosa com papilas, sulco no meio e as 4 regiões clássicas (doce na ponta, salgado dos lados na frente, azedo dos
// lados atrás, amargo no fundo). Cada camada é controlável: a cor de cada região, as fronteiras tracejadas, os nomes e
// uma camada "mistura" (confete das 4 cores no mapa inteiro = toda parte sente todos os gostos). Origem: mapa-lingua.
// Serve para qualquer história de língua, paladar, gosto, "mapa errado"; em escala gigante vira um país visto do alto.
//
// Contrato: export default function (K, op = {}) → { g, L, topo, estado(o), ponto(x, y), camadas }
//   - g com a base em y 0, centrado em x/z, SEM traço. A ponta da língua aponta para +z (para a câmera), o fundo para −z.
//   - estado({ regioes: { doce, salgado, azedo, amargo } | número, fronteiras, rotulos: número | { doce… }, mistura }):
//     opacidades 0..1 de cada camada (chame em toda ação: é o "base" do objeto). Padrão de tudo: 1, mistura 0.
//   - ponto(x, y) → [x, topo, z] local de um ponto em coordenada de mapa: x de −0,36 a 0,36 (largura), y de −0,5 (ponta)
//     a +0,5 (fundo). Centros: doce [0, −0,38] · salgado [±0,235, −0,09] · azedo [±0,235, 0,17] · amargo [0, 0,38].
// op: { L: 1 (comprimento em m; largura = 0,72·L, espessura ≈ 0,07·L), estilo: 'atlas' (país: cores chapadas de mapa,
//       fronteira tracejada, nomes em caixa alta) | 'lapis' | 'giz' | 'livro', pele: '#e9939b', cores: { doce, salgado,
//       azedo, amargo }, nomes: { doce: 'DOCE', … } }
// Também exporta o desenho 2D, para pôr o mesmo mapa num caderno, quadro-negro, livro ou cartaz:
//   desenharLingua(g, cx, cy, comp, op) — desenha no canvas 2D com a ponta para baixo e o fundo para cima, centro em
//   (cx, cy), comprimento `comp` px. op: { estilo, regioes, fronteiras, rotulos, mistura, pele: true|cor, contorno: true,
//   espessura: 1 (multiplica a grossura das fronteiras: 0,5 traço fino de esboço, 3+ fronteira de livro), semente,
//   nomes, cores, tinta (cor do traço) }.
// Medidas que funcionaram (mapa-lingua): L = 5 no cenário "país" (mar azul de atlas, luz `diagrama`; topo ≈ 0,39 m):
// sobrevoo da ponta { el 48, dist 6, alvo [0, 0,39, 1,6] } · um lado { az ±25, el 46, dist 5, alvo [±1,1, 0,39, 0,45] } ·
// o fundo inteiro { el 55, dist 8, alvo [0, 0,39, −1,5] } · o país quase todo { el 62, dist 9,5 }. No 9:16 o país inteiro não cabe
// de largura: sobrevoe uma região por vez. Os nomes ficam grandes (≈ 0,23 m em L 5): enquadre para não caírem na faixa da legenda.
import { manchar, lapis, rnd } from '../../lib/oficina.js';

export const CORES = { doce: '#f07ea6', salgado: '#6fa8e0', azedo: '#f2cf3e', amargo: '#76ad55' };
export const NOMES = { doce: 'DOCE', salgado: 'SALGADO', azedo: 'AZEDO', amargo: 'AMARGO' };
const FONTE = '"Montserrat", "Arial Black", sans-serif';

// o contorno em coordenada de mapa (x ±0,36; y −0,5 ponta … +0,5 fundo), Catmull-Rom fechada por pontos de controle
const CTRL = [[0, -0.5], [0.16, -0.465], [0.265, -0.35], [0.305, -0.17], [0.33, 0.04], [0.352, 0.24], [0.345, 0.4], [0.3, 0.478], [0.17, 0.5], [0.06, 0.487], [0, 0.47]];
export const CONTORNO = (() => {
  const c = [...CTRL, ...CTRL.slice(1, -1).reverse().map(([x, y]) => [-x, y])], n = c.length, out = [];
  for (let i = 0; i < n; i++) {
    const p0 = c[(i - 1 + n) % n], p1 = c[i], p2 = c[(i + 1) % n], p3 = c[(i + 2) % n];
    for (let k = 0; k < 8; k++) { const t = k / 8, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(j => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); }
  }
  return out;
})();
// as divisas (em coordenada de mapa)
const XS = 0.13, YM = 0.04;
const yDoce = x => -0.255 + 0.07 * (x / 0.36) ** 2;          // a curva que fecha a ponta
const yAmargo = x => 0.235 + 0.075 * (x / 0.36) ** 2;        // a curva que abre o fundo
export const CENTROS = { doce: [[0, -0.38]], salgado: [[-0.235, -0.09], [0.235, -0.09]], azedo: [[-0.235, 0.165], [0.235, 0.165]], amargo: [[0, 0.375]] };
const regiaoPoli = (nome) => {
  const P = [], N = 24;
  if (nome === 'doce') { P.push([-0.5, -0.7], [0.5, -0.7]); for (let i = N; i >= 0; i--) { const x = -0.5 + i / N; P.push([x, yDoce(x)]); } return [P]; }
  if (nome === 'amargo') { P.push([-0.5, 0.7], [0.5, 0.7]); for (let i = N; i >= 0; i--) { const x = -0.5 + i / N; P.push([x, yAmargo(x)]); } return [P]; }
  const lados = [];
  for (const s of [-1, 1]) {
    const Q = [];
    // de XS até a borda (0,5), entre a curva de baixo e a de cima
    for (let i = 0; i <= N; i++) { const x = s * (XS + (0.5 - XS) * i / N); Q.push([x, nome === 'salgado' ? yDoce(x) : YM]); }
    for (let i = N; i >= 0; i--) { const x = s * (XS + (0.5 - XS) * i / N); Q.push([x, nome === 'salgado' ? YM : yAmargo(x)]); }
    lados.push(Q);
  }
  return lados;
};

const ESTILOS = {
  atlas: { tinta: '#22304e', pele: '#efb1aa', alfaReg: 0.92, fronteira: 0.0055, traco: 0.012, rotulo: '#1c2742', hach: false },
  lapis: { tinta: '#3b3a40', pele: null, alfaReg: 0.85, fronteira: 0.006, traco: 0.009, rotulo: '#2b2a33', hach: true },
  giz: { tinta: '#f1efe4', pele: null, alfaReg: 0.8, fronteira: 0.007, traco: 0.011, rotulo: '#f6f3e6', hach: true, giz: true },
  livro: { tinta: '#2a1a12', pele: '#f3d3c4', alfaReg: 0.55, fronteira: 0.004, traco: 0.007, rotulo: '#2a1a12', hach: false },
};
const COR_GIZ = { doce: '#ffb3cf', salgado: '#a9d2ff', azedo: '#fff09a', amargo: '#b8eb9a' };

export function desenharLingua(g, cx, cy, comp, op = {}) {
  const E = { ...ESTILOS[op.estilo || 'atlas'] }, sem = op.semente ?? 3;
  const cores = { ...(E.giz ? COR_GIZ : CORES), ...(op.cores || {}) }, nomes = { ...NOMES, ...(op.nomes || {}) };
  const tinta = op.tinta || E.tinta, esp = op.espessura ?? 1;
  const reg = typeof op.regioes === 'number' ? { doce: op.regioes, salgado: op.regioes, azedo: op.regioes, amargo: op.regioes } : { doce: 1, salgado: 1, azedo: 1, amargo: 1, ...(op.regioes || {}) };
  const rot = typeof op.rotulos === 'number' || op.rotulos === undefined ? { doce: op.rotulos ?? 1, salgado: op.rotulos ?? 1, azedo: op.rotulos ?? 1, amargo: op.rotulos ?? 1 } : { doce: 0, salgado: 0, azedo: 0, amargo: 0, ...op.rotulos };
  const fr = op.fronteiras ?? 1, mist = op.mistura ?? 0;
  const X = x => cx + x * comp, Y = y => cy - y * comp;
  const contorno = () => { g.beginPath(); CONTORNO.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.closePath(); };
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  // pele
  const corPele = op.pele === true ? E.pele || '#e9939b' : op.pele;
  if (corPele) {
    contorno(); g.fillStyle = corPele; g.fill();
    g.save(); contorno(); g.clip();
    for (let i = 0; i < 520; i++) { const x = (rnd(i + sem) - 0.5) * 0.76, y = (rnd(i * 3 + sem) - 0.5) * 1.02, r = comp * (0.004 + rnd(i * 7) * 0.006);
      g.fillStyle = i % 4 ? 'rgba(255,235,235,.28)' : 'rgba(150,50,70,.14)'; g.beginPath(); g.ellipse(X(x), Y(y), r, r * 0.8, rnd(i) * 3, 0, 7); g.fill(); }
    manchar(g, g.canvas.width, g.canvas.height, { n: 40, forca: 0.05, semente: sem + 4, tam: 0.2 });
    g.strokeStyle = 'rgba(120,40,60,.25)'; g.lineWidth = comp * 0.012; lapis(g, X(0), Y(0.44), X(0), Y(-0.28), 2, sem);   // o sulco do meio
    const bd = g.createRadialGradient(X(0), Y(0), comp * 0.2, X(0), Y(0), comp * 0.56); bd.addColorStop(0, 'rgba(0,0,0,0)'); bd.addColorStop(1, 'rgba(110,30,50,.28)'); g.fillStyle = bd; g.fillRect(X(-0.5), Y(0.6), comp, comp * 1.2);
    g.restore();
  }
  // as regiões (pintadas: chapado de atlas ou hachura de lápis/giz), presas ao contorno
  g.save(); contorno(); g.clip();
  for (const nome of ['doce', 'salgado', 'azedo', 'amargo']) {
    const k = reg[nome]; if (k <= 0.004) continue;
    g.save(); g.beginPath(); for (const P of regiaoPoli(nome)) P.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.clip();
    if (E.hach) {
      g.globalAlpha = k * E.alfaReg; g.strokeStyle = cores[nome]; g.lineWidth = comp * (E.giz ? 0.016 : 0.012);
      for (let i = 0; i < 70; i++) { const y0 = -0.62 + i * 0.019; lapis(g, X(-0.45), Y(y0), X(0.45), Y(y0 + 0.16), E.giz ? 3 : 1.6, i * 5 + sem + nome.length); }
    } else {
      g.globalAlpha = k * E.alfaReg; g.fillStyle = cores[nome]; g.fillRect(X(-0.5), Y(0.7), comp, comp * 1.4);
      g.globalAlpha = k * 0.5; g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = comp * 0.004;
      for (let i = 0; i < 46; i++) { const y0 = -0.6 + i * 0.027; lapis(g, X(-0.45), Y(y0), X(0.45), Y(y0 + 0.12), 1.2, i * 3 + sem); }
    }
    g.restore();
  }
  // a mistura: confete das 4 cores no mapa inteiro
  if (mist > 0.004) {
    g.globalAlpha = mist; const ks = ['doce', 'salgado', 'azedo', 'amargo'];
    for (let i = 0; i < 1400; i++) { const x = (rnd(i * 5 + 11) - 0.5) * 0.76, y = (rnd(i * 9 + 13) - 0.5) * 1.04, r = comp * (0.007 + rnd(i * 2 + 1) * 0.006);
      g.fillStyle = cores[ks[i % 4]]; g.beginPath(); g.ellipse(X(x), Y(y), r, r * 0.85, 0, 0, 7); g.fill(); }
    g.globalAlpha = 1;
  }
  g.restore();
  // fronteiras (tracejadas, como divisa de país), por dentro do contorno
  if (fr > 0.004) {
    g.save(); contorno(); g.clip(); g.globalAlpha = fr; g.strokeStyle = tinta; g.lineWidth = comp * E.fronteira * esp;
    const tr = comp * (op.estilo === 'atlas' ? 0.014 : 0.024); if (op.estilo !== 'livro' || esp < 2) g.setLineDash([tr, tr * 0.6]);
    const curva = (f, x0, x1, s) => { g.beginPath(); const N = 30; for (let i = 0; i <= N; i++) { const x = x0 + (x1 - x0) * i / N; const px = X(x) + (rnd(i + s) - 0.5) * comp * 0.002, py = Y(f(x)); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); };
    curva(yDoce, -0.42, 0.42, 1); curva(yAmargo, -0.42, 0.42, 2);
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(X(s * XS), Y(yDoce(s * XS))); g.lineTo(X(s * XS), Y(yAmargo(s * XS))); g.stroke(); g.beginPath(); g.moveTo(X(s * XS), Y(YM)); g.lineTo(X(s * 0.42), Y(YM)); g.stroke(); }
    g.restore();
  }
  // o contorno da língua
  if (op.contorno !== false) {
    contorno(); g.strokeStyle = tinta; g.lineWidth = comp * E.traco * (op.estilo === 'livro' ? Math.max(1, esp * 0.6) : 1); g.setLineDash([]); g.globalAlpha = 1;
    if (E.giz) { g.globalAlpha = 0.9; } g.stroke(); g.globalAlpha = 1;
  }
  // os nomes
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const nome of ['doce', 'salgado', 'azedo', 'amargo']) {
    const k = rot[nome]; if (!(k > 0.004)) continue;
    g.globalAlpha = k; const t = nomes[nome], larg = nome === 'doce' || nome === 'amargo' ? 0.3 : 0.19;
    const tam = comp * (nome === 'doce' || nome === 'amargo' ? 0.062 : 0.046);
    g.font = `900 ${tam}px ${FONTE}`;
    for (const [x, y] of CENTROS[nome]) {
      if (E.giz || op.estilo === 'atlas') { g.lineWidth = tam * 0.22; g.strokeStyle = E.giz ? 'rgba(20,40,30,.6)' : 'rgba(255,248,236,.85)'; g.strokeText(t, X(x), Y(y), comp * larg); }
      g.fillStyle = op.rotulo || E.rotulo; g.fillText(t, X(x), Y(y), comp * larg);
    }
  }
  g.restore();
}

// ------------------------------------------------------------------ o objeto 3D
export default function linguaMapa(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon } = mundo;
  const { canvasTex } = formas;
  const L = op.L ?? 1, estilo = op.estilo || 'atlas';
  const B = { x0: -0.4, x1: 0.4, y0: -0.54, y1: 0.54 };
  const PX = op.px || 2048, W = PX, H = Math.round(PX * (B.y1 - B.y0) / (B.x1 - B.x0)), comp = W / (B.x1 - B.x0);
  const forma = new THREE.Shape(); CONTORNO.forEach(([x, y], i) => i ? forma.lineTo(x * L, y * L) : forma.moveTo(x * L, y * L));
  const g = new THREE.Group();
  // o corpo: a língua extrudada, rosa, com borda chanfrada
  const esp = 0.05 * L, chan = 0.014 * L;
  const geo = new THREE.ExtrudeGeometry(forma, { depth: esp, bevelEnabled: true, bevelSize: chan, bevelThickness: chan, bevelSegments: 3, curveSegments: 6 });
  geo.computeBoundingBox(); const zMin = geo.boundingBox.min.z, zMax = geo.boundingBox.max.z;
  const corpo = new THREE.Mesh(geo, toon(op.pele || '#d97a86')); corpo.rotation.x = -Math.PI / 2; corpo.position.y = -zMin; corpo.castShadow = true; corpo.receiveShadow = true; g.add(corpo);
  const topo = zMax - zMin;
  // as camadas de cima: a mesma forma, UV normalizado no quadro do canvas
  const geoTopo = new THREE.ShapeGeometry(forma, 6), uv = geoTopo.attributes.uv, pos = geoTopo.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) / L - B.x0) / (B.x1 - B.x0), (pos.getY(i) / L - B.y0) / (B.y1 - B.y0));
  const camada = (desenho, ordem, opaca = false) => {
    const tex = canvasTex(W, H, (c, w, h) => { c.clearRect(0, 0, w, h); desenho(c, w, h); }, { repetir: false });
    const mat = toon(0xffffff, { mapa: tex, transparente: !opaca }); if (!opaca) mat.depthWrite = false;
    const m = new THREE.Mesh(geoTopo, mat); m.rotation.x = -Math.PI / 2; m.position.y = topo + 0.0025 * L + 0.0015 * L * ordem;     // acima da tampa do corpo (sem briga de profundidade) m.receiveShadow = true; m.renderOrder = 4 + ordem; m.userData.semTraco = true;
    g.add(m); return m;
  };
  const d = (o) => (c, w, h) => desenharLingua(c, w / 2, h / 2, comp, { estilo, regioes: 0, fronteiras: 0, rotulos: 0, contorno: false, pele: false, nomes: op.nomes, cores: op.cores, ...o });
  const camadas = {};
  camadas.pele = camada(d({ pele: op.peleMapa || true }), 0, true);
  camadas.regioes = {};
  ['doce', 'salgado', 'azedo', 'amargo'].forEach((n, i) => { camadas.regioes[n] = camada(d({ regioes: { doce: 0, salgado: 0, azedo: 0, amargo: 0, [n]: 1 } }), 1 + i * 0.25); });
  camadas.mistura = camada(d({ mistura: 1 }), 2.2);
  camadas.fronteiras = camada(d({ fronteiras: 1, contorno: true }), 3);
  camadas.rotulos = {};
  ['doce', 'salgado', 'azedo', 'amargo'].forEach((n, i) => { camadas.rotulos[n] = camada(d({ rotulos: { [n]: 1 } }), 4 + i * 0.2); });
  const op1 = (m, k) => { m.material.opacity = k; m.visible = k > 0.004; };
  const estado = (o = {}) => {
    const R = typeof o.regioes === 'number' ? { doce: o.regioes, salgado: o.regioes, azedo: o.regioes, amargo: o.regioes } : { doce: 1, salgado: 1, azedo: 1, amargo: 1, ...(o.regioes || {}) };
    const T = typeof o.rotulos === 'number' || o.rotulos === undefined ? { doce: o.rotulos ?? 1, salgado: o.rotulos ?? 1, azedo: o.rotulos ?? 1, amargo: o.rotulos ?? 1 } : { doce: 0, salgado: 0, azedo: 0, amargo: 0, ...o.rotulos };
    for (const n in camadas.regioes) op1(camadas.regioes[n], R[n]);
    for (const n in camadas.rotulos) op1(camadas.rotulos[n], T[n]);
    op1(camadas.fronteiras, o.fronteiras ?? 1); op1(camadas.mistura, o.mistura ?? 0);
  };
  estado();
  const ponto = (x, y) => [x * L, topo + 0.0025 * L, -y * L];
  return { g, L, topo, estado, ponto, camadas, corpo };
}
