// "O relógio da praça" (teste da skill conto-em-tinta, 45 s, só legenda): elenco riggado aprovado + motor de tinta.
// Com a fila de ajustes 2–11 de references/motor.md aplicada: sem hachura, traço pelo tamanho na tela e cor #120B0A,
// sem grão e sem vinheta, personagem animado em 1s, olhar dividido entre coluna/pescoço/cabeça, close quase chapado,
// sombra projetada índigo só no cenário, receita de cor por cena, desfoque de movimento só acima de ~40 px/q.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

THREE.ColorManagement.enabled = false;
const W = 1080, H = 1920, FPS = 24;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const ease = (t) => { t = clamp01(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const back = (t) => { t = clamp01(t); const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerpV = (a, b, t) => a.clone().lerp(b, t);
const seg = (t, a, b) => clamp01((t - a) / (b - a));
const twos = (t) => Math.floor(t * 12 + 1e-6) / 12;

// ---------------------------------------------------------------- renderer
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
const L_WORLD = 0, L_SKY = 1, L_FX = 2;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, W / H, 0.03, 600);

const U = {
  lightDir: { value: V(-0.55, 0.6, 0.4).normalize() },
  litTint: { value: new THREE.Color('#fff1dc') }, shadowTint: { value: new THREE.Color('#2b3c78') },
  shadowMix: { value: 0.55 }, shadowMul: { value: 0.6 },
  fogColor: { value: new THREE.Color('#f3dcc0') }, fogNear: { value: 12 }, fogFar: { value: 90 }, fogMax: { value: 0.55 },
  shadowMap: { value: null }, shadowMatrix: { value: new THREE.Matrix4() },
  hatchP: { value: 0.006 }, hatchAmt: { value: 0.0 }, inkCol: { value: new THREE.Color('#120b0a') },   // ajustes 2 e 4
  uFlat: { value: 0.0 }, rimAmt: { value: 0.55 }, skinTint: { value: new THREE.Color('#ffffff') },
  ambient: { value: 0.0 },
};

const inkVert = /* glsl */`
  #include <common>
  #include <skinning_pars_vertex>
  varying vec3 vWorld; varying vec3 vN; varying vec2 vUv;
  void main() {
    #include <skinbase_vertex>
    #include <beginnormal_vertex>
    #include <skinnormal_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>
    vec4 wp = modelMatrix * vec4(transformed, 1.0); vWorld = wp.xyz; vUv = uv;
    vN = normalize(mat3(modelMatrix) * objectNormal); gl_Position = projectionMatrix * viewMatrix * wp; }`;
const inkFrag = /* glsl */`
  uniform vec3 uColor; uniform vec3 uEmissive; uniform float uNoShadow; uniform float uPattern; uniform float uHatch; uniform float uSkin;
  uniform vec3 lightDir; uniform vec3 litTint; uniform vec3 shadowTint; uniform float shadowMix; uniform float shadowMul;
  uniform vec3 fogColor; uniform float fogNear; uniform float fogFar; uniform float fogMax; uniform float ambient;
  uniform sampler2D shadowMap; uniform mat4 shadowMatrix; uniform float hatchP; uniform float hatchAmt; uniform vec3 inkCol;
  uniform sampler2D uDecal; uniform float uDecalOn; uniform mat4 uDecalM; uniform vec4 uDecalBox;
  uniform sampler2D uMap; uniform float uMapOn; uniform float uFlat; uniform float rimAmt; uniform vec3 skinTint;
  varying vec3 vWorld; varying vec3 vN; varying vec2 vUv;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
  float shadowAt(vec3 wp, vec3 n){
    vec4 sc = shadowMatrix * vec4(wp + n * 0.02, 1.0); vec3 c = sc.xyz / sc.w * 0.5 + 0.5;
    if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
    vec2 px = vec2(1.0 / 4096.0); float s = 0.0;
    for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++)
      s += c.z - 0.0015 > texture2D(shadowMap, c.xy + vec2(float(i), float(j)) * px).r ? 0.0 : 1.0;
    return smoothstep(0.25, 0.75, s / 9.0);
  }
  vec2 tri(vec3 wp, vec3 n){ vec3 a = abs(n); return a.x > a.y && a.x > a.z ? wp.zy : (a.y > a.z ? wp.xz : wp.xy); }
  float lines(float s, float width){ float f = abs(fract(s) - 0.5); float fw = fwidth(s); return 1.0 - smoothstep(width - fw, width + fw, 0.5 - f); }
  void main() {
    vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
    float ndl = dot(n, normalize(lightDir));
    float lit = smoothstep(0.0, 0.07, ndl);
    if (uNoShadow < 0.5) lit *= shadowAt(vWorld, n);
    vec3 base = uMapOn > 0.5 ? texture2D(uMap, vUv).rgb : uColor;
    float texF = 1.0;
    if (uSkin < 0.5 && uMapOn < 0.5 && uPattern < 0.5 && length(uEmissive) < 0.01) {   // cenário: cor chapada com textura DESENHADA (imagem-e-traco §5.4)
      vec2 tp = tri(vWorld, n);
      float lo = vnoise(tp * 2.2 + 7.0), hi = vnoise(tp * 9.0 + 3.0) * (1.0 - smoothstep(0.02, 0.08, fwidth(tp.x * 9.0)));
      float st = smoothstep(0.6, 0.9, vnoise(vec2(tp.x * 1.3, tp.y * 14.0) + 21.0));   // pinceladas alongadas
      texF = 0.89 + 0.14 * lo + 0.08 * hi - 0.1 * st;   // aplicada depois da luz: tinta no papel aparece na luz e na sombra
    }
    // padrões do cenário: lajotas da praça e tábuas do assoalho
    if (uPattern > 0.5 && uPattern < 1.5) {
      vec2 p = vWorld.xz * vec2(1.0, 1.0) / 0.9; p.x += step(1.0, mod(floor(p.y), 2.0)) * 0.5;
      vec2 g = abs(fract(p) - 0.5); float e = max(g.x, g.y);
      float jit = hash(floor(p)) * 0.08;
      base = base * (0.96 + jit) ;
      base = mix(base, base * 0.68, smoothstep(0.455, 0.48, e));
    } else if (uPattern > 1.5 && uPattern < 2.5) {
      float z = vWorld.z / 0.22; float b = floor(z);
      float x = vWorld.x / 1.6 + hash(vec2(b, 3.0)) * 7.0;
      base *= 0.9 + 0.16 * hash(vec2(b, floor(x)));
      float seam = max(smoothstep(0.44, 0.48, abs(fract(z) - 0.5)), smoothstep(0.485, 0.495, abs(fract(x) - 0.5)));
      float grain = lines(vWorld.z / 0.025 + sin(vWorld.x * 3.0 + b) * 0.6, 0.08) * step(0.55, vnoise(vWorld.xz * vec2(1.5, 30.0)));
      base = mix(base, inkCol, max(seam * 0.85, grain * 0.25));
    }
    // rosto desenhado (decalque projetado pela frente da cabeça)
    float decA = 0.0; vec3 decC = vec3(0.0);
    if (uDecalOn > 0.5) {
      vec3 lp = (uDecalM * vec4(vWorld, 1.0)).xyz; vec3 ln = normalize(mat3(uDecalM) * n);
      vec2 uv = (lp.xy - uDecalBox.xy) / uDecalBox.zw;
      if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0 && ln.z > 0.05) {
        vec4 d = texture2D(uDecal, uv); decA = d.a * smoothstep(0.05, 0.3, ln.z); decC = d.rgb;
        base = mix(base, decC, decA);
      }
    }
    vec3 litC = base * litTint;
    vec3 shC = mix(base * shadowMul, shadowTint, shadowMix);
    if (uSkin > 0.5) { litC = base * 1.08; shC = pow(base, vec3(1.4)) * 0.8; shC = mix(shC, litC * 0.86, uFlat * 0.7); litC *= skinTint; shC *= skinTint; }   // ajuste 8: close quase chapado   // medido na referência: a sombra do personagem é a própria cor mais funda e mais saturada (pele 252,151,162 -> 181,83,91)
    shC = mix(shC, litC, ambient);
    vec3 col = mix(shC, litC, lit) * texF;
    if (uSkin > 0.5) {   // contorno de luz quando a fonte vem de trás
      vec3 v = normalize(cameraPosition - vWorld); float fr = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 3.0);
      float bk = smoothstep(-0.1, 0.5, -dot(v, normalize(lightDir)));
      col = mix(col, litC * 1.12, clamp(fr * bk * rimAmt, 0.0, 0.85));
    }
    // hachura a nanquim: diagonal na sombra, cruzada na sombra funda, quebrada por ruído
    if (uHatch > 0.0) {
      vec2 sp = gl_FragCoord.xy / hatchP;
      vec2 wp2 = tri(vWorld, n);
      float patch1 = smoothstep(0.38, 0.62, vnoise(wp2 * 9.0 + 3.0));
      float patch2 = smoothstep(0.45, 0.7, vnoise(wp2 * 7.0 + 11.0));
      float wob = (vnoise(wp2 * 40.0) - 0.5) * 0.5;
      float h1 = lines(sp.x * 0.7071 + sp.y * 0.7071 + wob, 0.16) * patch1;
      float h2 = lines(sp.x * 0.7071 - sp.y * 0.7071 + wob, 0.14) * patch2;
      float shade = 1.0 - lit;
      float term = smoothstep(0.22, 0.0, abs(ndl - 0.04)) * 0.6;
      float hh = max(h1 * max(shade, term), h2 * shade * smoothstep(0.0, -0.4, ndl));
      col = mix(col, inkCol, clamp(hh * hatchAmt * uHatch, 0.0, 1.0) * 0.55);
    }
    // o traço do desenho fica preto mesmo na sombra
    col = mix(col, decC, decA * (1.0 - smoothstep(0.12, 0.3, dot(decC, vec3(0.333)))));
    col += uEmissive;
    float dist = length(vWorld - cameraPosition);
    col = mix(col, fogColor, clamp((dist - fogNear) / (fogFar - fogNear), 0.0, 1.0) * fogMax);
    gl_FragColor = vec4(col, 1.0);
  }`;

const allInk = [];
const BLANK = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); BLANK.needsUpdate = true;
function ink(color, opts = {}) {
  const m = new THREE.ShaderMaterial({
    uniforms: {
      ...U,
      uColor: { value: new THREE.Color(color) }, uEmissive: { value: new THREE.Color(opts.emissive || '#000000') },
      uNoShadow: { value: opts.noShadow ? 1 : 0 }, uPattern: { value: opts.pattern || 0 }, uSkin: { value: opts.skin ? 1 : 0 }, uHatch: { value: 0 },
      uMap: { value: BLANK }, uMapOn: { value: 0 }, uDecal: { value: BLANK }, uDecalOn: { value: 0 }, uDecalM: { value: new THREE.Matrix4() }, uDecalBox: { value: new THREE.Vector4(0, 0, 1, 1) },
    },
    vertexShader: inkVert, fragmentShader: inkFrag, side: THREE.DoubleSide,
  });
  allInk.push(m); return m;
}

// ---------------------------------------------------------------- céu
const skyU = { top: { value: new THREE.Color('#f2d7b6') }, hor: { value: new THREE.Color('#f6e6cc') } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false,
  vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `uniform vec3 top; uniform vec3 hor; varying vec3 vDir;
    float hs(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hs(i), hs(i+vec2(1,0)), f.x), mix(hs(i+vec2(0,1)), hs(i+vec2(1,1)), f.x), f.y); }
    void main(){ float h = clamp(vDir.y, 0.0, 1.0); vec3 c = mix(hor, top, smoothstep(0.0, 0.7, h));
      float az = atan(vDir.z, vDir.x); float b = smoothstep(0.55, 0.8, vn(vec2(az * 2.5, h * 16.0)) * 0.7 + vn(vec2(az * 7.0, h * 40.0)) * 0.3);
      float b2 = smoothstep(0.5, 0.75, vn(vec2(az * 4.0 + 9.0, h * 26.0)));
      c = mix(c, mix(hor, vec3(1.0), 0.3), b * 0.6 * smoothstep(0.03, 0.18, h) * (1.0 - smoothstep(0.6, 0.85, h)));
      c = mix(c, top * 0.9, b2 * 0.25 * smoothstep(0.2, 0.5, h));
      gl_FragColor = vec4(c, 1.0); }`,
}));
sky.layers.set(L_SKY); scene.add(sky);

