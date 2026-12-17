// CENÁRIO DO ACERVO · porao — porão de prédio antigo, de chão de terra batida, BAIXO: o piso do prédio logo acima (vigas
// mestras grossas correndo para o fundo, vigotas atravessadas e o assoalho), e embaixo de cada viga uma fileira de MACACOS
// DE ROSCA sobre um calço baixo de dormentes, a barra na altura do peito de quem gira. Os corredores entre as vigas sumem
// na profundidade (centenas de macacos); lampiões pendurados nas vigotas; paredes de pedra de alicerce; uma estaca de
// nível com a faixa vermelha (a meta) encostada na primeira viga. Origem: hotel-chicago (500 homens, 5.000 macacos,
// "meia volta" a cada apito).
//
// Rodada 2b (hotel-chicago): refeito do zero. A versão antiga (macacos em torres mais altas que os homens, vista só em
// plongée com as vigas em "fantasma") lia como torres segurando o vazio e cobria rostos. Agora tudo é visto do nível dos
// olhos, ao longo dos corredores: as vigas ficam dos lados, nunca na frente de um rosto.
// Rodada 3: corte de maquete (p.corte('maquete', jCorte): esconde vigas, selas e lampiões das fileiras j < jCorte e
// apara os postes em CORTE_Y 2,4 — a vista do alto sem o piso, nunca zenital) e o anel (op.anel = { x, z, r }: dez
// macacos com calço e poste em roda, p.anelMacacos, p.ANEL; p.anel(true) esconde os da grade dentro de r + 2,6 e marca
// k.fora). Os oclusores ganharam fila/i, e os postes, poste: true.
// Rodada 5: vigas em tramos (um por apoio; no anel os tramos da clareira somem); o anel ganha a sua viga (decágono de meia viga, p.anelViga) e os pontaletes dele sobem até ela no corte
// meia; no corte meia os lampiões ficam (pendurados na meia viga). Rodada 4: corte(v, jCorte, meia) — meia = true deixa a metade de baixo das vigas (o piso apoiado nos postes); p.extras
// e p.densa(v): um apoio a mais no meio de cada vão da viga (grade duas vezes mais densa, para a vista geral).
//
// Contrato: export default function (K, op = {}) → { grupo, p, base }; grupo SEM traço.
// op: { colunas: 16, fileiras: 10, passoX: 3.0, passoZ: 3.6, estaca: true, lampioes: true }
// p: macacos ([{ m, x, z, i, j, ry0 }]: i = a coluna (x = (i − (colunas−1)/2)·passoX), j = a fileira (z = 0,6 − j·passoZ);
//      m.girar/subir/apontarBarra de cada um), piso (grupo: vigas + vigotas + assoalho + os calços de cima; sobe com
//      sobe(h); a tampa — vigotas + assoalho — some com corte(true), para a vista de cima em corte), estaca, faixa, lampioes ([grupo]), VIGA_Y (2,75: a face de baixo das vigas, 0,45 m acima da cabeça de
//      quem está de pé), BARRA_Y (1,31: a altura das barras com subir 0), PONTA (0,85: do centro do macaco à
//      ponta da barra), oclusores (as caixas que tapam a vista: [{ x0, x1, y0, y1, z }] por macaco), sobe(h), gira(graus).
// base(): tudo em 0, barras presas às cabeças.
// Onde os operários ficam: em pé ao lado do macaco, com a mão na ponta da barra (aponte a barra para a mão com
// m.apontarBarra). Como as fileiras tapam umas às outras, quem escolhe onde pôr cada operário é o historia (ele confere o
// rosto contra os oclusores na câmera do plano).
// Enquadramentos que funcionaram: geral de frente, câmera a 2,45 m (abaixo das vigas), el 5, dist 13, alvo [−0,5; 1,3; −6];
// diagonal az 30–40 na mesma altura; médio de um operário girando (az 50, el 6, dist 4).
// Luz: 'forno' (âmbar), névoa âmbar 9–26 m (o fundo some no escuro).
import { manchar, rnd, criarOficina } from '../../lib/oficina.js';
import macacoDeRosca from '../objetos/macaco-de-rosca.js';

