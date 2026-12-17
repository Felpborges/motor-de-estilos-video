// OBJETO DO ACERVO · xicara — xícara de café de porcelana com pires: borda com filete azul, alça, café escuro dentro e
// vapor desenhado (três fios ondulando). Origem: hotel-chicago (o café do gancho e a xícara na mão do payoff).
// Rodada 2: o filete virou anel (o disco azul cobria o café) e o café ganhou creme na borda e brilho; alca = [x, y, z] local
// do meio da alça (para pôr a mão do boneco nela).
// Rodada 4: a alça é um D fechado, com as duas pontas dentro da parede e um bojo de porcelana em cada junção (o tubo
// aberto mostrava o furo e não se fundia ao corpo).
//
// Contrato: export default function (K, op = {}) → { g, xic, cafe, vapor, fumegar(q), tremer(k) }; g com a base em y 0,
// SEM traço. A alça fica para +x.
// op: { pires: true, cor: '#f4efe6', filete: '#3a5a9a', cafe: true, vapor: true, escala: 1 }
// Peças: xic = o grupo só da xícara (sem pires: para a mão); cafe = a superfície (tremer(k) a ondula); vapor = cartão
// aditivo (fumegar(q) anima, função pura do quadro; esconda com vapor.visible).
// Medidas (escala 1): xícara 0,13 m de diâmetro × 0,1 m (exagerada de propósito: lê na mão do boneco); pires 0,22 m.
// Detalhe na mesa: dist 0,9 a 1,2, el 14–20, fov 30, alvo [x; 0,06 acima do tampo; z].
import { manchar } from '../../lib/oficina.js';

export default function xicara(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon, painel } = mundo;
  const { torno, tubo, cyl, sph } = formas;
  const s = op.escala ?? 1, cor = op.cor || '#f4efe6', fil = op.filete || '#3a5a9a';
  const g = new THREE.Group(), it = new THREE.Group(); it.scale.setScalar(s); g.add(it);
  const porc = toon(cor), azul = toon(fil);
  let y0 = 0;
  if (op.pires !== false) { it.add(torno([[0.001, 0], [0.07, 0], [0.1, 0.012], [0.112, 0.02], [0.108, 0.024], [0.07, 0.012], [0.001, 0.014]], porc, 40)); y0 = 0.014; }
  const xic = new THREE.Group(); xic.position.y = y0; it.add(xic);
  xic.add(torno([[0.001, 0], [0.038, 0], [0.042, 0.006], [0.058, 0.05], [0.065, 0.1], [0.06, 0.1], [0.053, 0.055], [0.036, 0.012], [0.001, 0.012]], porc, 40));
  // o filete azul é um ANEL na borda (rodada 2: era um disco cheio que tampava o café e o deixava azul)
  const fl = new THREE.Mesh(new THREE.TorusGeometry(0.0622, 0.0042, 8, 48), azul); fl.rotation.x = Math.PI / 2; fl.position.y = 0.093; xic.add(fl);
  // a alça (rodada 4): um D fechado — as duas pontas ENTRAM na parede (a de baixo saía para fora e mostrava o furo do tubo)
  // e cada junção ganha um bojo de porcelana que funde a alça ao corpo (o chanfro)
  { const P = [[0.05, 0.084, 0], [0.084, 0.09, 0], [0.106, 0.07, 0], [0.104, 0.044, 0], [0.078, 0.028, 0], [0.046, 0.026, 0]];
    xic.add(tubo(P, 0.0095, porc, 32));
    for (const [x, y] of [[0.06, 0.084], [0.052, 0.027]]) { const b = sph(0.0135, porc, x, y, 0, 14); b.scale.set(1, 0.85, 0.9); xic.add(b); } }
  let cafe = null;
  if (op.cafe !== false) {
    // café marrom-escuro com a borda de creme e um brilho de luz (lê como café mesmo de longe)
    const texCafe = formas.canvasTex(256, 256, (c, w, h) => { const d = c.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, w * 0.5); d.addColorStop(0, '#2a140a'); d.addColorStop(0.72, '#4a2614'); d.addColorStop(0.88, '#8a5a32'); d.addColorStop(1, '#b8875a'); c.fillStyle = d; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(255,240,215,.75)'; c.beginPath(); c.ellipse(w * 0.36, h * 0.34, w * 0.14, h * 0.05, -0.5, 0, 7); c.fill(); c.fillStyle = 'rgba(255,240,215,.35)'; c.beginPath(); c.ellipse(w * 0.62, h * 0.66, w * 0.06, h * 0.025, -0.5, 0, 7); c.fill(); }, { repetir: false });
    cafe = new THREE.Mesh(new THREE.CircleGeometry(0.0585, 40), toon(0xffffff, { mapa: texCafe, emissivo: '#1a0c04' })); cafe.rotation.x = -Math.PI / 2; cafe.position.y = 0.086; cafe.userData.semTraco = true; xic.add(cafe);
  }
  let vapor = null;
  if (op.vapor !== false) {
    vapor = painel(0.18, 0.26, (c, w, h) => { c.clearRect(0, 0, w, h); c.filter = `blur(${w * 0.02}px)`; c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineCap = 'round'; c.lineWidth = w * 0.05;
      for (let i = 0; i < 3; i++) { const x = w * (0.3 + i * 0.2); c.beginPath(); c.moveTo(x, h); c.bezierCurveTo(x - w * 0.15, h * 0.7, x + w * 0.15, h * 0.4, x - w * 0.05, h * 0.05); c.stroke(); } c.filter = 'none'; }, { px: 256 });
    vapor.material.blending = THREE.AdditiveBlending; vapor.material.depthWrite = false; vapor.material.opacity = 0.35; vapor.position.y = 0.1 + 0.13; vapor.renderOrder = 5; xic.add(vapor);
  }
  function fumegar(q) { if (!vapor) return; vapor.scale.set(1 + 0.08 * Math.sin(q * 0.21), 1 + 0.1 * Math.sin(q * 0.13 + 1), 1); vapor.position.x = 0.01 * Math.sin(q * 0.17); vapor.material.opacity = 0.28 + 0.08 * Math.sin(q * 0.11); }
  function tremer(k) { if (!cafe) return; cafe.scale.set(1 + 0.04 * k, 1 - 0.04 * k, 1); cafe.position.y = 0.086 + 0.003 * k; }
  return { g, xic, cafe, vapor, fumegar, tremer, alca: [0.104 * s, (y0 + 0.058) * s, 0] };
}
