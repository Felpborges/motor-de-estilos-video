// Planos "de tela": página inicial do buscador, close da digitação e página de resultados inclinada.
// As páginas são desenhadas em canvas 2D (tema escuro) e filmadas por uma câmera 3D com profundidade de campo.
// As linhas de monitor são desenhadas NA página (crescem com o zoom, como medido na referência).
import * as THREE from 'three';
import { canvas, textura, imagem, retRed, linhasMonitor, mao } from '../lib/texto.js';
import { clamp, inv, entraSai, saiCubica, acumulado, suave } from '../lib/util.js';

const FUNDO = '#151617', CINZA = '#9aa0a6', CLARO = '#e8eaed', AZUL = '#8ab4f8';

async function logoClaro(url) {
  // logo do buscador em versão "tema escuro": branco-acinzentado (como na referência)
  try {
    if (!url) throw new Error('sem logo');   // sem arquivo de logo: desenha a palavra no lugar (o roteiro pode omitir "logo")
    const im = await imagem(url); const [c, g] = canvas(im.width, im.height);
    g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#d4d6da'; g.fillRect(0, 0, im.width, im.height);
    return c;
  } catch { const [c, g] = canvas(1200, 400); g.fillStyle = '#d4d6da'; g.font = '600 330px Montserrat'; g.textBaseline = 'alphabetic'; g.fillText('Google', 10, 330); return c; }
}

function camPersp(W, H, fov = 30) {
  const c = new THREE.PerspectiveCamera(fov, W / H, 10, 20000);
  const d = (H / 2) / Math.tan(THREE.MathUtils.degToRad(fov / 2));
  c.position.set(0, 0, d); return [c, d];
}

function lupa(g, x, y, r, cor) { g.strokeStyle = cor; g.lineWidth = r * .28; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.stroke(); g.beginPath(); g.moveTo(x + r * .7, y + r * .7); g.lineTo(x + r * 1.6, y + r * 1.6); g.stroke(); }
function microfone(g, x, y, s) {
  g.fillStyle = '#4285f4'; retRed(g, x - s * .22, y - s * .55, s * .44, s * .75, s * .22); g.fill();
  g.strokeStyle = '#ea4335'; g.lineWidth = s * .09; g.beginPath(); g.arc(x, y - s * .05, s * .36, 0.15, Math.PI - 0.15); g.stroke();
  g.fillStyle = '#34a853'; g.fillRect(x - s * .05, y + s * .3, s * .1, s * .25);
}
function lente(g, x, y, s) {
  const cs = ['#4285f4', '#34a853', '#fbbc04', '#ea4335']; g.lineWidth = s * .1;
  g.strokeStyle = cs[0]; retRed(g, x - s * .45, y - s * .45, s * .9, s * .9, s * .25); g.stroke();
  g.fillStyle = cs[3]; g.beginPath(); g.arc(x, y, s * .18, 0, 6.3); g.fill();
}

