// A história deste vídeo: "Quebrar o passo" (a ponte de Broughton, 1831). Fatos conferidos: 74 soldados do 60º de
// Fuzileiros voltavam de um exercício, cruzaram a ponte pênsil marchando no mesmo passo, acharam graça no balanço,
// um deles assobiou uma marcha, um parafuso de uma das correntes rompeu e o vão caiu no rio. Ninguém morreu. Depois
// disso o exército britânico passou a mandar "quebrar o passo" antes de pontes.
//
// Este arquivo tem três partes, e é tudo que muda de um vídeo para outro:
//   ELENCO  quem aparece (só chapéu, cabelo e roupa mudam; o boneco-base é o mesmo)
//   montar  os cenários 3D, um THREE.Group por nome usado em planos.json › cena
//   PLANOS  a ação de cada plano: função (q, m, qi) chamada a cada quadro; q = quadros desde o início do plano
import { naTela } from './lib/camera.js';

const VERDE = '#2f5a3a';
const soldado = (extra = {}) => ({ roupa: { cor: VERDE, detalhe: 'botoes', cor2: '#d8c36a' }, chapeu: { tipo: 'quepe', cor: '#1c1c22', cor2: '#3f8a4f' }, ...extra });
export const ELENCO = {
  s1: soldado(), s2: soldado({ barba: 'bigode' }), s3: soldado(), s4: soldado(), s5: soldado({ cabelo: { tipo: 'curto', cor: '#7a4a2a' } }), s6: soldado(),
  sargento: soldado({ barba: 'bigode', chapeu: { tipo: 'quepe', cor: '#1c1c22', cor2: '#c93a2e' }, roupa: { cor: VERDE, detalhe: 'faixa', cor2: '#c93a2e' } }),
  menina: { roupa: { cor: '#f0b429' }, cabelo: { tipo: 'rabo', cor: '#5a3418' } },
  pai: { roupa: { cor: '#3f63a6', detalhe: 'macacao', cor2: '#2a3f6e' }, cabelo: { tipo: 'curto', cor: '#3a2a22' } },
};

const L = 5, Y0 = 3;                       // meia-ponte (m) e altura do tabuleiro
const R = {};                              // peças que a ação mexe

