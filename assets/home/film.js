/* Webwerk specimen C5: made, not filtered, played as a film. No interface: each medium makes itself, holds,
   and exits into the next in a fresh random order; dragging uses its tool and the film waits; a tap moves on.
   The red bridge is traced once (image coordinates of the hero photo). Each medium
   makes it in its own way (a plotter, a pencil, a terminal, watercolour, a camera),
   has its own frame, its own touch tool and its own exit. Click/tap = the next one. */
(() => {
const DEBUG = /debug/.test(location.search);
/* in the film (Can 12-15: shorter, more exciting, one more cinematic). Can 12-15: Print and Bauhaus back. Benched, still built below: paper, stitch, chalk */
const ORDER = ['blue', 'sketch', 'ascii', 'water', 'neon', 'print', 'swiss', 'glass', 'thermal', 'bauhaus', 'cinema', 'photo'], N = ORDER.length, PH = N - 1;
const TOUCH = matchMedia('(hover:none)').matches;
const HINT = { blue: 'Drag to measure', sketch: 'Drag to draw', ascii: TOUCH ? 'Drag across the code' : 'Move over the code', water: 'Drag to paint',
  neon: 'Drag to bend a tube', chalk: 'Drag to write', glass: TOUCH ? 'Drag the sun' : 'Move the sun', paper: TOUCH ? 'Drag to look around' : 'Move to look around', photo: '' };
for (const k of ["cinema","print","thermal","bauhaus","swiss","spray","stitch","contour","strings","shadow","oneline","emboss"]) HINT[k] = 'tool';
const CURSOR = { blue: 'crosshair', sketch: TOUCH ? 'auto' : 'none', ascii: 'text', water: 'crosshair', neon: 'crosshair', chalk: TOUCH ? 'auto' : 'none', glass: 'crosshair', paper: 'move', photo: 'default',
  print: 'crosshair', thermal: 'crosshair', bauhaus: 'grab', swiss: 'grab', spray: TOUCH ? 'auto' : 'none', stitch: 'crosshair', contour: 'crosshair', strings: 'pointer', shadow: 'default', oneline: 'crosshair', emboss: 'default', cinema: TOUCH ? 'auto' : 'crosshair' };
const G = {
  d: { W:1600, H:900, src:'/assets/hero/bridge.jpg',
    rail:[[640,520],[1480,2]], gTop:[[640,556],[1540,37]], gBot:[[640,596],[1540,104]], und:[[640,624],[1540,176]],
    x0:575, x1:1700, p0:40, pk:.05,
    legs:[[668,606,650,800,8],[826,520,810,880,9],[944,462,984,880,9],[1050,402,1050,930,13],[1162,345,1226,930,12],[1306,272,1338,930,17],[1440,205,1532,930,15]],
    braces:[[676,610,790,720],[800,560,672,700],[836,530,946,640],[944,500,830,640],[1060,420,1170,540],[1160,400,1056,560],[1316,290,1470,600],[1450,240,1318,470],[1322,520,1520,760],[1330,700,1600,520],[1480,420,1600,330]],
    cloud:[[1040,452],[1010,490],[1020,530],[990,570],[1000,610],[978,650],[990,700],[975,760],[975,900],[1600,900],[1600,178],[1170,400],[1120,425]],
    trees:[[0,90],[40,140],[70,215],[130,255],[190,245],[250,300],[290,370],[350,395],[420,375],[470,430],[520,470],[575,525],[610,590],[640,640],[700,650],[760,700],[810,690],[860,725],[920,760],[990,705],[1060,720],[1110,690],[1160,745],[1220,700],[1270,690],[1310,725],[1370,780],[1430,760],[1490,805],[1560,880],[1600,900],[0,900]] },
  m: { W:720, H:1278, src:'/assets/hero/bridge-m.jpg',
    rail:[[0,640],[720,208]], gTop:[[20,746],[670,371]], gBot:[[20,803],[670,449]], und:[[20,860],[670,530]],
    x0:-40, x1:800, p0:74, pk:.012,
    legs:[[214,690,188,1240,12],[378,700,432,1180,11],[522,512,522,1300,15],[684,535,724,820,11],[150,812,176,1010,8]],
    braces:[[228,690,392,930],[372,704,222,890],[212,872,384,962],[40,836,92,920],[540,600,710,830],[560,880,650,1040],[540,840,720,650],[620,580,720,700]],
    cloud:[[505,668],[478,720],[492,778],[452,830],[440,900],[424,980],[430,1300],[740,1300],[740,540],[560,590],[528,624]],
    trees:[[-10,950],[60,918],[120,930],[180,982],[240,1002],[300,988],[360,1012],[420,1050],[452,1098],[500,1060],[560,982],[620,962],[680,990],[740,1000],[740,1300],[-10,1300]] }
};
/* each medium frames the bridge its own way: [zoom, focus x, focus y] */
const CAM = {
  d: { blue:[1,.62,.5], sketch:[1.32,.86,.42], ascii:[1,.62,.5], water:[1.1,.55,.55], neon:[1.04,.5,.5], chalk:[1.16,.72,.5], glass:[1,.62,.5], paper:[1.06,.6,.5], photo:[1,.62,.5],
    print:[1.04,.62,.5], thermal:[1.08,.62,.5], bauhaus:[1,.62,.5], swiss:[1,.7,.5], spray:[1.08,.6,.5], stitch:[1.25,.66,.5], contour:[1,.62,.5], strings:[1.06,.62,.5], shadow:[1.02,.62,.45], oneline:[1.12,.66,.5], emboss:[1.04,.62,.5], cinema:[1.08,.66,.5] },
  m: { blue:[1,.5,.5], sketch:[1.28,.62,.45], ascii:[1,.5,.5], water:[1.08,.5,.55], neon:[1.04,.5,.5], chalk:[1.12,.55,.5], glass:[1,.5,.5], paper:[1.06,.5,.5], photo:[1,.5,.5],
    print:[1,.5,.5], thermal:[1.04,.5,.5], bauhaus:[1,.5,.5], swiss:[1,.5,.6], spray:[1.06,.5,.5], stitch:[1.1,.5,.5], contour:[1,.5,.5], strings:[1.04,.5,.5], shadow:[1,.5,.5], oneline:[1.1,.55,.5], emboss:[1,.5,.5], cinema:[1.04,.5,.5] }
};
for (const g of [G.d, G.m]) { const f = (L, x) => L[0][1] + (L[1][1] - L[0][1]) * (x - L[0][0]) / (L[1][0] - L[0][0]); for (const l of g.legs) l[1] = f(g.und, l[0]) - 2; }

function makeStage(cv, opts) {
const X = cv.getContext('2d');
let geo, gk, S0 = 1, S = 1, OX = 0, OY = 0, DPR = 1, CW = 0, CH = 0, photo = null;
const rng = s => () => (s = (s * 16807) % 2147483647, (s - 1) / 2147483646);
const ly = (L, x) => L[0][1] + (L[1][1] - L[0][1]) * (x - L[0][0]) / (L[1][0] - L[0][0]);
const u = px => px / S;
const isD = () => gk === 'd';
const clamp = v => Math.max(0, Math.min(1, v));
const easeO = t => 1 - Math.pow(1 - t, 3), easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function setCam(k) { const [z, fx, fy] = CAM[gk][k]; S = S0 * z; OX = (CW - geo.W * S) * fx; OY = (CH - geo.H * S) * fy; }
const sx = x => OX + x * S, sy = y => OY + y * S, ix = x => (x - OX) / S, iy = y => (y - OY) / S;
function view(c) { c.setTransform(S * DPR, 0, 0, S * DPR, OX * DPR, OY * DPR); }
function screen(c) { c.setTransform(DPR, 0, 0, DPR, 0, 0); }
function poly(c, pts) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); }
function line(c, a, b, cc, d) { c.moveTo(a, b); c.lineTo(cc, d); }
function band(L1, L2) { const { x0, x1 } = geo; return [[x0, ly(L1, x0)], [x1, ly(L1, x1)], [x1, ly(L2, x1)], [x0, ly(L2, x0)]]; }
function posts() { const out = []; for (let x = geo.x0 + 6; x < geo.x1; x += geo.p0 + (x - geo.x0) * geo.pk) out.push(x); return out; }
function legPoly([x1, y1, x2, y2, w]) { const a = w / 2, b = w * .6; return [[x1 - a, y1], [x1 + a, y1], [x2 + b, y2], [x2 - b, y2]]; }
function foliage(pts, amp, seed) {
  const r = rng(seed), out = []; let t = seed;
  for (let i = 0; i < pts.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
    const len = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(len / 5));
    for (let k = 0; k < n; k++) {
      const x = ax + (bx - ax) * k / n, y = ay + (by - ay) * k / n; t += 1;
      const low = y >= geo.H - 2 || x <= -5 || x >= geo.W + 5;
      const bump = low ? 0 : amp * (Math.pow(Math.abs(Math.sin(t * .11)), .55) * .8 + Math.abs(Math.sin(t * .031)) * .5 + r() * .3);
      out.push([x, y - bump, low]);
    }
  }
  return out;
}
function centroid(pts) { let x = 0, y = 0, n = 0; for (const p of pts) if (p[1] < geo.H) { x += p[0]; y += p[1]; n++; } return [x / n, y / n]; }
function mk() { const c = document.createElement('canvas'); c.width = Math.round(CW * DPR); c.height = Math.round(CH * DPR); return c; }
function fillAll(c, f) { screen(c); c.fillStyle = f; c.fillRect(0, 0, CW, CH); }
let NOISE = null;
function noise() {
  if (NOISE) return NOISE; const n = document.createElement('canvas'); n.width = n.height = 220; const c = n.getContext('2d'), r = rng(7);
  for (let i = 0; i < 5200; i++) { c.fillStyle = `rgba(255,255,255,${r() * .9})`; c.fillRect(r() * 220 | 0, r() * 220 | 0, 1 + (r() < .2), 1); }
  return (NOISE = n);
}
function grain(c, tint, alpha) {
  screen(c); c.save(); c.globalAlpha = alpha;
  const t = document.createElement('canvas'); t.width = t.height = 220; const tc = t.getContext('2d');
  tc.drawImage(noise(), 0, 0); tc.globalCompositeOperation = 'source-in'; tc.fillStyle = tint; tc.fillRect(0, 0, 220, 220);
  c.fillStyle = c.createPattern(t, 'repeat'); c.fillRect(0, 0, CW, CH); c.restore();
}

/* the bridge as an ordered list of strokes, in the order a draughtsman would use */
function strokes(o = {}) {
  const s = [], add = (a, b, cc, d, k) => { if (Math.hypot(cc - a, d - b) > .5) s.push([a, b, cc, d, k]); };
  for (const L of [geo.und, geo.gBot, geo.gTop, geo.rail]) add(geo.x0, ly(L, geo.x0), geo.x1, ly(L, geo.x1), 'main');
  const ps = posts();
  for (const x of ps) add(x, ly(geo.rail, x), x, ly(geo.gTop, x), 'post');
  for (const l of geo.legs) { const q = legPoly(l); add(q[0][0], q[0][1], q[3][0], q[3][1], 'main'); add(q[1][0], q[1][1], q[2][0], q[2][1], 'main'); }
  if (o.cross) for (let i = 0; i < ps.length - 1; i++) { const a = ps[i], b = ps[i + 1]; add(a, ly(geo.rail, a), b, ly(geo.gTop, b), 'fine'); add(a, ly(geo.gTop, a), b, ly(geo.rail, b), 'fine'); }
  for (const b of geo.braces) add(...b, 'fine');
  const T = foliage(geo.trees, o.amp || 22, o.seed || 3);
  for (let i = 0; i < T.length - 1; i++) if (!T[i][2] && !T[i + 1][2]) add(T[i][0], T[i][1], T[i + 1][0], T[i + 1][1], 'tree');
  return s;
}
/* a pen that walks the strokes in order; weights make some strokes quicker */
function pen(segs, W = {}) {
  const lens = segs.map(s => Math.hypot(s[2] - s[0], s[3] - s[1]) * (W[s[4]] ?? 1));
  const total = lens.reduce((a, b) => a + b, 0); let i = 0, done = 0, acc = 0;
  const P = { tip: null, step(c, p, draw) {
    const target = p >= 1 ? Infinity : p * total;
    while (i < segs.length && acc < target) {
      const s = segs[i], L = lens[i], take = Math.min(L - done, target - acc), a = done / L, b = (done + take) / L;
      draw(c, s[0] + (s[2] - s[0]) * a, s[1] + (s[3] - s[1]) * a, s[0] + (s[2] - s[0]) * b, s[1] + (s[3] - s[1]) * b, s[4]);
      done += take; acc += take; P.tip = [s[0] + (s[2] - s[0]) * b, s[1] + (s[3] - s[1]) * b];
      if (done >= L - 1e-6) { i++; done = 0; }
    }
    if (i >= segs.length) P.tip = null;
  } };
  return P;
}

/* ---------------- media ---------------- */
const MED = {};

