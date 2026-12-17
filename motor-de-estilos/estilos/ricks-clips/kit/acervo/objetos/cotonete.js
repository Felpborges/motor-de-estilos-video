// OBJETO DO ACERVO · cotonete — haste branca fina com duas pontas de algodão (elipsoides fofos com fiapos pintados).
// Variação "molhado de açúcar": algodão creme com cristais brancos que brilham. Origem: mapa-lingua (o teste do
// cotonete com água e açúcar no fundo da língua). Serve para teste de laboratório caseiro, higiene, remédio, "a prova".
//
// Contrato: export default function (K, op = {}) → { g, pontas: [baixo, cima], haste, cristais, comp }
//   - g EM PÉ, com a ponta de baixo tocando y 0 e centrado em x/z, SEM traço. Deite com g.rotation.z = π/2 (fica com o
//     centro a comp/2 da base: suba metade da grossura da ponta, 0,018·comp, para pousar na mesa).
//   - ponta de cima em y = comp (a de algodão de cima termina ali). Para "fincar" num mapa, ponha g.position.y um pouco
//     abaixo da superfície (a ponta de baixo some dentro) e incline 0 a 0,15 rad.
// op: { comp: 0.2 (m; escala de desenho: o herói da casa mede 2,3 m, o cotonete real de 7,5 cm sumiria), haste: '#f4f1ea',
//       algodao: '#fbfaf6', molhado: false (algodão creme + cristais de açúcar), cristais: 14 }
// Medidas: comp 0,2 na mão do herói ou na mesa (close dist 0,6–1); comp 2,6 como o cotonete gigante sobre o país de 8 m.
import { rnd } from '../../lib/oficina.js';

export default function cotonete(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon } = mundo;
  const { cyl, sph, canvasTex } = formas;
  const comp = op.comp ?? 0.2, mol = !!op.molhado;
  const g = new THREE.Group();
  const rH = 0.022 * comp, rP = 0.06 * comp, aP = 0.16 * comp;        // raio da haste, raio e altura da ponta
  const haste = cyl(rH, rH, comp - aP * 0.9, toon(op.haste || '#f4f1ea'), 0, comp / 2, 0, 12); g.add(haste);
  const tex = canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = mol ? '#f6ecd2' : (op.algodao || '#fbfaf6'); c.fillRect(0, 0, w, h);
    c.strokeStyle = mol ? 'rgba(190,150,80,.35)' : 'rgba(170,170,190,.35)'; c.lineWidth = 3;
    for (let i = 0; i < 70; i++) { const x = rnd(i) * w, y = rnd(i + 40) * h; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y - 10 + rnd(i + 3) * 20, x + 26, y + (rnd(i + 9) - 0.5) * 16); c.stroke(); }
  });
  const matA = toon(0xffffff, { mapa: tex });
  const pontas = [aP / 2, comp - aP / 2].map(y => { const s = sph(rP, matA, 0, y, 0, 24); s.scale.set(1, aP / (2 * rP), 1); g.add(s); return s; });
  const cristais = [];
  if (mol) {
    const mc = toon('#ffffff', { emissivo: '#8a8a80', forca: 0.6 });
    for (let i = 0; i < (op.cristais ?? 14); i++) {
      const a = rnd(i * 3 + 1) * Math.PI * 2, yy = comp - aP * (0.15 + rnd(i * 5 + 2) * 0.7), r = rP * (0.95 + 0.06 * rnd(i));
      const k = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mc); k.scale.setScalar(rP * (0.22 + rnd(i * 7) * 0.14)); k.position.set(Math.cos(a) * r, yy, Math.sin(a) * r); k.rotation.set(rnd(i) * 3, rnd(i + 1) * 3, rnd(i + 2) * 3); k.userData.semTraco = true; g.add(k); cristais.push(k);
    }
  }
  return { g, pontas, haste, cristais, comp };
}
