// Uso: node render.mjs <nombre> <video.mp4>           -> render/<nombre>_textos.mp4 (video + textos, audio original)
//                                                       render/<nombre>_textos_alfa.mov (solo textos, ProRes 4444 con alfa)
//      node render.mjs <nombre> <video.mp4> stills t1 t2 ... -> render/stills/*.png (textos sobre el video en esos segundos)
//      <nombre> = archivo de videos/ con los textos y tiempos, ej. secuencia-03
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const [name, video, mode = 'video', ...times] = process.argv.slice(2);
const out = path.join(here, 'render');
mkdirSync(path.join(out, 'stills'), { recursive: true });

const browser = await chromium.launch({ args: ['--force-color-profile=srgb'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('pageerror', e => { console.error('PAGE ERROR', e); process.exit(1); });
await page.addInitScript(svg => { window.LOGO_SVG = svg; }, readFileSync(path.join(here, 'logo.svg'), 'utf8'));
await page.goto('file://' + path.join(here, 'index.html') + '?v=' + name);
await page.evaluate(() => window.setup());
const { FRAMES, FPS } = await page.evaluate(() => ({ FRAMES: window.FRAMES, FPS: window.FPS }));
const grab = async i => { await page.evaluate(i => window.drawFrame(i), i); return page.screenshot({ omitBackground: true }); };

const ffmpeg = args => {
  const p = spawn('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: ['pipe', 'inherit', 'inherit'] });
  return { p, done: new Promise(r => p.on('close', r)) };
};

if (mode === 'stills') {
  for (const s of times) {
    const i = Math.round(parseFloat(s) * FPS);
    const f = ffmpeg(['-ss', String(i / FPS), '-i', video, '-f', 'image2pipe', '-c:v', 'png', '-i', '-',
      '-filter_complex', '[0:v][1:v]overlay', '-frames:v', '1', path.join(out, 'stills', `${name}_t${s}.png`)]);
    f.p.stdin.end(await grab(i)); await f.done;
  }
} else {
  const pipeIn = ['-f', 'image2pipe', '-framerate', '24000/1001', '-c:v', 'png', '-i', '-'];
  const final = ffmpeg(['-i', video, ...pipeIn, '-filter_complex', '[0:v][1:v]overlay=eof_action=pass,format=yuv420p[v]',
    '-map', '[v]', '-map', '0:a?', '-c:v', 'libx264', '-preset', 'slow', '-crf', '15', '-c:a', 'copy',
    '-movflags', '+faststart', path.join(out, `${name}_textos.mp4`)]);
  const alpha = ffmpeg([...pipeIn, '-c:v', 'prores_ks', '-profile:v', '4444', '-pix_fmt', 'yuva444p10le',
    '-vendor', 'apl0', path.join(out, `${name}_textos_alfa.mov`)]);
  const t0 = Date.now();
  for (let i = 0; i < FRAMES; i++) {
    const buf = await grab(i);
    for (const { p } of [final, alpha]) if (!p.stdin.write(buf)) await new Promise(r => p.stdin.once('drain', r));
    if (i % 100 === 0) console.log(`cuadro ${i}/${FRAMES}  ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  }
  final.p.stdin.end(); alpha.p.stdin.end();
  await Promise.all([final.done, alpha.done]);
}
await browser.close();
