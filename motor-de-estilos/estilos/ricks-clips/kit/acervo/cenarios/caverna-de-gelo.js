// CENÁRIO DO ACERVO · caverna-de-gelo — a caverna como palco escuro com UMA lâmpada desenhada: chão de gelo e rocha com
// rachaduras, três paredes de gelo pintadas à mão (blocos, estrias, pingentes no alto, a luz da lâmpada pintada no meio),
// pedras de gelo e estalagmites 3D na base das paredes, barraca de lona laranja, mesinha dobrável, catre com saco de
// dormir, escada de corda subindo pela parede do fundo até sumir no escuro, e a "parede dos tracinhos" (uma laje com até
// 40 riscos de contagem, de 5 em 5). Origem: caverna ("Dois meses numa caverna sem relógio").
//
// Contrato: export default function (K, op = {}) → { grupo, p, base }; grupo SEM traço (acrescente e depois contornar).
// op: {
//   material: 'gelo' | 'rocha',   // gelo azul (padrão) × gruta de rocha marrom (mina, toca, porão de pedra)
//   barraca: true, mesa: true, catre: true, escada: true,   // false tira a peça
//   tracos: 40,                   // quantos riscos a laje comporta (0 = sem laje)
//   risco: '#eef6ff',             // cor do risco (gelo: branco riscado; rocha: carvão '#1a1410')
// }
// p: lamp, pen, barraca, mesa (a mesinha; o que fica EM CIMA é filho: p.mesa.add(obj) com y = MESA_Y), MESA_Y (0,72),
//    catre (assento a CATRE_Y 0,42; o herói senta na metade direita, em x −0,85, z −0,52), laje, escada, marcar(n, k) — mostra os n
//    primeiros riscos; k (0..1) desenha o último pela metade (o risco sendo feito); RISCO(i) → [x, y, z] de mundo do risco i.
// base(): tudo visível, nenhum risco à mostra.
// Medidas: palco ±4,6 m em x, fundo em z −2,9; lâmpada pendurada em (0; 2,54; −0,5); mesinha 0,8 × 0,5 m em
// (1,05; −0,2), tampo a 0,72; catre 1,8 × 0,7 m em (−1,3; −0,6); laje dos tracinhos 1,9 × 2,4 m atrás do catre (z −1,2),
// os riscos à esquerda dele (o 1º grupo em x −1,34, os seguintes até −1,94; linhas em y 1,90 e 1,65); barraca em (2,25; −1,75); escada em x −0,55 no fundo.
// Enquadramentos que funcionaram: geral az 0, el 18, dist 8, alvo [0; 1,2; −0,4] · do alto (lá embaixo) az 5, el 55,
// dist 11 · médio no catre az −12, el 6, dist 4,2, alvo [−1,2; 1,4; −0,6] · detalhe da mesinha az 8, el 12, dist 1,1.
import { manchar, lapis, criarOficina, rnd } from '../../lib/oficina.js';

const PALETA = {
  gelo:  { topo: '#060b14', meio: '#16283c', baixo: '#2a4560', bloco: 'rgba(140,190,230,.16)', linha: 'rgba(8,16,30,.55)', estria: 'rgba(200,230,255,.10)', pingente: ['#9cc7ea', '#5f8fbd'], luz: 'rgba(255,214,160,', piso: ['#26384b', '#334c63'], racha: 'rgba(8,14,24,.6)', placa: 'rgba(170,210,240,.18)', pedra: '#7fa8c9', pedra2: '#5d86aa', laje: ['#3a5a78', '#24384e'] },
  rocha: { topo: '#0a0705', meio: '#2a1d14', baixo: '#46321f', bloco: 'rgba(200,160,110,.12)', linha: 'rgba(14,8,4,.6)', estria: 'rgba(230,200,160,.07)', pingente: ['#8a6a4a', '#5e4430'], luz: 'rgba(255,200,140,', piso: ['#3a2a1c', '#4a3624'], racha: 'rgba(16,8,4,.6)', placa: 'rgba(210,170,120,.12)', pedra: '#7a5d42', pedra2: '#5a4230', laje: ['#5a4330', '#3a2a1c'] },
};

