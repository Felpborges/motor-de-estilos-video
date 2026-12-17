// O elenco: bonecos 2D de cabeça redonda, traço preto grosso, desenhados em canvas e postos no mundo 3D como
// cartões que sempre olham para a câmera (giram só no eixo vertical). É a metade "2D" da linguagem das referências.
//
// Anatomia medida nas referências (em unidades do canvas de desenho, 600 × 1000, sola dos pés em y = 975):
//   cabeça  : elipse quase redonda, 344 × 320, branco-quente com sombreado leve; ocupa ~1/3 da altura do boneco
//   traço   : preto, 13 de espessura (≈ 3,8 % do diâmetro da cabeça), pontas e cantos redondos
//   corpo   : cápsula de ~62 % da largura da cabeça, na cor da roupa, com um detalhe que diz quem a pessoa é
//   braços  : UM traço preto com cotovelo, mão = bolinha preta; pernas = dois traços finos (ou túnica até o chão)
//   rosto   : olhos, sobrancelhas e boca são poucos traços; a emoção troca "em degrau", não interpola
//
// Uso:
//   const elenco = criarElenco(scene);
//   const ze = elenco.novo('ze', { roupa: { cor: '#2f5fb3', detalhe: 'gravata', cor2: '#d33' }, cabelo: { tipo: 'lado', cor: '#888' } });
//   ze.pose({ x: 0, z: 0, expr: 'surpreso', bracoD: 'aponta', fala: 0.6, t });     // a cada estado(t)
import * as THREE from 'three';

const DW = 600, DH = 1000, SOLA = 975, ESC = 3;            // textura = 1200 × 2000
export const ALTURA = 2.25;                                  // metros do cartão inteiro (o boneco em pé mede ~1,95 m)
const M = ALTURA / DH;                                       // 1 unidade de desenho = 0,00225 m
const NANQUIM = '#241a2e';  // nanquim marrom-arroxeado das referências (nunca preto puro)
let PRETO = NANQUIM;
let AURA = null;
let PT = false;
let PELE = null, PELE_REC = null;      // o rosto (pele) do boneco pintado: as feições são recortadas por ele (sobrancelha que sobe some sob o cabelo)              // estilo "pintado" (cabelo de capacete): traço grosso, rosto iluminado, olhos e boca das referências        // a cor do traço do boneco que está sendo desenhado (visual.traco troca)

// ----------------------------------------------------------------------------- expressões
// olhos: aro (redondo com pupila) · ponto · arco (feliz) · linha (fechado) · meia (pálpebra a meio) · x
// sobr : [altura, inclinação] em unidades; inclinação > 0 = bravo (desce para o nariz), < 0 = aflito
// boca : linha · sorriso · triste · o · dentes · riso · zigue · bico
export const EXPR = {
  neutro:      { olhos: 'ponto', sobr: [0, 0],     boca: 'linha' },
  atento:      { olhos: 'aro',   sobr: [-6, 0],    boca: 'linha' },
  feliz:       { olhos: 'arco',  sobr: [-4, 0],    boca: 'sorriso' },
  sorridente:  { olhos: 'arco',  sobr: [-4, 0],    boca: 'dentes' },
  riso:        { olhos: 'arco',  sobr: [-10, -4],  boca: 'riso' },
  convencido:  { olhos: 'meia',  sobr: [4, 6],     boca: 'sorriso' },
  desconfiado: { olhos: 'meia',  sobr: [6, 10],    boca: 'linha' },
  bravo:       { olhos: 'ponto', sobr: [10, 16],   boca: 'triste' },
  furioso:     { olhos: 'aro',   sobr: [12, 20],   boca: 'dentes' },
  surpreso:    { olhos: 'aro',   sobr: [-16, 0],   boca: 'o' },
  medo:        { olhos: 'aro',   sobr: [-14, -14], boca: 'zigue' },
  triste:      { olhos: 'ponto', sobr: [-6, -14],  boca: 'triste' },
  entediado:   { olhos: 'meia',  sobr: [2, 0],     boca: 'linha' },
  sono:        { olhos: 'linha', sobr: [0, -4],    boca: 'o' },
  grito:       { olhos: 'aro',   sobr: [-12, -10], boca: 'riso' },
  pensando:    { olhos: 'ponto', sobr: [-8, 8],    boca: 'bico' },
  tonto:       { olhos: 'x',     sobr: [-4, -8],   boca: 'zigue' },
  // família "pálpebra reta" (olho escuro sem branco, cortado por uma pálpebra): o rosto das referências de cabelo
  sereno:      { olhos: 'linha', sobr: [2, 0],     boca: 'tracinho' },                        // dormindo em paz
  incomodado:  { olhos: 'linha', sobr: [4, -8],    boca: 'onda' },                            // sono ruim
  susto:       { olhos: 'aro',   sobr: [-18, 0],   boca: 'onda' },
  esperto:     { olhos: 'tampa', sobr: [-10, -4],  sobrD: [8, 4], boca: 'torto' },            // convencido, uma sobrancelha arqueada
  serio:       { olhos: 'tampa', sobr: [8, 6],     boca: 'bico' },
  simpatico:   { olhos: 'ponto', sobr: [-2, 0],    boca: 'sorriso' },
  sonolento:   { olhos: 'tampa', sobr: [10, -4],   boca: 'bico', tampa: 0.62 },
  irritado:    { olhos: 'tampa', sobr: [10, 18],   boca: 'triste' },
  euforia:     { olhos: 'aro',   sobr: [-16, 0],   boca: 'sorrisao' },
  alegre:      { olhos: 'ponto', sobr: [-8, 0],    boca: 'sorrisao' },
  radiante:    { olhos: 'arco',  sobr: [-10, 0],   boca: 'sorrisao' },
  piscadela:   { olhos: 'arco',  olhoD: 'tampa', sobr: [-2, 0], sobrD: [6, 4], boca: 'torto' },
  satisfeito:  { olhos: 'linha', sobr: [-2, 0],    boca: 'torto' },
  transe:      { olhos: 'iris',  sobr: [-6, 12],   boca: 'tracinho' },                        // olho realista: uma vez por vídeo, no máximo
};

// braços: [ângulo do ombro, ângulo do cotovelo] em graus. 0° = para baixo; positivo abre para FORA do corpo.
export const BRACO = {
  solto: [8, 6], cintura: [38, -118], aponta: [86, 4], aponta_alto: [128, 2], cima: [162, 6], acena: [140, 40],
  queixo: [30, 150], cabeca: [150, 120], frente: [60, -20], segura: [55, 70], cruza: [20, -105], para: [100, 60],
  oferece: [70, 40], tras: [-20, -10], empurra: [92, -8], despeja: [70, -50],
};

const q = (v, p = 1) => Math.round(v / p) * p;

function traco(g, w = 13, cor = PRETO) { g.lineWidth = w; g.strokeStyle = cor; g.lineCap = 'round'; g.lineJoin = 'round'; }

function capsula(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x - w / 2, y, w, h, r); }

// ----------------------------------------------------------------------------- desenho
function desenharCorpo(g, p) {
  const r = p.roupa || {}, cor = r.cor || '#3b6fd1', cx = 300;
  const est = PT ? (p.estica || 0) : 0, topo = 452 - est, larg = PT ? 208 : 214, alt = (r.longa ? 330 : 318) + est, dy = p.pernas || 0;
  // pernas (atrás do corpo)
  if (!r.longa) {
    const fase = p.passo ?? null;
    traco(g, PT ? 19 : 11);
    for (const s of [-1, 1]) {
      const sw = fase == null ? 0 : Math.sin(fase * Math.PI * 2 + (s > 0 ? Math.PI : 0)) * 34;
      const lev = fase == null ? 0 : Math.max(0, Math.cos(fase * Math.PI * 2 + (s > 0 ? Math.PI : 0))) * 16;
      const x0 = cx + s * 44, x1 = cx + s * 50 + sw, y1 = SOLA - 6 - lev + dy;
      if (p.sentado === 'frente') { g.beginPath(); g.moveTo(x0, 750); if (PT) { g.lineTo(cx + s * 128, 850); g.lineTo(cx + s * 98, SOLA - 6 + dy); } else { g.lineTo(cx + s * (dy ? 78 : 104), 848 + dy * 0.4); g.lineTo(cx + s * (dy ? 100 : 122), SOLA - 4 + dy); } g.stroke(); continue; }
      if (p.sentado) { g.beginPath(); g.moveTo(x0, 760); g.lineTo(x0 + s * 6 + 70 * (p.vira ?? 1) * 0.6, 800); g.lineTo(x0 + 70 * (p.vira ?? 1) * 0.6, 905 + dy); g.stroke(); continue; }
      g.beginPath(); g.moveTo(x0, 760); g.lineTo(x1, y1); g.stroke();
      g.beginPath(); g.moveTo(x1 - 4, y1); g.lineTo(x1 + s * 30, y1); g.stroke();   // pé
    }
  }
  // túnica longa: saia trapezoidal até o chão
  if (r.longa) {
    g.beginPath(); g.moveTo(cx - 104, 700); g.lineTo(cx - 128, SOLA - 8); g.quadraticCurveTo(cx, SOLA + 6, cx + 128, SOLA - 8); g.lineTo(cx + 104, 700); g.closePath();
    g.fillStyle = r.corSaia || cor; g.fill(); traco(g); g.stroke();
    traco(g, 5, 'rgba(0,0,0,.28)'); for (const dx of [-52, 0, 52]) { g.beginPath(); g.moveTo(cx + dx * 0.8, 740); g.lineTo(cx + dx, SOLA - 22); g.stroke(); }
  }
  // tronco
  capsula(g, cx, topo, larg, alt, 104);
  let gr;
  if (PT) { gr = g.createRadialGradient(cx + 22, topo + 100, 16, cx, topo + alt * 0.5, alt * 0.78); gr.addColorStop(0, sombrear(cor, 0.08)); gr.addColorStop(0.5, cor); gr.addColorStop(1, sombrear(cor, -0.3)); }
  else { gr = g.createLinearGradient(cx - larg / 2, 0, cx + larg / 2, 0); gr.addColorStop(0, sombrear(cor, -0.16)); gr.addColorStop(0.45, cor); gr.addColorStop(1, sombrear(cor, -0.06)); }
  g.fillStyle = gr; g.fill();
  g.save(); g.clip();
  detalhe(g, r, cx, topo, larg, alt);
  const sv = g.createLinearGradient(0, topo, 0, topo + alt); sv.addColorStop(0, 'rgba(255,255,255,.10)'); sv.addColorStop(0.45, 'rgba(0,0,0,0)'); sv.addColorStop(1, 'rgba(0,0,10,.30)'); g.fillStyle = sv; g.fillRect(cx - larg, topo, larg * 2, alt);
  // reflexo de borda: uma risca clara, como nas referências
  if (!PT) { traco(g, 7, 'rgba(255,255,255,.22)'); g.beginPath(); g.moveTo(cx + larg / 2 - 26, topo + 96); g.lineTo(cx + larg / 2 - 26, topo + alt - 100); g.stroke(); }
  g.restore();
  capsula(g, cx, topo, larg, alt, 104); traco(g, PT ? 14 : 13); g.stroke();
}