MED.blue = () => {
  const P = pen(strokes({ cross: true }), { tree: .3, fine: .6 });
  const mm = px => Math.round(px * .2646);
  const anno = (c, a) => {
    if (a <= 0) return; c.save(); c.globalAlpha = a; setCam('blue'); view(c);
    c.strokeStyle = c.fillStyle = '#e8f1ff';
    c.setLineDash([u(14), u(4), u(2), u(4)]); c.lineWidth = u(.6); c.beginPath(); for (const [a1, b, cc, d] of geo.legs) line(c, a1, b - u(20), cc, d); c.stroke(); c.setLineDash([]);
    const xa = isD() ? 640 : 30, xb = isD() ? 1380 : 690, off = u(34);
    const ya = ly(geo.rail, xa), yb = ly(geo.rail, xb), dx = xb - xa, dy = yb - ya, L = Math.hypot(dx, dy), nx = dy / L * off, ny = -dx / L * off;
    c.beginPath(); c.lineWidth = u(.8); line(c, xa + nx, ya + ny, xb + nx, yb + ny); line(c, xa, ya - u(4), xa + nx * 1.2, ya + ny * 1.2); line(c, xb, yb - u(4), xb + nx * 1.2, yb + ny * 1.2); c.stroke();
    c.save(); c.translate((xa + xb) / 2 + nx * 1.45, (ya + yb) / 2 + ny * 1.45); c.rotate(Math.atan2(dy, dx)); c.font = `500 ${u(11)}px Archivo`; c.textAlign = 'center'; c.fillText('DECK  ·  ELEVATION A  ·  1:500', 0, 0); c.restore();
    const lg = geo.legs[isD() ? 5 : 2], px = Math.max(lg[0], lg[2]) + u(26);
    c.beginPath(); line(c, px, lg[1], px, lg[1] + (lg[3] - lg[1]) * .62); line(c, px - u(5), lg[1], px + u(5), lg[1]); c.stroke();
    c.save(); c.translate(px + u(14), lg[1] + (lg[3] - lg[1]) * .3); c.rotate(Math.PI / 2); c.font = `500 ${u(11)}px Archivo`; c.textAlign = 'center'; c.fillText('PIER 04', 0, 0); c.restore();
    if (CW > 820) { screen(c); const pad = Math.min(56, Math.max(20, CW * .04)), w = 300, h = 72, x = CW - pad - w, y = 84;
      c.lineWidth = 1; c.strokeRect(x + .5, y + .5, w, h); c.beginPath(); c.moveTo(x, y + 30.5); c.lineTo(x + w, y + 30.5); c.moveTo(x + 150.5, y + 30); c.lineTo(x + 150.5, y + h); c.stroke();
      c.font = '600 13px Archivo'; c.fillText('WEB/WERK  ·  PONT ROUGE', x + 12, y + 20); c.font = '400 11px Archivo';
      c.fillText('DWG 01 · ELEVATION', x + 12, y + 50); c.fillText('SCALE 1:500', x + 12, y + 64); c.fillText('SHEET 1 OF 1', x + 162, y + 50); c.fillText('LUXEMBOURG', x + 162, y + 64); }
    c.restore();
  };
  return {
    full: 2300, quick: 900, exitDur: 520,
    init(c) {
      fillAll(c, '#15447e');
      c.lineWidth = 1; c.beginPath(); c.strokeStyle = 'rgba(220,235,255,.07)';
      for (let x = 0; x < CW; x += 24) line(c, x + .5, 0, x + .5, CH); for (let y = 0; y < CH; y += 24) line(c, 0, y + .5, CW, y + .5); c.stroke();
      c.beginPath(); c.strokeStyle = 'rgba(220,235,255,.16)';
      for (let x = 0; x < CW; x += 120) line(c, x + .5, 0, x + .5, CH); for (let y = 0; y < CH; y += 120) line(c, 0, y + .5, CW, y + .5); c.stroke();
      c.strokeStyle = 'rgba(232,241,255,.5)'; c.strokeRect(14.5, 14.5, CW - 29, CH - 29);
    },
    step(c, p) {
      setCam('blue'); view(c); c.lineCap = 'round';
      P.step(c, p, (c, a, b, cc, d, k) => { c.strokeStyle = k === 'tree' ? 'rgba(230,240,255,.55)' : k === 'fine' ? 'rgba(232,241,255,.6)' : '#e8f1ff'; c.lineWidth = u(k === 'main' ? 1.3 : k === 'post' ? 1 : .6); c.beginPath(); c.moveTo(a, b); c.lineTo(cc, d); c.stroke(); });
    },
    overlay(c, now, p, ptr) {
      anno(c, clamp((p - .82) / .18));
      setCam('blue'); screen(c);
      if (P.tip && p < 1) { const x = sx(P.tip[0]), y = sy(P.tip[1]);
        c.strokeStyle = '#fff'; c.lineWidth = 1; c.beginPath(); line(c, x - 9, y, x + 9, y); line(c, x, y - 9, x, y + 9); c.stroke();
        c.beginPath(); c.arc(x, y, 3, 0, 7); c.fillStyle = '#fff'; c.fill(); }
      if (p >= 1 && ptr.in) {
        c.font = '500 11px Archivo'; c.fillStyle = c.strokeStyle = 'rgba(232,241,255,.9)'; c.lineWidth = 1;
        if (ptr.drag) { const [ax, ay] = ptr.from, d = Math.hypot(ptr.x - ax, ptr.y - ay), an = Math.atan2(ptr.y - ay, ptr.x - ax), nx = Math.sin(an) * 7, ny = -Math.cos(an) * 7;
          c.beginPath(); line(c, ax, ay, ptr.x, ptr.y); line(c, ax - nx, ay - ny, ax + nx, ay + ny); line(c, ptr.x - nx, ptr.y - ny, ptr.x + nx, ptr.y + ny); c.stroke();
          c.save(); c.translate((ax + ptr.x) / 2, (ay + ptr.y) / 2); c.rotate(Math.abs(an) > Math.PI / 2 ? an + Math.PI : an); c.textAlign = 'center'; c.fillText(mm(d) + ' mm', 0, -8); c.restore(); }
        else if (!TOUCH) { c.strokeStyle = 'rgba(232,241,255,.22)'; c.beginPath(); line(c, ptr.x + .5, 0, ptr.x + .5, CH); line(c, 0, ptr.y + .5, CW, ptr.y + .5); c.stroke();
          c.fillText(`${mm(ptr.x)} · ${mm(ptr.y)}`, ptr.x + 10, ptr.y - 10); }
      }
    },
    exit(c, k, A) { const y = -easeIO(k) * CH; screen(c); c.drawImage(A, 0, y, CW, CH);
      const g = c.createLinearGradient(0, y + CH - 40, 0, y + CH + 18); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.6, 'rgba(8,24,52,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, y + CH - 40, CW, 58); }
  };
};

MED.sketch = () => {
  const r = rng(61), j = v => (r() - .5) * v, s = [];
  setCam('sketch');
  for (const L of [geo.rail, geo.gTop, geo.gBot, geo.und]) { const a = geo.x0 - 260, b = geo.x1 + 200; s.push([a, ly(L, a) + j(3), b, ly(L, b) + j(3), 'cons']); }
  for (const g of strokes({ amp: 22, seed: 63 })) {
    const ov = g[4] === 'tree' ? 0 : 8, L = Math.hypot(g[2] - g[0], g[3] - g[1]), ex = (g[2] - g[0]) / L * ov, ey = (g[3] - g[1]) / L * ov;
    s.push([g[0] - ex * r() + j(2), g[1] - ey * r() + j(2), g[2] + ex * r() + j(2), g[3] + ey * r() + j(2), g[4]]);
    if (g[4] === 'main') s.push([g[0] + j(4), g[1] + j(4), g[2] + j(4), g[3] + j(4), 'main2']);
  }
  for (let x = geo.x0; x < geo.x1; x += 6) s.push([x, ly(geo.gTop, x) + 1, x + 13, ly(geo.gBot, x + 13) - 1, 'hatch']);
  const T = foliage(geo.trees, 22, 63);
  for (let i = 0; i < T.length; i += 2) if (!T[i][2]) { const l = 18 + r() * 46; s.push([T[i][0], T[i][1] + 3, T[i][0] - l * .4, T[i][1] + l, 'hatch']); }
  s.push([geo.x0, ly(geo.rail, geo.x0) + 1, geo.x1, ly(geo.rail, geo.x1) + 1, 'red']);
  const P = pen(s, { cons: .35, hatch: .28, tree: .3, main2: .5 });
  let er = null, noted = false;
  const pencil = (c, x, y) => { c.save(); c.translate(x, y); c.rotate(-.62);
    c.fillStyle = '#3a3a3a'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-3, -8); c.lineTo(3, -8); c.fill();
    c.fillStyle = '#e9c9a0'; c.beginPath(); c.moveTo(-3, -8); c.lineTo(-6, -20); c.lineTo(6, -20); c.lineTo(3, -8); c.fill();
    c.fillStyle = '#e8b630'; c.fillRect(-6, -84, 12, 64); c.fillStyle = '#c99a1e'; c.fillRect(2, -84, 4, 64);
    c.fillStyle = '#b8b8b8'; c.fillRect(-6, -94, 12, 10); c.fillStyle = '#e88f9a'; c.fillRect(-6, -104, 12, 10); c.restore(); };
  return {
    full: 2600, quick: 950, exitDur: 900,
    init(c) { fillAll(c, '#f5f2eb'); grain(c, '#c9c2b2', .25); },
    step(c, p) {
      setCam('sketch'); view(c); c.lineCap = 'round';
      P.step(c, p, (c, a, b, cc, d, k) => {
        c.strokeStyle = k === 'red' ? 'rgba(214,52,40,.85)' : `rgba(52,52,58,${k === 'cons' ? .16 : k === 'hatch' ? .34 : k === 'tree' ? .55 : .72})`;
        c.lineWidth = u(k === 'red' ? 1.8 : k === 'hatch' ? .7 : 1.05); c.beginPath(); c.moveTo(a, b); c.lineTo(cc, d); c.stroke(); });
      if (p >= 1 && !noted) { noted = true; screen(c); const [lx, lyy] = isD() ? [CW * .3, CH * .2] : [20, CH * .2];
        c.fillStyle = 'rgba(52,52,58,.85)'; c.font = `600 ${isD() ? 30 : 24}px Caveat`; c.fillText('Pont Rouge, sketch 03', lx, lyy);
        c.strokeStyle = 'rgba(52,52,58,.7)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(lx + 60, lyy + 12); c.quadraticCurveTo(lx + 120, lyy + 70, lx + 180, lyy + 90);
        c.moveTo(lx + 180, lyy + 90); c.lineTo(lx + 166, lyy + 78); c.moveTo(lx + 180, lyy + 90); c.lineTo(lx + 163, lyy + 92); c.stroke(); }
    },
    drag(c, a, b) { screen(c); c.strokeStyle = 'rgba(52,52,58,.62)'; c.lineCap = 'round'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0] + j(1), b[1] + j(1)); c.stroke(); },
    overlay(c, now, p, ptr) { setCam('sketch'); screen(c);
      if (P.tip && p < 1) pencil(c, sx(P.tip[0]), sy(P.tip[1]));
      else if (ptr.in && !TOUCH) pencil(c, ptr.x, ptr.y); },
    exit(c, k, A) {
      const rows = isD() ? 4 : 5, h = CH / rows, pos = easeIO(k) * rows * CW;
      const at = d => { const q = Math.min(rows - 1, Math.floor(d / CW)), e = d - q * CW; return [q % 2 ? CW - e : e, h * (q + .5)]; };
      const a = A.getContext('2d'); screen(a); a.save(); a.globalCompositeOperation = 'destination-out'; a.strokeStyle = '#000'; a.globalAlpha = 1; a.lineCap = 'round'; a.lineJoin = 'round'; a.lineWidth = h * 1.3;
      const from = er ?? 0, [x0, y0] = at(from); a.beginPath(); a.moveTo(x0, y0);
      for (let d = from; d <= pos; d += 20) { const [x, y] = at(d); a.lineTo(x, y); }
      const [xe, ye] = at(pos); a.lineTo(xe, ye); a.stroke(); a.restore(); er = pos;
      screen(c); c.drawImage(A, 0, 0, CW, CH);
      if (k < 1) { c.save(); c.translate(xe, ye); c.rotate(-.25); const w = Math.min(150, h * .9), hh = w * .46;
        c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = 12; c.shadowOffsetY = 4; c.fillStyle = '#f2a7a9'; c.beginPath(); c.roundRect(-w / 2, -hh / 2, w, hh, 8); c.fill(); c.shadowColor = 'transparent';
        c.fillStyle = '#3b6fb6'; c.fillRect(-w * .12, -hh / 2, w * .5, hh); c.restore(); }
    }
  };
};

MED.ascii = () => {
  let cells = [], win, shown = 0, cw, chh, fs, end;
  const GL = '01<>/{}[]#$%&*+=~';
  return {
    full: 2000, quick: 800, exitDur: 520,
    init(c) {
      fillAll(c, '#07090a'); setCam('ascii');
      const pad = isD() ? 40 : 10, top = isD() ? 64 : 62; win = { x: pad, y: top, w: CW - pad * 2, h: CH - top - pad };
      screen(c); c.fillStyle = '#0e1311'; c.strokeStyle = 'rgba(255,255,255,.09)'; c.beginPath(); c.roundRect(win.x, win.y, win.w, win.h, 10); c.fill(); c.stroke();
      c.fillStyle = '#171d1a'; c.beginPath(); c.roundRect(win.x, win.y, win.w, 28, [10, 10, 0, 0]); c.fill();
      ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => { c.beginPath(); c.arc(win.x + 16 + i * 18, win.y + 14, 5.5, 0, 7); c.fillStyle = col; c.fill(); });
      c.fillStyle = 'rgba(200,215,205,.6)'; c.font = '12px SpaceMono, monospace'; c.textAlign = 'center'; c.fillText('~/webwerk/bridge.txt', win.x + win.w / 2, win.y + 18); c.textAlign = 'left';
      cw = isD() ? 9 : 8; chh = isD() ? 15 : 13; fs = isD() ? 13 : 11;
      const w = Math.ceil(CW / cw), h = Math.ceil(CH / chh), m = document.createElement('canvas'); m.width = w; m.height = h; const mc = m.getContext('2d');
      mc.setTransform(S / cw, 0, 0, S / chh, OX / cw, OY / chh);
      poly(mc, foliage(geo.trees, 20, 31)); mc.fillStyle = '#00ff00'; mc.fill();
      poly(mc, geo.cloud); mc.fillStyle = '#0000ff'; mc.fill();
      mc.globalCompositeOperation = 'lighter'; mc.fillStyle = mc.strokeStyle = '#ff0000';
      poly(mc, band(geo.gTop, geo.und)); mc.fill(); for (const l of geo.legs) { poly(mc, legPoly(l)); mc.fill(); }
      mc.lineWidth = u(5); mc.beginPath(); line(mc, geo.x0, ly(geo.rail, geo.x0), geo.x1, ly(geo.rail, geo.x1)); for (const x of posts()) line(mc, x, ly(geo.rail, x), x, ly(geo.gTop, x)); mc.stroke();
      mc.lineWidth = u(2.6); mc.beginPath(); for (const b of geo.braces) line(mc, ...b); mc.stroke();
      const d = mc.getImageData(0, 0, w, h).data, r = rng(41); let n = 0;
      const c0 = Math.ceil((win.x + 14) / cw), c1 = Math.floor((win.x + win.w - 14) / cw), r0 = Math.ceil((win.y + 40) / chh), r1 = Math.floor((win.y + win.h - 10) / chh);
      cells = []; [...'$ cat bridge.txt'].forEach((ch, i) => cells.push([c0 + i, r0, ch, '#8ee6b4']));
      for (let y = r0 + 2; y < r1; y++) for (let x = c0; x < c1; x++) {
        const p = (y * w + x) * 4, R = d[p], Gg = d[p + 1], B = d[p + 2];
        if (R > 150) cells.push([x, y, 'WEBWERK'[n++ % 7], '#ff5a43']);
        else if (R > 50) cells.push([x, y, '+', '#b8362a']);
        else if (Gg > 120) cells.push([x, y, ';:,\'"'[(x * 7 + y * 3) % 5], `rgba(80,220,140,${.35 + .45 * (y / h)})`]);
        else if (B > 120) { if (r() < .5) cells.push([x, y, '.', 'rgba(190,210,230,.35)']); }
        else if (r() < .03) cells.push([x, y, GL[(r() * GL.length) | 0], 'rgba(120,170,140,.28)']);
      }
      end = [c0, r1 - 1]; shown = 0;
    },
    step(c, p) {
      const n = Math.floor(easeIO(p) * cells.length); screen(c); c.font = `${fs}px SpaceMono, monospace`; c.textBaseline = 'top';
      for (; shown < n; shown++) { const [x, y, ch, col] = cells[shown]; c.fillStyle = col; c.fillText(ch, x * cw, y * chh); }
    },
    overlay(c, now, p, ptr) {
      screen(c); c.font = `${fs}px SpaceMono, monospace`; c.textBaseline = 'top';
      const last = p < 1 && shown ? cells[shown - 1] : null;
      if (last) { c.fillStyle = '#8ee6b4'; c.fillRect((last[0] + 1) * cw, last[1] * chh + 1, cw - 1, chh - 2); }
      else { c.fillStyle = '#8ee6b4'; c.fillText('$', end[0] * cw, end[1] * chh); if (Math.floor(now / 530) % 2) c.fillRect((end[0] + 2) * cw, end[1] * chh + 1, cw - 1, chh - 2); }
      if (p >= 1 && ptr.in && (ptr.drag || !TOUCH)) {
        const R = 90, rr = rng(1 + Math.floor(now / 70));
        for (const [x, y] of cells) { const d = Math.hypot(x * cw - ptr.x, y * chh - ptr.y); if (d > R || rr() < d / R * .6) continue;
          c.fillStyle = '#0e1311'; c.fillRect(x * cw, y * chh, cw, chh); c.fillStyle = d < R * .45 ? '#d6ffe6' : '#7fe0a8'; c.fillText(GL[(rr() * GL.length) | 0], x * cw, y * chh); }
      }
    },
    exit(c, k, A) {
      fillAll(c, '#000');
      if (k < .62) { const e = easeIO(k / .62); screen(c); c.save(); c.globalAlpha = 1 - e * .3;
        c.translate(0, CH / 2); c.scale(1 + e * .04, Math.max(.004, 1 - e)); c.drawImage(A, 0, -CH / 2, CW, CH); c.restore();
        c.fillStyle = `rgba(220,255,235,${e * .5})`; c.fillRect(0, CH / 2 - 1, CW, 2); }
      else { const w = CW * (1 - easeIO((k - .62) / .38)); screen(c); c.fillStyle = '#e8fff0'; c.shadowColor = '#8ee6b4'; c.shadowBlur = 18; c.fillRect((CW - w) / 2, CH / 2 - 1, w, 2); c.shadowBlur = 0; }
    }
  };
};