export default function cavernaDeGelo(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon, chao, painel } = mundo;
  const { rb, cyl, sph, extrusao, tubo, caixaMacia, canvasTex } = formas;
  const { semFundo, lampada, penumbra } = criarOficina(K);
  const P = PALETA[op.material] || PALETA.gelo, gelo = op.material !== 'rocha';
  const MESA_Y = 0.72, CATRE_Y = 0.42;
  const p = { MESA_Y, CATRE_Y };
  const grupo = new THREE.Group();

  // ---- o chão: gelo e rocha, placas mais claras, rachaduras a lápis
  grupo.add(semFundo(chao(P.piso[0], 44, { desenhar: (g, w, h) => {
    g.fillStyle = P.piso[0]; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? P.placa : 'rgba(0,0,0,.12)'; g.beginPath(); const cx = rnd(i) * w, cy = rnd(i + 9) * h, r = 30 + rnd(i + 4) * 70; for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283, rr = r * (0.7 + rnd(i * 7 + k) * 0.5); k ? g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : g.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.fill(); }
    g.strokeStyle = P.racha; g.lineWidth = 3; for (let i = 0; i < 10; i++) { let x = rnd(i + 30) * w, y = rnd(i + 40) * h; for (let k = 0; k < 4; k++) { const nx = x + (rnd(i * 5 + k) - 0.5) * 120, ny = y + (rnd(i * 5 + k + 2) - 0.5) * 120; lapis(g, x, y, nx, ny, 2, i * 9 + k); x = nx; y = ny; } }
    manchar(g, w, h, { n: 60, forca: 0.07, semente: 13, tam: 0.2, pinceladas: 160 });
  }, rep: 16 }), -4));

  // ---- as paredes pintadas: degradê, blocos, estrias, pingentes no alto e a luz da lâmpada pintada no meio
  const parede = (semente, luzX, luzForca) => (g, w, h) => {
    const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, P.topo); d.addColorStop(0.45, P.meio); d.addColorStop(1, P.baixo); g.fillStyle = d; g.fillRect(0, 0, w, h);
    if (luzForca) { const r = g.createRadialGradient(w * luzX, h * 0.68, 0, w * luzX, h * 0.68, w * 0.32); r.addColorStop(0, P.luz + (0.22 * luzForca) + ')'); r.addColorStop(1, P.luz + '0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); }
    for (let i = 0; i < 46; i++) {            // blocos de gelo/rocha
      const cx = rnd(i + semente) * w, cy = h * (0.3 + rnd(i * 3 + semente) * 0.68), r = w * (0.02 + rnd(i + 7 + semente) * 0.035);
      g.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283 + rnd(i) * 0.5, rr = r * (0.7 + rnd(i * 6 + k + semente) * 0.5); const x = cx + Math.cos(a) * rr * 1.3, y = cy + Math.sin(a) * rr; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath();
      g.fillStyle = P.bloco; g.fill(); g.strokeStyle = P.linha; g.lineWidth = w * 0.0012; g.stroke();
    }
    g.strokeStyle = P.estria; g.lineWidth = w * 0.0016; for (let i = 0; i < 160; i++) { const x = rnd(i * 2 + semente) * w, y = h * (0.25 + rnd(i * 2 + 1 + semente) * 0.7); lapis(g, x, y, x + (rnd(i) - 0.5) * w * 0.01, y + h * (0.03 + rnd(i + 3) * 0.08), 1.5, i); }
    // a "boca" escura do teto e os pingentes de gelo pendurados
    const t = g.createLinearGradient(0, 0, 0, h * 0.3); t.addColorStop(0, 'rgba(2,3,6,1)'); t.addColorStop(1, 'rgba(2,3,6,0)'); g.fillStyle = t; g.fillRect(0, 0, w, h * 0.3);
    for (let i = 0; i < 70; i++) {
      const x = (i + rnd(i + semente) * 0.6) / 70 * w, lw = w * (0.004 + rnd(i + 2) * 0.01), L = h * (0.04 + rnd(i * 3 + semente) * 0.12), y0 = h * (0.12 + rnd(i + 11) * 0.06);
      const gr = g.createLinearGradient(0, y0, 0, y0 + L); gr.addColorStop(0, P.pingente[1]); gr.addColorStop(1, P.pingente[0]);
      g.globalAlpha = 0.55 + rnd(i + 5) * 0.35; g.fillStyle = gr; g.beginPath(); g.moveTo(x - lw, y0); g.lineTo(x + lw, y0); g.lineTo(x + lw * 0.1, y0 + L); g.closePath(); g.fill();
      g.strokeStyle = P.linha; g.lineWidth = w * 0.0008; g.stroke(); g.globalAlpha = 1;
    }
    manchar(g, w, h, { n: 520, forca: 0.045, semente, tam: 0.07, pinceladas: 900 });
    const b = g.createLinearGradient(0, h * 0.9, 0, h); b.addColorStop(0, 'rgba(0,0,0,0)'); b.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = b; g.fillRect(0, h * 0.9, w, h * 0.1);
  };
  for (const [x, z, ry, s, lx, lf] of [[0, -2.9, 0, 7, 0.5, 1], [-4.6, 2.2, Math.PI / 2, 17, 0.7, 0.3], [4.6, 2.2, -Math.PI / 2, 23, 0.3, 0.3]]) {
    const pa = painel(13, 7, parede(s, lx, lf), { px: ry ? 2048 : 4096 }); pa.position.set(x, 3.5, z); pa.rotation.y = ry; grupo.add(pa);
  }

  // ---- pedras de gelo e estalagmites na base das paredes (profundidade e traço)
  const matP = toon(P.pedra2), matP2 = toon(P.pedra2), matE = toon(gelo ? '#4f7494' : '#4a3828');
  for (let i = 0; i < 16; i++) {
    const lado = i % 3, u = rnd(i + 50);
    const [x, z] = lado === 0 ? [-4.2 + u * 8.4, -2.65 + rnd(i) * 0.2] : lado === 1 ? [-4.25 + rnd(i) * 0.3, -2.4 + u * 3.6] : [4.25 - rnd(i) * 0.3, -2.4 + u * 3.6];
    const r = 0.18 + rnd(i + 60) * 0.35, pe = sph(r, i % 2 ? matP : matP2, x, r * 0.45, z, 20); pe.scale.set(1 + rnd(i + 3) * 0.5, 0.6 + rnd(i + 4) * 0.5, 1); pe.rotation.y = rnd(i) * 3; grupo.add(pe);
  }
  for (let i = 0; i < 9; i++) {           // estalagmites (cones) e estalactites no alto
    const x = -4 + rnd(i + 70) * 8, z = -2.55 + rnd(i + 80) * 0.25, hh = 0.5 + rnd(i + 90) * 1.0;
    if (Math.abs(x) < 1.1 || (x > 0.6 && x < 2.0)) continue;      // nada atrás da mesinha (o detalhe dela)
    grupo.add(cyl(0.005, 0.12 + hh * 0.08, hh, matE, x, hh / 2, z, 10));
    const hs = 0.4 + rnd(i + 99) * 0.8; grupo.add(cyl(0.1 + hs * 0.06, 0.005, hs, matE, x + 0.4, 4.6 - hs / 2, z + 0.05, 10));
  }

  // ---- a lâmpada (a única luz) e a penumbra
  p.lamp = lampada(2.54, 2.8); p.lamp.position.set(0, 0, -0.5); grupo.add(p.lamp);
  p.pen = penumbra(1.4, 4.6, 0.88); p.pen.position.set(0, 0.03, -0.3); grupo.add(p.pen);

  // ---- a barraca de lona
  if (op.barraca !== false) {
    const lona = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#d0652e'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(90,30,10,.35)'; g.lineWidth = 4; for (let i = 1; i < 6; i++) lapis(g, 0, h * i / 6, w, h * i / 6 + 6, 3, i); manchar(g, w, h, { n: 40, forca: 0.07, semente: 3, tam: 0.2, pinceladas: 60 }); });
    const b = new THREE.Group();
    const corpo = extrusao([[-0.8, 0], [0.8, 0], [0, 1.15]], 1.5, toon(0xffffff, { mapa: lona }), 0.02); corpo.position.z = -0.75; b.add(corpo);
    const porta = painel(0.9, 0.85, (g, w, h) => { g.fillStyle = '#1a0d08'; g.beginPath(); g.moveTo(w * 0.5, 0); g.lineTo(w, h); g.lineTo(0, h); g.closePath(); g.fill(); g.strokeStyle = '#8a3a1a'; g.lineWidth = w * 0.03; g.stroke(); }, { px: 256 });
    porta.position.set(0.05, 0.425, 0.79); b.add(porta);
    for (const sx of [-1, 1]) b.add(tubo([[sx * 0.8, 0.02, 0.8], [sx * 1.15, 0.02, 1.05]], 0.006, toon('#d9cfb8'), 8));
    b.position.set(2.25, 0, -1.75); b.rotation.y = -0.35; grupo.add(b); p.barraca = b;
  }

  // ---- a mesinha dobrável (o telefone e a folhinha moram nela)
  if (op.mesa !== false) {
    const m = new THREE.Group(), tampo = toon('#b7a888'), ferro = toon('#55606a');
    m.add(rb(0.8, 0.035, 0.5, tampo, 0, MESA_Y - 0.0175, 0, 0.01));
    m.add(rb(0.76, 0.03, 0.46, toon('#8f8266'), 0, MESA_Y - 0.05, 0, 0.008));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const l = cyl(0.012, 0.012, MESA_Y - 0.03, ferro, sx * 0.34, (MESA_Y - 0.03) / 2, sz * 0.2, 8); l.rotation.x = sz * 0.08; m.add(l); }
    m.position.set(1.05, 0, -0.2); grupo.add(m); p.mesa = m;
  }

  // ---- o catre com saco de dormir e a laje dos tracinhos atrás
  if (op.catre !== false) {
    const c = new THREE.Group(), lonaC = toon('#8a8458'), ferro = toon('#4a4f55');
    c.add(rb(1.8, 0.05, 0.7, lonaC, 0, CATRE_Y - 0.025, 0, 0.012));
    for (const sx of [-0.82, 0.82]) for (const sz of [-1, 1]) { const l = cyl(0.014, 0.014, CATRE_Y, ferro, sx, CATRE_Y / 2, sz * 0.25, 8); l.rotation.x = sz * 0.35; c.add(l); }
    const saco = caixaMacia(1.05, 0.16, 0.62, toon('#3f6e3a'), { expoente: 3.2 }); saco.position.set(-0.15, CATRE_Y + 0.08, 0); c.add(saco);
    const trav = caixaMacia(0.36, 0.12, 0.5, toon('#e7dcc0'), { expoente: 3 }); trav.position.set(-0.62, CATRE_Y + 0.06, -0.02); c.add(trav);
    c.position.set(-1.3, 0, -0.6); grupo.add(c); p.catre = c;
  }
  const NT = op.tracos ?? 40;
  p.riscos = [];
  if (NT > 0) {
    const laje = painel(1.9, 2.4, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.beginPath(); const pts = [[0.04, 1], [0.0, 0.62], [0.06, 0.3], [0.18, 0.08], [0.42, 0.0], [0.7, 0.04], [0.9, 0.16], [1, 0.45], [0.97, 0.8], [1, 1]];
      pts.forEach(([x, y], i) => i ? g.lineTo(x * w, y * h) : g.moveTo(x * w, y * h)); g.closePath();
      const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, P.laje[1]); d.addColorStop(0.5, P.laje[0]); d.addColorStop(1, P.laje[1]); g.fillStyle = d; g.fill();
      g.save(); g.clip();
      const r = g.createRadialGradient(w * 0.7, h * 0.3, 0, w * 0.7, h * 0.3, w * 0.8); r.addColorStop(0, P.luz + '.16)'); r.addColorStop(1, P.luz + '0)'); g.fillStyle = r; g.fillRect(0, 0, w, h);
      g.strokeStyle = P.estria; g.lineWidth = w * 0.004; for (let i = 0; i < 40; i++) { const x = rnd(i + 300) * w, y = rnd(i + 330) * h; lapis(g, x, y, x + (rnd(i) - 0.5) * 20, y + h * 0.06, 1.5, i); }
      g.strokeStyle = P.linha; g.lineWidth = w * 0.004; for (let i = 0; i < 8; i++) { const x = rnd(i + 400) * w, y = rnd(i + 410) * h; lapis(g, x, y, x + (rnd(i + 1) - 0.5) * w * 0.3, y + (rnd(i + 2) - 0.5) * h * 0.2, 2, i); }
      manchar(g, w, h, { n: 120, forca: 0.05, semente: 31, tam: 0.1, pinceladas: 200 });
      g.restore();
      g.strokeStyle = 'rgba(6,10,18,.8)'; g.lineWidth = w * 0.008; g.stroke();
    }, { px: 1024 });
    laje.position.set(-1.3, 1.2, -1.2); grupo.add(laje); p.laje = laje;
    // os riscos: grupos de 5 (4 em pé + 1 deitado), 4 grupos por linha, à esquerda do herói sentado
    const texR = canvasTex(32, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = w * 0.5; g.lineCap = 'round'; lapis(g, w * 0.6, h * 0.08, w * 0.62, h * 0.93, 1.2, 2); g.strokeStyle = op.risco || (gelo ? '#eef6ff' : '#1a1410'); g.lineWidth = w * 0.38; lapis(g, w * 0.45, h * 0.06, w * 0.5, h * 0.92, 1.2, 1); }, { repetir: false });
    const matR = new THREE.MeshBasicMaterial({ map: texR, transparent: true, depthWrite: false, toneMapped: false });
    const RX0 = -1.34, RY0 = 1.9, GX = 0.2, GY = 0.25, PX = 0.032, ALT = 0.14;
    for (let i = 0; i < NT; i++) {
      const gi = Math.floor(i / 5), j = i % 5, col = gi % 4, lin = Math.floor(gi / 4);
      const gx = RX0 - col * GX, gy = RY0 - lin * GY;     // o 1º grupo fica junto do herói sentado; os seguintes vão para a esquerda
      const piv = new THREE.Group(), m = new THREE.Mesh(new THREE.PlaneGeometry(0.026, ALT), matR); m.position.y = -ALT / 2; m.userData.semTraco = true; piv.add(m);
      if (j < 4) { piv.position.set(gx + j * PX, gy + (rnd(i) - 0.5) * 0.01, -1.18); piv.rotation.z = (rnd(i + 5) - 0.5) * 0.12; }
      else { piv.position.set(gx - 0.02, gy - 0.01, -1.178); piv.rotation.z = 1.2; piv.scale.y = 1.15; }
      piv.renderOrder = 4; piv.visible = false; grupo.add(piv); p.riscos.push(piv);
    }
    p.RISCO = i => { const r = p.riscos[Math.min(i, p.riscos.length - 1)]; return [r.position.x, r.position.y - ALT / 2, r.position.z]; };
  }
  const ALT_ = 0.14;
  p.marcar = (n, k = 1) => p.riscos.forEach((r, i) => { r.visible = i < n; const s = i === n - 1 ? Math.max(0.02, k) : 1; r.children[0].scale.y = s; r.children[0].position.y = -ALT_ * s / 2; });

  // ---- a escada de corda que sobe pela parede do fundo até sumir no escuro
  if (op.escada !== false) {
    const e = new THREE.Group(), corda = toon('#b39a6a'), deg = toon('#7a5a36');
    for (const sx of [-0.2, 0.2]) e.add(tubo([[sx, 0, 0.05], [sx, 4, 0.02], [sx, 9, 0]], 0.012, corda, 24));
    for (let i = 0; i < 26; i++) e.add(rb(0.44, 0.035, 0.045, deg, 0, 0.3 + i * 0.32, 0.03 - i * 0.0007, 0.01));
    e.position.set(-0.55, 0, -2.78); grupo.add(e); p.escada = e;
  }

  const base = () => {
    for (const k of ['lamp', 'pen', 'barraca', 'mesa', 'catre', 'laje', 'escada']) if (p[k]) p[k].visible = true;
    p.lamp.position.set(0, 0, -0.5); p.marcar(0);
  };
  base();
  return { grupo, p, base };
}