// ---------------------------------------------------------------- feixes de luz (névoa iluminada)
function shaftMat(col, op) {
  return new THREE.ShaderMaterial({
    uniforms: { op: { value: op }, col: { value: new THREE.Color(col) } }, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float op; uniform vec3 col; varying vec2 vUv; varying vec3 vW;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
      void main(){ float e = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x);
        float a = (1.0 - vUv.y) * 0.85 + 0.15; float dust = step(0.9985, h(floor(vW.xz * 140.0) + floor(vW.y * 140.0)));
        gl_FragColor = vec4(col * op * (e * a + dust * 0.6), 1.0); }`,
  });
}
const shafts = new THREE.Group(); scene.add(shafts);
const fxObjs = [];
function addShaft(from, to, w0, w1, col, op) {
  // plano largo e cartão cruzado, do ponto de luz até o chão
  const dir = to.clone().sub(from); const len = dir.length();
  for (const rotz of [0, Math.PI / 2]) {
    const g = new THREE.PlaneGeometry(1, 1, 1, 1);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) + 0.5; const x = pos.getX(i) * lerp(w0, w1, 1 - y); pos.setXYZ(i, x, (y - 1) * len, 0); }
    g.attributes.uv.needsUpdate = true;
    const m = new THREE.Mesh(g, shaftMat(col, op)); m.layers.set(L_FX);
    const holder = new THREE.Group(); holder.position.copy(from);
    holder.quaternion.setFromUnitVectors(V(0, -1, 0), dir.clone().normalize());
    m.rotation.y = rotz; holder.add(m); shafts.add(holder); fxObjs.push(m);
  }
}

// ---------------------------------------------------------------- carregar Sculta
const loader = new GLTFLoader();
const load = (u) => new Promise((res, rej) => loader.load(u, res, undefined, rej));
const PATTERN = { chao_praca: 1, piso_madeira: 2 };
const NOHATCH = { mostrador: 1, vitral: 1, janela_luz: 1, lampiao: 1, olho: 1, lente: 1 };
const EMIT = { vitral: '#5a3e1c', janela_luz: '#6a5530', lampiao: '#2a2010' };
const NOCAST = { parede_sala: 1, viga: 1, armario: 1, engrenagens_esc: 1, ferro_esc: 1 };
function inkify(root, scenery = false) {
  const out = {};
  root.traverse((o) => {
    if (!o.isMesh) return;
    const key = o.material.name; const c = o.material.color.clone().convertLinearToSRGB();
    const hex = '#' + c.getHexString();
    o.material = ink(hex, { pattern: PATTERN[key] || 0, hatch: NOHATCH[key] ? 0 : (scenery ? 0.45 : 1), emissive: EMIT[key], noShadow: !!EMIT[key], skin: key === 'pele' || key === 'nariz' });
    if (NOCAST[key]) o.userData.nocast = true;
    o.userData.key = key; o.layers.set(L_WORLD); out[o.name] = o;
  });
  return out;
}

// ---------------------------------------------------------------- elenco aprovado (modelos com esqueleto + textura chapada)
const RIG = {};
const ALTURA = { dirceu: 1.58, bia: 1.08, americo: 1.96, zuleide: 1.6 };
async function loadRig(name) {
  const g = await load(`./assets/${name}_rig.glb`);
  const tex = await new THREE.TextureLoader().loadAsync(`./assets/${name}_chapada.jpg`);
  tex.flipY = false; tex.colorSpace = THREE.NoColorSpace; tex.anisotropy = 8;
  const root = new THREE.Group(); const inner = g.scene; root.add(inner);
  let mesh = null, skel = null;
  inner.traverse((o) => { if (o.isSkinnedMesh) { mesh = o; skel = o.skeleton; } });
  const m = ink('#ffffff', { skin: window.__ajuste1 !== false }); m.uniforms.uMap.value = tex; m.uniforms.uMapOn.value = 1;
  mesh.material = m; mesh.frustumCulled = false; mesh.layers.set(L_WORLD);
  inner.traverse((o) => o.layers.set(L_WORLD));
  // escala pela altura de projeto, pés no chão
  inner.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(mesh, true);
  const k = ALTURA[name] / (box.max.y - box.min.y);
  inner.scale.multiplyScalar(k); inner.updateMatrixWorld(true);
  const b2 = new THREE.Box3().setFromObject(mesh, true);
  inner.position.y -= b2.min.y; inner.position.x -= (b2.min.x + b2.max.x) / 2; inner.position.z -= (b2.min.z + b2.max.z) / 2;
  const bones = {}; for (const b of skel.bones) bones[b.name] = b;
  const rest = {}; for (const b of skel.bones) rest[b.name] = b.quaternion.clone();
  root.visible = false; scene.add(root);
  RIG[name] = { name, root, inner, mesh, bones, rest, box: b2 };
  return RIG[name];
}
// pose em eixos do mundo: [osso, eixo, graus] aplicados do quadril para as pontas, sobre a pose de descanso
const _q = new THREE.Quaternion(), _p = new THREE.Quaternion(), _pi = new THREE.Quaternion();
function poseRig(R, list) {
  for (const [n, q] of Object.entries(R.rest)) R.bones[n].quaternion.copy(q);
  R.root.updateMatrixWorld(true);
  for (const item of list) {
    if (item[0] === 'aim') { aimBone(R, item[1], item[2], item[3]); continue; }
    const [n, ax, deg] = item;
    const b = R.bones[n]; if (!b) continue;
    b.parent.getWorldQuaternion(_p); _pi.copy(_p).invert();
    const wAx = V(...ax).normalize().applyQuaternion(R.root.quaternion);
    _q.setFromAxisAngle(wAx, deg * Math.PI / 180);
    b.quaternion.premultiply(_pi.clone().multiply(_q).multiply(_p));
    b.updateMatrixWorld(true);
  }
}
// aponta o osso (do osso até o filho) para uma direção no espaço do personagem (+Z frente, +Y cima, mão direita em -X)
function aimBone(R, bone, child, dir) {
  const b = R.bones[bone], c = R.bones[child]; if (!b || !c) return;
  const pb = new THREE.Vector3(), pc = new THREE.Vector3(); b.getWorldPosition(pb); c.getWorldPosition(pc);
  const cur = pc.sub(pb).normalize();
  const want = V(...dir).normalize().applyQuaternion(R.root.quaternion);
  _q.setFromUnitVectors(cur, want);
  b.parent.getWorldQuaternion(_p); _pi.copy(_p).invert();
  b.quaternion.premultiply(_pi.clone().multiply(_q).multiply(_p)); b.updateMatrixWorld(true);
}
const bracosBaixo = (sx = 0.17, fz = 0.22) => [['aim', 'RightArm', 'RightForeArm', [-sx, -1, 0.04]], ['aim', 'RightForeArm', 'RightHand', [-sx * 0.5, -1, fz]],
  ['aim', 'LeftArm', 'LeftForeArm', [sx, -1, 0.04]], ['aim', 'LeftForeArm', 'LeftHand', [sx * 0.5, -1, fz]]];
function placeRig(R, pos, yaw) { R.root.position.copy(pos); R.root.rotation.y = yaw; R.root.visible = true; R.root.updateMatrixWorld(true); }
function rigHead(R) { const v = new THREE.Vector3(); R.bones.Head.getWorldPosition(v); return v; }

function clockTexture() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const c = cv.getContext('2d');
  c.translate(512, 512); c.scale(1, -1);
  c.fillStyle = '#ecd8ae'; c.beginPath(); c.arc(0, 0, 500, 0, 6.283); c.fill();
  c.strokeStyle = '#151020'; c.lineCap = 'round';
  for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283; const big = i % 5 === 0; c.lineWidth = big ? 18 : 6;
    c.beginPath(); c.moveTo(Math.sin(a) * (big ? 380 : 420), Math.cos(a) * (big ? 380 : 420)); c.lineTo(Math.sin(a) * 455, Math.cos(a) * 455); c.stroke(); }
  c.lineWidth = 7; c.beginPath(); c.arc(0, 0, 470, 0, 6.283); c.stroke();
  c.scale(1, -1); c.fillStyle = '#151020'; c.font = 'bold 84px Georgia'; c.textAlign = 'center'; c.textBaseline = 'middle';
  const R = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.fillText(R[i], Math.sin(a) * 315, -Math.cos(a) * 315 + 6); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; return t;
}

// ---------------------------------------------------------------- sombras
const SH = 4096;
const shadowRT = new THREE.WebGLRenderTarget(SH, SH, { depthTexture: new THREE.DepthTexture(SH, SH), depthBuffer: true });
const lightCam = new THREE.OrthographicCamera(-20, 20, 20, -20, 0.5, 120);
lightCam.layers.set(L_WORLD);
const depthMat = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
function renderShadow(center, half) {
  const d = U.lightDir.value.clone().normalize();
  lightCam.left = -half; lightCam.right = half; lightCam.top = half; lightCam.bottom = -half;
  lightCam.position.copy(center).addScaledVector(d, 50); lightCam.lookAt(center);
  lightCam.updateMatrixWorld(); lightCam.updateProjectionMatrix();
  U.shadowMatrix.value.multiplyMatrices(lightCam.projectionMatrix, lightCam.matrixWorldInverse);
  scene.overrideMaterial = depthMat;
  const hid = []; scene.traverse((o) => { if (o.isMesh && o.userData.nocast && o.visible) { o.visible = false; hid.push(o); } });
  renderer.setRenderTarget(shadowRT); renderer.clear(); renderer.render(scene, lightCam);
  for (const o of hid) o.visible = true;
  scene.overrideMaterial = null; U.shadowMap.value = shadowRT.depthTexture;
}

// ---------------------------------------------------------------- passes: normal+id, tinta, acabamento
const colorRT = new THREE.WebGLRenderTarget(W, H, { samples: 4 });
const normRT = new THREE.WebGLRenderTarget(W, H, { depthTexture: new THREE.DepthTexture(W, H), depthBuffer: true });
const inkRT = new THREE.WebGLRenderTarget(W, H);
const nidVert = `#include <common>
  #include <skinning_pars_vertex>
  varying vec3 vN; void main(){
    #include <skinbase_vertex>
    #include <beginnormal_vertex>
    #include <skinnormal_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>
    vN = normalize(normalMatrix * objectNormal); gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed,1.0); }`;
const nidFrag = `uniform float uId; varying vec3 vN; void main(){ vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; gl_FragColor = vec4(n * 0.5 + 0.5, uId); }`;
let nextId = 1;
const swapMats = [];
function prepNid() {
  scene.traverse((o) => {
    if (!o.isMesh || o.userData.nid || o.layers.mask !== 1) return;
    o.userData.nid = new THREE.ShaderMaterial({ uniforms: { uId: { value: ((nextId * 37) % 251 + 2) / 255 } }, vertexShader: nidVert, fragmentShader: nidFrag, side: THREE.DoubleSide });
    nextId++; swapMats.push(o);
  });
}
const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const quadGeo = new THREE.PlaneGeometry(2, 2);
function quad(frag, uniforms) {
  const s = new THREE.Scene();
  const m = new THREE.ShaderMaterial({ uniforms, vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`, fragmentShader: frag, depthTest: false, depthWrite: false });
  s.add(new THREE.Mesh(quadGeo, m)); return { s, m };
}
const inkPass = quad(/* glsl */`
  uniform sampler2D tColor; uniform sampler2D tNorm; uniform sampler2D tDepth;
  uniform vec2 res; uniform float near; uniform float far; uniform vec3 inkCol; uniform float lineScale; uniform float tanHalf;
  varying vec2 vUv;
  float lin(float z){ float n = z * 2.0 - 1.0; return 2.0 * near * far / (far + near - n * (far - near)); }
  float invz(vec2 uv){ float z = texture2D(tDepth, uv).r; return z >= 0.99999 ? 0.0 : 1.0 / lin(z); }
  vec4 nrm(vec2 uv){ vec4 t = texture2D(tNorm, uv); return vec4(t.rgb * 2.0 - 1.0, t.a); }
  float edgeAt(vec2 uv, float w){
    vec2 px = w / res;
    float c = invz(uv), l = invz(uv - vec2(px.x,0.0)), r = invz(uv + vec2(px.x,0.0)), d = invz(uv - vec2(0.0,px.y)), u = invz(uv + vec2(0.0,px.y));
    float m = max(max(c, l), max(max(r, d), u));
    float lap = abs(l + r + u + d - 4.0 * c) / max(m, 1e-4);
    float de = smoothstep(0.05, 0.12, lap);
    vec4 nc = nrm(uv), nl = nrm(uv - vec2(px.x,0.0)), nr = nrm(uv + vec2(px.x,0.0)), nd = nrm(uv - vec2(0.0,px.y)), nu = nrm(uv + vec2(0.0,px.y));
    float ne = length(nc.xyz - nl.xyz) + length(nc.xyz - nr.xyz) + length(nc.xyz - nd.xyz) + length(nc.xyz - nu.xyz);
    ne = smoothstep(0.7, 1.15, ne) * step(1e-5, c);
    float ie = step(0.002, abs(nc.a - nl.a)) + step(0.002, abs(nc.a - nr.a)) + step(0.002, abs(nc.a - nd.a)) + step(0.002, abs(nc.a - nu.a));
    ie = clamp(ie, 0.0, 1.0) * step(1e-5, max(c, m));
    return max(max(de, ne), ie);
  }
  void main(){
    vec3 col = texture2D(tColor, vUv).rgb;
    float z = texture2D(tDepth, vUv).r; float dist = z >= 0.99999 ? 1000.0 : lin(z);
    // ajuste 3: largura pelo tamanho na tela (pixels por metro naquela distância), não pela distância
    float pxm = res.y / (2.0 * max(dist, 0.05) * tanHalf);
    float tt = clamp((log(pxm) - 5.5) / 2.5, 0.0, 1.0);
    float w = (1.15 + 2.0 * pow(tt, 1.6)) * lineScale;
    float e = edgeAt(vUv, w); e = max(e, edgeAt(vUv, w * 0.55)); e = max(e, 0.85 * edgeAt(vUv, w * 0.28));
    e *= mix(1.0, 0.45, smoothstep(25.0, 90.0, dist));
    gl_FragColor = vec4(mix(col, inkCol, clamp(e, 0.0, 1.0)), 1.0);
  }`, {
  tColor: { value: colorRT.texture }, tNorm: { value: normRT.texture }, tDepth: { value: normRT.depthTexture },
  res: { value: new THREE.Vector2(W, H) }, near: { value: camera.near }, far: { value: camera.far }, inkCol: U.inkCol, lineScale: { value: 1.0 }, tanHalf: { value: 0.47 },
});
const finalPass = quad(/* glsl */`
  uniform sampler2D tInk; uniform sampler2D tDepth; uniform vec2 res; uniform float near; uniform float far;
  uniform float focus; uniform float aperture; uniform float frame; uniform float grain; uniform vec2 blurDir; uniform float vig; uniform vec3 grade;
  varying vec2 vUv;
  float lin(float z){ float n = z * 2.0 - 1.0; return 2.0 * near * far / (far + near - n * (far - near)); }
  float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  float coc(vec2 uv){ float z = texture2D(tDepth, uv).r; float d = z >= 0.99999 ? 400.0 : lin(z); return clamp(abs(d - focus) / d * aperture, 0.0, 16.0); }
  void main(){
    vec3 col = texture2D(tInk, vUv).rgb;
    float c = coc(vUv);
    if (c > 0.6) {
      vec3 acc = col; float ws = 1.0;
      for (int i = 0; i < 32; i++) { float a = float(i) * 2.39996; float r = sqrt(float(i) + 0.5) / sqrt(32.0);
        vec2 o = vec2(cos(a), sin(a)) * r * c / res; float cs = coc(vUv + o);
        float wg = smoothstep(0.0, 1.0, cs / max(c, 0.001) + 0.15); acc += texture2D(tInk, vUv + o).rgb * wg; ws += wg; }
      col = acc / ws;
    }
    if (length(blurDir) > 0.5) { vec3 acc = vec3(0.0); for (int i = 0; i < 24; i++) acc += texture2D(tInk, vUv + blurDir / res * (float(i) / 23.0 - 0.5)).rgb; col = acc / 24.0; }
    col *= grade;
    col = mix(vec3(dot(col, vec3(0.299, 0.587, 0.114))), col, 1.08);
    col = mix(col, 0.8 + (col - 0.8) * 0.4, step(0.8, col));
    vec2 q = vUv - 0.5; col *= 1.0 - vig * dot(q * vec2(1.0, 0.7), q * vec2(1.0, 0.7)) * 1.6;
    float g = hash(vUv * res + frame * 17.13) - 0.5, g2 = hash(floor(vUv * res / 2.0) + frame * 3.7) - 0.5;
    col += vec3(g * 0.9 + g2 * 0.5, g * 0.85 + g2 * 0.45, g * 1.0 + g2 * 0.55) * grain;
    gl_FragColor = vec4(col, 1.0);
  }`, {
  tInk: { value: inkRT.texture }, tDepth: { value: normRT.depthTexture }, res: { value: new THREE.Vector2(W, H) },
  near: { value: camera.near }, far: { value: camera.far }, focus: { value: 10 }, aperture: { value: 0 },
  frame: { value: 0 }, grain: { value: 0.06 }, blurDir: { value: new THREE.Vector2(0, 0) }, vig: { value: 0.25 }, grade: { value: new THREE.Vector3(1, 1, 1) },
});

