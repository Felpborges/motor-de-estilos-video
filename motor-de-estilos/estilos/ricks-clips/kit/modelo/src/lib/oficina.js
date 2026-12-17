// A OFICINA: os auxiliares de cenário que a réplica aprovada usou e que servem para qualquer história.
// Saíram do historia.js da réplica (a réplica de estudo) sem mudar o desenho: o "pintado à mão" das paredes e do
// piso, a linha a lápis, o papel envelhecido, a lâmpada desenhada com halo e cone de luz, a penumbra no chão.
//
//   import { cl, mix, ss, mixA, rnd, manchar, lapis, papel, criarOficina } from './lib/oficina.js';
//   const { semFundo, lampada, penumbra, lambri, paredePintada } = criarOficina(K);   // K = o argumento de montar(K)
//
// Tudo aqui é função pura de argumentos e sementes: nada de Math.random (o quadro tem de sair igual em qualquer ordem).

// ------------------------------------------------------------------------------------------ números
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, k) => a + (b - a) * k;
export const ss = (x, a, b) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };     // smoothstep de a até b
export const mixA = (a, b, k) => a.map((v, i) => mix(v, b[i], k));
export const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };   // "aleatório" com semente

// ------------------------------------------------------------------------------------------ pintura (canvas 2D)
// "pintado à mão": manchas largas de claro e escuro + pinceladas finas. É o que tira a cara de fundo chapado.
//   n: quantas manchas · forca: opacidade (0,03-0,08) · tam: raio em fração da largura · pinceladas: riscos finos por cima
export const manchar = (g, w, h, { n = 240, forca = 0.05, semente = 1, tam = 0.1, pinceladas = 0 } = {}) => {
  for (let i = 0; i < n; i++) {
    const x = rnd(i * 3 + semente) * w, y = rnd(i * 3 + 1 + semente) * h, r = (0.3 + rnd(i * 3 + 2 + semente)) * tam * w, c = i % 2 ? '255,236,205' : '0,0,0';
    const d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, `rgba(${c},${forca * (i % 2 ? 0.8 : 1)})`); d.addColorStop(1, `rgba(${c},0)`); g.fillStyle = d; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  g.lineCap = 'round';
  for (let i = 0; i < pinceladas; i++) {
    const x = rnd(i * 5 + 40 + semente) * w, y = rnd(i * 5 + 41 + semente) * h, L = (0.02 + 0.07 * rnd(i * 5 + 42 + semente)) * w;
    g.strokeStyle = i % 2 ? `rgba(255,240,215,${forca * 0.7})` : `rgba(0,0,0,${forca})`; g.lineWidth = w * (0.0012 + 0.003 * rnd(i * 5 + 43 + semente));
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y + (rnd(i * 5 + 44 + semente) - 0.5) * L * 0.12, x + L, y + (rnd(i * 7 + semente) - 0.5) * L * 0.1); g.stroke();
  }
};
// linha "a lápis": o mesmo segmento desenhado em pedaços que tremem um pouco (use o strokeStyle/lineWidth já definidos)
export const lapis = (g, x0, y0, x1, y1, tremor = 1.2, semente = 0) => {
  const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 46)); g.beginPath(); g.moveTo(x0, y0);
  for (let i = 1; i <= n; i++) { const k = i / n; g.lineTo(mix(x0, x1, k) + (rnd(semente + i * 1.7) - 0.5) * tremor * (i < n), mix(y0, y1, k) + (rnd(semente + i * 2.3 + 9) - 0.5) * tremor * (i < n)); }
  g.stroke();
};
// papel envelhecido (cartaz, bilhete, quadro): creme, luz de canto e borda escura
export const papel = (g, w, h) => { g.fillStyle = '#efe2c4'; g.fillRect(0, 0, w, h); const d = g.createLinearGradient(0, 0, w, h); d.addColorStop(0, 'rgba(255,255,255,.25)'); d.addColorStop(1, 'rgba(120,80,40,.18)'); g.fillStyle = d; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(58,42,34,.45)'; g.lineWidth = w * 0.012; g.strokeRect(0, 0, w, h); };

// lambri simples: parede lisa em cima, painéis riscados embaixo, sombra nas bordas (uso: painel(L, A, lambri(...)))
export const lambri = (cor, escuro, risco, rodape = 0.2, sombra = 0.5) => (g, w, h) => {
  g.fillStyle = cor; g.fillRect(0, 0, w, h); const y0 = h * (1 - rodape);
  g.fillStyle = escuro; g.fillRect(0, y0, w, h - y0); g.strokeStyle = risco; g.lineWidth = 4;
  for (let x = 0; x < w; x += w / 12) g.strokeRect(x + 10, y0 + 14, w / 12 - 20, h - y0 - 30);
  g.fillStyle = risco; g.fillRect(0, y0 - 8, w, 8); g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(0, y0 - 14, w, 6);
  const r = g.createRadialGradient(w / 2, h * 0.62, 0, w / 2, h * 0.62, w * 0.42); r.addColorStop(0, 'rgba(255,225,170,.05)'); r.addColorStop(1, `rgba(0,0,0,${sombra})`); g.fillStyle = r; g.fillRect(0, 0, w, h);
};

// parede pintada (a do quarto aprovado): escuro no alto, friso, lambri riscado a lápis, rodapé e a luz da lâmpada batendo
// no meio e caindo para o escuro nos cantos. Medidas em metros: altura/largura do painel e altura do friso.
export const paredePintada = ({ cima = '#1f2b29', baixo = '#182221', friso = '#565e54', risco = '#0b100d', luz = 0.2, alturaFriso = 1.33, altura = 7, largura = 13, semente = 3 } = {}) => (g, w, h) => {
  const yF = h * (1 - alturaFriso / altura), m = w / largura;
  const d = g.createLinearGradient(0, 0, 0, yF); d.addColorStop(0, '#0c100e'); d.addColorStop(0.45, cima); d.addColorStop(1, cima); g.fillStyle = d; g.fillRect(0, 0, w, yF);
  g.fillStyle = baixo; g.fillRect(0, yF, w, h - yF);
  manchar(g, w, h, { n: 520, forca: 0.045, semente, tam: 0.07, pinceladas: 900 });
  g.lineWidth = Math.max(2, w * 0.0011); const pw = m * 1.02;
  for (let x = (w / 2) % pw - pw; x < w; x += pw) {
    g.strokeStyle = risco; const a = x + m * 0.07, b = x + pw - m * 0.07, t = yF + m * 0.16, f = h - m * 0.24;
    lapis(g, a, t, b, t, 3, x); lapis(g, b, t, b, f, 3, x + 1); lapis(g, b, f, a, f, 3, x + 2); lapis(g, a, f, a, t, 3, x + 3);
    g.strokeStyle = 'rgba(160,175,160,.10)'; lapis(g, a + m * 0.03, t + m * 0.03, b - m * 0.03, t + m * 0.03, 3, x + 4); lapis(g, a + m * 0.03, t + m * 0.03, a + m * 0.03, f - m * 0.03, 3, x + 5);
  }
  const fr = g.createLinearGradient(0, yF - m * 0.045, 0, yF + m * 0.03); fr.addColorStop(0, friso); fr.addColorStop(0.55, friso); fr.addColorStop(1, risco); g.fillStyle = fr; g.fillRect(0, yF - m * 0.045, w, m * 0.075);
  g.fillStyle = 'rgba(255,255,255,.10)'; g.fillRect(0, yF - m * 0.045, w, m * 0.012); g.fillStyle = 'rgba(0,0,0,.32)'; g.fillRect(0, yF + m * 0.03, w, m * 0.05);
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, h - m * 0.17, w, m * 0.17); g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(0, h - m * 0.17, w, m * 0.012);
  g.save(); g.translate(w / 2, h * 0.64); g.scale(1, 0.8);
  const r = g.createRadialGradient(0, 0, 0, 0, 0, w * 0.34); r.addColorStop(0, `rgba(235,235,205,${luz})`); r.addColorStop(0.5, `rgba(235,235,205,${luz * 0.32})`); r.addColorStop(1, 'rgba(235,235,205,0)'); g.fillStyle = r; g.fillRect(-w, -h, 2 * w, 2 * h);
  const e = g.createRadialGradient(0, 0, w * 0.16, 0, 0, w * 0.5); e.addColorStop(0, 'rgba(4,5,8,0)'); e.addColorStop(1, 'rgba(4,5,8,.72)'); g.fillStyle = e; g.fillRect(-w, -h * 2, 2 * w, 4 * h); g.restore();
};

