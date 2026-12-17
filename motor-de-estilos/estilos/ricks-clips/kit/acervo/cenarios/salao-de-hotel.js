// CENÁRIO DO ACERVO · salao-de-hotel — salão de café de hotel antigo, de manhã: papel de parede creme com listras e
// florzinhas vinho, lambri de madeira embaixo, janela grande com cortinas e a VISTA da rua lá fora (um cartão que
// desliza: suba ou desça o mundo de fora sem mexer no salão), mesinhas redondas de toalha branca e cadeiras de
// palhinha, relógio de parede, aparador com bule e um feixe de sol entrando pela janela. Origem: hotel-chicago (o
// gancho "com você tomando café lá dentro").
// Rodada 3: o açucareiro de porcelana (bojo, faixa azul, tampa com pegador, asinhas) e o vasinho com três flores de
// cinco pétalas, caule e folha, no lugar das primitivas cruas.
//
// Contrato: export default function (K, op = {}) → { grupo, p, base }; grupo SEM traço.
// op: { relogio: true, sol: true (feixe de sol da janela), vista: (g, w, h) => {…} (pinta outra vista; padrão = rua de
//       1861 com lama e fachadas), papel: { fundo, listra } }
// p: VY (2,75: altura-base da vista), mesa (a mesinha principal em (0; 0; 0,25); o que vai EM CIMA é filho: p.mesa.add(obj) com y = MESA_Y), MESA_Y
//    (0,76), cadeira (a da mesa principal, atrás dela), vista (o cartão de fora: p.vista.position.y = VY − k desce a rua
//    lá fora = "o hotel subiu k"), feixe, mesas (as do fundo), relogio.
// base(): vista no lugar, feixe com a opacidade padrão.
// Medidas: parede do fundo em z −2,6; janela de 1,5 × 1,9 m em x −1,05, de y 0,9 a 2,8; herói sentado atrás da mesa
// principal em x 0, z −0,35 com y −0,48 (sentado: 'frente'; o quadril pousa no assento de 0,5 m).
// Enquadramentos que funcionaram: detalhe da xícara na mesa az 8, el 16, dist 1,0, alvo [0,1; 0,82; 0,35]; médio do
// herói à mesa az 10, el 10, dist 5,2, alvo [−0,3; 1,3; −0,3] (a janela entra atrás, à esquerda); close az 4, el 4,
// dist 3,0, alvo [0; 1,45; −0,35].
// Luz: preset 'interior' com luzTroca de manhã (hemi morno 0,95, sol [−4, 7, 5] forte, sem névoa, vinheta 0,3).
import { manchar, lapis, rnd, criarOficina } from '../../lib/oficina.js';
import relogioDeParede from '../objetos/relogio-de-parede.js';