function detalhe(g, r, cx, topo, larg, alt) {
  const c2 = r.cor2 || '#e0b33a';
  switch (r.detalhe) {
    case 'gravata':
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(cx - 46, topo); g.lineTo(cx, topo + 96); g.lineTo(cx + 46, topo); g.closePath(); g.fill();
      g.fillStyle = c2; g.beginPath(); g.moveTo(cx - 17, topo + 44); g.lineTo(cx + 17, topo + 44); g.lineTo(cx + 22, topo + 200); g.lineTo(cx, topo + 232); g.lineTo(cx - 22, topo + 200); g.closePath(); g.fill(); traco(g, 6); g.stroke();
      traco(g, 6); g.beginPath(); g.moveTo(cx - 60, topo + 18); g.lineTo(cx - 12, topo + 120); g.moveTo(cx + 60, topo + 18); g.lineTo(cx + 12, topo + 120); g.stroke();
      break;
    case 'faixa':
      g.fillStyle = c2; g.fillRect(cx - larg, topo + alt * 0.56, larg * 2, 34); traco(g, 6); g.strokeRect(cx - larg, topo + alt * 0.56, larg * 2, 34);
      g.fillStyle = '#f3efe2'; g.beginPath(); g.moveTo(cx - 30, topo + 30); g.lineTo(cx, topo + 96); g.lineTo(cx + 30, topo + 30); g.lineTo(cx + 16, topo + 30); g.lineTo(cx, topo + 66); g.lineTo(cx - 16, topo + 30); g.closePath(); g.fill();
      break;
    case 'botoes':
      traco(g, 6); g.beginPath(); g.moveTo(cx, topo + 40); g.lineTo(cx, topo + alt); g.stroke();
      g.fillStyle = c2; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(cx - 26, topo + 90 + i * 54, 10, 0, 7); g.fill(); g.beginPath(); g.arc(cx + 26, topo + 90 + i * 54, 10, 0, 7); g.fill(); }
      break;
    case 'avental':
      g.fillStyle = c2; g.beginPath(); g.roundRect(cx - 70, topo + 86, 140, alt, 18); g.fill(); traco(g, 6); g.stroke();
      break;
    case 'armadura':
      g.fillStyle = c2; g.fillRect(cx - larg, topo + 30, larg * 2, 150); traco(g, 6);
      for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(cx - larg, topo + 60 + i * 40); g.lineTo(cx + larg, topo + 60 + i * 40); g.stroke(); }
      break;
    case 'listras':
      g.fillStyle = c2; for (let i = 0; i < 6; i++) g.fillRect(cx - larg, topo + 40 + i * 56, larg * 2, 26);
      break;
    case 'jaleco':
      g.fillStyle = '#f4f4f0'; g.fillRect(cx - larg, topo, larg * 2, alt + 10);
      g.fillStyle = r.cor; g.beginPath(); g.moveTo(cx - 40, topo); g.lineTo(cx, topo + 150); g.lineTo(cx + 40, topo); g.closePath(); g.fill();
      traco(g, 6); g.beginPath(); g.moveTo(cx, topo + 150); g.lineTo(cx, topo + alt); g.stroke();
      break;
    case 'borboleta':   // terno escuro, camisa branca em V, gravata-borboleta e botões
      g.fillStyle = '#f1ead8'; g.beginPath(); g.moveTo(cx - 40, topo); g.lineTo(cx, topo + 150); g.lineTo(cx + 40, topo); g.closePath(); g.fill();
      g.fillStyle = c2; traco(g, 5); g.beginPath(); g.moveTo(cx, topo + 46); g.lineTo(cx - 34, topo + 26); g.lineTo(cx - 34, topo + 68); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(cx, topo + 46); g.lineTo(cx + 34, topo + 26); g.lineTo(cx + 34, topo + 68); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#f1ead8'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(cx, topo + 178 + i * 44, 7, 0, 7); g.fill(); }
      break;
    case 'macacao':
      g.fillStyle = c2; g.fillRect(cx - larg, topo + 130, larg * 2, alt); g.fillRect(cx - 62, topo + 40, 22, 100); g.fillRect(cx + 40, topo + 40, 22, 100);
      break;
    default:
  }
}

function braco(g, lado, pose, p) {
  // lado: -1 = esquerdo na tela, +1 = direito. Ângulos em graus a partir de "para baixo", abrindo para fora.
  const [a, b] = Array.isArray(pose) ? pose : (BRACO[pose] || BRACO.solto);
  const kk = p.alcance, k = Array.isArray(kk) ? kk[lado < 0 ? 0 : 1] : (kk || 1), ox = 300 + lado * (PT ? 93 : 96), oy = 530 - (PT ? (p.estica || 0) : 0), L1 = 118 * k, L2 = 112 * k;
  const A = a * Math.PI / 180, B = (a + b) * Math.PI / 180;
  const ex = ox + lado * Math.sin(A) * L1, ey = oy + Math.cos(A) * L1;
  const hx = ex + lado * Math.sin(B) * L2, hy = ey + Math.cos(B) * L2;
  traco(g, PT ? 18 : 13); g.beginPath(); g.moveTo(ox, oy); if (PT && Math.abs(b) > 24) { g.lineTo(ex, ey); g.lineTo(hx, hy); } else g.quadraticCurveTo(ex, ey, hx, hy); g.stroke();
  if (!p.semMao || p.semMao !== (lado < 0 ? 'e' : 'd')) { g.fillStyle = PRETO; g.beginPath(); g.arc(hx, hy, PT ? 20 : 19, 0, 7); g.fill(); }
  return [hx, hy];
}

