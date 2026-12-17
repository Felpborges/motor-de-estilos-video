// CENÁRIO DO ACERVO · laboratorio — laboratório escuro no estilo: piso de linóleo xadrez pintado, paredes de azulejo
// até 1,5 m e tinta escura acima, bancada comprida no fundo com aparelhos (frascos coloridos, microscópio, osciloscópio
// com a onda verde, estante de tubos de ensaio), prateleira de vidros, dois cartazes sem texto (mão com pontos de
// toque e um gráfico com curva), luminária fluorescente desenhada com halo e cone, e a mesa de experimento no centro.
// Origem: cocegas (o laboratório do braço de robô).
//
// Contrato: export default function (K, op = {}) → { grupo, p, base } (grupo SEM traço; contornar no montar()).
// op: { parede: { cima, azulejo, rejunte, friso }   cores (padrão: frio, verde-acinzentado)
//       piso: ['#2d3436', '#3c4648']                 as duas cores do xadrez
//       aparelhos: true                              bancada do fundo com aparelhos (false = só a bancada vazia)
//       bancada: true                                a bancada do fundo inteira (false = parede livre)
//       cartazes: true                               os dois cartazes sem texto
//       mesa: true                                   a mesa de experimento no centro (tampo a 0,9 m)
//       luminaria: 'tubo' | 'lampada' | false        luminária fluorescente (padrão) ou a lâmpada pendente do estilo
//       corLuz: '#e6f2ff'                            cor do tubo, dos halos e do cone (quente: '#ffe6ae') }
// p: { lum (grupo da luminária; lum.userData.halos, lum.userData.cone), mesa, bancada, aparelhos, cartazes, tela (osciloscópio) }
// Medidas úteis: tampo da mesa de experimento y 0,90, x −1,0…1,0, z 0,12…0,72 (centro z 0,42); o herói cabe atrás dela
// em z −0,15 (mãos a ~1,0–1,15 m, logo acima do tampo). Bancada do fundo: tampo y 0,95, z −2,75…−2,05, x −2,7…2,7.
// Paredes como o quarto-escuro: fundo em z −2,9, laterais em x ±4,6. Luminária a y 2,8 sobre z −0,2.
// Enquadramentos que funcionaram (cocegas): geral em plongée { az 10, el 26, dist 8, alvo [0, 1.1, 0] }; médio do herói
// atrás da mesa { el 8, dist 4, alvo [0, 1.4, 0] }; detalhe sobre a mesa a dist 1,2–1,6.
import { manchar, lapis, rnd, papel, criarOficina } from '../../lib/oficina.js';

