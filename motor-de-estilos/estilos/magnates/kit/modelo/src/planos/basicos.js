// Planos "de imagem": preto, barras de TV, arquivo (vídeo ou foto tratados como imagem de TV) e fotos emolduradas sobre brasa.
import * as THREE from 'three';
import { quadCena, camQuad } from '../lib/pos.js';
import { canvas, textura, texturaImagem, imagem } from '../lib/texto.js';
import { clamp, inv, rng } from '../lib/util.js';

const VERT = /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const VQ = /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const RUIDO = /* glsl */`
float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float h1(float n){ return fract(sin(n * 91.3458) * 47453.5453); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
  return mix(mix(h1(i), h1(i+vec2(1,0)), u.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<6;i++){ s += a*vnoise(p); p *= 2.03; a *= .5; } return s; }`;

// Cobre o quadro (como object-fit: cover) com uma imagem de proporção ar, num plano em pixels
function cobrir(W, H, ar) { return W / H > ar ? [W, W / ar] : [H * ar, H]; }
function camPixels(W, H) { const c = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -1000, 1000); c.position.z = 10; return c; }

// ---------------------------------------------------------------- preto
export async function preto(ctx) {
  const cena = new THREE.Scene(); cena.background = new THREE.Color(0, 0, 0);
  return { acabamento: { grao: 0, vinheta: 0 }, desenhar: (tl, alvo) => ctx.pos.desenharCena(cena, camQuad, alvo) };
}