function desenharCabeca(g, p) {
  const cx = 300, cy = (PT ? 321 - (p.estica || 0) : 316) + (p.afunda || 0), rx = PT ? 155 : 172, ry = PT ? 152.5 : 160;      // pintado: a cabeça é um pouco mais alta que larga
  const e = (p.expr && typeof p.expr === 'object' ? p.expr : (PT && (EXPR_PT[p.expr] || EXPR_PT[ALIAS_PT[p.expr]])) || EXPR[p.expr]) || EXPR.neutro;
  g.save();
  // cabDx: a cabeça tomba para o lado (dorme) · zoomCab: a cabeça vem para a câmera (o 'inclinar para frente' do original), pivô no queixo
  g.translate(cx + (p.cabDx || 0), cy + ry); g.rotate((p.inclina || 0) * Math.PI / 180); g.scale(p.zoomCab || 1, (p.zoomCab || 1) * (p.achataCab || 1)); g.translate(-cx, -(cy + ry));      // achataCab: o squash da cabeça (q200: 0,85)
  // cabelo que fica ATRÁS da cabeça
  cabeloAtras(g, p, cx, cy, rx, ry);
  // cabeça
  if (PT) {
    // medido no original (quadros 90, 160, 300, 1130, 1160; ver METODO-ROSTO.md). A cabeça é uma elipse um pouco mais larga que alta;
    // o cabelo É a cabeça (mesma silhueta, sem contorno próprio) e a pele é recortada por cima dele pela linha do cabelo LC.
    const hc = p.cabelo.cor || '#7a5238', tom = p.tom || '#f7f4ee', risca = p.cabelo.risca ?? 50;
    // linha do cabelo medida no original (q160 e q300, perfil linha a linha da pele): [meia-largura da pele, y relativo a cy].
    // A testa sobe num arco redondo até cy-76; as costeletas descem afinando e só somem na altura da boca (cy+52).
    const cab = () => { g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); };
    // o lado da risca (direita de quem vê) tem mais cabelo: medido 0,03-0,08 da largura da pele mais baixo nas colunas 0,8-0,9
    const LADO_RISCA = x => 15 * suave(40, 118, x) * (1 - suave(124, 140, x));
    const LC = [[0, -76], [48, -73.5], [81, -65], [100, -55], [112.6, -42], [121, -20], [127, 3], [133, 25], [138, 44], [147, 56], [rx + 40, 62]];
    const pele = new Path2D(); { const P = catmull([...LC.slice().reverse().map(([x, y]) => [cx - x, cy + y]), ...LC.slice(1).map(([x, y]) => [cx + x, cy + y + LADO_RISCA(x)])]);
      for (let i = 0; i <= 120; i++) { const [x, y] = P(i / 120); i ? pele.lineTo(x, y) : pele.moveTo(x, y); }
      pele.lineTo(cx + rx + 40, cy + ry + 40); pele.lineTo(cx - rx - 40, cy + ry + 40); pele.closePath(); }
    // 1) cabelo: a cabeça inteira na cor do cabelo, mais escura na borda
    // cores medidas no original (q1130): base #5c3b27, mechas #6f4b33, borda #44302a; tudo em PROPORÇÃO (tonal), nunca subtraindo
    cab(); const hg = g.createRadialGradient(cx - 20, cy - 70, 10, cx - 8, cy - 40, rx * 1.18);
    hg.addColorStop(0, tonal(hc, 1.1)); hg.addColorStop(0.55, hc); hg.addColorStop(0.85, tonal(hc, 0.9)); hg.addColorStop(1, tonal(hc, 0.8)); g.fillStyle = hg; g.fill();
    g.save(); cab(); g.clip();
    // mechas: poucas pinceladas largas e claras no alto (à esquerda da risca e uma à direita) e dois fios escuros finos
    g.lineCap = 'round';
    for (const [x0, y0, xc, yc, x1, y1, w, cor, al] of [
      [-88, -112, -30, -136, 36, -128, 13, 1.3, 0.75], [-80, -98, -22, -116, 34, -104, 9, 1.26, 0.65], [64, -124, 82, -130, 104, -120, 10, 1.28, 0.7],
      [-92, -104, -36, -130, 26, -122, 2.6, 0.7, 0.55], [-70, -90, -20, -106, 30, -96, 2.2, 0.72, 0.45]]) {
      g.globalAlpha = al; g.lineWidth = w; g.strokeStyle = tonal(hc, cor); g.beginPath(); g.moveTo(cx + x0, cy + y0); g.quadraticCurveTo(cx + xc, cy + yc, cx + x1, cy + y1); g.stroke();
    }
    g.globalAlpha = 1;
    g.lineWidth = 3.6; g.strokeStyle = tonal(hc, 0.62); g.beginPath(); g.moveTo(cx + risca + 8, cy - ry - 2); g.quadraticCurveTo(cx + risca + 1, cy - 112, cx + risca - 4, cy - 72); g.stroke();      // a risca: curta, do alto até a testa
    g.restore();
    g.save(); cab(); g.clip(); const fora0 = new Path2D(); fora0.rect(0, 0, DW, DH); fora0.addPath(pele); g.clip(fora0, 'evenodd');
    g.filter = 'blur(3px)'; g.lineWidth = 12; g.strokeStyle = tonal(hc, 0.74); g.stroke(pele); g.filter = 'none'; g.restore();
    // 2) pele (recortada pela cabeça): clara no centro-baixo, rosada e mais escura na borda
    g.save(); cab(); g.clip();
    const fg = g.createRadialGradient(cx, cy + 40, 10, cx, cy + 20, rx * 1.05);
    fg.addColorStop(0, sombrear(tom, 0.07)); fg.addColorStop(0.36, sombrear(tom, 0.01)); fg.addColorStop(0.7, sombrear(tom, -0.1)); fg.addColorStop(1, sombrear(tom, -0.27)); g.fillStyle = fg; g.fill(pele);
    g.save(); g.clip(pele); g.filter = 'blur(10px)'; g.lineWidth = 30; g.strokeStyle = 'rgba(110,60,40,.26)'; g.stroke(pele); g.filter = 'none'; g.restore();      // a sombra leve do cabelo na testa
    g.restore();
    // 3) contorno da cabeça inteira; sobre o cabelo ele vira a borda escura do próprio cabelo
    g.save(); g.clip(pele); cab(); traco(g, 13); g.stroke(); g.restore();
    g.save(); const fora = new Path2D(); fora.rect(0, 0, DW, DH); fora.addPath(pele); g.clip(fora, 'evenodd'); cab(); traco(g, 9, tonal(hc, 0.76)); g.stroke(); g.restore();
    PELE = new Path2D(); PELE.ellipse(cx, cy, rx - 4, ry - 4, 0, 0, 7); PELE_REC = pele;
  } else {
    g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7);
    const tom = p.tom || '#f7f4ee';
    const gr = g.createRadialGradient(cx + 30, cy - 64, 24, cx, cy + 6, rx * 1.12);
    gr.addColorStop(0, sombrear(tom, 0.035)); gr.addColorStop(0.55, tom); gr.addColorStop(1, sombrear(tom, -0.21));
    g.fillStyle = gr; g.fill();
    g.save(); g.clip(); cabeloFrente(g, p, cx, cy, rx, ry); g.restore();
    g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); traco(g); g.stroke();
    if (p.cabelo?.tipo === 'calota' || p.cabelo?.tipo === 'repartido') {     // cabelo de calota: cobre o terço de cima e passa do contorno
      const c = p.cabelo, meio = c.tipo === 'repartido';
      g.beginPath(); g.ellipse(cx, cy, rx + 7, ry + 9, 0, Math.PI - (meio ? 0.05 : 0.32), Math.PI * 2 + 0.05);
      if (meio) { g.quadraticCurveTo(cx + rx * 0.55, cy - ry * 0.72, cx + 6, cy - ry * 0.92); g.quadraticCurveTo(cx - rx * 0.55, cy - ry * 0.72, cx - rx - 7, cy - 8); }
      else g.quadraticCurveTo(cx + 20, cy - ry * 1.55, cx - rx * 0.93, cy + 48);
      g.closePath(); g.fillStyle = c.cor || '#8b5a3c'; g.fill(); traco(g, 11); g.stroke();
      traco(g, 6, sombrear(c.cor || '#8b5a3c', -0.14)); g.beginPath();
      const px = meio ? cx + 6 : cx + 44; g.moveTo(px, cy - ry - 6); g.quadraticCurveTo(px - 8, cy - ry * 0.86, px, cy - ry * (meio ? 0.9 : 0.72));
      for (const dx of [-96, -40, 96]) { g.moveTo(cx + dx, cy - ry * 0.98); g.quadraticCurveTo(cx + dx * 1.12, cy - ry * 0.84, cx + dx * 1.2, cy - ry * 0.7); }
      g.stroke();
    }
  }
  chapeu(g, p, cx, cy, rx, ry);

  // rosto: desloca com o olhar (o rosto "escorrega" na cabeça, é isso que dá a virada de 3/4)
  const [lx, ly] = p.olhar || [0, 0];
  const fx = cx + lx * 42 + (p.vira ?? 0) * 16, fy = cy + (PT ? 18 : 14) + ly * 26;
  if (PT) feicoesPT(g, p, e, fx, fy, lx, ly);
  else {
  const pisca = p.pisca ? 1 : 0, sep = PT ? 48 : 56;
  const ko = p.olho || 1;
  for (const s of [-1, 1]) {
    const x = fx + s * sep, y = fy - 8;
    const tipo = pisca ? 'linha' : (s > 0 && e.olhoD ? e.olhoD : e.olhos);
    traco(g, 9);
    if (tipo === 'aro') {
      g.beginPath(); g.arc(x, y, PT ? 26 : 30, 0, 7); g.fillStyle = PT ? '#fff8f0' : '#fff'; g.fill(); traco(g, PT ? 7 : 9); g.stroke();
      g.fillStyle = PRETO; g.beginPath(); g.arc(x + lx * 12, y + ly * 10, PT ? 7 : 9.5, 0, 7); g.fill();
    } else if (tipo === 'ponto') {
      g.fillStyle = PRETO; g.beginPath(); if (PT) g.ellipse(x, y, 15 * ko, 25 * ko, 0, 0, 7); else g.ellipse(x, y, 11 * ko, 15 * ko, 0, 0, 7); g.fill();
    } else if (tipo === 'tampa') {      // olho escuro cortado por uma pálpebra reta
      const ay = PT ? 21 : 15, corte = y - ay * ko + 2 * ay * ko * (e.tampa ?? 0.42);
      g.save(); g.beginPath(); g.rect(x - 40, corte, 80, 80); g.clip(); g.fillStyle = PRETO; g.beginPath(); g.ellipse(x, y, (PT ? 15 : 12) * ko, ay * ko, 0, 0, 7); g.fill(); g.restore();
      traco(g, PT ? 8 : 9); g.beginPath(); g.moveTo(x - (PT ? 31 : 25), corte + (PT ? s * 2 : 0)); g.lineTo(x + (PT ? 31 : 25), corte - (PT ? s * 2 : 0)); g.stroke();
    } else if (tipo === 'iris') {       // olho realista (transe): esclera clara, íris azul raiada, pupila pequena, reflexo
      g.beginPath(); g.ellipse(x, y + 4, 38, 33, 0, 0, 7); g.fillStyle = '#f4f9ff'; g.fill(); traco(g, 8); g.stroke();
      const ir = g.createRadialGradient(x, y + 4, 3, x, y + 4, 25); ir.addColorStop(0, '#f2fbff'); ir.addColorStop(0.4, '#8fd0fa'); ir.addColorStop(1, '#2478d4');
      g.fillStyle = ir; g.beginPath(); g.arc(x, y + 4, 25, 0, 7); g.fill(); traco(g, 5, '#134a96'); g.stroke();
      traco(g, 2, 'rgba(255,255,255,.6)'); for (let i = 0; i < 16; i++) { const a = i * 0.3927; g.beginPath(); g.moveTo(x + Math.cos(a) * 10, y + 4 + Math.sin(a) * 10); g.lineTo(x + Math.cos(a) * 22, y + 4 + Math.sin(a) * 22); g.stroke(); }
      g.fillStyle = '#06122e'; g.beginPath(); g.arc(x, y + 4, 8, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 9, y - 5, 5, 0, 7); g.fill();
      traco(g, 11); g.beginPath(); g.arc(x, y + 8, 46, Math.PI * 1.14, Math.PI * 1.86); g.stroke();
    } else if (tipo === 'arco') {
      g.beginPath(); g.arc(x, y + 10, 24, Math.PI * 1.14, Math.PI * 1.86); g.stroke();
    } else if (tipo === 'linha') {
      g.beginPath(); g.moveTo(x - 22, y); g.lineTo(x + 22, y); g.stroke();
    } else if (tipo === 'meia') {
      g.beginPath(); g.arc(x, y, 26, 0, Math.PI); g.closePath(); g.fillStyle = '#fff'; g.fill(); traco(g, 9); g.stroke();
      g.fillStyle = PRETO; g.beginPath(); g.arc(x + lx * 10, y + 9, 8, 0, 7); g.fill();
    } else if (tipo === 'x') {
      g.beginPath(); g.moveTo(x - 18, y - 18); g.lineTo(x + 18, y + 18); g.moveTo(x + 18, y - 18); g.lineTo(x - 18, y + 18); g.stroke();
    }
    // sobrancelha
    const [alt, inc] = (s > 0 && e.sobrD) || e.sobr, by = y - 52 * (tipo === 'iris' ? 1.25 : 1) + alt;
    // ponta de dentro (perto do nariz) desce quando inc > 0 (bravo) e sobe quando inc < 0 (aflito)
    if (PT && tipo !== 'iris') {      // sobrancelha pintada: crescente grosso no meio, fino nas pontas, na cor do cabelo escurecida
      const x0 = x + s * 32, y0 = by - 6 - inc * 0.5, x1 = x - s * 30, y1 = by - 6 + inc * 0.5, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, arq = (s > 0 && e.arqD != null ? e.arqD : e.arq) ?? 1;
      traco(g, 10.5, sombrear(p.cabelo.cor || '#8b5a3c', -0.42)); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx, my - 17 * arq, x1, y1); g.stroke();
    } else { traco(g, tipo === 'iris' ? 17 : 10); g.beginPath(); g.moveTo(x + s * 28, by - inc * 0.5); g.lineTo(x - s * 24, by + inc * 0.5); g.stroke(); }
  }
  // boca
  const bx = fx, by = fy + 72, fala = p.fala || 0;
  let boca = e.boca;
  if (fala > 0.15 && (boca === 'linha' || boca === 'sorriso' || boca === 'triste' || boca === 'bico')) boca = 'o';
  traco(g, 9);
  if (boca === 'tracinho') { g.beginPath(); g.moveTo(bx - 13, by - 8); g.lineTo(bx + 13, by - 8); g.stroke(); }
  else if (boca === 'onda') { g.beginPath(); g.moveTo(bx - 26, by - 4); g.bezierCurveTo(bx - 12, by - 22, bx - 2, by + 10, bx + 8, by - 6); g.bezierCurveTo(bx + 14, by - 14, bx + 22, by - 10, bx + 28, by - 2); g.stroke(); }
  else if (boca === 'torto') { g.beginPath(); g.moveTo(bx - 20, by - 6); g.quadraticCurveTo(bx + 16, by + 12, bx + 38, by - 22); g.stroke(); }
  else if (boca === 'sorrisao' && PT) {     // sorriso aberto: crescente escuro e largo, com quatro dentes acompanhando a borda de cima
    const y0 = by - 30, mw = 70, topo = dx => { const t = (dx + mw) / (2 * mw); return y0 + 48 * t * (1 - t); };
    g.beginPath(); g.moveTo(bx - mw, y0); g.quadraticCurveTo(bx, y0 + 22, bx + mw, y0); g.quadraticCurveTo(bx, y0 + 80, bx - mw, y0); g.closePath();
    g.fillStyle = '#2a1719'; g.fill(); g.save(); g.clip(); g.fillStyle = '#fdf6ec'; for (const dx of [-34, -17, 0, 17, 34]) g.fillRect(bx + dx - 7, topo(dx) + 3.5, 14, 11); g.restore();
    traco(g, 7, '#2a1719'); g.stroke();
  }
  else if (boca === 'sorrisao') {
    g.beginPath(); g.moveTo(bx - 64, by - 22); g.quadraticCurveTo(bx, by - 12, bx + 64, by - 22); g.quadraticCurveTo(bx, by + 78, bx - 64, by - 22); g.closePath();
    g.fillStyle = '#3a1512'; g.fill(); g.save(); g.clip(); g.fillStyle = '#fff'; g.fillRect(bx - 64, by - 26, 128, 30); traco(g, 4); for (const dx of [-36, -12, 12, 36]) { g.beginPath(); g.moveTo(bx + dx, by - 26); g.lineTo(bx + dx, by + 4); g.stroke(); } g.beginPath(); g.moveTo(bx - 64, by + 4); g.lineTo(bx + 64, by + 4); g.stroke(); g.restore();
    traco(g, 9); g.stroke();
  }
  else if (boca === 'linha') { g.beginPath(); g.moveTo(bx - 26, by); g.lineTo(bx + 26, by); g.stroke(); }
  else if (boca === 'sorriso') { g.beginPath(); g.arc(bx, by - 22, 40, Math.PI * 0.2, Math.PI * 0.8); g.stroke(); }
  else if (boca === 'triste') { g.beginPath(); g.arc(bx, by + 34, 36, Math.PI * 1.22, Math.PI * 1.78); g.stroke(); }
  else if (boca === 'bico') { g.beginPath(); if (PT) { g.ellipse(bx + 10, by - 22, 16, 7, -0.2, 0, 7); g.fillStyle = '#2a1719'; g.fill(); } else { g.arc(bx + 10, by, 9, 0, 7); g.stroke(); } }
  else if (boca === 'o') {
    const a = 0.35 + 0.65 * (fala || 0.6);
    g.beginPath(); g.ellipse(bx, by + 4, 22 + 6 * a, 8 + 20 * a, 0, 0, 7); g.fillStyle = '#3a1512'; g.fill(); g.stroke();
  } else if (boca === 'dentes') {
    g.beginPath(); g.roundRect(bx - 50, by - 22, 100, 46, 18); g.fillStyle = '#fff'; g.fill(); traco(g, 9); g.stroke();
    traco(g, 6); g.beginPath(); g.moveTo(bx - 50, by + 1); g.lineTo(bx + 50, by + 1); for (const dx of [-25, 0, 25]) { g.moveTo(bx + dx, by - 22); g.lineTo(bx + dx, by + 24); } g.stroke();
  } else if (boca === 'riso') {
    const a = 0.7 + 0.3 * Math.max(fala, 0.4);
    g.beginPath(); g.moveTo(bx - 46, by - 12); g.quadraticCurveTo(bx, by + 78 * a, bx + 46, by - 12); g.closePath(); g.fillStyle = '#3a1512'; g.fill(); traco(g, 9); g.stroke();
    g.save(); g.clip(); g.fillStyle = '#e8605a'; g.beginPath(); g.ellipse(bx, by + 44 * a, 26, 16, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(bx - 46, by - 14, 92, 14); g.restore();
  } else if (boca === 'zigue') {
    g.beginPath(); g.moveTo(bx - 34, by + 4); for (let i = 1; i <= 6; i++) g.lineTo(bx - 34 + i * 11.4, by + (i % 2 ? -8 : 8)); g.stroke();
  }
  }
  // barba / bigode (traço) — no estilo pintado, ver o bloco PT logo abaixo
  if (!PT && p.barba === 'bigode') { traco(g, 12); g.beginPath(); g.moveTo(bx - 40, by - 22); g.quadraticCurveTo(bx, by - 40, bx + 40, by - 22); g.stroke(); }
  if (PT && p.barba) {      // estilo pintado: forma cheia na cor do cabelo, ancorada na boca (my = fy - 8 + 55)
    const mx = fx, my = fy + 47, cor = p.cabelo?.cor || '#5c3d2c'; g.fillStyle = cor;
    if (p.barba === 'bigode') { g.beginPath(); g.moveTo(mx - 38, my - 12); g.quadraticCurveTo(mx - 20, my - 30, mx, my - 20); g.quadraticCurveTo(mx + 20, my - 30, mx + 38, my - 12); g.quadraticCurveTo(mx + 20, my - 18, mx, my - 12); g.quadraticCurveTo(mx - 20, my - 18, mx - 38, my - 12); g.fill(); }
    if (p.barba === 'cavanhaque') { g.beginPath(); g.moveTo(mx - 18, my + 20); g.quadraticCurveTo(mx, my + 70, mx + 18, my + 20); g.closePath(); g.fill(); }
  }
  if (!PT && p.barba === 'cavanhaque') { g.fillStyle = p.cabelo?.cor || PRETO; g.beginPath(); g.moveTo(bx - 20, by + 30); g.lineTo(bx, by + 76); g.lineTo(bx + 20, by + 30); g.closePath(); g.fill(); }
  // suor (medo, esforço) e rubor de raiva
  if (p.suor) { g.fillStyle = '#8fd0ff'; traco(g, 5); for (const [dx, dy] of [[150, -70], [168, -20]]) { g.beginPath(); g.moveTo(cx + dx, cy + dy - 18); g.quadraticCurveTo(cx + dx + 14, cy + dy + 8, cx + dx, cy + dy + 12); g.quadraticCurveTo(cx + dx - 14, cy + dy + 8, cx + dx, cy + dy - 18); g.fill(); g.stroke(); } }
  g.restore();
}

