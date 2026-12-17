// O motor do short animado. Você NÃO edita este arquivo: a história mora em src/historia.js (cenários, elenco e a
// ação de cada plano) e o tempo mora em planos.json (planos, câmera, transições e cartelas da legenda).
//
// A regra que sustenta tudo: renderAt(t) recalcula o quadro INTEIRO para o instante t. Nada de relógio, nada de
// "+=" entre quadros, nada de sorteio sem semente. Qualquer quadro sai sozinho, fora de ordem, sempre igual.
import * as THREE from 'three';
import { criarCamera, aplicarCamera, cameraDeTexto, naTela } from './lib/camera.js';
import { criarPipeline } from './lib/pos.js';
import { carregarFontes } from './lib/texto.js';
import { criarElenco, vida, medidas, EXPR, EXPR_PT, BRACO } from './lib/boneco.js';
import * as mundo from './lib/mundo.js';
import * as formas from './lib/formas.js';
import * as tempo from './lib/tempo.js';
import { prepararPlanos, cameraDoPlano, emCena, cartelaEm, momentos, criarRelogio } from './lib/planos.js';
import { desenharLegenda, LEGENDA } from './lib/legenda.js';
import * as historia from './historia.js';

// ---------------------------------------------------------------- formato e qualidade (o render.mjs manda pela URL)
const qs = new URLSearchParams(location.search);
const W = Number(qs.get('w') || 1080), H = Number(qs.get('h') || 1920), FPS = Number(qs.get('fps') || 30);
const RASCUNHO = qs.get('q') === 'rascunho';
const SEM_LEGENDA = qs.has('semlegenda') || qs.has('semLegenda');

const DOC = prepararPlanos(await (await fetch('/planos.json', { cache: 'no-store' })).json());
if (DOC.fps !== FPS) console.error(`[cena] planos.json está em ${DOC.fps} fps e motion.json em ${FPS}: iguale os dois.`);

// ---------------------------------------------------------------- cena
const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
const luzes = mundo.montarLuzes(scene);
const camera = criarCamera(W, H, { perto: 0.05, longe: 600 });
const elenco = criarElenco(scene);
const atores = {};
for (const [nome, visual] of Object.entries(historia.ELENCO || {})) atores[nome] = elenco.novo(nome, visual);
const sementes = Object.fromEntries(Object.keys(atores).map((n, i) => [n, i * 3 + 1]));

// os cenários: historia.montar devolve { nome: THREE.Group }. Só o cenário do plano atual fica visível.
// a fonte da legenda carrega ANTES de montar(): texto pintado em textura dentro de montar() precisa dela pronta
const pesoArq = `/node_modules/@fontsource/montserrat/files/montserrat-latin-900-normal.woff2`;
await carregarFontes([{ familia: 'Montserrat', peso: 900, url: pesoArq }]);
const kit = { THREE, mundo, formas, tempo, scene, W, H, FPS };
const cenas = await historia.montar(kit);
for (const [nome, g] of Object.entries(cenas)) { g.name = nome; g.visible = false; scene.add(g); }
mundo.ajustarTraco(W, H);

const camInspecao = qs.get('cam') ? cameraDeTexto(qs.get('cam')) : null;
const ACOES = historia.PLANOS || {}, SEGUE = historia.SEGUE || {};
const AJUSTE = qs.get('semAjuste') ? {} : (historia.AJUSTE || {});     // correção de câmera medida na referência (?semAjuste=1 desliga, para medir de novo)
const faltas = new Set();
// relógio da ação: com "relogio" no planos.json (voz trocada depois da animação pronta, ferramentas/trocar_voz.py), a câmera e
// a legenda andam na voz nova e a ação, o SEGUE, o AJUSTE e o historia.sobre continuam escritos nos quadros da voz antiga
const RELOGIO = DOC.relogio ? criarRelogio(DOC.relogio) : null;
const qAcao = (p, q) => RELOGIO ? RELOGIO(p.f0 + q) - (p.f0_antigo ?? p.f0) : q;

// contexto entregue à ação de cada plano
let _t = 0, _plano = null;
const M = {
  THREE, mundo, tempo, cenas, camera, W, H, FPS,
  get plano() { return _plano; },
  // a ação pode mexer na imagem do quadro (a luz esfria, o quadro escurece): m.imagem({ exposicao: 0.8, tinta: [0.8, 0.85, 1.2] })
  imagem(o) { Object.assign(pipe.opcoes, o); },
  // e na tinta que mergulha o elenco na luz da cena (o rosto fica azulado no escuro, quente perto do fogo)
  elenco(cor) { elenco.tinta(cor); },
  atores,
  // põe um personagem em cena. Soma a "vida" (piscada, balanço em degraus) a menos que parado: true.
  ator(nome, pose = {}) {
    const a = atores[nome]; if (!a) { if (!faltas.has(nome)) { faltas.add(nome); console.error(`[cena] personagem "${nome}" não está em ELENCO`); } return null; }
    const v = pose.parado ? {} : vida(_t, sementes[nome], { fps: FPS });
    a.pose({ ...v, ...pose, gira: (v.gira || 0) + (pose.gira || 0), inclina: (v.inclina || 0) + (pose.inclina || 0), pulo: (v.pulo || 0) + (pose.pulo || 0), pisca: pose.pisca ?? v.pisca }, camera);
    return a;
  },
};

