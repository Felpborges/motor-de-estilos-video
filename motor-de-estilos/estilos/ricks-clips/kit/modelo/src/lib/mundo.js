// O mundo: a metade "3D" da linguagem. Formas simples de cor chapada com sombreado em degraus, traço de nanquim fino
// em volta de cada objeto (casca invertida), céu em degradê, luz por estado da história e os efeitos 2D desenhados
// (brilho de estrela, poeira, arcos de impacto, halo de lâmpada) que as referências usam só nos picos.
//
// Medido nas referências:
//   traço do objeto 3D  : 2 a 5 px em 1080 de largura (o do personagem tem 8 a 16 px: proporção de 1 para 4)
//   cor                 : chapada, com 2 ou 3 degraus de sombra; nada de textura fotográfica
//   objeto-estrela      : o único com brilho especular (metal polido), e ganha brilho de estrela quando "importa"
//   luz                 : uma temperatura por momento da história, e ela tinge até o branco dos personagens
import * as THREE from 'three';
import { canvasTex } from './formas.js';

// ----------------------------------------------------------------------------- material de cartum
let _degraus = null;
function degraus() {
  if (_degraus) return _degraus;
  const d = new Uint8Array([120, 120, 120, 255, 196, 196, 196, 255, 255, 255, 255, 255]);
  _degraus = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat);
  _degraus.minFilter = _degraus.magFilter = THREE.NearestFilter; _degraus.needsUpdate = true;
  return _degraus;
}
// cor chapada com sombra em 3 degraus. emissivo = a peça acende sozinha (lâmpada, lava, tela).
export function toon(cor, { emissivo = null, forca = 1, mapa = null, lados = false, transparente = false, opacidade = 1 } = {}) {
  return new THREE.MeshToonMaterial({
    color: cor, gradientMap: degraus(), map: mapa, emissive: emissivo ?? 0x000000, emissiveIntensity: emissivo ? forca : 0,
    side: lados ? THREE.DoubleSide : THREE.FrontSide, transparent: transparente, opacity: opacidade,
  });
}
// metal polido do objeto-estrela: o único material com reflexo de verdade na cena
// metal polido do objeto-estrela: cor própria + reflexo branco forte. (Sem mapa de ambiente um material metálico de
// verdade sai preto; o Phong pega a cor da luz de cada cenário, que é o que as referências fazem com o objeto-herói.)
export function metal(cor, { brilho = 90 } = {}) { return new THREE.MeshPhongMaterial({ color: cor, specular: 0xffffff, shininess: brilho }); }
// cromado de verdade (bola de aço, sino, troféu): espelha um "ambiente" pintado em canvas 2:1 (o que está em volta,
// visto de dentro: teto em cima, chão embaixo). É a única exceção de material das referências, e não leva traço.
export function cromado(desenhar, { px = 1024 } = {}) {
  const tex = canvasTex(px, px / 2, desenhar, { repetir: false }); tex.mapping = THREE.EquirectangularReflectionMapping;
  return new THREE.MeshBasicMaterial({ envMap: tex, color: 0xffffff, reflectivity: 1, toneMapped: false });
}