function cabeloAtras(g, p, cx, cy, rx, ry) {
  const c = p.cabelo; if (!c) return;
  g.fillStyle = c.cor || PRETO; traco(g);
  if (c.tipo === 'longo') { g.beginPath(); g.ellipse(cx, cy + 30, rx + 22, ry + 60, 0, 0, 7); g.fill(); g.stroke(); }
  if (c.tipo === 'coque') { g.beginPath(); g.arc(cx, cy - ry - 22, 52, 0, 7); g.fill(); g.stroke(); }
  if (c.tipo === 'rabo') { g.beginPath(); g.ellipse(cx - rx - 10, cy + 40, 40, 90, 0.3, 0, 7); g.fill(); g.stroke(); }
}

function cabeloFrente(g, p, cx, cy, rx, ry) {
  const c = p.cabelo; if (!c) return;
  g.fillStyle = c.cor || PRETO;
  if (c.tipo === 'curto' || c.tipo === 'coque' || c.tipo === 'rabo') { g.beginPath(); g.ellipse(cx, cy - ry * 0.98, rx * 1.1, ry * 0.62, 0, 0, 7); g.fill(); traco(g, 9); g.stroke(); }
  if (c.tipo === 'lado') {            // calva com cabelo dos lados (o chefe, o imperador velho)
    g.beginPath(); g.ellipse(cx - rx * 0.95, cy - 30, rx * 0.42, ry * 0.9, 0.2, 0, 7); g.ellipse(cx + rx * 0.95, cy - 30, rx * 0.42, ry * 0.9, -0.2, 0, 7); g.fill();
    g.beginPath(); g.ellipse(cx, cy - ry * 1.12, rx * 0.8, ry * 0.3, 0, 0, 7); g.fill();
  }
  if (c.tipo === 'franja') { g.beginPath(); g.moveTo(cx - rx, cy - 40); g.quadraticCurveTo(cx - 40, cy - ry * 0.4, cx + 20, cy - ry * 0.72); g.quadraticCurveTo(cx + rx * 0.8, cy - ry * 0.6, cx + rx, cy - 60); g.lineTo(cx + rx, cy - ry - 10); g.lineTo(cx - rx, cy - ry - 10); g.closePath(); g.fill(); traco(g, 9); g.stroke(); }
  if (c.tipo === 'longo') { g.beginPath(); g.ellipse(cx, cy - ry * 0.95, rx * 1.1, ry * 0.6, 0, 0, 7); g.fill(); }
}

