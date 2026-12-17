// OBJETO DO ACERVO · macaco-de-rosca — macaco de rosca de ferro fundido (de levantar prédio, de obra do século XIX):
// base em sino com nervuras, fuso de rosca pintada, cabeça com furos e uma barra de alavanca atravessada, e um calço de
// madeira em cima (onde a viga apoia). Origem: hotel-chicago (os 5.000 macacos do porão, "meia volta" a cada apito).
//
// Contrato: export default function (K, op = {}) → { g, subir(h), girar(graus), topo() }; g com a base em y 0, SEM traço.
// op: { ferro: '#3d4048', aco: '#8a8c90', marca: '#e8d8a8', barra: true, barraL: 0.8, calco: true, escala: 1, simples: false }
//   simples: sem as nervuras da base (para as fileiras do fundo, que são centenas)
//   aco = a cor do fuso (o filete em espiral é geometria de verdade: um filete em V em hélice, passo 0,06 m, que gira junto);
//   ferrugem: false tira as manchas de ferrugem (versão de diagrama). marca = o risco pintado no topo da cabeça (mostra quanto ela girou). Versão de diagrama: ferro '#9fb2e6', aco '#e8eeff'.
// Rodada 2 (hotel-chicago): o filete passou de textura listrada para hélice em 3D e ganhou o risco de marca na cabeça,
// porque a "meia volta" não lia no close. Rodada 2b: o filete é UM filete em V contínuo (rampa helicoidal, passo 0,06),
// a cabeça é uma porca sextavada sem furos (os furos liam como olhos), a barra tem pivô próprio (apontarBarra) e
// comprimento op.barraL; meia volta = 0,04 m (× escala; passo 0,08: a rampa do filete lê inclinada, não anéis). Devolve também BARRA_Y (altura da barra com subir 0) e PONTA
// (distância do centro à ponta da barra), já na escala.
// Peças: subir(h) põe a rosca h metros para fora (0 a 0,4; função pura, chame a cada quadro); girar(graus) gira cabeça,
// barra e rosca (a rosca pintada "anda" com o giro); topo() = altura do topo do calço com a extensão atual.
// Medidas (escala 1): base 0,36 m de diâmetro × 0,34 m; com subir(0) o topo do calço fica a 0,58 m; barra de 0,8 m.
// Enquadramentos que funcionaram: detalhe da cabeça girando az 20, el 18, dist 1,3, alvo [0; 0,5; 0]; fileiras em
// plongée el 30–40 com o lampião no meio.
// Rodada 3: o risco de marca encurtou (0,11) e fica dentro da cabeça, sem passar da borda.
import { manchar, rnd } from '../../lib/oficina.js';