// ----------------------------------------------------------------------------- traço de nanquim (casca invertida)
// Espessura em pixels na tela (constante com a distância), medida em 1080 de largura: 3 é o padrão das referências.
const VS_TRACO = `uniform float esp; uniform vec2 res;
void main(){
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vec3 n = normalize(normalMatrix * normal);
  vec2 d = (projectionMatrix * vec4(n, 0.0)).xy;
  float l = length(d); d = l > 1e-6 ? d / l : vec2(0.0);
  p.xy += d * esp * 2.0 / res * p.w;
  gl_Position = p;
}`;
const _tracos = [];
export function matTraco(esp = 3, cor = 0x1d1622) {
  const m = new THREE.ShaderMaterial({
    uniforms: { esp: { value: esp }, res: { value: new THREE.Vector2(1080, 1920) }, cor: { value: new THREE.Color(cor) } },
    vertexShader: VS_TRACO, fragmentShader: 'uniform vec3 cor; void main(){ gl_FragColor = vec4(cor, 1.0); }', side: THREE.BackSide,
  });
  m.userData.espBase = esp; _tracos.push(m); return m;
}
// chame uma vez com o tamanho do render: o traço é medido em px de um quadro de 1080 de largura
export function ajustarTraco(W, H) { for (const m of _tracos) { m.uniforms.res.value.set(W, H); m.uniforms.esp.value = m.userData.espBase * W / 1080; } }
// põe traço em todas as malhas de um objeto (menos as marcadas com userData.semTraco, transparentes e instanciadas)
export function contornar(obj, esp = 3, cor = 0x1d1622) {
  const mat = matTraco(esp, cor), alvo = [];
  obj.traverse(o => { if (o.isMesh && !o.isInstancedMesh && !o.userData.semTraco && !o.userData.eTraco && !o.material.transparent) alvo.push(o); });
  for (const o of alvo) {
    const c = new THREE.Mesh(o.geometry, mat); c.userData.eTraco = true; c.castShadow = false; c.receiveShadow = false; o.add(c);
  }
  return obj;
}
export const semTraco = o => { o.traverse(m => { m.userData.semTraco = true; }); return o; };

// ----------------------------------------------------------------------------- céu e chão
export function ceu(topo, base, { meio = null } = {}) {
  return canvasTex(8, 512, (g, w, h) => {
    const d = g.createLinearGradient(0, 0, 0, h);
    d.addColorStop(0, topo); if (meio) d.addColorStop(0.55, meio); d.addColorStop(1, base);
    g.fillStyle = d; g.fillRect(0, 0, w, h);
  }, { repetir: false });
}
export function chao(cor, tamanho = 80, { desenhar = null, rep = 8 } = {}) {
  let mapa = null;
  if (desenhar) { mapa = canvasTex(512, 512, desenhar); mapa.repeat.set(rep, rep); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(tamanho, tamanho), toon(desenhar ? 0xffffff : cor, { mapa }));
  m.rotation.x = -Math.PI / 2; m.receiveShadow = true; m.userData.semTraco = true; return m;
}
// padrões de chão desenhados em linha, como nas referências (tábuas, lajes, terra com sulcos)
export const PADRAO = {
  tabuas: (cor, risco = 'rgba(40,20,10,.55)') => (g, w, h) => {
    g.fillStyle = cor; g.fillRect(0, 0, w, h); g.strokeStyle = risco; g.lineWidth = 5;
    for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(0, i * h / 4); g.lineTo(w, i * h / 4); g.stroke(); }
    g.lineWidth = 4; for (let i = 0; i < 4; i++) { const x = ((i * 197) % 400) + 40; g.beginPath(); g.moveTo(x, i * h / 4); g.lineTo(x, (i + 1) * h / 4); g.stroke(); }
  },
  lajes: (cor, risco = 'rgba(30,25,40,.5)') => (g, w, h) => {
    g.fillStyle = cor; g.fillRect(0, 0, w, h); g.strokeStyle = risco; g.lineWidth = 5;
    for (let i = 0; i <= 2; i++) { g.beginPath(); g.moveTo(0, i * h / 2); g.lineTo(w, i * h / 2); g.stroke(); }
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const x = j * w / 2 + (i % 2) * w / 4; g.beginPath(); g.moveTo(x, i * h / 2); g.lineTo(x, (i + 1) * h / 2); g.stroke(); }
  },
  terra: (cor, risco = 'rgba(60,40,20,.35)') => (g, w, h) => {
    g.fillStyle = cor; g.fillRect(0, 0, w, h); g.strokeStyle = risco; g.lineWidth = 6; g.lineCap = 'round';
    for (let i = 0; i < 26; i++) { const x = (i * 131) % w, y = (i * 277) % h, l = 18 + (i * 53) % 46; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + ((i % 3) - 1) * 4); g.stroke(); }
  },
  grama: (cor, risco = 'rgba(20,60,20,.4)') => (g, w, h) => {
    g.fillStyle = cor; g.fillRect(0, 0, w, h); g.strokeStyle = risco; g.lineWidth = 5; g.lineCap = 'round';
    for (let i = 0; i < 40; i++) { const x = (i * 149) % w, y = (i * 233) % h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 6, y - 16); g.moveTo(x + 10, y); g.lineTo(x + 12, y - 12); g.stroke(); }
  },
};