function estadoDoPlano(p, t) {
  _t = t; _plano = p;
  const f = t * FPS, q = f - p.f0;
  for (const [nome, g] of Object.entries(cenas)) g.visible = nome === p.cena;
  if (!cenas[p.cena] && !faltas.has('cena:' + p.cena)) { faltas.add('cena:' + p.cena); console.error(`[cena] plano ${p.id}: cenário "${p.cena}" não existe em montar()`); }
  let cam = camInspecao || cameraDoPlano(p, q, FPS);
  const qa = qAcao(p, q);
  const d = !camInspecao && SEGUE[p.id] ? SEGUE[p.id](qa) : null;       // a câmera acompanha quem anda (historia.SEGUE)
  if (d) { const a = cam.alvo || [0, 0, 0]; cam = { ...cam, alvo: [a[0] + d[0], a[1] + d[1], a[2] + d[2]], dist: cam.dist * (d[3] ?? 1) }; }   // d[3] (opcional) multiplica a distância: zoom contínuo
  const aj = !camInspecao && AJUSTE[p.id] ? AJUSTE[p.id](qa) : null;   // [fator, sx, sy]: aproxima/afasta e desloca o quadro em frações da tela
  if (aj) {
    const dist = cam.dist * aj[0], vh = 2 * dist * Math.tan((cam.fov ?? 30) * Math.PI / 360), vw = vh * W / H, az = (cam.az || 0) * Math.PI / 180, el = (cam.el || 0) * Math.PI / 180, a = cam.alvo || [0, 0, 0], dx = -aj[1] * vw;
    cam = { ...cam, dist, alvo: [a[0] + dx * Math.cos(az), a[1] + aj[2] * vh / Math.cos(el), a[2] - dx * Math.sin(az)] };
  }
  const L = luzes.aplicar(p.luz || 'dia', cam.alvo || [0, 0, 0], p.luzTroca || {});
  elenco.tinta(L.elenco);
  elenco.esconderTodos();
  aplicarCamera(camera, W, H, cam);
  const acao = ACOES[p.id];
  if (acao) acao(qa, M, Math.round(RELOGIO ? qAcao(p, Math.round(q)) : q));       // o 3º argumento é o quadro INTEIRO: estados discretos (expressão, piscada) não podem mudar no meio do borrão de movimento
  else if (!faltas.has('acao:' + p.id)) { faltas.add('acao:' + p.id); console.log(`[cena] plano ${p.id} ainda sem ação em historia.js`); }
  scene.updateMatrixWorld(true);
}

// ---------------------------------------------------------------- render: plano único ou fusão de dois
// obturador 0: o original não tem desfoque de movimento (q186: a cabeça anda 26 px por quadro e sai nítida); os subquadros
// continuam só para o serrilhado e a profundidade de campo
const pipe = criarPipeline(renderer, W, H, { fps: FPS, sub: RASCUNHO ? 3 : 12, obturador: Number(qs.get('obturador') ?? 0), tom: 'neutro' });
const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; const tctx = tmp.getContext('2d');