MED.water = () => {
  let paper, drops = [], user = [], last = null, ci = 0;
  const BLOB = [0, 1, 2, 3, 4, 5].map(sd => { const r = rng(90 + sd), ph = [r() * 6, r() * 6, r() * 6, r() * 6], pts = [];
    for (let i = 0; i < 160; i++) { const a = i / 160 * Math.PI * 2, k = 1 + .1 * Math.sin(a * 2 + ph[0]) + .07 * Math.sin(a * 5 + ph[1]) + .04 * Math.sin(a * 11 + ph[2]) + .02 * Math.sin(a * 23 + ph[3]); pts.push([Math.cos(a) * k, Math.sin(a) * k]); } return pts; });
  const blob = (c, x, y, R, col, sd, edge, ew) => { if (R < .5) return; c.save(); c.translate(x, y); c.rotate(sd * 1.7); c.scale(R, R); poly(c, BLOB[sd % 6]); c.fillStyle = col; c.fill();
    c.lineWidth = (ew || 1.4) / R; c.strokeStyle = edge || col; c.stroke(); c.restore(); };
  const UC = ['rgba(214,64,48,.3)', 'rgba(70,120,190,.26)', 'rgba(200,150,60,.28)', 'rgba(60,130,90,.28)'], UE = ['rgba(160,40,30,.4)', 'rgba(40,80,150,.35)', 'rgba(150,100,30,.35)', 'rgba(30,90,60,.35)'];
  return {
    full: 2600, quick: 1000, exitDur: 600,
    init(c) {
      setCam('water'); paper = mk(); const pc = paper.getContext('2d'); fillAll(pc, '#f6f1e6'); grain(pc, '#d9cdb4', .3);
      screen(pc); const v = pc.createRadialGradient(CW / 2, CH / 2, Math.min(CW, CH) * .35, CW / 2, CH / 2, Math.max(CW, CH) * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(120,100,70,.18)'); pc.fillStyle = v; pc.fillRect(0, 0, CW, CH);
      const r = rng(101), T = foliage(geo.trees, 30, 121), Tb = foliage(geo.trees.map(([x, y]) => [x, y - (y < geo.H - 2 ? 80 : 0)]), 34, 131);
      const vx0 = ix(0), vy0 = iy(0), vx1 = ix(CW);
      drops = [];
      for (let i = 0; i < 6; i++) drops.push({ x: vx0 + (vx1 - vx0) * (i + .5) / 6, y: vy0 + (isD() ? 120 : 220) * r(), R: isD() ? 300 : 260, col: 'rgba(110,160,215,.16)', t: i * .03, d: .35 });
      const [cx, cy] = centroid(geo.cloud); drops.push({ x: cx, y: cy, R: 360, col: 'rgba(240,195,140,.2)', clip: geo.cloud, t: .12, d: .3 });
      for (let i = 0; i < 7; i++) { const p = Tb[(i + .5) / 7 * Tb.length | 0]; drops.push({ x: p[0], y: p[1] + 90, R: 230, col: 'rgba(130,175,115,.22)', clip: Tb, t: .25 + i * .02, d: .3 }); }
      for (let i = 0; i < 7; i++) { const p = T[(i + .5) / 7 * T.length | 0]; drops.push({ x: p[0], y: p[1] + 110, R: 240, col: 'rgba(40,100,75,.3)', clip: T, t: .38 + i * .02, d: .3 }); }
      const B = band(geo.gTop, geo.gBot), U = band(geo.gBot, geo.und);
      for (let i = 0; i < 6; i++) { const x = geo.x0 + (geo.x1 - geo.x0) * (i + .5) / 6;
        drops.push({ x, y: ly(geo.gTop, x) + 20, R: 150, col: 'rgba(222,58,44,.5)', clip: B, t: .52 + i * .03, d: .22, e: 'rgba(160,30,25,.35)' });
        drops.push({ x, y: ly(geo.gBot, x) + 14, R: 120, col: 'rgba(140,35,45,.32)', clip: U, t: .56 + i * .03, d: .2 }); }
      geo.legs.forEach((l, i) => drops.push({ x: l[0], y: l[1], R: Math.hypot(l[2] - l[0], l[3] - l[1]) * 1.05, col: 'rgba(214,62,46,.42)', clip: legPoly(l), t: .62 + i * .025, d: .24 }));
      drops.forEach((d, i) => (d.s = i));
      user = []; last = null;
    },
    step(c, p) {
      screen(c); c.drawImage(paper, 0, 0, CW, CH); setCam('water'); view(c); c.globalCompositeOperation = 'multiply';
      for (const d of drops) { const k = clamp((p - d.t) / d.d); if (!k) continue; c.save(); if (d.clip) { poly(c, d.clip); c.clip(); }
        const e = easeO(k); blob(c, d.x, d.y, d.R * e, d.col, d.s, d.e, u(2.4)); blob(c, d.x + 12, d.y + 8, d.R * .62 * e, d.col, d.s + 3, null, u(1)); c.restore(); }
      c.globalCompositeOperation = 'source-over';
      screen(c); const fg = c.createLinearGradient(0, CH * .58, 0, CH); fg.addColorStop(0, 'rgba(246,241,230,0)'); fg.addColorStop(.55, 'rgba(246,241,230,.78)'); fg.addColorStop(1, 'rgba(246,241,230,.94)'); c.fillStyle = fg; c.fillRect(0, CH * .58, CW, CH * .42); view(c);
      const q = clamp((p - .82) / .18); if (q) { c.strokeStyle = 'rgba(150,35,30,.75)'; c.lineWidth = u(2); c.beginPath(); const xe = geo.x0 + (geo.x1 - geo.x0) * q; line(c, geo.x0, ly(geo.rail, geo.x0), xe, ly(geo.rail, xe)); c.stroke(); }
    },
    drag(c, a, b) { if (last && Math.hypot(b[0] - last[0], b[1] - last[1]) < 30) return; last = b; user.push({ x: b[0], y: b[1], t0: performance.now(), k: ci % 4, s: user.length }); if (user.length > 90) user.shift(); },
    up() { last = null; ci++; },
    overlay(c, now) {
      if (!user.length) return; screen(c); c.save(); c.globalCompositeOperation = 'multiply'; const R = TOUCH ? 34 : 44;
      for (const d of user) { const k = easeO(clamp((now - d.t0) / 1100)); if (k > .02) blob(c, d.x, d.y, R * k, UC[d.k], d.s, UE[d.k], 1.6); }
      c.restore();
    },
    exit(c, k, A) { screen(c); c.save(); c.globalAlpha = 1 - easeIO(k); c.drawImage(A, 0, k * 60, CW, CH); c.globalAlpha *= .5; c.drawImage(A, 0, k * 140, CW, CH); c.restore(); }
  };
};


MED.neon = () => {
  const RED = '#ff2d5a', CY = '#46e3ff', VI = '#a875ff', PK = '#ff5bd0', groups = [];
  for (const [a, b, cc, d] of geo.legs) groups.push({ col: RED, w: 4, blur: 22, segs: [[a, b, cc, d]] });
  groups.push({ col: RED, w: 4, blur: 24, segs: [geo.gTop, geo.gBot].map(L => [geo.x0, ly(L, geo.x0), geo.x1, ly(L, geo.x1)]) });
  groups.push({ col: CY, w: 1.8, blur: 14, segs: [[geo.x0, ly(geo.rail, geo.x0), geo.x1, ly(geo.rail, geo.x1)], ...posts().map(x => [x, ly(geo.rail, x), x, ly(geo.gTop, x)])] });
  groups.push({ col: VI, w: 1.3, blur: 9, segs: geo.braces.map(b => [...b]) });
  groups.forEach((g, i) => { g.t = i / groups.length * .82; g.done = false; });
  const FL = .1, FLICK = [1, .1, .9, 0, .2, 1, .3, 1];
  const tube = (c, g, al) => { setCam('neon'); view(c); c.save(); c.globalAlpha = al; c.lineCap = 'round'; c.beginPath(); for (const s of g.segs) line(c, ...s);
    c.shadowColor = g.col; c.shadowBlur = g.blur * DPR; c.strokeStyle = g.col; c.lineWidth = u(g.w); c.stroke(); c.stroke();
    c.shadowBlur = g.blur * DPR * .3; c.strokeStyle = 'rgba(255,240,245,.9)'; c.lineWidth = u(g.w * .32); c.stroke(); c.restore(); };
  return {
    full: 2200, quick: 900, exitDur: 650,
    init(c) {
      screen(c); const g = c.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, '#06060d'); g.addColorStop(1, '#140c20'); c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      c.strokeStyle = 'rgba(255,255,255,.028)'; c.lineWidth = 1; c.beginPath(); const bh = 26, bw = 64;
      for (let y = 0, k = 0; y < CH; y += bh, k++) { line(c, 0, y + .5, CW, y + .5); for (let x = (k % 2) * bw / 2; x < CW; x += bw) line(c, x + .5, y, x + .5, y + bh); } c.stroke();
      setCam('neon'); view(c); c.lineCap = 'round'; c.strokeStyle = 'rgba(255,255,255,.07)';
      for (const g2 of groups) { c.lineWidth = u(g2.w + 1); c.beginPath(); for (const s of g2.segs) line(c, ...s); c.stroke(); }
      poly(c, foliage(geo.trees, 24, 17)); c.fillStyle = '#030307'; c.fill();
      for (const g2 of groups) g2.done = false;
    },
    step(c, p) { for (const g of groups) if (!g.done && p >= g.t + FL) { g.done = true; tube(c, g, 1); } },
    drag(c, a, b) { screen(c); c.save(); c.lineCap = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]);
      c.shadowColor = PK; c.shadowBlur = 18 * DPR; c.strokeStyle = PK; c.lineWidth = 4; c.stroke(); c.shadowBlur = 5 * DPR; c.strokeStyle = 'rgba(255,240,250,.95)'; c.lineWidth = 1.3; c.stroke(); c.restore(); },
    overlay(c, now, p) { if (p >= 1) return; for (const g of groups) if (!g.done && p >= g.t) tube(c, g, FLICK[Math.min(7, ((p - g.t) / FL * 8) | 0)]); },
    exit(c, k, A) { fillAll(c, '#05050c'); const al = k < .5 ? [1, .15, .8, .05, .5, 0][(k / .5 * 6) | 0] ?? 0 : 0; screen(c); c.globalAlpha = al; c.drawImage(A, 0, 0, CW, CH); c.globalAlpha = 1; }
  };
};

