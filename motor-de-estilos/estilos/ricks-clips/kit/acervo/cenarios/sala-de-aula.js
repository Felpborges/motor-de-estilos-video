// CENÁRIO DO ACERVO · sala-de-aula — sala de aula escura do estilo: piso de taco pintado, paredes com barrado verde de
// escola, quadro-negro grande com moldura de madeira, calha com giz e apagador, relógio de parede, a carteira do herói
// (tampo de madeira clara, estrutura de tubo verde e porta-livros), cadeira puxada ao lado, lápis de cor e um caderno
// aberto (objetos/caderno.js) em cima, duas carteiras ao fundo e a mesa do professor com globo e maçã. Lâmpada desenhada
// e penumbra no chão. Origem: mapa-lingua.
//
// Contrato: export default function (K, op = {}) → { grupo, p, base }   (grupo SEM traço: contornar no montar do vídeo)
// op: {
//   quadro: fn(g, w, h)    o que está escrito/desenhado a giz (w × h = a área verde, 2,6 × 1,2 m em 2048 px de largura).
//                          Padrão: a data e umas linhas de giz. Mantenha texto na metade de cima: em médio do herói a
//                          metade de baixo do quadro cai perto da faixa da legenda (62–78 % da altura).
//   caderno: { …op do objeto caderno } | false     o caderno aberto na carteira (p.caderno: o objeto inteiro)
//   lapis: ['#e8467c', '#3f86d6', '#f2c230', '#5aa04a']   cores dos lápis de cor deitados na carteira (false = nenhum)
//   fundo: true            as duas carteiras do fundo e a mesa do professor
//   cadeira: true          a cadeira puxada ao lado da carteira
// }
// p: { carteira, carteiraY (0,74), caderno, lapis: [grupos], quadro, giz, relogio, cadeira, lamp, pen, professor, globo }
//   Os lápis são grupos deitados ao longo de x com a ponta em +x (centro no meio do lápis); p.lapisBase guarda o repouso.
// base(): lápis de volta ao repouso, caderno visível no estado 0 e no lugar, lâmpada no lugar.
// Medidas: tampo da carteira a 0,74 m, de x −0,33 a 0,33 e z −0,13 a 0,33 (carteira em z 0,1); caderno centrado em
// [0,02, 0,74, 0,1]. Herói em pé atrás da carteira em { x: 0, z: −0,5 }. Quadro-negro: área verde de y 1,22 a 2,42,
// x −1,3 a 1,3, em z −2,86. Enquadramentos: médio do herói com o quadro atrás { az 0, el 8, dist 4,6, alvo [0, 1,55, −0,4] }
// · detalhe do caderno { az 0, el 58, dist 0,85, alvo [0,15, 0,74, 0,1] } · geral { el 24, dist 8 }.
import { manchar, lapis as risco, rnd, criarOficina } from '../../lib/oficina.js';
import criarCaderno from '../objetos/caderno.js';

const FONTE = '"Montserrat", "Arial Black", sans-serif';

