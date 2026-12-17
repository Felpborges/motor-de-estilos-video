// OBJETO DO ACERVO · relogio-de-parede — relógio redondo de parede (de escola, de escritório): aro grosso, mostrador creme
// pintado com os 12 números, marquinhas de minuto e ponteiros de hora, minuto e segundos. Origem: caverna ("no relógio lá
// de cima, cinco").
//
// Contrato: export default function (K, op = {}) → { g, ...peças }; g com a BASE do aro em y 0 (use pousar ou
// position.y para pendurar na parede), sem traço; o mostrador olha para +z.
// op: { raio: 0.28, aro: '#2b2b30' (ou '#7a4a22' madeira, '#b8322a'), mostrador: '#f4ecd8', numeros: true, segundos: true }
// Peças: hora(h, min, seg) põe os ponteiros (função pura: chame a cada quadro com valores de F); centro [x, y, z] local
// do eixo (para brilho e foco); ponteiros { h, m, s }.
// Medidas: raio 0,28 m (diâmetro 56 cm); o centro fica em y = raio + 0,02. Pendurado a ~2,1 m numa parede de 7 m.
// Detalhe que lê os números: dist 1,3 a 1,8 com fov 30, el 0 a 6, az 0 a 20.
import { manchar } from '../../lib/oficina.js';

const FONTE = '"Montserrat", "Arial Black", sans-serif';

export default function relogio(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon, painel } = mundo;
  const { cyl, rb } = formas;
  const R = op.raio ?? 0.28, g = new THREE.Group(), CY = R + 0.02;
  const aro = new THREE.Mesh(new THREE.TorusGeometry(R, R * 0.09, 16, 64), toon(op.aro || '#2b2b30')); aro.position.set(0, CY, 0.01); aro.castShadow = true; g.add(aro);
  g.add(cyl(R * 1.02, R * 1.02, 0.03, toon(op.aro || '#2b2b30'), 0, CY, -0.01, 48).rotateX(Math.PI / 2));
  const face = painel(R * 2, R * 2, (c, w, h) => {
    const cx = w / 2, cy = h / 2, r = w / 2;
    c.fillStyle = op.mostrador || '#f4ecd8'; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill();
    const d = c.createRadialGradient(cx * 0.8, cy * 0.7, 0, cx, cy, r); d.addColorStop(0, 'rgba(255,255,255,.25)'); d.addColorStop(1, 'rgba(110,80,50,.22)'); c.fillStyle = d; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill();
    c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 7); c.clip(); manchar(c, w, h, { n: 26, forca: 0.035, semente: 4, tam: 0.3 }); c.restore();
    c.strokeStyle = '#2a2a30'; c.lineCap = 'round';
    for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, l = i % 5 ? 0.05 : 0.1; c.lineWidth = i % 5 ? w * 0.006 : w * 0.016; c.beginPath(); c.moveTo(cx + Math.sin(a) * r * 0.92, cy - Math.cos(a) * r * 0.92); c.lineTo(cx + Math.sin(a) * r * (0.92 - l), cy - Math.cos(a) * r * (0.92 - l)); c.stroke(); }
    if (op.numeros !== false) { c.fillStyle = '#2a2a30'; c.font = `900 ${w * 0.11}px ${FONTE}`; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; c.fillText(String(i), cx + Math.sin(a) * r * 0.66, cy - Math.cos(a) * r * 0.66 + w * 0.006); } }
  }, { px: 1024 });
  face.position.set(0, CY, 0.012); g.add(face);       // o centro do mostrador no eixo dos ponteiros
  const ponteiro = (comp, larg, cor, z) => { const piv = new THREE.Group(); const m = rb(larg, comp, 0.012, toon(cor), 0, comp * 0.42, 0, 0.004); m.userData.semTraco = larg < 0.012; piv.add(m); piv.position.set(0, CY, z); g.add(piv); return piv; };
  const ph = ponteiro(R * 0.55, R * 0.075, '#1d1d22', 0.02), pm = ponteiro(R * 0.82, R * 0.05, '#1d1d22', 0.028);
  const ps = op.segundos === false ? null : ponteiro(R * 0.86, R * 0.018, '#b8322a', 0.034);
  g.add(cyl(R * 0.05, R * 0.05, 0.03, toon('#1d1d22'), 0, CY, 0.035, 16).rotateX(Math.PI / 2));
  const hora = (h = 10, min = 10, seg = 0) => {
    pm.rotation.z = -(min / 60) * Math.PI * 2; ph.rotation.z = -((h % 12) / 12 + min / 720) * Math.PI * 2;
    if (ps) ps.rotation.z = -(seg / 60) * Math.PI * 2;
  };
  hora(10, 10, 0);
  return { g, hora, centro: [0, CY, 0.04], ponteiros: { h: ph, m: pm, s: ps }, raio: R };
}
