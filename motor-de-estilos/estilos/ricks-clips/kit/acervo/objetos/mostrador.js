// OBJETO DO ACERVO · mostrador — mostrador analógico redondo (manômetro, cronômetro, velocímetro): caixa grafite,
// mostrador creme pintado com escala, números e a unidade, faixa vermelha no fim, ponteiro vermelho com pivô.
// Origem: cocegas (o "atraso" do robô: 0 · 0,1 · 0,2 s).
//
//   import mostrador from './acervo/objetos/mostrador.js';
//   const d = mostrador(K, { marcas: ['0', '0,1', '0,2'], unidade: 's' });   // → { g, ponteiro, marcar, raio, centro }
//   d.marcar(0.5);        // 0 = primeira marca, 1 = última (pode passar um pouco: o ponteiro tremula além do fim)
//
// Medidas: o mostrador olha para +z; a base da caixa fica em y 0 e o centro em y = raio·1,12 (`centro`). Raio padrão
// 0,16 m. O texto lê certo visto de +z. Num console inclinado, gire o g em x (ex.: −0,35).
// op: { raio = 0.16, marcas = ['0','0,1','0,2'], unidade = 's', arco = 240 (graus de varredura), menores = 4 (riscos
//       entre marcas), faixa = true (faixa vermelha no último trecho), caixa = '#353b42', face = '#f2ead6' }
// Legibilidade: num close a dist 1,0 a 1,4 (fov 30) os números leem no celular; fora da faixa da legenda (62–78 %).
import { lapis } from '../../lib/oficina.js';

export default function mostrador(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon, painel } = mundo;
  const { cyl, rb } = formas;
  const R = op.raio || 0.16, marcas = op.marcas || ['0', '0,1', '0,2'], un = op.unidade ?? 's', arco = (op.arco || 240) * Math.PI / 180;
  const men = op.menores ?? 4, C = R * 1.12;
  const g = new THREE.Group();
  const caixa = toon(op.caixa || '#353b42');
  const aro = cyl(R * 1.12, R * 1.16, 0.06, caixa, 0, C, 0, 48); aro.rotation.x = Math.PI / 2; g.add(aro);
  const aro2 = cyl(R * 1.03, R * 1.03, 0.064, toon('#9aa3ad'), 0, C, 0.002, 48); aro2.rotation.x = Math.PI / 2; g.add(aro2);
  // a face pintada (cartão sem luz, como os painéis do estilo)
  const a0 = -arco / 2;                                       // ângulo da 1ª marca, medido do topo, horário
  const face = painel(2 * R, 2 * R, (c, w, h) => {
    const cx = w / 2, cy = h / 2, r = w / 2;
    c.clearRect(0, 0, w, h); c.save(); c.beginPath(); c.arc(cx, cy, r * 0.995, 0, 7); c.clip();
    const fd = c.createRadialGradient(cx, cy * 0.85, r * 0.1, cx, cy, r); fd.addColorStop(0, op.face || '#f2ead6'); fd.addColorStop(1, '#d9cdb0'); c.fillStyle = fd; c.fillRect(0, 0, w, h);
    const pol = (k, rr) => { const a = a0 + k * arco; return [cx + Math.sin(a) * rr, cy - Math.cos(a) * rr]; };
    const n = marcas.length - 1;
    if (op.faixa !== false && n > 0) { c.strokeStyle = 'rgba(200,52,42,.85)'; c.lineWidth = r * 0.09; c.beginPath(); c.arc(cx, cy, r * 0.8, -Math.PI / 2 + a0 + arco * (1 - 0.5 / n), -Math.PI / 2 + a0 + arco); c.stroke(); }
    c.strokeStyle = '#2a2420'; c.lineCap = 'round';
    for (let i = 0; i <= n * men; i++) { const k = i / (n * men), M = i % men === 0; c.lineWidth = r * (M ? 0.035 : 0.018); const [x0, y0] = pol(k, r * (M ? 0.68 : 0.74)), [x1, y1] = pol(k, r * 0.86); lapis(c, x0, y0, x1, y1, 1, i); }
    c.fillStyle = '#2a2420'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `900 ${r * 0.2}px "Montserrat", "Arial Black", sans-serif`;
    marcas.forEach((t, i) => { const [x, y] = pol(i / n, r * 0.5); c.fillText(t, x, y); });
    if (un) { c.font = `900 ${r * 0.17}px "Montserrat", "Arial Black", sans-serif`; c.fillStyle = '#7a6a58'; c.fillText(un, cx, cy + r * 0.52); }
    c.restore();
  }, { px: 1024 });
  face.position.set(0, C, 0.038); face.renderOrder = 2; g.add(face);
  // o ponteiro (gira em torno do centro; 0 = primeira marca)
  const ponteiro = new THREE.Group(); ponteiro.position.set(0, C, 0.047); g.add(ponteiro);
  const ag = rb(0.016, R * 0.84, 0.01, toon('#c8342a'), 0, R * 0.3, 0, 0.004); ponteiro.add(ag);
  const capa = cyl(R * 0.1, R * 0.1, 0.02, caixa, 0, 0, 0.004, 20); capa.rotation.x = Math.PI / 2; ponteiro.add(capa);
  // pezinho: a base da caixa em y 0
  g.add(rb(R * 0.9, 0.03, 0.08, caixa, 0, 0.015, -0.005, 0.01));
  const marcar = k => { ponteiro.rotation.z = -(a0 + k * arco); };
  marcar(0);
  return { g, ponteiro, marcar, raio: R, centro: C };
}