// ---------------------------------------------------------------- luz por lugar (receitas de cor de imagem-e-traco.md §4)
const LOOKS = {
  praca: { luz: [-0.62, 0.52, 0.42], lit: '#fff3e2', sh: '#2b3a78', mix: 0.55, mul: 0.45, amb: 0.0, fog: '#ecd5c4', fn: 14, ff: 75, fm: 0.42, top: '#8daeda', hor: '#f2dcc8', grade: [1.0, 1.0, 1.0] },
  praca_tarde: { luz: [-0.35, 0.38, -0.86], lit: '#ffcf98', sh: '#3a2f6e', mix: 0.58, mul: 0.42, amb: 0.0, fog: '#f2c49a', fn: 10, ff: 60, fm: 0.5, top: '#e59a78', hor: '#ffd7a2', grade: [1.03, 0.99, 0.95] },
  sala: { luz: [-0.55, 0.55, -0.62], lit: '#ffdcae', sh: '#2a2d62', mix: 0.5, mul: 0.5, amb: 0.08, fog: '#3d3152', fn: 1.0, ff: 9, fm: 0.22, top: '#f6e3c4', hor: '#fbeed8', grade: [1.0, 1.0, 1.0], vitral: '#5a3e1c' },
  sala_tarde: { pele: '#ffd2a8', luz: [-0.8, 0.32, -0.45], lit: '#ffb57a', sh: '#43306c', mix: 0.55, mul: 0.45, amb: 0.06, fog: '#4a2f45', fn: 1.0, ff: 9, fm: 0.25, top: '#f2b27c', hor: '#ffd3a0', grade: [1.03, 0.98, 0.95], vitral: '#6a3a14' },
  sala_noite: { pele: '#e8a060', luz: [-0.6, 0.55, -0.55], lit: '#86a2f2', sh: '#18266a', mix: 0.55, mul: 0.45, amb: 0.06, fog: '#171f35', fn: 0.8, ff: 7, fm: 0.35, top: '#171f35', hor: '#192241', grade: [0.98, 0.98, 1.03], vitral: '#0e1a3a' },
};
function setLook(name) {
  const L = LOOKS[name];
  U.lightDir.value.set(...L.luz).normalize();
  U.litTint.value.set(L.lit); U.shadowTint.value.set(L.sh); U.shadowMix.value = L.mix; U.shadowMul.value = L.mul; U.ambient.value = L.amb;
  U.fogColor.value.set(L.fog); U.fogNear.value = L.fn; U.fogFar.value = L.ff; U.fogMax.value = L.fm;
  skyU.top.value.set(L.top); skyU.hor.value.set(L.hor); U.skinTint.value.set(L.pele || '#ffffff');
  finalPass.m.uniforms.grade.value.set(...L.grade); finalPass.m.uniforms.vig.value = 0.0; finalPass.m.uniforms.grain.value = 0.0;   // ajuste 5
  if (L.vitral && SALA.vitral) SALA.vitral.material.uniforms.uEmissive.value.set(L.vitral);
  if (SALA.janela_luz) SALA.janela_luz.material.uniforms.uEmissive.value.set(name === 'sala_noite' ? '#101a38' : name === 'sala_tarde' ? '#a8501c' : '#a87436');
  shafts.visible = name === 'sala' || name === 'sala_tarde';
}