export default function salaoDeHotel(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon, chao, painel } = mundo;
  const { rb, cyl, torno, sph } = formas;
  const { semFundo, lambri } = criarOficina(K);
  const grupo = new THREE.Group(), MESA_Y = 0.76, p = { MESA_Y, VY: 2.75 };
  const VY = 2.75, ZP = -2.6, JX = -1.05, JW = 1.5, J0 = 0.9, J1 = 2.8;
  const pap = { fundo: '#efdcb4', listra: '#a84a3a', ...(op.papel || {}) };

  // piso de tacos em espinha de peixe
  grupo.add(semFundo(chao('#7a4a2a', 44, { rep: 22, desenhar: (g, w, h) => {
    const n = 8, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const k = i * n + j; g.fillStyle = `hsl(26, ${40 + rnd(k) * 10}%, ${30 + rnd(k + 5) * 8}%)`; g.fillRect(i * s, j * s, s, s); g.strokeStyle = 'rgba(30,14,6,.5)'; g.lineWidth = 3; if ((i + j) % 2) { for (let t = 1; t < 4; t++) lapis(g, i * s + t * s / 4, j * s, i * s + t * s / 4, j * s + s, 1, k + t); } else { for (let t = 1; t < 4; t++) lapis(g, i * s, j * s + t * s / 4, i * s + s, j * s + t * s / 4, 1, k + t); } }
    manchar(g, w, h, { n: 60, forca: 0.07, semente: 4, tam: 0.18, pinceladas: 60 });
  } }), -4));

  // parede do fundo com o buraco da janela (papel de parede + lambri), e as laterais
  const parede = (larg, furo) => (g, w, h) => {
    const m = w / larg;
    g.fillStyle = pap.fundo; g.fillRect(0, 0, w, h);
    g.fillStyle = pap.listra; g.globalAlpha = 0.18; for (let x = 0; x < w; x += m * 0.36) g.fillRect(x, 0, m * 0.06, h); g.globalAlpha = 1;
    g.fillStyle = pap.listra; g.globalAlpha = 0.35; for (let x = m * 0.18; x < w; x += m * 0.36) for (let y = m * 0.2; y < h; y += m * 0.42) { const yy = y + ((x / (m * 0.36)) % 2) * m * 0.21; g.beginPath(); g.arc(x, yy, m * 0.035, 0, 7); g.fill(); } g.globalAlpha = 1;
    manchar(g, w, h, { n: 80, forca: 0.05, semente: 6, tam: 0.14, pinceladas: 80 });
    const lb = h - m * 1.0; g.fillStyle = '#6a3a22'; g.fillRect(0, lb, w, h - lb); g.strokeStyle = 'rgba(30,14,6,.55)'; g.lineWidth = m * 0.03; for (let x = m * 0.2; x < w; x += m * 0.9) g.strokeRect(x, lb + m * 0.18, m * 0.7, m * 0.6);
    g.fillStyle = '#4a2814'; g.fillRect(0, lb - m * 0.08, w, m * 0.1); g.fillRect(0, h - m * 0.12, w, m * 0.12);
    g.fillStyle = '#f4ead2'; g.fillRect(0, 0, w, m * 0.18);
    const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, 'rgba(60,30,10,.18)'); d.addColorStop(0.4, 'rgba(0,0,0,0)'); d.addColorStop(1, 'rgba(30,10,0,.25)'); g.fillStyle = d; g.fillRect(0, 0, w, h);
    if (furo) g.clearRect((furo[0] + larg / 2) * m, h - furo[3] * m, furo[1] * m, (furo[3] - furo[2]) * m);
  };
  const fundo = painel(13, 5, parede(13, [JX - JW / 2, JW, J0, J1]), { px: 4096 }); fundo.position.set(0, 2.5, ZP); grupo.add(fundo);
  for (const s of [-1, 1]) { const l = painel(13, 5, parede(13, null), { px: 2048 }); l.position.set(s * 4.4, 2.5, 3.9); l.rotation.y = -s * Math.PI / 2; grupo.add(l); }

  // a vista lá fora (desliza): rua de 1861 de manhã, céu morno
  p.vista = painel(5, 7.5, op.vista || ((g, w, h) => {
    const m = w / 5, H0 = h - m * 2.2;                                             // o "chão de fora" a 2,2 m da base do cartão
    const c = g.createLinearGradient(0, 0, 0, H0); c.addColorStop(0, '#7fb6ea'); c.addColorStop(1, '#fde7b8'); g.fillStyle = c; g.fillRect(0, 0, w, h);
    const cores = ['#8a4a34', '#c9a56a', '#6f8a7a', '#9a5a3a', '#b8a080'];
    for (let i = 0; i < 6; i++) { const bw = m * (0.8 + rnd(i) * 0.6), bh = m * (2.2 + rnd(i + 3) * 2.4), x = i * m * 0.95 - m * 0.3; g.fillStyle = cores[i % 5]; g.fillRect(x, H0 - bh, bw, bh); g.fillStyle = '#ffe2a0'; for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) if (bh > m * (0.8 + a * 0.9)) g.fillRect(x + bw * (0.15 + b * 0.45), H0 - m * (0.9 + a * 0.9), bw * 0.25, m * 0.4); }
    g.fillStyle = '#6a4a32'; g.fillRect(0, H0, w, h - H0); manchar(g, w, h, { n: 40, forca: 0.08, semente: 3, tam: 0.12 });
    g.fillStyle = '#8a7a6a'; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(m * (0.6 + i * 1.2), H0 + m * (0.5 + rnd(i) * 0.9), m * 0.4, m * 0.08, 0, 0, 7); g.fill(); }
  }), { px: 1024 });
  p.vista.position.set(JX, VY, ZP - 0.6); grupo.add(p.vista);
  // escuro atrás da vista (se ela descer demais)
  { const pr = painel(6, 9, (g, w, h) => { g.fillStyle = '#7fb6ea'; g.fillRect(0, 0, w, h); }, { px: 64 }); pr.position.set(JX, 1, ZP - 0.9); grupo.add(pr); }
  // moldura da janela, peitoril e cortinas
  const branco = toon('#f2ead8'), madJ = toon('#e9dfc8');
  grupo.add(rb(JW + 0.2, 0.12, 0.3, branco, JX, J0 - 0.04, ZP + 0.1, 0.02), rb(JW + 0.2, 0.12, 0.14, branco, JX, J1 + 0.04, ZP + 0.04, 0.02), rb(0.1, J1 - J0, 0.14, branco, JX - JW / 2 - 0.02, (J0 + J1) / 2, ZP + 0.04, 0.01), rb(0.1, J1 - J0, 0.14, branco, JX + JW / 2 + 0.02, (J0 + J1) / 2, ZP + 0.04, 0.01));
  grupo.add(rb(0.05, J1 - J0, 0.06, madJ, JX, (J0 + J1) / 2, ZP + 0.02, 0.01), rb(JW, 0.05, 0.06, madJ, JX, (J0 + J1) / 2 + 0.2, ZP + 0.02, 0.01));
  for (const s of [-1, 1]) { const ct = painel(0.7, 2.4, (g, w, h) => { const d = g.createLinearGradient(0, 0, w, 0); d.addColorStop(0, '#8a2a24'); d.addColorStop(0.5, '#b8463a'); d.addColorStop(1, '#7a2420'); g.fillStyle = d; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.quadraticCurveTo(w * (s < 0 ? 0.3 : 0.7), h * 0.6, w * (s < 0 ? 0.65 : 0.35), h); g.lineTo(s < 0 ? 0 : w, h); g.closePath(); g.fill(); g.strokeStyle = 'rgba(40,8,6,.4)'; g.lineWidth = 6; for (let i = 1; i < 5; i++) lapis(g, w * i / 5, 0, w * i / 5 + (s * w * 0.05), h * 0.95, 2, i); }, { px: 256 });
    ct.position.set(JX + s * (JW / 2 + 0.15), 0.6 + 1.2, ZP + 0.12); grupo.add(ct); }
  grupo.add(cyl(0.025, 0.025, JW + 0.9, toon('#b08a3a'), JX, J1 + 0.2, ZP + 0.14, 8).rotateZ(Math.PI / 2));

  // feixe de sol da janela (cartão aditivo inclinado até o chão)
  if (op.sol !== false) {
    p.feixe = painel(2.4, 3.4, (g, w, h) => { g.clearRect(0, 0, w, h); g.filter = `blur(${w * 0.03}px)`; const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, 'rgba(255,236,190,.9)'); d.addColorStop(1, 'rgba(255,230,170,0)'); g.fillStyle = d; g.beginPath(); g.moveTo(w * 0.2, 0); g.lineTo(w * 0.65, 0); g.lineTo(w * 0.95, h); g.lineTo(w * 0.45, h); g.closePath(); g.fill(); g.filter = 'none'; }, { px: 512 });
    p.feixe.material.blending = THREE.AdditiveBlending; p.feixe.material.depthWrite = false; p.feixe.material.opacity = 0.16; p.feixe.position.set(JX + 0.4, 0.2, ZP + 1.0); p.feixe.rotation.x = -0.5; p.feixe.renderOrder = 4; grupo.add(p.feixe);
  }

  // mesinhas redondas de toalha branca e cadeiras de palhinha
  const toalha = toon('#f6f1e6'), pe = toon('#3a2418'), palha = toon('#d9b878'), madC = toon('#5a3420');
  const mesinha = () => { const m = new THREE.Group(); m.add(cyl(0.5, 0.5, 0.03, toalha, 0, MESA_Y - 0.015, 0, 40)); m.add(cyl(0.5, 0.53, 0.22, toalha, 0, MESA_Y - 0.13, 0, 40)); m.add(cyl(0.04, 0.05, MESA_Y - 0.2, pe, 0, (MESA_Y - 0.2) / 2, 0, 12)); m.add(cyl(0.22, 0.26, 0.04, pe, 0, 0.02, 0, 20)); return m; };
  const cadeira = () => { const c = new THREE.Group(); c.add(cyl(0.22, 0.22, 0.04, palha, 0, 0.5, 0, 24)); c.add(new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.02, 8, 24), madC).rotateX(Math.PI / 2).translateZ(-0.52)); for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + 0.78; const l = cyl(0.018, 0.018, 0.5, madC, Math.cos(a) * 0.16, 0.25, Math.sin(a) * 0.16, 8); c.add(l); }
    const enc = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.022, 8, 24, Math.PI), madC); enc.position.set(0, 0.78, -0.2); c.add(enc); for (const s of [-1, 1]) c.add(cyl(0.02, 0.02, 0.3, madC, s * 0.2, 0.64, -0.2, 8)); return c; };
  p.mesa = mesinha(); p.mesa.position.set(0, 0, 0.25); grupo.add(p.mesa);
  p.cadeira = cadeira(); p.cadeira.position.set(0, 0, -0.42); grupo.add(p.cadeira);
  p.mesas = [];
  for (const [x, z] of [[1.9, -1.55], [-2.6, -0.4], [2.7, 1.2]]) { const m = mesinha(); m.position.set(x, 0, z); grupo.add(m); p.mesas.push(m); for (const [dx, dz, r] of [[0, -0.7, 0], [0.7, 0, -1.57]]) { const c = cadeira(); c.position.set(x + dx, 0, z + dz); c.rotation.y = r; grupo.add(c); } }
  // açucareiro e vasinho na mesa principal
  // rodada 3 (as primitivas cruas liam "bolo" e "três bolas"): o açucareiro de porcelana tem corpo bojudo, faixa azul,
  // tampa com pegador e duas asinhas; o vaso tem caules, folhas e flores de cinco pétalas com miolo
  { const ac = new THREE.Group(), porc = toon('#eef1f4'), azul = toon('#3a5a8a');
    ac.add(torno([[0.001, 0], [0.036, 0], [0.042, 0.008], [0.06, 0.04], [0.058, 0.07], [0.05, 0.084], [0.001, 0.084]], porc, 28));
    const fx = cyl(0.0615, 0.0615, 0.012, azul, 0, 0.05, 0, 28); ac.add(fx);
    ac.add(torno([[0.001, 0.084], [0.054, 0.084], [0.05, 0.096], [0.032, 0.112], [0.001, 0.116]], porc, 28), sph(0.014, azul, 0, 0.126, 0, 12));
    for (const sx of [-1, 1]) { const asa = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.005, 8, 16, Math.PI * 1.2), porc); asa.position.set(sx * 0.062, 0.055, 0); asa.rotation.set(0, sx > 0 ? 0 : Math.PI, -Math.PI * 0.6); ac.add(asa); }
    ac.position.set(-0.25, MESA_Y, -0.12); p.mesa.add(ac); }
  { const v = torno([[0.001, 0], [0.035, 0], [0.045, 0.06], [0.02, 0.14], [0.025, 0.16], [0.001, 0.16]], toon('#3a6a8a'), 20); v.position.set(0.26, MESA_Y, -0.15); p.mesa.add(v);
    const verde = toon('#4a7a3a'), miolo = toon('#c8902a');
    [[-0.04, 0.24, '#e8463a', -0.35], [0.0, 0.27, '#f2c84a', 0.05], [0.045, 0.23, '#f4f0e6', 0.4]].forEach(([dx, h, cor, inc], i) => {
      const fl = new THREE.Group(); fl.position.set(0.26, MESA_Y + 0.15, -0.15); fl.rotation.z = -inc * 0.5; p.mesa.add(fl);
      const L = h - 0.15 + 0.05; fl.add(cyl(0.004, 0.005, L, verde, dx * 0.4, L / 2, 0, 6));
      const cab = new THREE.Group(); cab.position.set(dx * 0.4, L, 0.004); cab.rotation.x = -0.35; fl.add(cab);
      const pet = toon(cor); for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 + i, pp = sph(0.017, pet, Math.cos(a) * 0.019, Math.sin(a) * 0.019, 0, 10); pp.scale.set(1, 1, 0.35); pp.rotation.z = a; cab.add(pp); }
      cab.add(sph(0.011, miolo, 0, 0, 0.004, 10));
      const fo = sph(0.02, verde, dx * 0.4 + (i - 1) * 0.02 + 0.012, L * 0.45, 0, 8); fo.scale.set(1, 0.35, 0.6); fo.rotation.z = (i - 1) * 0.6 + 0.5; fl.add(fo);
    });
  }
  // aparador com bule (fundo, à direita) e relógio
  grupo.add(rb(1.6, 0.9, 0.5, toon('#5a3420'), 3.0, 0.45, ZP + 0.3, 0.02), rb(1.7, 0.05, 0.56, toon('#6e4226'), 3.0, 0.92, ZP + 0.3, 0.01));
  { const bule = torno([[0.001, 0], [0.11, 0], [0.14, 0.08], [0.12, 0.18], [0.05, 0.22], [0.06, 0.25], [0.001, 0.27]], toon('#d9dde2'), 24); bule.position.set(2.7, 0.945, ZP + 0.3); grupo.add(bule); }
  if (op.relogio !== false) { const r = relogioDeParede(K, { raio: 0.26, aro: '#7a4a22' }); r.g.position.set(1.4, 2.65, ZP + 0.02); r.hora(7, 40, 0); grupo.add(r.g); p.relogio = r; }

  function base() { p.vista.position.y = VY; if (p.feixe) p.feixe.material.opacity = 0.16; }
  base();
  return { grupo, p, base };
}
