// Rede de pontos (plexo) com triângulos translúcidos, notas de dinheiro caindo em 3 profundidades e logos que se revelam
// com máscara de tinta corroída + tarja de marcador vermelha. Medido na referência (13,08 → 16,24 s):
//  · ENTRADA: 1º quadro = macro de uma nota fora de foco (luma ~0,31); a câmera recua muito rápido e freia
//    (zoom/quadro 0,63 → … 0,95 no q7 → 0,990 no q20 → 0,996 no q35 → 0,9989 no q70) e NUNCA para;
//    contragiro que desacelera (−13, −7, −5,7, −4, −3,6, −2,2, −1, −0,5, 0 °/quadro); foco de 3 → 255 em 10 quadros
//  · deriva: o conteúdo anda para a esquerda (−0,004 → −0,0006 da largura por quadro)
//  · composição final: logos em x 0,25 / 0,55 / 0,85, logo no y ≈ 0,36, tarja no y ≈ 0,55, fileira descendo ~2°
//  · luz: luma média ~0,20, centro ~0,38, borda ~0,10 (névoa clara no meio), nós com brilho, linhas de 1,5–2 px
//  · logo nasce fora de foco e foca em ~6 quadros; tarja + nome se revelam da esquerda em 6–8 quadros;
//    os logos entram a cada 13 quadros (0,52 s), 0,1–0,6 s ANTES de o nome ser dito
import * as THREE from 'three';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { canvas, textura, imagem, tarjaMarcador, notaDinheiro } from '../lib/texto.js';
// nota em macro: desfoque grande já na textura (o desfoque de profundidade não alcança ~80 px)
function notaBorrada(n, px = 26) { const [c, g] = canvas(n.width, n.height); g.fillStyle = '#c4cfbb'; g.fillRect(0, 0, c.width, c.height); g.filter = `blur(${px}px)`; g.drawImage(n, 0, 0); return c; }
import { clamp, rng, somaPorQuadro, porQuadro } from '../lib/util.js';

const VERT = /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const RUIDO = /* glsl */`
float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
  return mix(mix(h1(i), h1(i+vec2(1,0)), u.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<5;i++){ s += a*vnoise(p); p *= 2.03; a *= .5; } return s; }`;

// material que revela a textura com uma frente corroída (k 0 → 1); "mole" = desfoque do próprio logo (bias de mipmap)
function matRevela(tex, opts = {}) {
  return new THREE.ShaderMaterial({ vertexShader: VERT, transparent: true, depthWrite: true,
    uniforms: { t: { value: tex }, k: { value: 0 }, dir: { value: new THREE.Vector2(...(opts.dir || [1, -1])) }, branco: { value: opts.branco ? 1 : 0 },
      brilho: { value: 0 }, mole: { value: 0 }, grunge: { value: opts.grunge ?? 1 }, x0: { value: opts.x0 ?? -1 }, x1: { value: opts.x1 ?? -1 } },
    fragmentShader: /* glsl */`varying vec2 vUv; uniform sampler2D t; uniform float k, branco, brilho, mole, grunge, x0, x1; uniform vec2 dir; ${RUIDO}
      void main(){ vec4 c = texture2D(t, vUv, mole); if (branco > .5) c.rgb = mix(c.rgb, vec3(.96), .92);
        float frente = dot(vUv - .5, normalize(dir)) / 1.42 + .5;
        float ruido = (fbm(vUv*9.)*.35 + h1(floor(vUv*180.))*.18)*grunge;
        float m = x0 >= 0. ? step(clamp((vUv.x - x0)/(x1 - x0), 0., 1.) + ruido*.15, k + .001) : step(frente + ruido*.9 - .25*grunge, k*(1. + .55*grunge) - .1*grunge);
        float falha = step(.93, h1(floor(vUv*vec2(140., 90.)))) * step(.6, fbm(vUv*14.)) * grunge * (1. - smoothstep(.75, 1., k));
        float a = c.a * m * (1. - falha*.8);
        if (a < .02) discard;
        gl_FragColor = vec4(c.rgb + brilho, a); }` });
}

