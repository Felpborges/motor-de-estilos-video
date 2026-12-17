// Renderiza os quadros com o Chrome do sistema (headless) e monta o MP4.
// uso: node render.mjs stills 0,30,60   -> PNGs avulsos em out/stills
//      node render.mjs full [nome.mp4]  -> out/nome.mp4 (quadros direto para o ffmpeg, sem PNG no disco)
//      node render.mjs caps             -> out/cartelas.json (aceite sem narração)
//      node render.mjs info             -> quadros, cartelas, largura de "to the farm" na legenda
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import puppeteer from 'puppeteer-core';

import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.glb': 'model/gltf-binary', '.ttf': 'font/ttf', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  const f = u.startsWith('/node_modules/') ? path.join(ROOT, u) : path.join(ROOT, 'web', u === '/' ? 'index.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const [mode = 'stills', list = '0'] = process.argv.slice(2);
const browser = await puppeteer.launch({
  executablePath: process.env.HOME + '/.cache/puppeteer/chrome-headless-shell/mac_arm-151.0.7922.71/chrome-headless-shell-mac-arm64/chrome-headless-shell', timeout: 60000,
  headless: 'shell',
  args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--disable-background-timer-throttling'],
});
const page = await browser.newPage();
page.on('console', (m) => console.log('[page]', m.type(), m.text().slice(0, 300)));
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
console.log('goto'); await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'load' });
await page.waitForFunction(() => window.ready, { timeout: 60000 }); await page.evaluate(() => window.ready);
console.log('ready ok'); const clip = { x: 0, y: 0, width: 1080, height: 1920 };

if (mode === 'test') {
  const dir = path.join(ROOT, 'out', 'stills'); fs.mkdirSync(dir, { recursive: true });
  for (const k of list.split(',')) { await page.evaluate((x) => window.renderTest(x), k); await page.screenshot({ path: path.join(dir, `test_${k}.png`), clip }); console.log('test', k); }
} else if (mode === 'stills') {
  const dir = path.join(ROOT, 'out', 'stills'); fs.mkdirSync(dir, { recursive: true });
  for (const f of list.split(',').map(Number)) {
    const info = await page.evaluate((i) => window.renderFrame(i), f);
    await page.screenshot({ path: path.join(dir, `f${String(f).padStart(4, '0')}.png`), clip });
    console.log('still', f, JSON.stringify(info), Date.now() % 1000000);
  }
} else if (mode === 'caps') {
  // as cartelas do engine ([início_q, fim_q, texto, fim_de_frase]) para o aceite sem narração
  const caps = await page.evaluate(() => window.CAPS || []);
  fs.writeFileSync(path.join(ROOT, 'out', 'cartelas.json'), JSON.stringify({ fps: 24, cartelas: caps }));
  console.log('cartelas', caps.length, '-> out/cartelas.json');
} else if (mode === 'info') {
  console.log(JSON.stringify(await page.evaluate(() => ({ frames: window.FRAMES, caps: window.CAPS ? window.CAPS.length : null, larg_to_the_farm: window.capWidth ? window.capWidth('to the farm') : null }))));
} else {
  // full: os quadros vão direto para o ffmpeg (sem PNG no disco)
  const { spawn } = await import('node:child_process');
  const out = path.join(ROOT, 'out', list === '0' ? 'video-sem-som.mp4' : list);
  const N = await page.evaluate(() => window.FRAMES);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '24', '-c:v', 'png', '-i', '-', '-c:v', 'libx264', '-crf', '14', '-preset', 'slow', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < N; f++) {
    await page.evaluate((i) => window.renderFrame(i), f);
    const buf = await page.screenshot({ clip, type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (f % 48 === 0) console.log(`quadro ${f}/${N}  ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  console.log('pronto', out, ((Date.now() - t0) / 1000).toFixed(1), 's');
}
await browser.close();
server.close();
