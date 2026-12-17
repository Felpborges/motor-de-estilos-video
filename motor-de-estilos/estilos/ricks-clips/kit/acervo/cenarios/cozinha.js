// CENÁRIO DO ACERVO · cozinha — a cozinha escura do estilo: piso de ladrilho xadrez creme e marrom pintado, paredes
// verde-escuro pintadas, janela de noite com lua (halo), prateleira com 3 potes (SAL, CAFÉ, AÇÚCAR), a mesa de madeira
// (objetos/mesa.js) com uma cadeira, a lâmpada desenhada e a penumbra. Origem: torrada-eval1 (aprovada); extraída em
// mapa-lingua.
//
// Contrato: export default function (K, op = {}) → { grupo, p, base }   (grupo SEM traço: contornar no montar do vídeo)
// op: {
//   mesa: true          a mesa da cozinha (p.mesa; o que fica em cima vai como filho dela, com y = p.mesaY)
//   cadeira: true       a cadeira de madeira à esquerda da mesa (p.cadeira)
//   murphy: false       o quadrinho "LEI DE MURPHY / se algo pode dar errado, vai dar." na parede (piada da torrada)
//   cafe: false         prato, manteigueira com faca e caneca em cima da mesa (os objetos de mesa da torrada)
//   mesaGrande: false   a mesa de 3 m com escada encostada e trena amarela "3 m" (payoff da torrada; p.mesao,
//                       p.fitaG (escala y = quanto a fita subiu), p.etiqueta3m (y = 3·k))
//   potes: true         a prateleira com os 3 potes
// }
// p: { mesa, mesaY, cadeira, lamp, pen, janela, prateleira, potes: {SAL, CAFÉ, AÇÚCAR}, murphy?, mesao?, fitaG?, etiqueta3m? }
// base(): mesa visível, mesa grande escondida, lâmpada e penumbra no lugar, fita recolhida.
// Medidas: tampo da mesa a 0,78 m (borda da frente em z 0,4); herói em pé atrás da mesa em { x: −0,22, z: −0,78 };
// janela em x −1,75 (fundo, z −2,86), potes em x 1,45 a 2,21, y 1,44. Enquadramentos que funcionaram (torrada):
// detalhe na borda da mesa { az 26, el 14, dist 1,05, alvo [0,18, 0,7, 0,5], fov 32 } · médio do herói atrás da mesa
// { az 0, el 12, dist 4,5, alvo [0, 1,4, −0,3] } · geral em plongée { el 34, dist 7 } · grua da mesa de 3 m { el 18, dist 9 }.
import { manchar, lapis, papel, rnd, criarOficina } from '../../lib/oficina.js';
import criarMesa from '../objetos/mesa.js';

const FONTE = '"Montserrat", "Arial Black", sans-serif';

