// OBJETO DO ACERVO · apito — apito de latão de capataz/juiz: corpo cilíndrico deitado, bocal achatado, argola e um pedaço
// de corrente. Origem: hotel-chicago (o "Um apito." que comanda os 500 homens do porão).
//
// Contrato: export default function (K, op = {}) → { g, ponta }; g com o centro do corpo em (0, 0, 0) (é objeto de mão,
// não fica em pé), bocal apontando para −x, SEM traço. ponta = [x, y, z] local da boca do apito (de onde saem os arcos).
// op: { cor: '#d9a83a', corrente: true, escala: 1 }
// Medidas (escala 1): 0,16 m de comprimento (exagerado para ler na boca do boneco). Na boca do personagem: centro a
// ~0,15 m abaixo do centro do rosto e 0,12 m à frente do cartão, girado para a câmera ver o bocal de lado.
export default function apito(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { metal, toon } = mundo;
  const { cyl, rb, tubo } = formas;
  const s = op.escala ?? 1, lat = metal(op.cor || '#d9a83a', { brilho: 70 });
  const g = new THREE.Group(), it = new THREE.Group(); it.scale.setScalar(s); g.add(it);
  const corpo = cyl(0.045, 0.045, 0.09, lat, 0.02, 0, 0, 24); corpo.rotation.x = Math.PI / 2; it.add(corpo);
  it.add(rb(0.09, 0.03, 0.05, lat, -0.055, 0.012, 0, 0.008));
  it.add(rb(0.03, 0.02, 0.03, toon('#2a1a10'), 0.0, 0.05, 0, 0.004));
  const arg = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.005, 8, 20), lat); arg.position.set(0.075, 0.0, 0); it.add(arg);
  if (op.corrente !== false) it.add(tubo([[0.09, 0, 0], [0.13, -0.05, 0.01], [0.15, -0.14, 0.02], [0.14, -0.24, 0.02]], 0.004, toon('#b08a3a'), 24));
  return { g, ponta: [-0.1 * s, 0.012 * s, 0] };
}