MED.chalk = () => {
  const r = rng(81), segs = strokes({ amp: 22, seed: 83 });
  segs.push([geo.x0, ly(geo.rail, geo.x0) + 2, geo.x1, ly(geo.rail, geo.x1) + 2, 'rail']);
  const P = pen(segs, { tree: .3, fine: .6, rail: .5 });
  const W = a => `rgba(240,240,230,${a})`;
  const chalk = (c, a, b, cc, d, col, w) => { const L = Math.hypot(cc - a, d - b), n = Math.max(1, L / 3 | 0); c.strokeStyle = col;
    for (let q = 0; q < 2; q++) { c.lineWidth = w * (.6 + r() * .6); c.beginPath(); c.moveTo(a, b); for (let i = 1; i <= n; i++) { const x = a + (cc - a) * i / n + (r() - .5) * w * .6, y = b + (d - b) * i / n + (r() - .5) * w * .6; r() < .1 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } };
  let wrote = false, wp = null; const txt = () => isD() ? [CW * .42, CH * .18, 38] : [20, CH * .2, 28];
  const stick = (c, x, y) => { c.save(); c.translate(x, y); c.rotate(-.9); c.fillStyle = '#f3f1e8'; c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 6; c.beginPath(); c.roundRect(-5, -46, 10, 48, 3); c.fill(); c.restore(); };
  return {
    full: 2600, quick: 950, exitDur: 900,
    init(c) {
      fillAll(c, '#26342f'); screen(c); const q = rng(82);
      for (let i = 0; i < 14; i++) { const x = q() * CW, y = q() * CH, R = 80 + q() * 260, g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, 'rgba(255,255,255,.05)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, CW, CH); }
      c.strokeStyle = 'rgba(240,240,230,.035)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { c.beginPath(); let x = q() * CW, y = q() * CH * .6; c.moveTo(x, y); for (let k = 0; k < 8; k++) { x += 20 + q() * 30; y += (q() - .5) * 30; c.lineTo(x, y); } c.stroke(); }
      wrote = false;
    },
    step(c, p) {
      setCam('chalk'); view(c); c.lineCap = 'round';
      P.step(c, p, (c, a, b, cc, d, k) => chalk(c, a, b, cc, d, k === 'rail' ? 'rgba(244,150,150,.85)' : W(k === 'fine' ? .5 : k === 'tree' ? .65 : .82), u(k === 'main' ? 2.4 : k === 'rail' ? 2.6 : 1.6)));
      if (p >= 1 && !wrote) { wrote = true; const [x, y, f] = txt(); screen(c); c.fillStyle = W(.85); c.font = `700 ${f}px Caveat`; c.fillText('Pont Rouge', x, y);
        c.lineCap = 'round'; chalk(c, x, y + 10, x + f * 4.2, y + 6, 'rgba(244,150,150,.8)', 2.4); }
    },
    drag(c, a, b) { screen(c); c.lineCap = 'round'; chalk(c, a[0], a[1], b[0], b[1], W(.85), 2.6); },
    overlay(c, now, p, ptr) {
      setCam('chalk'); screen(c);
      if (p < 1 && p > .85) { const [x, y, f] = txt(); c.save(); c.beginPath(); c.rect(x - 4, y - f, (p - .85) / .15 * f * 4.6, f * 1.6); c.clip(); c.fillStyle = W(.85); c.font = `700 ${f}px Caveat`; c.fillText('Pont Rouge', x, y); c.restore(); }
      if (P.tip && p < 1) stick(c, sx(P.tip[0]), sy(P.tip[1])); else if (ptr.in && !TOUCH) stick(c, ptr.x, ptr.y);
    },
    exit(c, k, A) {
      const cols = isD() ? 5 : 3, w = CW / cols, pos = easeIO(k) * cols * CH;
      const at = d => { const q = Math.min(cols - 1, Math.floor(d / CH)), e = d - q * CH; return [w * (q + .5), q % 2 ? CH - e : e]; };
      const a = A.getContext('2d'); screen(a); a.save(); a.globalCompositeOperation = 'destination-out'; a.strokeStyle = '#000'; a.lineCap = 'round'; a.lineJoin = 'round'; a.lineWidth = w * 1.2;
      const from = wp ?? 0, [x0, y0] = at(from); a.beginPath(); a.moveTo(x0, y0); for (let d = from; d <= pos; d += 20) { const [x, y] = at(d); a.lineTo(x, y); }
      const [xe, ye] = at(pos); a.lineTo(xe, ye); a.stroke(); a.restore(); wp = pos;
      screen(c); c.drawImage(A, 0, 0, CW, CH);
      if (k < 1) { c.save(); c.translate(xe, ye); c.rotate(.15); const sw = Math.min(170, w * .8), sh = sw * .55; c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 14; c.fillStyle = '#e9c548'; c.beginPath(); c.roundRect(-sw / 2, -sh / 2, sw, sh, 12); c.fill(); c.shadowColor = 'transparent';
        c.fillStyle = 'rgba(150,110,20,.45)'; const q = rng(5); for (let i = 0; i < 26; i++) { c.beginPath(); c.arc((q() - .5) * sw * .85, (q() - .5) * sh * .75, 1.5 + q() * 3, 0, 7); c.fill(); } c.restore(); }
    }
  };
};

MED.glass = () => {
  let arch, pieces = [], lead = 0, filled = 0;
  const archPath = c => { const { x0, x1, top, bot } = arch, R = (x1 - x0) / 2, cy = top + R; c.beginPath(); c.moveTo(x0, bot); c.lineTo(x0, cy); c.arc(x0 + R, cy, R, Math.PI, 0); c.lineTo(x1, bot); c.closePath(); };
  return {
    full: 2600, quick: 1000, exitDur: 700,
    init(c) {
      arch = isD() ? { x0: CW * .2, x1: CW * .96, top: 70, bot: CH + 10 } : { x0: 14, x1: CW - 14, top: 58, bot: CH + 10 };
      fillAll(c, '#2a2622'); screen(c); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1.5; c.beginPath();
      for (let y = 0, k = 0; y < CH; y += 46, k++) { line(c, 0, y, CW, y); for (let x = (k % 2) * 55; x < CW; x += 110) line(c, x, y, x, y + 46); } c.stroke();
      archPath(c); c.lineWidth = isD() ? 26 : 14; c.strokeStyle = '#3a342d'; c.stroke(); c.lineWidth = 2; c.strokeStyle = 'rgba(255,240,220,.12)'; c.stroke();
      c.save(); archPath(c); c.clip(); c.fillStyle = '#0c0a0c'; c.fillRect(0, 0, CW, CH); c.restore();
      setCam('glass');
      const st = isD() ? 95 : 85, r = rng(71), pts = [], T = foliage(geo.trees, 14, 73), vx0 = ix(0), vy0 = iy(0), vx1 = ix(CW), vy1 = iy(CH);
      for (let y = vy0 - st; y < vy1 + st; y += st) { const row = []; for (let x = vx0 - st; x < vx1 + st; x += st) row.push([x + (r() - .5) * st * .7, y + (r() - .5) * st * .7]); pts.push(row); }
      const SKY = ['#1f3f8f', '#2a5cb5', '#14306e', '#3a77c4', '#22497f'], CL = ['#f2c14e', '#e8a33a', '#f6d77d'], TR = ['#1f6b3d', '#2c8a4e', '#15502e', '#3d9a5a'];
      const pip = (P2, x, y) => { let k = false; for (let i = 0, j = P2.length - 1; i < P2.length; j = i++) { const [xi, yi] = P2[i], [xj, yj] = P2[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) k = !k; } return k; };
      const bg = [];
      for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < pts[i].length - 1; k++) { const a = pts[i][k], b = pts[i][k + 1], d = pts[i + 1][k], e = pts[i + 1][k + 1];
        for (const tri of [[a, b, e], [a, e, d]]) { const mx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3, my = (tri[0][1] + tri[1][1] + tri[2][1]) / 3, set = pip(T, mx, my) ? TR : pip(geo.cloud, mx, my) ? CL : SKY; bg.push([tri, set[(r() * set.length) | 0], 3]); } }
      for (let i = bg.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [bg[i], bg[j]] = [bg[j], bg[i]]; }
      const ps = posts(), REDS = ['#c4161c', '#e0262b', '#a50f1f', '#d9342b'], br = [];
      for (let i = 0; i < ps.length - 1; i++) { const a = ps[i], b = ps[i + 1];
        br.push([[[a, ly(geo.rail, a)], [b, ly(geo.rail, b)], [b, ly(geo.gTop, b)], [a, ly(geo.gTop, a)]], i % 2 ? '#f6e3a1' : '#efd27a', 3]);
        br.push([[[a, ly(geo.gTop, a)], [b, ly(geo.gTop, b)], [b, ly(geo.gBot, b)], [a, ly(geo.gBot, a)]], REDS[i % 4], 3]); }
      for (const l of geo.legs) br.push([legPoly(l), '#b3141d', 3]);
      pieces = bg.concat(br); lead = 0; filled = 0;
    },
    step(c, p) {
      screen(c); c.save(); archPath(c); c.clip(); setCam('glass'); view(c); c.lineJoin = 'round'; c.strokeStyle = '#141210';
      const nl = Math.floor(clamp(p / .3) * pieces.length), nf = Math.floor(clamp((p - .25) / .72) * pieces.length);
      for (; lead < nl; lead++) { poly(c, pieces[lead][0]); c.lineWidth = u(2.4); c.strokeStyle = 'rgba(200,190,170,.35)'; c.stroke(); }
      for (; filled < nf; filled++) { const [pp, col] = pieces[filled]; poly(c, pp); c.fillStyle = col; c.fill(); c.lineWidth = u(3); c.strokeStyle = '#141210'; c.stroke(); }
      if (p >= 1 && !this.r) { this.r = 1; c.lineWidth = u(5); c.beginPath(); line(c, geo.x0, ly(geo.rail, geo.x0), geo.x1, ly(geo.rail, geo.x1)); c.stroke(); }
      c.restore();
    },
    overlay(c, now, p, ptr) {
      if (p < .3) return; const x = ptr.in ? ptr.x : CW * (.55 + .25 * Math.sin(now / 3200)), y = ptr.in ? ptr.y : CH * (.32 + .08 * Math.cos(now / 4100));
      screen(c); c.save(); archPath(c); c.clip(); c.globalCompositeOperation = 'screen'; const R = Math.max(CW, CH) * .42, g = c.createRadialGradient(x, y, 0, x, y, R);
      g.addColorStop(0, `rgba(255,236,190,${.55 * clamp((p - .3) / .4)})`); g.addColorStop(.35, 'rgba(255,200,140,.16)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, CW, CH); c.restore();
    },
    exit(c, k, A) { screen(c); c.drawImage(A, 0, 0, CW, CH); const g = c.createLinearGradient(0, 0, 0, CH); const e = easeIO(k);
      g.addColorStop(0, `rgba(8,6,10,${Math.min(1, e * 1.6)})`); g.addColorStop(1, `rgba(8,6,10,${e})`); c.fillStyle = g; c.fillRect(0, 0, CW, CH); }
  };
};

MED.paper = () => {
  const MG = 48; let L = [];
  const mkM = () => { const c = document.createElement('canvas'); c.width = Math.round((CW + MG * 2) * DPR); c.height = Math.round((CH + MG * 2) * DPR); return c; };
  const vw = c => c.setTransform(S * DPR, 0, 0, S * DPR, (OX + MG) * DPR, (OY + MG) * DPR);
  const sh = (c, blur, oy) => { c.shadowColor = 'rgba(60,25,10,.34)'; c.shadowBlur = blur * DPR; c.shadowOffsetY = oy * DPR; c.shadowOffsetX = oy * .4 * DPR; };
  const backOut = t => { const s = 1.7; return 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2); };
  return {
    full: 2400, quick: 1000, exitDur: 750,
    init(c) {
      screen(c); const g = c.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, '#f6d7b3'); g.addColorStop(1, '#efb486'); c.fillStyle = g; c.fillRect(0, 0, CW, CH); grain(c, '#ffffff', .18);
      setCam('paper'); L = [0, 1, 2].map(() => mkM());
      let x = L[0].getContext('2d'); vw(x); sh(x, 14, 5); poly(x, geo.cloud); x.fillStyle = '#fff2df'; x.fill();
      const back = foliage(geo.trees.map(([a, b]) => [a, b - (b < geo.H - 2 ? (isD() ? 70 : 90) : 0)]), 34, 21);
      poly(x, back); x.fillStyle = '#5f8f78'; x.fill();
      x = L[1].getContext('2d'); vw(x); sh(x, 10, 4); x.fillStyle = '#93281f'; poly(x, band(geo.gBot, geo.und)); x.fill();
      x.fillStyle = '#da3d2d'; for (const l of geo.legs) { poly(x, legPoly([l[0], l[1], l[2], l[3] + 120, l[4]])); x.fill(); }
      x.strokeStyle = '#93281f'; x.lineWidth = u(2.4); x.beginPath(); for (const b of geo.braces) line(x, ...b); x.stroke();
      sh(x, 12, 5); poly(x, band(geo.gTop, geo.gBot)); x.fillStyle = '#da3d2d'; x.fill(); poly(x, band(geo.rail, geo.gTop)); x.fillStyle = 'rgba(255,242,223,.75)'; x.fill();
      x.strokeStyle = '#da3d2d'; x.lineWidth = u(5); x.beginPath(); line(x, geo.x0, ly(geo.rail, geo.x0), geo.x1, ly(geo.rail, geo.x1)); x.stroke(); x.lineWidth = u(3); x.beginPath(); for (const p of posts()) line(x, p, ly(geo.rail, p), p, ly(geo.gTop, p)); x.stroke();
      x = L[2].getContext('2d'); vw(x); sh(x, 18, 7); const T = foliage(geo.trees, 28, 23); poly(x, T); x.fillStyle = '#24453a'; x.fill();
    },
    step() {},
    overlay(c, now, p, ptr) {
      const mx = ptr.in ? ptr.x / CW - .5 : .18 * Math.sin(now / 2600), my = ptr.in ? ptr.y / CH - .5 : .1 * Math.cos(now / 3300);
      screen(c);
      L.forEach((l, i) => { const k = clamp((p - (.05 + i * .25)) / .4); if (!k) return; const e = backOut(k), d = [.25, .6, 1][i];
        c.save(); c.globalAlpha = Math.min(1, k * 3); c.drawImage(l, -MG - mx * 40 * d, -MG + Math.abs(my) * 26 * d - (1 - e) * CH * .35, CW + MG * 2, CH + MG * 2); c.restore(); });
    },
    exit(c, k, A) {
      screen(c); c.globalAlpha = 1 - clamp((k - .5) / .5); c.drawImage(A, 0, 0, CW, CH); c.globalAlpha = 1;
      for (let i = 2; i >= 0; i--) { const q = clamp(k * 1.7 - (2 - i) * .3); if (q >= 1) continue; c.drawImage(L[i], -MG, -MG - easeIO(q) * (CH + MG * 2) * 1.1, CW + MG * 2, CH + MG * 2); }
    }
  };
};


/* ===== batch 3 ===== */
function maskAt(cw, ch) {
  const w = Math.ceil(CW / cw) + 1, h = Math.ceil(CH / ch) + 1, m = document.createElement('canvas'); m.width = w; m.height = h; const mc = m.getContext('2d');
  mc.setTransform(S / cw, 0, 0, S / ch, OX / cw, OY / ch);
  poly(mc, foliage(geo.trees, 20, 31)); mc.fillStyle = '#00ff00'; mc.fill();
  poly(mc, geo.cloud); mc.fillStyle = '#0000ff'; mc.fill();
  mc.globalCompositeOperation = 'lighter'; mc.fillStyle = mc.strokeStyle = '#ff0000';
  poly(mc, band(geo.gTop, geo.gBot)); mc.fill(); for (const l of geo.legs) { poly(mc, legPoly(l)); mc.fill(); }
  mc.lineWidth = u(5); mc.beginPath(); line(mc, geo.x0, ly(geo.rail, geo.x0), geo.x1, ly(geo.rail, geo.x1)); for (const x of posts()) line(mc, x, ly(geo.rail, x), x, ly(geo.gTop, x)); mc.stroke();
  mc.lineWidth = u(2.6); mc.beginPath(); for (const b of geo.braces) line(mc, ...b); mc.stroke();
  mc.fillStyle = '#800000'; poly(mc, band(geo.gBot, geo.und)); mc.fill();
  return { d: mc.getImageData(0, 0, w, h).data, w, h };
}
const backOut = (t, s = 1.5) => 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);

MED.print = () => {
  const INK = '#1c1813', PAPER = '#ebe1cb', RED = '#cf3a2c'; let K, Rd, box, x1 = 0, x2 = 0;
  const key = k => {
    k.save(); screen(k); k.beginPath(); k.rect(...box); k.clip(); setCam('print'); view(k); const r = rng(11);
    k.strokeStyle = INK; k.lineCap = 'round';
    for (let y = iy(box[1]) + u(8); y < geo.H; y += u(7)) { const q = clamp((y + 300) / (geo.H * .9)); k.lineWidth = u(.6 + 3 * (1 - q)); k.beginPath();
      for (let x = -100; x < geo.W + 100; x += 18) { const yy = y + u(1.6) * Math.sin(x * .013 + y) + u(.8) * (r() - .5); x === -100 ? k.moveTo(x, yy) : k.lineTo(x, yy); } k.stroke(); }
    poly(k, geo.cloud); k.fillStyle = PAPER; k.fill(); k.lineWidth = u(2); k.stroke();
    k.lineWidth = u(2.2); k.beginPath();
    for (const L of [geo.rail, geo.gTop, geo.gBot, geo.und]) line(k, geo.x0, ly(L, geo.x0), geo.x1, ly(L, geo.x1));
    for (const x of posts()) line(k, x, ly(geo.rail, x), x, ly(geo.gTop, x));
    for (const l of geo.legs) { const q = legPoly(l); line(k, q[0][0], q[0][1], q[3][0], q[3][1]); line(k, q[1][0], q[1][1], q[2][0], q[2][1]); }
    k.stroke(); k.lineWidth = u(1.6); k.beginPath(); for (const b of geo.braces) line(k, ...b); k.stroke();
    k.save(); poly(k, band(geo.gBot, geo.und)); k.clip(); k.lineWidth = u(1.4); k.beginPath(); for (let x = geo.x0; x < geo.x1; x += 7) line(k, x, ly(geo.gBot, x), x + 30, ly(geo.und, x + 30) + 10); k.stroke(); k.restore();
    const T = foliage(geo.trees, 26, 13); poly(k, T); k.fillStyle = INK; k.fill();
    k.save(); poly(k, T); k.clip(); k.strokeStyle = PAPER; k.lineWidth = u(1.4); const yq = iy(CH * .7);
    k.beginPath(); for (let i = 0; i < 1400; i++) { const x = r() * geo.W, y = r() * geo.H; if (y > yq && r() < .8) continue; const l = u(5 + r() * 9); line(k, x, y, x - l * .45, y + l); } k.stroke(); k.restore();
    k.restore();
  };
  const red = k => {
    k.save(); screen(k); k.beginPath(); k.rect(...box); k.clip(); setCam('print'); view(k); k.translate(u(3), u(-2));
    k.fillStyle = RED; poly(k, band(geo.gTop, geo.gBot)); k.fill(); for (const l of geo.legs) { poly(k, legPoly(l)); k.fill(); }
    k.strokeStyle = RED; k.lineWidth = u(3); k.beginPath(); line(k, geo.x0, ly(geo.rail, geo.x0), geo.x1, ly(geo.rail, geo.x1)); k.stroke(); k.restore();
  };
  return {
    full: 2400, quick: 950, exitDur: 700,
    init(c) {
      const m = isD() ? 44 : 14, mt = isD() ? 78 : 64; box = [m, mt, CW - 2 * m, CH - mt - m];
      fillAll(c, '#2b2724'); screen(c); c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 24; c.shadowOffsetY = 6; c.fillStyle = PAPER; c.fillRect(...box); c.restore();
      c.save(); c.beginPath(); c.rect(...box); c.clip(); grain(c, '#b9ad92', .3); c.restore();
      K = mk(); key(K.getContext('2d')); Rd = mk(); red(Rd.getContext('2d')); x1 = x2 = box[0];
    },
    step(c, p) {
      const n1 = box[0] + box[2] * easeIO(clamp(p / .55)), n2 = box[0] + box[2] * easeIO(clamp((p - .55) / .45)); screen(c);
      if (n1 > x1) { c.save(); c.beginPath(); c.rect(x1, 0, n1 - x1 + .5, CH); c.clip(); c.globalAlpha = .94; c.drawImage(K, 0, 0, CW, CH); c.restore(); x1 = n1; }
      if (n2 > x2) { c.save(); c.beginPath(); c.rect(x2, 0, n2 - x2 + .5, CH); c.clip(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = .9; c.drawImage(Rd, 0, 0, CW, CH); c.restore(); x2 = n2; }
    },
    drag(c, a, b) { screen(c); c.save(); c.beginPath(); c.rect(...box); c.clip(); c.globalCompositeOperation = 'multiply'; c.strokeStyle = 'rgba(28,24,19,.1)'; c.lineCap = 'round'; c.lineWidth = 44; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.restore(); },
    overlay(c, now, p) {
      if (p >= 1) return; const x = p < .55 ? x1 : x2, col = p < .55 ? INK : RED; screen(c);
      const g = c.createLinearGradient(x - 14, 0, x + 14, 0); g.addColorStop(0, '#2a2622'); g.addColorStop(.5, col); g.addColorStop(1, '#0d0b09');
      c.fillStyle = g; c.fillRect(x - 14, box[1] - 10, 28, box[3] + 20); c.fillStyle = '#6b5a45'; c.fillRect(x + 14, CH * .5 - 4, 46, 8);
    },
    exit(c, k, A) { screen(c); const e = easeIO(k); c.save(); c.translate(e * CW * 1.15, e * CH * .1); c.rotate(e * .12); c.drawImage(A, 0, 0, CW, CH); c.restore(); }
  };
};

MED.thermal = () => {
  let B, edge = 0, heat = [];
  return {
    full: 2200, quick: 900, exitDur: 600,
    init(c) {
      screen(c); const g = c.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, '#0b0630'); g.addColorStop(1, '#1d0a45'); c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      B = mk(); const b = B.getContext('2d'); screen(b); b.fillStyle = g; b.fillRect(0, 0, CW, CH); setCam('thermal'); view(b);
      poly(b, geo.cloud); b.fillStyle = 'rgba(70,30,130,.55)'; b.fill();
      const hot = (blur, col, f) => { b.save(); b.shadowColor = col; b.shadowBlur = blur * DPR; f(); b.restore(); };
      const hg = b.createLinearGradient(0, isD() ? 0 : 200, 0, geo.H); hg.addColorStop(0, '#fff6b0'); hg.addColorStop(.35, '#ffc12e'); hg.addColorStop(.7, '#ff5a1a'); hg.addColorStop(1, '#c2125a');
      hot(40, '#ff4a00', () => { b.fillStyle = '#d8361f'; poly(b, band(geo.gBot, geo.und)); b.fill(); b.fillStyle = hg; poly(b, band(geo.gTop, geo.gBot)); b.fill(); for (const l of geo.legs) { poly(b, legPoly(l)); b.fill(); }
        b.strokeStyle = hg; b.lineWidth = u(4); b.beginPath(); line(b, geo.x0, ly(geo.rail, geo.x0), geo.x1, ly(geo.rail, geo.x1)); for (const x of posts()) line(b, x, ly(geo.rail, x), x, ly(geo.gTop, x)); b.stroke();
        b.lineWidth = u(2.4); b.beginPath(); for (const br of geo.braces) line(b, ...br); b.stroke(); });
      const T = foliage(geo.trees, 24, 95), tg = b.createLinearGradient(0, geo.H * .4, 0, geo.H); tg.addColorStop(0, '#9b2a8a'); tg.addColorStop(1, '#3a0f62');
      hot(30, '#b5308f', () => { poly(b, T); b.fillStyle = tg; b.fill(); });
      grain(b, '#ffffff', .06); edge = CH; heat = [];
    },
    step(c, p) { const ne = CH * (1 - easeO(p)) - 2; if (ne < edge) { screen(c); c.save(); c.beginPath(); c.rect(0, Math.max(0, ne), CW, edge - Math.max(0, ne) + 1); c.clip(); c.drawImage(B, 0, 0, CW, CH); c.restore(); edge = ne; } },
    drag(c, a, b) { const l = heat[heat.length - 1]; if (l && Math.hypot(b[0] - l.x, b[1] - l.y) < 10) return; heat.push({ x: b[0], y: b[1], t: performance.now() }); },
    overlay(c, now, p, ptr) {
      screen(c);
      if (p < 1 && edge > 0) { const g = c.createLinearGradient(0, edge - 30, 0, edge + 6); g.addColorStop(0, 'rgba(255,200,80,0)'); g.addColorStop(1, 'rgba(255,230,150,.55)'); c.fillStyle = g; c.fillRect(0, edge - 30, CW, 36); }
      if (!TOUCH && ptr.in && p >= 1) { const l = heat[heat.length - 1]; if (!l || Math.hypot(ptr.x - l.x, ptr.y - l.y) > 14) heat.push({ x: ptr.x, y: ptr.y, t: now }); }
      heat = heat.filter(h => now - h.t < 2600);
      c.save(); c.globalCompositeOperation = 'lighter';
      for (const h of heat) { const a = 1 - (now - h.t) / 2600, R = 44, g = c.createRadialGradient(h.x, h.y, 0, h.x, h.y, R); g.addColorStop(0, `rgba(255,235,140,${.5 * a})`); g.addColorStop(.45, `rgba(255,90,20,${.28 * a})`); g.addColorStop(1, 'rgba(120,20,80,0)'); c.fillStyle = g; c.fillRect(h.x - R, h.y - R, R * 2, R * 2); }
      c.restore();
      const pad = isD() ? 40 : 16, t = isD() ? 78 : 122, bt = CH - pad, L = 26; c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.5; c.beginPath();
      for (const [x, y, ax, ay] of [[pad, t, 1, 1], [CW - pad, t, -1, 1], [pad, bt, 1, -1], [CW - pad, bt, -1, -1]]) { c.moveTo(x, y + ay * L); c.lineTo(x, y); c.lineTo(x + ax * L, y); } c.stroke();
      if (Math.floor(now / 600) % 2) { c.fillStyle = '#ff3b3b'; c.beginPath(); c.arc(pad + 14, t + 22, 5, 0, 7); c.fill(); }
      c.fillStyle = 'rgba(255,255,255,.8)'; c.font = '12px SpaceMono, monospace'; c.fillText('REC', pad + 26, t + 26);
      const bx = CW - pad - 14, by = CH * .32, bh = CH * .3, g2 = c.createLinearGradient(0, by, 0, by + bh); g2.addColorStop(0, '#fff6b0'); g2.addColorStop(.3, '#ffc12e'); g2.addColorStop(.6, '#ff5a1a'); g2.addColorStop(.8, '#9b2a8a'); g2.addColorStop(1, '#1d0a45');
      c.fillStyle = g2; c.fillRect(bx, by, 8, bh); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1; c.strokeRect(bx + .5, by + .5, 8, bh);
    },
    exit(c, k, A) { screen(c); c.drawImage(A, 0, 0, CW, CH); c.fillStyle = `rgba(6,3,24,${easeIO(k)})`; c.fillRect(0, 0, CW, CH); }
  };
};