export default function salaDeAula(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon, chao, painel, halo } = mundo;
  const { rb, cyl, sph } = formas;
  const { semFundo, lampada, penumbra, paredePintada, pousar } = criarOficina(K);
  const o = { fundo: true, cadeira: true, lapis: ['#e8467c', '#3f86d6', '#f2c230', '#5aa04a'], ...op };
  const p = {}, grupo = new THREE.Group();

  // piso de taco: blocos de madeira em espinha, pintados
  grupo.add(semFundo(chao('#6a4428', 44, { desenhar: (g, w, h) => {
    const n = 8, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const k = i * n + j; g.fillStyle = `hsl(${24 + rnd(k) * 6}, ${34 + rnd(k + 3) * 8}%, ${24 + rnd(k + 7) * 7}%)`; g.fillRect(i * s, j * s, s, s);
      g.strokeStyle = 'rgba(20,10,4,.45)'; g.lineWidth = 2;
      if ((i + j) % 2) for (let t = 1; t < 4; t++) risco(g, i * s + t * s / 4, j * s, i * s + t * s / 4, (j + 1) * s, 1.2, k + t);
      else for (let t = 1; t < 4; t++) risco(g, i * s, j * s + t * s / 4, (i + 1) * s, j * s + t * s / 4, 1.2, k + t);
    }
    g.strokeStyle = 'rgba(15,8,3,.6)'; g.lineWidth = 3; for (let i = 0; i <= n; i++) { risco(g, i * s, 0, i * s, h, 1.5, i); risco(g, 0, i * s, w, i * s, 1.5, i + 30); }
    manchar(g, w, h, { n: 80, forca: 0.07, semente: 17, tam: 0.16, pinceladas: 140 });
  }, rep: 20 }), -4));
  // paredes: creme escurecido em cima, barrado verde de escola embaixo
  for (const [x, z, ry] of [[0, -2.9, 0], [-4.6, 2.2, Math.PI / 2], [4.6, 2.2, -Math.PI / 2]]) {
    const pa = painel(13, 7, paredePintada({ cima: '#2f2b22', baixo: '#1c3328', friso: '#4a5a40', risco: '#0b120d', luz: ry ? 0.02 : 0.06, alturaFriso: 1.15, semente: 21 + x }), { px: ry ? 2048 : 4096 });
    pa.position.set(x, 3.5, z); pa.rotation.y = ry; grupo.add(pa);
  }
  // o quadro-negro: moldura, área verde de giz, calha com giz e apagador
  const QW = 2.6, QH = 1.2;
  p.quadro = painel(QW + 0.16, QH + 0.16, (g, w, h) => {
    const m = w / (QW + 0.16);
    g.fillStyle = '#5a3a20'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(25,12,5,.6)'; g.lineWidth = m * 0.012; g.strokeRect(m * 0.04, m * 0.04, w - m * 0.08, h - m * 0.08);
    const x0 = m * 0.08, y0 = m * 0.08, iw = w - 2 * x0, ih = h - 2 * y0;
    const d = g.createLinearGradient(0, 0, w, h); d.addColorStop(0, '#26402f'); d.addColorStop(1, '#1b2e24'); g.fillStyle = d; g.fillRect(x0, y0, iw, ih);
    g.save(); g.beginPath(); g.rect(x0, y0, iw, ih); g.clip();
    manchar(g, w, h, { n: 140, forca: 0.05, semente: 9, tam: 0.12, pinceladas: 320 });
    g.globalAlpha = 0.07; g.fillStyle = '#e8ede0'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(x0 + iw * rnd(i + 2), y0 + ih * rnd(i + 8), iw * 0.14, ih * 0.08, rnd(i) * 0.6 - 0.3, 0, 7); g.fill(); }   // borrões de apagador
    g.globalAlpha = 1; g.translate(x0, y0);
    if (o.quadro) o.quadro(g, iw, ih);
    else {
      g.fillStyle = '#f1efe4'; g.strokeStyle = '#f1efe4'; g.font = `800 ${ih * 0.11}px ${FONTE}`; g.textBaseline = 'middle'; g.fillText('BOM DIA, TURMA!', iw * 0.05, ih * 0.14);
      g.lineWidth = iw * 0.003; g.lineCap = 'round'; for (let i = 0; i < 4; i++) risco(g, iw * 0.05, ih * (0.3 + i * 0.09), iw * (0.4 + rnd(i) * 0.2), ih * (0.3 + i * 0.09), 2.5, i);
    }
    g.restore();
  }, { px: 2048 });
  pousar(p.quadro, 0, 1.14, -2.86); grupo.add(p.quadro);
  const calha = rb(QW + 0.1, 0.04, 0.09, toon('#5a3a20'), 0, 1.13, -2.8, 0.008); grupo.add(calha);
  p.giz = new THREE.Group();
  for (const [x, c] of [[-0.6, '#f4f1e6'], [-0.5, '#ffb3cf'], [0.72, '#f4f1e6']]) { const gz = cyl(0.011, 0.011, 0.09, toon(c), x, 1.162, -2.79, 10); gz.rotation.z = Math.PI / 2; gz.rotation.y = rnd(x * 10) * 0.6; p.giz.add(gz); }
  p.giz.add(rb(0.16, 0.035, 0.06, toon('#3a3f4a'), 1.0, 1.168, -2.79, 0.01), rb(0.16, 0.012, 0.055, toon('#c9c3b2'), 1.0, 1.152, -2.79, 0.004));
  grupo.add(p.giz);
  // relógio de parede
  p.relogio = painel(0.38, 0.38, (g, w, h) => {
    g.fillStyle = '#2b2522'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.48, 0, 7); g.fill(); g.fillStyle = '#efe6d2'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.41, 0, 7); g.fill();
    g.fillStyle = '#2b2522'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillRect(w / 2 + Math.cos(a) * w * 0.35 - 3, h / 2 + Math.sin(a) * w * 0.35 - 3, 6, 6); }
    g.strokeStyle = '#2b2522'; g.lineCap = 'round'; g.lineWidth = w * 0.03; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 + w * 0.17, h / 2 - w * 0.12); g.stroke();
    g.lineWidth = w * 0.02; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 - w * 0.04, h / 2 - w * 0.3); g.stroke();
    manchar(g, w, h, { n: 10, forca: 0.05, semente: 2, tam: 0.3 });
  }, { px: 512 });
  p.relogio.position.set(1.95, 2.55, -2.85); grupo.add(p.relogio);

  // a carteira do herói: tampo claro, tubo verde, porta-livros
  const CY = 0.74, matTampo = toon('#c99a62'), matTubo = toon('#2f4a3a');
  const carteira = (comLivros) => {
    const c = new THREE.Group();
    c.add(rb(0.66, 0.035, 0.46, matTampo, 0, CY - 0.0175, 0, 0.01));
    c.add(rb(0.6, 0.012, 0.36, toon('#2c3a30'), 0, CY - 0.2, -0.02, 0.004));                     // o porta-livros
    for (const sx of [-1, 1]) {
      c.add(rb(0.03, CY - 0.035, 0.03, matTubo, sx * 0.29, (CY - 0.035) / 2, -0.17, 0.01), rb(0.03, CY - 0.035, 0.03, matTubo, sx * 0.29, (CY - 0.035) / 2, 0.17, 0.01));
      c.add(rb(0.03, 0.03, 0.4, matTubo, sx * 0.29, 0.06, 0, 0.01));
    }
    if (comLivros) for (let i = 0; i < 2; i++) c.add(rb(0.22, 0.035, 0.28, toon(['#7a3b2e', '#2e5a7a'][i]), -0.12 + i * 0.05, CY - 0.176 + i * 0.035, -0.04, 0.006));
    return c;
  };
  p.carteira = carteira(true); p.carteira.position.set(0, 0, 0.1); grupo.add(p.carteira); p.carteiraY = CY;
  if (o.cadeira) {
    const cad = new THREE.Group(), mm = toon('#b88a56');
    cad.add(rb(0.4, 0.03, 0.38, mm, 0, 0.45, 0, 0.01), rb(0.38, 0.2, 0.025, mm, 0, 0.78, -0.18, 0.01));
    for (const [x, z] of [[-0.17, -0.16], [0.17, -0.16], [-0.17, 0.16], [0.17, 0.16]]) cad.add(rb(0.025, 0.45, 0.025, matTubo, x, 0.225, z, 0.008));
    for (const x of [-0.17, 0.17]) cad.add(rb(0.025, 0.36, 0.025, matTubo, x, 0.65, -0.18, 0.008));
    cad.position.set(0.78, 0, -0.35); cad.rotation.y = -0.7; grupo.add(cad); p.cadeira = cad;
  }
  // em cima da carteira: o caderno e os lápis de cor (filhos da carteira: escondeu a carteira, vão junto)
  if (o.caderno !== false) {
    p.caderno = criarCaderno(K, o.caderno || {});
    p.caderno.g.position.set(0.02, CY, 0); p.caderno.g.rotation.y = -0.04; p.carteira.add(p.caderno.g);
  }
  p.lapis = []; p.lapisBase = [];
  if (o.lapis) o.lapis.forEach((cor, i) => {
    const l = new THREE.Group(), r = 0.0075, comp = 0.17;
    const corpo = cyl(r, r, comp, toon(cor), 0, 0, 0, 6); corpo.rotation.z = -Math.PI / 2; l.add(corpo);
    const ponta = cyl(0.0012, r, 0.024, toon('#e8c79a'), comp / 2 + 0.012, 0, 0, 6); ponta.rotation.z = -Math.PI / 2; l.add(ponta);
    const grafite = cyl(0.0005, 0.0026, 0.008, toon(cor), comp / 2 + 0.024, 0, 0, 6); grafite.rotation.z = -Math.PI / 2; l.add(grafite);
    const pos = [0.26 - i * 0.004, CY + r, 0.12 + i * 0.022], rot = [0, 1.35 + i * 0.12, 0];
    p.lapisBase.push({ pos, rot }); l.position.set(...pos); l.rotation.set(...rot); p.carteira.add(l); p.lapis.push(l);
  });
  if (o.fundo) {
    for (const [x, z] of [[-1.35, -1.35], [1.35, -1.45]]) { const c = carteira(false); c.position.set(x, 0, z); c.rotation.y = rnd(x) * 0.1 - 0.05; grupo.add(c); }
    const prof = new THREE.Group(), mad = toon('#6b4426');
    prof.add(rb(1.2, 0.05, 0.6, mad, 0, 0.78, 0, 0.012)); for (const sx of [-1, 1]) prof.add(rb(0.05, 0.76, 0.56, toon('#553319'), sx * 0.56, 0.38, 0, 0.01));
    p.globo = new THREE.Group();
    const esf = sph(0.13, toon(0xffffff, { mapa: formas.canvasTex(512, 256, (g, w, h) => {
      g.fillStyle = '#3f7fb8'; g.fillRect(0, 0, w, h); g.fillStyle = '#6ea455';
      for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(w * rnd(i * 3 + 1), h * (0.2 + rnd(i * 3 + 2) * 0.6), w * (0.04 + rnd(i) * 0.07), h * (0.08 + rnd(i + 4) * 0.12), rnd(i + 9) * 3, 0, 7); g.fill(); }
      manchar(g, w, h, { n: 20, forca: 0.06, semente: 4, tam: 0.3 });
    }) }), 0, 0.33, 0, 32);
    p.globo.add(esf, cyl(0.05, 0.07, 0.04, toon('#3a2a1e'), 0, 0.02, 0, 16), cyl(0.008, 0.008, 0.18, toon('#3a2a1e'), 0, 0.12, 0, 8));
    p.globo.position.set(-0.32, 0.805, 0.05); prof.add(p.globo);
    prof.add(sph(0.045, toon('#c8342a'), 0.3, 0.85, 0.08, 20), cyl(0.003, 0.003, 0.03, toon('#4a2c1a'), 0.3, 0.905, 0.08, 6));
    for (let i = 0; i < 3; i++) prof.add(rb(0.24, 0.04, 0.3, toon(['#6a2f2a', '#2f4f6a', '#6a5a2a'][i]), 0.05 + i * 0.01, 0.825 + i * 0.04, -0.12, 0.006));
    prof.position.set(-1.75, 0, -2.0); prof.rotation.y = 0.25; grupo.add(prof); p.professor = prof;
  }
  p.lamp = lampada(2.54, 2.8); p.lamp.position.set(0, 0, -0.1); grupo.add(p.lamp);
  p.pen = penumbra(1.5, 4.8, 0.86); p.pen.position.z = 0.2; grupo.add(p.pen);
  { const h = halo(0xffe6ae, 0.4); h.material = h.material.clone(); h.material.opacity = 0.06; h.position.set(0, 1.8, -2.84); grupo.add(h); }   // um reflexo fraco da lâmpada no quadro

  const base = () => {
    p.carteira.visible = true;
    p.lapis.forEach((l, i) => { l.visible = true; l.position.set(...p.lapisBase[i].pos); l.rotation.set(...p.lapisBase[i].rot); });
    if (p.caderno) { p.caderno.g.visible = true; p.caderno.mostrar(0); if (p.caderno.g.parent !== p.carteira) p.carteira.add(p.caderno.g); p.caderno.g.position.set(0.02, CY, 0); p.caderno.g.rotation.set(0, -0.04, 0); }
    p.lamp.position.set(0, 0, -0.1);
  };
  base();
  return { grupo, p, base };
}