// ---------------------------------------------------------------- mundo
let PRACA, SALA, ponteiroH, ponteiroM, portaArm, clockFace, gear, caixa, portaTorre;
const H0 = -2.24, M0 = -1.78;                       // 4h17 de verdade no mostrador
const chicks = [];
function repivot(m) { m.geometry.computeBoundingBox(); const c = new THREE.Vector3(); m.geometry.boundingBox.getCenter(c); m.geometry.translate(-c.x, -c.y, -c.z); m.position.add(c); return m; }
async function build() {
  const [gP, gS, gF] = await Promise.all(['praca', 'sala', 'filhote'].map((n) => load(`./assets/${n}.glb`)));
  PRACA = inkify(gP.scene, true); scene.add(gP.scene);
  SALA = inkify(gS.scene, true); scene.add(gS.scene);
  ponteiroH = PRACA.ponteiro_h; ponteiroM = PRACA.ponteiro_m;
  for (const p of [ponteiroH, ponteiroM]) p.position.set(0, 9.65, -4.40);
  clockFace = PRACA.relogio_mostrador;
  const cu = clockFace.material.uniforms; cu.uDecal.value = clockTexture(); cu.uDecalOn.value = 1;
  cu.uDecalM.value.makeTranslation(0, -9.65, 4.46); cu.uDecalBox.value.set(-1, -1, 2, 2);
  portaTorre = PRACA.torre_porta; portaTorre.position.z += 0.035;
  portaArm = SALA.porta_armario; portaArm.position.set(99.45, 1.25, -0.25); portaArm.scale.x = 2.0;
  if (SALA.engrenagens_esc) gear = repivot(SALA.engrenagens_esc);
  // parede da frente (a sala fica fechada; a única abertura é a janela)
  const pf = new THREE.Mesh(new THREE.BoxGeometry(5.0, 3.6, 0.2), ink(SALA.paredes ? '#' + SALA.paredes.material.uniforms.uColor.value.getHexString() : '#8a6a58'));
  pf.position.set(100, 1.8, 2.45); pf.layers.set(L_WORLD); pf.userData.nocast = true; scene.add(pf);
  // caixa de ferramentas
  caixa = new THREE.Group();
  const cb = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.16, 0.16), ink('#9c3424')); cb.position.y = 0.08; caixa.add(cb);
  const ca = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.03), ink('#3b2a22')); ca.position.y = 0.19; caixa.add(ca);
  const ct = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.025, 0.17), ink('#b8452f')); ct.position.y = 0.17; caixa.add(ct);
  caixa.traverse((o) => o.layers.set(L_WORLD)); scene.add(caixa);
  // filhotes (com asinhas)
  const base = {}; gF.scene.traverse((o) => { if (o.isMesh) base[o.name] = o; });
  inkify(gF.scene);
  for (const k of ['filhote_corpo']) { const u = base[k].material.uniforms; u.uColor.value.set('#e8b53c'); u.uSkin.value = 1; }
  const corAsa = '#' + base.filhote_corpo.material.uniforms.uColor.value.clone().multiplyScalar(0.85).getHexString();
  const spots = [[99.93, 1.085, -0.60, 0.25], [100.03, 1.09, -0.66, 0.0], [100.10, 1.085, -0.58, -0.3]];
  for (const [x, y, z, ry] of spots) {
    const grp = new THREE.Group(); grp.position.set(x, y, z); grp.rotation.y = ry;
    const body = new THREE.Group(); grp.add(body);
    body.add(base.filhote_corpo.clone()); body.add(base.filhote_olhos.clone());
    const bs = new THREE.Group(); bs.position.set(0, 0.105, 0.03); bs.add(base.filhote_bico_s.clone()); body.add(bs);
    const bi = new THREE.Group(); bi.position.set(0, 0.098, 0.028); bi.add(base.filhote_bico_i.clone()); body.add(bi);
    const asas = [];
    for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(0.042 * s, 0.07, -0.005);
      const w = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.012, 0.045), ink(corAsa)); w.position.set(0.025 * s, 0, 0); g.add(w); body.add(g); asas.push(g); }
    grp.traverse((o) => { if (o.isMesh) { o.layers.set(L_WORLD); if (!o.geometry.type.startsWith('Box')) o.position.set(0, 0, 0); } });
    scene.add(grp); chicks.push({ grp, body, bs, bi, asas, home: V(x, y, z), ry, k: [1.0, 1.12, 0.92][chicks.length] });
  }
  const cx = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.36), ink('#9a6a4c')); cx.position.set(100.38, 0.13, 0.36); cx.layers.set(L_WORLD); scene.add(cx);
  for (const n of ['dirceu', 'bia', 'americo', 'zuleide']) await loadRig(n);
  addShaft(V(97.75, 2.35, 0.2), V(100.2, 0.6, -0.1), 1.3, 1.7, '#ffcf8a', 0.16);
  addShaft(V(97.75, 2.05, 0.7), V(100.9, 0.2, 1.0), 0.6, 1.0, '#ffcf8a', 0.10);
}

// ---------------------------------------------------------------- atores: olhar, IK de braço, andar
const _w = (b) => b.getWorldPosition(new THREE.Vector3());
function toLocalDir(R, v) { return v.clone().applyQuaternion(R.root.quaternion.clone().invert()); }
function ik(R, lado, alvoW, poleL) {
  const S = lado === 'D' ? 'Right' : 'Left';
  const A = R.bones[S + 'Arm'], F = R.bones[S + 'ForeArm'], Hd = R.bones[S + 'Hand']; if (!A || !F || !Hd) return;
  const pa = _w(A), pf = _w(F), ph = _w(Hd);
  const a = pa.distanceTo(pf), b = pf.distanceTo(ph);
  const dv = alvoW.clone().sub(pa); let d = dv.length();
  d = Math.min(Math.max(d, Math.abs(a - b) + 1e-3), a + b - 1e-3);
  const n = dv.normalize();
  const pole = V(...(poleL || [lado === 'D' ? -0.5 : 0.5, -1, -0.45])).applyQuaternion(R.root.quaternion);
  const m = pole.clone().sub(n.clone().multiplyScalar(pole.dot(n))).normalize();
  const c = (a * a + d * d - b * b) / (2 * a * d), s = Math.sqrt(Math.max(0, 1 - c * c));
  const E = pa.clone().addScaledVector(n, a * c).addScaledVector(m, a * s);
  const T = pa.clone().addScaledVector(n, d);
  aimBone(R, S + 'Arm', S + 'ForeArm', toLocalDir(R, E.clone().sub(pa)).toArray());
  aimBone(R, S + 'ForeArm', S + 'Hand', toLocalDir(R, T.clone().sub(E)).toArray());
}
function ombro(R, lado) { return _w(R.bones[(lado === 'D' ? 'Right' : 'Left') + 'Arm']); }
function olharLista(R, alvoW, k = 1) {      // ajuste 7: o giro se divide entre coluna, pescoço e cabeça
  const h = _w(R.bones.Head); const d = toLocalDir(R, alvoW.clone().sub(h));
  const yaw = clamp(Math.atan2(d.x, d.z) * 57.3, -75, 75) * k;
  const pit = clamp(-Math.atan2(d.y, Math.hypot(d.x, d.z)) * 57.3, -55, 35) * k;
  return [['Spine', [0, 1, 0], yaw * 0.15], ['neck', [0, 1, 0], yaw * 0.3], ['Head', [0, 1, 0], yaw * 0.55],
    ['Spine', [1, 0, 0], pit * 0.2], ['neck', [1, 0, 0], pit * 0.35], ['Head', [1, 0, 0], pit * 0.45]];
}
function pernas(ph, amp) {
  const s = Math.sin(ph) * amp;
  const kR = Math.max(0, Math.sin(ph + 1.9)) * amp * 1.5, kL = Math.max(0, -Math.sin(ph + 1.9)) * amp * 1.5;
  return [['aim', 'RightUpLeg', 'RightLeg', [0, -1, s]], ['aim', 'RightLeg', 'RightFoot', [0, -1, s - kR]],
    ['aim', 'LeftUpLeg', 'LeftLeg', [0, -1, -s]], ['aim', 'LeftLeg', 'LeftFoot', [0, -1, -s - kL]]];
}
// ator(R, pos, yaw, o): o.olha (ponto do mundo), o.k (quanto do olhar), o.inclina (graus, + = para frente),
// o.passo [fase, amplitude], o.mD / o.mE (alvo da mão no mundo; nulo = braço solto), o.poleD / o.poleE
function ator(R, pos, yaw, o = {}) {
  placeRig(R, pos, yaw);
  if (o.passo) R.root.position.y += Math.abs(Math.sin(o.passo[0])) * o.passo[1] * 0.06;
  poseRig(R, []);
  const L = [];
  if (o.inclina) L.push(['Spine', [1, 0, 0], o.inclina * 0.6], ['Spine01', [1, 0, 0], o.inclina * 0.4]);
  if (o.passo) L.push(...pernas(o.passo[0], o.passo[1]));
  const s = o.passo ? Math.sin(o.passo[0]) * o.passo[1] : 0;
  L.push(['aim', 'RightArm', 'RightForeArm', [-0.17, -1, 0.04 - s * 0.9]], ['aim', 'RightForeArm', 'RightHand', [-0.08, -1, 0.22 - s * 0.5]],
    ['aim', 'LeftArm', 'LeftForeArm', [0.17, -1, 0.04 + s * 0.9]], ['aim', 'LeftForeArm', 'LeftHand', [0.08, -1, 0.22 + s * 0.5]]);
  poseRig(R, L);
  if (o.olha) { const extra = olharLista(R, o.olha, o.k ?? 1); poseRig(R, [...L, ...extra]); }
  if (o.mD) ik(R, 'D', o.mD, o.poleD);
  if (o.mE) ik(R, 'E', o.mE, o.poleE);
  R.root.updateMatrixWorld(true);
}
const rosto = (R, f = 0.1) => _w(R.bones.Head).add(V(0, f, 0));
const frente = (R) => V(Math.sin(R.root.rotation.y), 0, Math.cos(R.root.rotation.y));