MED.bauhaus = () => {
  let sun = [0, 0];
  const SH = () => {
    const [cx, cy] = centroid(geo.cloud), d = isD(), dx = geo.gTop[1][0] - geo.gTop[0][0], dy = geo.gTop[1][1] - geo.gTop[0][1], L = Math.hypot(dx, dy);
    return [
      { t: 0, e: [geo.W * .9, -geo.H * .2], f: c => { c.beginPath(); c.arc(cx + (d ? 120 : 60) + sun[0], cy - (d ? 120 : 140) + sun[1], d ? 260 : 190, 0, 7); c.fillStyle = '#f2b705'; c.fill(); } },
      { t: .12, e: [0, geo.H], f: c => { c.fillStyle = '#1d4e9e'; poly(c, geo.trees); c.fill(); } },
      { t: .26, e: [0, -geo.H * 1.3], f: c => { c.fillStyle = '#111'; for (const l of geo.legs) { poly(c, legPoly(l.map((v, i) => i === 4 ? v * 1.6 : v))); c.fill(); } } },
      { t: .4, e: [-dx / L * 1600, -dy / L * 1600], f: c => { c.fillStyle = '#d7262e'; poly(c, band(geo.gTop, geo.und)); c.fill(); } },
      { t: .54, e: [dx / L * 1600, dy / L * 1600], f: c => { c.strokeStyle = '#111'; c.lineWidth = u(6); c.beginPath(); line(c, geo.x0, ly(geo.rail, geo.x0), geo.x1, ly(geo.rail, geo.x1)); c.stroke(); c.lineWidth = u(3); c.beginPath(); for (const x of posts()) line(c, x, ly(geo.rail, x), x, ly(geo.gTop, x)); c.stroke(); } },
      { t: .66, e: [-geo.W, 0], scr: true, f: c => { const x = d ? CW * .5 : 20, y = d ? 92 : CH * .2, ts = d ? 56 : 40; c.fillStyle = '#111'; c.fillRect(x, y, d ? 120 : 70, 10); c.beginPath(); c.moveTo(x, y + 32); c.lineTo(x + ts, y + 32); c.lineTo(x, y + 32 + ts); c.closePath(); c.fillStyle = '#d7262e'; c.fill(); } }
    ];
  };
  const render = (c, kf, bg) => {
    if (bg > 0) { screen(c); c.globalAlpha = bg; c.fillStyle = '#ece3cf'; c.fillRect(0, 0, CW, CH); c.globalAlpha = 1; }
    for (const s of SH()) { const k = kf(s); if (k === null) continue; c.save(); if (s.scr) { screen(c); c.translate(s.e[0] * S * k, s.e[1] * S * k); } else { setCam('bauhaus'); view(c); c.translate(s.e[0] * k, s.e[1] * k); } s.f(c); c.restore(); }
  };
  return {
    full: 2200, quick: 950, exitDur: 650,
    init() { sun = [0, 0]; },
    step(c, p) { render(c, s => { const q = clamp((p - s.t) / .34); return q <= 0 ? null : 1 - backOut(q, 1.3); }, 1); },
    drag(c, a, b) { sun[0] += (b[0] - a[0]) / S; sun[1] += (b[1] - a[1]) / S; render(c, () => 0, 1); },
    overlay() {},
    exit(c, k) { const e = easeIO(k); render(c, () => e * 1.3, 1 - e); }
  };
};

MED.swiss = () => {
  let circ = [0, 0];
  const render = (c, p) => {
    const d = isD(), seg = (a, b) => clamp((p - a) / (b - a));
    fillAll(c, '#eeece5'); screen(c); c.strokeStyle = 'rgba(0,0,0,.13)'; c.lineWidth = 1; c.beginPath(); const g = seg(0, .22);
    for (let i = 1; i < 6; i++) { const x = Math.round(CW * i / 6) + .5; line(c, x, 0, x, CH * easeO(clamp(g * 1.5 - i * .1))); } c.stroke();
    setCam('swiss'); view(c); const [cx, cy] = centroid(geo.cloud), q1 = easeO(seg(.12, .42));
    if (q1) { c.beginPath(); c.arc(cx + (d ? 60 : 40) + circ[0], cy - (d ? 40 : 60) + circ[1], (d ? 330 : 250) * q1, 0, 7); c.fillStyle = '#1b1b1b'; c.fill(); }
    const dx = geo.gTop[1][0] - geo.gTop[0][0], dy = geo.gTop[1][1] - geo.gTop[0][1], L = Math.hypot(dx, dy), q2 = 1 - easeO(seg(.32, .58));
    if (q2 < 1) { c.save(); c.translate(dx / L * 1700 * q2, dy / L * 1700 * q2); poly(c, band(geo.gBot, geo.und)); c.fillStyle = '#1b1b1b'; c.fill(); c.fillStyle = '#e2261b'; poly(c, band(geo.gTop, geo.gBot)); c.fill(); c.restore(); }
    const q3 = 1 - easeO(seg(.46, .7));
    if (q3 < 1) { c.save(); c.translate(0, geo.H * q3); c.fillStyle = '#e2261b'; for (const l of geo.legs) { poly(c, legPoly(l)); c.fill(); } c.strokeStyle = '#eeece5'; c.lineWidth = u(1.1); c.beginPath(); for (const b of geo.braces) line(c, ...b); c.stroke(); c.restore(); }
    const q4 = seg(.56, .74);
    if (q4) { const xe = geo.x0 + (geo.x1 - geo.x0) * easeO(q4); c.strokeStyle = '#e2261b'; c.lineWidth = u(4); c.beginPath(); line(c, geo.x0, ly(geo.rail, geo.x0), xe, ly(geo.rail, xe)); c.stroke(); c.lineWidth = u(2); c.beginPath(); for (const x of posts()) if (x < xe) line(c, x, ly(geo.rail, x), x, ly(geo.gTop, x)); c.stroke(); }
    const q5 = 1 - easeO(seg(.62, .82));
    if (q5 < 1) { c.save(); c.translate(0, geo.H * .5 * q5); poly(c, foliage(geo.trees, 10, 9)); c.fillStyle = '#1b1b1b'; c.fill(); c.restore(); }
    const q6 = seg(.78, 1);
    if (q6) { screen(c); const tx = d ? Math.round(CW * 2 / 6) + 10 : 20, ty = d ? 170 : 150, fs = d ? 92 : 58, all = 'Pont Rouge', n = Math.ceil(q6 * all.length);
      const txt = col => { c.fillStyle = col; c.font = `800 ${fs}px Archivo`; c.fillText(all.slice(0, Math.min(4, n)), tx, ty); if (n > 5) c.fillText(all.slice(5, n), tx, ty + fs * .92);
        if (q6 >= 1) { c.font = '400 15px Archivo'; c.fillText('Ville Haute — Kirchberg', tx, ty + fs * .92 + 34); c.fillText('Luxembourg', tx, ty + fs * .92 + 54); } };
      txt('#1b1b1b');
      /* where the type crosses the black circle or the black trees it turns cream, so it always reads */
      for (const shape of [k => { k.arc(cx + (d ? 60 : 40) + circ[0], cy - (d ? 40 : 60) + circ[1], d ? 330 : 250, 0, 7); }, k => { const T = foliage(geo.trees, 10, 9); k.moveTo(T[0][0], T[0][1]); for (const q of T) k.lineTo(q[0], q[1]); k.closePath(); }]) {
        c.save(); setCam('swiss'); view(c); c.beginPath(); shape(c); c.clip(); screen(c); txt('#eeece5'); c.restore(); } }
  };
  return {
    full: 2300, quick: 950, exitDur: 650,
    init() { circ = [0, 0]; },
    step(c, p) { render(c, p); },
    drag(c, a, b) { circ[0] += (b[0] - a[0]) / S; circ[1] += (b[1] - a[1]) / S; render(c, 1); },
    overlay() {},
    exit(c, k, A) { screen(c); const n = 6, w = CW / n, e = easeIO(k); for (let i = 0; i < n; i++) c.drawImage(A, i * w * DPR, 0, w * DPR, CH * DPR, i * w, (i % 2 ? -1 : 1) * e * CH * 1.05, w, CH); }
  };
};

MED.spray = () => {
  const r = rng(301), segs = []; let drips = [], tip = null;
  setCam('spray');
  for (const s of strokes({ amp: 20, seed: 41 })) segs.push(s);
  for (let x = geo.x0; x < geo.x1; x += 5) segs.push([x, ly(geo.gTop, x) + 3, x + 6, ly(geo.gBot, x + 6) - 3, 'fill']);
  const T = foliage(geo.trees, 20, 41); for (let i = 0; i < T.length; i += 2) if (!T[i][2]) segs.push([T[i][0], T[i][1] + 4, T[i][0] - 6, T[i][1] + 40 + r() * 50, 'tfill']);
  const order = { tfill: 0, tree: 1, fill: 2, main: 3, post: 3, fine: 4 }; segs.sort((a, b) => order[a[4]] - order[b[4]]);
  const P = pen(segs, { tfill: .2, tree: .25, fill: .3, fine: .7 });
  const ST = { tfill: ['rgba(40,120,80,', 11, .28], tree: ['rgba(20,70,45,', 6, .4], fill: ['rgba(224,50,42,', 11, .34], main: ['rgba(18,18,18,', 5, .5], post: ['rgba(18,18,18,', 4, .45], fine: ['rgba(18,18,18,', 4, .4] };
  const puff = (c, x, y, col, R, a, n) => { for (let i = 0; i < n; i++) { const an = r() * 6.283, rr = R * Math.sqrt(-Math.log(r() + 1e-4)) * .45, s = .6 + r() * 1.3; c.fillStyle = col + (a * (.5 + r())) + ')'; c.fillRect(x + Math.cos(an) * rr, y + Math.sin(an) * rr, s, s); } c.fillStyle = col + (a * .6) + ')'; c.beginPath(); c.arc(x, y, R * .38, 0, 7); c.fill(); };
  const sprayLine = (c, a, b, kind) => { const [col, R, al] = ST[kind] || ST.main, L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, L / 3 | 0);
    for (let i = 1; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n; puff(c, x, y, col, R, al, 10); if ((kind === 'main' || kind === 'fill') && r() < .006) drips.push({ x, y, len: 20 + r() * 60, g: 0, col }); } };
  return {
    full: 2800, quick: 1000, exitDur: 850,
    init(c) { fillAll(c, '#b9b4aa'); grain(c, '#3e3b36', .3); grain(c, '#e8e4dc', .3); screen(c); c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 2; c.beginPath();
      for (let y = 0, k = 0; y < CH; y += 64, k++) { line(c, 0, y, CW, y); for (let x = (k % 2) * 80; x < CW; x += 160) line(c, x, y, x, y + 64); } c.stroke(); drips = []; },
    step(c, p) { setCam('spray'); screen(c); P.step(c, p, (c, a, b, cc, d, k) => sprayLine(c, [sx(a), sy(b)], [sx(cc), sy(d)], k)); tip = P.tip ? [sx(P.tip[0]), sy(P.tip[1])] : null; },
    tick(c) { screen(c); c.lineCap = 'round'; c.lineWidth = 2.2; for (const q of drips) { if (q.g >= q.len) continue; const ng = Math.min(q.len, q.g + 1.4); c.strokeStyle = q.col + '.8)'; c.beginPath(); c.moveTo(q.x, q.y + q.g); c.lineTo(q.x, q.y + ng); c.stroke(); q.g = ng; } },
    drag(c, a, b) { screen(c); sprayLine(c, a, b, 'fill'); sprayLine(c, a, b, 'fill'); },
    overlay(c, now, p, ptr) {
      const at = p < 1 ? tip : (ptr.in && !TOUCH ? [ptr.x, ptr.y] : null); if (!at) return;
      screen(c); c.save(); c.translate(at[0] + 26, at[1] - 30); c.rotate(.5); c.fillStyle = '#c9c9c9'; c.fillRect(-11, -8, 22, 52); c.fillStyle = '#e0322a'; c.fillRect(-11, 10, 22, 24); c.fillStyle = '#222'; c.fillRect(-5, -16, 10, 9); c.restore();
    },
    exit(c, k, A) {
      const cols = isD() ? 6 : 3, w = CW / cols, cov = clamp(k / .65), a = A.getContext('2d'); screen(a); a.fillStyle = '#a19d95';
      for (let i = 0; i < cols; i++) { const q = clamp(cov * cols - i); if (q) a.fillRect(i * w - 1, 0, w + 2, CH * q); }
      screen(c); c.globalAlpha = 1 - clamp((k - .65) / .35); c.drawImage(A, 0, 0, CW, CH); c.globalAlpha = 1;
      if (k < .65) { const i = Math.min(cols - 1, Math.floor(cov * cols)), q = clamp(cov * cols - i); c.fillStyle = '#4a4540'; c.fillRect(i * w, CH * q - 14, w, 28); c.fillStyle = '#333'; c.fillRect(i * w + w / 2 - 3, CH * q + 14, 6, 90); }
    }
  };
};