export async function montar({ THREE, mundo, formas }) {
  const { toon, metal, contornar, chao, painel, serra, PADRAO, brilho, poeira, arcos, halo } = mundo;
  const { rb, bx, cyl, sph, tubo, canvasTex } = formas;

  // ------------------------------------------------------------------ cenário 1: a ponte pênsil sobre o rio
  const ponte = new THREE.Group();
  const grama = toon('#6f9a3d'), pedra = toon('#b9b1a6'), ferro = toon('#3b3f4a'), terra = toon('#b3925d');
  for (const s of [-1, 1]) {
    const margem = bx(s < 0 ? -70 : L, s < 0 ? -L : 70, -2, Y0, -50, 40, grama); margem.userData.semTraco = true; ponte.add(margem);
    const estrada = bx(s < 0 ? -70 : L, s < 0 ? -L : 70, Y0, Y0 + 0.03, -1.15, 1.15, terra); estrada.userData.semTraco = true; ponte.add(estrada);
    for (const z of [-1.75, 1.75]) ponte.add(rb(0.95, 7.2, 0.95, pedra, s * L, 3.6, z, 0.08));     // pórtico: duas colunas e uma viga
    ponte.add(rb(0.8, 0.55, 4.4, pedra, s * L, 7.0, 0, 0.08));
  }
  const rio = chao('#2f8fe8', 140); rio.position.y = 0.55; ponte.add(rio);
  // o vão: tabuleiro, correntes e pendurais giram juntos em torno da ponta esquerda quando a ponte cai.
  // Tudo que fica ENTRE a câmera e os personagens (lado z > 0) mora no grupo `frente`, que some nos planos fechados:
  // personagem nunca é atravessado por ferragem (nas referências ele está sempre limpo, na frente ou atrás de tudo).
  const vao = new THREE.Group(); vao.position.set(-L, Y0, 0);
  const frente = new THREE.Group(); vao.add(frente);
  const tabuas = canvasTex(512, 512, PADRAO.tabuas('#b9773f')); tabuas.repeat.set(1, 6); tabuas.rotation = Math.PI / 2;
  vao.add(rb(2 * L, 0.3, 2.3, toon(0xffffff, { mapa: tabuas }), L, -0.15, 0, 0.05));
  const curva = x => 4.35 + 2.95 * (x / L) ** 2;
  for (const z of [-1.2, 1.2]) {
    const g = z > 0 ? frente : vao;
    const pts = []; for (let i = 0; i <= 20; i++) { const x = -L + i * L / 10; pts.push([x + L, curva(x) - Y0, z]); }
    g.add(tubo(pts, 0.075, ferro, 80));
    for (let x = -3.75; x <= 3.8; x += 1.25) { const h = curva(x) - Y0; g.add(cyl(0.035, 0.035, h, ferro, x + L, h / 2, z, 10)); }
    g.add(rb(2 * L, 0.09, 0.09, ferro, L, 0.95, z * 0.94, 0.02));           // corrimão
  }
  ponte.add(vao); R.vao = vao; R.frente = frente;
  // estais: da viga de cada pórtico até a ancoragem na margem. O da direita, na frente, é o do parafuso.
  R.estais = {};
  for (const s of [-1, 1]) for (const z of [-1.2, 1.2]) {
    const g = new THREE.Group();
    g.add(tubo([[s * L, 7.3, z], [s * 6.8, 5.4, z], [s * 8.55, 3.55, z]], 0.075, ferro, 24));
    g.add(rb(0.9, 0.7, 0.22, pedra, s * 8.95, 3.35, z - 0.26, 0.04), rb(0.9, 0.7, 0.22, pedra, s * 8.95, 3.35, z + 0.26, 0.04), rb(0.7, 0.5, 0.74, pedra, s * 9.35, 3.25, z, 0.04));
    ponte.add(g); R.estais[(s < 0 ? 'E' : 'D') + (z > 0 ? 'f' : 't')] = g;
  }
  // o objeto-estrela: o parafuso que prende o estai da direita na ancoragem (o único metal polido da cena)
  const parafuso = new THREE.Group(); parafuso.position.set(8.62, 3.55, 1.2);
  const corpo = cyl(0.1, 0.1, 1.0, metal('#d9dbe2'), 0, 0, 0.1, 24); corpo.rotation.x = Math.PI / 2;
  const cabeca = cyl(0.24, 0.24, 0.16, metal('#eef0f5'), 0, 0, 0.62, 6); cabeca.rotation.x = Math.PI / 2;
  parafuso.add(corpo, cabeca); ponte.add(parafuso); R.parafuso = parafuso;
  // placa com o ano na coluna esquerda (texto do mundo: entra no mesmo quadro da cartela)
  const placa = painel(1.5, 0.8, (g, w, h) => {
    g.fillStyle = '#e9dcc0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3a2a22'; g.lineWidth = w * 0.035; g.strokeRect(w * 0.03, h * 0.05, w * 0.94, h * 0.9);
    g.fillStyle = '#3a2a22'; g.font = `700 ${h * 0.62}px Georgia, "Times New Roman", serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1831', w / 2, h * 0.54);
  }, { px: 512 });
  placa.position.set(-L, 4.9, 2.24); ponte.add(placa);
  // árvores e horizonte pintado
  const arvore = (x, z, e = 1) => { const g = new THREE.Group(); g.add(cyl(0.16 * e, 0.22 * e, 1.6 * e, toon('#7a4a2a'), 0, 0.8 * e, 0, 12), sph(1.0 * e, toon('#3f8a4f'), 0, 2.3 * e, 0, 20), sph(0.7 * e, toon('#4c9a58'), 0.5 * e, 3.0 * e, 0.2, 20)); g.position.set(x, Y0, z); return g; };
  for (const [x, z, e] of [[-9, -6, 1.3], [-13, -11, 1.6], [9, -7, 1.2], [12.5, -12, 1.7], [-17, -4, 1.1], [16, -3, 1.3], [-11.5, -3.2, 1.0], [10.5, -3.5, 0.9]]) ponte.add(arvore(x, z, e));
  const fundo = painel(170, 30, serra(['#9fb7d9', '#7f9cc6', '#5f86a8']), { px: 2048 }); fundo.position.set(0, 0, -48); ponte.add(fundo);
  R.brilho = brilho(); ponte.add(R.brilho); R.px = [8.62, 3.55, 1.2]; R.brilho.visible = false;
  R.agua = poeira(9, '#e4f4ff'); R.agua.position.set(3.6, 0.7, 0); ponte.add(R.agua);
  R.arcos = arcos(); ponte.add(R.arcos);
  contornar(ponte, 3);

  // ------------------------------------------------------------------ cenário 2: o parquinho (a analogia, em cor oposta)
  const parq = new THREE.Group();
  parq.add(chao('#7fae45', 160, { desenhar: PADRAO.grama('#7fae45'), rep: 26 }));
  const madeira = toon('#c98a4a'), corda = toon('#e9dcc0');
  // o balanço pende do galho de uma árvore: nada de armação entre a câmera e a criança (personagem sempre limpo)
  parq.add(cyl(0.42, 0.55, 4.6, toon('#7a4a2a'), 0.9, 2.3, -2.6, 14));
  parq.add(tubo([[0.9, 3.9, -2.6], [0.3, 3.45, -1.2], [0, 3.3, -0.2], [0, 3.3, 0.75]], 0.13, toon('#7a4a2a'), 24));
  for (const [x, y, z, r] of [[0.9, 6.2, -2.6, 2.3], [-0.9, 5.6, -2.2, 1.6], [2.6, 5.5, -2.9, 1.7], [0.6, 7.6, -2.8, 1.5]]) parq.add(sph(r, toon(y > 6 ? '#4c9a58' : '#3f8a4f'), x, y, z, 22));
  const balanco = new THREE.Group(); balanco.position.set(0, 3.3, 0);
  for (const z of [-0.32, 0.32]) balanco.add(cyl(0.028, 0.028, 2.4, corda, 0, -1.2, z, 8));
  balanco.add(rb(0.34, 0.07, 0.8, toon('#d9483a'), 0, -2.4, 0, 0.02));
  parq.add(balanco); R.balanco = balanco;
  for (let i = -9; i <= 9; i++) parq.add(rb(0.16, 1.1, 0.08, toon('#f1e6cf'), i * 0.8, 0.55, -4.2, 0.03));
  parq.add(rb(15, 0.12, 0.06, toon('#f1e6cf'), 0, 0.8, -4.15, 0.02));
  parq.add(arvore(-5.2, -6.5 , 1.7).translateY(-Y0), arvore(4.6, -7.5, 2.0).translateY(-Y0));
  const sol = halo(0xfff0b0, 16); sol.position.set(7, 15, -40); parq.add(sol);
  const fundo2 = painel(170, 26, serra(['#f0a58a', '#d98478', '#b7636f'], 5), { px: 2048 }); fundo2.position.set(0, 0, -46); parq.add(fundo2);
  contornar(parq, 3);

  return { ponte, parquinho: parq };
}

// ------------------------------------------------------------------------------------------- ajudantes da ação
const ss = (x, a, b) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const G = Math.PI / 180;

// põe o vão no estado pedido e devolve a altura do tabuleiro em x
function ponte(balanco = 0, quedaGraus = 0) {
  R.vao.position.y = Y0 + balanco; R.vao.rotation.z = -quedaGraus * G + balanco * 0.012;
  return x => Math.abs(x) <= L ? Y0 + balanco + (x + L) * Math.tan(R.vao.rotation.z) : Y0;
}
// a tropa: 6 soldados em 2 filas. `fase` = ciclo do passo 0..1 igual para todos (ou `fora: true` = cada um no seu)
function tropa(m, q, { x, y, fase = null, fora = false, expr = 'neutro', exprs = {}, extra = {}, graus = 0 }) {
  for (let i = 0; i < 6; i++) {
    const fila = i >> 1, col = i % 2, xi = x - fila * 1.15 - col * 0.38, zi = col ? -0.55 : 0.45;
    const p = fora ? ((q / (15 + i * 2.3) + i * 0.37) % 1) : fase;
    m.ator('s' + (i + 1), { x: xi, y: y(xi), z: zi, vira: 1, passo: p, expr: exprs[i] || expr, gira: -graus, parado: fase != null || fora, pulo: p == null ? 0 : Math.abs(Math.sin(p * 6.2832)) * 0.05, ...(extra[i] || {}), ...(extra.todos || {}) });
  }
}
// estado-base da ponte a cada quadro: parafuso no lugar, estais inteiros, efeitos apagados. `aberta` = plano fechado:
// some com a ferragem que ficaria entre a câmera e os personagens.
function base(aberta = false) {
  R.parafuso.position.set(...R.px); R.parafuso.rotation.set(0, 0, 0); R.parafuso.visible = true;
  R.frente.visible = !aberta; R.estais.Ef.visible = !aberta; R.estais.Df.visible = true;
  R.arcos.visible = false; R.brilho.visible = false; R.agua.visible = false;
}

// ------------------------------------------------------------------------------------------- a ação de cada plano
export const PLANOS = {
  // GANCHO (0 a 4,9 s): o mecanismo inteiro em miniatura, sem explicar. Botas no passo → a ponte balança → cai.
  p01(q, m) {
    base(q < 26);
    const amp = 0.05 + 0.2 * ss(q, 10, 50), queda = 34 * Math.pow(ss(q, 54, 86), 1.6);
    const y = ponte(amp * Math.sin(q / 16 * 6.2832) * (1 - ss(q, 54, 70)), queda);
    if (q > 52) { const u = q - 52; R.parafuso.position.set(R.px[0] + u * 0.03, R.px[1] + u * 0.07 - u * u * 0.004, R.px[2] + u * 0.1); R.estais.Df.visible = false; }
    const caindo = q > 56;
    tropa(m, q, { x: 0.1 + (caindo ? (q - 56) * 0.03 : 0), y, fase: caindo ? 0.25 : (q / 16) % 1, graus: queda, expr: caindo ? 'grito' : 'neutro', extra: caindo ? { todos: { bracoE: 'cima', bracoD: 'cima' } } : {} });
    if (q < 30) { R.arcos.position.set(-0.2, Y0 + 0.06, 0.62); m.mundo.soltarArcos(R.arcos, q, Math.floor(q / 8) * 8, 8, 0.8); }
    R.brilho.position.set(R.px[0], R.px[1], R.px[2] + 0.6); m.mundo.pulsarBrilho(R.brilho, q, 46, 12, 2.4);
    m.mundo.soltarPoeira(R.agua, q, 84, 30, 2.6);
  },
  // CONTEXTO: a placa do ano → a tropa marchando na estrada → a ponte começa a balançar junto
  p02(q, m) {
    base(q < 166);
    const amp = 0.22 * ss(q, 172, 250), y = ponte(amp * Math.sin(q / 16 * 6.2832));
    const x = q < 170 ? -8.3 + (q - 80) * 0.036 : -4.8 + (q - 178) * 0.036;
    tropa(m, q, { x, y, fase: (q / 16) % 1 });
  },
  // DEBOCHE e TEIMOSIA: acham graça → um assobia → pisam mais forte (a ponte responde)
  p03(q, m) {
    base(true);
    const forte = ss(q, 92, 110), amp = 0.2 + 0.22 * forte, y = ponte(amp * Math.sin(q / 16 * 6.2832));
    const x = -1.2 + q * 0.03, assobia = q >= 50 && q < 96;
    tropa(m, q, { x, y, fase: (q / 16) % 1, expr: 'sorridente', exprs: { 0: assobia ? 'pensando' : (forte > 0.5 ? 'convencido' : 'riso'), 1: 'riso', 3: 'feliz' },
      extra: { 0: assobia ? { olhar: [0.5, -0.3] } : {}, todos: forte > 0.5 ? { pulo: Math.abs(Math.sin(q / 16 * 6.2832)) * 0.13 } : {} } });
    if (q >= 98) { R.arcos.position.set(x - 0.45, y(x) + 0.06, 0.62); m.mundo.soltarArcos(R.arcos, q, Math.floor(q / 8) * 8, 8, 1.1); }
  },
  // VIRADA e CLÍMAX: o parafuso treme, estoura, e o vão inteiro despenca no rio
  p04(q, m) {
    base(false);
    const queda = 38 * Math.pow(ss(q, 74, 100), 1.5), amp = 0.4 * (1 - ss(q, 20, 30)) * (1 - ss(q, 70, 80));
    const y = ponte(amp * Math.sin(q / 16 * 6.2832), queda);
    if (q < 24) R.parafuso.position.z = R.px[2] + 0.07 * ss(q, 0, 22) + Math.sin(q * 2.4) * 0.014 * ss(q, 2, 20);     // vai saindo aos trancos
    else { const u = q - 24; R.parafuso.position.set(R.px[0] + u * 0.02, R.px[1] + u * 0.05 - u * u * 0.0035, R.px[2] + 0.07 + u * 0.12); R.parafuso.rotation.set(u * 0.5, 0, u * 0.3); R.parafuso.visible = u < 60; R.estais.Df.visible = false; }
    R.brilho.position.set(R.px[0] + 0.15, R.px[1] + 0.15, R.px[2] + 0.85); m.mundo.pulsarBrilho(R.brilho, q, 5, 10, 0.7); if (q >= 20) m.mundo.pulsarBrilho(R.brilho, q, 22, 9, 1.7);
    R.arcos.position.set(R.px[0], R.px[1], R.px[2] + 0.5); m.mundo.soltarArcos(R.arcos, q, 24, 16, 1.5);
    const caindo = q > 76;
    tropa(m, q, { x: 2.6 + (caindo ? (q - 76) * 0.035 : 0), y, fase: caindo ? 0.25 : (q / 16) % 1, graus: queda, expr: q > 26 ? (caindo ? 'grito' : 'surpreso') : 'riso', extra: caindo ? { todos: { bracoE: 'cima', bracoD: 'cima' } } : {} });
    m.mundo.soltarPoeira(R.agua, q, 92, 30, 2.8);
  },
  // MECANISMO: a analogia doméstica. Empurrão fraco, sempre na hora certa, e a menina vai lá em cima.
  p05(q, m) {
    const P = 44, empurra = [22, 66, 110, 154];            // o empurrão cai sempre no ponto mais atrás do balanço
    let A = 12; for (const e of empurra) A += 15 * ss(q, e - 2, e + 9);
    const th = A * Math.sin((q + 11) / P * 6.2832) * G;
    R.balanco.rotation.z = th;
    const r = 2.4 + 0.29, alto = A > 55 && th > 0.6;
    m.ator('menina', { x: Math.sin(th) * r, y: 3.3 - Math.cos(th) * r, z: 0.05, escala: 0.7, sentado: true, vira: 1, gira: th / G, parado: true, sombra: 0,
      expr: alto ? 'grito' : (A > 30 ? 'sorridente' : 'feliz'), bracoE: 'cima', bracoD: alto ? 'cima' : 'acena' });
    const perto = empurra.some(e => q > e - 6 && q < e + 6);
    m.ator('pai', { x: -Math.sin(Math.min(A, 80) * G) * r - 0.85, z: 0, vira: 1, expr: A > 55 ? 'surpreso' : 'feliz', bracoD: perto ? 'empurra' : 'frente', bracoE: 'solto', olhar: [0.5, A > 55 ? -0.5 : 0] });
  },
  // PAYOFF: a ordem. O sargento para a tropa antes da ponte.
  p06(q, m) {
    base(true);
    const y = ponte(0, 0), chega = ss(q, 0, 40);
    tropa(m, q, { x: -9.3 + chega * 1.3, y, fase: chega < 1 ? (q / 16) % 1 : null, expr: chega < 1 ? 'neutro' : 'atento' });
    const fala = q >= 112 && q < 140;
    m.ator('sargento', { x: -6.3, y: Y0, z: 0.3, vira: -1, expr: fala ? 'bravo' : 'desconfiado', bracoD: 'para', bracoE: 'cintura', fala: fala ? [0.9, 0.3, 0.65, 0.15][Math.floor(q / 3) % 4] : 0 });
  },
  // ÚLTIMA IMAGEM: cada um no seu passo, a ponte parada. Fim seco na última palavra.
  p07(q, m) {
    base(false);
    const y = ponte(0, 0);
    tropa(m, q, { x: -0.6 + q * 0.03, y, fora: true, expr: 'entediado' });
  },
};

// a câmera acompanha a tropa nos closes do plano 3 (o motor soma este deslocamento ao alvo da câmera e ao foco)
export const SEGUE = { p03: q => [q * 0.03, 0, 0] };

// desenho 2D por cima do quadro: as notas do assobio (efeito gráfico raro, só neste momento)
export function sobre(ctx, f, m) {
  const p = m.plano; if (!p || p.id !== 'p03') return;
  const q = f - p.f0; if (q < 54 || q > 96) return;
  const x0 = -1.2 + q * 0.03;
  for (let i = 0; i < 3; i++) {
    const u = ((q - 54) / 26 + i * 0.33) % 1, pt = naTela(m.camera, m.W, m.H, [x0 + 0.5 + u * 0.55, Y0 + 1.55 + u * 0.7, 0.45]);
    const s = m.W / 1080 * (62 + u * 30); ctx.save(); ctx.globalAlpha = u < 0.75 ? 1 : (1 - u) / 0.25; ctx.translate(pt.x + Math.sin(u * 9 + i) * 14, pt.y); ctx.rotate(-0.25);
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#1d1622'; ctx.lineWidth = s * 0.2; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.ellipse(0, 0, s * 0.42, s * 0.32, -0.4, 0, 7); ctx.moveTo(s * 0.36, -s * 0.05); ctx.lineTo(s * 0.36, -s * 1.25); ctx.lineTo(s * 0.9, -s * 1.0);
    ctx.stroke(); ctx.fill(); ctx.lineWidth = s * 0.09; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.moveTo(s * 0.36, -s * 0.05); ctx.lineTo(s * 0.36, -s * 1.25); ctx.lineTo(s * 0.9, -s * 1.0); ctx.stroke();
    ctx.restore();
  }
}