// taxa de recuo da câmera: ln(distância) cresce isto por quadro (= −ln do zoom medido)
const RECUO = [[0, .46], [1, .36], [2, .30], [3, .22], [4, .15], [5, .115], [6, .083], [7, .06], [8, .05], [12, .028], [20, .01], [35, .004], [70, .0011], [100, .0006]];
// contragiro do conteúdo, °/quadro (medido); o que falta girar no quadro q vira o rolamento da câmera
const GIRO = [-4.7, -13.2, -7.1, -5.7, -4.0, -3.6, -3.1, -3.0, -2.2, -1.6, -1.2, -.95, -.8, -.65, -.52, -.42, -.33, -.26, -.2, -.15, -.11, -.08, -.06, -.05, -.04];

export async function plexo_logos(ctx, p) {
  const { W, H, FPS } = ctx;
  const R = rng(p.semente ?? 11);
  // p.notaImg: FOTO de uma cédula (licenciada) no lugar da nota desenhada — o crítico reprovou a nota vetorial (r3, P10).
  // Recortada na proporção 6 : 2,55; a referência usa cédula fotográfica, quase sempre fora de foco.
  const fotoNota = p.notaImg ? await imagem(p.notaImg) : null;
  const fonteNota = sem => { if (!fotoNota) return notaDinheiro(sem);
    const [c, g] = canvas(512, 218), iw = fotoNota.width, ih = fotoNota.height, ar = 512 / 218;
    const [sw, sh] = iw / ih > ar ? [ih * ar, ih] : [iw, iw / ar]; g.drawImage(fotoNota, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, 512, 218); return c; };
  const cena = new THREE.Scene(); cena.background = new THREE.Color(0x070707);
  const FOV = 40, cam = new THREE.PerspectiveCamera(FOV, W / H, .5, 400);
  const tg = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  const n = Math.round(((p.ate ?? 3) - (p.de ?? 0)) * FPS);
  const D_FIM = p.distanciaFinal ?? 52;
  const L_TOT = somaPorQuadro(RECUO, n);
  const dist = q => D_FIM * Math.exp(-(L_TOT - somaPorQuadro(RECUO, clamp(q, 0, n))));
  const giroRestante = q => { let s = 0; for (let i = Math.max(0, Math.floor(q)); i < GIRO.length; i++) s += GIRO[i] * (i === Math.floor(q) ? 1 - (q - i) : 1); return -s; };
  // composição final: logos em x 0,25 / 0,55 / 0,85 → espaçamento 0,30 da largura; fileira centrada em 0,55
  const pxU = H / (2 * D_FIM * tg);                         // px por unidade no plano dos logos, no fim
  const LX = (p.espacoLogos ?? .29) * W / pxU, CX_FIM = 0;   // padrões medidos na calibração 1:1
  const camX = q => CX_FIM - (p.deriva ?? 11) * Math.exp(-q / 35);
  const camY = q => 1.6 * Math.exp(-q / 18);

  // fundo: malha amassada escura, sombreamento chapado
  const geo = new THREE.PlaneGeometry(320, 180, 10, 6).toNonIndexed();
  const pg = geo.attributes.position;
  for (let i = 0; i < pg.count; i++) { const x = pg.getX(i), y = pg.getY(i); const s = Math.sin(x * 12.9 + y * 78.2) * 43758.5; pg.setZ(i, ((s - Math.floor(s)) - .5) * 60); pg.setX(i, x + Math.sin(x * 3.1 + y) * 9); pg.setY(i, y + Math.cos(y * 2.3 + x) * 7); }
  geo.computeVertexNormals();
  const fundo = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: p.corFundo ?? 0x2c2c2c, flatShading: true }));
  fundo.position.z = -110; cena.add(fundo);
  const luz = new THREE.DirectionalLight(0xffffff, 1.1); luz.position.set(-30, 50, 60); cena.add(luz, new THREE.AmbientLight(0xffffff, .10));
  // névoa clara no centro (a referência tem um foco de luz central)
  const [cg, gg] = canvas(256, 256); const rg0 = gg.createRadialGradient(128, 128, 0, 128, 128, 128);
  rg0.addColorStop(0, 'rgba(255,255,255,1)'); rg0.addColorStop(.45, 'rgba(255,255,255,.45)'); rg0.addColorStop(1, 'rgba(255,255,255,0)');
  gg.fillStyle = rg0; gg.fillRect(0, 0, 256, 256);
  const nevoa = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: textura(cg), transparent: true, opacity: p.nevoa ?? .17, depthWrite: false, blending: THREE.AdditiveBlending }));
  nevoa.position.z = -60; nevoa.renderOrder = 1; cena.add(nevoa);

  // plexo: pontos + linhas grossas (px) + triângulos translúcidos entre vizinhos
  const N = p.pontos ?? 380, base = [];
  for (let i = 0; i < N; i++) base.push([CX_FIM + (R() - .5) * 125, (R() - .5) * 76, -26 + R() * 34, R() * 6.28, .4 + R() * .8]);
  const pa = new Float32Array(N * 3);
  const gPts = new THREE.BufferGeometry(); gPts.setAttribute('position', new THREE.BufferAttribute(pa, 3));
  const gPtsG = new THREE.BufferGeometry(); const paG = new Float32Array(Math.ceil(N / 3) * 3); gPtsG.setAttribute('position', new THREE.BufferAttribute(paG, 3));
  const [cp, gp] = canvas(64, 64); const rg = gp.createRadialGradient(32, 32, 0, 32, 32, 32); rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(.28, 'rgba(255,255,255,1)'); rg.addColorStop(.42, 'rgba(255,255,255,.45)'); rg.addColorStop(.75, 'rgba(255,255,255,.10)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); gp.fillStyle = rg; gp.fillRect(0, 0, 64, 64);
  const ptsP = new THREE.Points(gPts, new THREE.PointsMaterial({ map: textura(cp), size: 26, sizeAttenuation: false, transparent: true, depthWrite: false, alphaTest: .01 }));
  const ptsG = new THREE.Points(gPtsG, new THREE.PointsMaterial({ map: textura(cp), size: 36, sizeAttenuation: false, transparent: true, depthWrite: false, alphaTest: .01 }));
  const matLin = new LineMaterial({ color: 0xffffff, linewidth: 1.3, transparent: true, opacity: p.opacidadeFios ?? .45, worldUnits: false, depthWrite: true });
  matLin.resolution.set(W, H);
  const gLin = new LineSegmentsGeometry(); const linhas = new LineSegments2(gLin, matLin);
  const MAXT = 900; const ta = new Float32Array(MAXT * 9);
  const gTri = new THREE.BufferGeometry(); gTri.setAttribute('position', new THREE.BufferAttribute(ta, 3));
  const tris = new THREE.Mesh(gTri, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: p.triangulos ?? .16, side: THREE.DoubleSide, depthWrite: false }));
  tris.renderOrder = 2; linhas.renderOrder = 3; ptsP.renderOrder = 4; ptsG.renderOrder = 4;
  cena.add(tris, linhas, ptsP, ptsG);
  const LIG = (p.ligacao ?? 10.5) ** 2, TRI = 10 * 10;

  // notas: amassadas (dobra + torção), em 3 camadas de profundidade, caindo sem parar
  const notas = [], notasFrente = new THREE.Group();
  const fazNota = (sem, cor, borrar = false) => {
    const gN = new THREE.PlaneGeometry(6, 2.55, 16, 6); const pn = gN.attributes.position;
    const dobra = .15 + R() * .45, torce = (R() - .5) * .3; const cores = new Float32Array(pn.count * 3);
    for (let v = 0; v < pn.count; v++) { const x = pn.getX(v), y = pn.getY(v); pn.setZ(v, Math.sin(x / 3 * 1.4) * dobra * .55 + x * y * torce * .15); const sh = .88 + .12 * Math.cos(x / 3 * 1.4); cores.set([sh, sh, sh], v * 3); }
    gN.setAttribute('color', new THREE.BufferAttribute(cores, 3));
    return new THREE.Mesh(gN, new THREE.MeshBasicMaterial({ map: textura(borrar ? notaBorrada(fonteNota(sem), borrar === true ? 26 : borrar) : fonteNota(sem)), side: THREE.DoubleSide, vertexColors: true, color: cor }));
  };
  const CAMADAS = p.camadasNotas || [[-48, -24, 5, 44], [-12, 4, 4, 30], [-2, 6, 3, 16]];   // [z0, z1, quantas, meia-altura de queda]
  let sem = 1;
  for (const [z0, z1, qt, alt] of CAMADAS) for (let i = 0; i < qt; i++) {
    const frente = z0 > -5; const m = fazNota(sem++, new THREE.Color().setRGB(1, 1, .97 + R() * .03), frente ? 8 : 0);
    const z = z0 + R() * (z1 - z0); const larg = alt * W / H;
    notas.push({ m, x: CX_FIM + (R() - .5) * 2 * larg, y0: R() * 2 * alt, alt, z, v: 7 + R() * 7, r: [R() * 6, R() * 6, R() * 6], w: [R() * 2 - 1, R() * 2 - 1, R() * 2 - 1] });
    m.renderOrder = frente ? 7 : 6; (frente ? notasFrente : cena).add(m);
  }
  // a nota da entrada: em macro, colada na câmera do 1º quadro
  const macro = fazNota(99, new THREE.Color().setRGB(.62, .72, .62), true); macro.renderOrder = 6; cena.add(macro);

  // logos com tarja de marcador
  const logos = [];
  const TARJA_ALT = (p.tarjaAltura ?? 104) / pxU;
  const cenaSobre = new THREE.Scene();                     // logos e tarjas ficam acima da gradação (cor cheia, sem bloom)           // altura do traço da tarja: 98 px no fim (medido)
  const DESCE = Math.tan(THREE.MathUtils.degToRad(p.inclinaFileira ?? 2));
  for (let i = 0; i < p.logos.length; i++) {
    const L = p.logos[i];
    const im = await imagem(L.img); const tLogo = new THREE.Texture(im); tLogo.needsUpdate = true; tLogo.colorSpace = THREE.NoColorSpace; tLogo.anisotropy = 8;
    const alt = L.altura ?? 7, larg = alt * im.width / im.height;
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(larg, alt), matRevela(tLogo, { branco: L.branco }));
    const tj = tarjaMarcador(L.nome, 7 + i); const esc = TARJA_ALT / tj.mh;
    const tTarja = textura(tj.c);
    const tarja = new THREE.Mesh(new THREE.PlaneGeometry(tj.w * esc, tj.h * esc), matRevela(tTarja, { dir: [1, 0], grunge: .35, x0: tj.x0, x1: tj.x1 }));
    const x = (i - (p.logos.length - 1) / 2) * LX;
    const yL = (.5 - (p.logoY ?? .405)) * H / pxU, yT = (.5 - (p.tarjaY ?? .545)) * H / pxU;
    logo.position.set(x, yL + (L.dy ?? 0) - x * DESCE, 0); tarja.position.set(x, yT - x * DESCE, .3);
    logo.renderOrder = 5; tarja.renderOrder = 5;
    cenaSobre.add(logo, tarja); logos.push({ ...L, logo, tarja });
  }
  cenaSobre.add(notasFrente);

  const acabamento = { vinheta: .65, vinhetaCentro: [.05, .16], vinhetaRaio: .75, grao: .0036,   // luz fora do centro: grade 3×4 de luma RMS .060 → .023
    linhas: .05, periodo: 18.9, saturacao: 1, ca: .0005, bloom: .15, limiar: .85, desfoque: .5 };
  // revelação da tarja: área por quadro (medida) 10, 30, 50, 65, 80, 90, 97, 100 %
  const AREA_TARJA = [0, .10, .30, .50, .65, .80, .90, .97, 1];
  return {
    acabamento,
    desenhar(tl, alvo) {
      const q = Math.max(0, tl * FPS), tt = q / FPS, qc = Math.max(0, q - (p.atrasoRecuo ?? 1));
      const d = dist(qc);
      cam.position.set(camX(qc), camY(qc), d);
      cam.rotation.set(0, 0, THREE.MathUtils.degToRad(giroRestante(qc)));
      nevoa.material.opacity = (p.nevoa ?? .17) + .55 * Math.exp(-q / 3);   // chegada clara (luma ~0,31 no 1º quadro, medido)
      const hv = (d + 60) * tg * 2.2, [ncx, ncy] = p.nevoaCentro || [.25, .25];   // centro da névoa em fração do quadro (y para cima)
      nevoa.position.set(cam.position.x + ncx * hv * W / H * .5, cam.position.y * 0 + ncy * hv * .5, -60); nevoa.scale.set(hv * W / H * (p.nevoaLargura ?? 1), hv * (p.nevoaLargura ?? 1), 1);
      // plexo
      for (let i = 0; i < N; i++) { const b = base[i]; pa[i * 3] = b[0] + Math.sin(tt * b[4] + b[3]) * 2.2; pa[i * 3 + 1] = b[1] + Math.cos(tt * b[4] * .8 + b[3]) * 1.6; pa[i * 3 + 2] = b[2]; }
      for (let i = 0, j = 0; i < N; i += 3, j++) paG.set([pa[i * 3], pa[i * 3 + 1], pa[i * 3 + 2]], j * 3);
      gPts.attributes.position.needsUpdate = true; gPtsG.attributes.position.needsUpdate = true;
      const seg = [], viz = Array.from({ length: N }, () => new Set());
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const dx = pa[i * 3] - pa[j * 3], dy = pa[i * 3 + 1] - pa[j * 3 + 1], dz = pa[i * 3 + 2] - pa[j * 3 + 2]; const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < LIG) { seg.push(pa[i * 3], pa[i * 3 + 1], pa[i * 3 + 2], pa[j * 3], pa[j * 3 + 1], pa[j * 3 + 2]); if (d2 < TRI) { viz[i].add(j); viz[j].add(i); } }
      }
      gLin.setPositions(new Float32Array(seg));
      let nt = 0;
      for (let i = 0; i < N && nt < MAXT; i++) for (const j of viz[i]) { if (j <= i) continue; for (const k of viz[j]) { if (k <= j || !viz[i].has(k) || nt >= MAXT) continue;
        ta.set([pa[i * 3], pa[i * 3 + 1], pa[i * 3 + 2], pa[j * 3], pa[j * 3 + 1], pa[j * 3 + 2], pa[k * 3], pa[k * 3 + 1], pa[k * 3 + 2]], nt * 9); nt++; } }
      gTri.setDrawRange(0, nt * 3); gTri.attributes.position.needsUpdate = true;
      fundo.rotation.z = .03 * tt; fundo.rotation.y = -.04 + .015 * tt;
      // chegada: as faces só aparecem com a câmera já longe (de perto viram polígonos chapados) e as notas da frente
      // (camada de cima, sem desfoque de profundidade) entram depois do foco
      tris.material.opacity = (p.triangulos ?? .16) * clamp((q - 4) / 8);
      notasFrente.visible = q >= (p.notasFrenteDe ?? 10);
      // notas
      for (const nt_ of notas) {
        const y = nt_.y0 - nt_.v * (tt + 1.2); const yy = ((y % (2 * nt_.alt)) + 2 * nt_.alt) % (2 * nt_.alt) - nt_.alt;
        nt_.m.position.set(nt_.x + Math.sin(tt * .9 + nt_.r[0]) * 3, yy, nt_.z);
        // balança sem nunca ficar de perfil (±29° em x e y); gira livre no plano
        nt_.m.rotation.set(.5 * Math.sin(nt_.r[0] + nt_.w[0] * tt * 1.5), .5 * Math.sin(nt_.r[1] + nt_.w[1] * tt * 1.2), nt_.r[2] + nt_.w[2] * tt);
      }
      const d0 = dist(0);
      // macroEspelho: a cédula da entrada vem pelo outro lado. Num 2º plexo do mesmo vídeo a chegada não repete a 1ª
      // (no teste da Embraer as duas chegadas tinham correlação 0,99; crítico r2, defeito 2)
      const sm = p.macroEspelho ? -1 : 1;
      macro.position.set(camX(0) + .5 * sm, camY(0) - .2 - tt * 2, d0 - (p.distMacro ?? 6)); macro.rotation.set(.25 + tt * .8, sm * (-.35 + tt * .5), sm * (.5 + tt * .6));
      // logos
      for (const L of logos) {
        const ql = (tl - L.t) * FPS;
        const u = L.logo.material.uniforms;
        u.k.value = clamp(ql / 7); u.brilho.value = ql >= 0 && ql < 3 ? .35 * (1 - ql / 3) : 0; u.mole.value = 6 * clamp(1 - ql / 10);
        const qa = clamp(ql - (p.atrasoTarja ?? 3), 0, 8), ia = Math.floor(qa); L.tarja.material.uniforms.k.value = ia >= 8 ? 1 : AREA_TARJA[ia] + (AREA_TARJA[ia + 1] - AREA_TARJA[ia]) * (qa - ia);
        L.logo.visible = ql >= 0; L.tarja.visible = ql >= (p.atrasoTarja ?? 3);
      }
      // foco: procura no começo (desfoque geral que some em ~10 quadros), franja cromática que diminui
      const global = (p.desfoqueChegada ?? 70) * Math.exp(-q / 3);
      ctx.pos.desenharCena(cena, cam, alvo, { dof: { foco: d, faixa: .5 * d, maximo: 14, pertoMais: 2.2, ca: 1.5 * Math.exp(-q / 4), global } });
    },
    sobre(tl, alvo) { ctx.renderer.setRenderTarget(alvo); ctx.renderer.render(cenaSobre, cam); },
  };
}