// ---------------------------------------------------------------- câmera: chaves com curva (biblioteca de camera-e-montagem.md §3)
const CV = {
  lin: (u) => u,
  sk: (u) => 1 - Math.pow(1 - u, 2.8) * (1 + 2.8 * u),        // pico a 0,36 da duração
  whip: (u) => 1 - Math.pow(1 - u, 5) * (1 + 5 * u),         // chicote de entrada: ataque curto, cauda longa
  in: (u) => Math.pow(u, 2.4),                               // chicote de saída (acelera até o corte)
  crash: (u) => Math.pow(u, 1.6),                            // bate e para seco
  out: (u) => 1 - Math.pow(1 - u, 3),                        // entra rápido, freia longo
};
// K = [[quadro, pos, alvo, fov, curva], ...]; a curva da chave B vale do A até o B
function cam(f, K, extra = {}) {
  let i = 0; while (i < K.length - 2 && f > K[i + 1][0]) i++;
  const A = K[i], B = K[i + 1]; const u = CV[B[4] || 'sk'](seg(f, A[0], B[0]));
  return { pos: lerpV(V(...A[1]), V(...B[1]), u), tgt: lerpV(V(...A[2]), V(...B[2]), u), fov: lerp(A[3], B[3], u), ...extra };
}
const orb = (c, r, ang, y) => V(c.x + Math.sin(ang * Math.PI / 180) * r, y, c.z + Math.cos(ang * Math.PI / 180) * r);
const CLOCK = V(0, 9.65, -4.45);

// ---------------------------------------------------------------- filhotes
function ninho(f, g = 1.0) {
  chicks.forEach((c, i) => {
    c.grp.visible = true; c.grp.position.copy(c.home); c.grp.rotation.set(0, c.ry + Math.sin(f * 0.07 + i * 2) * 0.15, 0);
    c.grp.scale.setScalar(c.k * g);
    c.body.position.y = 0.004 * Math.abs(Math.sin(f * 0.35 + i * 1.7));
    c.bi.rotation.x = 0; c.bs.rotation.x = 0; c.asas.forEach((a) => (a.rotation.z = 0));
  });
}
function piar(c, f, f0, f1) { const on = f >= f0 && f < f1 && Math.floor((f - f0) / 3) % 2 === 0; c.bi.rotation.x = on ? 0.55 : 0; c.bs.rotation.x = on ? -0.25 : 0; }
function bater(c, f, amp = 1.0) { const a = Math.sin(f * 1.6) * 0.9 * amp; c.asas[0].rotation.z = -a; c.asas[1].rotation.z = a; }

// ---------------------------------------------------------------- roteiro → cartelas (sem narração: tempo de leitura)
const FRASES = [["O relojoeiro", "sobe a torre", "com as ferramentas", "e não conserta", "nada."], ["Há três dias,", "o relógio da praça", "marca 4h17."],
  ["A cidade inteira", "chega atrasada."], ["Ele cuida", "desse relógio", "há 40 anos."], ["Conserta", "isso hoje!"], ["Ele sobe de novo,", "agora com a neta."],
  ["Sem barulho."], ["Ele abre o armário", "bem devagar."], ["Entre as engrenagens,", "um ninho."], ["Três filhotes."], ["Todo dia,", "os dois sobem", "para contar."],
  ["Dia cinco."], ["Dia 12."], ["Dia 19."], ["No dia 21,", "o menor", "vai até a beirada."], ["Vai!"], ["Ele cai."], ["Bate as asas."], ["E voa."],
  ["Só então o velho", "dá corda no relógio."], ["40 anos de ofício."], ["21 dias parado."], ["Nenhum filhote", "perdido."]];
const CAPS = []; { let t = 0;
  for (const fr of FRASES) { fr.forEach((c, j) => { const d = Math.min(1.15, Math.max(0.5, 0.32 + 0.045 * c.length)); const a = Math.round(t * 24), b = Math.round((t + d) * 24); CAPS.push([a, b, c, j === fr.length - 1]); t = b / 24 + 1 / 24; }); t += 0.3 - 1 / 24; }
  for (let i = 0; i < CAPS.length - 1; i++) CAPS[i][1] = CAPS[i + 1][0] - 1; }   // legenda.md: 1 quadro vazio entre cartelas
const FRAMES = 1084;

// ---------------------------------------------------------------- tomadas (TOMADAS.md); a, b em quadros
const yawTo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
const SALA_D = V(99.85, 0, 0.22), SALA_B = V(100.38, 0.26, 0.36);
const NINHO = V(100.02, 1.1, -0.62);
const SHOTS = [];
function S(a, b, look, o, anima, cm) { SHOTS.push({ a, b, look, ...o, anima, cam: cm }); }

// T1 · praça: o relojoeiro na porta da torre, a torre
S(0, 44, 'praca', { light: [-0.4, 0.75, -0.55], sh: [V(0, 3, -3), 9] }, (f) => {
  const D = RIG.dirceu; ator(D, V(0.4, 0, -3.0), Math.PI + 0.15, { olha: CLOCK, k: lerp(0.35, 0.6, ease(seg(f, 2, 16))), mD: null });
  const h = _w(D.bones.RightHand); caixa.visible = true; caixa.position.copy(h).add(V(0, -0.22, 0)); caixa.rotation.y = D.root.rotation.y;
}, (f) => cam(f, [[0, [1.1, 0.85, -4.3], [0.36, 1.42, -2.95], 44], [21, [1.12, 1.02, -4.18], [0.36, 1.45, -2.95], 42, 'lin'],
  [36, [1.7, 2.3, -0.9], [0.0, 9.5, -4.45], 52, 'sk'], [39, [1.72, 2.35, -0.88], [0.05, 9.6, -4.45], 52, 'lin'], [44, [1.75, 2.4, -0.85], [5.0, 10.5, -4.0], 52, 'in']], { ap: f < 21 ? 4 : 0 }));

// T2 · sala: o velho no armário aberto, não conserta, a porta fecha
S(44, 116, 'sala', { sh: [V(100, 1, 0), 3.5] }, (f) => {
  const D = RIG.dirceu; const desce = ease(seg(f, 74, 82));
  const dentroE = V(99.75, 1.22, -0.42), dentroD = V(100.1, 1.2, -0.4);
  const pos = f < 96 ? SALA_D : V(100.1, 0, 0.6);
  ator(D, pos, Math.PI, { olha: NINHO, k: 0.8, inclina: f < 80 ? 10 : 4,
    mE: desce < 1 ? lerpV(dentroE, _w(D.bones.LeftArm).add(V(0.05, -0.55, 0.05)), desce) : null,
    mD: desce < 1 ? lerpV(dentroD, _w(D.bones.RightArm).add(V(-0.05, -0.55, 0.05)), desce) : null });
  caixa.visible = true; caixa.position.set(99.35, 0, 0.6); caixa.rotation.y = 0.4;
  portaArm.rotation.y = lerp(-1.95, 0, ease(seg(f, 96, 105)));
  ninho(f, 1.0);
}, (f) => {
  if (f < 72) return cam(f, [[44, [101.6, 1.35, 1.95], [103.4, 1.4, -0.2], 50], [54, [101.0, 1.35, 1.6], [100.0, 1.4, -0.65], 50, 'whip'], [72, [100.88, 1.38, 1.45], [100.0, 1.42, -0.65], 49, 'lin']], { ap: 2 });
  if (f < 96) { const h = rosto(RIG.dirceu, 0.08); return cam(f, [[72, [100.18, 1.36, -0.5], [99.85, 1.5, 0.22], 46], [96, [100.15, 1.37, -0.44], [99.85, 1.5, 0.22], 45, 'lin']], { tgt: h, ap: 5 }); }
  return cam(f, [[93, [98.2, 1.55, 1.9], [99.85, 1.25, -0.3], 48], [100, [98.6, 1.45, 1.25], [99.9, 1.25, -0.3], 44, 'crash'], [109, [98.68, 1.44, 1.15], [99.9, 1.25, -0.3], 44, 'lin'], [116, [99.55, 1.3, 0.12], [99.95, 1.25, -0.3], 44, 'in']], { ap: 0 });
});