MED.stitch = () => {
  let hoop, cs, cells = [], done = 0, needle = null, last = null, ex = 0;
  const inH = (x, y) => Math.hypot(x - hoop[0], y - hoop[1]) < hoop[2] - 6;
  const X_ = (c, x, y, col) => { const a = 1.4, b = cs - 1.4; c.lineCap = 'round'; c.lineWidth = cs * .3;
    c.strokeStyle = 'rgba(0,0,0,.18)'; c.beginPath(); line(c, x + a + .6, y + a + .8, x + b + .6, y + b + .8); line(c, x + b + .6, y + a + .8, x + a + .6, y + b + .8); c.stroke();
    c.strokeStyle = col; c.beginPath(); line(c, x + a, y + a, x + b, y + b); c.stroke(); c.beginPath(); line(c, x + b, y + a, x + a, y + b); c.stroke(); };
  return {
    full: 2800, quick: 1000, exitDur: 800,
    init(c) {
      setCam('stitch'); cs = isD() ? 9 : 8; hoop = isD() ? [CW * .6, CH * .53, Math.min(CH * .46, CW * .38)] : [CW / 2, CH * .5, CW * .46];
      fillAll(c, '#3a332e'); grain(c, '#1e1a17', .5);
      screen(c); c.save(); c.beginPath(); c.arc(hoop[0], hoop[1], hoop[2], 0, 7); c.clip(); c.fillStyle = '#f3ede0'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(90,70,50,.16)'; for (let y = 0; y < CH; y += cs) for (let x = 0; x < CW; x += cs) c.fillRect(x, y, 1.2, 1.2); c.restore();
      c.lineWidth = isD() ? 16 : 12; c.strokeStyle = '#c8a274'; c.beginPath(); c.arc(hoop[0], hoop[1], hoop[2] + 6, 0, 7); c.stroke(); c.lineWidth = 2; c.strokeStyle = 'rgba(255,240,210,.5)'; c.beginPath(); c.arc(hoop[0], hoop[1], hoop[2] + 1, 0, 7); c.stroke();
      c.fillStyle = '#9a7a52'; c.fillRect(hoop[0] - 9, hoop[1] - hoop[2] - 24, 18, 22); c.fillStyle = '#d8d2c6'; c.fillRect(hoop[0] - 4, hoop[1] - hoop[2] - 34, 8, 12);
      const { d, w, h } = maskAt(cs, cs), g = [[], [], [], []];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const px = x * cs, py = y * cs; if (!inH(px + cs / 2, py + cs / 2)) continue; const p = (y * w + x) * 4, R = d[p], G2 = d[p + 1], B = d[p + 2];
        if (R > 150) g[3].push([px, py, (x + y) % 5 ? '#c8322a' : '#b02a24']); else if (R > 50) g[2].push([px, py, '#7e2420']);
        else if (G2 > 120) g[0].push([px, py, y / h > .75 ? '#2f6b45' : (x * 7 + y) % 3 ? '#3f7d52' : '#4f9363']); else if (B > 120 && (x + y) % 2 === 0) g[1].push([px, py, '#ecd3a6']); }
      cells = g.flat(); done = 0; last = null; ex = 0;
    },
    step(c, p) { screen(c); const n = Math.floor(easeIO(p) * cells.length); for (; done < n; done++) X_(c, ...cells[done]); needle = done && p < 1 ? cells[done - 1] : null; },
    drag(c, a, b) { screen(c); const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, L / cs | 0);
      for (let i = 0; i <= n; i++) { const x = Math.floor((a[0] + (b[0] - a[0]) * i / n) / cs) * cs, y = Math.floor((a[1] + (b[1] - a[1]) * i / n) / cs) * cs, k = x + ',' + y; if (k === last || !inH(x + cs / 2, y + cs / 2)) continue; last = k; X_(c, x, y, '#1f4fa0'); } },
    overlay(c) { if (!needle) return; screen(c); const x = needle[0] + cs, y = needle[1]; c.strokeStyle = '#bdbdbd'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 26, y - 40); c.stroke();
      c.strokeStyle = needle[2]; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x + 24, y - 37); c.quadraticCurveTo(x + 70, y - 90, x + 40, y - 150); c.stroke(); },
    exit(c, k, A) { const a = A.getContext('2d'), n = Math.floor(easeIO(clamp(k / .8)) * cells.length); screen(a); a.fillStyle = '#f3ede0';
      for (let i = ex; i < n; i++) { const [x, y] = cells[(i * 7919) % cells.length]; a.fillRect(x, y, cs, cs); } ex = n;
      screen(c); c.globalAlpha = 1 - clamp((k - .8) / .2); c.drawImage(A, 0, 0, CW, CH); c.globalAlpha = 1; }
  };
};

MED.contour = () => {
  let lv = [], drawn = 0, red = false, lastDot = null; const LV = 26, gsz = 6;
  return {
    full: 2600, quick: 1000, exitDur: 700,
    init(c) {
      setCam('contour'); fillAll(c, '#f1ebda'); grain(c, '#b8a98a', .25); screen(c);
      c.strokeStyle = 'rgba(60,110,160,.12)'; c.lineWidth = 1; c.beginPath(); for (let x = 0; x < CW; x += 120) line(c, x + .5, 0, x + .5, CH); for (let y = 0; y < CH; y += 120) line(c, 0, y + .5, CW, y + .5); c.stroke();
      view(c); poly(c, foliage(geo.trees, 20, 31)); c.fillStyle = 'rgba(110,150,95,.2)'; c.fill(); screen(c);
      const nx = isD() ? CW - 70 : 34, ny = isD() ? 190 : 150; c.fillStyle = '#4a3524'; c.beginPath(); c.moveTo(nx, ny - 22); c.lineTo(nx + 8, ny + 4); c.lineTo(nx, ny - 2); c.lineTo(nx - 8, ny + 4); c.closePath(); c.fill(); c.font = '600 12px Archivo'; c.textAlign = 'center'; c.fillText('N', nx, ny - 28); c.textAlign = 'left';
      const { d, w, h } = maskAt(gsz, gsz), D = new Float32Array(w * h);
      for (let i = 0; i < w * h; i++) D[i] = d[i * 4] > 120 ? 0 : 1e9;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; let v = D[i]; if (x) v = Math.min(v, D[i - 1] + 1); if (y) v = Math.min(v, D[i - w] + 1); if (x && y) v = Math.min(v, D[i - w - 1] + 1.414); if (y && x < w - 1) v = Math.min(v, D[i - w + 1] + 1.414); D[i] = v; }
      for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const i = y * w + x; let v = D[i]; if (x < w - 1) v = Math.min(v, D[i + 1] + 1); if (y < h - 1) v = Math.min(v, D[i + w] + 1); if (x < w - 1 && y < h - 1) v = Math.min(v, D[i + w + 1] + 1.414); if (y < h - 1 && x) v = Math.min(v, D[i + w - 1] + 1.414); D[i] = v; }
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) D[y * w + x] += 2.2 * Math.sin(x * .09) * Math.cos(y * .07) + 1.4 * Math.sin((x + y) * .05);
      lv = [];
      for (let Lv = 1; Lv <= LV; Lv++) { const t = Lv * 3, segs = [], ip = (v1, v2) => (t - v1) / (v2 - v1);
        for (let y = 0; y < h - 1; y++) for (let x = 0; x < w - 1; x++) {
          const a = D[y * w + x], b = D[y * w + x + 1], cc = D[(y + 1) * w + x + 1], dd = D[(y + 1) * w + x], E = [];
          if ((a > t) !== (b > t)) E.push([x + ip(a, b), y]); if ((b > t) !== (cc > t)) E.push([x + 1, y + ip(b, cc)]);
          if ((dd > t) !== (cc > t)) E.push([x + ip(dd, cc), y + 1]); if ((a > t) !== (dd > t)) E.push([x, y + ip(a, dd)]);
          if (E.length >= 2) segs.push([E[0][0] * gsz, E[0][1] * gsz, E[1][0] * gsz, E[1][1] * gsz]); if (E.length === 4) segs.push([E[2][0] * gsz, E[2][1] * gsz, E[3][0] * gsz, E[3][1] * gsz]);
        }
        lv.push(segs); }
      drawn = 0; red = false; lastDot = null;
    },
    step(c, p) {
      const n = Math.ceil(clamp(p / .85) * LV); screen(c); c.lineCap = 'round';
      for (; drawn < n; drawn++) { const major = (drawn + 1) % 5 === 0; c.strokeStyle = major ? 'rgba(120,75,40,.75)' : 'rgba(140,95,55,.45)'; c.lineWidth = major ? 1.5 : .8; c.beginPath(); for (const s of lv[drawn]) line(c, ...s); c.stroke(); }
      if (p >= .85 && !red) { red = true; setCam('contour'); view(c); c.fillStyle = '#c8322a'; poly(c, band(geo.gTop, geo.gBot)); c.fill(); c.fillStyle = '#8e2a24'; poly(c, band(geo.gBot, geo.und)); c.fill(); c.fillStyle = '#c8322a'; for (const l of geo.legs) { poly(c, legPoly(l)); c.fill(); }
        c.strokeStyle = '#c8322a'; c.lineWidth = u(2.4); c.beginPath(); line(c, geo.x0, ly(geo.rail, geo.x0), geo.x1, ly(geo.rail, geo.x1)); for (const x of posts()) line(c, x, ly(geo.rail, x), x, ly(geo.gTop, x)); c.stroke(); }
    },
    drag(c, a, b) { if (lastDot && Math.hypot(b[0] - lastDot[0], b[1] - lastDot[1]) < 11) return; lastDot = b; screen(c); c.fillStyle = '#c8322a'; c.beginPath(); c.arc(b[0], b[1], 2.4, 0, 7); c.fill(); },
    up() { lastDot = null; },
    overlay() {},
    exit(c, k, A) { screen(c); const n = 4, w = CW / n, e = easeIO(k), sw = w * (1 - e);
      for (let i = 0; i < n; i++) { c.drawImage(A, i * w * DPR, 0, w * DPR, CH * DPR, i * sw, 0, sw, CH); if (i % 2) { c.fillStyle = `rgba(60,40,20,${e * .35})`; c.fillRect(i * sw, 0, sw, CH); } } }
  };
};

MED.strings = () => {
  let nails = [], P, shown = 0, lastN = null;
  const near = (x, y) => { let bi = -1, bd = 36; nails.forEach(([nx, ny], i) => { const d = Math.hypot(nx - x, ny - y); if (d < bd) { bd = d; bi = i; } }); return bi; };
  return {
    full: 2800, quick: 1000, exitDur: 650,
    init(c) {
      setCam('strings'); fillAll(c, '#3b2a1e'); screen(c); const r = rng(401);
      for (let i = 0; i < 90; i++) { const y = r() * CH; c.strokeStyle = r() < .5 ? 'rgba(0,0,0,.16)' : 'rgba(255,220,180,.05)'; c.lineWidth = 1 + r() * 3; c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= CW; x += 40) c.lineTo(x, y + Math.sin(x * .004 + i) * 8); c.stroke(); }
      grain(c, '#000000', .2);
      const N = [], add = (x, y) => { N.push([sx(x), sy(y)]); return N.length - 1; }, threads = [];
      const along = (L, st) => { const out = []; for (let x = geo.x0; x <= geo.x1; x += st) out.push(add(x, ly(L, x))); return out; };
      const st = isD() ? 34 : 40, rl = along(geo.rail, st), gt = along(geo.gTop, st), gb = along(geo.gBot, st), un = along(geo.und, st), T = [];
      const th = (a, b, col) => threads.push([N[a][0], N[a][1], N[b][0], N[b][1], col]);
      for (let i = 0; i < gt.length - 2; i++) { th(gt[i], gb[i + 2], '#d63a2e'); th(gb[i], gt[i + 2], '#d63a2e'); }
      for (let i = 0; i < gb.length - 1; i++) th(gb[i], un[i + 1], '#8e2a24');
      for (let i = 0; i < rl.length - 1; i++) { th(rl[i], rl[i + 1], '#efe6d6'); th(rl[i], gt[i], '#efe6d6'); }
      for (const l of geo.legs) { const q = legPoly(l), n = Math.max(3, Math.round(Math.hypot(l[2] - l[0], l[3] - l[1]) / 50)), A1 = [], B1 = [];
        for (let i = 0; i <= n; i++) { A1.push(add(q[0][0] + (q[3][0] - q[0][0]) * i / n, q[0][1] + (q[3][1] - q[0][1]) * i / n)); B1.push(add(q[1][0] + (q[2][0] - q[1][0]) * i / n, q[1][1] + (q[2][1] - q[1][1]) * i / n)); }
        for (let i = 0; i < n; i++) { th(A1[i], B1[i + 1], '#d63a2e'); th(B1[i], A1[i + 1], '#d63a2e'); } }
      const F = foliage(geo.trees, 22, 3).filter(p => !p[2]); for (let i = 0; i < F.length; i += 6) T.push(add(F[i][0], F[i][1]));
      for (let i = 0; i < T.length - 1; i++) th(T[i], T[i + 1], '#a8d5b0');
      for (let i = 0; i < T.length - 8; i += 3) th(T[i], T[i + 8], 'rgba(168,213,176,.35)');
      nails = N.filter(([x, y]) => x > -20 && x < CW + 20 && y > -20 && y < CH + 20);
      P = pen(threads); shown = 0; lastN = null;
    },
    step(c, p) { screen(c); const nn = Math.floor(clamp(p / .25) * nails.length);
      for (; shown < nn; shown++) { const [x, y] = nails[shown]; c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.arc(x + 1, y + 1.5, 2.6, 0, 7); c.fill(); c.fillStyle = '#e4ddcf'; c.beginPath(); c.arc(x, y, 2.8, 0, 7); c.fill(); }
      if (p > .2) P.step(c, clamp((p - .2) / .8), (c, a, b, cc, d, col) => { c.strokeStyle = col; c.lineWidth = 1.5; c.beginPath(); c.moveTo(a, b); c.lineTo(cc, d); c.stroke(); }); },
    drag(c, a, b) { const bi = near(b[0], b[1]); if (bi < 0 || bi === lastN) return; if (lastN != null) { screen(c); c.strokeStyle = '#f0c75e'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(...nails[lastN]); c.lineTo(...nails[bi]); c.stroke(); } lastN = bi; },
    up() { lastN = null; },
    overlay(c, now, p, ptr) { if (p < 1 || !ptr.in) return; const bi = near(ptr.x, ptr.y); screen(c); c.strokeStyle = 'rgba(240,199,94,.9)'; c.lineWidth = 1.5;
      if (bi >= 0) { c.beginPath(); c.arc(...nails[bi], 7, 0, 7); c.stroke(); }
      if (ptr.drag && lastN != null) { c.beginPath(); c.moveTo(...nails[lastN]); c.lineTo(ptr.x, ptr.y); c.stroke(); } },
    exit(c, k, A) { screen(c); const e = easeIO(k); c.globalAlpha = 1 - e; c.drawImage(A, Math.sin(k * 60) * 4 * (1 - e), e * 50, CW, CH); c.globalAlpha = 1; }
  };
};