// fundo distante pintado (montanhas, cidade, multidão): um painel 2D em pé, longe, sem luz. É assim que as
// referências resolvem tudo que está além do palco.
export function painel(larg, alt, desenhar, { px = 1024, emissivo = true } = {}) {
  const tex = canvasTex(px, Math.round(px * alt / larg), desenhar, { repetir: false });
  const mat = emissivo ? new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.02, toneMapped: false }) : toon(0xffffff, { mapa: tex });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(larg, alt), mat); m.position.y = alt / 2; m.userData.semTraco = true; return m;
}
// silhueta de montanhas em camadas para usar dentro de painel()
export const serra = (cores, semente = 3) => (g, w, h) => {
  g.clearRect(0, 0, w, h);
  cores.forEach((cor, k) => {
    const base = h * (0.38 + k * 0.2), amp = h * (0.3 - k * 0.07);
    g.fillStyle = cor; g.beginPath(); g.moveTo(0, h);
    for (let x = 0; x <= w; x += 16) { const u = x / w * 6.283; g.lineTo(x, base - amp * (0.5 + 0.5 * Math.sin(u * (1.3 + k) + semente * (k + 1))) * (0.6 + 0.4 * Math.sin(u * 3.1 + k))); }
    g.lineTo(w, h); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(25,18,34,.55)'; g.lineWidth = 4; g.stroke();
  });
};

