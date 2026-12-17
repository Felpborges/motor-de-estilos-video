// Fontes e "telas" desenhadas em canvas 2D (páginas, legendas, tarjas). Viram textura do three.
import * as THREE from 'three';
import { rng } from './util.js';

const FS = '/node_modules/@fontsource';
export const FONTES = [
  ['Montserrat', 500, `${FS}/montserrat/files/montserrat-latin-500-normal.woff2`],
  ['Montserrat', 600, `${FS}/montserrat/files/montserrat-latin-600-normal.woff2`],
  ['Montserrat', 700, `${FS}/montserrat/files/montserrat-latin-700-normal.woff2`],
  ['Montserrat', 800, `${FS}/montserrat/files/montserrat-latin-800-normal.woff2`],
  ['Roboto', 400, `${FS}/roboto/files/roboto-latin-400-normal.woff2`],
  ['Roboto', 500, `${FS}/roboto/files/roboto-latin-500-normal.woff2`],
  ['Roboto', 700, `${FS}/roboto/files/roboto-latin-700-normal.woff2`],
  ['Inter', 400, `${FS}/inter/files/inter-latin-400-normal.woff2`],
  ['Inter', 500, `${FS}/inter/files/inter-latin-500-normal.woff2`],
  ['Inter', 600, `${FS}/inter/files/inter-latin-600-normal.woff2`],
];
export async function carregarFontes() {
  await Promise.all(FONTES.map(async ([fam, peso, url]) => { const f = new FontFace(fam, `url(${url})`, { weight: String(peso) }); await f.load(); document.fonts.add(f); }));
  await document.fonts.ready;
}

export function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
export function textura(c) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; return t;
}

// Imagem que falta não derruba o render: vira um substituto cinza com o nome, e entra na lista window.FALTAM
// (o render final é recusado enquanto houver substituto).
function substituto(url) {
  console.error('[cena] imagem não encontrada: ' + url); (window.FALTAM ||= []).push(url);
  const [c, g] = canvas(1600, 1000); g.fillStyle = '#555'; g.fillRect(0, 0, 1600, 1000); g.fillStyle = '#ddd'; g.font = '600 60px Inter'; g.fillText('FALTA: ' + url.split('/').pop(), 60, 520); return c;
}
export async function imagem(url) {
  const im = new Image(); im.crossOrigin = 'anonymous'; im.src = url;
  try { await im.decode(); return im; } catch { return substituto(url); }
}
export async function texturaImagem(url) {
  try { const t = await new THREE.TextureLoader().loadAsync(url); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; return t; }
  catch { const t = new THREE.CanvasTexture(substituto(url)); t.colorSpace = THREE.NoColorSpace; return t; }
}

