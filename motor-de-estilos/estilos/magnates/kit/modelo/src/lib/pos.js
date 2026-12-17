// Pós-produção: profundidade de campo, bloom, acabamento (grão, linhas, vinheta, curva de tom) e transições.
// Tudo em shader de tela cheia. Sem estado entre quadros: o quadro f sai igual em qualquer ordem.
// ORDEM (medida na referência): cada plano recebe o PRÓPRIO acabamento (linhas, vinheta, grão…) e só depois a
// transição mistura os dois planos prontos. Assim os quadros brancos das transições saem brancos puros, por cima da vinheta.
import * as THREE from 'three';

const VERT = /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const RUIDO = /* glsl */`
float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float h1(float n){ return fract(sin(n * 91.3458) * 47453.5453); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
  return mix(mix(h1(i), h1(i+vec2(1,0)), u.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<5;i++){ s += a*vnoise(p); p *= 2.03; a *= .5; } return s; }
`;

export function quadCena(material) {
  const cena = new THREE.Scene();
  cena.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));
  return cena;
}
export const camQuad = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

export function criarPos(renderer, W, H) {
  const novoRT = (prof = false, amostras = 0, w = W, h = H) => {
    const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: amostras });
    if (prof) { rt.depthTexture = new THREE.DepthTexture(w, h); rt.depthTexture.type = THREE.FloatType; }
    return rt;
  };
  const rtCena = novoRT(true, 0);         // cena com profundidade (para o desfoque)
  const rtMsaa = novoRT(false, 4);        // cena sem desfoque, com antisserrilhado
  const rtTmp = novoRT();
  const cenas = new Map();
  const passar = (mat, alvo) => { if (!cenas.has(mat)) cenas.set(mat, quadCena(mat)); renderer.setRenderTarget(alvo); renderer.render(cenas.get(mat), camQuad); };

  // ---------- profundidade de campo (coleta em disco, 64 amostras, ângulo áureo)
  // global: desfoque mínimo em px aplicado à imagem toda (foco "procurando" no começo de um plano)
  const dof = new THREE.ShaderMaterial({
    vertexShader: VERT, depthTest: false, depthWrite: false,
    uniforms: { tCor: { value: null }, tProf: { value: null }, res: { value: new THREE.Vector2(W, H) },
      perto: { value: 0.1 }, longe: { value: 100 }, foco: { value: 10 }, faixa: { value: 2 }, maximo: { value: 12 }, ca: { value: 0 },
      pertoMais: { value: 1 }, global: { value: 0 } },
    fragmentShader: /* glsl */`
      varying vec2 vUv; uniform sampler2D tCor, tProf; uniform vec2 res;
      uniform float perto, longe, foco, faixa, maximo, ca, pertoMais, global;
      float lin(float d){ float z = d*2.-1.; return 2.*perto*longe/(longe+perto-z*(longe-perto)); }
      float coc(float z){ return max(global, clamp((abs(z-foco) - faixa*.5)/max(faixa, 1e-3), 0., 1.) * maximo * (z < foco ? pertoMais : 1.)); }
      void main(){
        float z = lin(texture2D(tProf, vUv).r); float c = coc(z);
        float R = max(maximo*max(pertoMais, 1.), global);
        vec3 soma = texture2D(tCor, vUv).rgb; float w = 1.;
        // raio de busca acompanha o maior círculo de confusão em jogo (com desfoque global pequeno, as amostras não ficam esparsas)
        float Rb = max(global, maximo*max(pertoMais, 1.)); R = global > 0. ? min(Rb, max(global*1.6, maximo)) : Rb;
        for (int i = 1; i < 128; i++) {
          float r = sqrt(float(i)/127.); float a = float(i)*2.39996323;
          float dist = r*R; vec2 d = vec2(cos(a), sin(a))*dist/res;
          vec2 uv = vUv + d; float zs = lin(texture2D(tProf, uv).r); float cs = coc(zs);
          float alcance = zs < z ? cs : min(cs, c);
          float ww = smoothstep(dist - .5, dist + .5, alcance);   // só conta se o círculo de confusão alcança a amostra (pixel em foco fica nítido)
          vec3 s;
          if (ca > 0.) { vec2 k = d*ca; s = vec3(texture2D(tCor, uv + k).r, texture2D(tCor, uv).g, texture2D(tCor, uv - k).b); }
          else s = texture2D(tCor, uv).rgb;
          soma += s*ww; w += ww;
        }
        gl_FragColor = vec4(soma/w, 1.);
      }` });

  // Desenha uma cena num alvo. Com o.dof = { foco, faixa, maximo, ca, pertoMais, global }, passa pelo desfoque de profundidade.
  function desenharCena(cena, camera, alvo, o = {}) {
    if (!o.dof) { renderer.setRenderTarget(rtMsaa); renderer.clear(); renderer.render(cena, camera); copiar(rtMsaa.texture, alvo); return; }
    renderer.setRenderTarget(rtCena); renderer.clear(); renderer.render(cena, camera);
    const u = dof.uniforms;
    u.perto.value = camera.near; u.longe.value = camera.far;
    u.foco.value = o.dof.foco; u.faixa.value = o.dof.faixa; u.maximo.value = o.dof.maximo;
    u.ca.value = o.dof.ca || 0; u.pertoMais.value = o.dof.pertoMais || 1; u.global.value = o.dof.global || 0;
    u.tCor.value = rtCena.texture; u.tProf.value = rtCena.depthTexture;
    passar(dof, alvo);
  }

  const copia = new THREE.ShaderMaterial({ vertexShader: VERT, uniforms: { t: { value: null } }, depthTest: false,
    fragmentShader: `varying vec2 vUv; uniform sampler2D t; void main(){ gl_FragColor = texture2D(t, vUv); }` });
  function copiar(tex, alvo) { copia.uniforms.t.value = tex; passar(copia, alvo); }

  // ---------- bloom (brilho que vaza dos claros): passa-alto a 1/4 da resolução + 2 desfoques separáveis
  const wq = Math.round(W / 4), hq = Math.round(H / 4);
  const rtQ1 = novoRT(false, 0, wq, hq), rtQ2 = novoRT(false, 0, wq, hq);
  const claro = new THREE.ShaderMaterial({ vertexShader: VERT, depthTest: false, uniforms: { t: { value: null }, limiar: { value: .7 }, px: { value: new THREE.Vector2(1 / W, 1 / H) } },
    fragmentShader: `varying vec2 vUv; uniform sampler2D t; uniform float limiar; uniform vec2 px;
      void main(){ vec3 c = (texture2D(t, vUv + px*vec2(-1.5,-1.5)).rgb + texture2D(t, vUv + px*vec2(1.5,-1.5)).rgb + texture2D(t, vUv + px*vec2(-1.5,1.5)).rgb + texture2D(t, vUv + px*vec2(1.5,1.5)).rgb)*.25;
        float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c*smoothstep(limiar, limiar + .25, l), 1.); }` });
  const borra = new THREE.ShaderMaterial({ vertexShader: VERT, depthTest: false, uniforms: { t: { value: null }, dir: { value: new THREE.Vector2() } },
    fragmentShader: `varying vec2 vUv; uniform sampler2D t; uniform vec2 dir;
      void main(){ vec3 s = texture2D(t, vUv).rgb*.227;
        s += (texture2D(t, vUv + dir*1.385).rgb + texture2D(t, vUv - dir*1.385).rgb)*.316;
        s += (texture2D(t, vUv + dir*3.231).rgb + texture2D(t, vUv - dir*3.231).rgb)*.0703;
        gl_FragColor = vec4(s, 1.); }` });
  function bloom(tex, limiar) {
    claro.uniforms.t.value = tex; claro.uniforms.limiar.value = limiar; passar(claro, rtQ1);
    for (const k of [1, 2.2]) {
      borra.uniforms.t.value = rtQ1.texture; borra.uniforms.dir.value.set(k / wq, 0); passar(borra, rtQ2);
      borra.uniforms.t.value = rtQ2.texture; borra.uniforms.dir.value.set(0, k / hq); passar(borra, rtQ1);
    }
    return rtQ1.texture;
  }

  // ---------- acabamento de cada plano
  const fin = new THREE.ShaderMaterial({
    vertexShader: VERT, depthTest: false,
    uniforms: { t: { value: null }, tBloom: { value: null }, tSobre: { value: null }, sobre: { value: 0 }, bloom: { value: 0 }, f: { value: 0 }, res: { value: new THREE.Vector2(W, H) },
      grao: { value: .03 }, linhas: { value: 0 }, linhasSobre: { value: 1 }, periodo: { value: 19 }, vinheta: { value: .35 }, vinhetaRaio: { value: .75 }, vinhetaCentro: { value: new THREE.Vector2(0, 0) },
      borda: { value: 0 }, desfoque: { value: 0 }, ca: { value: .0015 }, contraste: { value: 1 }, saturacao: { value: 1 }, brilho: { value: 0 },
      tinta: { value: new THREE.Vector3(1, 1, 1) }, pretoCor: { value: new THREE.Vector3(0, 0, 0) }, preto: { value: 0 }, teto: { value: 1 }, gama: { value: 1 }, pronta: { value: 0 } },
    fragmentShader: /* glsl */`
      varying vec2 vUv; uniform sampler2D t, tBloom, tSobre; uniform vec2 vinhetaCentro; uniform float sobre, bloom, f, grao, linhas, linhasSobre, periodo, vinheta, vinhetaRaio, borda, desfoque, ca,
        contraste, saturacao, brilho, preto, teto, gama, pronta;
      uniform vec2 res; uniform vec3 tinta, pretoCor;
      ${RUIDO}
      void main(){
        vec2 uv = vUv, d = uv - .5; float r = length(d*vec2(res.x/res.y, 1.)) / (res.x/res.y*.5);
        vec3 c;
        if (pronta > .5) {                    // placa já tratada (imagem real da referência): passa intacta; só a camada de cima recebe linhas e grão
          vec3 b = texture2D(t, uv).rgb; vec4 s = sobre > .5 ? texture2D(tSobre, uv) : vec4(0.);
          float lf = 1. - linhas*(.5 + .5*cos(6.2831853*gl_FragCoord.y/periodo));
          float g = h1(gl_FragCoord.xy + vec2(f*17.3, f*29.1)) + h1(gl_FragCoord.xy*1.37 + f*3.1) - 1.;
          gl_FragColor = vec4(clamp(b*(1. - s.a) + s.rgb*lf + s.a*g*grao, 0., 1.), 1.); return;
        }
        float raio = desfoque + borda*smoothstep(.35, 1., r);
        if (raio > .3) {                      // desfoque geral + o que cresce para as bordas (lente)
          vec3 s = vec3(0.); for (int i = 0; i < 32; i++){ float q = sqrt((float(i)+.5)/32.); float a = float(i)*2.39996;
            vec2 o = vec2(cos(a), sin(a))*q*raio/res; s += texture2D(t, uv + o).rgb; } c = s/32.;
        } else c = texture2D(t, uv).rgb;
        if (ca > 0.) { vec2 k = d*ca*r; c.r = mix(c.r, texture2D(t, uv + k).r, .9); c.b = mix(c.b, texture2D(t, uv - k).b, .9); }
        if (bloom > 0.) c += texture2D(tBloom, uv).rgb*bloom;
        float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, saturacao);
        c = (c - .5)*contraste + .5 + brilho; c *= tinta;
        float rv = length((uv - .5 - vinhetaCentro)*vec2(res.x/res.y, 1.)) / (res.x/res.y*.5);   // vinhetaCentro: o foco de luz fora do centro (y para cima)
        c *= mix(1., smoothstep(1.25, vinhetaRaio*.55, rv), vinheta);       // vinheta ANTES do preto: o preto levantado fica igual em todo o quadro
        c = preto + pretoCor + (teto - preto)*pow(max(c, 0.), vec3(gama));   // pretoCor: levantamento do preto por canal (ex.: preto azul-esverdeado)
        // sobreposições (legenda, selos, logos, tarjas): acima da gradação; recebem o grão e, com linhasSobre 1, as linhas.
        // No arquivo a legenda vem limpa (linhasSobre 0: medida na ref, crítico r3 e teste da Embraer D8); no plexo a tarja leva linhas.
        float y = gl_FragCoord.y; float lin = 1. - linhas*(.5 + .5*cos(6.2831853*y/periodo));
        if (sobre > .5) { vec4 s = texture2D(tSobre, uv); c = c*lin*(1. - s.a) + s.rgb*mix(1., lin, linhasSobre); } else c *= lin;
        float g = h1(gl_FragCoord.xy + vec2(f*17.3, f*29.1)) + h1(gl_FragCoord.xy*1.37 + f*3.1) - 1.;
        c += g*grao*(1. - .6*l);
        gl_FragColor = vec4(clamp(c, 0., 1.), 1.);
      }` });
  const PADRAO = Object.fromEntries(Object.entries(fin.uniforms).map(([k, u]) => [k, (u.value instanceof THREE.Vector3 || u.value instanceof THREE.Vector2) ? u.value.clone() : u.value]));
  function finalizar(tex, f, ac, alvo = null, sobre = null) {
    fin.uniforms.tSobre.value = sobre; fin.uniforms.sobre.value = sobre ? 1 : 0;
    for (const [k, u] of Object.entries(fin.uniforms)) if (!['t', 'tBloom', 'tSobre', 'sobre', 'f', 'res'].includes(k)) {
      const v = ac[k] ?? PADRAO[k];
      if (u.value instanceof THREE.Vector3) u.value.set(...(Array.isArray(v) ? v : [v.x, v.y, v.z]));
      else if (u.value instanceof THREE.Vector2) u.value.set(...(Array.isArray(v) ? v : [v.x, v.y])); else u.value = v;
    }
    fin.uniforms.tBloom.value = (ac.bloom > 0) ? bloom(tex, ac.limiar ?? .7) : rtQ1.texture;
    fin.uniforms.t.value = tex; fin.uniforms.f.value = f;
    passar(fin, alvo);
  }

  // ---------- transições, roteirizadas QUADRO A QUADRO a partir da referência (k = quadro − quadro do corte)
  const trans = new THREE.ShaderMaterial({
    vertexShader: VERT, depthTest: false,
    uniforms: { tA: { value: null }, tB: { value: null }, tM: { value: null }, tL: { value: null }, lado: { value: 0 }, modo: { value: 0 }, k: { value: 0 }, f: { value: 0 }, na: { value: 1 }, nd: { value: 1 }, nb: { value: 1 }, halo: { value: new THREE.Vector3() }, res: { value: new THREE.Vector2(W, H) } },
    fragmentShader: /* glsl */`
      varying vec2 vUv; uniform sampler2D tA, tB, tM, tL; uniform int modo; uniform float k, f, lado, na, nd, nb; uniform vec3 halo; uniform vec2 res;
      ${RUIDO}
      vec3 tela(vec3 a, vec3 b){ return 1. - (1. - a)*(1. - b); }
      vec3 A(vec2 uv){ return texture2D(tA, uv).rgb; }
      vec3 B(vec2 uv){ return texture2D(tB, uv).rgb; }
      // fatias horizontais de altura variável deslocadas em x (amp = fração da largura)
      float fatias(vec2 uv, float s, float amp){
        float n = mix(18., 70., h1(s*3.1)); float faixa = floor(uv.y*n);
        float r = h1(vec2(faixa, s)); return r > .55 ? (h1(vec2(faixa*3.7, s+1.)) - .5)*2.*amp : 0.; }
      // riscos coloridos de "datamosh": faixas de largura total ou parcial, 4–30 px de altura, nas cores medidas
      vec3 PAL(float i){ return i < 1. ? vec3(.81,.60,.16) : i < 2. ? vec3(.74,.86,.25) : i < 3. ? vec3(.81,.31,.12) : i < 4. ? vec3(.82,.09,.22) : i < 5. ? vec3(.77,.11,.61) : vec3(.31,.80,.22); }
      vec4 riscos(vec2 uv, float s, float dens, float y0, float y1, sampler2D t){
        float ypx = uv.y*res.y; float hh = h1(floor(ypx/30.) + s*7.); float grosso = hh > .55 ? 30. : hh > .2 ? 16. : 9.;
        float b = floor(ypx/grosso) + grosso*13.;
        float m = step(1. - dens, h1(vec2(b, s))) * step(y0, uv.y) * step(uv.y, y1);
        float x0 = h1(vec2(b+1., s))*.7 - .25, x1 = x0 + .35 + h1(vec2(b+2., s))*.9;
        m *= step(x0, uv.x)*step(uv.x, x1);
        float lum = dot(texture2D(t, vec2(clamp(x0 + .15, .02, .98), uv.y)).rgb, vec3(.33));    // o pixel "arrasta" na horizontal
        // o risco é um pixel esticado: ~55 % da imagem que sai (cor), ~27 % da que entra (cinza claro), ~18 % paleta
        vec2 am = vec2(clamp(x0 + .15, .02, .98), uv.y); float tipo = h1(vec2(b+5., s));
        vec3 cor = tipo < .55 ? clamp(texture2D(t, am).rgb*1.5 + .04, 0., 1.)
                 : tipo < .82 ? vec3(clamp(dot(texture2D(tB, am).rgb, vec3(.33))*2.4 + .14, 0., 1.))
                 : PAL(floor(h1(vec2(b+3., s))*6.))*(.65 + .8*lum);
        return vec4(cor, m); }
      // arrasto (datamosh): faixas de 11–26 px onde o pixel da imagem que SAI é esticado para a direita por cima da que entra
      vec4 arrasto(vec2 uv, float s, float dens, float y0, float y1){
        float ypx = uv.y*res.y; float g = h1(vec2(floor(ypx/34.), s)) > .45 ? 34. : 16.;
        float b = floor(ypx/g) + g*7.;
        float on = step(1. - dens, h1(vec2(b, s + 1.))) * step(y0, uv.y) * step(uv.y, y1);
        float xs = h1(vec2(b, s + 2.))*.75, x1 = xs + .25 + h1(vec2(b, s + 4.))*.9;
        on *= step(xs, uv.x) * step(uv.x, x1);
        vec3 a = texture2D(tA, vec2(xs, clamp(uv.y + (h1(vec2(b, s + 5.)) - .5)*.25, 0., 1.))).rgb;
        a = clamp(((a - .5)*1.3 + .5)*1.7 + .10, 0., 1.);
        return vec4(a, on*.88); }
      vec3 borraH(sampler2D t, vec2 uv, float px){ vec3 s = vec3(0.); for (int i = -6; i <= 6; i++) s += texture2D(t, uv + vec2(float(i)*px/res.x/6., 0.)).rgb; return s/13.; }
      // paleta medida (k-médias nos pixels coloridos de q192/193/196), em ordem de peso
      vec3 PALM(float r){ return r < .20 ? vec3(.75,.56,.21) : r < .40 ? vec3(.34,.45,.12) : r < .54 ? vec3(.52,.20,.12) : r < .66 ? vec3(.84,.91,.35)
                               : r < .78 ? vec3(.36,.12,.49) : r < .89 ? vec3(.83,.18,.17) : r < .96 ? vec3(.71,.24,.66) : vec3(.43,.88,.26); }
      // datamosh em macroblocos: grupos de 40 px ligados com prob. dens entre d0 e d1 (fração de cima p/ baixo); dentro do grupo,
      // sub-linhas de 4–18 px com uma cor da paleta, constante na horizontal e trocando nas colunas de bloco (as mesmas no quadro
      // todo, uma fixa em x≈0,79); ~25 % das sub-linhas são a página esticada em cinza claro. A cor entra como "tela" (o branco fica).
      vec3 mosh(vec3 c, vec2 uv, float s, float dens, float d0, float d1){
        float yd = 1. - uv.y; if (yd < d0 || yd > d1) return c;
        float py = yd*res.y; float G = floor(py/64.);
        if (h1(vec2(G, s + 21.)) > dens) return c;
        float c1 = .30 + .14*h1(vec2(s, 23.)), c2 = .52 + .10*h1(vec2(s, 24.)), c3 = .79;
        float C = step(c1, uv.x) + step(c2, uv.x) + step(c3, uv.x);
        float e = h1(vec2(G, s + 25.)); float xe = e < .2 ? c2 : e < .45 ? c3 : e < .55 ? c1 : 1.01;
        float xs = h1(vec2(G, s + 26.)) < .8 ? 0. : c1;
        if (uv.x < xs || uv.x > xe) return c;
        float R = floor(py/6.); float ponta = xe > 1. ? 1. : smoothstep(xe, xe - .03 - .12*h1(vec2(R, s + 44.)), uv.x);
        if (h1(vec2(R, s + 27.)) < .12) { float g = dot(borraH(tB, uv, 120.), vec3(.33))*2. + .18 + .2*h1(vec2(R, s + 28.)); return mix(c, vec3(g), .8); }
        // o pixel da imagem que SAI, esticado: cada coluna de bloco lê A numa coluna fixa (perto do centro, onde está a cor) e
        // percorre A na vertical com escala e fase próprias; quantizado em 4 px na vertical
        float Cb = C + 4.*G;
        float xa = .42 + .20*h1(vec2(C, s + 40.));
        float ya = .22 + .50*fract((floor(py/4.)*4./res.y - d0)*(3. + 3.*h1(vec2(C, s + 41.))) + h1(vec2(G*.37 + C, s + 42.)) + (h1(vec2(R, C + s*2.)) - .5)*.08);
        vec3 a = (texture2D(tA, vec2(xa, 1. - ya)).rgb + texture2D(tA, vec2(xa + .01, 1. - ya)).rgb)*.5;
        float l = dot(a, vec3(.333)); a = clamp(mix(vec3(l), a, 1.6)*1.12 + .04, 0., 1.);
        float mx = max(a.r, a.g), tc = h1(vec2(Cb, s + 43.));                                       // canais cruzados: só roxo e magenta (medidos), nunca ciano
        if (tc < .09) a = vec3(.45*a.r + .1, .15*a.g, .65*mx); else if (tc < .17) a = vec3(.8*a.r, .25*a.g, .7*mx);
        // se A não tiver cor (outro tema), cai para a paleta medida
        float sat = max(a.r, max(a.g, a.b)) - min(a.r, min(a.g, a.b));
        vec3 col = mix(PALM(h1(vec2(floor(py/10.), Cb + s*5.)))*1.1, a, clamp(sat*2.5, .3, 1.));
        col *= (.78 + .45*h1(vec2(R, Cb + s*7.)))*(.9 + .2*h1(vec2(floor(uv.x*res.x/48.), R + s)));   // brilho por sub-linha + textura de macrobloco
        return tela(c, col*.80*ponta); }
      // fios: linhas de 2 px tracejadas em cinza (20–200 px por traço), por cima das áreas escuras
      vec3 fios(vec3 c, vec2 uv, float s, float dens, float d0, float d1){
        float yd = 1. - uv.y; if (yd < d0 || yd > d1) return c;
        float row = floor(yd*res.y/2.); if (h1(vec2(row, s + 31.)) > dens) return c;
        float L = 20. + 180.*h1(vec2(row, s + 32.)); float seg = floor((uv.x*res.x + h1(vec2(row, s + 33.))*400.)/L);
        return max(c, vec3(.22 + .35*h1(vec2(seg, row + s*11.)))*step(.45, h1(vec2(seg, row + s*9.)))); }
      vec3 rampaQueima(float x){   // overlay medido no quadro −2 (esquerda → direita)
        vec3 c = mix(vec3(.30,.05,.08), vec3(.72,.07,.15), smoothstep(0., .30, x));
        c = mix(c, vec3(.88,.42,.17), smoothstep(.30, .50, x)); c = mix(c, vec3(.94,.74,.20), smoothstep(.50, .68, x));
        c = mix(c, vec3(.96,.88,.27), smoothstep(.68, .75, x)); return mix(c, vec3(1.,.97,.75), smoothstep(.75, 1., x)); }
      void main(){
        vec2 uv = vUv; vec3 c; float q = k;
        if (modo == 4) {                                   // ===== LUZ FILMADA: camada extraída (fundo·m + l) sobre A antes do corte e B depois
          vec3 b = lado < .5 ? A(uv) : B(uv); gl_FragColor = vec4(clamp(b*texture2D(tM, uv).rgb + texture2D(tL, uv).rgb, 0., 1.), 1.); return;
        }
        if (modo == 1) {                                   // ===== QUEIMA (q −2 … +3)
          float n = fbm(vec2(uv.x*2.2, uv.y*1.6 + f*.13));
          if (q < -1.5) c = clamp(A(uv) + rampaQueima(clamp(uv.x + (n - .5)*.18, 0., 1.)), 0., 1.);
          else if (q < -.5) {
            float e = mix(.62, .72, uv.y) + (n - .5)*.05; float d = uv.x - e;
            c = A(uv) + vec3(.05, .012, 0.)*smoothstep(-.4, 0., d);
            c = mix(c, mix(vec3(.78,.41,.34), vec3(.96,.79,.35), smoothstep(-.07, 0., d)), smoothstep(-.08, -.02, d)*.92);
            c = mix(c, mix(vec3(.99,1.,.47), vec3(1.,1.,.82), smoothstep(0., .22, d)), smoothstep(-.015, .03, d));
          }
          else if (q < .5) c = vec3(1.);
          else if (q < 1.5) { vec3 b = B(uv); c = clamp(b*vec3(1.55, .62, .66) + vec3(.30, .03, .06) + vec3(.25,.18,.18)*smoothstep(.5, 1., dot(b, vec3(.33))), 0., 1.); c = mix(c, mix(vec3(.94,.31,.37), vec3(.92,.65,.22), smoothstep(.9, 1., uv.x)), smoothstep(.84, .95, uv.x + (n-.5)*.1)*.85); }
          else if (q < 2.5) { vec3 b = B(uv); c = clamp(b*vec3(1.4, .7, .72) + vec3(.22, .03, .05), 0., 1.); c = mix(c, mix(vec3(.94,.40,.30), vec3(.98,.82,.35), smoothstep(.75, 1., uv.x)), smoothstep(.68, .9, uv.x + (n-.5)*.15)*.85); }
          else if (q < 3.5) { c = tela(B(uv), vec3(.86,.70,.30)*mix(.45, 1., smoothstep(.2, 1., uv.x + (n-.5)*.2))); }
          else c = B(uv);
        } else if (modo == 2) {                            // ===== GLITCH (q −6 … +5)
          float s = floor(f);
          if (q < -5.5)      { c = A(uv + vec2(fatias(uv, s, .02), 0.)); }
          else if (q < -4.5) { vec2 u = uv + vec2(fatias(uv, s, .025), -.03); c = A(u); }
          else if (q < -3.5) { vec2 u = vec2(.5 + (uv.x - .5)*.97 + fatias(uv, s, .012), uv.y); c = A(u); c = fios(c, uv, s, .06, .04, .16); }
          else if (q < -2.5) { float yd = 1. - uv.y; float ay = yd < .56 ? yd + .435 : yd - .68;          // q189: duas dobras + vão escuro (medido)
                               vec2 u = vec2(uv.x + fatias(uv, s, .03), 1. - ay);
                               float sep = step(.7, h1(vec2(floor(uv.y*40.), s)))*.006;
                               c = vec3(A(u + vec2(sep, 0.)).r, A(u).g, A(u - vec2(sep, 0.)).b);
                               if (yd > .56 && yd < .78) c = vec3(.04);
                               c = mosh(c, uv, s + 90., .55, .38, .55); c = fios(c, uv, s + 9., .45, .56, .78); }
          else if (q < -1.5) { float yd = 1. - uv.y;                                                      // q190: olho esticado em cima, branco da metade p/ baixo
                               if (yd > .50) { c = vec3(1.); float l = step(.97, h1(vec2(floor(uv.y*res.y/3.), s))); c = mix(c, vec3(.15), l*step(.93, yd)); }
                               else { float ay = .45 + (yd - .08)*1.19; vec2 u = vec2(uv.x + fatias(uv, s, .035), 1. - ay); float sep = .006;
                                      c = vec3(A(u + vec2(sep,0.)).r, A(u).g, A(u - vec2(sep,0.)).b);
                                      c = mosh(c, uv, s + 95., .7, .18, .30); c = fios(c, uv, s + 4., .25, 0., .07); } }
          else if (q < -.5)  { float yd = 1. - uv.y; vec2 u = vec2(uv.x + fatias(uv, s, .03), 1. - fract(yd + .44)); c = A(u);   // q191: dobra +.44
                               c = mosh(c, uv, s + 97., .7, .78, .88);
                               if ((yd > .04 && yd < .20) || (yd > .41 && yd < .52)) c = vec3(1.); }
          else if (q < .5)   { vec2 u = vec2(uv.x + fatias(uv, s, .02), fract(uv.y + .52)); c = mix(B(u), borraH(tB, u, 90.)*1.6 + .08, .6);
                               c = mosh(c, uv, s, .8, .03, .10); c = mosh(c, uv, s + 50., .66, .60, .97); c = fios(c, uv, s, .07, 0., 1.); }
          else if (q < 1.5)  { vec2 u = vec2(uv.x + fatias(uv, s, .02), fract(uv.y + .12)); c = mix(B(u), borraH(tB, u, 110.)*1.6 + .08, .6);
                               c = fios(c, uv, s + 3., .45, 0., .16);
                               c = mosh(c, uv, s + 3., .5, .18, .38); c = mosh(c, uv, s + 60., .5, .46, .78); }
          else if (q < 2.5)  { c = vec3(1.); if (uv.y > .98) c = uv.x < .045 ? vec3(1.) : vec3(0.); }
          else if (q < 3.5)  { float yd = 1. - uv.y; float ln = floor(yd*res.y/4.);
                               vec3 pg = vec3(dot(borraH(tB, uv, 80.), vec3(.33)));
                               if (yd < .40 || yd > .955) c = vec3(1.);                                    // branco em cima e tira embaixo
                               else if (yd < .55) c = h1(vec2(ln, s)) < mix(.68, .32, (yd - .40)/.15) ? vec3(.97) : pg*2.2 + .25;   // linhas brancas/cinza
                               else if (yd < .75) c = pg*1.9 + .14 + .08*h1(vec2(floor(yd*res.y/6.), s + 1.));   // página arrastada clara (~.23–.34)
                               else if (yd < .90) c = pg*.9;
                               else c = mix(pg, vec3(1.), .35); }
          else if (q < 4.5)  { vec2 u = vec2(uv.x, fract(uv.y + .02)); c = mix(B(u), borraH(tB, u, 120.)*1.8 + .10, .7*smoothstep(.12, .3, uv.y)*smoothstep(.85, .65, uv.y));
                               c = fios(c, uv, s + 6., .5, .12, .26); c = mosh(c, uv, s + 6., 1., .27, .58); c = mosh(c, uv, s + 80., .7, .27, .58); }
          else if (q < 5.5)  { float yd = 1. - uv.y; float fr = floor(yd*res.y/10.);                       // q197: logo em fatias + faixa clara arrastada
                               float dx = (yd > .22 && yd < .40 && h1(vec2(fr, s)) > .45) ? (h1(vec2(fr, s + 1.)) - .5)*.03 : 0.;
                               c = B(uv + vec2(dx, 0.));
                               float pg = dot(borraH(tB, uv, 70.), vec3(.33));
                               float fb = smoothstep(.38, .42, yd)*smoothstep(.64, .60, yd);
                               c = mix(c, vec3(pg*2.6 + .30)*(.85 + .3*h1(vec2(floor(yd*res.y/6.), s + 2.))), fb*.9);
                               float fb2 = smoothstep(.64, .66, yd)*smoothstep(.73, .71, yd);
                               c = mix(c, vec3(pg*2. + .2), fb2*.7); }
          else               { float yd = 1. - uv.y; float fr = floor(yd*res.y/8.);                          // q198: só o logo e os botões em fatias leves
                               bool zona = (yd > .22 && yd < .40) || (yd > .62 && yd < .70);
                               float dx = (zona && h1(vec2(fr, s)) > .6) ? (h1(vec2(fr, s + 1.)) - .5)*.012 : 0.;
                               c = B(uv + vec2(dx, 0.)); }
        } else if (modo == 3) {                            // ===== LENTE: redemoinho com anéis no último quadro de A; B entra com franja
          if (q < -.5) {
            vec2 d = (uv - .5)*vec2(res.x/res.y, 1.); float r = length(d);
            float ang = .55*pow(1. - smoothstep(0., .95, r), 2.); float cs = cos(ang), sn = sin(ang);
            d = mat2(cs, -sn, sn, cs)*d;
            float an = 1. + .09*sin(r*85.)*smoothstep(.0, .12, r)*(1. - .5*smoothstep(.4, .9, r));
            vec2 base = d*an/vec2(res.x/res.y, 1.) + .5;
            vec2 k2 = (base - .5)*.018;
            vec3 s3 = vec3(0.); for (int i = 0; i < 6; i++){ vec2 bb = .5 + (base - .5)*(1. - float(i)*.012); s3 += vec3(A(bb + k2).r, A(bb).g, A(bb - k2).b); }
            c = s3/6.*.72 + .03*sin(r*85.);
          } else { vec2 d = uv - .5; c = vec3(B(uv + d*.012).r, B(uv).g, B(uv - d*.012).b); }
        } else if (modo == 5) {                            // ===== FLASH BRANCO: 1 quadro branco puro no corte (catálogo: 53 no vídeo, 1 q, às vezes 2)
          // nb quadros brancos; com "halo" [h0, h1, h2]: k−1 = A clareado h0, depois do branco B clareado h1 e h2
          // (medido na ref, q863–869: 0,63 / 0,84 → 0,99 → 0,47 / 0,25; precisa de antes ≥ 0,04 e depois ≥ (nb + 2)/25)
          c = q < -1.5 ? A(uv) : q < -.5 ? mix(A(uv), vec3(1.), halo.x) : q < nb - .5 ? vec3(1.) : q < nb + .5 ? mix(B(uv), vec3(1.), halo.y) : q < nb + 1.5 ? mix(B(uv), vec3(1.), halo.z) : B(uv);
        } else if (modo == 6) {                            // ===== ESTOURO BRANCO: A superexpõe até o branco e B nasce do branco (5–8 q no total)
          if (q < -.5) { float u = clamp((q + na + 1.)/(na + 1.), 0., 1.); c = mix(min(A(uv)*(1. + 2.*u), vec3(1.)), vec3(1.), u*u); }
          // platô de nb quadros brancos (ref: 2–3) e descida que chega em B no 1º quadro depois da janela, sem degrau (crítico Embraer r2)
          else if (q < nb - .5) c = vec3(1.);
          else { float v = clamp((nd - q)/(nd - nb + 1.), 0., 1.); c = mix(min(B(uv)*(1. + 2.*v*v), vec3(1.)), vec3(1.), v*v*v); }
        } else if (modo == 7) {                            // ===== FADE A PRETO: A escurece em 'antes', B clareia em 'depois' (cartões de capítulo: 25–40 q)
          c = q < 0. ? A(uv)*clamp(-q/na, 0., 1.) : B(uv)*clamp(q/nd, 0., 1.);
        } else {
          c = q < 0. ? A(uv) : B(uv);
        }
        gl_FragColor = vec4(c, 1.);
      }` });
  const MODOS = { corte: 0, queima: 1, glitch: 2, lente: 3, flash: 5, estouro: 6, fade: 7 };
  function transicao(tr, t, texA, texB, alvo, fps) {
    trans.uniforms.modo.value = MODOS[tr.tipo] ?? 0;
    if (tr.luz) {                                       // { m: [Texture…], l: [Texture…], k0 } carregados pelo main.js
      const k = Math.round(t * fps) - Math.round(tr.t * fps), i = k - tr.luz.k0;
      if (i >= 0 && i < tr.luz.m.length) { trans.uniforms.modo.value = 4; trans.uniforms.tM.value = tr.luz.m[i]; trans.uniforms.tL.value = tr.luz.l[i]; trans.uniforms.lado.value = k < 0 ? 0 : 1; }
    }
    trans.uniforms.na.value = Math.max(1, Math.round((tr.antes ?? 0) * fps)); trans.uniforms.nd.value = Math.max(1, Math.round((tr.depois ?? 0) * fps));
    trans.uniforms.nb.value = tr.branco ?? (tr.tipo === 'estouro' ? 2 : trans.uniforms.nd.value);   // quadros brancos (flash: padrão = depois)
    trans.uniforms.halo.value.set(...(tr.halo || [0, 0, 0]));
    trans.uniforms.f.value = Math.round(t * fps);
    trans.uniforms.k.value = Math.round(t * fps) - Math.round(tr.t * fps);
    trans.uniforms.tA.value = texA; trans.uniforms.tB.value = texB;
    passar(trans, alvo);
  }

  return { desenharCena, transicao, finalizar, copiar, novoRT, rtTmp, RUIDO, VERT };
}