function chapeu(g, p, cx, cy, rx, ry) {
  const h = p.chapeu; if (!h) return;
  const c = h.cor || '#2c2c34', c2 = h.cor2 || '#e0b33a', topo = cy - ry;
  g.fillStyle = c; traco(g);
  switch (h.tipo) {
    case 'quepe':     // militar, maquinista, guarda
      g.beginPath(); g.roundRect(cx - 128, topo - 70, 256, 96, [44, 44, 6, 6]); g.fill(); g.stroke();
      g.fillStyle = c2; g.fillRect(cx - 124, topo - 8, 248, 22); g.strokeRect(cx - 128, topo - 8, 256, 26);
      g.fillStyle = sombrear(c, -0.3); g.beginPath(); g.ellipse(cx + 14 * (p.vira ?? 1), topo + 30, 150, 22, 0, 0, Math.PI); g.fill(); g.stroke();
      break;
    case 'capacete':  // obra, soldado, mineiro
      g.beginPath(); g.ellipse(cx, topo + 34, rx + 8, ry * 0.78, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.roundRect(cx - rx - 26, topo + 26, (rx + 26) * 2, 24, 12); g.fill(); g.stroke();
      g.fillStyle = c2; g.fillRect(cx - 12, topo - 86, 24, 110);
      break;
    case 'coroa':
      g.fillStyle = c2; g.beginPath(); g.moveTo(cx - 120, topo + 30); g.lineTo(cx - 132, topo - 80); g.lineTo(cx - 66, topo - 24); g.lineTo(cx, topo - 104); g.lineTo(cx + 66, topo - 24); g.lineTo(cx + 132, topo - 80); g.lineTo(cx + 120, topo + 30); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#d33'; for (const dx of [-66, 0, 66]) { g.beginPath(); g.arc(cx + dx, topo + 2, 11, 0, 7); g.fill(); }
      break;
    case 'cartola':
      g.beginPath(); g.roundRect(cx - 96, topo - 150, 192, 170, 10); g.fill(); g.stroke();
      g.fillStyle = c2; g.fillRect(cx - 92, topo - 16, 184, 22);
      g.fillStyle = c; g.beginPath(); g.roundRect(cx - 160, topo + 8, 320, 26, 13); g.fill(); g.stroke();
      break;
    case 'bone':
      g.beginPath(); g.ellipse(cx, topo + 40, rx + 4, ry * 0.7, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.ellipse(cx + 110 * (p.vira ?? 1), topo + 42, 110, 20, 0, 0, 7); g.fill(); g.stroke();
      break;
    case 'palha':
      g.fillStyle = c2; g.beginPath(); g.ellipse(cx, topo + 26, rx + 90, 30, 0, 0, 7); g.fill(); g.stroke();
      g.beginPath(); g.ellipse(cx, topo + 24, 120, 88, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = c; g.fillRect(cx - 118, topo, 236, 20);
      break;
    case 'gorro':
      g.beginPath(); g.ellipse(cx, topo + 44, rx + 2, ry * 0.86, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = c2; g.beginPath(); g.roundRect(cx - rx - 8, topo + 28, (rx + 8) * 2, 36, 16); g.fill(); g.stroke();
      break;
    case 'bicorne':   // capitão, pirata
      g.beginPath(); g.moveTo(cx - 200, topo + 30); g.quadraticCurveTo(cx, topo - 190, cx + 200, topo + 30); g.quadraticCurveTo(cx, topo - 10, cx - 200, topo + 30); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = c2; g.beginPath(); g.arc(cx, topo - 44, 20, 0, 7); g.fill(); g.stroke();
      break;
    case 'lenco':     // marinheiro, camponês
      g.beginPath(); g.ellipse(cx, topo + 50, rx + 2, ry * 0.9, 0, Math.PI * 1.02, Math.PI * 1.98); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(cx + rx - 10, topo + 60); g.lineTo(cx + rx + 60, topo + 96); g.lineTo(cx + rx + 30, topo + 30); g.closePath(); g.fill(); g.stroke();
      break;
    case 'chef':
      g.fillStyle = '#fff'; g.beginPath(); g.roundRect(cx - 100, topo - 30, 200, 70, 8); g.fill(); g.stroke();
      for (const dx of [-70, 0, 70]) { g.beginPath(); g.arc(cx + dx, topo - 60, 62, 0, 7); g.fill(); g.stroke(); }
      g.fillRect(cx - 92, topo - 60, 184, 60);
      break;
    default:
  }
}

function agua(g, fase) {
  g.save(); g.globalCompositeOperation = 'source-atop';
  g.fillStyle = 'rgba(196,220,246,.46)'; g.fillRect(-100, -300, 800, 1700);
  g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2.6; g.lineJoin = 'round';
  for (let i = 0; i < 120; i++) {
    const r0 = n => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
    const cx = r0(1) * 640 - 20 + Math.sin(fase + i) * 10, cy = r0(2) * 1150 - 200 + Math.cos(fase * 0.8 + i * 1.7) * 10, R = 16 + r0(3) * 26, N = 7, P = [];
    for (let k = 0; k < N; k++) { const a = k / N * 6.2832, rr = R * (0.7 + 0.6 * r0(4 + k) + 0.12 * Math.sin(fase * 1.3 + k + i)); P.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
    g.beginPath(); for (let k = 0; k <= N; k++) { const a = P[k % N], b = P[(k + 1) % N], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; if (!k) g.moveTo(mx, my); else g.quadraticCurveTo(a[0], a[1], mx, my); }
    g.stroke();
  }
  g.restore();
}

// ----------------------------------------------------------------------------- feições do estilo pintado
// Tiradas do original ampliado (METODO-ROSTO.md). Tudo é FORMA CHEIA em marrom médio, nunca traço preto de largura fixa:
// sobrancelha = arco grosso no meio com as pontas CORTADAS; olho fechado = barra de pontas redondas; boca pequena = "lente"
// (pontas finas, barriga no meio); boca aberta = crescente de cantos redondos com 4 dentes no MEIO da faixa escura
// (2 retângulos no centro, 2 cunhas nas pontas). Medidas em unidades do canvas (W da cabeça = 328; olhos a ±44).
const FE = '#5c3d2c', DENTE = '#fbeadc';
const Q = (a, c, b) => t => { const u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]; };
function catmull(P) { const n = P.length - 1; return t => { const k = Math.min(n - 1, Math.floor(t * n)), u = t * n - k, p0 = P[Math.max(0, k - 1)], p1 = P[k], p2 = P[k + 1], p3 = P[Math.min(n, k + 2)];
  const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u * u * u); return [f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]; }; }
// faixa de largura variável ao longo da curva P(t); pontas 'reta' (corte) ou 'redonda'
function faixa(g, P, larg, pontas = 'reta', n = 30) {
  const E = [], D = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, [x, y] = P(t), a = P(Math.max(0, t - 0.005)), b = P(Math.min(1, t + 0.005));
    let nx = a[1] - b[1], ny = b[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; const w = Math.max(0, larg(t)) / 2;
    E.push([x + nx * w, y + ny * w]); D.push([x - nx * w, y - ny * w]);
  }
  g.beginPath(); g.moveTo(E[0][0], E[0][1]); for (let i = 1; i <= n; i++) g.lineTo(E[i][0], E[i][1]); for (let i = n; i >= 0; i--) g.lineTo(D[i][0], D[i][1]); g.closePath(); g.fill();
  if (pontas === 'redonda') for (const t of [0, 1]) { const [x, y] = P(t), w = larg(t) / 2; if (w > 0.3) { g.beginPath(); g.arc(x, y, w, 0, 7); g.fill(); } }
}
// a "lente": boca pequena de pontas finas
function lente(g, x, y, L, esp, ang = 0, curva = 2) { g.save(); g.translate(x, y); g.rotate(ang); faixa(g, Q([-L / 2, 0], [0, curva * 2], [L / 2, 0]), t => esp * Math.pow(Math.sin(Math.PI * t), 0.8)); g.restore(); }
// boca aberta: crescente de cantos redondos; dentro, a fileira de dentes no meio da faixa escura
function bocaAberta(g, x, y, { meia = 60, inc = 0, cima = 3.7, fundo = 34, dTopo = 6.5, dAlt = 10, dMeia = 43, dCunha = 17, dGap = 23, dVao = 5.5, cor = FE } = {}) {
  g.save(); g.translate(x, y); g.rotate(inc);
  const R = 4, m = meia - R, up = u => cima * (1 - u * u) - R, lo = u => fundo * (1 - u * u) + R;      // bordas visíveis (o traço de 2R arredonda os cantos)
  g.beginPath(); g.moveTo(-m, 0); g.quadraticCurveTo(0, 2 * cima, m, 0); g.quadraticCurveTo(0, 2 * fundo, -m, 0); g.closePath();
  g.fillStyle = cor; g.fill(); g.lineWidth = 2 * R; g.lineJoin = 'round'; g.strokeStyle = cor; g.stroke();
  if (dAlt > 0) {
    const topo = xx => up(xx / meia) + dTopo, k = dAlt / dCunha, fundoD = xx => Math.min(topo(xx) + dAlt, topo(Math.sign(xx || 1) * dMeia) + k * (dMeia - Math.abs(xx)));
    const dente = (a, b) => { g.beginPath(); const N = 8; for (let i = 0; i <= N; i++) { const xx = a + (b - a) * i / N; i ? g.lineTo(xx, topo(xx)) : g.moveTo(xx, topo(xx)); } for (let i = N; i >= 0; i--) { const xx = a + (b - a) * i / N; g.lineTo(xx, Math.max(topo(xx), fundoD(xx))); } g.closePath(); g.fill(); };
    g.fillStyle = DENTE; const h = dVao / 2;
    dente(-dMeia, -dGap - h); dente(-dGap + h, -h); dente(h, dGap - h); dente(dGap + h, dMeia);
  }
  g.restore();
}
// nomes da tabela legada cujos olhos/bocas não existem no estilo pintado: no pintado viram a expressão mais próxima
const ALIAS_PT = { sorridente: 'simpatico', riso: 'radiante', convencido: 'malicia', desconfiado: 'incomodado', furioso: 'irritado', medo: 'susto', grito: 'susto', entediado: 'sonolento', tonto: 'transe' };
export const EXPR_PT = {
  // olhos: ponto (oval escura) · tampa (oval cortada por pálpebra reta; tampa = fração escondida) · linha (fechado) · arco (feliz) · aro (anel com pupila)
  // sobr/sobrD: [altura, inclinação] (inclinação > 0 = ponta de dentro desce) · arq: curvatura · incO: inclinação da pálpebra/olho fechado (°)
  neutro:     { olhos: 'ponto', sobr: [0, 0], boca: 'linha' },
  serio:      { olhos: 'tampa', tampa: 0.19, sobr: [-4, 2], sobrD: [10, 2], arq: 1.4, arqD: 1.2, boca: 'bico' },      // q165-260 medido: esq. 0,058 · dir. 0,106 da largura da pele abaixo do topo                         // q160
  esperto:    { olhos: 'tampa', tampa: 0.25, tampaD: 0.33, sobr: [-7, 6], sobrD: [10, 4], arq: 0.85, arqD: 0.8, boca: 'torto' },             // q1160
  simpatico:  { olhos: 'ponto', sobr: [-3, 0], boca: 'linha' },                                                      // q186-194: as duas no mesmo nível                                         // q186
  feliz:      { olhos: 'arco', sobr: [-5, -2], boca: 'sorriso' },                                                        // q200
  sonolento:  { olhos: 'tampa', tampa: 0.45, sobr: [-6, -4], boca: 'bico' },                                            // q300
  irritado:   { olhos: 'tampa', tampa: 0.36, sobr: [20, 16], sobrD: [8, 22], arq: 1, boca: 'triste' },      // q590: sobrancelha solta da pálpebra, meia pupila                 // q590
  susto:      { olhos: 'aro', sobr: [-20, -10], boca: 'onda' },                                                          // q80
  incomodado: { olhos: 'linha', curvaO: 1.5, incO: -4, sobr: [18, -6], sobrD: [18, 6], boca: 'onda' },
  euforia:    { olhos: 'aro', aro: 1.12, sobr: [-14, -10], boca: 'sorrisao' },                                          // q1097
  alegre:     { olhos: 'ponto', sobr: [2, -10], boca: 'sorrisao' },                                                      // q1130
  radiante:   { olhos: 'linha', sobr: [-8, -10], boca: 'sorrisao' },                                                     // q1100
  malicia:    { olhos: 'linha', sobr: [-70, 0], sobrD: [-19, 2], arqD: 0.8, boca: 'malicia' },                                       // q90
  satisfeito: { olhos: 'linha', sobr: [-6, -4], boca: 'sorriso' },                                                       // q1168
  piscadela:  { olhos: 'linha', olhoD: 'tampa', tampaD: 0.3, sobr: [-2, 0], sobrD: [6, 4], boca: 'torto' },
  transe:     { olhos: 'iris', sobr: [-6, 12], boca: 'tracinho' },
  dorme:      { olhos: 'linha', curvaO: 1.5, incO: -4, sobr: [18, -6], sobrD: [18, 6], boca: 'tracinho' },               // q5
};
function feicoesPT(g, p, e, fx, fy, lx, ly) {
  const COR = p.feicao || FE, ey = fy - 8, sep = 42.6 * (p.aperta || 1), pisca = p.pisca ? 1 : 0, ko = p.olho || 1;
  g.save(); if (PELE) g.clip(PELE); if (PELE_REC) g.clip(PELE_REC);
  g.fillStyle = COR; g.strokeStyle = COR; g.lineCap = 'round'; g.lineJoin = 'round';
  const D = (s, k, k2) => (s > 0 && e[k2] != null ? e[k2] : e[k]);
  for (const s of [-1, 1]) {
    const x = fx + s * sep, y = ey, tipo = pisca ? 'linha' : (s > 0 && e.olhoD ? e.olhoD : e.olhos);
    const incO = (D(s, 'incO', 'incOD') ?? 0) * Math.PI / 180, kO = Math.tan(incO) * 29;
    g.fillStyle = COR;
    if (tipo === 'ponto') { const k2 = ko * (e.olhoK || 1); g.beginPath(); g.ellipse(x + lx * 6, y + ly * 4, 15.4 * k2, 21 * k2, 0, 0, 7); g.fill(); }
    else if (tipo === 'tampa') {
      const t = D(s, 'tampa', 'tampaD') ?? 0.2, yl = y - 21 * ko + 42 * ko * t, fora = [x + s * 25.5, yl - kO], dentro = [x - s * 25.5, yl + kO];
      g.save(); g.beginPath(); g.moveTo(fora[0], fora[1]); g.lineTo(dentro[0], dentro[1]); g.lineTo(dentro[0], y + 60); g.lineTo(fora[0], y + 60); g.closePath(); g.clip();
      g.beginPath(); g.ellipse(x + lx * 6, y, 15.4 * ko, 21 * ko, 0, 0, 7); g.fill(); g.restore();
      faixa(g, Q(fora, [(fora[0] + dentro[0]) / 2, (fora[1] + dentro[1]) / 2], dentro), () => 8.5, 'redonda');
      if (e.brilho) { g.fillStyle = '#fff4ea'; g.beginPath(); g.arc(x + lx * 6 - 5, yl + 9, 4.8, 0, 7); g.fill(); g.fillStyle = COR; }
    } else if (tipo === 'linha') {
      const cv = e.curvaO || 0, L = e.linhaL || 23; faixa(g, Q([x + s * L, y - kO], [x, y + cv * 2], [x - s * L, y + kO]), () => 9, 'redonda');      // q90/q212/q1100: 0,196 da largura da pele
    } else if (tipo === 'arco') {
      faixa(g, Q([x - 28, y + 7], [x, y - 30], [x + 28, y + 7]), () => 8, 'redonda');
    } else if (tipo === 'aro') {
      const r = 37.5 * (e.aro || 1); g.lineWidth = 10; g.beginPath(); g.ellipse(x, y, r, r * (e.aroY || 1), 0, 0, 7); g.stroke();
      g.beginPath(); g.arc(x + lx * 10, y + ly * 8 + 1, 6.8 * (e.aro || 1), 0, 7); g.fill();
    } else if (tipo === 'iris') {
      g.save(); g.beginPath(); g.ellipse(x, y + 4, 38, 33, 0, 0, 7); g.fillStyle = '#f4f9ff'; g.fill(); traco(g, 8, COR); g.stroke();
      const ir = g.createRadialGradient(x, y + 4, 3, x, y + 4, 25); ir.addColorStop(0, '#f2fbff'); ir.addColorStop(0.4, '#8fd0fa'); ir.addColorStop(1, '#2478d4');
      g.fillStyle = ir; g.beginPath(); g.arc(x, y + 4, 25, 0, 7); g.fill(); traco(g, 5, '#134a96'); g.stroke();
      traco(g, 2, 'rgba(255,255,255,.6)'); for (let i = 0; i < 16; i++) { const a = i * 0.3927; g.beginPath(); g.moveTo(x + Math.cos(a) * 10, y + 4 + Math.sin(a) * 10); g.lineTo(x + Math.cos(a) * 22, y + 4 + Math.sin(a) * 22); g.stroke(); }
      g.fillStyle = '#06122e'; g.beginPath(); g.arc(x, y + 4, 8, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 9, y - 5, 5, 0, 7); g.fill(); g.restore();
      g.fillStyle = COR;
    }
    // sobrancelha: arco grosso no meio, pontas cortadas
    // alt = 0 põe o CENTRO da sobrancelha 55 acima do centro do olho (medido); ela fica 5 para dentro do eixo do olho
    const [alt, inc] = D(s, 'sobr', 'sobrD'), arq = D(s, 'arq', 'arqD') ?? 1, by = y - (tipo === 'iris' ? 71 : 55) + alt + 4.5 * arq, xs = x - s * 5;
    const fo = [xs + s * 24, by - inc * 0.5], de = [xs - s * 24, by + inc * 0.5];      // largura medida: 0,19 da pele
    faixa(g, Q(fo, [(fo[0] + de[0]) / 2, (fo[1] + de[1]) / 2 - 14 * arq], de), t => 11.5 - 3 * (2 * t - 1) ** 2);
  }
  // boca (âncora: ey + 55, no eixo do rosto)
  const bx = fx, my = ey + 55, fala = p.fala || 0;
  let boca = e.boca; if (fala > 0.15 && (boca === 'linha' || boca === 'bico' || boca === 'tracinho')) boca = 'o';
  g.fillStyle = COR;
  if (boca === 'bico') lente(g, bx - 1, my - 2, 32, 13, -0.3, 1);
  else if (boca === 'tracinho') lente(g, bx - 1, my + 4, 46, 11, -0.3, 1.5);      // q74: 0,133 × 0,07 da pele
  else if (boca === 'linha') lente(g, bx - 3, my - 1, 40, 7.5, -0.08, 1.5);
  else if (boca === 'sorriso') faixa(g, Q([bx - 26, my - 14], [bx, my + 16], [bx + 26, my - 14]), t => 11 * Math.pow(Math.sin(Math.PI * t), 0.75));
  else if (boca === 'torto') faixa(g, Q([bx - 18, my - 4], [bx + 4, my + 8], [bx + 27, my - 16]), t => 12 * Math.pow(Math.sin(Math.PI * (0.13 + 0.87 * t)), 0.7));
  else if (boca === 'triste') faixa(g, Q([bx - 24, my + 4], [bx - 6, my - 16], [bx + 24, my + 2]), t => 11 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.75)), 0.8));      // q590: cunha, mais grossa à esquerda
  else if (boca === 'onda') faixa(g, catmull([[bx - 47, my + 13], [bx - 33, my + 14], [bx - 14, my - 3], [bx, my - 11], [bx + 14, my - 3], [bx + 33, my + 14], [bx + 48, my + 18]]), t => 3.5 + 6.5 * Math.sin(Math.PI * t), 'redonda', 40);
  else if (boca === 'sorrisao') bocaAberta(g, bx - 2, my - 8, { meia: 66, fundo: 32, dMeia: 47, dCunha: 19, dGap: 25, cor: COR });
  else if (boca === 'malicia') bocaAberta(g, bx + 1, my - 1, { meia: 52, inc: -0.2, cima: -2.2, fundo: 14, dTopo: 6.4, dAlt: 5.6, dMeia: 29.6, dCunha: 9, dGap: 19.3, dVao: 6, cor: COR });
  else if (boca === 'o') { const a = 0.35 + 0.65 * (fala || 0.6); g.beginPath(); g.ellipse(bx, my + 6, 12 + 5 * a, 5 + 14 * a, 0, 0, 7); g.fill(); }
  g.restore();
}