MED.shadow = () => {
  let Pp, Fr;
  const render = (c, p, lx, ly_) => {
    screen(c); c.fillStyle = '#e9c891'; c.fillRect(0, 0, CW, CH);
    const on = clamp(p / .3), fl = on < 1 ? [0, .6, .2, .9, .5, 1][(on * 6) | 0] : 1;
    const g = c.createRadialGradient(lx, ly_ - CH * .15, 0, lx, ly_ - CH * .15, Math.max(CW, CH) * .75); g.addColorStop(0, `rgba(255,244,214,${fl})`); g.addColorStop(.5, `rgba(250,214,150,${fl * .7})`); g.addColorStop(1, 'rgba(120,70,30,.6)'); c.fillStyle = g; c.fillRect(0, 0, CW, CH);
    const rise = (1 - easeO(clamp((p - .22) / .5))) * CH * .7, cx = CW / 2, cy = CH / 2, sc = 1 + (CH - ly_) / CH * .05, ox = (cx - lx) * .07, oy = (cy - ly_) * .04;
    c.save(); c.translate(cx + ox, cy + oy + rise); c.scale(sc, sc); c.translate(-cx, -cy);
    c.globalAlpha = .3 * fl; c.drawImage(Pp, -4, -3, CW, CH); c.drawImage(Pp, 4, 3, CW, CH); c.globalAlpha = .86 * Math.max(.25, fl); c.drawImage(Pp, 0, 0, CW, CH); c.restore(); c.globalAlpha = 1;
    c.drawImage(Fr, 0, 0, CW, CH);
  };
  const lampAt = (now, ptr) => ptr && ptr.in ? [ptr.x, ptr.y] : [CW * (.5 + .22 * Math.sin(now / 3000)), CH * .8];
  return {
    full: 2300, quick: 950, exitDur: 1000,
    init() {
      setCam('shadow'); Pp = mk(); let x = Pp.getContext('2d'); view(x); x.fillStyle = x.strokeStyle = '#1a120c';
      poly(x, band(geo.gTop, geo.und)); x.fill(); for (const l of geo.legs) { poly(x, legPoly(l)); x.fill(); }
      x.lineWidth = u(4); x.beginPath(); line(x, geo.x0, ly(geo.rail, geo.x0), geo.x1, ly(geo.rail, geo.x1)); for (const p of posts()) line(x, p, ly(geo.rail, p), p, ly(geo.gTop, p)); x.stroke();
      x.lineWidth = u(2.4); x.beginPath(); for (const b of geo.braces) line(x, ...b); x.stroke();
      poly(x, foliage(geo.trees, 24, 7)); x.fill();
      x.lineWidth = u(3); x.beginPath(); for (const f of [.3, .55, .8]) { const xx = geo.x0 + (geo.x1 - geo.x0) * f; line(x, xx, ly(geo.und, xx), xx - 40, geo.H + 400); } x.stroke();
      Fr = mk(); x = Fr.getContext('2d'); screen(x); const cw = isD() ? CW * .07 : 18;
      for (const side of [0, 1]) { const x0 = side ? CW - cw : 0, g = x.createLinearGradient(x0, 0, x0 + cw, 0); for (let i = 0; i <= 6; i++) g.addColorStop(i / 6, i % 2 ? '#5e0d14' : '#8f1822'); x.fillStyle = g; x.fillRect(x0, 0, cw, CH); }
      const vb = isD() ? 58 : 50; x.fillStyle = '#6e1119'; x.fillRect(0, 0, CW, vb); x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(0, vb, CW, 6);
      const sb = CH * .06; x.fillStyle = '#3b2616'; x.fillRect(0, CH - sb, CW, sb); x.fillStyle = 'rgba(255,220,170,.12)'; x.fillRect(0, CH - sb, CW, 2);
    },
    step(c, p) { const [lx, l2] = lampAt(performance.now()); render(c, p, lx, l2); },
    overlay(c, now, p, ptr) { if (p < 1) return; const [lx, l2] = lampAt(now, ptr); render(c, 1, lx, l2); },
    exit(c, k, A) { screen(c); if (k < .5) c.drawImage(A, 0, 0, CW, CH); const e = k < .5 ? easeIO(k / .5) : 1 - easeIO((k - .5) / .5), w = CW / 2 * e;
      for (const side of [0, 1]) { if (w < 1) continue; const x0 = side ? CW - w : 0, g = c.createLinearGradient(x0, 0, x0 + w, 0); for (let i = 0; i <= 10; i++) g.addColorStop(i / 10, i % 2 ? '#5e0d14' : '#8f1822'); c.fillStyle = g; c.fillRect(x0, 0, w, CH); } }
  };
};

MED.oneline = () => {
  let pts = [], P, tail = null, endPt = null;
  return {
    full: 3000, quick: 1100, exitDur: 700,
    init(c) {
      setCam('oneline'); fillAll(c, '#fbfaf7'); grain(c, '#d9d4c8', .15);
      const segs = strokes({ amp: 18, seed: 5 }).map(s => [[s[0], s[1]], [s[2], s[3]]]);
      let first = segs.reduce((b, s) => (s[0][0] < b[0][0] ? s : b), segs[0]); const used = new Set([first]); pts = [first[0], first[1]];
      while (used.size < segs.length) { const [px, py] = pts[pts.length - 1]; let best = null, bd = 1e18, rev = false;
        for (const s of segs) { if (used.has(s)) continue; const d0 = (s[0][0] - px) ** 2 + (s[0][1] - py) ** 2, d1 = (s[1][0] - px) ** 2 + (s[1][1] - py) ** 2; if (d0 < bd) { bd = d0; best = s; rev = false; } if (d1 < bd) { bd = d1; best = s; rev = true; } }
        used.add(best); const [a, b] = rev ? [best[1], best[0]] : best; pts.push(a, b); }
      const sg = []; for (let i = 0; i < pts.length - 1; i++) sg.push([pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], 'l']);
      P = pen(sg); tail = null; endPt = pts[pts.length - 1];
    },
    step(c, p) { setCam('oneline'); view(c); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#141414'; c.lineWidth = u(1.3);
      P.step(c, p, (c, a, b, cc, d) => { c.beginPath(); c.moveTo(a, b); c.lineTo(cc, d); c.stroke(); });
      if (p >= 1 && !tail) { tail = [sx(endPt[0]), sy(endPt[1])]; screen(c); c.fillStyle = '#e2261b'; c.beginPath(); c.arc(tail[0], tail[1], 4, 0, 7); c.fill(); } },
    drag(c, a, b) { screen(c); c.strokeStyle = '#141414'; c.lineWidth = 1.3; c.lineCap = 'round'; c.beginPath(); c.moveTo(...(tail || a)); c.lineTo(b[0], b[1]); c.stroke(); tail = b; },
    overlay(c, now, p) { if (p >= 1 || !P.tip) return; setCam('oneline'); screen(c); c.fillStyle = '#141414'; c.beginPath(); c.arc(sx(P.tip[0]), sy(P.tip[1]), 2.6, 0, 7); c.fill(); },
    exit(c, k) { screen(c); c.globalAlpha = 1 - easeIO(k); c.fillStyle = '#fbfaf7'; c.fillRect(0, 0, CW, CH); c.globalAlpha = 1;
      setCam('oneline'); view(c); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#141414'; c.lineWidth = u(1.3);
      const s = Math.min(pts.length - 2, Math.floor(easeIO(k) * (pts.length - 1))); c.beginPath(); c.moveTo(...pts[s]); for (let i = s + 1; i < pts.length; i++) c.lineTo(...pts[i]); c.stroke(); }
  };
};

MED.emboss = () => {
  let Pp, Mh, Ms, Mt, Fo;
  const tint = (src, col) => { const t = mk(), x = t.getContext('2d'); x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, t.width, t.height); return t; };
  const render = (c, depth, lx, l2, foil) => {
    screen(c); c.drawImage(Pp, 0, 0, CW, CH);
    let vx = lx - CW / 2, vy = l2 - CH / 2; const L = Math.hypot(vx, vy) || 1; vx /= L; vy /= L;
    c.globalAlpha = .55; c.drawImage(Ms, -vx * depth, -vy * depth, CW, CH); c.globalAlpha = .95; c.drawImage(Mh, vx * depth, vy * depth, CW, CH); c.globalAlpha = 1; c.drawImage(Mt, 0, 0, CW, CH);
    if (foil) { c.globalAlpha = foil; c.drawImage(Fo, 0, 0, CW, CH); c.globalAlpha = 1; }
    const g = c.createRadialGradient(lx, l2, 0, lx, l2, Math.max(CW, CH) * .6); g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(0,0,0,.07)'); c.fillStyle = g; c.fillRect(0, 0, CW, CH);
  };
  const lampAt = (now, ptr) => ptr && ptr.in ? [ptr.x, ptr.y] : [CW * (.5 + .4 * Math.cos(now / 2600)), CH * (.3 + .25 * Math.sin(now / 2600))];
  return {
    full: 2000, quick: 900, exitDur: 600,
    init() {
      setCam('emboss'); Pp = mk(); let x = Pp.getContext('2d'); fillAll(x, '#f3f1ec'); grain(x, '#cfc9bd', .35);
      const M = mk(); x = M.getContext('2d'); view(x); x.fillStyle = x.strokeStyle = '#000';
      poly(x, band(geo.gTop, geo.und)); x.fill(); for (const l of geo.legs) { poly(x, legPoly(l)); x.fill(); }
      x.lineWidth = u(4); x.beginPath(); line(x, geo.x0, ly(geo.rail, geo.x0), geo.x1, ly(geo.rail, geo.x1)); for (const p of posts()) line(x, p, ly(geo.rail, p), p, ly(geo.gTop, p)); x.stroke();
      x.lineWidth = u(2.4); x.beginPath(); for (const b of geo.braces) line(x, ...b); x.stroke();
      poly(x, foliage(geo.trees, 22, 3)); x.fill();
      Mh = tint(M, '#ffffff'); Ms = tint(M, '#6f695d'); Mt = tint(M, '#f6f4ef');
      Fo = mk(); x = Fo.getContext('2d'); view(x); const fg = x.createLinearGradient(geo.x0, 0, geo.x1, 0); fg.addColorStop(0, '#9e1d16'); fg.addColorStop(.5, '#ff6a4d'); fg.addColorStop(1, '#b3241b');
      x.strokeStyle = fg; x.lineWidth = u(4); x.lineCap = 'round'; x.beginPath(); line(x, geo.x0, ly(geo.rail, geo.x0), geo.x1, ly(geo.rail, geo.x1)); x.stroke();
    },
    step(c, p) { const [lx, l2] = lampAt(performance.now()); render(c, (isD() ? 3 : 2.4) * easeO(clamp(p / .8)), lx, l2, clamp((p - .8) / .2)); },
    overlay(c, now, p, ptr) { if (p < 1) return; const [lx, l2] = lampAt(now, ptr); render(c, isD() ? 3 : 2.4, lx, l2, 1); },
    exit(c, k, A) { screen(c); c.globalAlpha = 1 - easeIO(k); c.drawImage(A, 0, 0, CW, CH); c.globalAlpha = 1; }
  };
};

/* cinema: a night shot. Fade up from black, the letterbox closes in, sodium lamps come on one by one,
   long-exposure traffic draws two lanes of light across the deck, and the camera keeps pushing in.
   Touch: paint with light. Exit: an iris closes on the bridge. */
MED.cinema = () => {
  let base = null, lamps = [], made = false, madeAt = 0, user = [], spr = null, grainP = null, last = 0;
  const SOD = '#ffb347';
  const bars = () => Math.round(isD() ? CH * .105 : CH * .07);
  const lane = (f, x) => { const a = ly(geo.gTop, x), b = ly(geo.gBot, x); return a + (b - a) * f; };
  const sprite = () => { const s = document.createElement('canvas'); s.width = s.height = 64; const x = s.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,236,200,1)'); g.addColorStop(.12, 'rgba(255,190,90,.9)'); g.addColorStop(.4, 'rgba(255,150,50,.25)'); g.addColorStop(1, 'rgba(255,140,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return s; };
  function trail(c, f, dir, head, col, core) {
    const { x0, x1 } = geo, xa = dir > 0 ? x0 : x1, xb = xa + (dir > 0 ? 1 : -1) * (x1 - x0) * head;
    c.beginPath(); c.moveTo(xa, lane(f, xa)); c.lineTo(xb, lane(f, xb));
    c.strokeStyle = col; c.lineWidth = u(18); c.globalAlpha = .07; c.stroke(); c.lineWidth = u(7); c.globalAlpha = .22; c.stroke(); c.lineWidth = u(2.6); c.globalAlpha = .75; c.stroke();
    c.strokeStyle = core; c.lineWidth = u(1); c.globalAlpha = 1; c.stroke();
  }
  function render(c, p, now) {
    const e = easeO(clamp(p / .8)), drift = made ? Math.min(.05, (now - madeAt) / 1000 * .006) : 0, z = 1 + .05 * e + drift;
    screen(c); c.fillStyle = '#000'; c.fillRect(0, 0, CW, CH);
    setCam('cinema'); const fx = sx(isD() ? 1060 : 400), fy = sy(isD() ? 470 : 700);
    c.save(); c.setTransform(DPR * z, 0, 0, DPR * z, DPR * fx * (1 - z), DPR * fy * (1 - z)); c.drawImage(base, 0, 0, CW, CH);
    /* lamps, then the traffic, in image coordinates inside the push-in */
    c.setTransform(DPR * z * S, 0, 0, DPR * z * S, DPR * (fx + (OX - fx) * z), DPR * (fy + (OY - fy) * z));
    c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
    const on = clamp((p - .15) / .45), R = u(26);
    lamps.forEach((x, i) => { const k = clamp(on * lamps.length - i); if (k <= 0) return;
      c.globalAlpha = k < 1 ? (Math.random() < .5 ? .3 : 1) : 1; c.drawImage(spr, x - R, ly(geo.rail, x) - u(10) - R, R * 2, R * 2); });
    c.globalAlpha = 1;
    const t = clamp((p - .3) / .65);
    trail(c, .3, 1, easeIO(t), '#fff1c8', '#ffffff');
    trail(c, .74, -1, easeIO(clamp(t * 1.15 - .1)), '#ff2a1a', '#ff8a7a');
    if (made) { /* cars still passing after the shot is made */
      for (const [f, dir, sp] of [[.3, 1, 5200], [.74, -1, 6100], [.3, 1, 7300]]) {
        const k = ((now - madeAt) / sp) % 1, { x0, x1 } = geo, x = dir > 0 ? x0 + (x1 - x0) * k : x1 - (x1 - x0) * k;
        c.globalAlpha = .9; c.drawImage(spr, x - u(14), lane(f, x) - u(14), u(28), u(28)); }
      c.globalAlpha = 1; }
    c.restore();
    /* light painted by hand (screen space) */
    if (user.length) { screen(c); c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.lineJoin = 'round';
      for (const [w, a, col] of [[10, .2, SOD], [4, .7, SOD], [1.4, 1, '#fff7e6']]) { c.strokeStyle = col; c.lineWidth = w; c.globalAlpha = a; c.beginPath(); for (const s of user) { c.moveTo(s[0], s[1]); c.lineTo(s[2], s[3]); } c.stroke(); }
      c.restore(); }
    /* film: grain, vignette, fade up, letterbox */
    screen(c); c.save(); c.globalAlpha = .07; c.translate(-(Math.random() * 220 | 0), -(Math.random() * 220 | 0)); c.fillStyle = grainP; c.fillRect(0, 0, CW + 220, CH + 220); c.restore();
    const v = c.createRadialGradient(CW / 2, CH / 2, Math.min(CW, CH) * .35, CW / 2, CH / 2, Math.hypot(CW, CH) * .6); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)'); c.fillStyle = v; c.fillRect(0, 0, CW, CH);
    const up = 1 - easeO(clamp(p / .35)); if (up > 0) { c.fillStyle = `rgba(0,0,0,${up})`; c.fillRect(0, 0, CW, CH); }
    const bh = bars() * easeIO(clamp(p / .3)); c.fillStyle = '#000'; c.fillRect(0, 0, CW, bh); c.fillRect(0, CH - bh, CW, bh);
    if (p > .7) { c.save(); c.globalAlpha = clamp((p - .7) / .3) * .75; c.fillStyle = '#e9e2d2'; c.font = `500 ${isD() ? 11 : 10}px Archivo`; c.textAlign = 'right';
      c.fillText('PONT ROUGE  ·  23:41  ·  EXT. NIGHT', CW - (isD() ? 56 : 20), CH - bh / 2 + 4); c.restore(); }
  }
  return {
    full: 2600, quick: 1000, exitDur: 1000,
    init(c) {
      made = false; user = []; spr = spr || sprite();
      const gt = document.createElement('canvas'); gt.width = gt.height = 220; const gx = gt.getContext('2d'); gx.drawImage(noise(), 0, 0); grainP = c.createPattern(gt, 'repeat');
      setCam('cinema'); base = mk(); const x = base.getContext('2d');
      screen(x); const g = x.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, '#03060c'); g.addColorStop(.5, '#0a1626'); g.addColorStop(1, '#14222c'); x.fillStyle = g; x.fillRect(0, 0, CW, CH);
      view(x);
      /* the valley under the bridge: the city glow and its lights */
      const [cx, cy] = centroid(geo.cloud);
      const h = x.createRadialGradient(cx, cy + 260, 0, cx, cy + 260, isD() ? 760 : 620); h.addColorStop(0, 'rgba(255,150,60,.36)'); h.addColorStop(.55, 'rgba(130,70,55,.13)'); h.addColorStop(1, 'rgba(20,30,40,0)'); x.fillStyle = h; x.fillRect(-200, 0, geo.W + 400, geo.H);
      x.save(); poly(x, geo.cloud); x.clip();
      const r = rng(41); for (let i = 0; i < 260; i++) { const px = r() * geo.W, py = geo.H * (.45 + r() * .55); x.fillStyle = r() < .8 ? `rgba(255,${170 + r() * 60 | 0},90,${.35 + r() * .6})` : `rgba(200,225,255,${.4 + r() * .5})`; x.fillRect(px, py, u(1.4) + r() * u(1.6), u(1.4)); }
      x.restore();
      /* the bridge, lit from below by the town */
      for (const l of geo.legs) { const q = legPoly(l), lg = x.createLinearGradient(0, l[1], 0, l[3]); lg.addColorStop(0, '#5a1410'); lg.addColorStop(1, '#1a0606'); poly(x, q); x.fillStyle = lg; x.fill(); }
      x.strokeStyle = '#3d0d0b'; x.lineWidth = u(2.2); x.beginPath(); for (const b of geo.braces) line(x, ...b); x.stroke();
      poly(x, band(geo.gTop, geo.und)); const dg = x.createLinearGradient(0, ly(geo.gTop, 900), 0, ly(geo.und, 900)); dg.addColorStop(0, '#2a0a09'); dg.addColorStop(1, '#7a1d16'); x.fillStyle = dg; x.fill();
      x.strokeStyle = '#a3291f'; x.lineWidth = u(1.6); x.beginPath(); line(x, geo.x0, ly(geo.und, geo.x0), geo.x1, ly(geo.und, geo.x1)); x.stroke();
      x.strokeStyle = '#4a120f'; x.lineWidth = u(2); x.beginPath(); line(x, geo.x0, ly(geo.rail, geo.x0), geo.x1, ly(geo.rail, geo.x1)); for (const p of posts()) line(x, p, ly(geo.rail, p), p, ly(geo.gTop, p)); x.stroke();
      poly(x, foliage(geo.trees, 22, 3)); x.fillStyle = '#010204'; x.fill();
      lamps = posts().filter((_, i) => i % 3 === 1);
    },
    step(c, p) { if (p >= 1 && !made) { made = true; madeAt = performance.now(); } render(c, p, performance.now()); },
    tick(c) { if (!made) return; const now = performance.now(); if (now - last < 33) return; last = now; render(c, 1, now); },
    drag(c, a, b) { user.push([a[0], a[1], b[0], b[1]]); if (user.length > 600) user.shift(); if (made) render(c, 1, performance.now()); },
    overlay() {},
    exit(c, k, A) {
      screen(c); const R = Math.hypot(CW, CH) * .6 * (1 - easeIO(clamp(k / .65))), ox = sx(isD() ? 1060 : 400), oy = sy(isD() ? 470 : 700);
      if (k < .65) { c.save(); c.fillStyle = '#000'; c.fillRect(0, 0, CW, CH); c.beginPath(); c.arc(ox, oy, Math.max(0, R), 0, 7); c.clip(); c.drawImage(A, 0, 0, CW, CH); c.restore(); }
      else { c.fillStyle = `rgba(0,0,0,${1 - (k - .65) / .35})`; c.fillRect(0, 0, CW, CH); }
    }
  };
};