// ---------------------------------------------------------------- página inicial do buscador
// Medido (7,92 → 9,96 s): entra DESFOCADA e foca em ~17 quadros; aproximação com aceleração e freio (zoom/quadro
// 1,0086 → 1,0105 → 1,0000, liso) puxando para o alto-esquerda (âncora ≈ x 0,45 · y 0,27); fundo #0b0b0c,
// vinheta pesada; a MÃOZINHA entra só ~0,9 s depois e vai até a caixa.
export async function google_home(ctx, p) {
  const { W, H, FPS } = ctx;
  const logo = await logoClaro(p.logo);
  const [c, g] = canvas(W, H); const FD = p.fundo ?? '#1d1e20';
  g.fillStyle = FD; g.fillRect(0, 0, W, H);
  g.fillStyle = '#bdc1c6'; g.font = '400 26px Roboto'; g.textAlign = 'right'; g.fillText(p.topoDireita ?? 'Gmail     Imagens', W - 60, 64);
  // layout padrão = medido na calibração 1:1 (ECC q199–q244, cal/gerar_roteiro.py)
  const L = p.layout || {}; const [lcx, lcy, lwf] = L.logo || [.5348, .333, .322], [b0, b1, bcy, bhf] = L.barra || [.1878, .9178, .535, .088];
  g.filter = `brightness(${L.logoBrilho ?? 1.16})`;
  const lw = W * lwf, lh = lw * logo.height / logo.width; g.drawImage(logo, W * lcx - lw / 2, H * lcy - lh / 2, lw, lh); g.filter = 'none';
  const bx = W * b0, bw = W * (b1 - b0), bh = H * bhf, by = H * bcy - bh / 2;
  g.strokeStyle = '#4a4d51'; g.lineWidth = 2.5; retRed(g, bx, by, bw, bh, bh / 2); g.stroke();
  lupa(g, bx + bh * .55, by + bh * .47, bh * .14, CINZA); microfone(g, bx + bw - bh * 1.45, by + bh / 2, bh * .5); lente(g, bx + bw - bh * .6, by + bh / 2, bh * .4);
  const [xA, xB, bty, btw, bth, btf] = L.botoes || [.4498, .6278, .692, .155, .066, 31];
  g.font = `400 ${btf}px Roboto`; g.textAlign = 'center';
  for (const [tx, x] of [[(p.botoes ?? [])[0] ?? 'Pesquisa Google', W * xA], [(p.botoes ?? [])[1] ?? 'Estou com sorte', W * xB]]) {
    g.fillStyle = '#26282b'; retRed(g, x - W * btw / 2, H * bty - H * bth / 2, W * btw, H * bth, 8); g.fill(); g.fillStyle = '#d6d8dc'; g.fillText(tx, x, H * bty + btf * .36);
  }
  linhasMonitor(g, W, H, p.periodoLinhas ?? 5.6, .34);
  const pagina = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: textura(c) }));
  const [cs, gs] = canvas(64, 64); mao(gs, 6, 4, 1.7);
  const cursor = new THREE.Mesh(new THREE.PlaneGeometry(56, 56), new THREE.MeshBasicMaterial({ map: textura(cs), transparent: true, depthTest: false }));
  cursor.renderOrder = 3;
  const cena = new THREE.Scene(); cena.background = new THREE.Color(FD); cena.add(pagina, cursor);
  const [cam, d0] = camPersp(W, H);
  const anc = p.ancora || [.498, .437];
  const alvoZoom = new THREE.Vector2((anc[0] - .5) * W, (.5 - anc[1]) * H);
  const n = Math.round((p.dur ?? 2.04) * FPS);
  const zTotal = p.zoomTotal ?? 1.375;
  const mEntra = p.maoEntra ?? .70, mChega = p.maoChega ?? 1.0;
  const acabamento = { vinheta: 1.0, vinhetaRaio: .50, grao: .006, borda: 3, linhas: 0, desfoque: 0, contraste: 1.0, ca: .001 };
  return {
    acabamento,
    desenhar(tl, alvo) {
      const q = clamp(tl * FPS, 0, n);
      // perfil medido da velocidade do zoom: sobe de 0,82 a 1 até 1/3 do plano e cai em linha reta até 0 no fim
      const perfil = u => (u < .33 ? .82 + .18 * u / .33 : 1 - (u - .33) / .67);
      const z = Math.exp(acumulado(Math.log(zTotal), q, n, perfil));
      cam.position.set(alvoZoom.x * (1 - 1 / z), alvoZoom.y * (1 - 1 / z), d0 / z);
      // foco procurando: desfoque de ~5 px que some em 17 quadros (medido: nitidez 248 → 480 no q8 → ~1000 no q18)
      acabamento.desfoque = (p.desfoqueBase ?? 1.8) + 5.2 * Math.pow(1 - clamp(tl * FPS / 17), 1.6);   // piso medido (1,8 px): a gravação de tela ampliada é macia
      // mãozinha: entra por baixo e vai até o começo da caixa de busca
      const k = entraSai(inv(mEntra * FPS, mChega * FPS, tl * FPS));
      const [mx0, my0, mx1, my1] = p.mao || [.3378, .84, .2478, .555];
      const px = (mx0 + (mx1 - mx0) * k) * W, py = (my0 + (my1 - my0) * k) * H;   // em pixels da página (origem no topo)
      cursor.position.set(px - W / 2 + 20, H / 2 - py - 20, 5); cursor.visible = tl >= mEntra;
      ctx.pos.desenharCena(cena, cam, alvo);
    },
  };
}

