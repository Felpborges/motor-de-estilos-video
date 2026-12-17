// OBJETO DO ACERVO · carroca — carroça de madeira de quatro rodas raiadas (rodas de trás maiores), caixa de tábuas
// pintadas, varais na frente e uns sacos na carga. Origem: hotel-chicago (a carroça que atola na lama na porta de casa).
//
// Contrato: export default function (K, op = {}) → { g, rodas, atolar(k) }; g com a base (a sola das rodas) em y 0,
// comprida no eixo x (varais para −x), SEM traço.
// op: { cor: '#8a5a32', roda: '#5a3a22', carga: true, escala: 1 }
// atolar(k): 0 = em pé na estrada; 1 = afundada 0,42 m com a traseira caída e inclinada (o chão sem semFundo tapa as
// rodas) e montes de lama em volta de cada roda (no chão). Rodada 2: rodas refeitas (aro extrudado com veio, raios
// afinando, cubo com tampa de ferro) e os montes de lama. Função pura: chame a cada quadro com o valor do instante (some a um balanço se quiser).
// Medidas (escala 1): 2,6 m de comprimento com os varais, caixa a 0,9 m do chão, roda de trás 1,1 m de diâmetro.
// Enquadramentos: médio de lado az 25–35, el 10, dist 6, alvo [0; 0,7; 0].
import { manchar, lapis } from '../../lib/oficina.js';