// T3 · praça: a praça, o relógio, 4h17
S(116, 194, 'praca', { sh: [V(0, 3, -2), 18] }, (f) => {
  const A = RIG.americo; ator(A, V(1.1, 0, -3.4), 0.25, { olha: _w(A.bones.RightHand).add(V(0, -0.05, 0.05)), k: 0.7, mD: V(0.95, 1.25, -3.05), poleD: [-0.9, -1, 0] });
  const Z = RIG.zuleide; const zz = seg(f, 110, 160); ator(Z, V(lerp(-7.5, -1.5, zz), 0, lerp(2.0, 3.4, zz)), 1.35, { passo: [f * 0.55, 0.55], inclina: 14 });
}, (f) => cam(f, [[116, [7.8, 2.6, 9.0], [-0.5, 4.3, -4.0], 56], [138, [6.9, 3.6, 7.8], [-0.4, 4.8, -4.0], 55, 'lin'],
  [163, [2.4, 7.4, 1.0], [0, 9.6, -4.45], 46, 'sk'], [169, [0.55, 9.45, -1.05], [0, 9.65, -4.45], 40, 'crash'], [188, [0.5, 9.47, -1.2], [0.0, 9.65, -4.45], 40, 'lin'],
  [194, [0.45, 9.3, -1.25], [0.0, 6.5, -4.45], 44, 'in']]));

// T4 · praça: a carteira correndo; o prefeito na porta
S(194, 251, 'praca', { sh: [V(0, 2, 0), 12], dr: 1.5 }, (f) => {
  const Z = RIG.zuleide; const zz = seg(f, 190, 236); const zp = V(lerp(-2.2, -0.9, zz), 0, lerp(-0.6, 5.4, zz));
  ator(Z, zp, 0.22, { passo: [f * 0.6, 0.6], inclina: 15 });
  const A = RIG.americo; const olhaTorre = f > 238;
  ator(A, V(1.1, 0, -3.4), 0.25, { olha: olhaTorre ? CLOCK : _w(A.bones.RightHand), k: 0.8, mD: V(0.95, 1.25, -3.05), poleD: [-0.9, -1, 0] });
}, (f) => {
  const Z = RIG.zuleide; const zc = _w(Z.bones.Spine02 || Z.bones.Spine).add(V(0, 0.1, 0));
  if (f < 224) return cam(f, [[194, [-0.5, 1.15, 6.2], [-1.8, 4.5, -0.8], 50], [202, [-0.5, 1.1, 6.6], zc.toArray(), 50, 'whip'], [224, [-0.4, 1.1, 7.0], zc.toArray(), 50, 'lin']], { ap: 2 });
  return cam(f, [[224, [-0.4, 1.1, 7.0], zc.toArray(), 50], [234, [0.3, 1.45, 1.6], [1.1, 1.75, -3.4], 44, 'sk'], [245, [0.4, 1.5, 0.9], [1.1, 1.85, -3.4], 42, 'lin'], [251, [0.45, 1.5, 0.8], [4.5, 1.9, -3.0], 42, 'in']], { ap: 2 });
});

// T5 · praça: o velho e o relógio (ombro → órbita → rosto)
const PD = V(0.6, 0, -1.6);
S(251, 320, 'praca', { sh: [V(0.5, 2, -2.5), 7] }, (f) => {
  const D = RIG.dirceu; ator(D, PD, Math.PI, { olha: CLOCK, k: 0.55 });
}, (f) => {
  const c = rosto(RIG.dirceu, 0.06);
  if (f < 270) return cam(f, [[251, [2.6, 1.7, -0.2], [1.6, 4.0, -4.5], 50], [257, [1.1, 1.72, -0.2], [0.3, 2.55, -4.5], 55, 'whip'], [270, [1.05, 1.74, -0.32], [0.3, 2.7, -4.5], 55, 'lin']]);
  const a = f < 293 ? lerp(28, 150, CV.sk(seg(f, 270, 293))) : lerp(150, 156, seg(f, 293, 320));
  const r = f < 293 ? 1.15 : lerp(1.12, 0.88, seg(f, 293, 320));
  const y = f < 293 ? lerp(1.78, 1.36, CV.sk(seg(f, 270, 293))) : 1.36 + 0.03 * seg(f, 293, 320);
  return { pos: orb(c, r, a, y), tgt: c, fov: f < 293 ? 46 : 40, ap: f < 293 ? 3 : 6 };
});

// T6 · praça: o prefeito exige
const PA = V(-0.45, 0, -2.75);
S(320, 363, 'praca', { sh: [V(0, 2, -2), 6] }, (f) => {
  const D = RIG.dirceu, A = RIG.americo;
  ator(D, PD, yawTo(PD, PA), { olha: rosto(A, 0.05), k: 0.7 });
  const sh = ombro(A, 'D'); const ant = ease(seg(f, 326, 336)), bate = back(seg(f, 336, 341));
  const peito = V(-0.62, 1.45, -2.55); const cima = sh.clone().add(CLOCK.clone().sub(sh).normalize().multiplyScalar(0.9));
  ator(A, PA, yawTo(PA, PD), { olha: f < 338 ? rosto(D, 0.05) : CLOCK, k: f < 338 ? 0.8 : 0.5,
    mD: f < 336 ? lerpV(_w(A.bones.RightArm).add(V(0.05, -0.6, 0.05)), peito, ant) : lerpV(peito, cima, bate).add(V(0, 0.01 * Math.sin(f * 2.1) * (f > 341 ? 1 : 0), 0)) });
}, (f) => cam(f, [[318, [2.1, 1.4, -0.8], [-0.45, 1.85, -2.75], 50], [325, [1.32, 1.42, -1.45], [-0.45, 1.92, -2.75], 42, 'crash'], [363, [1.28, 1.42, -1.52], [-0.42, 1.95, -2.75], 41, 'lin']], { ap: 6, focus: 2.25 }));

// T7 · praça → sala: sobem de novo, agora com a neta
S(363, 390, 'praca', { light: [-0.3, 0.5, -0.8], sh: [V(0, 2, -2), 7], dr: 0 }, (f) => {
  const u = seg(f, 356, 394); const D = RIG.dirceu, B = RIG.bia;
  ator(D, V(0.32, 0, lerp(-0.4, -3.0, u)), Math.PI, { passo: [f * 0.42, 0.35] });
  ator(B, V(-0.3, 0, lerp(-0.2, -2.75, u)), Math.PI, { passo: [f * 0.5 + 1.0, 0.42], olha: rosto(D), k: 0.4 });
  portaTorre.material.uniforms.uColor.value.set('#140d0b');
}, (f) => cam(f, [[363, [0.05, 1.15, 2.0], [0.0, 1.4, -4.5], 50], [382, [0.04, 1.22, 0.1], [0.0, 1.3, -4.6], 50, 'lin'], [390, [0.02, 1.15, -3.3], [0.0, 1.1, -4.6], 50, 'in']]));
S(390, 421, 'sala', { light: [0.15, 0.45, -0.88], sh: [V(100, 1, 0), 3.5] }, (f) => {
  ator(RIG.dirceu, SALA_D, Math.PI, { olha: V(100.0, 1.3, -0.6), k: 0.6 });
  ator(RIG.bia, SALA_B, Math.PI, { olha: rosto(RIG.dirceu), k: 0.5 });
  portaArm.rotation.y = 0; ninho(f, 1.0);
}, (f) => cam(f, [[390, [100.12, 1.1, 2.25], [100.1, 1.5, -1.5], 50], [404, [100.13, 1.18, 1.75], [100.1, 1.55, -1.5], 50, 'out'], [421, [100.14, 1.2, 1.62], [100.1, 1.56, -1.5], 50, 'lin']]));

// T8 · sala: sem barulho; o armário abre; os rostos
S(421, 505, 'sala', { sh: [V(100, 1, 0), 3.5] }, (f) => {
  const D = RIG.dirceu, B = RIG.bia;
  ator(B, SALA_B, Math.PI, { olha: f < 449 ? rosto(D) : V(100.0, 1.15, -0.6), k: 0.6 });
  const vira = ease(seg(f, 423, 429)); const dedo = ease(seg(f, 425, 430)) * (1 - ease(seg(f, 441, 447)));
  let boca = null;
  if (f < 449) { ator(D, SALA_D, Math.PI, { olha: lerpV(V(100.0, 1.3, -0.6), rosto(B), vira), k: 0.75 }); const fr = frente(D).lerp(rosto(B).sub(rosto(D)).setY(0).normalize(), vira * 0.7).normalize(); boca = _w(D.bones.Head).add(V(0, -0.01, 0)).addScaledVector(fr, 0.16); }
  ator(D, SALA_D, Math.PI, { olha: f < 449 ? lerpV(V(100.0, 1.3, -0.6), rosto(B), vira) : V(100.0, 1.2, -0.6), k: 0.75,
    inclina: 6 * vira });   // o psiu com a mão aberta do modelo cobria o rosto: fica só a virada para a neta
  portaArm.rotation.y = lerp(0, -1.95, ease(seg(f, 451, 472))); ninho(f, 1.0);
}, (f) => {
  if (f < 449) { const h = rosto(RIG.dirceu, 0.05); return cam(f, [[421, [100.9, 1.38, 0.42], [99.85, 1.5, 0.22], 44], [449, [100.86, 1.39, 0.44], [99.85, 1.5, 0.22], 43, 'lin']], { tgt: h, ap: 6 }); }
  return cam(f, [[449, [100.02, 1.28, -0.84], [100.1, 1.4, 0.5], 54], [479, [100.04, 1.3, -0.68], [100.1, 1.42, 0.5], 50, 'lin'], [505, [100.08, 1.33, -0.42], [100.1, 1.42, 0.5], 46, 'lin']], { ap: 3, focus: 0.75 });
});

// T9 · sala: as engrenagens, o ninho, os filhotes
S(505, 590, 'sala', { sh: [V(100, 1, -0.3), 2.5] }, (f) => {
  ator(RIG.dirceu, SALA_D, Math.PI, { olha: NINHO, k: 0.8, inclina: 8 }); ator(RIG.bia, SALA_B, Math.PI, { olha: NINHO, k: 0.7, inclina: 8 });
  portaArm.rotation.y = -1.95; ninho(f, 1.0); chicks.forEach((c, i) => piar(c, f, 562 + i * 2, 578 + i * 2));
}, (f) => cam(f, [[505, [100.75, 1.68, 0.5], [100.0, 1.12, -0.6], 50], [512, [100.55, 1.6, 0.3], [100.0, 1.12, -0.6], 50, 'whip'], [536, [100.08, 1.42, 0.02], [100.02, 1.12, -0.62], 42, 'sk'],
  [550, [100.05, 1.38, -0.06], NINHO.toArray(), 40, 'out'], [557, [100.05, 1.38, -0.07], NINHO.toArray(), 40, 'lin'], [563, [100.03, 1.32, -0.12], [100.02, 1.12, -0.62], 38, 'crash'], [590, [100.02, 1.32, -0.14], [100.02, 1.12, -0.62], 38, 'lin']], { ap: 4 }));

