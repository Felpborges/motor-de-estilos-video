// OBJETO DO ACERVO · moeda — moeda de cobre antiga (um centavo de 1861): aro em relevo, o "1" grande em relevo no
// meio, coroa de folhas em volta, "CENT" e o ano, brilho metálico pintado na diagonal e a borda SERRILHADA (as estrias
// verticais do canto). Origem: hotel-chicago (a metáfora "meia volta sobe menos que a grossura de uma moeda").
//
// Contrato: export default function (K, op = {}) → { g, corpo }; g DEITADA (a face para +y) com a base em y 0 e o
// centro em x/z 0, SEM traço. Para em pé, gire g.rotation.x = π/2 (a face fica para +z).
// op: { raio: 0.25, grossura: 0.07, cor: '#c8743c', ano: '1861', escala: 1 }
// A grossura é exagerada de propósito (7 cm para 50 cm de diâmetro): no diagrama a grossura é o assunto e tem de ler.
// Medidas (escala 1): 0,5 m de diâmetro × 0,07 m. Face em relevo pintado (luz de cima à esquerda).
// Enquadramentos: deitada com a câmera el 20–30 (lê a face E a grossura); close dist 1,2, fov 30.
import { manchar, rnd } from '../../lib/oficina.js';

const FONTE = '"Montserrat", "Arial Black", sans-serif';