// ---------------------------------------------------------------- barras de TV com defeito de sinal
// Medido (quadros 2 a 10 da referência = q 0…8 do plano):
//  q0–2 "sintonia": barras lavadas (~50 % de saturação), imagem fantasma, moiré diagonal; no q2 um risco claro diagonal
//  q3–5 barras limpas ondulando em senoide larga (1–2 lombadas na altura, amplitude 2–3 % da largura)
//  q6–8 cinza: chuvisco forte e um rasgo vertical escuro
//  Layout: barras 0–70 % da altura; faixa invertida 70–80 %; os 20 % de baixo são chuvisco colorido sobre preto.
export async function barras_tv(ctx, p) {
  const mat = new THREE.ShaderMaterial({ vertexShader: VQ, depthTest: false, uniforms: { q: { value: 0 }, res: { value: new THREE.Vector2(ctx.W, ctx.H) } },
    fragmentShader: /* glsl */`varying vec2 vUv; uniform float q; uniform vec2 res; ${RUIDO}
      vec3 BAR(int i){ return i==0 ? vec3(.93) : i==1 ? vec3(.95,.95,.10) : i==2 ? vec3(.10,.93,.95) : i==3 ? vec3(.10,.92,.15) : i==4 ? vec3(.95,.10,.95) : i==5 ? vec3(.95,.10,.12) : vec3(.10,.14,.95); }
      vec3 padrao(vec2 uv, float fq){                    // uv.y = 0 no TOPO
        int i = int(clamp(floor(fract(uv.x)*7.), 0., 6.));
        if (uv.y < .70) return BAR(i);
        if (uv.y < .80) { int j = 6 - i; return (j==1 || j==3 || j==5) ? vec3(.04) : j==6 ? vec3(.05,.07,.80) : j==4 ? vec3(.80,.05,.80) : j==2 ? vec3(.05,.80,.80) : vec3(.78); }
        float n = h1(floor(uv*res/vec2(3.,2.)) + fq*13.);
        vec3 neve = vec3(h1(n*7.1), h1(n*3.3), h1(n*5.7));
        float risco = step(.985, h1(vec2(floor(uv.y*res.y/2.), fq)));
        return mix(vec3(.02), neve*.8, step(.86, n)*.6 + risco*.4);
      }
      void main(){
        vec2 uv = vec2(vUv.x, 1. - vUv.y); float fq = floor(q);
        // ondulação larga e lisa (1–2 lombadas) + tremor fino em poucas linhas
        float yb = .30 + .03*sin(fq*1.7);
        float onda = .02*exp(-.5*pow((uv.y - yb)/.08, 2.));                // uma lombada só (σ 8 % da altura)
        float linha = floor(uv.y*res.y/3.); onda += (h1(vec2(linha, fq)) > .93 ? (h1(vec2(linha*1.3, fq)) - .5)*.03 : 0.);
        vec2 u = vec2(uv.x + onda, uv.y);
        vec3 c = padrao(u, fq);
        float sint = 1. - step(2.5, fq);                   // sintonia + moiré (q0–2); q3–5 barras limpas (crítico r3, P9: eram só 1 q)
        float cinza = step(5.5, fq);                        // fase cinza (q6–8)
        if (sint > .5) {
          vec3 fantasma = padrao(u + vec2(.085, 0.), fq + 1.);
          c = mix(c, fantasma, .38);
          float l = dot(c, vec3(.33)); c = mix(vec3(l), c, fq < 2.5 ? .5 : .75) + (fq < 2.5 ? .18 : .08);
          c += (step(.0, sin((gl_FragCoord.x*.9 + gl_FragCoord.y*1.7) + fq*3.)) - .5)*(fq < 2.5 ? .62 : .30)*(.6 + .4*sin(gl_FragCoord.y*.21 + gl_FragCoord.x*.05));     // moiré diagonal em zigue-zague
          if (fq > 1.5) c += smoothstep(.06, 0., abs(uv.y - .62 + (uv.x - .5)*.32))*.55;   // risco claro diagonal
        }
        if (cinza > .5) {
          float l = dot(c, vec3(.33)); c = vec3(l*.75 + .17);
          float rasgo = smoothstep(.006, .0, abs(uv.x - .86 - sin(uv.y*40. + fq)*.006 - (uv.y > .5 ? .012 : 0.)));
          c = mix(c, vec3(.04), rasgo*.9*step(uv.y, .78));
          c += (h1(gl_FragCoord.xy*.5 + fq*7.) - .5)*.35;
        }
        c += (h1(floor(gl_FragCoord.xy/vec2(9., 3.)) + fq*31.) - .5)*.30;     // chuvisco: 1/3 da resolução, esticado 3:1
        c *= .9 + .1*cos(6.2831*gl_FragCoord.y/9.);       // linhas a cada 9 px (medido; eram 5)
        gl_FragColor = vec4(clamp(c, 0., 1.), 1.);
      }` });
  const cena = quadCena(mat);
  return { acabamento: { grao: .02, vinheta: .2, linhas: 0, desfoque: 1.2 }, desenhar(tl, alvo) { mat.uniforms.q.value = Math.round(tl * ctx.FPS); ctx.pos.desenharCena(cena, camQuad, alvo); } };
}