const _cache = {};
export default function macacoDeRosca(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon } = mundo;
  const { cyl, rb, torno, canvasTex } = formas;
  const ferro = op.ferro || '#3d4048', aco = op.aco || '#8a8c90', s = op.escala ?? 1;
  const k = ferro + aco + (op.ferrugem === false ? 'x' : '');
  if (!_cache[k]) {
    const texRosca = canvasTex(256, 256, (g, w, h) => {
      const d = g.createLinearGradient(0, 0, w, 0); d.addColorStop(0, aco); d.addColorStop(0.45, '#ffffff'); d.addColorStop(0.55, aco); d.addColorStop(1, aco); g.fillStyle = d; g.fillRect(0, 0, w, h);
      g.globalAlpha = 0.55; g.fillStyle = aco; g.fillRect(0, 0, w, h); g.globalAlpha = 1; g.fillStyle = 'rgba(10,14,30,.62)'; g.fillRect(0, 0, w, h);
      manchar(g, w, h, { n: 20, forca: 0.06, semente: 9, tam: 0.3 });
    });
    texRosca.repeat.set(1, 1.3);
    const texBase = canvasTex(256, 256, (g, w, h) => { g.fillStyle = ferro; g.fillRect(0, 0, w, h); manchar(g, w, h, { n: 40, forca: 0.08, semente: 3, tam: 0.2, pinceladas: 30 }); g.fillStyle = op.ferrugem === false ? 'rgba(255,255,255,0)' : 'rgba(150,70,30,.25)'; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(rnd(i) * w, rnd(i + 4) * h, 6 + rnd(i + 9) * 14, 0, 7); g.fill(); } });
    const texMad = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#9a6a3a'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(70,40,15,.45)'; g.lineWidth = 3; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, h * (i + 0.5) / 8); g.bezierCurveTo(w * 0.3, h * (i + 0.2) / 8, w * 0.6, h * (i + 0.9) / 8, w, h * (i + 0.5) / 8); g.stroke(); } manchar(g, w, h, { n: 20, forca: 0.06, semente: 5, tam: 0.3 }); });
    // o filete (rodada 2b): UM filete em V contínuo, uma rampa helicoidal de verdade (flanco de cima e de baixo), passo
    // 0,06 m (6,5 voltas), raiz no fuso (r 0,046, escuro: o vão lê como sulco) e crista em r 0,068 — lê como parafuso, não como mola de discos
    const PASSO = 0.08, NV = 4.75, SEG = Math.round(NV * 48), R0 = 0.046, R1 = 0.07, HF = 0.022, pos = [], idx = [];
    for (let i = 0; i <= SEG; i++) { const a = i / SEG * NV * Math.PI * 2, yc = 0.03 + PASSO * a / (Math.PI * 2), c = Math.cos(a), sn = Math.sin(a);
      for (const [r, dy] of [[R0, HF], [R1, 0.004], [R1, -0.004], [R0, -HF]]) pos.push(c * r, yc + dy, -sn * r); }
    for (let i = 0; i < SEG; i++) for (let j = 0; j < 3; j++) { const a0 = i * 4 + j, b0 = (i + 1) * 4 + j; idx.push(a0, b0, a0 + 1, b0, b0 + 1, a0 + 1); }
    const geoFilete = new THREE.BufferGeometry(); geoFilete.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geoFilete.setIndex(idx); geoFilete.computeVertexNormals();
    _cache[k] = { rosca: toon(0xffffff, { mapa: texRosca }), filete: toon(aco, { lados: true }), base: toon(0xffffff, { mapa: texBase }), cab: toon(ferro), mad: toon(0xffffff, { mapa: texMad }), barra: toon('#5b5e66'), marca: toon(op.marca || '#e8d8a8', { emissivo: '#2a2410' }), texRosca, geoFilete };
  }
  const M = _cache[k];
  const g = new THREE.Group(), interno = new THREE.Group(); interno.scale.setScalar(s); g.add(interno);
  // base em sino com aba no pé e 4 nervuras
  interno.add(torno([[0.001, 0], [0.18, 0], [0.18, 0.03], [0.15, 0.05], [0.1, 0.22], [0.08, 0.32], [0.085, 0.34], [0.001, 0.34]], M.base, 32));
  if (!op.simples) for (let i = 0; i < 4; i++) { const n = rb(0.025, 0.2, 0.07, M.base, 0, 0.14, 0, 0.008); const piv = new THREE.Group(); piv.rotation.y = i * Math.PI / 2 + 0.4; n.position.z = 0.115; n.rotation.x = -0.32; piv.add(n); interno.add(piv); }
  // o que gira e sobe: rosca + cabeça + barra + calço
  const sobe = new THREE.Group(); interno.add(sobe);
  const rosca = cyl(0.047, 0.047, 0.42, M.rosca, 0, 0.21, 0, 24); rosca.material = M.rosca.clone(); rosca.material.map = M.texRosca.clone(); rosca.material.map.needsUpdate = true;
  const filete = new THREE.Mesh(M.geoFilete, M.filete); filete.castShadow = true; rosca.add(filete); filete.position.y = -0.21;
  const fusoG = new THREE.Group(); fusoG.add(rosca); fusoG.position.y = 0.0; sobe.add(fusoG);
  const cab = new THREE.Group(); cab.position.y = 0.36; sobe.add(cab);
  // a cabeça: porca sextavada com chanfro (rodada 2b: a cabeça redonda com quatro furos lia como rosto de robô)
  cab.add(cyl(0.1, 0.1, 0.075, M.cab, 0, 0.045, 0, 6), cyl(0.085, 0.1, 0.012, M.cab, 0, 0.0885, 0, 6), cyl(0.1, 0.085, 0.012, M.cab, 0, 0.0015, 0, 6));
  cab.add(rb(0.11, 0.006, 0.03, M.marca, 0.025, 0.0975, 0, 0.002));         // o risco de marca no topo da cabeça (dentro da cabeça: não passa da borda)
  // a barra atravessa a porca num pivô próprio: apontarBarra(rad) aponta a barra sem depender do giro da cabeça
  const barraPiv = new THREE.Group(); barraPiv.position.y = 0.045; cab.add(barraPiv);
  let barra = null; const BL = op.barraL ?? 0.8;
  if (op.barra !== false) { barra = cyl(0.016, 0.016, BL, M.barra, 0, 0, 0, 10); barra.rotation.z = Math.PI / 2; barra.position.x = BL / 2 - 0.1; barraPiv.add(barra); }
  let calco = null;
  if (op.calco !== false) { calco = rb(0.3, 0.13, 0.22, M.mad, 0, 0.09 + 0.065, 0, 0.01); cab.add(calco); }
  const BASE_Y = 0.0;
  function subir(h) { sobe.position.y = BASE_Y + h; }
  let barraAlvo = null;
  function girar(graus) { const a = graus * Math.PI / 180; cab.rotation.y = a; if (calco) calco.rotation.y = -a; rosca.rotation.y = a; barraPiv.rotation.y = barraAlvo == null ? 0 : barraAlvo - a; }
  // aponta a barra (ângulo no referencial do macaco, 0 = +x; null = presa à cabeça); chame depois de girar()
  function apontarBarra(rad) { barraAlvo = rad; barraPiv.rotation.y = rad == null ? 0 : rad - cab.rotation.y; }
  function topo() { return (0.36 + 0.22 + sobe.position.y) * s; }
  subir(0); girar(0);
  return { g, subir, girar, topo, cab, barra, calco, apontarBarra, BARRA_Y: (0.36 + 0.045) * s, PONTA: (BL - 0.1) * s };
}