export default function cozinha(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon, chao, painel, halo } = mundo;
  const { rb, cyl, torno, sh } = formas;
  const { semFundo, lampada, penumbra, paredePintada } = criarOficina(K);
  const o = { mesa: true, cadeira: true, murphy: false, cafe: false, mesaGrande: false, potes: true, ...op };
  const p = {}, grupo = new THREE.Group();

  // piso: ladrilho xadrez creme e marrom, pintado
  const texPiso = (g, w, h) => {
    const n = 8, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const k = i * n + j; g.fillStyle = (i + j) % 2 ? `hsl(30, 22%, ${22 + rnd(k) * 4}%)` : `hsl(38, 30%, ${58 + rnd(k + 9) * 6}%)`; g.fillRect(i * s, j * s, s, s); }
    g.strokeStyle = 'rgba(20,12,8,.5)'; g.lineWidth = 3; for (let i = 0; i <= n; i++) { lapis(g, i * s, 0, i * s, h, 2, i); lapis(g, 0, i * s, w, i * s, 2, i + 30); }
    manchar(g, w, h, { n: 80, forca: 0.06, semente: 12, tam: 0.16, pinceladas: 120 });
  };
  grupo.add(semFundo(chao('#7a5a40', 44, { desenhar: texPiso, rep: 18 }), -4));
  for (const [x, z, ry] of [[0, -2.9, 0], [-4.6, 2.2, Math.PI / 2], [4.6, 2.2, -Math.PI / 2]]) {
    const pa = painel(13, 7, paredePintada({ cima: '#2d2a1c', baixo: '#1b2524', friso: '#4f4c38', risco: '#0b0f0d', luz: ry ? 0.02 : 0.06, semente: 7 + x }), { px: ry ? 2048 : 4096 });
    pa.position.set(x, 3.5, z); pa.rotation.y = ry; grupo.add(pa);
  }
  // a janela de noite, com lua (fonte de luz à vista: halo)
  p.janela = painel(1.1, 1.3, (g, w, h) => {
    g.fillStyle = '#3b2a1c'; g.fillRect(0, 0, w, h);
    const c = g.createLinearGradient(0, 0, 0, h); c.addColorStop(0, '#0b1640'); c.addColorStop(1, '#1d3470'); g.fillStyle = c; g.fillRect(w * 0.07, h * 0.06, w * 0.86, h * 0.86);
    for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(255,255,230,${0.3 + rnd(i) * 0.5})`; g.fillRect(w * (0.1 + rnd(i + 3) * 0.8), h * (0.08 + rnd(i + 7) * 0.5), 3, 3); }
    g.fillStyle = '#f3ecc8'; g.beginPath(); g.arc(w * 0.68, h * 0.28, w * 0.1, 0, 7); g.fill(); g.fillStyle = '#1a2c62'; g.beginPath(); g.arc(w * 0.72, h * 0.25, w * 0.09, 0, 7); g.fill();
    g.fillStyle = '#3b2a1c'; g.fillRect(w * 0.47, h * 0.06, w * 0.06, h * 0.86); g.fillRect(w * 0.07, h * 0.47, w * 0.86, h * 0.05);
    g.fillStyle = '#7a3b2e'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.3, 0); g.quadraticCurveTo(w * 0.1, h * 0.5, w * 0.22, h); g.lineTo(0, h); g.fill();
    g.beginPath(); g.moveTo(w, 0); g.lineTo(w * 0.7, 0); g.quadraticCurveTo(w * 0.9, h * 0.5, w * 0.78, h); g.lineTo(w, h); g.fill();
    manchar(g, w, h, { n: 30, forca: 0.06, semente: 4, tam: 0.2, pinceladas: 40 });
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, h * 0.94, w, h * 0.06);
  }, { px: 1024 });
  p.janela.position.set(-1.75, 1.45, -2.86); grupo.add(p.janela);
  { const h = halo(0xdfe6ff, 0.5); h.material = h.material.clone(); h.material.opacity = 0.35; h.position.set(-1.55, 2.4, -2.8); grupo.add(h); }
  if (o.murphy) {
    p.murphy = painel(0.78, 0.5, (g, w, h) => {
      g.fillStyle = '#4a2c1a'; g.fillRect(0, 0, w, h); g.save(); g.translate(w * 0.04, h * 0.06); papel(g, w * 0.92, h * 0.88); g.restore();
      g.fillStyle = '#3a2418'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `900 ${h * 0.17}px ${FONTE}`; g.fillText('LEI DE MURPHY', w / 2, h * 0.32);
      g.font = `900 ${h * 0.09}px ${FONTE}`; g.fillText('se algo pode dar errado,', w / 2, h * 0.56); g.fillText('vai dar.', w / 2, h * 0.7);
      g.strokeStyle = '#a8342a'; g.lineWidth = h * 0.012; g.beginPath(); g.moveTo(w * 0.3, h * 0.82); g.quadraticCurveTo(w * 0.5, h * 0.86, w * 0.7, h * 0.81); g.stroke();
    }, { px: 1024 });
    p.murphy.position.set(0.62, 1.82, -2.86); grupo.add(p.murphy);
  }
  // prateleira com potes
  if (o.potes) {
    p.prateleira = rb(1.2, 0.04, 0.26, toon('#5a3519'), 1.85, 1.42, -2.75, 0.008); grupo.add(p.prateleira);
    p.potes = {};
    for (const [i, nome] of [[0, 'SAL'], [1, 'CAFÉ'], [2, 'AÇÚCAR']]) {
      const x = 1.45 + i * 0.38, pote = new THREE.Group();
      pote.add(torno([[0.001, 0], [0.09, 0], [0.1, 0.02], [0.1, 0.2], [0.085, 0.22], [0.001, 0.22]], toon('#cfe2e0'), 32));
      pote.add(cyl(0.09, 0.09, 0.045, toon('#a8342a'), 0, 0.245, 0, 24));
      const et = painel(0.15, 0.07, (g, w, h) => { g.fillStyle = '#f1e6cf'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1a12'; g.font = `900 ${h * 0.5}px ${FONTE}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(nome, w / 2, h * 0.55, w * 0.9); }, { px: 256 });
      et.position.set(0, 0.06, 0.105); pote.add(et);
      pote.position.set(x, 1.44, -2.72); grupo.add(pote); p.potes[nome] = pote;
    }
  }
  // a mesa e a cadeira
  if (o.mesa) { const m = criarMesa(K); p.mesa = m.g; p.mesaY = m.tampoY; grupo.add(p.mesa); }
  if (o.cadeira) {
    const cad = new THREE.Group(), mc = toon('#5e3a1e');
    cad.add(rb(0.46, 0.05, 0.44, mc, 0, 0.47, 0, 0.012)); for (const [x, z] of [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]]) cad.add(rb(0.045, z < 0 ? 1.0 : 0.47, 0.045, mc, x, z < 0 ? 0.5 : 0.235, z, 0.01));
    for (const y of [0.72, 0.86]) cad.add(rb(0.42, 0.06, 0.03, mc, 0, y, -0.18, 0.01));
    cad.position.set(-0.98, 0, -0.35); cad.rotation.y = 0.5; grupo.add(cad); p.cadeira = cad;
  }
  if (o.cafe && p.mesa) {
    const Y = p.mesaY;
    const prato = torno([[0.001, 0], [0.1, 0.003], [0.16, 0.026], [0.17, 0.03], [0.17, 0.036], [0.15, 0.033], [0.095, 0.013], [0.001, 0.013]], toon('#eef2f5'), 48);
    prato.position.set(-0.32, Y, 0.05); p.mesa.add(prato);
    const mant = new THREE.Group(); mant.add(rb(0.2, 0.025, 0.13, toon('#e9eef0'), 0, 0.012, 0, 0.008), rb(0.12, 0.05, 0.08, toon('#ffd94a', { emissivo: '#3a2a00' }), -0.02, 0.05, 0, 0.01));
    const faca = rb(0.2, 0.008, 0.025, toon('#c9ced2'), 0.06, 0.08, 0.02, 0.003); faca.rotation.z = -0.25; mant.add(faca);
    mant.position.set(0.42, Y, -0.12); mant.rotation.y = -0.3; p.mesa.add(mant);
    const caneca = new THREE.Group(); caneca.add(cyl(0.05, 0.045, 0.11, toon('#c8553a'), 0, 0.055, 0, 32)); { const al = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.009, 10, 24), toon('#c8553a')); al.position.set(0.055, 0.06, 0); sh(al); caneca.add(al); }
    caneca.add(cyl(0.043, 0.043, 0.004, toon('#3a1e10'), 0, 0.1, 0, 24));
    caneca.position.set(0.0, Y, -0.22); p.mesa.add(caneca);
    p.cafe = { prato, mant, caneca };
  }
  if (o.mesaGrande) {
    const mg = criarMesa(K, { alt: 3.0, larg: 1.6, prof: 1.0 }); p.mesao = mg.g; grupo.add(p.mesao);
    const escada = new THREE.Group(), me = toon('#b58a4e');
    for (const s of [-1, 1]) escada.add(rb(0.05, 2.6, 0.05, me, s * 0.22, 1.3, 0, 0.01));
    for (let i = 0; i < 8; i++) escada.add(rb(0.44, 0.04, 0.04, me, 0, 0.25 + i * 0.31, 0, 0.008));
    escada.position.set(-0.95, 0, 0.62); escada.rotation.x = -0.24; escada.rotation.y = 0.3; p.mesao.add(escada);
    const trena = new THREE.Group();
    const fita = painel(0.07, 3.0, (g, w, h) => {
      g.fillStyle = '#f2c230'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1a0c';
      for (let i = 0; i <= 300; i += 2) { const y = h - h * i / 300, L = i % 10 === 0 ? 0.6 : 0.3; g.fillRect(0, y - 1, w * L, 2); }
      g.font = `900 ${w * 0.32}px ${FONTE}`; g.textAlign = 'right'; for (let m = 50; m < 300; m += 50) g.fillText(String(m), w * 0.95, h - h * m / 300 + w * 0.12);
    }, { px: 128 });
    fita.position.y = 1.5; p.fitaG = new THREE.Group(); p.fitaG.add(fita); trena.add(p.fitaG);
    trena.add(rb(0.16, 0.14, 0.07, toon('#f2c230'), 0, 0.07, 0.01, 0.02));
    p.etiqueta3m = painel(0.38, 0.22, (g, w, h) => { g.fillStyle = '#c8342a'; g.beginPath(); g.roundRect(0, 0, w, h, h * 0.2); g.fill(); g.fillStyle = '#fff'; g.font = `900 ${h * 0.62}px ${FONTE}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('3 m', w / 2, h * 0.55); }, { px: 512 });
    trena.add(p.etiqueta3m);
    trena.position.set(0.98, 0, 0.62); p.mesao.add(trena);
  }
  // lâmpada, cone e a poça de luz no chão
  p.lamp = lampada(2.54, 2.8); p.lamp.position.set(0, 0, -0.1); grupo.add(p.lamp);
  p.pen = penumbra(1.5, 4.8, 0.86); p.pen.position.z = 0.25; grupo.add(p.pen);

  const base = () => {
    if (p.mesa) p.mesa.visible = true;
    if (p.mesao) { p.mesao.visible = false; p.fitaG.scale.y = 1; p.etiqueta3m.position.set(0, 3.0, 0.02); }
    p.lamp.position.set(0, 0, -0.1); p.pen.position.set(0, 0.03, 0.25);
  };
  base();
  return { grupo, p, base };
}