// T10 · sala: todo dia, os dois sobem para contar
S(590, 658, 'sala', { sh: [V(100, 1, 0), 3.5] }, (f) => {
  const D = RIG.dirceu, B = RIG.bia;
  ator(B, SALA_B, Math.PI, { olha: NINHO, k: 0.7, inclina: f < 609 ? lerp(4, 12, seg(f, 590, 600)) : 10 });
  const toque = f >= 632 ? 0.02 * Math.max(0, Math.sin((f - 632) * 0.75)) : 0;
  ator(D, SALA_D, Math.PI, { olha: NINHO, k: 0.8, inclina: 8, mD: f >= 630 ? V(100.05, 1.22 - toque, -0.33) : null, poleD: [-0.4, -1, -0.3] });
  portaArm.rotation.y = -1.95; ninho(f, 1.0);
}, (f) => {
  if (f < 609) { const h = rosto(RIG.bia, 0.06); return cam(f, [[588, [100.3, 1.19, -0.46], [100.38, 1.3, 0.36], 40], [609, [100.31, 1.2, -0.38], [100.38, 1.3, 0.36], 39, 'lin']], { tgt: h, ap: 5 }); }
  if (f < 632) return cam(f, [[609, [102.15, 1.5, 1.6], [100.05, 1.15, -0.15], 50], [632, [101.9, 1.55, 1.9], [100.05, 1.15, -0.15], 50, 'lin']]);
  return cam(f, [[632, [100.82, 1.7, 1.1], [100.0, 1.15, -0.42], 44], [658, [100.78, 1.68, 1.02], [100.0, 1.15, -0.42], 43, 'lin']], { ap: 4, focus: 1.7 });
});

// T11 · sala: dia cinco, dia 12, dia 19 (mesmo quadro, luz trocada)
S(658, 728, 'sala', { dr: 2.5, sh: [V(100, 1, -0.3), 2.5], lookAt: (f) => (f < 686 ? 'sala' : f < 708 ? 'sala_tarde' : 'sala_noite') }, (f) => {
  ator(RIG.dirceu, SALA_D, Math.PI, { olha: NINHO, k: 0.8 }); RIG.dirceu.root.visible = false;
  portaArm.rotation.y = -1.95; ninho(f, f < 686 ? 1.15 : f < 708 ? 1.35 : 1.55);
  if (f >= 686) chicks.forEach((c, i) => c.grp.rotation.y = c.ry + [0.4, -0.3, 0.2][i] * (f < 708 ? 1 : -1));
}, (f) => cam(f, [[656, [100.02, 1.4, 0.06], [100.02, 1.12, -0.62], 42], [728, [100.02, 1.35, -0.1], [100.02, 1.12, -0.62], 42, 'lin']], { ap: 4 }));

// T12 · sala: no dia 21, o menor vai até a beirada; "Vai!"
const C2 = () => chicks[2];
function chick2(f) {   // o caminho do menor: pulinhos até a beirada, cai, bate as asas, sai pela janela
  const c = C2(); const p = c.home.clone(); let ry = 0, asa = 0;
  const hops = [[768, 774], [778, 784], [788, 794]];
  let zh = 0, yh = 0; hops.forEach(([a, b], i) => { const u = seg(f, a, b); zh += u * 0.105; yh = Math.max(yh, Math.sin(Math.PI * u) * 0.035 * (u > 0 && u < 1 ? 1 : 0)); });
  p.z += zh; p.y = lerp(c.home.y, 1.045, seg(f, 766, 790)) + yh;
  if (f >= 819) { const u = seg(f, 819, 838); p.y = 1.045 - 0.62 * Math.pow(u, 1.8); p.z += 0.06 * u; }
  if (f >= 838) { const u = seg(f, 838, 872); p.y = lerp(0.425, 0.95, CV.sk(u)); p.x = lerp(c.home.x, 99.3, CV.sk(u)); p.z = lerp(-0.21, -0.1, u); asa = 1; ry = lerp(0, -1.4, ease(u)); }
  if (f >= 872) { const u = seg(f, 872, 892); p.y = lerp(0.95, 2.0, CV.sk(u)); p.x = lerp(99.3, 96.9, CV.sk(u)); p.z = lerp(-0.1, -0.36, u); asa = 1; ry = -1.6; }
  if (f >= 830 && f < 838) asa = seg(f, 830, 838);
  return { p, ry, asa };
}
S(728, 819, 'sala', { sh: [V(100, 1, 0), 3.5] }, (f) => {
  const D = RIG.dirceu, B = RIG.bia; ninho(f, 1.6); portaArm.rotation.y = -1.95;
  const c = C2(); const m = chick2(f); c.grp.position.copy(m.p); if (f >= 750) c.body.position.y = 0.006 * Math.max(0, Math.sin((f - 750) * 0.4));
  ator(D, SALA_D, Math.PI, { olha: c.grp.position, k: 0.8, inclina: 8 });
  const sobe = back(seg(f, 798, 803)), ant = ease(seg(f, 791, 798)) * (1 - sobe);
  const bo = (l) => _w(B.bones[l + 'Arm']);
  ator(B, SALA_B, Math.PI, { olha: c.grp.position, k: 0.7, inclina: lerp(6, 16, sobe) - 6 * ant,
    mD: f >= 791 ? lerpV(bo('Right').add(V(0, -0.3, 0)).addScaledVector(frente(B), 0.08), bo('Right').add(V(0.04, -0.06, 0)).addScaledVector(frente(B), 0.2), sobe) : null,
    mE: f >= 791 ? lerpV(bo('Left').add(V(0, -0.3, 0)).addScaledVector(frente(B), 0.08), bo('Left').add(V(-0.04, -0.06, 0)).addScaledVector(frente(B), 0.2), sobe) : null });
  if (f >= 798) B.root.position.y += 0.03 * sobe - 0.02 * ant;
}, (f) => {
  const ch = C2().grp.position;
  if (f < 747) return cam(f, [[728, [101.5, 0.62, 1.75], [100.05, 1.22, -0.4], 50], [747, [101.38, 0.66, 1.62], [100.05, 1.22, -0.4], 50, 'lin']]);
  if (f < 766) return cam(f, [[747, [101.38, 0.66, 1.62], [100.05, 1.22, -0.4], 50], [753, [100.3, 1.3, -0.02], [100.1, 1.14, -0.58], 38, 'crash'], [766, [100.3, 1.3, -0.04], [100.1, 1.14, -0.56], 38, 'lin']], { ap: 4 });
  if (f < 798) return { pos: V(100.78, 1.17, lerp(0.12, 0.2, seg(f, 766, 798))), tgt: ch.clone().add(V(0, 0.02, 0)), fov: 40, ap: 3 };
  const h = rosto(RIG.bia, 0.08);
  return cam(f, [[798, [100.85, 1.15, 0.1], [100.2, 1.12, -0.3], 48], [804, [100.66, 1.3, -0.22], h.toArray(), 48, 'whip'], [819, [100.64, 1.31, -0.2], h.toArray(), 47, 'lin']], { ap: 4 });
});

// T13 · sala → fora: cai, bate as asas, voa pela janela
S(819, 893, 'sala', { sh: [V(99.5, 1, 0), 4], dr: 0 }, (f) => {
  ninho(f, 1.6); portaArm.rotation.y = -1.95; const c = C2(); const m = chick2(f);
  c.grp.position.copy(m.p); c.grp.rotation.y = c.ry + m.ry; if (m.asa > 0) bater(c, f, m.asa);
  ator(RIG.dirceu, SALA_D, Math.PI, { olha: c.grp.position, k: 0.8 }); ator(RIG.bia, SALA_B, Math.PI, { olha: c.grp.position, k: 0.8 });
}, (f) => {
  const ch = C2().grp.position.clone().add(V(0, 0.05, 0));
  if (f < 843) return { pos: V(100.75, lerp(1.1, 0.85, CV.sk(seg(f, 819, 840))), 0.55), tgt: ch, fov: 45, ap: 3 };
  if (f < 872) return { pos: V(98.9, lerp(0.62, 0.95, seg(f, 843, 872)), 1.2), tgt: ch, fov: 44, ap: 2 };
  const u = CV.in(seg(f, 872, 893));
  return { pos: lerpV(V(99.9, 1.35, 1.5), V(97.75, 1.95, -0.3), u), tgt: lerpV(ch.clone().add(V(-0.3, 0.05, 0)), V(96.0, 2.0, -0.35), u), fov: lerp(46, 56, u), ap: 0 };
});

// T14 · a engrenagem; o relógio anda
S(893, 919, 'sala', { sh: [V(100, 1, -0.2), 2.5] }, (f) => {
  const D = RIG.dirceu; ninho(f, 1.6); C2().grp.visible = false; portaArm.rotation.y = -1.95;
  const gira = Math.max(0, f - 899); if (gear) gear.rotation.z = -gira * 0.05;
  ator(D, V(99.95, 0, 0.02), Math.PI, { olha: V(100.0, 1.32, -0.55), k: 0.9, inclina: 12,
    mD: V(100.0 + 0.04 * Math.sin(gira * 0.3), 1.32 + 0.04 * Math.cos(gira * 0.3), -0.55), poleD: [-0.5, -1, -0.2] });
}, (f) => cam(f, [[891, [100.6, 1.5, 0.02], [100.0, 1.3, -0.5], 42], [913, [100.5, 1.46, -0.06], [100.0, 1.3, -0.52], 40, 'lin'], [919, [100.48, 1.45, -0.08], [100.0, 2.6, -0.52], 44, 'in']], { ap: 4 }));
S(919, 954, 'praca', { sh: [V(0, 6, -4), 8], dr: 0 }, (f) => {
  const ticks = [925, 937, 949].filter((q) => f >= q).length; ponteiroM.rotation.z = M0 - ticks * 0.1047;
  const c = C2(); c.grp.visible = true; c.grp.scale.setScalar(c.k * 1.9); const u = seg(f, 924, 948);
  c.grp.position.set(lerp(-1.9, 2.2, u), 9.95 + 0.25 * Math.sin(u * 6), -3.85); c.grp.rotation.y = 1.57; bater(c, f, 1);
}, (f) => cam(f, [[919, [0.55, 9.3, -2.3], [0.0, 12.0, -4.45], 44], [926, [0.45, 9.4, -2.3], [0.0, 9.65, -4.45], 40, 'whip'], [954, [1.6, 7.6, 1.2], [0.0, 9.3, -4.45], 46, 'sk']]));