// ---------------------------------------------------------------- close da busca sendo digitada
// Medido (9,96 → 11,64 s): letras em caixa-alta grossas, 1,9 caractere por quadro; cursor só depois de digitar, piscando: as 1–2 letras
// novas entram com 35–60 % de opacidade e leve arrasto horizontal e ficam inteiras no quadro seguinte. A câmera corre
// para a direita a 2,17 % da largura por quadro enquanto digita e quase para depois (0,17 %/quadro); logo enorme
// cortado no alto; o desfoque fora da linha do texto é leve (botões legíveis); linhas de monitor a ~9 px.
// layout padrão = medido na calibração 1:1 (logo por ECC em cal/ajustar_busca.py; caixa, lupa, texto e botões medidos no q280)
const LAYOUT_BUSCA = { logoX: .5374, logoL: .9271, logoBase: .2719, logoBrilho: 1.75, caixaX: .10, lupaX: .17, lupaR: .026, corBotao: '#303236',
  textoX: .232, corTexto: '#ffffff', cursor: true, cursorVao: .034, botoes: [.592, 1.005, .8305, .183, 80, .372, .41] };
export async function busca_digitando(ctx, p) {
  const { W, H, FPS } = ctx;
  const logo = await logoClaro(p.logo);
  const CW = Math.round(W * 2.6), CH = H;
  const [c, g] = canvas(CW, CH); const tex = textura(c);
  const texto = p.texto.toUpperCase();
  const fonte = `${p.pesoTexto ?? 600} ${Math.round(H * .089)}px Montserrat`;   // peso medido: traço/altura 0,171
  let ultimo = ''; const FD = p.fundo ?? '#26282b';
  function desenhar(nCheio, nAgora, cursorAceso = true) {
    const chave = nCheio + '|' + nAgora + '|' + cursorAceso; if (chave === ultimo) return; ultimo = chave;
    g.fillStyle = FD; g.fillRect(0, 0, CW, CH);
    const B = { ...LAYOUT_BUSCA, ...(p.layout || {}) }, lw = W * (B.logoL ?? 1.15), lh = lw * logo.height / logo.width; g.globalAlpha = 1; g.filter = `brightness(${B.logoBrilho ?? 1.12})`; g.drawImage(logo, W * (B.logoX ?? .30), H * (B.logoBase ?? .28) - lh, lw, lh); g.globalAlpha = 1; g.filter = 'none';
    g.strokeStyle = 'rgba(154,160,166,.5)'; g.lineWidth = 3;
    if (B.caixaX != null) { retRed(g, W * B.caixaX, H * .43, CW, H * .25, H * .125); g.stroke(); }
    else { g.beginPath(); g.moveTo(-10, H * .43); g.lineTo(CW, H * .43); g.moveTo(-10, H * .68); g.lineTo(CW, H * .68); g.stroke(); }
    lupa(g, W * (B.lupaX ?? .035), H * .555, H * (B.lupaR ?? .022), '#bdc1c6');
    g.font = fonte; g.fillStyle = B.corTexto ?? '#eeeeee'; g.textBaseline = 'alphabetic'; g.letterSpacing = `${p.espacoLetras ?? 0}px`; g.textAlign = 'left';
    const x0 = W * (B.textoX ?? .07), y0 = H * .583;
    const cheio = texto.slice(0, nCheio); g.fillText(cheio, x0, y0);
    // letras que entraram neste quadro: meio transparentes e arrastadas na horizontal
    let xx = x0 + g.measureText(cheio).width;
    for (let i = nCheio; i < nAgora; i++) {
      const ch = texto[i]; const a = i === nAgora - 1 ? .38 : .58;
      for (const [dx, k] of [[-7, .30], [0, 1], [7, .30]]) { g.globalAlpha = a * k; g.fillText(ch, xx + dx, y0); }
      g.globalAlpha = 1; xx += g.measureText(ch).width;
    }
    if (B.cursor && cursorAceso && nAgora >= texto.length) { g.fillStyle = B.corTexto ?? '#eeeeee'; g.fillRect(xx + H * (B.cursorVao ?? .02), y0 - H * .066, H * .0065, H * .08); }   // cursor de texto depois de digitar (pisca)
    const [bA, bB, bY, bH, bF, bwA, bwB] = B.botoes || [.30, .58, .90, .12, 46, .2, .2];
    g.letterSpacing = '0px'; g.font = `400 ${bF}px Roboto`; g.fillStyle = '#26282b';
    g.fillStyle = B.corBotao ?? '#26282b'; for (const [x, w] of [[bA, bwA], [bB, bwB]]) { retRed(g, W * x, H * bY, W * w, H * bH, 10); g.fill(); }
    g.fillStyle = '#c4c7c5'; g.textAlign = 'center'; g.fillText((p.botoes ?? [])[0] ?? 'Pesquisa Google', W * (bA + bwA / 2), H * bY + H * bH * .5 + bF * .36); g.fillText((p.botoes ?? [])[1] ?? 'Estou com sorte', W * (bB + bwB / 2), H * bY + H * bH * .5 + bF * .36); g.textAlign = 'left';
    linhasMonitor(g, CW, CH, p.periodoLinhas ?? 9.3, p.linhasAlfa ?? .2);
    tex.needsUpdate = true;
  }
  const pagina = new THREE.Mesh(new THREE.PlaneGeometry(CW, CH), new THREE.MeshBasicMaterial({ map: tex }));
  pagina.position.x = CW / 2 - W / 2;
  const plano = new THREE.Group(); plano.add(pagina); plano.rotation.x = THREE.MathUtils.degToRad(p.inclina ?? -14);
  const cena = new THREE.Scene(); cena.background = new THREE.Color(FD); cena.add(plano);
  const [cam, d0] = camPersp(W, H, 28);
  const iniDig = p.digitaDe ?? 0, cps = p.caracteresPorQuadro ?? 1.9;   // medido: 1,9 caractere por quadro, desde o 1º quadro
  const fimDig = iniDig + texto.length / cps / FPS;
  const acabamento = { vinheta: .35, vinhetaRaio: .6, vinhetaCentro: [0, .25], grao: .006, linhas: 0, ca: .001, desfoque: .2, preto: -.025, gama: 1 };   // grade medida por faixa (mediana .107, p99 .95)
  return {
    acabamento,
    desenhar(tl, alvo) {
      const q = tl * FPS;
      // foco procurando no começo do plano (medido na referência: o close entra macio e fica nítido em poucos quadros)
      acabamento.desfoque = (p.desfoqueBase ?? .2) + (p.focoInicio ?? 0) * Math.pow(1 - clamp(q / (p.focoQuadros ?? 8)), 1.6);
      const nAt = qq => Math.max(0, Math.min(texto.length, Math.floor((qq - iniDig * FPS) * cps + 1)));
      // cursor: acende quando a digitação termina e pisca com meio-período de ~8 quadros (medido: aceso q269–276, apagado q277–284)
      const qFim = iniDig * FPS + texto.length / cps, meio = p.cursorPisca ?? 8;
      desenhar(nAt(Math.round(q) - 1), nAt(Math.round(q)), Math.floor(Math.max(0, Math.round(q) - qFim) / meio) % 2 === 0);
      // câmera: 2,17 % da largura por quadro enquanto digita; 0,17 % depois
      const qPan = p.panAte ?? (fimDig - iniDig) * FPS + (p.panDepois ?? 6.6);   // quadros de corrida rápida (medido: segue 6,6 q depois de digitar)
      const qd = clamp((tl - iniDig) * FPS, 0, qPan);
      // depois da corrida, a câmera freia em exponencial (constante panFreio, em quadros) até o passo lento de 0,17 %/quadro
      const qa = Math.max(0, (tl - iniDig) * FPS - qPan), v1 = p.panDigitando ?? .0217, tau = p.panFreio ?? 0;
      const x = (qd * v1 + (tau > 0 ? (v1 - .0017) * tau * (1 - Math.exp(-qa / tau)) : 0) + qa * .0017) * W;
      cam.position.set(x, 0, d0);
      const yTexto = (0.5 - .583) * H; const zTexto = -yTexto * Math.sin(-plano.rotation.x);
      ctx.pos.desenharCena(cena, cam, alvo, { dof: { foco: d0 - zTexto, faixa: 40, maximo: p.desfoqueMax ?? 3.5, pertoMais: p.desfoquePerto ?? 1.3 } });
    },
  };
}

