// Motor do documentário no estilo de referência. NÃO edite por vídeo: o vídeo mora em roteiro.json.
// Regra: renderAt(t) recalcula o quadro inteiro para o instante t (nada de relógio, nada acumulado entre quadros).
import * as THREE from 'three';
import { criarPos } from './lib/pos.js';
import { carregarFontes } from './lib/texto.js';
import * as basicos from './planos/basicos.js';
import * as telas from './planos/telas.js';
import * as plexo from './planos/plexo.js';

const TIPOS = { ...basicos, ...telas, ...plexo };
const qs = new URLSearchParams(location.search);
const W = Number(qs.get('w') || 1920), H = Number(qs.get('h') || 1080), FPS = Number(qs.get('fps') || 25);
THREE.ColorManagement.enabled = false;

const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H, false); renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
document.body.appendChild(renderer.domElement);

const DOC = await (await fetch('/' + (qs.get('roteiro') || 'roteiro.json'), { cache: 'no-store' })).json();   // ?roteiro=outro.json troca o vídeo sem mexer no padrão
await carregarFontes();
const pos = criarPos(renderer, W, H);
const ctx = { THREE, renderer, W, H, FPS, pos, DOC };

// todo corte e toda transição caem na grade de quadros: com 'de' entre dois quadros, o Math.round dos tipos decide o
// arredondamento pelo erro de ponto flutuante e o plano repete e pula quadros (crítico do teste da Embraer, D3)
const grade = x => Math.round(x * FPS) / FPS;
for (const p of DOC.planos) { p.de = grade(p.de); p.ate = grade(p.ate); }
for (const tr of DOC.transicoes || []) tr.t = grade(tr.t);
const planos = [];
for (const p of DOC.planos) {
  const fab = TIPOS[p.tipo];
  if (!fab) { console.error(`[cena] tipo de plano desconhecido: ${p.tipo}`); continue; }
  planos.push({ ...p, obj: await fab(ctx, p) });
}
const rtA = pos.novoRT(), rtB = pos.novoRT(), rtFA = pos.novoRT(), rtFB = pos.novoRT(), rtSA = pos.novoRT(), rtSB = pos.novoRT();
const corLimpa = new THREE.Color();
// camada de sobreposição do plano (transparente), desenhada por cima da gradação
function sobre(pl, t, alvo) {
  if (!pl.obj.sobre) return null;
  renderer.getClearColor(corLimpa); const a = renderer.getClearAlpha();
  renderer.setClearColor(0x000000, 0); renderer.setRenderTarget(alvo); renderer.clear(); renderer.setClearColor(corLimpa, a);
  renderer.autoClear = false; pl.obj.sobre(t - pl.de - (pl.atraso || 0), alvo); renderer.autoClear = true;
  return alvo.texture;
}
const trans = DOC.transicoes || [];
// transição com luz filmada (camada extraída da referência): seq { pasta, n, k0 } → m0001.png…, l0001.png…
for (const tr of trans) if (tr.seq) {
  const carregar = async (pref) => Promise.all(Array.from({ length: tr.seq.n }, async (_, i) => {
    const im = await new Promise((ok, erro) => { const x = new Image(); x.onload = () => ok(x); x.onerror = erro; x.src = `${tr.seq.pasta}/${pref}${String(i + 1).padStart(4, '0')}.png`; });
    const tx = new THREE.Texture(im); tx.colorSpace = THREE.NoColorSpace; tx.needsUpdate = true; return tx; }));
  tr.luz = { m: await carregar('m'), l: await carregar('a'), k0: tr.seq.k0 };
}

const planoEm = t => planos.find(p => t >= p.de - 1e-6 && t < p.ate - 1e-6) || planos[planos.length - 1];
const ACAB = { grao: .03, linhas: 0, periodo: 19, vinheta: .35, vinhetaRaio: .75, borda: 0, ca: .0015, contraste: 1, saturacao: 1, brilho: 0, tinta: [1, 1, 1] };
const acab = pl => ({ ...ACAB, ...(DOC.acabamento || {}), ...(pl.obj.acabamento || {}), ...(pl.acabamento || {}) });

// "atraso": o relógio interno do plano só começa depois de x s (o plano já aparece por baixo de uma transição)
function desenhar(pl, t, alvo) { pl.obj.desenhar(t - pl.de - (pl.atraso || 0), alvo); }

// Cada plano sai com o PRÓPRIO acabamento; a transição mistura os dois planos já acabados (brancos puros por cima da vinheta).
function renderAt(t) {
  const f = Math.round(t * FPS); t = f / FPS;
  const tr = trans.find(x => t >= x.t - x.antes - 1e-6 && t < x.t + x.depois - 1e-6);
  if (tr) {
    const A = planoEm(tr.t - 0.5 / FPS), B = planoEm(tr.t + 1e-4);
    desenhar(A, t, rtA); pos.finalizar(rtA.texture, f, acab(A), rtFA, sobre(A, t, rtSA));
    desenhar(B, t, rtB); pos.finalizar(rtB.texture, f, acab(B), rtFB, sobre(B, t, rtSB));
    pos.transicao(tr, t, rtFA.texture, rtFB.texture, null, FPS);
  } else { const pl = planoEm(t); desenhar(pl, t, rtA); pos.finalizar(rtA.texture, f, acab(pl), null, sobre(pl, t, rtSA)); }
}

window.renderAt = renderAt;
// o quadro é sempre desenhado na resolução do projeto (vários tamanhos do estilo são medidos em px de 1080p) e só a
// captura é reduzida: rascunho e folha mostram o mesmo quadro do final, menor
const reduz = document.createElement('canvas');
window.grab = (q = .95, tipo = 'jpeg', w = 0, h = 0) => {
  let c = renderer.domElement;
  if (w && w !== c.width) { reduz.width = w; reduz.height = h; const g = reduz.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, w, h); c = reduz; }
  return c.toDataURL('image/' + tipo, q).split(',')[1];
};
window.DURATION = DOC.duracao;
window.FPS = FPS;
window.KEYS = (DOC.momentos || planos.map(p => ({ id: p.id, t: p.de + Math.min(.4, (p.ate - p.de) / 2) })));
window.FALTAM = window.FALTAM || [];
const gl = renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info');
window.gpuInfo = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'placa desconhecida';
if (qs.has('t')) renderAt(Number(qs.get('t')));
else if (qs.has('toca')) { const t0 = performance.now(); (function laco() { renderAt(((performance.now() - t0) / 1000) % window.DURATION); requestAnimationFrame(laco); })(); }
else renderAt(0);
window.ready = true;