// ------------------------------------------------------------------------------------------ peças 3D (precisam do K)
export function criarOficina(K) {
  const _caixa = new K.THREE.Box3();
  const { THREE, mundo, formas } = K;
  const { painel, halo } = mundo;
  const { cyl, canvasTex } = formas;

  // piso e tapete que não gravam profundidade: o cartão do personagem passa "por baixo" sem ser cortado (pernas longas)
  const semFundo = (m, ordem) => { m.material = m.material.clone(); m.material.depthWrite = false; m.renderOrder = ordem; return m; };

  // lâmpada pendente DESENHADA (fio, soquete de latão, bulbo em pera) + halo + cone de luz macio. Tudo cartão: nada de
  // malha dura (aprendizado da réplica: a lâmpada 3D de esfera parecia "de outro desenho").
  //   y: altura do bulbo · raio: largura do cone no chão · topo: de onde o fio desce · cone: opacidade do cone (0 = sem)
  function lampada(y = 2.45, raio = 2.5, topo = 8, { cone = 0.17 } = {}) {
    const g = new THREE.Group(), A = 0.5, L = 0.25;                    // cartão de 25 × 50 cm; o centro do bulbo fica a 15 cm da base
    const des = painel(L, A, (c, w, h) => {
      c.lineCap = 'round'; c.lineJoin = 'round'; const cx = w / 2;
      c.strokeStyle = '#1a1210'; c.lineWidth = w * 0.045; c.beginPath(); c.moveTo(cx, 0); c.lineTo(cx, h * 0.3); c.stroke();
      const sq = c.createLinearGradient(cx - w * 0.13, 0, cx + w * 0.13, 0); sq.addColorStop(0, '#8a6a2c'); sq.addColorStop(0.4, '#e6c573'); sq.addColorStop(0.62, '#c9a44a'); sq.addColorStop(1, '#6f5220');
      c.fillStyle = sq; c.beginPath(); c.roundRect(cx - w * 0.115, h * 0.29, w * 0.23, h * 0.155, w * 0.03); c.fill(); c.strokeStyle = '#3a2510'; c.lineWidth = w * 0.022; c.stroke();
      c.lineWidth = w * 0.014; for (const k of [0.335, 0.375, 0.412]) { c.beginPath(); c.moveTo(cx - w * 0.11, h * k); c.lineTo(cx + w * 0.11, h * k); c.stroke(); }
      const by = h * 0.7, br = w * 0.27;
      const pera = () => { c.beginPath(); c.moveTo(cx - w * 0.085, h * 0.44); c.bezierCurveTo(cx - w * 0.09, h * 0.54, cx - br * 1.05, h * 0.56, cx - br, by); c.arc(cx, by, br, Math.PI, 0, true); c.bezierCurveTo(cx + br * 1.05, h * 0.56, cx + w * 0.09, h * 0.54, cx + w * 0.085, h * 0.44); c.closePath(); };
      pera(); const bg = c.createRadialGradient(cx, by - br * 0.1, 0, cx, by, br * 1.5); bg.addColorStop(0, '#ffffff'); bg.addColorStop(0.5, '#fffdf2'); bg.addColorStop(0.78, '#ffeeb0'); bg.addColorStop(1, '#f8b84a'); c.fillStyle = bg; c.fill();
      c.strokeStyle = '#e0a03c'; c.lineWidth = w * 0.016; c.stroke();
      c.strokeStyle = 'rgba(240,170,70,.5)'; c.lineWidth = w * 0.01; c.beginPath(); c.moveTo(cx - w * 0.05, h * 0.47); c.lineTo(cx - w * 0.04, h * 0.6); c.lineTo(cx, h * 0.57); c.lineTo(cx + w * 0.04, h * 0.6); c.lineTo(cx + w * 0.05, h * 0.47); c.stroke();
    }, { px: 512 });
    des.position.set(0, y + A * 0.2, 0); des.renderOrder = 7; g.add(des);
    const fio = cyl(0.0056, 0.0056, topo - y, new THREE.MeshBasicMaterial({ color: '#1a1210' }), 0, (topo + y + A * 0.7) / 2, 0, 5); fio.scale.y = (topo - y - A * 0.7) / (topo - y); fio.userData.semTraco = true; fio.castShadow = false; g.add(fio);
    for (const [tam, op, z] of [[0.62, 0.5, -0.02], [1.4, 0.1, -0.02], [0.3, 0.5, 0.02]]) { const h = halo(0xffe6ae, tam); h.material = h.material.clone(); h.material.opacity = op; h.position.set(0, y, z); h.renderOrder = z > 0 ? 8 : 6; g.add(h); }
    if (cone) {
      const cn = painel(raio * 2.3, y, (c, w, h) => {
        c.clearRect(0, 0, w, h); c.filter = `blur(${w * 0.022}px)`;
        const d = c.createLinearGradient(0, 0, 0, h); d.addColorStop(0, 'rgba(255,232,180,.95)'); d.addColorStop(0.35, 'rgba(255,226,170,.5)'); d.addColorStop(0.8, 'rgba(255,220,160,.2)'); d.addColorStop(1, 'rgba(255,220,160,0)');
        c.fillStyle = d; c.beginPath(); c.moveTo(w * 0.488, h * 0.02); c.lineTo(w * 0.512, h * 0.02); c.lineTo(w * 0.76, h * 1.05); c.lineTo(w * 0.24, h * 1.05); c.closePath(); c.fill(); c.filter = 'none';
      }, { px: 512 });
      cn.material.blending = THREE.AdditiveBlending; cn.material.depthWrite = false; cn.material.alphaTest = 0; cn.material.opacity = cone; cn.position.set(0, y / 2, -0.3); cn.renderOrder = 3; g.add(cn); g.userData.cone = cn;
    }
    g.userData.cartoes = [des]; return g;
  }

  // penumbra no chão: um disco claro no meio (onde a lâmpada bate) que escurece até quase preto em r1 metros.
  // É ela que faz o "palco iluminado num quarto escuro" das referências.
  const penumbra = (r0, r1, forca = 0.8) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(44, 44), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(512, 512, (g, w) => {
      const k = w / 44, r = g.createRadialGradient(w / 2, w / 2, r0 * k, w / 2, w / 2, r1 * k); r.addColorStop(0, 'rgba(5,4,7,0)'); r.addColorStop(0.5, `rgba(5,4,7,${forca * 0.62})`); r.addColorStop(1, `rgba(5,4,7,${forca})`); g.fillStyle = r; g.fillRect(0, 0, w, w); }, { repetir: false }) }));
    m.rotation.x = -Math.PI / 2; m.position.y = 0.03; m.userData.semTraco = true; m.renderOrder = 2; m.castShadow = false; return m;
  };

  // POUSAR: põe o objeto com a BASE (o ponto mais baixo da caixa dele) em y, e o centro em x/z. Use no lugar de
  // position.set para tudo que fica em pé no chão ou em cima de um móvel: painel() tem o centro no meio da altura,
  // e position.set(x, 0, z) enterra metade dele (quadro-negro, placa, régua, cartaz...). Chame depois de montar o
  // objeto e ANTES de pôr no grupo deslocado (a caixa é medida no espaço do pai do objeto).
  const pousar = (obj, x, y, z) => {
    obj.updateMatrixWorld(true); _caixa.setFromObject(obj);
    const cx = (_caixa.min.x + _caixa.max.x) / 2, cz = (_caixa.min.z + _caixa.max.z) / 2;
    obj.position.x += x - cx; obj.position.y += y - _caixa.min.y; obj.position.z += z - cz;
    return obj;
  };
  return { semFundo, lampada, penumbra, lambri, paredePintada, pousar };
}