// ---------------------------------------------------------------- página de resultados (homografia medida)
// Medido na referência (q291 → q325, cal/rastrear_resultados.py): a página é um print do Google em tema escuro
// numa camada plana em perspectiva. Pose fixa (homografia página→tela) + trilha por quadro [rolagem, zoom, giro,
// tx, ty]: entra ainda rolando (~100 px/quadro) e para; rajada 1 (q300–q305, 576 px); rajada 2 (q312–q319, 830 px,
// freando); giro de saída acelerando (−0,3 / −1,6 / −4,7 / −12,6°) com recuo (0,97 / 0,95 / 0,92 / 0,85).
// Layout = CSS real do Google ×3,125 (perguntas 16 px → 50): linhas das perguntas a cada 150; URL 14 px, título 20 px,
// trecho 14 px; URL→título 99, título→trecho 85, entre linhas 73, bloco→bloco 169.
// Desfoque de profundidade pela distância real de cada ponto do plano (lente fina) e borrão de movimento
// amostrando a câmera ao longo do obturador (180°), tudo no mesmo shader.
const PRESET_RESULTADOS = '/src/planos/presets/resultados.json';
export async function resultados(ctx, p) {
  const { W, H, FPS } = ctx;
  const PRE = p.trilha || await (await fetch(PRESET_RESULTADOS, { cache: 'no-store' })).json();
  const PW = 2300, PH = 3400, OY = 420;                     // página em px (perguntas em 50 px); y da página = y do canvas − OY
  const [c, g] = canvas(PW, PH); const FD = p.fundo ?? '#202124';
  g.fillStyle = FD; g.fillRect(0, 0, PW, PH); g.textBaseline = 'alphabetic';
  // azul dos títulos: o #8ab4f8 do Google sai escuro demais pela gradação do plano; medido na referência (q310) → #b8ceff
  const AZUL_RES = p.corTitulo ?? '#b8ceff';
  const X = 122, T = (txt, x, y, px, cor, peso = 400) => { g.font = `${peso} ${px}px Arial`; g.fillStyle = cor; g.fillText(txt, x, y + OY); return g.measureText(txt).width; };
  const pontos = (x, y, cor) => { g.fillStyle = cor; for (const d of [-13, 0, 13]) { g.beginPath(); g.arc(x, y + OY + d - 16, 3.6, 0, 6.3); g.fill(); } };
  // acima das perguntas: rodapé do trecho em destaque (tabela) — aparece no alto dos primeiros quadros
  if (p.acima) T(p.acima, X, -195, 46, '#9aa0a6');
  for (const [linha, celulas] of (p.tabelaAcima || []).entries())                 // últimas linhas da tabela do destaque (desfocadas no alto)
    for (const [u, txt] of celulas) T(txt, u, -262 + linha * 62, 43.75, '#bdc1c6');
  T(p.perguntasTitulo || 'Pessoas também perguntam', X, 32, 66, CLARO); pontos(X + g.measureText(p.perguntasTitulo || 'Pessoas também perguntam').width + 40, 32, CINZA);
  g.strokeStyle = '#3c4043'; g.lineWidth = 3;
  let y = 60;
  for (const q of p.perguntas || []) {
    g.beginPath(); g.moveTo(X, y + OY); g.lineTo(PW - 230, y + OY); g.stroke();
    T(q, X, y + 95, 50, CLARO); T('⌄', PW - 290, y + 95, 50, CINZA); y += 150;
  }
  g.beginPath(); g.moveTo(X, y + OY); g.lineTo(PW - 230, y + OY); g.stroke();
  let u = 914;                                              // linha de base da 1ª URL
  for (const r of p.resultados || []) {
    const [dom, ...resto] = r.url.split(' › '); let x = X + T(dom, X, u, 43.75, '#dadce0');
    if (resto.length) x += T(' › ' + resto.join(' › '), x, u, 43.75, '#bdc1c6');
    pontos(x + 52, u, '#9aa0a6');
    T(r.titulo, X, u + 99, 62.5, AZUL_RES);
    let yy = u + 99 + 85;
    for (const l of r.resumo || []) {
      const link = l.startsWith('@'); let xx = X; let resto2 = link ? l.slice(1) : l;
      const dm = !link && resto2.match(/^([A-Z][a-z]{2} \d{1,2}, \d{4}) — /);   // data no começo do trecho (cinza)
      if (dm) { xx += T(dm[0], xx, yy, 43.75, '#9aa0a6'); resto2 = resto2.slice(dm[0].length); }
      else if (!link && /^[A-Z][a-z]{2} \d{1,2}, \d{4}$/.test(resto2)) { T(resto2, xx, yy, 43.75, '#9aa0a6'); yy += 73; continue; }
      for (const pt of resto2.split(/(\*\*[^*]+\*\*)/)) { if (!pt) continue; const b = pt.startsWith('**'); const s2 = b ? pt.slice(2, -2) : pt;
        xx += T(s2, xx, yy, 43.75, link ? AZUL_RES : b ? '#e8eaed' : '#bdc1c6', b ? 700 : 400); }
      yy += 73;
    }
    u = yy - 73 + 169;
  }
  const tex = textura(c); tex.anisotropy = 8;
  // homografia por quadro (interpolando os parâmetros da trilha)
  const Q = PRE.quadros, B = new THREE.Matrix3().set(...PRE.base.flat());
  const par = qf => { const i = Math.max(0, Math.min(Q.length - 1, Math.floor(qf))), j = Math.min(Q.length - 1, i + 1), f = clamp(qf - i);
    return Q[i].map((v, k) => v + (Q[j][k] - v) * f); };
  const Hinv_ = qf => {
    const [rol, z, th, tx, ty] = par(qf), co = Math.cos(th * Math.PI / 180) * z, si = Math.sin(th * Math.PI / 180) * z;
    const G = new THREE.Matrix3().set(co, -si, 960 + tx - (co * 960 - si * 540), si, co, 540 + ty - (si * 960 + co * 540), 0, 0, 1);
    const Hk = G.multiply(B.clone()).multiply(new THREE.Matrix3().set(1, 0, 0, 0, 1, rol - OY, 0, 0, 1));   // canvas → tela
    return Hk.invert();
  };
  const Bi = B.clone().invert();
  const mat = new THREE.ShaderMaterial({
    uniforms: { tPag: { value: tex }, Bi: { value: Bi }, P0: { value: new THREE.Vector4() }, P1: { value: new THREE.Vector4() }, rol: { value: 0 }, arrasto: { value: 0 },
      OY: { value: OY }, tam: { value: new THREE.Vector2(PW, PH) }, fundo: { value: new THREE.Color(FD) }, zf: { value: 1 },
      kLonge: { value: p.desfoqueLonge ?? 50 }, kPerto: { value: p.desfoquePerto ?? 90 }, nitido: { value: p.faixaNitida ?? .03 }, maxR: { value: p.desfoqueMax ?? 24 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `
      varying vec2 vUv; uniform sampler2D tPag; uniform mat3 Bi; uniform vec4 P0, P1; uniform float rol, arrasto, OY, zf, kLonge, kPerto, nitido, maxR;
      uniform vec2 tam; uniform vec3 fundo;
      vec2 desfazG(vec2 s, vec4 P){ vec2 a = (s - vec2(960. + P.z, 540. + P.w)) / P.x; float c = cos(P.y), n = sin(P.y);
        vec2 r = vec2(c*a.x + n*a.y, -n*a.x + c*a.y) + vec2(960., 540.);
        // o zoom/giro foi aplicado sobre um quadro do tamanho da tela com BORDAS ESPELHADAS (aparecem nos cantos do giro de saída)
        r = abs(r); r = vec2(1920., 1080.) - abs(vec2(1920., 1080.) - r); return r; }
      vec3 pag(vec2 s, vec4 P, float r){ vec3 h = Bi * vec3(desfazG(s, P), 1.); vec2 q = h.xy / h.z; q.y += OY - r;
        if (q.x < 0. || q.y < 0. || q.x > tam.x || q.y > tam.y) return fundo; return texture2D(tPag, vec2(q.x / tam.x, 1. - q.y / tam.y)).rgb; }
      void main(){
        vec2 s = vec2(vUv.x * 1920., (1. - vUv.y) * 1080.);
        vec4 Pm = mix(P0, P1, .5);
        float z = 1. / (Bi * vec3(desfazG(s, Pm), 1.)).z;           // profundidade relativa do ponto do plano
        float d = 1. - zf / z; float coc = min(d > 0. ? kLonge * max(d - nitido, 0.) : kPerto * max(-d - nitido, 0.), maxR);
        vec3 soma = vec3(0.); const int N = 64;
        for (int i = 0; i < N; i++) {
          float r = sqrt((float(i) + .5) / float(N)) * coc, a = float(i) * 2.39996323, tau = fract(float(i) * .7548776662 + .5 + .13 * fract(sin(dot(s, vec2(12.9898, 78.233))) * 43758.5453));   // sequência R2 + jitter: sem correlação com o ângulo do disco
          soma += pag(s + vec2(cos(a), sin(a)) * r, mix(P0, P1, tau), rol + (tau - .5) * arrasto);
        }
        gl_FragColor = vec4(soma / float(N), 1.);
      }`,
    depthTest: false, depthWrite: false });
  const cena = new THREE.Scene(); cena.background = new THREE.Color(FD);
  cena.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat)); const camQ = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  // foco: profundidade do ponto de tela (pose base) que a referência mostra nítido
  const [fx, fy] = p.pontoFoco || [620, 500];
  const e = Bi.elements; mat.uniforms.zf.value = 1 / (e[2] * fx + e[5] * fy + e[8]);
  const BO = PRE.borrao || [];
  const vec = qf => { const [, z, th, tx, ty] = par(qf); return new THREE.Vector4(z, th * Math.PI / 180, tx, ty); };
  const acabamento = { vinheta: .5, vinhetaRaio: .7, grao: .006, linhas: .055, periodo: 18.7, ca: .0015, desfoque: 0, teto: .7, pretoCor: [.0105, .039, .026] };
  return {
    acabamento,
    desenhar(tl, alvo) {
      // plano mais curto que a trilha (35 q): os últimos 7 quadros são sempre os 7 últimos da trilha (giro e borrão de saída
      // para a lente); o que se perde é a pausa entre degraus, nunca a saída (crítico Embraer r2, defeito 4)
      const nPl = Math.round((p.ate - p.de) * FPS), qf0 = tl * FPS;
      const qf = nPl < Q.length && qf0 >= nPl - 7 ? qf0 + (Q.length - nPl) : qf0, [arr, obt] = BO[Math.max(0, Math.min(BO.length - 1, Math.round(qf)))] || [0, 0];
      mat.uniforms.P0.value.copy(vec(qf - obt / 2)); mat.uniforms.P1.value.copy(vec(qf + obt / 2));
      mat.uniforms.rol.value = par(qf)[0]; mat.uniforms.arrasto.value = arr;
      const [dsf, ca] = (PRE.saida || {})[Math.round(qf)] || [0, .0015];   // saída para a lente: desfoque geral e aberração crescentes
      acabamento.desfoque = dsf; acabamento.ca = ca;
      ctx.pos.desenharCena(cena, camQ, alvo);
    },
  };
}
