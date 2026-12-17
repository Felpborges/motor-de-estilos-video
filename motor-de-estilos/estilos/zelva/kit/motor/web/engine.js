// "O relógio da praça" — versão sem Blender: modelos do Sculta + motor de tinta em three.js.
// Visual da referência: cor chapada, luz quente dura, sombra azul funda, hachura a nanquim na sombra,
// contorno preto grosso, rosto desenhado à mão, névoa, foco raso, granulado. Personagens animados "em dois"
// (12 poses por segundo), como desenho animado; câmera a 24.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

THREE.ColorManagement.enabled = false;
const W = 1080, H = 1920, FPS = 24, FRAMES = 15 * FPS;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp01 = (x) => Math.min(1, Math.max(0, x));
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
  hatchP: { value: 0.006 }, hatchAmt: { value: 0.55 }, inkCol: { value: new THREE.Color('#15101a') },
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
  uniform sampler2D uMap; uniform float uMapOn;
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
    if (uSkin > 0.5) { litC = base * 1.08; shC = pow(base, vec3(1.4)) * 0.8; }   // medido na referência: a sombra do personagem é a própria cor mais funda e mais saturada (pele 252,151,162 -> 181,83,91)
    shC = mix(shC, litC, ambient);
    vec3 col = mix(shC, litC, lit);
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
      uNoShadow: { value: opts.noShadow ? 1 : 0 }, uPattern: { value: opts.pattern || 0 }, uSkin: { value: opts.skin ? 1 : 0 }, uHatch: { value: opts.hatch ?? 1 },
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
    void main(){ float h = clamp(vDir.y, 0.0, 1.0); gl_FragColor = vec4(mix(hor, top, smoothstep(0.0, 0.7, h)), 1.0); }`,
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

// ---------------------------------------------------------------- personagens
// medidas no espaço do three (Y para cima, frente +Z, mão direita em -X)
const DIMS = {
  dirceu: { hip: 0.645, hipX: 0.13, waist: 0.05, sh: [0.355, 0.47], neck: 0.585, ua: 0.26, fa: 0.24, th: 0.30, sn: 0.26,
            rest: { bs: [0.05, 0, -0.42], ab: [-0.18, 0, 0], mao: [0, 0, 0.1] } },
  bia: { hip: 0.41, hipX: 0.07, waist: 0.03, sh: [0.15, 0.25], neck: 0.30, ua: 0.15, fa: 0.13, th: 0.17, sn: 0.17,
         rest: { bs: [0.05, 0, -0.18], ab: [-0.15, 0, 0], mao: [0, 0, 0.05] } },
  americo: { hip: 0.935, hipX: 0.09, waist: 0.05, sh: [0.205, 0.575], neck: 0.66, ua: 0.33, fa: 0.30, th: 0.45, sn: 0.42,
             rest: { bs: [0.04, 0, -0.08], ab: [-0.12, 0, 0], mao: [0, 0, 0.05] } },
  zuleide: { hip: 0.605, hipX: 0.14, waist: 0.05, sh: [0.36, 0.46], neck: 0.55, ua: 0.25, fa: 0.24, th: 0.28, sn: 0.25,
             rest: { bs: [0.05, 0, -0.46], ab: [-0.2, 0, 0], mao: [0, 0, 0.12] } },
};
const ACT = {};
function buildChar(name, gltf) {
  const D = DIMS[name];
  const P = inkify(gltf.scene);
  const g = (parent, pos) => { const o = new THREE.Group(); if (pos) o.position.copy(pos); if (parent) parent.add(o); return o; };
  const root = g(null); root.name = name;
  const B = {};
  B.pel = g(root, V(0, D.hip, 0));
  B.tor = g(B.pel, V(0, D.waist, 0));
  B.cab = g(B.tor, V(0, D.neck, 0));
  for (const s of ['r', 'l']) {
    const sx = s === 'r' ? -1 : 1;
    B['bs_' + s] = g(B.tor, V(sx * D.sh[0], D.sh[1], 0));
    B['ab_' + s] = g(B['bs_' + s], V(0, -D.ua, 0));
    B['mao_' + s] = g(B['ab_' + s], V(0, -D.fa, 0));
    B['cx_' + s] = g(B.pel, V(sx * D.hipX, 0, 0));
    B['cn_' + s] = g(B['cx_' + s], V(0, -D.th, 0));
    B['pe_' + s] = g(B['cn_' + s], V(0, -D.sn, 0));
  }
  const A = { name, root, B, D, P, hands: { r: {}, l: {} } };
  for (const [nm, mesh] of Object.entries(P)) {
    const bone = nm.split('_')[0];
    if (['pel', 'tor', 'cab'].includes(bone)) { B[bone].add(mesh); continue; }
    const realBone = bone === 'maop' ? 'mao' : bone;
    for (const s of ['r', 'l']) {
      const mm = s === 'r' ? mesh : mesh.clone();
      if (s === 'l') { const w = new THREE.Group(); w.scale.x = -1; w.add(mm); B[realBone + '_' + s].add(w); }
      else B[realBone + '_' + s].add(mm);
      if (bone === 'mao') A.hands[s].aberta = mm;
      if (bone === 'maop') { A.hands[s].aponta = mm; mm.visible = false; }
    }
  }
  A.head = P.cab_pele; A.faceCanvas = document.createElement('canvas');
  const F = FACES[name]; A.F = F;
  A.faceCanvas.width = 512; A.faceCanvas.height = Math.round(512 * F.box[3] / F.box[2]);
  A.faceTex = new THREE.CanvasTexture(A.faceCanvas); A.faceTex.colorSpace = THREE.NoColorSpace;
  A.faceTex.anisotropy = 8; A.faceTex.minFilter = THREE.LinearMipmapLinearFilter;
  const u = A.head.material.uniforms; u.uDecal.value = A.faceTex; u.uDecalOn.value = 1;
  u.uDecalBox.value.set(F.box[0], F.box[1], F.box[2], F.box[3]);
  root.traverse((o) => { if (o.isMesh) o.layers.set(L_WORLD); });
  scene.add(root);
  ACT[name] = A;
  return A;
}

// pose: { pel:[x,y,z], tor, cab, bs_r, ab_r, mao_r, bs_l..., cx_r, cn_r, pe_r, ... } em radianos; lado esquerdo espelhado
function applyPose(A, P) {
  const R = A.D.rest;
  for (const [k, b] of Object.entries(A.B)) {
    let v = P[k] || [0, 0, 0];
    const base = k.split('_')[0]; const side = k.split('_')[1];
    const r = R[base] || [0, 0, 0];
    let x = v[0] + r[0], y = v[1] + r[1], z = v[2] + r[2];
    if (side === 'l') { y = -y; z = -z; }
    b.rotation.set(x, y, z);
  }
  for (const s of ['r', 'l']) {
    const apont = P['aponta_' + s];
    if (A.hands[s].aponta) { A.hands[s].aponta.visible = !!apont; A.hands[s].aberta.visible = !apont; }
  }
}
function mix(a, b, u) {
  const o = {}; const ks = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const k of ks) {
    const x = a[k], y = b[k];
    if (Array.isArray(x) || Array.isArray(y)) { const p = x || [0, 0, 0], q = y || [0, 0, 0]; o[k] = [lerp(p[0], q[0], u), lerp(p[1], q[1], u), lerp(p[2], q[2], u)]; }
    else o[k] = u < 0.5 ? x : y;
  }
  return o;
}
function add(...ps) { // soma de poses (camadas)
  const o = {};
  for (const p of ps) for (const [k, v] of Object.entries(p)) {
    if (Array.isArray(v)) { const c = o[k] || [0, 0, 0]; o[k] = [c[0] + v[0], c[1] + v[1], c[2] + v[2]]; } else o[k] = v;
  }
  return o;
}
// trilha de poses-chave: [[t, pose, 'back'|'ease'|'snap'], ...]
function track(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, p0] = keys[i], [t1, p1, mode] = keys[i + 1];
    if (t < t1) { const u = seg(t, t0, t1); const e = mode === 'back' ? back(u) : mode === 'lin' ? u : ease(u); return mix(p0, p1, e); }
  }
  return keys[keys.length - 1][1];
}
function walk(ph, amt, opts = {}) {
  const s = Math.sin(ph), c = Math.cos(ph);
  const k = opts.knee ?? 0.9, sw = opts.swing ?? 0.55, arm = opts.arm ?? 0.45;
  return {
    cx_r: [-sw * s * amt, 0, 0], cx_l: [sw * s * amt, 0, 0],
    cn_r: [Math.max(0, Math.sin(ph + 1.2)) * k * amt, 0, 0], cn_l: [Math.max(0, Math.sin(ph + 1.2 + Math.PI)) * k * amt, 0, 0],
    pe_r: [Math.max(0, -s) * 0.3 * amt, 0, 0], pe_l: [Math.max(0, s) * 0.3 * amt, 0, 0],
    bs_r: [arm * s * amt, 0, 0], bs_l: [-arm * s * amt, 0, 0],
    ab_r: [-0.35 * amt - 0.2 * Math.max(0, s) * amt, 0, 0], ab_l: [-0.35 * amt - 0.2 * Math.max(0, -s) * amt, 0, 0],
    pel: [0, 0.12 * s * amt, 0.05 * c * amt], tor: [0, -0.16 * s * amt, -0.04 * c * amt],
  };
}
const breathe = (t, a = 1) => ({ tor: [0.012 * a * Math.sin(t * 2.6), 0, 0], cab: [-0.01 * a * Math.sin(t * 2.6 + 0.5), 0, 0] });

// ---------------------------------------------------------------- rostos desenhados
// caixa do rosto no espaço local da cabeça [x0, y0, largura, altura] (m); traços em metros, y para cima
const FACES = {
  dirceu: { box: [-0.2, 0.0, 0.4, 0.4], eye: [0.072, 0.252], er: [0.026, 0.017], pr: 0.0085, brow: [0.068, 0.293, 0.075, 0.024], browCol: '#f4f2ec',
            mouth: [0.0, 0.045, 0.085], skin: '#ee8f95', wr: 'velho', blush: [[0.12, 0.13, 0.05], [-0.12, 0.13, 0.05]] },
  bia: { box: [-0.17, 0.0, 0.34, 0.34], eye: [0.062, 0.178], er: [0.03, 0.034], pr: 0.014, brow: [0.062, 0.222, 0.045, 0.012], browCol: '#2d1d16',
         mouth: [0.0, 0.098, 0.06], skin: '#ee8f95', wr: 'crianca', blush: [[0.1, 0.13, 0.035], [-0.1, 0.13, 0.035]] },
  americo: { box: [-0.125, 0.0, 0.25, 0.42], eye: [0.044, 0.255], er: [0.02, 0.0125], pr: 0.0065, brow: [0.046, 0.283, 0.05, 0.014], browCol: '#2a2a2e',
             mouth: [0.0, 0.07, 0.07], skin: '#ee8f95', wr: 'magro', blush: [[0.075, 0.17, 0.03], [-0.075, 0.17, 0.03]] },
  zuleide: { box: [-0.19, 0.0, 0.38, 0.38], eye: [0.064, 0.215], er: [0.024, 0.016], pr: 0.008, brow: [0.064, 0.252, 0.06, 0.016], browCol: '#5c5c62',
             mouth: [0.0, 0.075, 0.075], skin: '#ee8f95', wr: 'redonda', blush: [[0.11, 0.135, 0.045], [-0.11, 0.135, 0.045]] },
};
function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
// e = { lid 0..1 (pálpebra de cima), sq (sorriso nos olhos 0..1), browIn (sobe o meio), browAng (bravo +), browUp,
//       mouth:'neutro'|'triste'|'o'|'sorriso'|'riso'|'grito'|'fala', open 0..1, look:[x,y], wide 0..1 }
function drawFace(A, e) {
  const F = A.F, cv = A.faceCanvas, c = cv.getContext('2d');
  const s = cv.width / F.box[2];
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
  c.setTransform(s, 0, 0, -s, -F.box[0] * s, (F.box[1] + F.box[3]) * s);
  c.lineCap = 'round'; c.lineJoin = 'round';
  const INK = '#120d14';
  const r = rng(A.name.length * 977 + 13);
  // marcas de pele: rubor pontilhado e tracinhos
  for (const [bx, by, br] of F.blush) {
    c.fillStyle = 'rgba(214,72,92,0.55)';
    for (let i = 0; i < 70; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * br; c.beginPath(); c.arc(bx + Math.cos(a) * d, by + Math.sin(a) * d * 0.7, br * 0.035, 0, 6.283); c.fill(); }
  }
  c.strokeStyle = 'rgba(150,52,70,0.55)'; c.lineWidth = 0.0022;
  const nStroke = F.wr === 'crianca' ? 6 : F.wr === 'velho' ? 40 : 22;
  for (let i = 0; i < nStroke; i++) {
    const x = (r() - 0.5) * F.box[2] * 0.85, y = F.box[1] + F.box[3] * (0.08 + r() * 0.8);
    if (Math.abs(x) < F.eye[0] + F.er[0] * 1.6 && Math.abs(y - F.eye[1]) < F.er[1] * 2.2) continue;
    const L = 0.008 + r() * 0.012; c.beginPath(); c.moveTo(x, y); c.lineTo(x + L * 0.7, y - L * 0.5); c.stroke();
  }
  const lw = 0.0055 * (F.box[2] / 0.4) + 0.0012;
  // rugas
  c.strokeStyle = INK; c.lineWidth = lw * 0.55;
  if (F.wr === 'velho' || F.wr === 'magro' || F.wr === 'redonda') {
    const n = F.wr === 'velho' ? 3 : F.wr === 'magro' ? 2 : 1;
    for (let i = 0; i < n; i++) { const y = F.brow[1] + 0.022 + i * 0.013 + (e.browUp || 0) * 0.01; const w = F.box[2] * (0.18 - i * 0.03);
      c.beginPath(); c.moveTo(-w, y - 0.004); c.quadraticCurveTo(0, y + 0.006 + (e.browIn || 0) * 0.008, w, y - 0.004); c.stroke(); }
    // bolsas sob os olhos
    for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * F.eye[0], F.eye[1] - F.er[1] * 0.9, F.er[0] * 0.95, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
    // sulco do nariz até a boca
    for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * F.mouth[2] * 0.75, F.mouth[1] + 0.06); c.quadraticCurveTo(sd * F.mouth[2] * 0.9, F.mouth[1] + 0.02, sd * F.mouth[2] * 0.7, F.mouth[1] - 0.008); c.stroke(); }
  }
  // olhos
  const lid = clamp01(e.lid ?? 0.25), sq = clamp01(e.sq || 0), wide = clamp01(e.wide || 0);
  const lk = e.look || [0, 0];
  for (const sd of [-1, 1]) {
    const ex = sd * F.eye[0], ey = F.eye[1];
    const rx = F.er[0] * (1 + wide * 0.25), ry = F.er[1] * (1 + wide * 0.7);
    if (sq > 0.5) { // olhos fechados num sorriso: arco ∩ grosso
      c.lineWidth = lw * 1.3; c.beginPath(); c.ellipse(ex, ey - ry * 0.2, rx * 1.05, ry * 0.9, 0, Math.PI * 0.08, Math.PI * 0.92); c.stroke();
      c.lineWidth = lw * 0.5; c.beginPath(); c.moveTo(ex + sd * rx * 1.15, ey); c.lineTo(ex + sd * rx * 1.45, ey + ry * 0.4); c.stroke();
      continue;
    }
    c.save(); c.beginPath(); c.ellipse(ex, ey, rx, ry, 0, 0, 6.283); c.fillStyle = '#f7f3ec'; c.fill(); c.clip();
    c.fillStyle = INK; c.beginPath(); c.arc(ex + lk[0] * rx * 0.45, ey + lk[1] * ry * 0.45 - ry * 0.05, F.pr * (1 - wide * 0.25), 0, 6.283); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(ex + lk[0] * rx * 0.45 + F.pr * 0.35, ey + lk[1] * ry * 0.45 + F.pr * 0.3, F.pr * 0.28, 0, 6.283); c.fill();
    // pálpebra de cima (cor da pele) descendo
    const ly = ey + ry - lid * ry * 2.0;
    c.fillStyle = F.skin; c.fillRect(ex - rx * 1.2, ly, rx * 2.4, ry * 2.5);
    c.restore();
    c.strokeStyle = INK; c.lineWidth = lw * 1.25;
    c.beginPath();
    if (lid > 0.05) { c.moveTo(ex - rx * 1.05, Math.min(ly, ey + ry * 0.1)); c.lineTo(ex + rx * 1.05, Math.min(ly, ey + ry * 0.1) + sd * 0.0); }
    else c.ellipse(ex, ey, rx, ry, 0, Math.PI * 0.05, Math.PI * 0.95);
    c.stroke();
    c.lineWidth = lw * 0.6; c.beginPath(); c.ellipse(ex, ey, rx, ry, 0, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
    // cílio/canto
    c.lineWidth = lw * 0.7; c.beginPath(); c.moveTo(ex + sd * rx * 0.95, Math.min(ly, ey + ry * 0.1)); c.lineTo(ex + sd * rx * 1.35, Math.min(ly, ey + ry * 0.1) + ry * 0.25); c.stroke();
  }
  // sobrancelhas: forma cheia, com contorno
  const [bx, by, bw, bt] = F.brow;
  for (const sd of [-1, 1]) {
    const ang = (e.browAng || 0) * 0.45 - (e.browIn || 0) * 0.35;
    const lift = (e.browUp || 0) * 0.018 + wide * 0.012;
    c.save(); c.translate(sd * bx, by + lift); c.rotate(sd * ang);
    c.beginPath();
    c.moveTo(-sd * bw * 0.55, -bt * 0.2);
    c.quadraticCurveTo(0, bt * 0.9, sd * bw * 0.6, -bt * 0.1);
    c.quadraticCurveTo(sd * bw * 0.2, -bt * 0.55, -sd * bw * 0.55, -bt * 0.6);
    c.closePath(); c.fillStyle = F.browCol; c.fill(); c.strokeStyle = INK; c.lineWidth = lw * 0.7; c.stroke();
    if (F.browCol !== '#2d1d16' && F.browCol !== '#2a2a2e') { c.lineWidth = lw * 0.35; for (let i = 0; i < 5; i++) { const xx = -sd * bw * 0.4 + sd * i * bw * 0.22; c.beginPath(); c.moveTo(xx, -bt * 0.3); c.lineTo(xx + sd * bw * 0.12, bt * 0.35); c.stroke(); } }
    c.restore();
  }
  // boca
  const [mx, my, mw] = F.mouth; const op = clamp01(e.open || 0);
  c.strokeStyle = INK; c.lineWidth = lw * 1.1;
  const m = e.mouth || 'neutro';
  const mouthFill = (pathFn) => { c.beginPath(); pathFn(); c.closePath(); c.fillStyle = '#3a0f1a'; c.fill(); c.stroke(); };
  if (m === 'neutro') { c.beginPath(); c.moveTo(mx - mw * 0.45, my); c.quadraticCurveTo(mx, my - 0.004, mx + mw * 0.45, my); c.stroke(); }
  else if (m === 'triste') { c.beginPath(); c.moveTo(mx - mw * 0.45, my - 0.008); c.quadraticCurveTo(mx, my + 0.008, mx + mw * 0.45, my - 0.008); c.stroke(); }
  else if (m === 'o') { mouthFill(() => c.ellipse(mx, my, mw * 0.2 * (0.7 + op * 0.5), mw * 0.24 * (0.6 + op * 0.8), 0, 0, 6.283)); }
  else if (m === 'sorriso') { c.beginPath(); c.moveTo(mx - mw * 0.55, my + 0.01); c.quadraticCurveTo(mx, my - 0.03, mx + mw * 0.55, my + 0.01); c.stroke();
    c.lineWidth = lw * 0.6; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(mx + sd * mw * 0.5, my + 0.018); c.lineTo(mx + sd * mw * 0.62, my + 0.004); c.stroke(); } }
  else if (m === 'riso') { mouthFill(() => { c.moveTo(mx - mw * 0.55, my + 0.012); c.quadraticCurveTo(mx, my - 0.04 - op * 0.02, mx + mw * 0.55, my + 0.012); c.quadraticCurveTo(mx, my + 0.0, mx - mw * 0.55, my + 0.012); });
    c.fillStyle = '#f7f3ec'; c.fillRect(mx - mw * 0.12, my - 0.006, mw * 0.24, 0.011); c.strokeRect(mx - mw * 0.12, my - 0.006, mw * 0.24, 0.011); }
  else if (m === 'grito' || m === 'fala') {
    const h = (m === 'grito' ? 0.045 : 0.03) * (0.25 + op * 0.75);
    mouthFill(() => { c.moveTo(mx - mw * 0.5, my + 0.004); c.quadraticCurveTo(mx, my + 0.012, mx + mw * 0.5, my + 0.004); c.quadraticCurveTo(mx + mw * 0.3, my - h, mx, my - h * 1.05); c.quadraticCurveTo(mx - mw * 0.3, my - h, mx - mw * 0.5, my + 0.004); });
    c.fillStyle = '#f7f3ec'; c.beginPath(); c.rect(mx - mw * 0.3, my - 0.002, mw * 0.6, Math.min(0.01, h * 0.35)); c.fill();
    c.fillStyle = '#d4556a'; c.beginPath(); c.ellipse(mx, my - h * 0.8, mw * 0.18, h * 0.22, 0, 0, 6.283); c.fill();
  }
  A.faceTex.needsUpdate = true;
}

// ---------------------------------------------------------------- cenário
let PRACA, SALA, ponteiroH, ponteiroM, portaArm, clockFace;
const chicks = [];
async function build() {
  const [gP, gS, gF, gD, gB, gA, gZ] = await Promise.all(['praca', 'sala', 'filhote', 'dirceu', 'bia', 'americo', 'zuleide'].map((n) => load(`./assets/${n}.glb`)));
  PRACA = inkify(gP.scene, true); scene.add(gP.scene);
  SALA = inkify(gS.scene, true); scene.add(gS.scene);
  ponteiroH = PRACA.ponteiro_h; ponteiroM = PRACA.ponteiro_m;
  for (const p of [ponteiroH, ponteiroM]) { p.position.set(0, 9.65, -4.40); }
  ponteiroH.rotation.z = -2.35; ponteiroM.rotation.z = -0.52;    // parado em 4h17 ... para sempre
  clockFace = PRACA.relogio_mostrador;
  const cu = clockFace.material.uniforms; cu.uDecal.value = clockTexture(); cu.uDecalOn.value = 1;
  cu.uDecalM.value.makeTranslation(0, -9.65, 4.46); cu.uDecalBox.value.set(-1, -1, 2, 2);
  portaArm = SALA.porta_armario; portaArm.position.set(99.45, 1.25, -0.25); portaArm.scale.x = 2.0;
  // filhotes
  const base = {}; gF.scene.traverse((o) => { if (o.isMesh) base[o.name] = o; });
  inkify(gF.scene);
  const spots = [[99.93, 1.085, -0.60, 0.25], [100.03, 1.09, -0.66, 0.0], [100.10, 1.085, -0.58, -0.3]];
  for (const [x, y, z, ry] of spots) {
    const grp = new THREE.Group(); grp.position.set(x, y, z); grp.rotation.y = ry; grp.scale.setScalar([1.0, 1.12, 0.92][chicks.length]);
    const body = new THREE.Group(); grp.add(body);
    const corpo = base.filhote_corpo.clone(); body.add(corpo);
    const olhos = base.filhote_olhos.clone(); body.add(olhos);
    const bs = new THREE.Group(); bs.position.set(0, 0.105, 0.03); bs.add(base.filhote_bico_s.clone()); body.add(bs);
    const bi = new THREE.Group(); bi.position.set(0, 0.098, 0.028); bi.add(base.filhote_bico_i.clone()); body.add(bi);
    grp.traverse((o) => { if (o.isMesh) { o.layers.set(L_WORLD); o.position.set(0, 0, 0); } });
    scene.add(grp); chicks.push({ grp, body, bs, bi });
  }
  const cx = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.36), ink('#9a6a4c', { hatch: 0.45 })); cx.position.set(100.38, 0.13, 0.36); cx.layers.set(L_WORLD); scene.add(cx);
  for (const [n, g] of [['dirceu', gD], ['bia', gB], ['americo', gA], ['zuleide', gZ]]) buildChar(n, g);
  for (const n of ['dirceu', 'bia']) await loadRig(n);
  // feixe da janela da sala e poeira
  addShaft(V(97.75, 2.35, 0.2), V(100.2, 0.6, -0.1), 1.3, 1.7, '#ffcf8a', 0.16);
  addShaft(V(97.75, 2.05, 0.7), V(100.9, 0.2, 1.0), 0.6, 1.0, '#ffcf8a', 0.10);
  addShaft(V(-9, 16, 6), V(0.5, 0, 0.5), 3.0, 6.0, '#fff0d0', 0.05);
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
  c.fillStyle = '#f7f1e1'; c.beginPath(); c.arc(0, 0, 500, 0, 6.283); c.fill();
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
  uniform vec2 res; uniform float near; uniform float far; uniform vec3 inkCol; uniform float lineScale;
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
    float w = mix(5.5, 1.5, smoothstep(0.6, 25.0, dist)) * lineScale;
    float e = edgeAt(vUv, w); e = max(e, edgeAt(vUv, w * 0.55)); e = max(e, 0.85 * edgeAt(vUv, w * 0.28));
    e *= mix(1.0, 0.45, smoothstep(25.0, 90.0, dist));
    gl_FragColor = vec4(mix(col, inkCol, clamp(e, 0.0, 1.0)), 1.0);
  }`, {
  tColor: { value: colorRT.texture }, tNorm: { value: normRT.texture }, tDepth: { value: normRT.depthTexture },
  res: { value: new THREE.Vector2(W, H) }, near: { value: camera.near }, far: { value: camera.far }, inkCol: U.inkCol, lineScale: { value: 1.0 },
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
    vec2 q = vUv - 0.5; col *= 1.0 - vig * dot(q * vec2(1.0, 0.7), q * vec2(1.0, 0.7)) * 1.6;
    float g = hash(vUv * res + frame * 17.13) - 0.5, g2 = hash(floor(vUv * res / 2.0) + frame * 3.7) - 0.5;
    col += vec3(g * 0.9 + g2 * 0.5, g * 0.85 + g2 * 0.45, g * 1.0 + g2 * 0.55) * grain;
    gl_FragColor = vec4(col, 1.0);
  }`, {
  tInk: { value: inkRT.texture }, tDepth: { value: normRT.depthTexture }, res: { value: new THREE.Vector2(W, H) },
  near: { value: camera.near }, far: { value: camera.far }, focus: { value: 10 }, aperture: { value: 0 },
  frame: { value: 0 }, grain: { value: 0.06 }, blurDir: { value: new THREE.Vector2(0, 0) }, vig: { value: 0.25 }, grade: { value: new THREE.Vector3(1, 1, 1) },
});

// ---------------------------------------------------------------- luz por lugar
function setLook(name) {
  if (name === 'praca') {
    U.lightDir.value.set(-0.62, 0.52, 0.42).normalize();
    U.litTint.value.set('#fff0d8'); U.shadowTint.value.set('#2a3b7c'); U.shadowMix.value = 0.58; U.shadowMul.value = 0.55; U.ambient.value = 0.0;
    U.fogColor.value.set('#f3d9bb'); U.fogNear.value = 8; U.fogFar.value = 60; U.fogMax.value = 0.5;
    skyU.top.value.set('#efcfaa'); skyU.hor.value.set('#f7e5c9');
    finalPass.m.uniforms.grade.value.set(1.02, 1.0, 0.97); finalPass.m.uniforms.vig.value = 0.2;
    shafts.visible = true;
  } else {
    U.lightDir.value.set(-0.5, 0.5, -0.72).normalize();
    U.litTint.value.set('#ffe0b0'); U.shadowTint.value.set('#22306a'); U.shadowMix.value = 0.5; U.shadowMul.value = 0.55; U.ambient.value = 0.08;
    U.fogColor.value.set('#2b3a72'); U.fogNear.value = 1.0; U.fogFar.value = 8; U.fogMax.value = 0.3;
    skyU.top.value.set('#1c2556'); skyU.hor.value.set('#1c2556');
    finalPass.m.uniforms.grade.value.set(1.0, 0.99, 1.02); finalPass.m.uniforms.vig.value = 0.35;
    shafts.visible = true;
  }
}

// ---------------------------------------------------------------- posições de cena
const PD = V(0.55, 0, 0.0), PA = V(-0.85, 0, 0.4);               // praça: Dirceu e o prefeito
const SD = V(99.9, 0, 0.45), SB = V(100.38, 0, 0.36);           // sala: Dirceu e Bia diante do armário
const yawTo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
function place(A, pos, yaw) { A.root.position.copy(pos); if (A.name === 'bia' && pos.x > 50) A.root.position.y = 0.26; A.root.rotation.y = yaw; A.root.visible = true; }
function headWorld(A) { const v = new THREE.Vector3(); A.B.cab.getWorldPosition(v); return v; }

// ---------------------------------------------------------------- tomadas
// cada tomada: a..b (s), local, anima(t) posiciona e pousa os personagens, cam(t) devolve a câmera
const SHOTS = [
  { a: 0.0, b: 1.6, look: 'praca', // 1 · geral baixo: a torre e o relógio parado; Dirceu de costas olha para cima
    anima(t) {
      const D = ACT.dirceu; place(D, PD, Math.PI + 0.12);
      applyPose(D, add(breathe(t), track(t, [[0, { cab: [-0.15, 0, 0] }], [0.5, { cab: [-0.62, 0.05, 0], tor: [-0.1, 0, 0], bs_r: [0, 0, 0.1] }, 'back']])));
      drawFace(D, { lid: 0.35, browIn: 0.6, mouth: 'triste', look: [0, 1] });
    },
    cam(t) { const u = ease(seg(t, 0, 1.6));
      return { pos: V(lerp(1.35, 1.2, u), lerp(0.42, 0.5, u), lerp(2.3, 2.05, u)), tgt: V(-0.15, lerp(5.2, 5.6, u), -6), fov: 64, focus: 2.2, ap: 3, hatchD: 2.2 }; } },
  { a: 1.6, b: 2.8, look: 'praca', // 2 · inserto: o mostrador, o ponteiro que tenta e não anda
    anima(t) {
      const tk = (t > 1.75 ? 0.035 : 0) + (t > 2.05 ? -0.035 : 0) + (t > 2.3 ? 0.02 : 0) + (t > 2.38 ? -0.02 : 0);
      ponteiroM.rotation.z = -0.52 - tk;
    },
    cam(t) { const u = ease(seg(t, 1.6, 2.8));
      return { pos: V(lerp(0.55, 0.42, u), lerp(9.1, 9.2, u), lerp(-1.2, -1.6, u)), tgt: V(0.05, 9.62, -4.46), fov: 36, focus: 3.0, ap: 0, hatchD: 3.0 }; } },
  { a: 2.8, b: 4.7, look: 'praca', // 3 · o prefeito aponta o relógio e exige, por cima do ombro do Dirceu
    anima(t) {
      const D = ACT.dirceu, A = ACT.americo;
      place(D, PD, yawTo(PD, PA) + 0.15); place(A, PA, yawTo(PA, PD) - 0.35);
      applyPose(D, add(breathe(t), { cab: [0.08, 0, 0], tor: [0.05, 0, 0] }));
      const tt = twos(t);
      const bravo = { tor: [-0.12, 0.1, 0], cab: [-0.12, -0.15, 0], bs_l: [0.05, 0, -0.15], ab_l: [-0.5, 0, 0], mao_l: [0, 0, -0.2] };
      const aponta = { tor: [-0.2, 0.2, 0.06], cab: [-0.42, -0.35, 0.05], bs_r: [-2.75, 0.2, -0.32], ab_r: [-0.25, 0, 0], aponta_r: true, bs_l: [0.15, 0, -0.25], ab_l: [-0.9, 0, 0], mao_l: [0, 0, -0.3] };
      const cobra = { tor: [-0.05, -0.1, -0.03], cab: [0.05, 0.12, -0.05], bs_r: [-2.55, 0.1, -0.25], ab_r: [-0.35, 0, 0], aponta_r: true, bs_l: [0.15, 0, -0.25], ab_l: [-0.9, 0, 0], mao_l: [0, 0, -0.3] };
      applyPose(A, add(breathe(tt, 2), track(tt, [[2.8, bravo], [3.0, aponta, 'back'], [3.6, aponta], [3.8, cobra, 'back'], [4.7, add(cobra, { tor: [0.03, 0, 0] })]])));
      const talk = (tt > 3.05 && tt < 4.5) ? (Math.sin(tt * 19) * 0.5 + 0.5) : 0.15;
      drawFace(A, { lid: 0.45, browAng: 1, mouth: tt > 3.0 ? 'grito' : 'triste', open: talk, look: tt < 3.75 ? [0.2, 1] : [-0.6, -0.1] });
      drawFace(D, { lid: 0.4, browIn: 0.7, mouth: 'triste' });
    },
    cam(t) { const u = ease(seg(t, 2.8, 4.7));
      const f = V(Math.sin(yawTo(PD, PA)), 0, Math.cos(yawTo(PD, PA))); const right = V(-f.z, 0, f.x);
      const pos = PD.clone().addScaledVector(f, -1.05).addScaledVector(right, 0.78).add(V(0, lerp(1.12, 1.06, u), 0)).addScaledVector(f, 0.15 * u);
      const hd = V(-0.85, 1.72, 0.4);
      return { pos, tgt: V(-0.82, lerp(1.62, 1.72, u), 0.36), fov: 34, focus: pos.distanceTo(hd), ap: 10, hatchD: pos.distanceTo(hd) }; } },
  { a: 4.7, b: 6.2, look: 'praca', // 4 · Dona Zuleide atravessa a praça, atrasada
    anima(t) {
      const Z = ACT.zuleide; const tt = twos(t);
      const p0 = V(-2.3, 0, -0.6), p1 = V(0.75, 0, 2.5);
      const p = lerpV(p0, p1, seg(tt, 4.7, 6.2));
      place(Z, p, yawTo(p0, p1));
      const ph = (tt - 4.7) * 2 * Math.PI * 2.3;
      Z.root.position.y = 0.03 * Math.abs(Math.cos(ph));
      applyPose(Z, add(walk(ph, 1.0, { swing: 0.5, arm: 0.7, knee: 1.0 }), { tor: [0.2, 0, 0], cab: [-0.12, tt < 5.5 ? -0.5 : 0.1, 0.0], bs_r: [0, 0, -0.05] }));
      drawFace(Z, { lid: 0.2, browAng: 0.5, browIn: 0.6, mouth: 'o', open: 0.35 + 0.2 * Math.sin(tt * 9), look: tt < 5.5 ? [-0.9, 0.6] : [0.2, 0] });
    },
    cam(t) {
      const u = seg(t, 4.7, 6.2);
      const p = lerpV(V(-2.3, 0, -0.6), V(0.75, 0, 2.5), u);
      const w = seg(t, 6.05, 6.2); const yaw = -w * w * 1.2;
      const pos = V(lerp(2.2, 2.6, u), 1.0, lerp(5.6, 5.9, u));
      const tgt = p.clone().add(V(0.15, 1.05, 0)).sub(pos).applyAxisAngle(V(0, 1, 0), yaw).add(pos);
      const d = pos.distanceTo(p);
      return { pos, tgt, fov: 36, focus: d, ap: 5, hatchD: d, blur: w > 0.2 ? [-260 * w, 0] : null }; } },
  { a: 6.2, b: 8.0, look: 'sala', light: [-0.45, 0.55, -0.7], dentro: true, // 5 · ao lado do armário: a porta abre e os dois espiam
    anima(t) {
      const D = ACT.dirceu, B = ACT.bia; const tt = twos(t);
      place(D, SD, Math.PI + 0.05); place(B, SB, Math.PI + 0.4);
      portaArm.rotation.y = -lerp(0, 1.95, back(seg(t, 6.3, 6.7)));
      applyPose(D, add(breathe(tt), track(tt, [[6.2, { tor: [0.05, 0, 0], bs_r: [-0.9, 0, -0.1], ab_r: [-0.6, 0, 0] }], [6.6, { tor: [0.32, 0, 0], cab: [0.05, 0, 0], bs_r: [-1.1, -0.2, -0.3], ab_r: [-0.5, 0, 0] }, 'back'],
        [7.3, { tor: [0.42, 0, 0], cab: [0.12, 0, 0], bs_r: [-1.3, -0.2, -0.3], ab_r: [-0.4, 0, 0], bs_l: [-0.5, 0, 0.1], ab_l: [-0.6, 0, 0] }, 'ease']])));
      applyPose(B, add(breathe(tt), track(tt, [[6.2, { cab: [-0.2, 0, 0] }], [6.75, { tor: [0.15, -0.2, 0], cab: [-0.35, 0.15, 0.0], bs_r: [-1.1, 0, -0.2], ab_r: [-0.9, 0, 0], bs_l: [-0.9, 0, -0.1], ab_l: [-1.0, 0, 0] }, 'back']])));
      B.root.position.y += 0.05 * ease(seg(tt, 6.7, 6.9));
      const surp = seg(tt, 6.85, 6.95);
      drawFace(D, { lid: surp > 0 ? 0.05 : 0.3, wide: surp, browUp: surp, mouth: surp > 0 ? 'o' : 'neutro', open: 0.5, look: [0, -0.6] });
      drawFace(B, { lid: 0.05, wide: surp, browUp: 0.5, mouth: surp > 0 ? 'o' : 'neutro', open: 0.7, look: [-0.3, 0.3] });
    },
    cam(t) { const u = ease(seg(t, 6.2, 8.0));
      const pos = V(lerp(100.1, 100.09, u), lerp(1.36, 1.35, u), lerp(-0.86, -0.78, u)); const tg = V(100.0, 1.2, 0.4);
      return { pos, tgt: tg, fov: 66, focus: 0.85, ap: 3, hatchD: 0.9 }; } },
  { a: 8.0, b: 10.0, look: 'sala', light: [-0.55, 0.75, 0.55], // 6 · inserto: o ninho com três filhotes entre as engrenagens
    anima(t) {
      portaArm.rotation.y = -1.95;
      const PIA = [[8.25, 8.55], [8.7, 9.1], [9.05, 9.35], [9.3, 9.7], [9.5, 9.8]];
      chicks.forEach((c, i) => {
        let open = 0, hop = 0;
        PIA.forEach(([a, b], j) => { if (j % 3 === i || (j === 4 && i === 1)) { const u = seg(twos(t), a, b); const k = Math.sin(u * Math.PI); open = Math.max(open, k); hop = Math.max(hop, k); } });
        c.bi.rotation.x = 0.7 * open; c.bs.rotation.x = -0.25 * open; c.body.position.y = 0.012 * hop; c.body.rotation.x = -0.25 * hop;
        c.body.rotation.z = 0.12 * Math.sin(twos(t) * 7 + i * 2);
      });
    },
    cam(t) { const u = ease(seg(t, 8.0, 10.0));
      return { pos: V(lerp(100.12, 100.05, u), lerp(1.40, 1.34, u), lerp(0.25, 0.1, u)), tgt: V(100.02, 1.17, -0.64), fov: 32, focus: lerp(0.9, 0.76, u), ap: 9, hatchD: 0.8 }; } },
  { a: 10.0, b: 12.2, look: 'sala', light: [-0.55, 0.55, -0.62], dentro: true, // 7 · close, de dentro do armário: o Dirceu amolece num sorriso
    anima(t) {
      const D = ACT.dirceu, B = ACT.bia; const tt = twos(t);
      place(D, SD, Math.PI + 0.05); place(B, SB, Math.PI + 0.4); portaArm.rotation.y = -1.95;
      applyPose(D, add(breathe(tt), track(tt, [[10.0, { tor: [0.42, 0, 0], cab: [0.12, 0, 0], bs_r: [-1.3, -0.2, -0.3], ab_r: [-0.4, 0, 0] }],
        [10.9, { tor: [0.38, 0, 0], cab: [0.0, 0, 0.08], bs_r: [-1.3, -0.2, -0.3], ab_r: [-0.4, 0, 0] }, 'ease'], [11.6, { tor: [0.35, 0, 0], cab: [-0.02, 0, 0.14], bs_r: [-1.3, -0.2, -0.3], ab_r: [-0.4, 0, 0] }, 'ease']])));
      applyPose(B, { tor: [0.15, -0.2, 0], cab: [-0.35, 0.15, 0.0], bs_r: [-1.1, 0, -0.2], ab_r: [-0.9, 0, 0] });
      const soft = seg(tt, 10.6, 11.1), smile = tt > 11.1 ? 1 : 0;
      drawFace(D, { lid: lerp(0.05, 0.4, soft), wide: 1 - soft, browUp: 1 - soft, browIn: soft * 0.5, sq: tt > 11.5 ? 1 : 0, mouth: smile ? 'sorriso' : (soft > 0.5 ? 'neutro' : 'o'), open: 0.4, look: [0, -0.7] });
    },
    cam(t) { const u = ease(seg(t, 10.0, 12.2));
      const h = headWorld(ACT.dirceu).add(V(0, 0.19, 0));
      const pos = V(lerp(99.97, 99.94, u), lerp(1.4, 1.42, u), lerp(-0.84, -0.76, u));
      return { pos, tgt: h, fov: 50, focus: pos.distanceTo(h), ap: 7, hatchD: pos.distanceTo(h) }; } },
  { a: 12.2, b: 15.01, look: 'sala', light: [0.35, 0.6, 0.7], // 8 · a Bia sorri para ele; a câmera recua
    anima(t) {
      const D = ACT.dirceu, B = ACT.bia; const tt = twos(t);
      const gira = ease(seg(tt, 12.35, 12.75)) - ease(seg(tt, 14.1, 14.6));
      place(D, SD, lerp(Math.PI + 0.05, 1.35, gira)); place(B, SB, lerp(Math.PI + 0.4, 2 * Math.PI - 1.35, gira)); portaArm.rotation.y = -1.95;
      D.root.position.y = 0.012 * Math.sin(Math.PI * seg(tt, 12.35, 12.75)); 
      const olhaBia = { tor: [0.12, 0.0, 0], cab: [0.32, 0.0, 0.08], bs_r: [0, 0, 0], ab_r: [-0.3, 0, 0] };
      const voltaNinho = { tor: [0.3, -0.05, 0], cab: [0.1, -0.05, 0] };
      applyPose(D, add(breathe(tt), track(tt, [[12.2, { tor: [0.35, 0, 0], cab: [-0.02, 0, 0.14], bs_r: [-1.3, -0.2, -0.3], ab_r: [-0.4, 0, 0] }], [12.75, olhaBia, 'back'], [14.0, olhaBia], [14.4, voltaNinho, 'ease']])));
      const biaOlha = { tor: [0.0, 0.0, 0], cab: [-0.5, 0.0, -0.08], bs_r: [-0.2, 0, -0.1], ab_r: [-0.4, 0, 0], bs_l: [-0.2, 0, 0], ab_l: [-1.3, 0, 0] };
      applyPose(B, add(breathe(tt, 1.5), track(tt, [[12.2, { tor: [0.15, -0.2, 0], cab: [-0.35, 0.15, 0.0], bs_r: [-1.1, 0, -0.2], ab_r: [-0.9, 0, 0] }], [12.5, biaOlha, 'back'], [14.05, biaOlha], [14.45, { tor: [0.1, -0.2, 0], cab: [-0.4, 0.05, 0.05] }, 'ease']])));
      B.root.position.y += 0.05 * (1 - ease(seg(tt, 12.2, 12.5)));
      drawFace(D, { lid: 0.3, sq: tt > 12.9 && tt < 13.9 ? 1 : 0, mouth: 'sorriso', look: [0, -0.6] });
      drawFace(B, { lid: 0.1, sq: tt > 13.2 && tt < 13.9 ? 1 : 0, mouth: tt > 12.6 ? 'riso' : 'o', open: 0.6, look: tt < 14.05 ? [0, 0.9] : [0, 0.3] });
    },
    cam(t) { const u = ease(seg(t, 12.2, 15.0));
      const pos = V(lerp(100.32, 100.26, u), lerp(1.0, 1.25, u), lerp(1.95, 2.6, u));
      const tg = V(lerp(100.18, 100.15, u), lerp(1.02, 1.1, u), 0.3);
      return { pos, tgt: tg, fov: lerp(44, 48, u), focus: pos.distanceTo(tg), ap: 3, hatchD: pos.distanceTo(tg) }; } },
];

// legendas (as mesmas do piloto)
const CAPS = [
  [0.08, 1.05, 'O relógio da praça'], [1.1, 1.58, 'parou.'], [1.65, 2.78, 'parou.'],
  [2.85, 3.68, 'O prefeito'], [3.7, 4.66, 'exigiu conserto.'],
  [4.75, 5.42, 'A cidade inteira'], [5.45, 6.15, 'se atrasou.'],
  [6.25, 7.05, 'Seu Dirceu subiu'], [7.1, 7.95, 'com a Bia…'],
  [8.1, 9.95, 'e achou um ninho.'],
  [10.05, 11.05, 'Deixou o relógio'], [11.1, 12.15, 'parado'],
  [12.25, 13.35, 'até os filhotes'], [13.4, 14.95, 'aprenderem a voar.'],
];
const capCtx = document.getElementById('cap').getContext('2d');
function drawCaption(t) {
  capCtx.clearRect(0, 0, W, H);
  const cur = CAPS.find((c) => t >= c[0] && t < c[1]); if (!cur) return;
  const a = clamp01((t - cur[0]) / (2 / FPS));
  capCtx.save(); capCtx.globalAlpha = a;
  capCtx.font = '74px "Poppins Ink"'; capCtx.textAlign = 'center'; capCtx.textBaseline = 'middle'; capCtx.lineJoin = 'round';
  capCtx.shadowColor = 'rgba(0,0,0,0.4)'; capCtx.shadowBlur = 6; capCtx.shadowOffsetX = 3; capCtx.shadowOffsetY = 3;
  capCtx.strokeStyle = '#0b0b0b'; capCtx.lineWidth = 12; capCtx.strokeText(cur[2], W / 2, 1536);
  capCtx.shadowColor = 'transparent'; capCtx.fillStyle = '#dca906'; capCtx.fillText(cur[2], W / 2, 1536);
  capCtx.restore();
}

// ---------------------------------------------------------------- quadro
const pxAt = (d, fov) => 2 * d * Math.tan(fov * Math.PI / 360) / H;
function renderFrame(i) {
  const t = i / FPS;
  const shot = SHOTS.find((s) => t >= s.a && t < s.b) || SHOTS[SHOTS.length - 1];
  setLook(shot.look);
  if (shot.light) U.lightDir.value.set(...shot.light).normalize();
  for (const k of ['engrenagens', 'engrenagens_esc', 'eixo']) if (SALA[k]) SALA[k].visible = !shot.dentro;
  for (const c of chicks) c.grp.visible = !(shot.dentro && t < 8);
  for (const A of Object.values(ACT)) A.root.visible = false;
  shot.anima(t);
  const c = shot.cam(t);
  camera.position.copy(c.pos); camera.up.set(0, 1, 0); camera.lookAt(c.tgt);
  camera.fov = c.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  sky.position.copy(camera.position);
  scene.updateMatrixWorld(true);
  for (const A of Object.values(ACT)) A.head.material.uniforms.uDecalM.value.copy(A.B.cab.matrixWorld).invert();
  U.hatchP.value = 7.0;
  const sala = shot.look === 'sala';
  renderShadow(sala ? V(100, 1, 0) : V(0, 2, -1), sala ? 4.5 : 22);
  camera.layers.enableAll();
  renderer.setRenderTarget(colorRT); renderer.setClearColor('#000'); renderer.clear(); renderer.render(scene, camera);
  // normal + id (só o mundo sólido)
  prepNid();
  for (const o of swapMats) { o.userData.mat = o.material; o.material = o.userData.nid; }
  camera.layers.set(L_WORLD);
  renderer.setRenderTarget(normRT); renderer.setClearColor('#808080', 0); renderer.clear(); renderer.render(scene, camera);
  for (const o of swapMats) o.material = o.userData.mat;
  camera.layers.enableAll(); renderer.setClearColor('#000', 1);
  inkPass.m.uniforms.lineScale.value = c.lineScale || 1;
  renderer.setRenderTarget(inkRT); renderer.render(inkPass.s, quadCam);
  const fu = finalPass.m.uniforms;
  fu.focus.value = c.focus || 10; fu.aperture.value = c.ap || 0; fu.frame.value = i;
  fu.blurDir.value.set(c.blur ? c.blur[0] : 0, c.blur ? c.blur[1] : 0);
  renderer.setRenderTarget(null); renderer.render(finalPass.s, quadCam);
  renderer.getContext().finish();
  drawCaption(t);
  return { t: +t.toFixed(3), shot: SHOTS.indexOf(shot) + 1 };
}

// folha de elenco para conferência (não entra no filme)
const EXPR_T = { dirceu: { lid: 0.35, browIn: 0.5, mouth: 'triste' }, bia: { lid: 0.1, mouth: 'riso', open: 0.5 }, americo: { lid: 0.45, browAng: 1, mouth: 'grito', open: 0.7 }, zuleide: { lid: 0.3, browAng: 0.5, mouth: 'o', open: 0.3 } };
SHOTS.push({ a: 99, b: 100, look: 'praca', anima() {
    const xs = { dirceu: -1.3, bia: -0.5, americo: 0.2, zuleide: 1.05 };
    for (const [n, x] of Object.entries(xs)) { const A = ACT[n]; place(A, V(x, 0, 3.2), 0.12); applyPose(A, n === 'americo' ? { bs_r: [-2.7, 0.2, -0.3], ab_r: [-0.2, 0, 0], aponta_r: true } : {}); drawFace(A, EXPR_T[n]); }
  }, cam() { const k = window.__testCam || 'elenco';
    if (k === 'elenco') return { pos: V(0.1, 1.05, 7.4), tgt: V(0.0, 0.98, 3.2), fov: 33, focus: 4.2, ap: 0, hatchD: 4.2 };
    const h = headWorld(ACT[k]); const f = V(Math.sin(0.12), 0, Math.cos(0.12));
    return { pos: h.clone().add(V(0, 0.2, 0)).addScaledVector(f, 0.85).add(V(0.12, 0, 0)), tgt: h.clone().add(V(0, 0.19, 0)), fov: 30, focus: 0.86, ap: 0, hatchD: 0.86 }; } });
SHOTS.push({ a: 101, b: 102, look: 'praca', anima() {
    const k = window.__testCam;
    for (const R of Object.values(RIG)) R.root.visible = false;
    const D = RIG.dirceu, B = RIG.bia;
    if (k === 'rig_elenco' || k === 'rig_close') {
      U.lightDir.value.set(-0.6, 0.62, 0.55).normalize();
      placeRig(D, V(-0.42, 0, 3.2), 0.12); placeRig(B, V(0.42, 0, 3.25), -0.15); poseRig(D, bracosBaixo(0.2)); poseRig(B, bracosBaixo(0.2)); return;
    }
    // os dois na praça, olhando o relógio parado lá em cima
    U.lightDir.value.set(-0.8, 0.9, -0.3).normalize();
    placeRig(D, V(0.55, 0, 1.25), Math.PI + 0.3); placeRig(B, V(-0.25, 0, 1.35), Math.PI - 0.15);
    poseRig(D, [...bracosBaixo(0.22, 0.3), ['Spine', [1, 0, 0], -6], ['neck', [1, 0, 0], -12], ['Head', [1, 0, 0], -22]]);
    poseRig(B, [...bracosBaixo(0.2), ['aim', 'RightArm', 'RightForeArm', [-0.3, 0.85, 0.45]], ['aim', 'RightForeArm', 'RightHand', [-0.2, 0.95, 0.35]],
      ['Spine', [1, 0, 0], -8], ['neck', [1, 0, 0], -15], ['Head', [1, 0, 0], -22], ['Head', [0, 1, 0], -10]]);
  }, cam() { const k = window.__testCam;
    if (k === 'rig_close') { const h = rigHead(RIG.dirceu).add(V(0, 0.12, 0)); return { pos: h.clone().add(V(0.25, 0.02, 1.05)), tgt: h, fov: 30, focus: 1.08, ap: 0, hatchD: 1.08 }; }
    if (k === 'rig_elenco') return { pos: V(0.0, 0.85, 7.4), tgt: V(0.0, 0.8, 3.2), fov: 27, focus: 3.2, ap: 0, hatchD: 3.2 };
    return { pos: V(0.75, 0.5, -1.15), tgt: V(0.2, 1.05, 1.3), fov: 48, focus: 2.5, ap: 5, hatchD: 2.5 }; } });
window.renderTest = (k) => { window.__testCam = k; return renderFrame((k.startsWith('rig') ? 101 : 99) * FPS + 2); };
const font = new FontFace('Poppins Ink', 'url(./assets/Poppins-Bold.ttf)');
window.ready = (async () => { await font.load(); document.fonts.add(font); await build(); return true; })();
window.renderFrame = renderFrame; window.FRAMES = FRAMES;
window.debugHead = (n) => { const h = headWorld(ACT[n]); return [h.x, h.y, h.z]; };
