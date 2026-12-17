// CENÁRIO DO ACERVO · escritorio — o escritório pequeno de cientista/equipe: piso de tábuas, três paredes marrons pintadas,
// quadro-negro grande na parede do fundo, escrivaninha de madeira com papéis e xícara, cabide com jaleco e chapéu-coco,
// bilhete pregado, lâmpada desenhada com penumbra e, se pedir, uma janela de dia com sol. Origem: extraído do escritório
// do físico da torrada (torrada-eval1, plano p3, aprovado) para a caverna, onde virou a sala da equipe "lá em cima".
//
// Contrato: export default function (K, op = {}) → { grupo, p, base }; grupo SEM traço (acrescente e depois contornar).
// op: {
//   quadro: true | false | (c, w, h) => {…},   // true = o quadro-negro de giz liso (vazio); false = sem quadro; função =
//                                               // o que vai escrito/desenhado na lousa (canvas 2048 × 1188, já com moldura
//                                               // e lousa pintadas; desenhe por cima, em giz '#f1efe4'). Texto fora da faixa
//                                               // da legenda: nos detalhes a 2,2–3 m o meio do quadro cai a ~45 % da altura.
//   janela: false | 'dia' | 'noite',           // janela na parede do fundo, à esquerda do quadro (dia: céu azul, sol, nuvem)
//   janelaX: -2.15,                            // x do centro da janela (sem quadro, −0,6 põe a janela atrás da mesa: cabe no 9:16)
//   bilhete: 'LEI DE|MURPHY?' | false,         // bilhete pregado à direita do quadro ('|' quebra a linha)
//   bandeira: false | 'franca' | 'reino-unido',// bandeirinha de mesa na escrivaninha
//   cabide: true,                              // cabide com jaleco e chapéu-coco (p.jaleco, p.coco escondem um a um)
//   parede: { cima, baixo, friso }, piso: '#3e2616',
// }
// p: mesa (a escrivaninha; o que vai EM CIMA dela é filho: p.mesa.add(obj) com y = MESA_Y), MESA_Y (0,79), quadro,
//    janela, cabide, jaleco, coco, bilhete, bandeira, xicara, papeis, lamp, pen.
// base(): tudo visível de novo, lâmpada no lugar.
// Medidas: parede do fundo em z −1,75 (o cômodo é raso: a câmera fica em +z); quadro 2,5 × 1,45 m com centro em
// (−0,15; 1,825; −1,72); escrivaninha 1,7 × 0,75 m centrada em (0,1; −1,0), tampo a 0,79 m; cabide em (−1,25; −1,25).
// Enquadramentos que funcionaram (torrada p3): detalhe do quadro az 0, el 4, dist 2,6, alvo [−0,1; 1,85; −1,7];
// médio da mesa az 10, el 14, dist 3,2, alvo [0,1; 1,0; −1,0]; detalhe de objeto na mesa dist 1,0 a 1,4.
// Para luz de dia (janela 'dia'): preset 'interior' com luzTroca de sol vindo da janela (−x, alto) e a lâmpada escondida.
import { manchar, lapis, papel, criarOficina, rnd } from '../../lib/oficina.js';

const FONTE = '"Montserrat", "Arial Black", sans-serif';