// ----------------------------------------------------------------------------- luz por estado da história
// Cada estado é uma temperatura inteira: céu, luz ambiente, sol, névoa, a tinta que mergulha o elenco na cena e a
// gradação final. Faixas medidas nas referências (luma média 0,16 a 0,51 · saturação 0,35 a 0,82 · canto ÷ centro 0,23 a 1,0).
// vinheta = quanto o canto escurece (0,55 = canto com 45 % do centro): forte em interior escuro, zero em dia aberto.
export const LUZ = {
  dia:        { ceu: ['#2f6fe0', '#bfe3ff'], hemi: ['#dff0ff', '#c9a36a', 1.15], sol: ['#fff4dc', 2.6, [6, 11, 7]],  nevoa: ['#cfe6ff', 40, 160], elenco: '#ffffff', pos: { exposicao: 1.0,  contraste: 1.06, saturacao: 1.18, vinheta: 0.06 } },
  nublado:    { ceu: ['#8ea0bd', '#dfe6ee'], hemi: ['#e6ecf5', '#9a94a0', 1.25], sol: ['#f3f1ee', 1.2, [4, 12, 6]],  nevoa: ['#d5dde8', 30, 120], elenco: '#f6f6fa', pos: { exposicao: 1.0,  contraste: 1.02, saturacao: 1.0,  vinheta: 0.12 } },
  entardecer: { ceu: ['#f49b8c', '#feefc0'], hemi: ['#ffd9b0', '#7a4a52', 0.95], sol: ['#ffb070', 2.4, [-9, 4, 5]],  nevoa: ['#f6b99a', 24, 110], elenco: '#ffe6d2', pos: { exposicao: 1.0,  contraste: 1.05, saturacao: 1.15, vinheta: 0.18 } },
  amanhecer:  { ceu: ['#f5d48d', '#fbcbb4'], hemi: ['#fff0cf', '#b98a6a', 1.1],  sol: ['#ffe2a8', 2.0, [9, 3.5, 6]], nevoa: ['#f7d9a6', 18, 80],  elenco: '#fff1dc', pos: { exposicao: 1.04, contraste: 0.98, saturacao: 1.08, vinheta: 0.12 } },
  noite:      { ceu: ['#16307a', '#3a52b4'], hemi: ['#5c78e0', '#1a1f55', 0.9],  sol: ['#aab8ff', 1.3, [-5, 10, 4]], nevoa: ['#22357f', 22, 110], elenco: '#c8b6ee', pos: { exposicao: 0.95, contraste: 1.08, saturacao: 1.22, vinheta: 0.3 } },
  tempestade: { ceu: ['#0e1470', '#2b35c8'], hemi: ['#4a5ad8', '#101450', 0.85], sol: ['#b8b0ff', 1.1, [-6, 9, 3]],  nevoa: ['#2a3bd0', 16, 80],  elenco: '#cfc8f4', pos: { exposicao: 0.92, contraste: 1.1,  saturacao: 1.3,  vinheta: 0.32 } },
  interior:   { ceu: ['#3a2a30', '#6f5a61'], hemi: ['#ffd9a0', '#3a2a3a', 0.7],  sol: ['#ffcf8a', 2.0, [3, 7, 5]],   nevoa: ['#4a3a40', 14, 60],  elenco: '#fff0dc', pos: { exposicao: 1.0,  contraste: 1.08, saturacao: 1.12, vinheta: 0.5 } },
  interior_escuro: { ceu: ['#100c14', '#241c2c'], hemi: ['#ffcf90', '#141018', 0.35], sol: ['#ffd9a0', 2.2, [0.5, 8, 2]], nevoa: ['#120e16', 8, 34], elenco: '#f3dccb', pos: { exposicao: 1.0, contraste: 1.1, saturacao: 1.1, vinheta: 0.68 } },
  forno:      { ceu: ['#2a130b', '#7a4a22'], hemi: ['#ffb760', '#2a130b', 0.8],  sol: ['#ffc070', 2.1, [2, 6, 4]],   nevoa: ['#5a3015', 12, 50],  elenco: '#f6d79a', pos: { exposicao: 1.0,  contraste: 1.08, saturacao: 1.25, vinheta: 0.6 } },
  frio:       { ceu: ['#0b0b14', '#2a2a55'], hemi: ['#8a92e8', '#101020', 0.6],  sol: ['#9aa0ff', 1.2, [-2, 8, 4]],  nevoa: ['#15152e', 10, 44],  elenco: '#9a9be8', pos: { exposicao: 0.95, contraste: 1.08, saturacao: 1.15, vinheta: 0.5 } },
  diagrama:   { ceu: ['#101c44', '#05060f'], hemi: ['#ffffff', '#8890b0', 1.3],  sol: ['#ffffff', 1.0, [2, 10, 8]],  nevoa: null,                 elenco: '#ffffff', pos: { exposicao: 1.0,  contraste: 1.04, saturacao: 1.15, vinheta: 0.38 } },
  clara:      { ceu: ['#f0b070', '#ffe0a0'], hemi: ['#fff4dc', '#d9a060', 1.4],  sol: ['#fff0d0', 1.8, [3, 10, 6]],  nevoa: null,                 elenco: '#ffffff', pos: { exposicao: 1.05, contraste: 1.02, saturacao: 1.18, vinheta: 0.26 } },
};

