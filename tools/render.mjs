// Renders the hoist pictures and exports the 3D model files.
// Usage (from tools/):  npm install  &&  node render.mjs
// Needs Google Chrome or Chromium. Set CHROME=/path/to/chrome if it is not at /usr/bin/google-chrome.
import puppeteer from 'puppeteer-core';
import http from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = normalize(join(dirname(fileURLToPath(import.meta.url)), '..'));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };
const server = http.createServer(async (req, res) => {
  try {
    const p = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (!p.startsWith(ROOT)) { res.writeHead(403).end(); return; }
    const body = await readFile(p); res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}/tools/render.html`;

const SHOTS = [
  { file: 'A-overview.png', v: 'A', view: 'overview', y: 6, only: 'Ladder mast|section joint|Wall tie bolted|Head beam|Platform 0.8|Winch:|ESP32|Seat bracket|IR landing|Building under', sub: 'Ladder mast in 3 m sections, seated on the ground slab and tied at every floor. 100 kg to 4 landings, up to 9 m.' },
  { file: 'A-overview-clean.png', v: 'A', view: 'overview', y: 6, labels: 0, sub: 'Platform at floor 2 (6 m) with 100 kg of blocks.' },
  { file: 'A-winch.png', v: 'A', view: 'winch', y: 3, dist: 3.4, title: 'Winch at the base', sub: 'Used 1 hp motor, 40:1 self-locking worm gearbox, rope drum with ratchet, pawl and encoder.' },
  { file: 'A-platform.png', v: 'A', view: 'platform', y: 3, dist: 3.6, only: 'Platform 0.8|Guide rollers|IR landing', title: 'Platform arriving at floor 1', sub: 'Guide rollers on the rail flanges, mesh guards, gate, load cells under the floor.' },
  { file: 'A-section-joint-and-wall-tie.png', v: 'A', view: 'joint', y: 0.2, dist: 3.2, title: 'Section joint and bolted wall tie', sub: 'Splice plates join each 3 m section; the tie bolts to the edge beam with M12 anchors.' },
  { file: 'A-column-clamp.png', v: 'A', view: 'clamp', y: 0.2, dist: 3.6, only: 'Clamp-on|Ladder mast', title: 'Clamp-on tie where drilling is not allowed', sub: 'Steel collar with rubber strips, tightened by four M16 rods around the column.' },
  { file: 'A-head.png', v: 'A', view: 'head', y: 0.2, dist: 2.8, only: 'Head beam', title: 'Mast head', sub: 'Head beam, two grooved pulleys, top limit switch and warning beacon.' },
  { file: 'A-control-box.png', v: 'A', view: 'control', y: 0.2, dist: 2.6, only: 'ESP32', title: 'ESP32 control box', sub: 'LCD, floor buttons G 1 2 3, stop, emergency stop and key switch.' },
  { file: 'B-overview.png', v: 'B', view: 'overview', y: 3, only: 'Square lattice|Head beam|Platform 0.8|Winch:|ESP32|Concrete base|Wall tie|First floor|Base frame', sub: 'Earlier design: 4.5 m square lattice mast on its own concrete pad, one tie to the 3 m slab.' },
  { file: 'B-overview-clean.png', v: 'B', view: 'overview', y: 1.6, labels: 0, sub: 'Platform halfway up with 100 kg of blocks.' },
  { file: 'B-base-and-winch.png', v: 'B', view: 'winch', y: 0.29, dist: 3.4, title: 'Base pad and winch', sub: 'The winch and mast share one concrete pad; the base frame has levelling screws.' },
  { file: 'B-platform.png', v: 'B', view: 'platform', y: 0.29, dist: 3.6, only: 'Platform 0.8|Guide rollers', title: 'Platform at ground level', sub: 'Same guided platform and safety dogs as design A.' },
  { file: 'B-head.png', v: 'B', view: 'head', y: 0.29, dist: 2.8, only: 'Head beam', title: 'Mast head', sub: 'Head beam and pulleys on top of the square lattice mast.' }
];

const chrome = process.env.CHROME || '/usr/bin/google-chrome';
const browser = await puppeteer.launch({ executablePath: chrome, headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
await mkdir(join(ROOT, 'renders'), { recursive: true }); await mkdir(join(ROOT, 'models'), { recursive: true });
const only = process.argv.slice(2);
for (const s of SHOTS) {
  if (only.length && !only.some(o => s.file.includes(o))) continue;
  const page = await browser.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e))); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await page.setViewport({ width: 1600, height: 1100 });
  const qs = new URLSearchParams({ v: s.v, view: s.view, y: s.y, labels: s.labels ?? 1, dist: s.dist ?? 1e9, sub: s.sub || '' });
  if (s.title) qs.set('title', s.title);
  if (s.only) qs.set('only', s.only);
  await page.goto(`${base}?${qs}`);
  await page.waitForFunction('window.__ready === true', { timeout: 120000 }).catch(() => {});
  if (errs.length) console.log(s.file, 'ERRORS', errs);
  await page.screenshot({ path: join(ROOT, 'renders', s.file) });
  console.log('rendered', s.file);
  await page.close();
}
if (!only.length || only.includes('export')) for (const v of ['A', 'B']) {
  const page = await browser.newPage();
  await page.goto(`${base}?v=${v}&labels=0&w=200&h=150`);
  await page.waitForFunction('window.__ready === true', { timeout: 120000 });
  console.log(v, await page.evaluate('window.__stats()'));
  const glb = await page.evaluate('window.__exportGLB()');
  await writeFile(join(ROOT, 'models', `hoist-design-${v}.glb`), Buffer.from(glb, 'base64'));
  const stl = await page.evaluate('window.__exportSTL()');
  await writeFile(join(ROOT, 'models', `hoist-design-${v}.stl`), Buffer.from(stl, 'base64'));
  console.log('exported', v);
  await page.close();
}
await browser.close(); server.close();