export default function escritorio(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon, chao, painel, PADRAO, halo } = mundo;
  const { rb, cyl, sph, torno, canvasTex, sh } = formas;
  const { semFundo, lampada, penumbra, paredePintada } = criarOficina(K);
  const par = { cima: '#2e2117', baixo: '#24180f', friso: '#5a4430', ...(op.parede || {}) };
  const MESA_Y = 0.79, p = { MESA_Y };
  const grupo = new THREE.Group();

  grupo.add(semFundo(chao(op.piso || '#3e2616', 44, { desenhar: (g, w, h) => { PADRAO.tabuas('#4a2c18', 'rgba(16,6,2,.6)')(g, w, h); manchar(g, w, h, { n: 60, forca: 0.07, semente: 21, tam: 0.2, pinceladas: 160 }); }, rep: 16 }), -4));
  for (const [x, z, ry] of [[0, -1.75, 0], [-3.6, 2.2, Math.PI / 2], [3.6, 2.2, -Math.PI / 2]]) {
    const pa = painel(13, 7, paredePintada({ ...par, risco: '#0e0805', luz: ry ? 0.02 : 0.07, semente: 30 + x }), { px: ry ? 2048 : 4096 });
    pa.position.set(x, 3.5, z); pa.rotation.y = ry; grupo.add(pa);
  }
  // o quadro-negro: moldura de madeira, lousa pintada; o conteúdo vem do op
  if (op.quadro !== false) {
    p.quadro = painel(2.5, 1.45, (g, w, h) => {
      g.fillStyle = '#5a3a20'; g.fillRect(0, 0, w, h);
      const lousa = g.createLinearGradient(0, 0, w, h); lousa.addColorStop(0, '#24392f'); lousa.addColorStop(1, '#1a2b24'); g.fillStyle = lousa; g.fillRect(w * 0.025, h * 0.04, w * 0.95, h * 0.9);
      manchar(g, w, h, { n: 120, forca: 0.05, semente: 5, tam: 0.12, pinceladas: 300 });
      g.save(); g.globalAlpha = 0.18; g.strokeStyle = '#f1efe4'; g.lineWidth = w * 0.01; for (let i = 0; i < 5; i++) lapis(g, w * (0.1 + rnd(i) * 0.5), h * (0.2 + rnd(i + 3) * 0.6), w * (0.3 + rnd(i + 5) * 0.5), h * (0.25 + rnd(i + 7) * 0.5), 8, i); g.restore();   // giz apagado
      if (typeof op.quadro === 'function') { g.save(); g.fillStyle = '#f1efe4'; g.strokeStyle = '#f1efe4'; g.lineCap = 'round'; g.lineJoin = 'round'; op.quadro(g, w, h); g.restore(); }
      g.fillStyle = '#c9b48a'; g.fillRect(w * 0.1, h * 0.92, w * 0.18, h * 0.025);
    }, { px: 2048 });
    p.quadro.position.set(-0.15, 1.825, -1.72); grupo.add(p.quadro);
  }
  // a janela (dia: céu, sol e nuvem; noite: azul com lua)
  if (op.janela) {
    const dia = op.janela !== 'noite';
    p.janela = painel(1.1, 1.3, (g, w, h) => {
      g.fillStyle = '#3b2a1c'; g.fillRect(0, 0, w, h);
      const c = g.createLinearGradient(0, 0, 0, h); if (dia) { c.addColorStop(0, '#3f8fe0'); c.addColorStop(1, '#bfe3ff'); } else { c.addColorStop(0, '#0b1640'); c.addColorStop(1, '#1d3470'); }
      g.fillStyle = c; g.fillRect(w * 0.07, h * 0.06, w * 0.86, h * 0.86);
      if (dia) {
        const s = g.createRadialGradient(w * 0.66, h * 0.3, 0, w * 0.66, h * 0.3, w * 0.3); s.addColorStop(0, 'rgba(255,250,220,1)'); s.addColorStop(0.35, 'rgba(255,240,180,.85)'); s.addColorStop(1, 'rgba(255,240,180,0)'); g.fillStyle = s; g.fillRect(0, 0, w, h);
        g.fillStyle = '#fff6d0'; g.beginPath(); g.arc(w * 0.66, h * 0.3, w * 0.1, 0, 7); g.fill();
        g.fillStyle = 'rgba(255,255,255,.92)'; for (const [x, y, r] of [[0.25, 0.55, 0.09], [0.36, 0.52, 0.11], [0.47, 0.56, 0.08]]) { g.beginPath(); g.arc(w * x, h * y, w * r, 0, 7); g.fill(); }
        g.fillStyle = '#6aa860'; g.beginPath(); g.moveTo(w * 0.07, h * 0.92); g.lineTo(w * 0.07, h * 0.8); g.quadraticCurveTo(w * 0.4, h * 0.7, w * 0.93, h * 0.82); g.lineTo(w * 0.93, h * 0.92); g.fill();
      } else {
        for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(255,255,230,${0.3 + rnd(i) * 0.5})`; g.fillRect(w * (0.1 + rnd(i + 3) * 0.8), h * (0.08 + rnd(i + 7) * 0.5), 3, 3); }
        g.fillStyle = '#f3ecc8'; g.beginPath(); g.arc(w * 0.68, h * 0.28, w * 0.1, 0, 7); g.fill(); g.fillStyle = '#1a2c62'; g.beginPath(); g.arc(w * 0.72, h * 0.25, w * 0.09, 0, 7); g.fill();
      }
      g.fillStyle = '#3b2a1c'; g.fillRect(w * 0.47, h * 0.06, w * 0.06, h * 0.86); g.fillRect(w * 0.07, h * 0.47, w * 0.86, h * 0.05);
      g.fillStyle = '#7a3b2e'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.3, 0); g.quadraticCurveTo(w * 0.1, h * 0.5, w * 0.22, h); g.lineTo(0, h); g.fill();
      g.beginPath(); g.moveTo(w, 0); g.lineTo(w * 0.7, 0); g.quadraticCurveTo(w * 0.9, h * 0.5, w * 0.78, h); g.lineTo(w, h); g.fill();
      manchar(g, w, h, { n: 30, forca: 0.06, semente: 4, tam: 0.2, pinceladas: 40 });
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, h * 0.94, w, h * 0.06);
    }, { px: 1024 });
    const jx = op.janelaX ?? -2.15; p.janela.position.set(jx, 1.5, -1.72); grupo.add(p.janela);
    { const h = halo(dia ? 0xfff2c8 : 0xdfe6ff, dia ? 1.1 : 0.5); h.material = h.material.clone(); h.material.opacity = dia ? 0.45 : 0.35; h.position.set(jx + 0.15, 1.9, -1.68); grupo.add(h); p.haloJanela = h; }
  }
  // o bilhete pregado
  if (op.bilhete !== false) {
    const linhas = String(op.bilhete || 'LEI DE|MURPHY?').split('|');
    p.bilhete = painel(0.42, 0.3, (g, w, h) => { papel(g, w, h); g.fillStyle = '#3a2418'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${h * 0.17}px ${FONTE}`; linhas.forEach((l, i) => g.fillText(l, w / 2, h * (0.48 + (i - (linhas.length - 1) / 2) * 0.24), w * 0.9)); g.fillStyle = '#c23a30'; g.beginPath(); g.arc(w / 2, h * 0.08, w * 0.035, 0, 7); g.fill(); }, { px: 512 });
    p.bilhete.position.set(1.3, 1.42, -1.66); p.bilhete.rotation.z = -0.06; grupo.add(p.bilhete);
  }
  // a escrivaninha (grupo: o que fica em cima é filho dela)
  const texMadeira = canvasTex(1024, 512, (g, w, h) => {
    g.fillStyle = '#8a5530'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(60,30,12,.35)'; g.lineWidth = w * 0.0025; for (let i = 0; i < 26; i++) { const y = h * (i + 0.5) / 26 + (rnd(i) - 0.5) * 8; lapis(g, 0, y, w, y + (rnd(i + 5) - 0.5) * 14, 5, i * 3); }
    g.strokeStyle = 'rgba(40,18,6,.55)'; g.lineWidth = w * 0.004; for (let i = 1; i < 4; i++) lapis(g, 0, h * i / 4, w, h * i / 4, 3, 50 + i);
    manchar(g, w, h, { n: 70, forca: 0.06, semente: 8, tam: 0.12, pinceladas: 120 });
  });
  const matPerna = toon('#6b3f20');
  p.mesa = new THREE.Group(); p.mesa.position.set(0.1, 0, -1.0); grupo.add(p.mesa);
  p.mesa.add(rb(1.7, 0.06, 0.75, toon(0xffffff, { mapa: texMadeira }), 0, MESA_Y - 0.03, 0, 0.012));
  for (const [x, z] of [[-0.78, -0.3], [0.78, -0.3], [-0.78, 0.3], [0.78, 0.3]]) p.mesa.add(rb(0.06, MESA_Y - 0.06, 0.06, matPerna, x, (MESA_Y - 0.06) / 2, z, 0.01));
  p.papeis = new THREE.Group(); for (let i = 0; i < 3; i++) { const f = rb(0.3, 0.006, 0.22, toon('#ede3cc'), -0.35 + i * 0.015, MESA_Y + 0.005 + i * 0.006, -0.05, 0.002); f.rotation.y = 0.2 - i * 0.15; p.papeis.add(f); } p.mesa.add(p.papeis);
  p.xicara = new THREE.Group(); p.xicara.add(torno([[0.001, 0], [0.09, 0.003], [0.095, 0.012], [0.001, 0.012]], toon('#f2f0ea'), 40));
  p.xicara.add(torno([[0.001, 0.012], [0.035, 0.014], [0.055, 0.04], [0.062, 0.085], [0.058, 0.085], [0.05, 0.045], [0.001, 0.04]], toon('#f2f0ea'), 40));
  { const al = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.006, 8, 20), toon('#f2f0ea')); al.position.set(0.068, 0.058, 0); sh(al); p.xicara.add(al); }
  p.xicara.add(cyl(0.052, 0.052, 0.003, toon('#8a4a1e'), 0, 0.075, 0, 24));
  p.xicara.position.set(-0.55, MESA_Y, 0.22); p.mesa.add(p.xicara);
  if (op.bandeira) {
    const des = op.bandeira === 'franca'
      ? (g, w, h) => { for (const [i, c] of ['#1f3f9a', '#f4f1ea', '#c8202e'].entries()) { g.fillStyle = c; g.fillRect(i * w / 3, 0, w / 3 + 1, h); } }
      : (g, w, h) => { g.fillStyle = '#1f3f8a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = h * 0.2; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke(); g.strokeStyle = '#c8202e'; g.lineWidth = h * 0.07; g.stroke(); g.fillStyle = '#fff'; g.fillRect(w * 0.42, 0, w * 0.16, h); g.fillRect(0, h * 0.37, w, h * 0.26); g.fillStyle = '#c8202e'; g.fillRect(w * 0.46, 0, w * 0.08, h); g.fillRect(0, h * 0.42, w, h * 0.16); };
    p.bandeira = new THREE.Group();
    const pano = painel(0.16, 0.1, des, { px: 256 }); pano.position.set(0.08, 0.18, 0); p.bandeira.add(pano);
    p.bandeira.add(cyl(0.004, 0.004, 0.26, toon('#2a1a10'), 0, 0.13, 0, 6), cyl(0.04, 0.045, 0.03, toon('#2a1a10'), 0, 0.015, 0, 16));
    p.bandeira.position.set(-0.78, MESA_Y, -0.15); p.mesa.add(p.bandeira);
  }
  // o cabide com jaleco e chapéu-coco
  if (op.cabide !== false) {
    const cab = new THREE.Group(), mcab = toon('#3a2213');
    cab.add(cyl(0.022, 0.03, 1.8, mcab, 0, 0.9, 0, 10), cyl(0.2, 0.22, 0.04, mcab, 0, 0.02, 0, 20));
    for (const a of [0, 2.1, 4.2]) { const b = rb(0.18, 0.025, 0.025, mcab, Math.cos(a) * 0.08, 1.72, Math.sin(a) * 0.08, 0.008); b.rotation.y = -a; b.rotation.z = 0.5; cab.add(b); }
    p.jaleco = painel(0.62, 1.02, (g, w, h) => {
      g.fillStyle = '#efeee8'; g.strokeStyle = '#6b6a64'; g.lineWidth = w * 0.02; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(w * 0.36, h * 0.02); g.lineTo(w * 0.64, h * 0.02); g.lineTo(w * 0.94, h * 0.12); g.lineTo(w * 0.98, h * 0.6); g.lineTo(w * 0.86, h * 0.62); g.lineTo(w * 0.84, h * 0.98); g.lineTo(w * 0.16, h * 0.98); g.lineTo(w * 0.14, h * 0.62); g.lineTo(w * 0.02, h * 0.6); g.lineTo(w * 0.06, h * 0.12); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(w * 0.36, h * 0.02); g.lineTo(w * 0.5, h * 0.3); g.lineTo(w * 0.64, h * 0.02); g.stroke(); g.beginPath(); g.moveTo(w * 0.5, h * 0.3); g.lineTo(w * 0.5, h * 0.98); g.stroke();
      g.strokeRect(w * 0.2, h * 0.6, w * 0.18, h * 0.1); g.fillStyle = '#2b4f9a'; g.fillRect(w * 0.64, h * 0.38, w * 0.025, h * 0.08); g.strokeRect(w * 0.6, h * 0.42, w * 0.18, h * 0.08);
      manchar(g, w, h, { n: 30, forca: 0.05, semente: 2, tam: 0.2 });
    }, { px: 1024 });
    p.jaleco.position.set(0, 1.19, 0.06); cab.add(p.jaleco);
    p.coco = new THREE.Group(); { const cop = sph(0.115, toon('#22201e'), 0, 0.0, 0, 32); cop.scale.set(1, 0.85, 1); p.coco.add(cop); p.coco.add(cyl(0.17, 0.17, 0.014, toon('#22201e'), 0, -0.005, 0, 32)); p.coco.add(cyl(0.117, 0.117, 0.025, toon('#5a1e1c'), 0, 0.02, 0, 32)); }
    p.coco.position.set(0.03, 1.84, 0.02); p.coco.rotation.z = 0.12; cab.add(p.coco);
    cab.position.set(-1.25, 0, -1.25); grupo.add(cab); p.cabide = cab;
  }
  p.lamp = lampada(2.4, 2.4); p.lamp.position.set(0.15, 0, -0.8); grupo.add(p.lamp);
  p.pen = penumbra(1.4, 4.2, 0.8); p.pen.position.set(0.1, 0.03, -0.8); grupo.add(p.pen);

  const base = () => {
    for (const k of ['quadro', 'janela', 'bilhete', 'bandeira', 'cabide', 'jaleco', 'coco', 'xicara', 'papeis', 'lamp', 'pen', 'haloJanela']) if (p[k]) p[k].visible = true;
    p.lamp.position.set(0.15, 0, -0.8);
  };
  return { grupo, p, base };
}