// ---------------------------------------------------------------- arquivo: vídeo (sequência de quadros) ou foto, como imagem de TV
// Medido: plano médio quase parado (zoom 1,0003/quadro) e plano aberto com aproximação linear de 1,0017/quadro.
// Imagem de TV: preto levantado (~0,025), altas comprimidas (teto ~0,8), médios escuros, mole (~1,5 px), linhas de
// varredura a cada 4,94 px com ±11–13 % — tudo isso mora no "acabamento". Legenda Regular branca pequena no pé
// (y 0,88), sem sombra, desde o 1º quadro. Marca/crédito no canto inferior direito. Selos sobre as mãos.
export async function arquivo(ctx, p) {
  const { W, H, FPS } = ctx;
  let tex, quadros = null;
  if (p.seq) {   // sequência de quadros extraída de um vídeo livre: { pasta, n, primeiro?, passo? }
    const prim = p.seq.primeiro ?? 1, passo = p.seq.passo ?? 1;
    quadros = await Promise.all(Array.from({ length: p.seq.n }, (_, i) => imagem(`${p.seq.pasta}/f${String(prim + i * passo).padStart(4, '0')}.jpg`)));
    tex = new THREE.Texture(quadros[0]); tex.colorSpace = THREE.NoColorSpace; tex.needsUpdate = true;
  } else tex = await texturaImagem(p.img);
  const ar = tex.image.width / tex.image.height;
  const [w0, h0] = cobrir(W, H, ar);
  const cena = new THREE.Scene();
  const matFoto = new THREE.ShaderMaterial({ vertexShader: VERT, uniforms: { t: { value: tex } },
    fragmentShader: /* glsl */`varying vec2 vUv; uniform sampler2D t; void main(){ gl_FragColor = vec4(texture2D(t, vUv).rgb, 1.); }` });
  const foto = new THREE.Mesh(new THREE.PlaneGeometry(w0, h0), matFoto);
  const enq = p.enquadra || [0, 0];       // deslocamento do centro da imagem, em fração do excesso coberto
  foto.position.set(-enq[0] * (w0 - W), enq[1] * (h0 - H), 0);
  cena.add(foto);
  const cam = camPixels(W, H);

  // camada de cima (sem zoom): legenda e crédito
  const [cl, gl] = canvas(W, H); const texLeg = textura(cl);
  const leg = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: texLeg, transparent: true, depthTest: false }));
  leg.position.z = 5;
  const cenaSobre = new THREE.Scene(); const grupoSelos = new THREE.Group(); cenaSobre.add(grupoSelos, leg);
  let legAtual = null;
  function desenharTopo(txt) {
    if (txt === legAtual) return; legAtual = txt;
    gl.clearRect(0, 0, W, H);
    if (txt) {
      const L = p.legenda || {};
      gl.font = L.fonte ?? '400 44px Inter'; gl.letterSpacing = (L.espaco ?? 1.07) + 'px'; gl.textAlign = 'center'; gl.textBaseline = L.base ?? 'alphabetic';   // medido: base em y 963 px, #f6f1f2
      gl.fillStyle = L.cor ?? '#f6f1f2'; gl.fillText(txt, W * (L.x ?? .5), H * (L.y ?? .8917)); gl.letterSpacing = '0px';
    }
    if (p.credito && p.creditoNaTela) {      // crédito fica na descrição; na tela só se pedido. "bug" de canto: a fonte real da imagem, branco semitransparente (x 0,88–0,94 · y 0,87–0,95)
      gl.textAlign = 'right'; gl.textBaseline = 'alphabetic'; gl.fillStyle = 'rgba(255,255,255,.62)';
      const [l1, l2] = p.credito.split('|');
      gl.font = '600 21px Inter'; gl.fillText(l1, W * .945, H * .905);
      if (l2) { gl.font = '500 16px Inter'; gl.fillText(l2, W * .945, H * .932); }
    }
    texLeg.needsUpdate = true;
  }

  // selos (medido na referência, 51fWzJ-A5w4 q51–q128): disco branco até 0,82 do raio do anel, anel azul, ícone azul com
  // 1,21 raio de altura, e um HALO branco em "tela" em volta: g(k) = G0·exp(−(k−1)²/(2σ²)), k = distância/raio do anel
  // (G0 0,10–0,28; σ 0,6–0,78). Sem sombra escura.
  const selos = [];
  const RS = .18, SC = 1024;                                  // raio do anel no canvas: o halo cabe até ~2,8 raios
  const cacheSelo = new Map();
  async function texSelo(s) {
    const halo = s.halo ?? p.haloSelo ?? [.12, .72], chave = JSON.stringify([halo, p.logoSelo]);
    if (cacheSelo.has(chave)) return cacheSelo.get(chave);
    const logo = await imagem(p.logoSelo);
    const [cs, gs] = canvas(SC, SC); const m = SC / 2, R = RS * SC;
    const gr = gs.createRadialGradient(m, m, R * .98, m, m, R * 2.8);
    for (let i = 0; i <= 24; i++) { const k = 1 + i / 24 * 1.8; gr.addColorStop((k * R - R * .98) / (R * 2.8 - R * .98), `rgba(255,255,255,${(halo[0] * Math.exp(-((k - 1) ** 2) / (2 * halo[1] ** 2))).toFixed(4)})`); }
    gs.fillStyle = gr; gs.fillRect(0, 0, SC, SC);
    const anel = gs.createRadialGradient(m, m, R * .80, m, m, R);
    anel.addColorStop(0, p.corAnelInt ?? '#3f93f0'); anel.addColorStop(1, p.corAnel ?? '#2372ca');
    gs.fillStyle = anel; gs.beginPath(); gs.arc(m, m, R, 0, 6.3); gs.fill();
    gs.fillStyle = p.corDisco ?? '#f0f1f3'; gs.beginPath(); gs.arc(m, m, R * (p.discoSelo ?? .82), 0, 6.3); gs.fill();
    const lh = R * (p.logoAltura ?? 1.21), lw = lh * logo.width / logo.height;
    const lw2 = Math.min(lw, R * (p.logoLarguraMax ?? 1.25)), lh2 = lw2 * logo.height / logo.width;
    const [ci, gi] = canvas(logo.width, logo.height); gi.drawImage(logo, 0, 0); gi.globalCompositeOperation = 'source-in'; gi.fillStyle = p.corIcone ?? '#1f6fe6'; gi.fillRect(0, 0, logo.width, logo.height);
    gs.drawImage(ci, m - lw2 / 2, m - lh2 / 2, lw2, lh2);
    const t = textura(cs); cacheSelo.set(chave, t); return t;
  }
  if (p.selos?.length) for (const s of p.selos) {
    const mm = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: await texSelo(s), transparent: true, depthTest: false }));
    mm.renderOrder = 4; grupoSelos.add(mm); selos.push({ s, m: mm });
  }
  // entradas medidas (fração do tamanho final por quadro):
  //  'escala' (antiga)  · 'pop' (plano médio: passa de 20 % e volta)  · 'gira' (plano aberto: moeda de lado + sobe 0,065 da altura)
  const ENTRADAS = {
    escala: { esc: [.46, .67, .80, .87, .92, .945, .96, .97, .985, 1].map(Math.sqrt) },
    pop: { esc: [.62, 1.04, 1.2, 1.2, 1.12, 1.04, .99, .98, 1] },
    gira: { esc: [.49, .67, .79, .87, .91, .94, .96, .97, .985, .995, 1], larg: [.62, .92, 1], sobe: [1, .61, .375, .23, .14, .08, .045, .03, .015, 0] },
    nenhuma: { esc: [1] },
  };
  const SAI_GIRO = [.85, .45, .14, 0];                        // largura da moeda saindo (medido q124–q127)
  const pega = (arr, k) => arr[Math.min(Math.max(k, 0), arr.length - 1)];
  function trilha(tr, q) {                                    // [[quadro, x_px, y_px, escala?], …] → posição no quadro q
    if (q <= tr[0][0]) return tr[0]; if (q >= tr[tr.length - 1][0]) return tr[tr.length - 1];
    let i = 0; while (tr[i + 1][0] < q) i++; const a = tr[i], b = tr[i + 1], u = (q - a[0]) / (b[0] - a[0]);
    return a.map((v, j) => v + ((b[j] ?? 1) - v) * u).map((v, j) => j === 3 && a[3] == null ? 1 : v);
  }
  const zq = p.zoomPorQuadro ?? 1.0, dy = p.desvioYPorQuadro ?? 0;
  return {
    acabamento: { linhas: .36, periodo: 4.94, vinheta: .35, grao: .014, preto: .025, teto: .80, gama: 1.45, desfoque: .25, linhasSobre: 0, ...(p.acabamento || {}) },
    desenhar(tl, alvo) {
      const q = Math.max(0, tl * FPS);
      if (quadros) { const i = clamp(Math.round(q * (p.seq.velocidade ?? 1)), 0, quadros.length - 1); if (tex.image !== quadros[i]) { tex.image = quadros[i]; tex.needsUpdate = true; } }
      const z = Math.pow(zq, q); cena.scale.set(z, z, 1); cena.position.y = dy * q * H;
      grupoSelos.scale.copy(cena.scale); grupoSelos.position.copy(cena.position);
      for (const { s, m } of selos) {
        const k = Math.floor((tl - s.t) * FPS + 1e-6);              // quadros desde que o selo apareceu
        const E = ENTRADAS[s.entrada ?? p.entradaSelo ?? 'pop'];
        let e = k < 0 ? 0 : pega(E.esc, k), lx = E.larg ? pega(E.larg, k) : 1, sobe = E.sobe ? pega(E.sobe, k) * .065 * H : 0, op = 1;
        if (s.saida) {                                              // esmaece (e, se pedido, sai girando de lado)
          const k2 = Math.floor((tl - s.saida.t) * FPS + 1e-6), ap = s.saida.apaga ?? 6;
          if (k2 >= 0) { op = 1 - (1 - (s.saida.alfa ?? 0)) * clamp(k2 / ap); if (s.saida.gira && k2 >= ap) lx *= pega(SAI_GIRO, k2 - ap); }   // medido: só esmaece, em linha reta
        } else if (s.sai != null) op = 1 - clamp((tl - s.sai) * FPS / 10);
        let x = s.x * W, y = s.y * H, es = 1;
        if (s.trilha) { const r = trilha(s.trilha, q); x = r[1]; y = r[2]; es = r[3] ?? 1; }
        const D = .8 * s.tam * H * e * es, P = D / (2 * RS);          // diâmetro do anel → tamanho do plano (o canvas tem halo em volta)
        m.scale.set(P * lx, P, 1); m.position.set(x - W / 2, H / 2 - y - sobe, 2);
        m.material.opacity = op; m.visible = D > 0.5 && op > 0 && lx > .01;
      }
      const lg = (p.legendas || []).find(l => tl >= l.de - 1e-6 && tl < l.ate);
      desenharTopo(lg ? lg.texto : null);
      ctx.renderer.setRenderTarget(alvo); ctx.renderer.clear();
      ctx.pos.desenharCena(cena, cam, alvo);
    },
    sobre(tl, alvo) { ctx.renderer.setRenderTarget(alvo); ctx.renderer.render(cenaSobre, cam); },
  };
}