// Arredonda um retângulo no canvas
export function retRed(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

// Tarja de pincel vermelha (o rótulo dos logos): bordas irregulares, estrias, pingos na ponta direita. Semente fixa.
export function tarjaPincel(w, h, semente = 3, cor = [205, 28, 40]) {
  const [c, g] = canvas(w, h); const R = rng(semente);
  const cy = h / 2, alt = h * 0.62;
  g.fillStyle = `rgba(${cor[0]},${cor[1]},${cor[2]},0.92)`;
  g.beginPath();
  const N = 60;
  for (let i = 0; i <= N; i++) { const x = w * 0.04 + (w * 0.86) * i / N; const y = cy - alt / 2 + (R() - .5) * h * .07 + Math.sin(i * .7) * h * .02; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  // ponta direita esfarrapada
  for (let i = 0; i <= 14; i++) { const y = cy - alt / 2 + alt * i / 14; const x = w * 0.90 + R() * w * 0.07 * (i % 2 ? 1 : .4); g.lineTo(x, y); }
  for (let i = N; i >= 0; i--) { const x = w * 0.04 + (w * 0.86) * i / N; const y = cy + alt / 2 + (R() - .5) * h * .07 - Math.sin(i * .9) * h * .02; g.lineTo(x, y); }
  // ponta esquerda arredondada
  g.quadraticCurveTo(-w * 0.01, cy, w * 0.04, cy - alt / 2); g.closePath(); g.fill();
  // estrias do pincel (mais claras e mais escuras)
  for (let i = 0; i < 26; i++) {
    const y = cy - alt / 2 + R() * alt; g.strokeStyle = R() < .5 ? 'rgba(255,90,90,0.18)' : 'rgba(90,0,0,0.25)';
    g.lineWidth = 1 + R() * 3; g.beginPath(); g.moveTo(w * (0.05 + R() * .2), y); g.lineTo(w * (0.5 + R() * .45), y + (R() - .5) * 4); g.stroke();
  }
  // pingos e falhas escuras
  for (let i = 0; i < 18; i++) { g.fillStyle = R() < .6 ? 'rgba(25,0,0,0.85)' : `rgba(${cor[0]},${cor[1]},${cor[2]},0.9)`; const r = 1 + R() * 3.5; g.beginPath(); g.arc(w * (0.82 + R() * .17), cy + (R() - .5) * alt * 1.3, r, 0, 6.3); g.fill(); }
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(0,0,0,${0.2 + R() * .6})`; g.fillRect(R() * w, cy - alt / 2 + R() * alt, 1 + R() * 3, 1 + R() * 2); }
  g.globalCompositeOperation = 'source-over';
  return c;
}

// Texto branco "gasto" (riscos e falhas), como nos rótulos da referência
export function textoGasto(g, txt, x, y, semente = 5) {
  g.fillText(txt, x, y);
  const R = rng(semente); const m = g.measureText(txt); const a = m.actualBoundingBoxAscent;
  g.save(); g.globalCompositeOperation = 'destination-out';
  const x0 = g.textAlign === 'center' ? x - m.width / 2 : g.textAlign === 'right' ? x - m.width : x; const k = Math.max(1, a / 110);
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(0,0,0,${0.25 + R() * .55})`; g.fillRect(x0 + R() * m.width, y - a + R() * a * 1.1, (1 + R() * 4) * k, (1 + R() * 1.5) * k); }
  g.restore();
}

// Nota de dinheiro genérica (verde-acinzentada), só para cair desfocada no fundo
export function notaDinheiro(semente = 1) {
  // cédula gravada (C1): campo claro esverdeado, guilhoché fino em 3 rosetas, retrato oval hachurado, selo verde,
  // números pequenos nos 4 cantos; contraste baixo, como as notas fotográficas (e quase sempre fora de foco) da referência
  const [c, g] = canvas(512, 218); const R = rng(semente);
  g.fillStyle = '#d3dccb'; g.fillRect(0, 0, 512, 218);
  const ros = [[96, 109, 70], [256, 109, 92], [416, 109, 70]];
  for (const [cx, cy, rr] of ros) for (let i = 0; i < 120; i++) {
    g.strokeStyle = `rgba(70,100,72,${(.10 + R() * .15).toFixed(3)})`; g.lineWidth = 1; g.beginPath();
    const a0 = R() * 6.28, rx = rr * (.25 + .75 * i / 120), ry = rx * (.55 + .2 * Math.sin(i));
    g.ellipse(cx, cy, rx, ry, a0, 0, 6.3); g.stroke(); }
  g.strokeStyle = 'rgba(64,92,66,.55)'; g.lineWidth = 4; g.strokeRect(8, 8, 496, 202); g.lineWidth = 1.5; g.strokeRect(18, 18, 476, 182);
  g.fillStyle = '#e2e8dc'; g.beginPath(); g.ellipse(256, 109, 58, 74, 0, 0, 6.3); g.fill();
  g.save(); g.beginPath(); g.ellipse(256, 112, 40, 56, 0, 0, 6.3); g.clip();
  for (let i = 0; i < 120; i++) { g.strokeStyle = `rgba(52,78,54,${(.35 + R() * .3).toFixed(3)})`; g.lineWidth = 1; g.beginPath(); g.moveTo(200, 50 + i); g.lineTo(312, 46 + i + (R() - .5) * 3); g.stroke(); }
  g.fillStyle = 'rgba(40,64,44,.55)'; g.beginPath(); g.ellipse(256, 98, 22, 28, 0, 0, 6.3); g.fill(); g.beginPath(); g.ellipse(256, 150, 38, 24, 0, 0, 6.3); g.fill();
  g.restore();
  g.fillStyle = 'rgba(79,107,74,.75)'; g.beginPath(); g.arc(390, 120, 26, 0, 6.3); g.fill(); g.fillStyle = 'rgba(70,96,70,.5)'; g.beginPath(); g.arc(122, 120, 22, 0, 6.3); g.fill();
  g.fillStyle = 'rgba(55,82,57,.8)'; g.font = '500 34px Roboto'; g.textBaseline = 'alphabetic';
  g.fillText('100', 26, 52); g.fillText('100', 432, 52); g.fillText('100', 26, 196); g.fillText('100', 432, 196);
  g.font = '500 22px Roboto'; g.fillText('L 0' + Math.floor(R() * 9e6), 300, 72); g.fillText('L 0' + Math.floor(R() * 9e6), 120, 170);
  // realce de dobra em ~15 % da superfície
  const lg = g.createLinearGradient(150, 0, 230, 0); lg.addColorStop(0, 'rgba(232,239,228,0)'); lg.addColorStop(.5, 'rgba(232,239,228,.55)'); lg.addColorStop(1, 'rgba(232,239,228,0)');
  g.fillStyle = lg; g.fillRect(150, 0, 80, 218);
  return c;
}

// Linhas de monitor desenhadas NA PÁGINA (crescem junto com o zoom, como na referência): faixas senoidais escuras.
export function linhasMonitor(g, w, h, periodo, forca = .1) {
  for (let y = 0; y < h; y++) {
    const a = forca * (.5 + .5 * Math.cos(2 * Math.PI * y / periodo));
    if (a > .004) { g.fillStyle = `rgba(0,0,0,${a.toFixed(3)})`; g.fillRect(0, y, w, 1); }
  }
}

// Ponteiro "mãozinha" (link), branco com contorno preto, ~32 px de altura em s = 1
export function mao(g, x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const p = new Path2D('M9 1.5c1.3 0 2.3 1 2.3 2.3V12l.8-.2c1-.3 2 .1 2.4 1l.2.5.7-.2c1-.2 2 .3 2.3 1.2l.1.4.6-.1c1.1-.1 2.1.7 2.2 1.8l.1 1v6.1c0 3.6-2.9 6.5-6.5 6.5H12c-2.1 0-4-1-5.2-2.7L2.3 21c-.7-1-.5-2.3.4-3 .9-.6 2.1-.5 2.8.3l1.2 1.4V3.8C6.7 2.5 7.7 1.5 9 1.5z');
  g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.lineWidth = 1.3; g.lineJoin = 'round'; g.fill(p); g.stroke(p);
  g.lineWidth = .9; g.beginPath(); g.moveTo(11.3, 13); g.lineTo(11.3, 18); g.moveTo(14.4, 13.5); g.lineTo(14.4, 18); g.moveTo(17.4, 15); g.lineTo(17.4, 18.5); g.stroke();
  g.restore();
}

// Tarja de MARCADOR (o rótulo dos logos, medido): traço oval de marca-texto com pontas arredondadas, borda macia,
// núcleo #c6393d, estrias leves; o nome em branco ocupa ~95 % da largura da tarja e vaza 2–4 px na vertical.
// Devolve { c, w, h, mh } — mh = altura do traço em px do canvas (a régua para converter em unidades do mundo).
export function tarjaMarcador(txt, semente = 3) {
  const R = rng(semente); const MH = 200, pad = 70;
  const [cm, gm] = canvas(10, 10); gm.font = '600 200px Montserrat'; const tw = gm.measureText(txt).width;
  const MW = tw * 1.05, w = Math.ceil(MW + pad * 2), h = MH + pad * 2;
  const [c, g] = canvas(w, h); const cy = h / 2;
  // traço: PINCEL SECO (C6) — 60 fios de 2–6 px, alfa 0,45–0,9, início e fim sorteados em ±0,06·MW, pontas cortadas
  g.filter = 'blur(1.2px)'; g.lineCap = 'butt';
  const x0 = pad + MH * .42, x1 = pad + MW - MH * .40;
  for (let i = 0; i < 60; i++) {
    const yy = cy + (i / 59 - .5) * MH * .86 + (R() - .5) * 4, lw = 2 + R() * 4;
    const a0 = x0 - MH * .38 + (R() - .5) * MW * .12, a1 = x1 + MH * .36 + (R() - .5) * MW * .12;
    g.strokeStyle = `rgba(${196 + Math.floor(R() * 16)},${50 + Math.floor(R() * 16)},${56 + Math.floor(R() * 12)},${(.22 + R() * .38).toFixed(2)})`; g.lineWidth = lw * 3.2;
    g.beginPath(); g.moveTo(a0, yy); g.bezierCurveTo((a0 + a1) / 2, yy + (R() - .5) * 8, (a0 + a1) / 2, yy + (R() - .5) * 8, a1, yy + (R() - .5) * 6); g.stroke();
  }
  g.filter = 'none';
  // estrias (mais claras/escuras) ao longo do traço
  for (let i = 0; i < 30; i++) {
    const y = cy + (R() - .5) * MH * .78; g.strokeStyle = R() < .5 ? 'rgba(255,120,120,0.16)' : 'rgba(110,10,15,0.22)';
    g.lineWidth = 1 + R() * 3; g.beginPath(); const xa = x0 - MH * .2 + R() * (MW * .3); g.moveTo(xa, y); g.lineTo(xa + MW * (.3 + R() * .6), y + (R() - .5) * 5); g.stroke();
  }
  // ponta direita: fios e pingos que escapam
  for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(198,57,61,0.8)'; g.beginPath(); g.arc(x1 + MH * (.38 + R() * .25), cy + (R() - .5) * MH * .8, 1.5 + R() * 4, 0, 6.3); g.fill(); }
  // nome: branco com brilho macio
  g.font = '600 200px Montserrat'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  const m = g.measureText(txt); const base = cy + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
  g.shadowBlur = 0; g.fillStyle = '#fbfbfb';
  textoGasto(g, txt, pad + MW / 2, base, semente + 11);
  g.shadowBlur = 0;
  return { c, w, h, mh: MH, x0: (pad + MH * .42 - MH * .38) / w, x1: (pad + MW - MH * .40 + MH * .36) / w };
}