export default function carroca(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon } = mundo;
  const { rb, cyl, canvasTex, sph } = formas;
  const s = op.escala ?? 1;
  const tex = canvasTex(512, 256, (g, w, h) => { g.fillStyle = op.cor || '#8a5a32'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(40,20,8,.6)'; g.lineWidth = 4; for (let i = 1; i < 4; i++) lapis(g, 0, h * i / 4, w, h * i / 4, 2, i); g.strokeStyle = 'rgba(60,30,12,.3)'; g.lineWidth = 2; for (let i = 0; i < 14; i++) lapis(g, 0, h * (i + 0.5) / 14, w, h * (i + 0.6) / 14, 3, i + 9); manchar(g, w, h, { n: 40, forca: 0.08, semente: 7, tam: 0.2, pinceladas: 40 }); });
  const mad = toon(0xffffff, { mapa: tex }), madE = toon(op.roda || '#5a3a22'), ferro = toon('#2e2a2a');
  const g = new THREE.Group(), corpo = new THREE.Group(); corpo.scale.setScalar(s); g.add(corpo);
  // caixa
  corpo.add(rb(2.0, 0.08, 1.1, mad, 0.1, 0.92, 0, 0.02));
  corpo.add(rb(2.0, 0.42, 0.06, mad, 0.1, 1.17, 0.53, 0.015), rb(2.0, 0.42, 0.06, mad, 0.1, 1.17, -0.53, 0.015));
  corpo.add(rb(0.06, 0.42, 1.1, mad, 1.07, 1.17, 0, 0.015), rb(0.06, 0.32, 1.1, mad, -0.87, 1.12, 0, 0.015));
  corpo.add(rb(2.2, 0.1, 0.12, madE, 0.1, 0.8, 0.3, 0.01), rb(2.2, 0.1, 0.12, madE, 0.1, 0.8, -0.3, 0.01));
  // varais
  for (const z of [-0.35, 0.35]) { const v = cyl(0.03, 0.035, 1.5, madE, -1.5, 0.75, z, 8); v.rotation.z = Math.PI / 2 - 0.12; corpo.add(v); }
  // carga: sacos
  if (op.carga !== false) { const saco = toon('#cdb98a'); for (const [x, z, r] of [[0.5, 0.2, 0.26], [0.1, -0.2, 0.28], [-0.3, 0.18, 0.24], [0.7, -0.22, 0.22]]) { const sc = sph(r, saco, x, 1.05 + r * 0.6, z, 16); sc.scale.y = 0.7; corpo.add(sc); } }
  // rodas raiadas: aro de madeira extrudado (com veio), aro de ferro por fora, 12 raios afinando para fora e cubo com
  // tampa de ferro (rodada 2: o aro-toro fino e os raios-palito liam "toscos")
  const texRoda = canvasTex(256, 256, (g, w, h) => { g.fillStyle = op.roda || '#6a4428'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(30,14,6,.45)'; g.lineWidth = 3; for (let i = 0; i < 14; i++) lapis(g, 0, h * (i + 0.5) / 14, w, h * (i + 0.6) / 14, 3, i + 30); manchar(g, w, h, { n: 30, forca: 0.1, semente: 9, tam: 0.2, pinceladas: 30 }); });
  texRoda.repeat.set(3, 3);
  const madR = toon(0xffffff, { mapa: texRoda });
  const anel = (r0, r1, prof) => { const sh = new THREE.Shape(); sh.absarc(0, 0, r1, 0, Math.PI * 2, false); const fu = new THREE.Path(); fu.absarc(0, 0, r0, 0, Math.PI * 2, true); sh.holes.push(fu); const geo = new THREE.ExtrudeGeometry(sh, { depth: prof, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 1, curveSegments: 40 }); geo.translate(0, 0, -prof / 2); return geo; };
  const rodas = [];
  const roda = (r, x, z) => {
    const w = new THREE.Group();
    w.add(new THREE.Mesh(anel(r - 0.085, r, 0.09), madR));
    w.add(new THREE.Mesh(anel(r, r + 0.03, 0.1), ferro));
    const cubo = cyl(0.11, 0.12, 0.22, madE, 0, 0, 0, 18); cubo.rotation.x = Math.PI / 2; w.add(cubo);
    const tampa = cyl(0.06, 0.07, 0.05, ferro, 0, 0, 0.12, 14); tampa.rotation.x = Math.PI / 2; w.add(tampa);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, L = r - 0.18, rr = cyl(0.02, 0.03, L, madR, Math.cos(a) * (0.1 + L / 2), Math.sin(a) * (0.1 + L / 2), 0, 8); rr.rotation.z = a - Math.PI / 2; w.add(rr); }
    w.position.set(x, r + 0.03, z); corpo.add(w); rodas.push(w);
  };
  roda(0.55, 0.75, 0.62); roda(0.55, 0.75, -0.62); roda(0.42, -0.55, 0.62); roda(0.42, -0.55, -0.62);
  // os montes de lama em volta das rodas (ficam no chão, não descem com a carroça; crescem com atolar)
  const texLama = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#4a3020'; g.fillRect(0, 0, w, h); manchar(g, w, h, { n: 60, forca: 0.12, semente: 43, tam: 0.18, pinceladas: 60 }); g.fillStyle = 'rgba(200,170,130,.3)'; for (let i = 0; i < 16; i++) { g.beginPath(); g.ellipse((i * 0.37 % 1) * w, (i * 0.61 % 1) * h, 6 + (i % 4) * 4, 3, i, 0, 7); g.fill(); } });
  const ml = toon(0xffffff, { mapa: texLama });
  const lama = new THREE.Group(); g.add(lama);
  for (const [x, z, r] of [[0.75, 0.62, 0.55], [0.75, -0.62, 0.55], [-0.55, 0.62, 0.42], [-0.55, -0.62, 0.42]]) for (const dx of [-1, 1]) { const m = sph(r * 0.55, ml, x * s + dx * r * 0.55 * s, 0, z * s, 16); m.scale.set(1.1, 0.42, 0.75); lama.add(m); }
  function atolar(k) { corpo.position.y = -0.42 * k * s; corpo.rotation.z = -0.1 * k; corpo.rotation.x = 0.04 * k; lama.visible = k > 0.02; lama.scale.set(1, Math.max(0.01, Math.min(1, k)), 1); }
  return { g, rodas, atolar };
}