// ---------------------------------------------------------------- fotos emolduradas sobre brasa
// Medido (5,60 a 7,44 s): fundo de concreto escuro; foto numa moldura cinza-clara (borda ≈ 45 px); a moldura MUDA de
// tamanho por foto (0,68 / 0,70 / 0,61 vazando em cima e embaixo / 0,74 da largura); foto em P&B que MANTÉM os
// vermelhos; brasa vermelha granulada com buracos pretos de fumaça e rachaduras amarelas finas na FRENTE, no pé
// (faixa de baixo: média #651414, 20 % quase preto); cada foto aproxima 1,0023/quadro; troca por corte seco.
export async function moldura_fogo(ctx, p) {
  const { W, H, FPS } = ctx;
  const cam = camPixels(W, H);
  const cena = new THREE.Scene();
  const fundo = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.3, H * 1.3), new THREE.ShaderMaterial({ vertexShader: VERT,
    fragmentShader: /* glsl */`varying vec2 vUv; ${RUIDO}
      void main(){ vec2 p = vUv*vec2(16.,9.);
        float n = fbm(p*.6) *.55 + fbm(p*3.1)*.3 + fbm(p*11.)*.15;
        float risco = smoothstep(.985, 1., vnoise(vec2(p.x*40., p.y*.8))) * .25;
        float l = .035 + n*.075 + risco*.35;
        gl_FragColor = vec4(vec3(l*1.22, l*1.02, l*1.05)*1.02, 1.); }` }));
  fundo.position.z = -50; cena.add(fundo);
  // moldura: papel claro. Com p.luzMoldura (amostras medidas na referência: [y_px, r, g, b] a cada 80 px de altura da TELA),
  // a cor vem da luz real da cena (cinza neutro em cima, rosa no meio, vermelho de brasa embaixo).
  // padrão: a luz medida na calibração (a brasa acende a moldura de baixo para cima). p.luzMoldura = false volta ao papel liso.
  const LUZ_PADRAO = [[120, 121, 119, 116], [200, 156, 148, 146], [280, 188, 175, 175], [360, 217, 197, 197], [440, 239, 208, 208], [520, 247, 216, 217],
    [600, 244, 205, 208], [680, 229, 189, 191], [760, 212, 166, 170], [840, 190, 136, 141], [920, 164, 123, 128]];
  if (p.luzMoldura === undefined) p = { ...p, luzMoldura: LUZ_PADRAO };
  const LUZ = (p.luzMoldura || []).map(v => new THREE.Vector3(v[1] / 255, v[2] / 255, v[3] / 255));
  while (LUZ.length < 11) LUZ.push(new THREE.Vector3(0, 0, 0));
  const matBorda = new THREE.ShaderMaterial({ vertexShader: VERT,
    uniforms: { luz: { value: LUZ }, usaLuz: { value: p.luzMoldura ? 1 : 0 }, resH: { value: H } },
    fragmentShader: /* glsl */`varying vec2 vUv; uniform vec3 luz[11]; uniform float usaLuz, resH; ${RUIDO}
      void main(){ float g = .93 + .05*vUv.y - .05*length(vUv-.5) + (fbm(vUv*vec2(30.,20.))-.5)*.06;
        vec3 c = g*vec3(.955,.83,.83);                                       // papel claro tingido pela brasa (#e2c6c6)
        if (usaLuz > .5) {
          float y = (1. - gl_FragCoord.y/resH)*1080.; float u = clamp((y - 120.)/80., 0., 9.999); int i = int(floor(u)); float f = fract(u);
          vec3 a = luz[0], b = luz[0];
          for (int j = 0; j < 10; j++) { if (j == i) { a = luz[j]; b = luz[j+1]; } }
          c = mix(a, b, f)*(1. + (fbm(vUv*vec2(30.,20.))-.5)*.05);
        }
        gl_FragColor = vec4(c, 1.); }` });
  const fotos = [];
  for (const f of p.fotos) {
    const grupo = new THREE.Group();
    let PW, PH, fx = 0, fy = 0, FW, FH;
    if (f.caixa) {                                  // medido em px (1080p): caixa interna da foto no 1º quadro e borda de cada lado
      const [x0, y0, x1, y1] = f.caixa, k = H / 1080, [be, bd, bt, bb] = (f.borda || [45, 45, 45, 45]).map(v => (v ?? 45) * k);
      PW = (x1 - x0) * k; PH = (y1 - y0) * k; FW = PW + be + bd; FH = PH + bt + bb; fx = (bd - be) / 2; fy = (bt - bb) / 2;
      grupo.position.set(((x0 + x1) / 2) * k - W / 2, H / 2 - ((y0 + y1) / 2) * k, 0);
    } else {
      const [fw, fh] = f.moldura || [.693, .815];
      FW = fw * W; FH = fh * H; const b = 0.0234 * W; PW = FW - 2 * b; PH = FH - 2 * b;
      grupo.position.set(((f.centro?.[0] ?? .4895) - .5) * W, (.5 - (f.centro?.[1] ?? .5037)) * H, 0);
    }
    grupo.rotation.z = THREE.MathUtils.degToRad(f.giro ?? p.giro ?? (f.caixa ? 0 : 0.35));
    const borda = new THREE.Mesh(new THREE.PlaneGeometry(FW, FH), matBorda); borda.position.set(fx, fy, 0); grupo.add(borda);
    const t = await texturaImagem(f.img); const ar = t.image.width / t.image.height;
    const jan = PW / PH; const rep = f.bruto ? [1, 1] : (ar > jan ? [jan / ar, 1] : [1, ar / jan]);
    const off = [(1 - rep[0]) * (f.foco?.[0] ?? .5), (1 - rep[1]) * (1 - (f.foco?.[1] ?? .5))];
    const m = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.ShaderMaterial({ vertexShader: VERT,
      uniforms: { t: { value: t }, rep: { value: new THREE.Vector2(...rep) }, off: { value: new THREE.Vector2(...off) }, cor: { value: f.cor ?? 0 }, bruto: { value: f.bruto ? 1 : 0 },
        px: { value: new THREE.Vector2(1.6 / t.image.width, 1.6 / t.image.height) } },
      fragmentShader: /* glsl */`varying vec2 vUv; uniform sampler2D t; uniform vec2 rep, off, px; uniform float cor, bruto;
        void main(){ vec2 u = vUv*rep + off; vec3 c = texture2D(t, u).rgb;
          if (bruto > .5) { gl_FragColor = vec4(c, 1.); return; }        // placa real da referência: já vem tratada
          vec3 bl = (texture2D(t, u + vec2(px.x, 0.)).rgb + texture2D(t, u - vec2(px.x, 0.)).rgb + texture2D(t, u + vec2(0., px.y)).rgb + texture2D(t, u - vec2(0., px.y)).rgb)*.25;
          c = clamp(c + (c - bl)*.9, 0., 1.);                                // nitidez: a foto chega crocante, como na referência
          float l = dot(c, vec3(.299,.587,.114));
          l = clamp((l-.5)*1.32 + .5, 0., 1.);
          float verm = clamp((c.r - max(c.g, c.b))*3.2 - .30, 0., 1.);       // os vermelhos ficam (P&B com vermelho)
          vec3 g = mix(vec3(l), vec3(min(1., c.r*1.15), c.g*.55, c.b*.55), max(verm, cor));
          gl_FragColor = vec4(g, 1.); }` }));
    m.position.z = 1; grupo.add(m); grupo.visible = false; cena.add(grupo);
    fotos.push({ ...f, grupo });
  }
  // brasa na frente (mistura normal: os buracos de fumaça escurecem de verdade)
  const fogo = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.3, H * 1.3), new THREE.ShaderMaterial({ vertexShader: VERT, transparent: true, depthTest: false,
    uniforms: { tq: { value: 0 } },
    fragmentShader: /* glsl */`varying vec2 vUv; uniform float tq; ${RUIDO}
      void main(){ vec2 uv = (vUv - .5)*1.3 + .5; float t = tq/25.; float y = uv.y;
        vec2 p = vec2(uv.x*6.5, y*3.4 - t*1.7);
        float w = fbm(p*1.6 + vec2(t*.4, 0.));
        float n = fbm(p + vec2(w*1.3, 0.));
        float topo = .22 + .11*fbm(vec2(uv.x*3.2, t*.35));
        float corpo = smoothstep(topo, topo*.15, y);
        float f = clamp(corpo*1.45*n*1.5 - .40, 0., 1.);
        vec3 c = mix(vec3(.05,0.,0.), vec3(.47,.08,.04), smoothstep(.0, .30, f));
        c = mix(c, vec3(.74,.05,.04), smoothstep(.30, .66, f));
        c = mix(c, vec3(.96,.24,.05), smoothstep(.72, .90, f));
        c = mix(c, vec3(1.,.62,.20), smoothstep(.95, 1., f));
        float rach = (1. - smoothstep(0., .018, abs(fbm(vec2(uv.x*15., y*11. - t*2.2)) - .5))) * smoothstep(.30, .0, y);
        c += vec3(1.,.55,.14)*rach*.10;
        float fumo = smoothstep(.52, .70, fbm(vec2(uv.x*8., y*6. - t*1.3) + 3.7));
        c *= 1. - fumo*.9;
        float a = clamp(smoothstep(topo + .10, topo*.45, y)*1.15, 0., 1.);
        a = max(a*.94, f);
        // poucas fagulhas subindo
        vec2 g = uv*vec2(90., 50.) + vec2(0., -t*6.); vec2 id = floor(g); vec2 fr = fract(g) - .5;
        float rf = .08 + .30*h1(id + 7.3);
        float fag = step(.93, h1(id)) * smoothstep(rf, rf*.35, length(fr)) * smoothstep(.62, .12, y);
        c += vec3(1.,.6,.2)*fag; a = max(a, fag);
        gl_FragColor = vec4(c, a); }` }));
  fogo.position.z = 20; fogo.renderOrder = 10; cena.add(fogo);
  // fogo filmado (p.fogoSeq): camada extraída da referência em duas imagens por quadro — m (quanto a fumaça escurece, RGB)
  // e a (quanto a chama soma de luz, RGB) —, aplicada como tela = fundo·m + a, em espaço de tela, no lugar do fogo procedural.
  let fogoSeq = null;
  if (p.fogoSeq) {
    const { pasta, n } = p.fogoSeq;
    const ms = await Promise.all(Array.from({ length: n }, (_, i) => imagem(`${pasta}/m${String(i + 1).padStart(4, '0')}.png`)));
    const as = await Promise.all(Array.from({ length: n }, (_, i) => imagem(`${pasta}/a${String(i + 1).padStart(4, '0')}.png`)));
    const tm = new THREE.Texture(ms[0]), ta = new THREE.Texture(as[0]); for (const t of [tm, ta]) { t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true; }
    const quad = (mat) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(W, H), mat); q.position.z = 30; cena.add(q); return q; };
    const qm = quad(new THREE.MeshBasicMaterial({ map: tm, transparent: true, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, blendEquation: THREE.AddEquation }));
    const qa = quad(new THREE.MeshBasicMaterial({ map: ta, transparent: true, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation }));
    qm.renderOrder = 11; qa.renderOrder = 12;
    fogoSeq = { ms, as, tm, ta, qm, qa, ini: p.fogoSeq.ini ?? 0 };
  }
  if (p.semFogo || fogoSeq) fogo.visible = false;
  const zq = p.zoomPorQuadro ?? 1.0025;   // medido: 1,0025/quadro em cada foto
  return {
    // com fogo filmado a camada já traz a luz e o escuro do pé: sem vinheta por cima (senão a moldura escurece; crítico r3, P4)
    acabamento: { vinheta: fogoSeq ? 0 : .45, vinhetaRaio: .62, grao: .006, linhas: .02, periodo: 13.6, saturacao: fogoSeq ? 1 : 1.15, ...(p.acabamento || {}) },
    desenhar(tl, alvo) {
      const atual = fotos.find(f => tl >= f.de - 1e-6 && tl < f.ate - 1e-6)   // tolerância: 6,00 − 5,44 = 0,5599… trocava 1 q atrasado (crítico Embraer r2)
        || (tl < fotos[0].de ? fotos[0] : fotos[fotos.length - 1]);
      for (const f of fotos) f.grupo.visible = f === atual;
      const q = Math.max(0, (tl - atual.de) * FPS);
      const z = Math.pow(zq, q); atual.grupo.scale.set(z, z, 1);
      fogo.material.uniforms.tq.value = tl * FPS;
      if (fogoSeq) { const i = clamp(Math.round(tl * FPS) - fogoSeq.ini, 0, fogoSeq.ms.length - 1);
        if (fogoSeq.tm.image !== fogoSeq.ms[i]) { fogoSeq.tm.image = fogoSeq.ms[i]; fogoSeq.tm.needsUpdate = true; fogoSeq.ta.image = fogoSeq.as[i]; fogoSeq.ta.needsUpdate = true; } }
      ctx.pos.desenharCena(cena, cam, alvo);
    },
  };
}