export default function moeda(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon } = mundo;
  const { canvasTex } = formas;
  const R = op.raio ?? 0.25, E = op.grossura ?? 0.07, s = op.escala ?? 1, cor = op.cor || '#c8743c', ano = op.ano || '1861';
  const c = new THREE.Color(cor), claro = '#' + c.clone().offsetHSL(0.01, 0.05, 0.22).getHexString(), escuro = '#' + c.clone().offsetHSL(-0.01, 0, -0.2).getHexString(), fundo = '#' + c.clone().offsetHSL(0, 0, -0.08).getHexString();

  // a face: relevo pintado (sombra para baixo-direita, luz para cima-esquerda) + brilho diagonal
  const texFace = canvasTex(1024, 1024, (g, w, h) => {
    const cx = w / 2, cy = h / 2, r = w / 2;
    const d = g.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.05, cx, cy, r); d.addColorStop(0, claro); d.addColorStop(0.55, cor); d.addColorStop(1, escuro);
    g.fillStyle = d; g.fillRect(0, 0, w, h);
    // o campo rebaixado (dentro do aro)
    g.fillStyle = fundo; g.beginPath(); g.arc(cx, cy, r * 0.82, 0, 7); g.fill();
    const f2 = g.createLinearGradient(0, 0, w, h); f2.addColorStop(0, 'rgba(255,230,190,.28)'); f2.addColorStop(0.5, 'rgba(255,230,190,0)'); f2.addColorStop(1, 'rgba(40,14,4,.25)'); g.fillStyle = f2; g.beginPath(); g.arc(cx, cy, r * 0.82, 0, 7); g.fill();
    // relevo: desenha a forma 3 vezes (sombra, luz, corpo)
    const relevo = desenho => { for (const [dx, dy, tinta] of [[6, 7, 'rgba(50,18,6,.75)'], [-4, -4, 'rgba(255,236,200,.85)'], [0, 0, cor]]) { g.save(); g.translate(dx, dy); g.fillStyle = tinta; g.strokeStyle = tinta; desenho(); g.restore(); } };
    // o aro em relevo e a fileira de pontinhos
    g.lineWidth = r * 0.06; g.strokeStyle = 'rgba(255,236,200,.7)'; g.beginPath(); g.arc(cx, cy, r * 0.86, Math.PI * 0.9, Math.PI * 1.7); g.stroke();
    g.strokeStyle = 'rgba(50,18,6,.6)'; g.beginPath(); g.arc(cx, cy, r * 0.86, -Math.PI * 0.2, Math.PI * 0.75); g.stroke();
    relevo(() => { for (let i = 0; i < 64; i++) { const a = i / 64 * Math.PI * 2; g.beginPath(); g.arc(cx + Math.cos(a) * r * 0.76, cy + Math.sin(a) * r * 0.76, r * 0.012, 0, 7); g.fill(); } });
    // a coroa de folhas (dois ramos)
    relevo(() => { for (const lado of [-1, 1]) for (let i = 0; i < 9; i++) { const a = Math.PI / 2 + lado * (0.35 + i * 0.27), x = cx + Math.cos(a) * r * 0.62, y = cy + Math.sin(a) * r * 0.62; g.save(); g.translate(x, y); g.rotate(a + lado * 0.9); g.beginPath(); g.ellipse(0, 0, r * 0.075, r * 0.03, 0, 0, 7); g.fill(); g.restore(); } });
    // o "1" grande e o "CENT"
    g.textAlign = 'center'; g.textBaseline = 'middle';
    relevo(() => { g.font = `900 ${r * 0.78}px ${FONTE}`; g.fillText('1', cx, cy - r * 0.1); });
    relevo(() => { g.font = `900 ${r * 0.17}px ${FONTE}`; g.fillText('CENT', cx, cy + r * 0.38); });
    relevo(() => { g.font = `800 ${r * 0.11}px ${FONTE}`; g.fillText(ano, cx, cy - r * 0.6); });
    // o brilho metálico (uma faixa diagonal clara e uma fina) e a pátina
    g.save(); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.clip();
    g.globalCompositeOperation = 'screen';
    for (const [o, l, a] of [[-0.18, 0.16, 0.28], [0.12, 0.05, 0.35]]) { g.save(); g.translate(cx, cy); g.rotate(-0.75); const gr = g.createLinearGradient(0, -r * (o + l), 0, -r * (o - l)); gr.addColorStop(0, 'rgba(255,240,210,0)'); gr.addColorStop(0.5, `rgba(255,240,210,${a})`); gr.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = gr; g.fillRect(-r, -r * (o + l), r * 2, r * l * 2); g.restore(); }
    g.globalCompositeOperation = 'source-over';
    manchar(g, w, h, { n: 50, forca: 0.06, semente: 21, tam: 0.12, pinceladas: 60 });
    g.fillStyle = 'rgba(70,90,60,.12)'; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(rnd(i) * w, rnd(i + 30) * h, r * (0.02 + rnd(i + 5) * 0.05), 0, 7); g.fill(); }
    g.restore();
    // o contorno escuro da borda
    g.strokeStyle = 'rgba(40,14,4,.9)'; g.lineWidth = r * 0.025; g.beginPath(); g.arc(cx, cy, r * 0.985, 0, 7); g.stroke();
  }, { repetir: false });
  // a borda serrilhada: estrias verticais claras/escuras
  const texBorda = canvasTex(1024, 64, (g, w, h) => {
    g.fillStyle = cor; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 8) { g.fillStyle = escuro; g.fillRect(x, 0, 3, h); g.fillStyle = claro; g.fillRect(x + 3, 0, 2, h); }
    const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, 'rgba(255,236,200,.35)'); d.addColorStop(0.5, 'rgba(0,0,0,0)'); d.addColorStop(1, 'rgba(40,14,4,.4)'); g.fillStyle = d; g.fillRect(0, 0, w, h);
  });
  texBorda.repeat.set(3, 1);
  const face = toon(0xffffff, { mapa: texFace }), borda = toon(0xffffff, { mapa: texBorda });
  const g = new THREE.Group(), corpo = new THREE.Mesh(new THREE.CylinderGeometry(R, R, E, 96, 1), [borda, face, face]);
  corpo.position.y = E / 2; corpo.castShadow = true; corpo.receiveShadow = true;
  const it = new THREE.Group(); it.scale.setScalar(s); it.add(corpo); g.add(it);
  return { g, corpo };
}