export default function laboratorio(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon, chao, painel, halo } = mundo;
  const { rb, cyl, torno, sph } = formas;
  const { semFundo, lampada, penumbra, pousar } = criarOficina(K);
  const par = { cima: '#1a2226', azulejo: '#7f9aa0', rejunte: '#2c393c', friso: '#3e5257', ...(op.parede || {}) };
  const [pa, pb] = op.piso || ['#2d3436', '#3c4648'];
  const corLuz = op.corLuz || '#e6f2ff';
  const p = {};
  const grupo = new THREE.Group();

  // piso: linóleo xadrez com manchas e riscos
  grupo.add(semFundo(chao(pa, 44, { desenhar: (g, w, h) => {
    const n = 4, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? pa : pb; g.fillRect(i * s, j * s, s, s); }
    g.strokeStyle = 'rgba(8,12,14,.55)'; g.lineWidth = 3; for (let i = 0; i <= n; i++) { lapis(g, i * s, 0, i * s, h, 2, i); lapis(g, 0, i * s, w, i * s, 2, i + 20); }
    manchar(g, w, h, { n: 70, forca: 0.06, semente: 17, tam: 0.18, pinceladas: 140 });
  }, rep: 22 }), -4));

  // paredes: tinta escura em cima, azulejo pintado até 1,5 m, friso; a luz da luminária pintada no meio
  const parede = (lateral, semente) => (g, w, h) => {
    const m = w / 13, yA = h - 1.5 * m;
    const d = g.createLinearGradient(0, 0, 0, yA); d.addColorStop(0, '#080b0c'); d.addColorStop(0.5, par.cima); d.addColorStop(1, par.cima); g.fillStyle = d; g.fillRect(0, 0, w, yA);
    g.fillStyle = par.rejunte; g.fillRect(0, yA, w, h - yA);
    const t = m * 0.2;
    for (let y = yA + 2, r = 0; y < h; y += t, r++) for (let x = 0, c = 0; x < w; x += t, c++) { const k = r * 97 + c * 13 + semente; g.fillStyle = par.azulejo; g.globalAlpha = 0.82 + rnd(k) * 0.18; g.fillRect(x + 2, y + 2, t - 4, t - 4); }
    g.globalAlpha = 1;
    manchar(g, w, h, { n: 420, forca: 0.045, semente, tam: 0.07, pinceladas: 700 });
    g.fillStyle = par.friso; g.fillRect(0, yA - m * 0.06, w, m * 0.07); g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(0, yA - m * 0.06, w, m * 0.012);
    g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(0, h - m * 0.15, w, m * 0.15);
    g.save(); g.translate(w / 2, h * 0.6); g.scale(1, 0.8);
    const r = g.createRadialGradient(0, 0, 0, 0, 0, w * 0.34); r.addColorStop(0, `rgba(225,240,250,${lateral ? 0.03 : 0.07})`); r.addColorStop(1, 'rgba(225,240,250,0)'); g.fillStyle = r; g.fillRect(-w, -h, 2 * w, 2 * h);
    const e = g.createRadialGradient(0, 0, w * 0.15, 0, 0, w * 0.5); e.addColorStop(0, 'rgba(3,5,7,0)'); e.addColorStop(1, 'rgba(3,5,7,.75)'); g.fillStyle = e; g.fillRect(-w, -h * 2, 2 * w, 4 * h); g.restore();
  };
  for (const [x, z, ry] of [[0, -2.9, 0], [-4.6, 2.2, Math.PI / 2], [4.6, 2.2, -Math.PI / 2]]) {
    const pa2 = painel(13, 7, parede(!!ry, 5 + x), { px: ry ? 2048 : 4096 });
    pa2.position.set(x, 3.5, z); pa2.rotation.y = ry; grupo.add(pa2);
  }

  // cartazes sem texto: a mão com pontos de toque e o gráfico com a curva subindo
  if (op.cartazes !== false) {
    p.cartazes = new THREE.Group();
    const mao = painel(0.85, 1.1, (g, w, h) => {
      papel(g, w, h); g.strokeStyle = '#3a4a5a'; g.lineWidth = w * 0.012; g.lineJoin = 'round'; g.lineCap = 'round';
      const cx = w * 0.5, cy = h * 0.62;
      g.beginPath(); g.ellipse(cx, cy, w * 0.2, h * 0.17, 0, 0, 7); g.stroke();
      const dedos = [[-0.17, -0.12, -0.5], [-0.08, -0.2, -0.15], [0.02, -0.22, 0], [0.11, -0.19, 0.15], [0.2, 0.0, 0.9]];
      dedos.forEach(([dx, dy, a], i) => { g.save(); g.translate(cx + w * dx, cy + h * dy); g.rotate(a); g.beginPath(); g.roundRect(-w * 0.04, -h * 0.17, w * 0.08, h * 0.19, w * 0.04); g.stroke(); g.restore(); });
      g.fillStyle = '#c8342a'; for (const [x, y] of [[0.47, 0.6], [0.55, 0.68], [0.42, 0.7], [0.52, 0.42]]) { g.beginPath(); g.arc(w * x, h * y, w * 0.028, 0, 7); g.fill(); }
      g.strokeStyle = 'rgba(200,52,42,.6)'; g.lineWidth = w * 0.006; g.beginPath(); g.arc(w * 0.47, h * 0.6, w * 0.07, 0, 7); g.stroke();
      g.fillStyle = '#3a4a5a'; for (let i = 0; i < 3; i++) g.fillRect(w * 0.15, h * (0.1 + i * 0.05), w * (0.7 - i * 0.2), h * 0.02);
      manchar(g, w, h, { n: 30, forca: 0.05, semente: 9, tam: 0.3 });
    }, { px: 1024 });
    mao.position.set(-1.6, 2.55, -2.87); mao.rotation.z = 0.02; p.cartazes.add(mao);
    const graf = painel(1.0, 0.75, (g, w, h) => {
      papel(g, w, h); g.strokeStyle = '#3a4a5a'; g.lineWidth = w * 0.01; lapis(g, w * 0.12, h * 0.12, w * 0.12, h * 0.85, 2, 1); lapis(g, w * 0.12, h * 0.85, w * 0.9, h * 0.85, 2, 2);
      g.strokeStyle = 'rgba(58,74,90,.25)'; g.lineWidth = w * 0.004; for (let i = 1; i < 5; i++) lapis(g, w * 0.12, h * (0.85 - i * 0.15), w * 0.9, h * (0.85 - i * 0.15), 2, i + 5);
      g.strokeStyle = '#2b6fb0'; g.lineWidth = w * 0.014; g.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40, x = w * (0.14 + t * 0.74), y = h * (0.8 - 0.6 * t * t); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      g.fillStyle = '#c8342a'; for (const t of [0.15, 0.5, 0.85]) { g.beginPath(); g.arc(w * (0.14 + t * 0.74), h * (0.8 - 0.6 * t * t), w * 0.02, 0, 7); g.fill(); }
      manchar(g, w, h, { n: 30, forca: 0.05, semente: 4, tam: 0.3 });
    }, { px: 1024 });
    graf.position.set(1.55, 2.45, -2.87); graf.rotation.z = -0.025; p.cartazes.add(graf);
    grupo.add(p.cartazes);
  }

  // bancada do fundo + prateleira + aparelhos
  if (op.bancada !== false) {
    p.bancada = new THREE.Group();
    const armario = toon('#4c5a5e'), tampo = toon('#2a2f33'), puxador = toon('#a7b0b8');
    p.bancada.add(rb(5.4, 0.06, 0.72, tampo, 0, 0.92, -2.42, 0.01));
    p.bancada.add(rb(5.3, 0.86, 0.64, armario, 0, 0.45, -2.46, 0.02));
    for (let i = 0; i < 7; i++) { const x = -2.27 + i * 0.757; p.bancada.add(rb(0.7, 0.7, 0.02, toon('#56666a'), x, 0.47, -2.13, 0.01)); p.bancada.add(rb(0.12, 0.025, 0.03, puxador, x, 0.74, -2.11, 0.008)); }
    p.bancada.add(rb(5.0, 0.04, 0.3, toon('#3a4246'), 0, 1.78, -2.74, 0.008));
    for (let i = 0; i < 9; i++) { const x = -2.2 + i * 0.55, vid = torno([[0.001, 0], [0.07, 0], [0.075, 0.02], [0.07, 0.18], [0.045, 0.2], [0.045, 0.24], [0.001, 0.24]], toon(['#7fb0a8', '#b9c7c9', '#a0845a'][i % 3]), 24); vid.position.set(x, 1.8, -2.74); p.bancada.add(vid); }
    if (op.aparelhos !== false) {
      p.aparelhos = new THREE.Group();
      // frascos de Erlenmeyer com líquido colorido
      [['#3fb38a', -1.9], ['#d65a8a', -1.6], ['#e0b13a', -1.35]].forEach(([c, x], i) => {
        const vidro = torno([[0.001, 0], [0.11, 0], [0.115, 0.015], [0.04, 0.2], [0.035, 0.27], [0.04, 0.28], [0.001, 0.28]], toon('#cfe3e6'), 28);
        const liq = torno([[0.001, 0.005], [0.1, 0.005], [0.105, 0.02], [0.075, 0.09], [0.001, 0.09]], toon(c, { emissivo: c, forca: 1 }), 28);
        const fr = new THREE.Group(); fr.add(vidro, liq); fr.scale.setScalar(1 - i * 0.12); pousar(fr, x, 0.95, -2.35); p.aparelhos.add(fr);
      });
      // microscópio
      const mic = new THREE.Group(), mm = toon('#e6e8ea'), md = toon('#30353a');
      mic.add(rb(0.22, 0.04, 0.28, md, 0, 0.02, 0, 0.01), rb(0.05, 0.34, 0.06, mm, 0, 0.2, -0.09, 0.015), rb(0.16, 0.02, 0.14, md, 0, 0.14, 0.02, 0.006));
      const tubo = cyl(0.03, 0.035, 0.24, mm, 0, 0.34, -0.01, 18); tubo.rotation.x = 0.45; mic.add(tubo); mic.add(cyl(0.02, 0.02, 0.08, md, 0, 0.47, -0.07, 14).rotateX(0.45));
      pousar(mic, -0.8, 0.95, -2.4); mic.rotation.y = 0.3; p.aparelhos.add(mic);
      // osciloscópio com a onda (tela emissiva)
      const osc = new THREE.Group(); osc.add(rb(0.62, 0.42, 0.4, toon('#59646a'), 0, 0.21, 0, 0.03));
      p.tela = painel(0.4, 0.26, (g, w, h) => {
        g.fillStyle = '#062014'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(90,220,140,.18)'; g.lineWidth = 2; for (let i = 1; i < 8; i++) lapis(g, w * i / 8, 0, w * i / 8, h, 1, i); for (let i = 1; i < 5; i++) lapis(g, 0, h * i / 5, w, h * i / 5, 1, i + 9);
        g.strokeStyle = '#7dffb0'; g.lineWidth = w * 0.012; g.beginPath(); for (let i = 0; i <= 80; i++) { const t = i / 80, y = h * (0.5 - 0.3 * Math.sin(t * Math.PI * 4) * Math.exp(-t * 1.2)); i ? g.lineTo(t * w, y) : g.moveTo(0, y); } g.stroke();
      }, { px: 512 });
      p.tela.position.set(-0.06, 0.23, 0.205); osc.add(p.tela);
      for (let i = 0; i < 3; i++) { const b = cyl(0.025, 0.025, 0.03, toon('#22272b'), 0.22, 0.32 - i * 0.09, 0.2, 14); b.rotation.x = Math.PI / 2; osc.add(b); }
      { const h2 = halo(0x7dffb0, 0.5); h2.material = h2.material.clone(); h2.material.opacity = 0.18; h2.position.set(-0.06, 0.23, 0.24); osc.add(h2); }
      pousar(osc, 0.35, 0.95, -2.42); p.aparelhos.add(osc);
      // estante de tubos de ensaio
      const est = new THREE.Group(); est.add(rb(0.5, 0.03, 0.12, toon('#8a6a46'), 0, 0.015, 0, 0.006), rb(0.5, 0.03, 0.12, toon('#8a6a46'), 0, 0.16, 0, 0.006));
      ['#d65a8a', '#3fb38a', '#4a90d9', '#e0b13a', '#d65a8a'].forEach((c, i) => { const x = -0.2 + i * 0.1; est.add(cyl(0.018, 0.018, 0.24, toon('#d8e6e8'), x, 0.14, 0, 12), cyl(0.016, 0.016, 0.09, toon(c, { emissivo: c }), x, 0.07, 0, 12)); });
      pousar(est, 1.2, 0.95, -2.35); p.aparelhos.add(est);
      // caixa de fichário e caneca de lápis
      p.aparelhos.add(rb(0.34, 0.2, 0.26, toon('#7a4a2e'), 1.85, 1.05, -2.4, 0.015));
      p.aparelhos.add(cyl(0.05, 0.05, 0.12, toon('#c8553a'), 2.2, 1.01, -2.3, 20));
      p.bancada.add(p.aparelhos);
    }
    grupo.add(p.bancada);
  }

  // mesa de experimento no centro: tampo claro de laboratório, pés de metal, travessa
  if (op.mesa !== false) {
    p.mesa = new THREE.Group();
    const tampoM = toon('#c9d2d4'), ferro = toon('#4a5258');
    p.mesa.add(rb(2.0, 0.05, 0.6, tampoM, 0, 0.875, 0.42, 0.01));
    p.mesa.add(rb(2.0, 0.025, 0.012, toon('#8d9a9e'), 0, 0.862, 0.723, 0.004));
    for (const sx of [-1, 1]) for (const sz of [0.17, 0.67]) p.mesa.add(rb(0.05, 0.85, 0.05, ferro, sx * 0.94, 0.425, sz, 0.01));
    for (const sx of [-1, 1]) p.mesa.add(rb(0.04, 0.04, 0.5, ferro, sx * 0.94, 0.2, 0.42, 0.008));
    p.mesa.add(rb(1.88, 0.04, 0.04, ferro, 0, 0.2, 0.42, 0.008));
    grupo.add(p.mesa);
  }

  // luminária: tubo fluorescente desenhado (padrão) ou a lâmpada do estilo
  const lum = op.luminaria === undefined ? 'tubo' : op.luminaria;
  if (lum === 'lampada') { p.lum = lampada(2.6, 2.9); p.lum.position.set(0, 0, -0.2); grupo.add(p.lum); }
  else if (lum === 'tubo') {
    const g = new THREE.Group(), Y = 2.8;
    const corpo = painel(1.3, 0.4, (c, w, h) => {
      c.clearRect(0, 0, w, h); c.strokeStyle = '#1a1e22'; c.lineWidth = w * 0.006;
      for (const x of [0.2, 0.8]) { c.beginPath(); c.moveTo(w * x, 0); c.lineTo(w * x, h * 0.45); c.stroke(); }
      c.fillStyle = '#5b666d'; c.beginPath(); c.roundRect(w * 0.03, h * 0.42, w * 0.94, h * 0.2, h * 0.05); c.fill(); c.strokeStyle = '#22282c'; c.lineWidth = w * 0.006; c.stroke();
      c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(w * 0.05, h * 0.45, w * 0.9, h * 0.035);
      const t = c.createLinearGradient(0, h * 0.6, 0, h * 0.8); t.addColorStop(0, '#ffffff'); t.addColorStop(1, corLuz); c.fillStyle = t;
      for (const y of [0.63, 0.73]) { c.beginPath(); c.roundRect(w * 0.06, h * y, w * 0.88, h * 0.08, h * 0.04); c.fill(); }
    }, { px: 1024 });
    corpo.position.set(0, Y + 0.0, 0); corpo.renderOrder = 7; g.add(corpo);
    g.userData.halos = [];
    for (const [x, tam, opc] of [[-0.35, 0.7, 0.35], [0.0, 0.8, 0.35], [0.35, 0.7, 0.35], [0, 1.8, 0.08]]) { const h2 = halo(new THREE.Color(corLuz).getHex(), tam); h2.material = h2.material.clone(); h2.material.opacity = opc; h2.position.set(x, Y + 0.12, 0.02); h2.renderOrder = 8; g.add(h2); g.userData.halos.push(h2); }
    const cn = painel(4.2, Y, (c, w, h) => {
      c.clearRect(0, 0, w, h); c.filter = `blur(${w * 0.02}px)`;
      const d = c.createLinearGradient(0, 0, 0, h); d.addColorStop(0, 'rgba(235,245,255,.9)'); d.addColorStop(0.4, 'rgba(225,238,255,.45)'); d.addColorStop(1, 'rgba(220,235,255,0)');
      c.fillStyle = d; c.beginPath(); c.moveTo(w * 0.36, h * 0.04); c.lineTo(w * 0.64, h * 0.04); c.lineTo(w * 0.86, h * 1.05); c.lineTo(w * 0.14, h * 1.05); c.closePath(); c.fill(); c.filter = 'none';
    }, { px: 512 });
    cn.material.blending = THREE.AdditiveBlending; cn.material.depthWrite = false; cn.material.alphaTest = 0; cn.material.opacity = 0.13; cn.material.color.set(corLuz); cn.position.set(0, (Y + 0.1) / 2, -0.35); cn.renderOrder = 3; g.add(cn); g.userData.cone = cn;
    const fio = new THREE.MeshBasicMaterial({ color: '#1a1e22' });
    for (const x of [-0.39, 0.39]) { const f = cyl(0.005, 0.005, 5, fio, x, Y + 0.2 + 2.5, 0, 5); f.userData.semTraco = true; f.castShadow = false; g.add(f); }
    g.position.set(0, 0, -0.2); grupo.add(g); p.lum = g;
  }
  { const pn = penumbra(1.7, 5.2, 0.85); pn.position.z = 0.0; grupo.add(pn); p.pen = pn; }

  const base = () => {
    if (p.mesa) p.mesa.visible = true; if (p.bancada) p.bancada.visible = true; if (p.cartazes) p.cartazes.visible = true;
    if (p.lum) p.lum.visible = true; if (p.lum?.userData.cone) p.lum.userData.cone.material.opacity = lum === 'tubo' ? 0.13 : 0.17;
  };
  return { grupo, p, base };
}