// T15 · praça, fim de tarde: todos olham a torre
const FD = V(0.32, 0, -1.25), FB = V(-0.32, 0, -1.08);
S(954, FRAMES, 'praca_tarde', { sh: [V(0, 2, -2), 9], dr: (f) => (f < 986 ? 4 : f > 1060 ? 3 : 0) }, (f) => {
  ponteiroM.rotation.z = M0 - 3 * 0.1047 - (f - 954) * 0.004;
  ator(RIG.dirceu, FD, Math.PI, { olha: CLOCK, k: 0.55 }); ator(RIG.bia, FB, Math.PI, { olha: CLOCK, k: 0.6 });
  ator(RIG.americo, V(-2.6, 0, -2.3), Math.PI - 0.3, { olha: CLOCK, k: 0.8 }); ator(RIG.zuleide, V(2.4, 0, -1.9), Math.PI + 0.35, { olha: CLOCK, k: 0.8 });
  const c = C2(); c.grp.visible = true; c.grp.scale.setScalar(c.k * 2.2); const a = (f - 954) * 0.06;
  c.grp.position.set(Math.sin(a) * 2.6, 10.6 + 0.3 * Math.sin(a * 2), -6 + Math.cos(a) * 2.6); c.grp.rotation.y = a + 1.57; bater(c, f, 1);
}, (f) => {
  if (f < 988) return cam(f, [[952, [0.0, 1.0, 0.75], [0.0, 3.7, -4.5], 66], [988, [0.0, 1.02, 0.5], [0.0, 3.85, -4.5], 65, 'lin']], { ap: 0 });
  const c = V(0, 1.3, -1.15);
  if (f < 1016) { const u = CV.sk(seg(f, 986, 1002)); const a = lerp(8, 162, u); return { pos: orb(c, 1.55, a, lerp(1.3, 1.12, u)), tgt: c.clone().add(V(0, 0.1, 0)), fov: 46, ap: 4 }; }
  const u = CV.out(seg(f, 1016, 1066)); const p0 = orb(c, 1.55, 162, 1.12);
  return { pos: lerpV(p0, V(6.8, 6.2, 12.5), u).add(V(0.004 * Math.max(0, f - 1066), 0.002 * Math.max(0, f - 1066), 0)), tgt: lerpV(c.clone().add(V(0, 0.1, 0)), V(0, 4.6, -3.8), u), fov: lerp(46, 55, u), ap: lerp(4, 0, u) };
});

// ---------------------------------------------------------------- legenda (legenda.md): Futura Bold 73 px, #DAA500, contorno 10 px, sombra dura 5 px
const POP = [[0.83, 0.3], [0.95, 0.6], [1.05, 1.0], [1.02, 1.0]];
const capCtx = document.getElementById('cap').getContext('2d');
function drawCaption(f) {
  capCtx.clearRect(0, 0, W, H);
  const cur = CAPS.find((c) => f >= c[0] && f < c[1]); if (!cur) return;
  const k = f - cur[0]; const [sc, al] = POP[k] || [1, 1];
  capCtx.save(); capCtx.globalAlpha = al; capCtx.translate(540, 1534); capCtx.scale(sc, sc);
  capCtx.font = '73px "Futura Ink"'; capCtx.textAlign = 'center'; capCtx.textBaseline = 'middle'; capCtx.lineJoin = 'round';
  capCtx.strokeStyle = '#000'; capCtx.fillStyle = '#000'; capCtx.lineWidth = 10;
  capCtx.strokeText(cur[2], 0, 5); capCtx.fillText(cur[2], 0, 5);
  capCtx.strokeText(cur[2], 0, 0); capCtx.fillStyle = '#DAA500'; capCtx.fillText(cur[2], 0, 0);
  capCtx.restore();
}

// ---------------------------------------------------------------- quadro
const _prevCam = new THREE.PerspectiveCamera(50, W / H, 0.03, 600);
// "nunca parar": deriva de pan contínua por tomada, em px/q no centro do quadro (camera-e-montagem §2), lado alternado
function camAt(shot, f) {
  const c = shot.cam(f); const dr = typeof shot.dr === 'function' ? shot.dr(f) : (shot.dr ?? 3.3);
  if (dr > 0) {   // impulso curto (7 q) na entrada de cada cartela: "empurra em degraus" (camera-e-montagem §3)
    let n = 0; for (const cp of CAPS) { const a = cp[0] - 2; if (a > shot.a + 3 && a < shot.b - 7) n += CV.sk(seg(f, a, a + 9)); }
    if (n > 0) { const d = c.tgt.clone().sub(c.pos); c.pos.addScaledVector(d.clone().normalize(), Math.min(0.055 * n * d.length(), 0.4 * d.length()));
      const k = SHOTS.indexOf(shot) % 2 ? 1 : -1; const d2 = c.tgt.clone().sub(c.pos).applyAxisAngle(V(0, 1, 0), k * 0.014 * n); c.tgt = c.pos.clone().add(d2); }
  }
  if (dr > 0) { const k = SHOTS.indexOf(shot) % 2 ? 1 : -1; const P = 18, m = 0.5; const px = dr * ((f - shot.a) - m * P / (2 * Math.PI) * (Math.cos(2 * Math.PI * f / P) - Math.cos(2 * Math.PI * shot.a / P)));   // velocidade oscila ±50 %, sem inverter
    const ang = k * Math.tan(c.fov * Math.PI / 360) / (H / 2) * px;
    const d = c.tgt.clone().sub(c.pos).applyAxisAngle(V(0, 1, 0), ang); c.tgt = c.pos.clone().add(d); }
  return c;
}
function renderFrame(i) {
  const f = i, t = i / FPS;
  const shot = SHOTS.find((s) => f >= s.a && f < s.b) || SHOTS[SHOTS.length - 1];
  const lookName = shot.lookAt ? shot.lookAt(f) : shot.look;
  setLook(lookName);
  if (shot.light) U.lightDir.value.set(...shot.light).normalize();
  for (const R of Object.values(RIG)) R.root.visible = false;
  caixa.visible = false; portaTorre.material.uniforms.uColor.value.set('#5c382b');
  ponteiroH.rotation.z = H0; ponteiroM.rotation.z = M0; if (gear) gear.rotation.z = 0;
  ninho(f, 1.0);
  shot.anima(f);
  const c = camAt(shot, f);
  camera.position.copy(c.pos); camera.up.set(0, 1, 0); camera.lookAt(c.tgt);
  camera.fov = c.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  sky.position.copy(camera.position);
  scene.updateMatrixWorld(true);
  const sh = shot.sh || (lookName.startsWith('sala') ? [V(100, 1, 0), 4.5] : [V(0, 2, -1), 22]);
  renderShadow(sh[0], sh[1]);
  const focus = c.focus || c.pos.distanceTo(c.tgt);
  const tanHalf = Math.tan(c.fov * Math.PI / 360);
  U.uFlat.value = smooth01((0.24 / (2 * focus * tanHalf) - 0.22) / 0.16);     // ajuste 8: rosto > ~30 % da tela fica quase chapado
  camera.layers.enableAll();
  renderer.setRenderTarget(colorRT); renderer.setClearColor('#000'); renderer.clear(); renderer.render(scene, camera);
  prepNid();
  for (const o of swapMats) { o.userData.mat = o.material; o.material = o.userData.nid; }
  camera.layers.set(L_WORLD);
  renderer.setRenderTarget(normRT); renderer.setClearColor('#808080', 0); renderer.clear(); renderer.render(scene, camera);
  for (const o of swapMats) o.material = o.userData.mat;
  camera.layers.enableAll(); renderer.setClearColor('#000', 1);
  inkPass.m.uniforms.lineScale.value = c.lineScale || 1; inkPass.m.uniforms.tanHalf.value = tanHalf;
  renderer.setRenderTarget(inkRT); renderer.render(inkPass.s, quadCam);
  // ajuste 11: desfoque de movimento só acima de ~40 px/q, curto
  let bx = 0, by = 0;
  if (f - 1 >= shot.a) {
    const p = camAt(shot, f - 1); _prevCam.fov = p.fov; _prevCam.position.copy(p.pos); _prevCam.lookAt(p.tgt); _prevCam.updateProjectionMatrix(); _prevCam.updateMatrixWorld();
    const a = c.tgt.clone().project(_prevCam), b = c.tgt.clone().project(camera);
    const dx = (b.x - a.x) * W / 2, dy = (b.y - a.y) * H / 2; const sp = Math.hypot(dx, dy);
    if (sp > 40) { const k = (sp - 40) / sp * 0.35; bx = dx * k; by = dy * k; }
  }
  const fu = finalPass.m.uniforms;
  fu.focus.value = focus; fu.aperture.value = c.ap || 0; fu.frame.value = i;
  fu.blurDir.value.set(bx, by);
  renderer.setRenderTarget(null); renderer.render(finalPass.s, quadCam);
  renderer.getContext().finish();
  drawCaption(f);
  return { f, shot: SHOTS.indexOf(shot) + 1, look: lookName, blur: +Math.hypot(bx, by).toFixed(1) };
}
function smooth01(x) { x = clamp01(x); return x * x * (3 - 2 * x); }

const font = new FontFace('Futura Ink', 'url(./assets/Futura-Bold.ttf)');
window.ready = (async () => { await font.load(); document.fonts.add(font); await build(); return true; })();
window.renderFrame = renderFrame; window.FRAMES = FRAMES; window.CAPS = CAPS;
window.capWidth = (s) => { capCtx.font = '73px "Futura Ink"'; return capCtx.measureText(s).width; };