MED.photo = () => {
  let last = -1;
  return {
    full: 1500, quick: 900, exitDur: 420,
    init() { last = -1; },
    step(c, p) {
      if (p === last) return; last = p; setCam('photo'); fillAll(c, '#1d2a44'); view(c); if (photo && photo.naturalWidth) c.drawImage(photo, 0, 0, geo.W, geo.H);
      screen(c); const e = easeO(p); c.fillStyle = `rgba(214,206,186,${(1 - e) * .92})`; c.fillRect(0, 0, CW, CH);
      if (DEBUG) { view(c); c.strokeStyle = '#ffe600'; c.lineWidth = u(1.4); c.beginPath(); for (const s of strokes()) line(c, s[0], s[1], s[2], s[3]); c.stroke(); }
    },
    overlay() {},
    exit(c, k, A) { screen(c); if (k < .45) { c.drawImage(A, 0, 0, CW, CH); c.fillStyle = `rgba(255,255,255,${k / .45})`; } else c.fillStyle = `rgba(255,255,255,${1 - (k - .45) / .55})`; c.fillRect(0, 0, CW, CH); }
  };
};

/* ---------------- stage ---------------- */
let lastUse = -1e9, film = [], fi = 0, ahead = null; const HOLD = 1800, WAIT = 3500, PACE = .8;
function nextFilm() {
  if (fi >= film.length) { const last = film[film.length - 1], a = [...Array(PH).keys()];
    do { for (let k = a.length - 1; k > 0; k--) { const j = Math.random() * (k + 1) | 0; [a[k], a[j]] = [a[j], a[k]]; } } while (a[0] === last || a[0] === cur);
    film = [...a, PH]; fi = 0; }
  return film[fi++];
}
const GH = 1100; let shown1 = false, ghost = null, tried = {}, gp = { in: true, drag: true, x: 0, y: 0, from: [0, 0] }, idleAt = 0;
let cur = opts.start ?? PH, M = null, A = null, prev = null, phase = 'idle', t0 = 0, dur = 0, quick = false, queue = [], pending = null, ready = false;
const ptr = { in: false, x: -1, y: -1, down: false, drag: false, from: null, last: null };
function layout() {
  CW = cv.clientWidth; CH = cv.clientHeight; DPR = Math.min(devicePixelRatio || 1, 2);
  cv.width = Math.round(CW * DPR); cv.height = Math.round(CH * DPR);
  gk = CW / CH < .9 ? 'm' : 'd'; geo = G[gk]; S0 = Math.max(CW / geo.W, CH / geo.H);
}
function activate(i) { const m = MED[ORDER[i]](), a = mk(), c = a.getContext('2d'); m.init(c); m.step(c, 0); return [m, a]; }
function setLabel(i) {
  const r = opts.root; r.className = r.className.replace(/\bs-\w+/g, '').trim() + ' s-' + ORDER[i];
  cv.style.cursor = CURSOR[ORDER[i]];
}
function go(i, q = false) {
  if (!ready) { cur = i; return; }
  if (phase === 'make') M.step(A.getContext('2d'), 1);
  if (phase === 'exit') prev = null;
  prev = [M, A]; [M, A] = ahead && ahead[0] === i ? [ahead[1], ahead[2]] : activate(i); ahead = null; cur = i; quick = q;
  phase = 'exit'; t0 = performance.now(); dur = prev[0].exitDur * (q ? .7 : 1);
  opts.onChange && opts.onChange(i);
}
function set(i) { cur = i; pending = i; }
function apply(i) { [M, A] = activate(i); cur = i; M.step(A.getContext('2d'), 1); phase = 'idle'; setLabel(i); }
function draw(now) {
  requestAnimationFrame(draw);
  const r = cv.getBoundingClientRect(); opts.onFrame && opts.onFrame(r);
  if (!ready || r.bottom < 0 || r.top > innerHeight) return;
  if (pending != null) { apply(pending); pending = null; }
  if (phase === 'exit') {
    const k = clamp((now - t0) / dur); screen(X); X.drawImage(A, 0, 0, CW, CH); prev[0].exit(X, k, prev[1]);
    if (k >= 1) { prev = null; phase = 'make'; t0 = now; dur = quick ? M.quick : M.full * (opts.film ? PACE : 1); setLabel(cur); }
    return;
  }
  let p = 1;
  if (phase === 'make') {
    p = clamp((now - t0) / dur); M.step(A.getContext('2d'), p);
    if (p >= 1) { phase = 'idle'; idleAt = now;
      if (queue.length) setTimeout(() => queue.length && go(queue.shift(), true), 160);
      else if (opts.onIdle) { const f = opts.onIdle; opts.onIdle = null; f(); } }
  }
  /* the film: after a hold, the next medium, unless someone is playing with this one */
  /* the next medium is built during the hold, while the picture is still, so the change never stutters */
  if (opts.film && phase === 'idle' && !ahead && !queue.length && !opts.onIdle && !ptr.down && now - idleAt > 250) { const i = nextFilm(); ahead = [i, ...activate(i)]; }
  if (opts.film && phase === 'idle' && !queue.length && !opts.onIdle && !ghost && !ptr.down && now - idleAt > HOLD && now - lastUse > WAIT) { go(ahead ? ahead[0] : nextFilm()); return; }
  /* ghost finger: shows each tool once, by really using it */
  const key = ORDER[cur];
  if (!ghost && opts.ghost && TOUCH && !shown1 && phase === 'idle' && HINT[key] && !tried[key] && !queue.length && !opts.onIdle && !ptr.down && now - idleAt > 450) {
    const y0 = CH * (isD() ? .3 : .34), pts = [];
    for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push(key === 'blue' ? [CW * (.24 + .34 * t), y0 + CH * .1 * t] : [CW * (.2 + .45 * t), y0 + Math.sin(t * Math.PI * 2) * CH * .05]); }
    ghost = { t0: now, pts, last: null }; tried[key] = 1; shown1 = true;
  }
  let use = ptr;
  if (ghost) {
    const k = (now - ghost.t0) / GH, kk = clamp(k), q = ghost.pts[Math.min(40, Math.round(easeIO(kk) * 40))];
    if (k < 1) { gp.x = q[0]; gp.y = q[1]; gp.from = ghost.pts[0]; use = gp; if (M.drag && ghost.last) M.drag(A.getContext('2d'), ghost.last, q); ghost.last = q; }
    if (k > 1.25) ghost = null;
  }
  if (M.tick) M.tick(A.getContext('2d'));
  screen(X); X.drawImage(A, 0, 0, CW, CH); M.overlay(X, now, p, use);
  if (ghost) {
    const k = (now - ghost.t0) / GH, q = ghost.last, a = k < 1 ? 1 : clamp(1 - (k - 1.6) / .6);
    screen(X); X.save(); X.globalAlpha = a;
    if (k < 1.1) { X.beginPath(); X.arc(q[0], q[1], 17, 0, 7); X.fillStyle = 'rgba(255,255,255,.35)'; X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(255,255,255,.9)'; X.stroke(); }
    X.restore();
  }
}
const R = opts.root, SKIP = 'form,a,button,input,textarea,label,.card,.opencard,.nav';
const now0 = () => performance.now();
const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
R.addEventListener('pointermove', e => {
  if (e.target.closest(SKIP)) { ptr.in = false; return; }
  [ptr.x, ptr.y] = pos(e); ptr.in = true; lastUse = now0(); if (!TOUCH && ['ascii', 'glass', 'paper'].includes(ORDER[cur]) && phase === 'idle' && ghost == null && now0() - idleAt > 300) tried[ORDER[cur]] = 1;
  if (ptr.down && !ptr.drag && Math.hypot(ptr.x - ptr.from[0], ptr.y - ptr.from[1]) > 7) { ptr.drag = true; ptr.last = ptr.from; }
  if (ptr.drag) { if (phase === 'idle' && M.drag) M.drag(A.getContext('2d'), ptr.last, [ptr.x, ptr.y]); ptr.last = [ptr.x, ptr.y]; }
});
R.addEventListener('pointerleave', () => { ptr.in = false; });
R.addEventListener('pointerdown', e => { if (e.target.closest(SKIP)) return; tried[ORDER[cur]] = 1; ghost = null; lastUse = now0(); ptr.down = true; ptr.drag = false; ptr.from = pos(e); [ptr.x, ptr.y] = ptr.from; ptr.in = true; });
R.addEventListener('pointercancel', () => { ptr.down = ptr.drag = false; if (TOUCH) ptr.in = false; });
R.addEventListener('pointerup', e => {
  const tap = ptr.down && !ptr.drag; if (ptr.drag && M && M.up) M.up();
  ptr.down = ptr.drag = false; if (TOUCH) ptr.in = false;
  if (!tap || e.target.closest(SKIP)) return; opts.onTap && opts.onTap();
});
function next() { queue = []; opts.onIdle = null; ghost = null; lastUse = -1e9; go(opts.film ? (ahead ? ahead[0] : nextFilm()) : (cur + 1) % N); }
if (opts.next) opts.next.addEventListener('click', next);
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (!ready || (cv.clientWidth === CW && cv.clientHeight === CH)) return; layout(); queue = []; prev = null; if (ahead) { fi = Math.max(0, fi - 1); ahead = null; } pending = cur; }, 160); });
function start(seq, cb) {
  photo = new Image();
  photo.onload = photo.onerror = () => {
    layout(); ready = true;
    if (seq && seq.length) { queue = seq.slice(1); opts.onIdle = cb; [M, A] = activate(seq[0]); cur = seq[0]; phase = 'make'; t0 = performance.now(); dur = opts.film ? M.full * PACE : M.quick; quick = !opts.film; idleAt = 0; setLabel(cur); opts.onChange && opts.onChange(cur); }
    else { apply(pending ?? cur); pending = null; cb && cb(); }
    requestAnimationFrame(draw);
  };
  photo.src = (cv.clientWidth / cv.clientHeight < .9 ? G.m : G.d).src;
}
return { go, set, start, next, first: () => nextFilm(), get cur() { return cur; } };
}

/* ---------------- page wiring ---------------- */
const nav = document.querySelector('.nav'), hero = document.getElementById('hero');
let overHero = false, overContact = false, C = null;
const syncNav = () => nav.classList.toggle('inhero', overHero || overContact);
const H = makeStage(document.getElementById('hc'), {
  root: hero, start: 0, film: true, ghost: false, onTap: () => H.next(),
  onFrame: r => { overHero = r.top < 40 && r.bottom > 40; syncNav(); }
});
C = !document.getElementById('cc') ? null : makeStage(document.getElementById('cc'), {
  root: document.getElementById('contact'), start: PH, /* the contact section stays on the real photo */
  onFrame: r => { overContact = r.top < 40 && r.bottom > 40; syncNav(); }
});
addEventListener('keydown', e => { if (e.key !== 'ArrowRight' || e.target.closest('input,textarea')) return; const r = hero.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) H.next(); });
const still = matchMedia('(prefers-reduced-motion:reduce)').matches || DEBUG;
Promise.all(['500 12px Archivo', '12px SpaceMono', '600 12px Caveat'].map(f => document.fonts.load(f))).finally(() => {
  hero.classList.add('done');
  if (still) { H.set(PH); H.start(null); C && C.start(null); return; }
  const want = ORDER.indexOf(new URLSearchParams(location.search).get('m'));
  if (want >= 0) { H.set(PH); H.start(null, () => setTimeout(() => H.go(want), 500)); C && C.start(null); return; }
  H.start([H.first()]); C && C.start(null);
});
window.__medium = i => H.go(i);                  // capture hook: full make
window.__still = i => { H.set(i); C && C.set(i); };   // capture hook: finished state
})();
