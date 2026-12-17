// OBJETO DO ACERVO · mesa — mesa de madeira de cozinha: tampo com textura de tábuas pintada à mão (veios a lápis,
// manchas), saia escura sob o tampo e quatro pernas quadradas. Origem: torrada-eval1 (a mesa da cozinha e a "mesa de
// 3 m" do payoff saíram da mesma função); extraída em mapa-lingua.
//
// Contrato: export default function (K, op = {}) → { g, tampoY, mat }
//   - g: THREE.Group com a base em y 0, centrado em x/z, SEM traço (quem usa põe no cenário antes do contornar).
//   - tampoY: a altura do tampo (onde pousar o que fica em cima: g.add(obj) com obj.position.y = tampoY).
// op: { alt: 0.78, larg: 1.3, prof: 0.8, cor: '#8a5530' (madeira do tampo), perna: '#6b3f20' }
// Medidas úteis: com o herói da casa (topo da cabeça ≈ 2,3 m) a mesa de 0,78 m bate na cintura; o herói fica em pé
// atrás dela a z ≈ −0,78 (mesa em z 0). Mesa de 3 m (alt 3, larg 1,6, prof 1) deu a escala absurda do payoff da torrada.
import { manchar, lapis, rnd } from '../../lib/oficina.js';

const _tex = new Map();
export default function mesa(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon } = mundo;
  const { rb, canvasTex } = formas;
  const alt = op.alt ?? 0.78, larg = op.larg ?? 1.3, prof = op.prof ?? 0.8, cor = op.cor || '#8a5530';
  if (!_tex.has(cor)) _tex.set(cor, canvasTex(1024, 512, (g, w, h) => {
    g.fillStyle = cor; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(60,30,12,.35)'; g.lineWidth = w * 0.0025; for (let i = 0; i < 26; i++) { const y = h * (i + 0.5) / 26 + (rnd(i) - 0.5) * 8; lapis(g, 0, y, w, y + (rnd(i + 5) - 0.5) * 14, 5, i * 3); }
    g.strokeStyle = 'rgba(40,18,6,.55)'; g.lineWidth = w * 0.004; for (let i = 1; i < 4; i++) lapis(g, 0, h * i / 4, w, h * i / 4, 3, 50 + i);
    manchar(g, w, h, { n: 70, forca: 0.06, semente: 8, tam: 0.12, pinceladas: 120 });
  }));
  const mat = toon(0xffffff, { mapa: _tex.get(cor) }), matPerna = toon(op.perna || '#6b3f20');
  const g = new THREE.Group();
  g.add(rb(larg, 0.055, prof, mat, 0, alt - 0.0275, 0, 0.012));
  g.add(rb(larg - 0.1, 0.08, prof - 0.1, matPerna, 0, alt - 0.095, 0, 0.01));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(rb(0.065, alt - 0.05, 0.065, matPerna, sx * (larg / 2 - 0.07), (alt - 0.05) / 2, sz * (prof / 2 - 0.07), 0.012));
  return { g, tampoY: alt, mat };
}
