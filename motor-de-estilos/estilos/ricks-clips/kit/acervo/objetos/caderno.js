// OBJETO DO ACERVO · caderno — caderno escolar aberto, deitado: capa dura colorida por baixo, duas folhas pautadas
// (linhas azuis e margem vermelha) e a espiral de arame no meio. A folha da direita recebe desenhos por op, com vários
// estados trocáveis (pintar aos poucos, riscar com X). Origem: mapa-lingua (o mapa da língua pintado na escola).
//
// Contrato: export default function (K, op = {}) → { g, larg, alt, topo, mostrar(i), paginasD, paginaE, pontoD(u, v) }
//   - g com a base em y 0, centrado em x/z, SEM traço; a lombada corre em z, a folha da direita fica em +x e o topo das
//     folhas aponta para −z (a câmera em +z lê o caderno direito).
//   - mostrar(i): deixa visível só o estado i da folha da direita (chame em toda ação).
//   - pontoD(u, v) → [x, topo, z] local de um ponto da folha direita (u 0 = margem esquerda … 1; v 0 = topo … 1 = pé).
//   - Para erguer o caderno como cartaz (mão atrás dele): g.rotation.x = π/2 deixa as folhas de frente para +z.
// op: { larg: 0.24, alt: 0.32 (cada folha, em m; escala de desenho do herói), capa: '#b8402e',
//       desenhos: [fn(g, w, h), …] estados da folha direita, pintados POR CIMA do papel pautado (px: 1024 de largura),
//       esquerda: fn(g, w, h) opcional para a folha esquerda, pautado: true }
// Medidas: em cima de uma carteira de 0,76 m, detalhe de cima { el 55–62, dist 0,75–0,9, alvo pontoD(0,5, 0,5) } lê o
// desenho inteiro; erguido na mão do herói ({ bracoD: [111, 49], alcance: 1.24, semMao: 'd' }) fica na altura do peito.
import { manchar, lapis } from '../../lib/oficina.js';

export default function caderno(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon, painel } = mundo;
  const { rb } = formas;
  const larg = op.larg ?? 0.24, alt = op.alt ?? 0.32, gap = 0.012;
  const g = new THREE.Group();
  const capaEsp = 0.008, folhaEsp = 0.01, topo = capaEsp + folhaEsp;
  g.add(rb(larg * 2 + gap * 2 + 0.02, capaEsp, alt + 0.02, toon(op.capa || '#b8402e'), 0, capaEsp / 2, 0, 0.003));
  for (const s of [-1, 1]) g.add(rb(larg, folhaEsp, alt, toon('#ece6d6'), s * (larg / 2 + gap), capaEsp + folhaEsp / 2, 0, 0.002));
  const pautado = (c, w, h, esquerda) => {
    c.fillStyle = '#f7f3e8'; c.fillRect(0, 0, w, h);
    if (op.pautado !== false) {
      c.strokeStyle = 'rgba(90,140,210,.45)'; c.lineWidth = w * 0.003; for (let y = h * 0.1; y < h; y += h * 0.042) lapis(c, 0, y, w, y, 0.6, y);
      c.strokeStyle = 'rgba(210,70,70,.55)'; c.lineWidth = w * 0.004; const mx = esquerda ? w * 0.9 : w * 0.1; lapis(c, mx, 0, mx, h, 0.6, 7);
    }
    manchar(c, w, h, { n: 16, forca: 0.04, semente: esquerda ? 3 : 5, tam: 0.3 });
    const d = c.createLinearGradient(esquerda ? w : 0, 0, esquerda ? w * 0.85 : w * 0.15, 0); d.addColorStop(0, 'rgba(60,40,20,.22)'); d.addColorStop(1, 'rgba(60,40,20,0)'); c.fillStyle = d; c.fillRect(0, 0, w, h);
  };
  const folha = (desenho, x, esquerda) => {
    const m = painel(larg * 0.985, alt * 0.985, (c, w, h) => { pautado(c, w, h, esquerda); if (desenho) { c.save(); desenho(c, w, h); c.restore(); } }, { px: 1024, emissivo: false });
    m.rotation.x = -Math.PI / 2; m.position.set(x, topo + 0.0008, 0); m.receiveShadow = true; g.add(m); return m;
  };
  const paginaE = folha(op.esquerda, -(larg / 2 + gap), true);
  const desenhos = op.desenhos && op.desenhos.length ? op.desenhos : [null];
  const paginasD = desenhos.map((d, i) => { const m = folha(d, larg / 2 + gap, false); m.position.y += i * 0.0001; return m; });
  // a espiral: anéis de arame na lombada
  const matArame = toon('#9aa0a8');
  const n = Math.round(alt / 0.022);
  for (let i = 0; i < n; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.011, 0.0018, 6, 14), matArame); t.rotation.y = Math.PI / 2; t.position.set(0, topo - 0.002, -alt / 2 + (i + 0.5) * alt / n); t.userData.semTraco = true; g.add(t); }
  const mostrar = (i) => paginasD.forEach((m, k) => { m.visible = k === Math.min(i, paginasD.length - 1); });
  mostrar(0);
  const pontoD = (u, v) => [gap + larg * u, topo, -alt / 2 + alt * v];
  return { g, larg, alt, topo, mostrar, paginasD, paginaE, pontoD };
}