// escurece/clareia em PROPORÇÃO da luminosidade (sombrear soma: num marrom escuro, -0,3 vira preto puro)
function suave(a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
export function tonal(hex, m) {
  const c = new THREE.Color(hex); const h = {}; c.getHSL(h);
  c.setHSL(h.h, h.s, Math.min(1, Math.max(0, h.l * m))); return '#' + c.getHexString();
}

export function sombrear(hex, k) {
  const c = new THREE.Color(hex); const h = {}; c.getHSL(h);
  c.setHSL(h.h, h.s, Math.min(1, Math.max(0, h.l + k))); return '#' + c.getHexString();
}

// Desenha o boneco inteiro. `mao(g, x, y, lado)` (opcional) desenha um objeto 2D preso à mão.
export function desenharBoneco(g, p) {
  g.save(); g.scale(ESC, ESC); g.clearRect(0, 0, DW, DH);
  PRETO = p.traco || NANQUIM; PT = p.cabelo?.tipo === 'capacete';
  if (p.vira === -1) { g.translate(DW, 0); g.scale(-1, 1); }
  const esm = p.esmaga || 0;                        // squash/stretch em torno da sola
  if (esm) { g.translate(DW / 2, SOLA); g.scale(1 + esm * 0.5, 1 - esm); g.translate(-DW / 2, -SOLA); }
  const dy = p.pernas || 0, kk = dy > 100 ? (SOLA - 4) / (SOLA + dy - 96) : 1;       // pernas muito longas não cabem no cartão: o desenho encolhe em torno da sola e o cartão cresce o mesmo tanto (ver pose)
  if (kk < 1) { g.translate(DW / 2, SOLA); g.scale(kk, kk); g.translate(-DW / 2, -SOLA); }
  if (dy) g.translate(0, -dy);      // pernas longas: tudo sobe, a sola fica onde está
  const atrasE = p.bracoE_atras, atrasD = p.bracoD_atras;
  let mE, mD;
  if (atrasE) mE = braco(g, -1, p.bracoE || 'solto', p);
  if (atrasD) mD = braco(g, 1, p.bracoD || 'solto', p);
  desenharCorpo(g, p);
  if (!atrasE) mE = braco(g, -1, p.bracoE || 'solto', p);
  if (!atrasD) mD = braco(g, 1, p.bracoD || 'solto', p);
  if (p.objeto) p.objeto(g, { e: mE, d: mD });
  desenharCabeca(g, p);
  if (p.treme) { traco(g, 6); for (const s of [-1, 1]) for (const dy of [-60, 0, 60]) { g.beginPath(); g.moveTo(300 + s * 196, 316 + dy - 14); g.quadraticCurveTo(300 + s * 206, 316 + dy, 300 + s * 196, 316 + dy + 14); g.stroke(); } }
  if (p.agua != null) agua(g, p.agua);
  g.restore();
  if (PT && p.aura !== 0) {
    const c = g.canvas, a = AURA || (AURA = document.createElement('canvas')); a.width = c.width; a.height = c.height;
    const ga = a.getContext('2d'); ga.clearRect(0, 0, a.width, a.height); ga.drawImage(c, 0, 0);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height);
    g.shadowColor = `rgba(14,8,6,${p.aura ?? 0.45})`; g.shadowBlur = 14 * ESC; g.drawImage(a, 0, 0); g.shadowColor = 'transparent'; g.shadowBlur = 0; g.filter = `blur(${0.8 * ESC}px)`; g.drawImage(a, 0, 0); g.filter = 'none'; g.restore();
  }
  const sobe = m => m && [DW / 2 + (m[0] - DW / 2) * kk, SOLA + (m[1] - dy - SOLA) * kk];
  return { e: sobe(mE), d: sobe(mD), k: kk };
}