function ajustarImagem(p, t) {
  const L = { ...(mundo.LUZ[p.luz] || mundo.LUZ.dia), ...(p.luzTroca || {}) };
  // TODAS as opções de imagem voltam ao padrão a cada plano (senão um plano herda o brilho/grão do anterior e o quadro passa a
  // depender da ordem do render)
  Object.assign(pipe.opcoes, { exposicao: 1, contraste: 1, pivo: 0.42, saturacao: 1, piso: 0, teto: 1, vinheta: 0, grao: 0, brilho: 0, brilhoLimiar: 0.55, brilhoRaio: 1, tom: 'neutro', tinta: [1, 1, 1], ...L.pos, ...(p.imagem || {}) });
  const d = SEGUE[p.id] ? SEGUE[p.id](qAcao(p, t * FPS - p.f0)) : [0, 0, 0];
  pipe.opcoes.foco = p.foco && !RASCUNHO ? { alvo: p.foco.alvo.map((v, i) => v + d[i]), abertura: p.foco.abertura ?? 0.05 } : null;
  if (p.foco && !RASCUNHO) pipe.opcoes.sub = Math.max(pipe.opcoes.sub, 20);
}
function umPlano(p, t, sobre) {
  pipe.opcoes.sub = RASCUNHO ? 3 : 12;
  ajustarImagem(p, t);
  pipe.render(t, { estado: ts => estadoDoPlano(p, ts), scene, camera, porSubquadro: (i, n) => luzes.subquadro(i, n), sobre });
}
function legenda(ctx, t) {
  const f = Math.floor(t * FPS + 0.005);   // folga: tempos impressos com 4 casas (0,0333 s) caem no quadro certo
  if (historia.sobre) historia.sobre(ctx, RELOGIO ? RELOGIO(f) : f, M);   // com relógio, f vem fracionário: compare com < e >, não com ===
  if (SEM_LEGENDA) return;
  const c = cartelaEm(DOC.cartelas, f);
  if (c) desenharLegenda(ctx, W, H, c.txt, { ...LEGENDA, ...(DOC.legenda || {}) });
}
function renderAt(t) {
  const { a, b, k } = emCena(DOC.planos, t * FPS);
  if (!b || k <= 0) { umPlano(a, t, legenda); return t; }
  if (k >= 1) { umPlano(b, t, legenda); return t; }
  // fusão: o plano que sai e o que entra continuam andando; no meio, um leve clarão (fusão aditiva)
  umPlano(a, t, null);
  tctx.globalAlpha = 1; tctx.clearRect(0, 0, W, H); tctx.drawImage(pipe.tela, 0, 0);
  const s = k * k * (3 - 2 * k);
  umPlano(b, t, (ctx, tt) => {
    ctx.globalAlpha = 1 - s; ctx.drawImage(tmp, 0, 0);
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.14 * Math.sin(Math.PI * k); ctx.drawImage(tmp, 0, 0);
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    // clarão: salto de tempo ou de lugar. O branco quente cobre a troca (pico de 85 % no meio) e a luz da cena nova já
    // nasce dele; continua sendo uma fusão por baixo, sem corte seco
    if (b.entrada.tipo === 'clarao') { ctx.fillStyle = '#fff6e6'; ctx.globalAlpha = 0.85 * Math.pow(Math.sin(Math.PI * k), 0.7); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
    legenda(ctx, tt);
  });
  return t;
}

// ---------------------------------------------------------------- ficha do personagem (node render.mjs ficha [nome])
// Antes de pôr um personagem novo nas cenas: o corpo inteiro com régua em metros (topo, rosto, queixo, mãos), o close
// com a câmera sugerida e as faixas do quadro (rosto 40-60 %, legenda 68-73 %), cada expressão em close e cada braço
// do catálogo, sob a luz do 1º plano do filme. Os números impressos viram a câmera dos planos: nada de adivinhar.
const fundoFicha = new THREE.Group(); fundoFicha.add(mundo.chao('#5f5a54', 30)); fundoFicha.visible = false; scene.add(fundoFicha);
function paineisFicha(nome) {
  if (!atores[nome]) throw new Error(`ficha: "${nome}" não está em ELENCO (${Object.keys(atores).join(', ') || 'vazio'})`);
  const v = historia.ELENCO[nome], md = medidas(v), pt = v.cabelo?.tipo === 'capacete';
  const corpo = { az: 0, el: 6, dist: Math.round((md.topo + 0.45) / 0.8 / (2 * Math.tan(15 * Math.PI / 180)) * 10) / 10, alvo: [0, Math.round(md.topo * 0.5 * 100) / 100, 0], fov: 30 };
  const close = { az: 0, el: 4, dist: 3.1, alvo: [0, Math.round((md.rosto - 0.05) * 100) / 100, 0], fov: 30 };      // centro da cabeça a ~47 % da altura (regra: 40 a 60 %)
  return [
    { rot: 'corpo inteiro · régua', cam: corpo, pose: {}, regua: true },
    { rot: 'close sugerido', cam: close, pose: {}, faixas: true },
    ...Object.keys(pt ? EXPR_PT : EXPR).map(e => ({ rot: 'expr: ' + e, cam: close, pose: { expr: e } })),
    ...Object.keys(BRACO).map(b => ({ rot: 'braço: ' + b, cam: corpo, pose: { bracoD: b } })),
    { rot: 'vira: -1', cam: corpo, pose: { vira: -1, bracoD: 'aponta' } },
  ].map(p => ({ ...p, medidas: md, corpo, close }));
}
function renderFicha(nome, k) {
  const a = atores[nome]; if (!a) throw new Error(`ficha: "${nome}" não está em ELENCO (${Object.keys(atores).join(', ')})`);
  const pn = paineisFicha(nome)[k], P0 = DOC.planos[0] || {};
  ajustarImagem({ ...P0, foco: null }, 0);
  const estado = () => {
    for (const g of Object.values(cenas)) g.visible = false;
    fundoFicha.visible = true;
    const L = luzes.aplicar(P0.luz || 'dia', pn.cam.alvo, P0.luzTroca || {}); elenco.tinta(L.elenco);
    elenco.esconderTodos(); aplicarCamera(camera, W, H, pn.cam);
    a.pose({ x: 0, z: 0, expr: 'neutro', bracoE: 'solto', bracoD: 'solto', ...pn.pose }, camera);
    scene.updateMatrixWorld(true);
  };
  const sobre = ctx => {
    const u = W / 540, linha = (y, txt, cor) => {
      const p = naTela(camera, W, H, [0, y, 0]); ctx.strokeStyle = cor; ctx.fillStyle = cor; ctx.lineWidth = 2 * u;
      ctx.beginPath(); ctx.moveTo(W * 0.12, p.y); ctx.lineTo(W * 0.88, p.y); ctx.stroke(); ctx.font = `700 ${15 * u}px Montserrat, sans-serif`; ctx.textAlign = 'left'; ctx.fillText(txt, W * 0.04, p.y - 5 * u);
    };
    if (pn.regua) {
      const marcas = [pn.medidas.topo, pn.medidas.rosto, pn.medidas.queixo];
      for (let y = 0; y <= pn.medidas.topo + 0.3; y += 0.5) if (marcas.every(v => Math.abs(v - y) > 0.08)) linha(y, `${y.toFixed(1)} m`, 'rgba(255,255,255,.35)');
      linha(pn.medidas.topo, `topo ${pn.medidas.topo.toFixed(2)}`, '#ffd34d'); linha(pn.medidas.rosto, `rosto ${pn.medidas.rosto.toFixed(2)}`, '#7fe0ff');
      linha(pn.medidas.queixo, `queixo ${pn.medidas.queixo.toFixed(2)}`, '#7fe0ff'); linha(a.maoMundo('d')[1], `mão ${a.maoMundo('d')[1].toFixed(2)}`, '#ff9a7a');
    }
    if (pn.faixas) {
      ctx.fillStyle = 'rgba(127,224,255,.16)'; ctx.fillRect(0, H * 0.4, W, H * 0.2);
      ctx.fillStyle = 'rgba(255,90,90,.22)'; ctx.fillRect(0, H * 0.68, W, H * 0.05);
      ctx.fillStyle = '#fff'; ctx.font = `700 ${14 * u}px Montserrat, sans-serif`; ctx.textAlign = 'right';
      ctx.fillText('rosto 40-60 %', W * 0.97, H * 0.4 + 18 * u); ctx.fillText('legenda 68-73 %', W * 0.97, H * 0.68 + 18 * u);
    }
    ctx.fillStyle = 'rgba(10,8,14,.78)'; ctx.fillRect(0, 0, W, 44 * u); ctx.fillStyle = '#fff'; ctx.textAlign = 'left';
    ctx.font = `800 ${22 * u}px Montserrat, sans-serif`; ctx.fillText(pn.rot, 14 * u, 30 * u);
  };
  pipe.opcoes.sub = 3;
  pipe.render(0, { estado, scene, camera, porSubquadro: (i, n) => luzes.subquadro(i, n), sobre });
  fundoFicha.visible = false;
}
window.fichaPaineis = nome => paineisFicha(nome).map(p => ({ rot: p.rot, medidas: p.medidas, corpo: p.corpo, close: p.close }));
window.renderFicha = renderFicha;
window.ELENCO_NOMES = Object.keys(atores);

// ---------------------------------------------------------------- contrato com o render.mjs
window.renderAt = renderAt;
window.grab = pipe.grab;
window.DURATION = DOC.frames / FPS;
window.FPS = FPS;
window.KEYS = momentos(DOC);
window.SHOTS = DOC.planos.map(p => p.f0 / FPS);
window.FALTAM = [];
const gl = renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info');
window.gpuInfo = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'placa desconhecida';

await renderer.compileAsync(scene, camera).catch(() => {});
// no navegador: ?t=2.5 mostra um instante · ?f=75 mostra um quadro · ?toca toca em laço
if (qs.has('t')) renderAt(Number(qs.get('t')));
else if (qs.has('f')) renderAt(Number(qs.get('f')) / FPS);
else if (qs.has('toca')) { const t0 = performance.now(); (function laco() { renderAt(((performance.now() - t0) / 1000) % window.DURATION); requestAnimationFrame(laco); })(); }
else renderAt(0);
window.ready = true;