export default function porao(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon, chao, painel, halo, PADRAO } = mundo;
  const { rb, canvasTex } = formas;
  const { semFundo } = criarOficina(K);
  const NC = op.colunas ?? 16, NF = op.fileiras ?? 10, PX = op.passoX ?? 3.0, PZ = op.passoZ ?? 3.6;
  const VIGA_Y = 2.75, VIGA_H = 0.5, ESC = 2.0, H0 = 0.1, CRIB = 0.3;
  const JTOP = CRIB + (0.36 + 0.22 + H0) * ESC;                       // topo do calço do macaco (≈ 1,81)
  const Z0 = 0.6, ZF = Z0 - NF * PZ - 1.0, LX = NC * PX / 2 + 1.0;
  const grupo = new THREE.Group(), p = { VIGA_Y, macacos: [], lampioes: [], oclusores: [] };

  grupo.add(semFundo(chao('#3a2618', 120, { rep: 25, desenhar: (g, w, h) => { PADRAO.terra('#4a3020', 'rgba(20,10,4,.5)')(g, w, h); manchar(g, w, h, { n: 80, forca: 0.1, semente: 17, tam: 0.2, pinceladas: 120 }); } }), -4));
  const pedra = (g, w, h) => { g.fillStyle = '#4a3a30'; g.fillRect(0, 0, w, h); for (let y = 0, r = 0; y < h; y += 46, r++) for (let x = -(r % 2) * 40; x < w; x += 80) { g.fillStyle = `hsl(25, 14%, ${22 + rnd(x * 0.1 + r * 7) * 12}%)`; g.beginPath(); g.roundRect(x + 3, y + 3, 74, 40, 10); g.fill(); }
    manchar(g, w, h, { n: 60, forca: 0.08, semente: 3, tam: 0.2 }); };
  { const f = painel(2 * LX, 3.6, pedra, { px: 2048 }); f.position.set(0, 1.8, ZF - 0.5); grupo.add(f); }
  for (const sx of [-1, 1]) { const pa = painel(-ZF + 6, 3.6, pedra, { px: 2048 }); pa.position.set(sx * LX, 1.8, (ZF + 5) / 2); pa.rotation.y = -sx * Math.PI / 2; grupo.add(pa); }

  // o piso do prédio: vigas mestras ao longo de x (uma por fileira), vigotas ao longo de z por cima e o assoalho
  const texViga = canvasTex(1024, 128, (g, w, h) => { g.fillStyle = '#6a4426'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(30,14,6,.5)'; g.lineWidth = 3; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, h * (i + 0.5) / 8); for (let x = 0; x <= w; x += 64) g.lineTo(x, h * (i + 0.5) / 8 + Math.sin(x * 0.01 + i) * 4); g.stroke(); } manchar(g, w, h, { n: 30, forca: 0.08, semente: 2, tam: 0.2 }); });
  texViga.repeat.set(7, 1);
  const texTabua = canvasTex(512, 512, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#4a2e1a' : '#56361e'; g.fillRect(0, i * h / 8, w, h / 8); g.fillStyle = 'rgba(15,8,3,.7)'; g.fillRect(0, i * h / 8, w, 4); } manchar(g, w, h, { n: 30, forca: 0.08, semente: 8, tam: 0.3 }); });
  texTabua.repeat.set(16, 24);
  const texCrib = canvasTex(256, 256, (g, w, h) => { for (let i = 0; i < 3; i++) { g.fillStyle = i % 2 ? '#7a5030' : '#5e3a20'; g.fillRect(0, i * h / 3, w, h / 3); g.fillStyle = 'rgba(20,10,4,.6)'; g.fillRect(0, i * h / 3, w, 6); } manchar(g, w, h, { n: 20, forca: 0.08, semente: 5, tam: 0.3 }); });
  const matViga = toon(0xffffff, { mapa: texViga }), matCrib = toon(0xffffff, { mapa: texCrib });
  p.piso = new THREE.Group(); grupo.add(p.piso);
  // rodada 5: cada viga mestra é feita de TRAMOS, um por apoio (o apoio no meio do tramo): no anel, os tramos dos apoios
  // tirados da clareira somem junto (nenhuma viga solta sobre a clareira); os apoios da borda continuam sob o seu tramo
  p.vigas = []; for (let j = 0; j < NF; j++) for (let i = 0; i < NC; i++) {
    const xc = (i - (NC - 1) / 2) * PX, x0 = i === 0 ? -LX : xc - PX / 2, x1 = i === NC - 1 ? LX : xc + PX / 2;
    const vg = rb(x1 - x0 + 0.01, VIGA_H, 0.55, matViga, (x0 + x1) / 2, VIGA_Y + VIGA_H / 2, Z0 - j * PZ, 0.02); vg.userData = { j, i }; p.piso.add(vg); p.vigas.push(vg); }
  p.tampa = new THREE.Group(); p.piso.add(p.tampa);          // vigotas + assoalho: some no corte (vista de cima)
  for (let x = -LX + 0.5; x < LX; x += 1.0) p.tampa.add(rb(0.2, 0.24, Z0 + 1.5 - ZF, matViga, x, VIGA_Y + VIGA_H + 0.12, (Z0 + 1.5 + ZF) / 2, 0.015));
  { const ass = new THREE.Mesh(new THREE.BoxGeometry(2 * LX, 0.08, Z0 + 1.5 - ZF), toon(0xffffff, { mapa: texTabua })); ass.position.set(0, VIGA_Y + VIGA_H + 0.28, (Z0 + 1.5 + ZF) / 2); ass.userData.semTraco = true; p.tampa.add(ass); }
  for (let j = 0; j < NF; j++) for (let x = -LX; x < LX; x += 0.5) p.oclusores.push({ x0: x, x1: x + 0.5, y0: VIGA_Y, y1: VIGA_Y + VIGA_H, z: Z0 - j * PZ + 0.28, z2: Z0 - j * PZ - 0.28, viga: true, fila: j });

  // cada apoio: calço baixo de dormentes, o macaco (escala 2, barra de 0,85 m) e, do topo do macaco à viga, um pontalete
  // fino com a sela; o macaco fica na altura da cintura/peito de quem gira
  for (let j = 0; j < NF; j++) for (let i = 0; i < NC; i++) {
    const x = (i - (NC - 1) / 2) * PX, z = Z0 - j * PZ, longe = j > 3;
    const crib = rb(0.56, CRIB, 0.56, matCrib, x, CRIB / 2, z, 0.015); grupo.add(crib);
    const m = macacoDeRosca(K, { ferro: '#3d4048', escala: ESC, barraL: 0.525, simples: longe });
    const ry0 = rnd(i * 31 + j * 7) * Math.PI * 2; m.g.position.set(x, CRIB, z); m.g.rotation.y = ry0; grupo.add(m.g);
    // do topo do macaco à viga: um pontalete fino de madeira e a sela (o taco largo) encostada na viga
    const poste = rb(0.11, VIGA_Y - 0.12 - JTOP, 0.11, matCrib, x, (JTOP + VIGA_Y - 0.12) / 2, z, 0.01), sela = rb(0.5, 0.12, 0.3, matCrib, x, VIGA_Y - 0.06, z, 0.01);
    p.piso.add(poste, sela);
    p.macacos.push({ m, x, z, i, j, ry0, crib, poste, sela });
    p.oclusores.push({ x0: x - 0.43, x1: x + 0.43, y0: 0, y1: JTOP + 0.04, z: z + 0.43, z2: z - 0.43, fila: j, i },   // o taco do topo gira (ry0): a diagonal chega a 0,43 m
      { x0: x - 0.065, x1: x + 0.065, y0: JTOP, y1: VIGA_Y, z: z + 0.06, fila: j, i, poste: true });
  }
  // rodada 4: os apoios EXTRA (p.extras), no meio do vão entre dois apoios da mesma viga (x + passoX/2): dobram a
  // densidade da grade para a vista geral ("dez macacos para cada homem"); escondidos até p.densa(true)
  p.extras = []; p.extrasGrupo = new THREE.Group(); p.extrasGrupo.visible = false; grupo.add(p.extrasGrupo);
  if (op.extras !== false) for (let j = 0; j < NF; j++) for (let i = 0; i < NC - 1; i++) {
    const x = (i + 0.5 - (NC - 1) / 2) * PX, z = Z0 - j * PZ;
    const crib = rb(0.56, CRIB, 0.56, matCrib, x, CRIB / 2, z, 0.015);
    const m = macacoDeRosca(K, { ferro: '#3d4048', escala: ESC, barraL: 0.525, simples: true });
    const ry0 = rnd(i * 17 + j * 29 + 5) * Math.PI * 2; m.g.position.set(x, CRIB, z); m.g.rotation.y = ry0;
    const poste = rb(0.11, VIGA_Y - 0.12 - JTOP, 0.11, matCrib, x, (JTOP + VIGA_Y - 0.12) / 2, z, 0.01), sela = rb(0.5, 0.12, 0.3, matCrib, x, VIGA_Y - 0.06, z, 0.01);
    p.extrasGrupo.add(crib, m.g, poste, sela); p.extras.push({ m, x, z, i: i + 0.5, j, ry0, crib, poste, sela });
  }
  p.densa = v => { p.extrasGrupo.visible = !!v; for (const k of p.extras) { const dentro = !!(p.ANEL && p.anelGrupo.visible && Math.hypot(k.x - p.ANEL.x, k.z - p.ANEL.z) < p.ANEL.r + 2.6); k.m.g.visible = k.crib.visible = k.poste.visible = k.sela.visible = !dentro; } };
  p.BARRA_Y = CRIB + (0.36 + 0.045 + H0) * ESC; p.PONTA = (0.525 - 0.1) * ESC;
  p.CORTE_Y = 2.4;                                   // a altura do corte de maquete (vista do alto): os pontaletes param aqui

  // o anel de 10 macacos ("dez para cada um"): op.anel = { x, z, r }. Fica escondido; anel(true) o mostra e tira da grade
  // os apoios que caem dentro dele. Cada macaco do anel tem calço e pontalete até o corte (o anel só aparece no corte).
  p.anelMacacos = []; p.anelGrupo = new THREE.Group(); p.anelGrupo.visible = false; grupo.add(p.anelGrupo);
  if (op.anel) {
    const { x: ax, z: az, r: ar = 1.75 } = op.anel; p.ANEL = { x: ax, z: az, r: ar };
    for (let n = 0; n < 10; n++) {
      const a = n / 10 * Math.PI * 2 + Math.PI / 2, x = ax + Math.cos(a) * ar, z = az + Math.sin(a) * ar;
      p.anelGrupo.add(rb(0.56, CRIB, 0.56, matCrib, x, CRIB / 2, z, 0.015));
      const m = macacoDeRosca(K, { ferro: '#3d4048', escala: ESC, barraL: 0.525 });
      const ry0 = rnd(n * 13 + 5) * Math.PI * 2; m.g.position.set(x, CRIB, z); m.g.rotation.y = ry0; p.anelGrupo.add(m.g);
      { const ps = rb(0.11, p.CORTE_Y - JTOP, 0.11, matCrib, x, (JTOP + p.CORTE_Y) / 2, z, 0.01); p.anelGrupo.add(ps); (p.anelPostes = p.anelPostes || []).push(ps); }
      p.anelMacacos.push({ m, x, z, i: 100 + n, j: 0, ry0, ang: a });
    }
    // rodada 5: a viga do anel (meia viga, como as da grade no corte): um decágono de vigas apoiado nos 10 pontaletes,
    // cada um com a sua sela; o poste do anel nunca termina em toco
    p.anelViga = new THREE.Group(); p.anelGrupo.add(p.anelViga);
    for (let n = 0; n < 10; n++) {
      const a0 = n / 10 * Math.PI * 2 + Math.PI / 2, a1 = (n + 1) / 10 * Math.PI * 2 + Math.PI / 2;
      const x0 = ax + Math.cos(a0) * ar, z0 = az + Math.sin(a0) * ar, x1 = ax + Math.cos(a1) * ar, z1 = az + Math.sin(a1) * ar, L = Math.hypot(x1 - x0, z1 - z0);
      const vg = rb(L + 0.3, VIGA_H * 0.3, 0.3, matViga, (x0 + x1) / 2, VIGA_Y + VIGA_H * 0.15, (z0 + z1) / 2, 0.015); vg.rotation.y = -Math.atan2(z1 - z0, x1 - x0); p.anelViga.add(vg);
      p.anelViga.add(rb(0.5, 0.12, 0.3, matCrib, x0, VIGA_Y - 0.06, z0, 0.01));
    }
  }

  // a multidão do fundo: fileiras pintadas (macaco, pontalete e um homem de mão na barra em cada apoio), em escala de
  // mundo, entre as fileiras 3/4 e 5/6; a névoa apaga. São silhuetas sem rosto (nenhum rosto pode ficar tapado).
  const multidao = (sem, dx) => (g, w, h) => {
    g.clearRect(0, 0, w, h); const u = x => (x + LX) / (2 * LX) * w, v = y => h - y / 2.8 * h, M = w / (2 * LX);
    for (let i = 0; i < NC; i++) {
      const x = (i - (NC - 1) / 2) * PX + dx, ld = rnd(i * 13 + sem) > 0.5 ? 1 : -1;
      g.fillStyle = 'rgba(28,16,9,.95)';
      g.fillRect(u(x - 0.28), v(CRIB), 0.56 * M, CRIB / 2.8 * h);                                   // calço
      g.beginPath(); g.moveTo(u(x - 0.3), v(CRIB)); g.lineTo(u(x + 0.3), v(CRIB)); g.lineTo(u(x + 0.12), v(JTOP)); g.lineTo(u(x - 0.12), v(JTOP)); g.closePath(); g.fill();
      g.fillRect(u(x - 0.055), v(2.8), 0.11 * M, (2.8 - JTOP) / 2.8 * h);                            // pontalete
      const hx = x + ld * 1.15, by = CRIB + 0.505 * ESC;
      g.strokeStyle = 'rgba(28,16,9,.95)'; g.lineWidth = 0.035 * M; g.lineCap = 'round';
      g.beginPath(); g.moveTo(u(x), v(by)); g.lineTo(u(hx - ld * 0.3), v(by)); g.lineTo(u(hx - ld * 0.05), v(1.45)); g.stroke();   // barra + braço
      g.beginPath(); g.moveTo(u(hx - 0.08), v(0)); g.lineTo(u(hx - 0.06), v(0.6)); g.moveTo(u(hx + 0.08), v(0)); g.lineTo(u(hx + 0.06), v(0.6)); g.stroke();
      g.beginPath(); g.ellipse(u(hx), v(1.06), 0.27 * M, 0.5 / 2.8 * h, 0, 0, 7); g.fill();          // corpo
      g.fillStyle = '#c98a4e'; g.beginPath(); g.arc(u(hx), v(1.955), 0.34 * M, 0, 7); g.fill();     // cabeça (lida de longe, sem traço de rosto)
      g.fillStyle = ['#5a3418', '#2a1a10', '#8a5a20', '#3a2010'][(i + sem) % 4]; g.beginPath(); g.arc(u(hx), v(1.955), 0.345 * M, Math.PI * 1.05, Math.PI * 1.95); g.fill();
      g.strokeStyle = 'rgba(28,16,9,.95)'; g.lineWidth = 0.03 * M; g.beginPath(); g.arc(u(hx), v(1.955), 0.34 * M, 0, 7); g.stroke();
    }
  };
  for (const [jj, sem, dx] of (op.multidao ? [[3.5, 3, 0], [5.5, 11, 0]] : [])) { const f = painel(2 * LX, 2.8, multidao(sem, dx), { px: 6144 }); f.position.set(0, 1.4, Z0 - jj * PZ); grupo.add(f); }
  p.ZPINTADA = op.multidao ? Z0 - 3.5 * PZ : -99;

  // estaca de nível com a faixa vermelha a 1,8 m (a meta), na frente da primeira fileira
  if (op.estaca !== false) {
    p.estaca = new THREE.Group(); grupo.add(p.estaca);
    const texE = canvasTex(64, 512, (g, w, h) => { g.fillStyle = '#c9a874'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1a10'; for (let i = 1; i < 12; i++) g.fillRect(0, h - i * h / 12, w * (i % 2 ? 0.4 : 0.8), 4); manchar(g, w, h, { n: 10, forca: 0.08, semente: 2, tam: 0.4 }); }, { repetir: false });
    p.estaca.add(rb(0.13, 2.6, 0.13, toon(0xffffff, { mapa: texE }), 0, 1.3, 0, 0.01));
    p.faixa = rb(0.19, 0.16, 0.19, toon('#d8362a', { emissivo: '#3a0804' }), 0, 1.8, 0, 0.01); p.estaca.add(p.faixa);
    p.estaca.add(rb(0.55, 0.06, 0.06, toon('#d8362a', { emissivo: '#3a0804' }), 0.26, 1.8, 0, 0.01));
    p.estaca.position.set(op.estacaX ?? -2.6, 0, op.estacaZ ?? Z0 + 1.6);
    { const ex = op.estacaX ?? -2.6, ez = op.estacaZ ?? Z0 + 1.6; p.oclusores.push({ x0: ex - 0.12, x1: ex + 0.6, y0: 1.62, y1: 2.0, z: ez + 0.1, tipo: 'faixa' }, { x0: ex - 0.07, x1: ex + 0.07, y0: 0, y1: 2.6, z: ez + 0.07, tipo: 'estaca' }); }
  }

  // lampiões pendurados nas vigas, entre os apoios
  if (op.lampioes !== false) {
    const desenho = painel(0.3, 0.5, (c, w, h) => { c.clearRect(0, 0, w, h); c.lineCap = 'round'; const cx = w / 2;
      c.strokeStyle = '#1a1210'; c.lineWidth = w * 0.04; c.beginPath(); c.arc(cx, h * 0.12, w * 0.12, Math.PI, 0); c.stroke();
      c.fillStyle = '#3a2a20'; c.beginPath(); c.moveTo(cx - w * 0.3, h * 0.3); c.lineTo(cx + w * 0.3, h * 0.3); c.lineTo(cx + w * 0.16, h * 0.18); c.lineTo(cx - w * 0.16, h * 0.18); c.closePath(); c.fill();
      const v = c.createRadialGradient(cx, h * 0.55, 0, cx, h * 0.55, w * 0.3); v.addColorStop(0, '#ffffff'); v.addColorStop(0.4, '#fff1b8'); v.addColorStop(1, '#f0a040'); c.fillStyle = v; c.beginPath(); c.roundRect(cx - w * 0.24, h * 0.3, w * 0.48, h * 0.48, w * 0.08); c.fill();
      c.strokeStyle = '#3a2a20'; c.lineWidth = w * 0.035; c.strokeRect(cx - w * 0.24, h * 0.3, w * 0.48, h * 0.48); c.beginPath(); c.moveTo(cx, h * 0.3); c.lineTo(cx, h * 0.78); c.stroke();
      c.fillStyle = '#3a2a20'; c.fillRect(cx - w * 0.3, h * 0.78, w * 0.6, h * 0.08); }, { px: 256 });
    const lamp = (x, z) => { const g = new THREE.Group(); const d = desenho.clone(); d.renderOrder = 7; g.add(d);
      for (const [tam, o, dz] of [[0.7, 0.5, -0.02], [1.8, 0.12, -0.03], [0.3, 0.55, 0.02]]) { const h = halo(0xffc070, tam); h.material = h.material.clone(); h.material.opacity = o; h.position.set(0, 0.28, dz); h.renderOrder = dz > 0 ? 8 : 6; g.add(h); }
      g.position.set(x, VIGA_Y - 0.27, z); p.piso.add(g); p.lampioes.push(g); return g; };
    for (let j = 1; j < NF; j += 2) for (let i = -2; i <= 1; i++) lamp(PX / 2 + i * PX * 2 + (j % 4 === 1 ? PX : 0), Z0 - j * PZ + 0.32);   // sempre na linha dos apoios, nunca sobre os corredores
  }

  p.sobe = h => { p.piso.position.y = h; for (const { m } of [...p.macacos, ...p.anelMacacos]) m.subir(H0 + h / ESC); };
  p.gira = graus => { for (const { m } of [...p.macacos, ...p.anelMacacos]) m.girar(graus); };
  p.fantasma = () => {};
  // corte(v): v = true tira só a tampa; v = 'maquete' (vista do alto) tira também as vigas, as selas e os lampiões das
  // fileiras j < jCorte e corta os pontaletes delas na altura CORTE_Y: só as vigas do fundo ficam, no topo do quadro.
  const H_POSTE = VIGA_Y - 0.12 - JTOP, H_CORTE = p.CORTE_Y - JTOP;
  p.corteAtual = { modo: false, jCorte: 0 };
  // corte(v, jCorte, meia): 'maquete' com meia = true (rodada 4) NÃO tira as vigas das fileiras cortadas: corta só a metade
  // de cima delas (a viga fica como uma linha baixa) e os pontaletes chegam inteiros na sela — o piso apoiado nos postes lê
  p.corte = (v, jCorte = NF, meia = false) => {
    const mq = v === 'maquete'; p.tampa.visible = !v; p.corteAtual = { modo: v, jCorte: mq ? jCorte : 0, meia: mq && meia };
    p.vigas.forEach(vg => { const j = vg.userData.j, c = mq && j < jCorte; vg.visible = (!c || meia) && !vg.userData.oculta; vg.scale.y = c && meia ? 0.3 : 1; vg.scale.z = c && meia ? 0.55 : 1; vg.position.y = c && meia ? VIGA_Y + VIGA_H * 0.15 : VIGA_Y + VIGA_H / 2; });
    for (const k of p.macacos) { const c = mq && k.j < jCorte && !meia; k.sela.visible = !c && !k.fora; const h = c ? H_CORTE : H_POSTE; k.poste.scale.y = h / H_POSTE; k.poste.position.y = JTOP + h / 2; }
    for (const l of p.lampioes) { const jl = Math.round((Z0 + 0.32 - l.position.z) / PZ); l.visible = !(mq && jl < jCorte && !meia); }      // rodada 5: na meia viga o lampião continua pendurado nela
    if (p.anelViga) { p.anelViga.visible = mq && meia; for (const ps of p.anelPostes) { const h = mq && meia ? H_POSTE : H_CORTE; ps.scale.y = h / H_CORTE; ps.position.y = JTOP + h / 2; } }
  };
  // o anel: mostra os 10 macacos dele e esconde os apoios da grade que caem dentro
  p.anel = v => { p.anelGrupo.visible = !!v; for (const k of p.macacos) { const dentro = !!(v && p.ANEL && Math.hypot(k.x - p.ANEL.x, k.z - p.ANEL.z) < p.ANEL.r + 2.6);   /* uma clareira em volta: o anel lê sozinho */ k.fora = dentro; k.m.g.visible = k.crib.visible = k.poste.visible = !dentro; if (dentro) k.sela.visible = false; }
    for (const vg of p.vigas) { const k = p.macacos.find(q => q.i === vg.userData.i && q.j === vg.userData.j); vg.userData.oculta = !!(k && k.fora); if (vg.userData.oculta) vg.visible = false; } };
  function base() { p.anel(false); if (p.densa) p.densa(false); for (const k of p.anelMacacos) if (k.m.barra) k.m.barra.parent.scale.x = 1; p.sobe(0); for (const k of [...p.macacos, ...p.anelMacacos]) { k.m.g.rotation.y = k.ry0; k.m.girar(0); k.m.apontarBarra(null); } if (p.estaca) p.estaca.visible = true; p.corte(false); }
  base();
  return { grupo, p, base };
}