export function montarLuzes(scene) {
  const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1);
  const solL = new THREE.DirectionalLight(0xffffff, 2); solL.castShadow = true; solL.shadow.mapSize.set(2048, 2048);
  Object.assign(solL.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 0.5, far: 70 });
  solL.shadow.bias = -0.00008; solL.shadow.normalBias = 0.02; solL.shadow.radius = 2;
  scene.add(hemi, solL, solL.target);
  const ceus = new Map();
  let centroSol = [6, 11, 7], alvoSol = [0, 0, 0];
  return {
    hemi, sol: solL,
    // aplica um estado de luz. `alvo` = centro da ação do plano (a sombra do sol acompanha)
    aplicar(nome, alvo = [0, 0, 0], troca = {}) {
      const L = { ...(typeof nome === 'string' ? LUZ[nome] || LUZ.dia : nome), ...troca };
      const k = L.ceu.join('|'); if (!ceus.has(k)) ceus.set(k, ceu(L.ceu[0], L.ceu[1])); scene.background = ceus.get(k);
      hemi.color.set(L.hemi[0]); hemi.groundColor.set(L.hemi[1]); hemi.intensity = L.hemi[2];
      solL.color.set(L.sol[0]); solL.intensity = L.sol[1];
      centroSol = [alvo[0] + L.sol[2][0] * 1.6, alvo[1] + L.sol[2][1] * 1.6, alvo[2] + L.sol[2][2] * 1.6]; alvoSol = alvo;
      solL.position.set(...centroSol); solL.target.position.set(...alvo); solL.target.updateMatrixWorld();
      if (L.nevoa) { if (!scene.fog) scene.fog = new THREE.Fog(L.nevoa[0], L.nevoa[1], L.nevoa[2]); scene.fog.color.set(L.nevoa[0]); scene.fog.near = L.nevoa[1]; scene.fog.far = L.nevoa[2]; }
      else scene.fog = null;
      return L;
    },
    // sombra de borda macia: a cada subquadro o sol sorteia um ponto num disco (raio em metros)
    subquadro(i, n, raio = 0.9) {
      const u = ((i + 1) * 0.7548776662466927 + 0.37) % 1, v = ((i + 1) * 0.5698402909980532 + 0.61) % 1, a = u * 6.2831853, r = Math.sqrt(v) * raio;
      solL.position.set(centroSol[0] + Math.cos(a) * r, centroSol[1], centroSol[2] + Math.sin(a) * r);
      solL.target.position.set(...alvoSol); solL.target.updateMatrixWorld();
    },
  };
}