// alturas do boneco EM PÉ, em metros acima da sola (escala 1), para enquadrar sem adivinhar. topo = topo da cabeça sem o
// cabelo. Conferido na ficha do herói da torrada (pernas 215, estilo pintado): topo 2,30 · rosto 1,96 · queixo 1,61,
// e as três linhas caem no topo da cabeça, no meio do rosto e no queixo. A ficha (node render.mjs ficha) desenha estas linhas.
export function medidas(v = {}) {
  const pt = v.cabelo?.tipo === 'capacete', dy = v.pernas || 0, cy = pt ? 321 : 316, ry = pt ? 152.5 : 160;
  const m = y => Math.round((SOLA + dy - y) * M * 1000) / 1000;
  return { topo: m(cy - ry), rosto: m(cy), queixo: m(cy + ry) };
}

// posição da mão no MUNDO relativa à base do cartão (para prender um objeto 3D à mão): devolve [dx, dy] em metros
export const maoNoMundo = ([hx, hy], vira = 1) => [(hx - DW / 2) * M * (vira === -1 ? -1 : 1), (SOLA - hy) * M];

// ----------------------------------------------------------------------------- cartões no mundo 3D
const _alvo = new THREE.Vector3();

export function criarElenco(scene, { tinta = 0xffffff } = {}) {
  const todos = [];
  // origem do cartão = sola dos pés: o plano vai de y = -(DH-SOLA)·M até y = SOLA·M
  const geoBase = new THREE.PlaneGeometry(DW * M, DH * M); geoBase.translate(0, DH * M / 2 - (DH - SOLA) * M, 0);
  const sombraTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, 'rgba(0,0,0,.55)'); r.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
  })();

  function novo(nome, visual = {}) {
    const canvas = document.createElement('canvas'); canvas.width = DW * ESC; canvas.height = DH * ESC;
    const g = canvas.getContext('2d');
    const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.generateMipmaps = true;
    // sem luz: o boneco é desenho, não objeto. `tinta` mergulha o elenco na luz da cena (noite azulada, fogo quente).
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, toneMapped: false, color: tinta });
    const mesh = new THREE.Mesh(geoBase, mat);
    mesh.castShadow = true;
    mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });
    const blob = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.7), new THREE.MeshBasicMaterial({ map: sombraTex, transparent: true, depthWrite: false, opacity: 0.6 }));
    blob.rotation.x = -Math.PI / 2; blob.renderOrder = 1;
    const grupo = new THREE.Group(); grupo.add(mesh, blob); grupo.visible = false; scene.add(grupo);
    let chave = '', maos = { e: [0, 0], d: [0, 0] };
    const ator = {
      nome, grupo, mesh, visual,
      // p: { x, y, z, escala, visivel, expr, bracoE, bracoD, fala, pisca, olhar, inclina, vira, passo, esmaga, gira, t, ... }
      pose(p, camera) {
        grupo.visible = p.visivel !== false;
        if (!grupo.visible) return;
        const d = { ...visual, ...p };
        // só redesenha quando algo VISÍVEL muda (valores arredondados): a textura não é refeita a cada subquadro
        const k = JSON.stringify([d.expr, d.bracoE, d.bracoD, q(d.fala || 0, 0.34), !!d.pisca, (d.olhar || [0, 0]).map(v => q(v, 0.04)), q(d.aperta || 1, 0.01), q(d.inclina || 0, 2),
          d.vira ?? 1, d.passo == null ? null : q(d.passo, 0.0625), q(d.esmaga || 0, 0.02), d.sentado || 0, !!d.suor, d.objetoChave || '', d.bracoE_atras, d.bracoD_atras, d.tom, String(d.alcance), !!d.treme, d.semMao || 0, d.afunda || 0, d.estica || 0, d.cabDx || 0, d.zoomCab || 1, d.achataCab || 1, d.pernas || 0, d.agua == null ? null : q(d.agua, 0.25), d.semCabeca, d.semCorpo]);
        if (k !== chave) { maos = desenharBoneco(g, d); tex.needsUpdate = true; chave = k; }
        const s = (p.escala ?? 1) / (maos.k || 1); ator._vira = d.vira ?? 1;
        grupo.position.set(p.x ?? 0, p.y ?? 0, p.z ?? 0); grupo.scale.setScalar(s);
        // olha para a câmera girando só no eixo vertical
        if (camera) { _alvo.copy(camera.position); mesh.rotation.y = Math.atan2(_alvo.x - grupo.position.x, _alvo.z - grupo.position.z); }
        mesh.rotation.z = (p.gira || 0) * Math.PI / 180;
        mesh.position.y = p.pulo || 0;
        blob.position.y = (0.014 - Math.min(0, p.y ?? 0)) / s;      // quem senta com a sola abaixo do piso (pernas longas) mantém a sombra NO piso
        blob.material.opacity = 0.6 * (p.sombra ?? 1) / (1 + (p.pulo || 0) * 1.5);      // a sombra de contato clareia quando ele sobe
        blob.visible = (p.sombra ?? 1) > 0;
      },
      mao(lado = 'd') { const [dx, dy] = maoNoMundo(maos[lado] || [300, 700], ator._vira); return [dx, dy]; },
      // posição da mão no mundo [x, y, z]: para prender um objeto 3D (bola, copo, espada) na mão do boneco
      maoMundo(lado = 'd') {
        const [dx, dy] = maoNoMundo(maos[lado] || [300, 700], ator._vira), s = grupo.scale.x, ry = mesh.rotation.y, rz = mesh.rotation.z;
        const x = dx * Math.cos(rz) - dy * Math.sin(rz), y = dx * Math.sin(rz) + dy * Math.cos(rz);
        return [grupo.position.x + s * x * Math.cos(ry), grupo.position.y + s * (y + mesh.position.y), grupo.position.z - s * x * Math.sin(ry)];
      },
      esconder() { grupo.visible = false; },
    };
    todos.push(ator);
    return ator;
  }
  return { novo, todos, esconderTodos() { todos.forEach(a => a.esconder()); }, tinta(c) { todos.forEach(a => a.mesh.material.color.set(c)); } };
}

