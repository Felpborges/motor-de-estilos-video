// OBJETO DO ACERVO · pena — pena de fazer cócegas (pluma de escrever): lâmina chata recortada com dois cortes de
// barbas soltas, haste creme no meio, barbas riscadas à mão e a ponta numa cor de acento. Origem: cocegas.
//
//   import pena from './acervo/objetos/pena.js';
//   const p = pena(K, { comp: 0.36 });   // → { g, haste }
//
// Medidas: a pena fica EM PÉ ao longo de +y, com a ponta da haste (onde a mão segura) em y 0 e a ponta da pluma em
// y = comp; é chata no plano xy e olha para +z (espessura 0,008). Para pôr na mão de um personagem: g.position na mão
// (ator.maoMundo), g.rotation.y = a rotação do cartão (ator.mesh.rotation.y) e g.rotation.z para inclinar no plano do
// cartão; 4 cm à frente do cartão (para a câmera) e renderOrder alto: a mão fica atrás da haste.
// op: { comp = 0.36 (m), larg = 0.09, cor = '#f4ece0' (pluma), ponta = '#e79aa8' (acento da ponta), haste = '#d8c6a2' }
// Enquadramentos que funcionaram: detalhe da mão com a pena a dist 1,1 a 1,4, fov 30 (no cocegas, p01a e p03a).
import { manchar, lapis, rnd } from '../../lib/oficina.js';

export default function pena(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon } = mundo;
  const { canvasTex, cyl } = formas;
  const L = op.comp || 0.36, W = op.larg || 0.09, y0 = L * 0.16, esp = 0.008;
  const cor = op.cor || '#f4ece0', corPonta = op.ponta || '#e79aa8', corHaste = op.haste || '#d8c6a2';
  // contorno: meia-largura ao longo da haste (mais larga no terço de cima), com dois cortes em V de cada lado
  const meia = (t, lado) => {
    let w = W / 2 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.95 + 0.02)), 0.7) * (lado > 0 ? 1 : 0.86) * (1 - 0.2 * t);
    for (const [tc, f] of (lado > 0 ? [[0.38, 0.55], [0.7, 0.62]] : [[0.5, 0.5], [0.82, 0.6]])) { const d = Math.abs(t - tc); if (d < 0.035) w *= f + (1 - f) * d / 0.035; }
    return w;
  };
  const pts = [];
  const N = 44;
  for (let i = 0; i <= N; i++) { const t = i / N; pts.push(new THREE.Vector2(meia(t, 1) + (t > 0.97 ? 0 : 0), y0 + t * (L - y0))); }
  for (let i = N - 1; i >= 1; i--) { const t = i / N; pts.push(new THREE.Vector2(-meia(t, -1), y0 + t * (L - y0) + 0.004 * Math.sin(t * 9))); }
  const forma = new THREE.Shape(pts);
  // pintura: barbas riscadas saindo da haste para fora e para cima, a ponta tingida, a base felpuda
  const tex = canvasTex(256, 1024, (g, w, h) => {
    g.fillStyle = cor; g.fillRect(0, 0, w, h);
    const fade = g.createLinearGradient(0, 0, 0, h * 0.34); fade.addColorStop(0, corPonta); fade.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = fade; g.globalAlpha = 0.85; g.fillRect(0, 0, w, h * 0.34); g.globalAlpha = 1;
    g.lineWidth = w * 0.008; g.strokeStyle = 'rgba(120,86,70,.22)';
    for (let i = 0; i < 70; i++) { const y = h * (0.04 + i / 70 * 0.9); for (const s of [-1, 1]) lapis(g, w / 2, y, w / 2 + s * w * 0.5, y - h * 0.05, 3, i * 7 + s); }
    g.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 60; i++) { g.beginPath(); g.ellipse(rnd(i) * w, h * (0.86 + rnd(i + 3) * 0.14), 6, 14, rnd(i + 5), 0, 7); g.fill(); }
    manchar(g, w, h, { n: 30, forca: 0.05, semente: 5, tam: 0.3 });
  }, { repetir: false });
  const lw = W * 1.15;
  tex.repeat.set(1 / lw, 1 / L); tex.offset.set(0.5, 0); tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  const geo = new THREE.ExtrudeGeometry(forma, { depth: esp, bevelEnabled: true, bevelSize: 0.002, bevelThickness: 0.002, bevelSegments: 1, curveSegments: 6 });
  geo.translate(0, 0, -esp / 2);
  const g = new THREE.Group();
  const lamina = new THREE.Mesh(geo, toon(0xffffff, { mapa: tex })); lamina.castShadow = true; lamina.receiveShadow = true; g.add(lamina);
  const haste = cyl(0.0042, 0.0062, L * 0.97, toon(corHaste), 0, L * 0.97 / 2, esp / 2 + 0.003, 8); g.add(haste);
  return { g, haste };
}