// ----------------------------------------------------------------------------- efeitos 2D desenhados (raros, só no pico)
const _texFx = {};
function texFx(nome, desenhar, px = 256) {
  if (_texFx[nome]) return _texFx[nome];
  const c = document.createElement('canvas'); c.width = c.height = px; desenhar(c.getContext('2d'), px);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return (_texFx[nome] = t);
}
function cartaoFx(tex, { aditivo = false, cor = 0xffffff } = {}) {
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: cor, transparent: true, depthWrite: false, blending: aditivo ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: false, fog: false }));
  m.userData.semTraco = true; return m;
}
// brilho de estrela de 4 pontas: aparece sobre o objeto-chave quando ele "importa" (10 a 15 quadros)
export function brilho(cor = 0xffffff) {
  return cartaoFx(texFx('estrela', (g, s) => {
    g.translate(s / 2, s / 2); g.fillStyle = '#fff';
    for (let i = 0; i < 2; i++) { g.rotate(Math.PI / 2 * i); g.beginPath(); g.moveTo(0, -s * 0.48); g.quadraticCurveTo(s * 0.035, -s * 0.035, s * 0.48, 0); g.quadraticCurveTo(s * 0.035, s * 0.035, 0, s * 0.48); g.quadraticCurveTo(-s * 0.035, s * 0.035, -s * 0.48, 0); g.quadraticCurveTo(-s * 0.035, -s * 0.035, 0, -s * 0.48); g.fill(); }
    const r = g.createRadialGradient(0, 0, 0, 0, 0, s * 0.2); r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(-s / 2, -s / 2, s, s);
  }), { aditivo: true, cor });
}
// uso: posicione e chame pulsarBrilho(sprite, q, q0, dur, tam) a cada estado
export function pulsarBrilho(sp, q, q0, dur = 12, tam = 0.9) {
  const k = (q - q0) / dur; sp.visible = k >= 0 && k <= 1; if (!sp.visible) return;
  const e = Math.sin(Math.PI * k); sp.scale.setScalar(tam * (0.35 + 0.65 * e)); sp.material.opacity = e; sp.material.rotation = k * 0.9;
}
// halo de fonte de luz (lâmpada, tocha, lua, janela): é o "bloom" das referências, desenhado
export function halo(cor = 0xffe9a8, tam = 2.2) {
  const sp = cartaoFx(texFx('halo', (g, s) => { const r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, s, s); }), { aditivo: true, cor });
  sp.scale.setScalar(tam); return sp;
}
// cone de luz visível sob uma lâmpada pendente
export function coneDeLuz(raio = 2.2, alt = 4, cor = 0xffe9a8, opacidade = 0.16) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(raio, alt, 40, 1, true), new THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: opacidade, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false }));
  m.position.y = -alt / 2; m.userData.semTraco = true; const g = new THREE.Group(); g.add(m); return g;
}
// nuvem de poeira: bolas claras com traço, que crescem e somem (queda, desabamento, arrancada)
export function poeira(n = 7, cor = '#ebe2c5') {
  const tex = texFx('poeira' + cor, (g, s) => { g.fillStyle = cor; g.strokeStyle = 'rgba(40,30,40,.75)'; g.lineWidth = s * 0.045; g.beginPath(); g.arc(s / 2, s / 2, s * 0.42, 0, 7); g.fill(); g.stroke(); });
  const grupo = new THREE.Group(); grupo.userData.n = n;
  for (let i = 0; i < n; i++) grupo.add(cartaoFx(tex));
  grupo.visible = false; return grupo;
}
export function soltarPoeira(grupo, q, q0, dur = 22, raio = 1.1) {
  const k = (q - q0) / dur; grupo.visible = k >= 0 && k <= 1; if (!grupo.visible) return;
  grupo.children.forEach((sp, i) => {
    const a = i / grupo.children.length * 6.283 + i * 1.7, e = 1 - Math.pow(1 - k, 3);
    sp.position.set(Math.cos(a) * raio * e * (0.6 + (i % 3) * 0.25), 0.25 + e * (0.3 + (i % 4) * 0.22), Math.sin(a) * raio * e * 0.5);
    sp.scale.setScalar((0.35 + (i % 3) * 0.18) * (0.5 + e)); sp.material.opacity = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4;
  });
}
// arcos de impacto: 3 arcos brancos que crescem a partir do ponto (onda sonora, batida). Nunca tremor de câmera.
export function arcos(cor = '#ffffff') {
  const tex = texFx('arcoCima' + cor, (g, s) => { g.strokeStyle = cor; g.lineWidth = s * 0.022; g.lineCap = 'round'; g.beginPath(); g.arc(s / 2, s / 2, s * 0.44, Math.PI + 0.5, 2 * Math.PI - 0.5); g.stroke(); });      // um arco só, aberto para cima: a onda sobe do prato
  const grupo = new THREE.Group(); for (let i = 0; i < 3; i++) grupo.add(cartaoFx(tex)); grupo.visible = false; return grupo;
}
export function soltarArcos(grupo, q, q0, dur = 26, tam = 3) {
  const k = (q - q0) / dur; grupo.visible = k >= 0 && k <= 1; if (!grupo.visible) return;
  grupo.children.forEach((sp, i) => { const u = Math.min(1, Math.max(0, k * 1.5 - i * 0.22)); sp.scale.setScalar(0.2 + tam * u); sp.material.opacity = u <= 0 ? 0 : 1 - u; sp.material.rotation = 0; });
}