// ----------------------------------------------------------------------------- vida: o boneco nunca congela
// Devolve os campos de "respiração" para somar à pose. semente = um número por personagem. Tudo função pura de t.
export function vida(t, semente = 0, { fps = 30 } = {}) {
  const f = Math.floor(t * fps + 1e-6);
  // pisca: 3 quadros fechados a cada 2,3 a 4,1 s (período diferente por personagem)
  const per = 70 + ((semente * 37) % 54), fase = (f + semente * 23) % per;
  // balanço em degraus de 2 quadros (animação "em dois"): o corpo oscila ±1,6° e a cabeça pende ±2°
  const td = Math.floor(f / 2) * 2 / fps;
  return {
    pisca: fase < 3,
    gira: Math.sin(td * 1.7 + semente * 2.1) * 1.6,
    inclina: Math.sin(td * 1.1 + semente * 1.3) * 2,
    pulo: Math.max(0, Math.sin(td * 2.3 + semente)) * 0.012,
  };
}

// boca de quem fala: abre e fecha em três formas, trocando a cada 3 quadros enquanto a fala citada dura
export function falando(t, t0, t1, fps = 30) {
  if (t < t0 || t > t1) return 0;
  const i = Math.floor((t - t0) * fps / 3);
  return [0.9, 0.3, 0.65, 0.15, 1.0, 0.45][i % 6];
}
