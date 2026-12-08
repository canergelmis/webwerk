// assets/dust.js: the Webwerk dust, shared by every page (the home page keeps its own engine and only uses the hand-off).
//
// 1. Arrival: the page's title ([data-dust-title]) re-forms from dust. The dust starts in the shape of the line the
//    visitor clicked away from on the last page (saved in sessionStorage), or as a loose cloud on a direct visit.
// 2. Leaving: a click on an internal link breaks the title (or the biggest line on screen) into dust, saves its shape
//    and navigates. On a page without a [data-dust-title] (the home page) it only saves the shape.
// 3. Dust.image(box, img, opts): every dot is one cell of the picture, in its colour; the dots land, square up into a
//    mosaic, and the mosaic sharpens into the picture. The box gets .lit when the picture is there.
//
// No WebGL, or reduced motion: nothing moves; titles and pictures are simply shown (CSS keys off html.dust).
(() => {
  const D = document.documentElement, KEY = 'ww-dust';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 2026-12-07 Can: "It's a no from me" on the dust. Off site-wide until the new system; the engine stays below for reference.
  const live = false;
  const titleEl = document.querySelector('[data-dust-title]');

  // ---------- the hand-off: what the visitor was looking at when they clicked ----------
  const vis = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.bottom > 80 && r.top < innerHeight - 20; };
  function lines(el, cs) { const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2; return Math.round(el.getBoundingClientRect().height / lh); }
  function source() {
    if (titleEl && vis(titleEl)) return titleEl;
    let best = null, bs = 0;
    document.querySelectorAll('h1,h2,.fit,[data-dust-src]').forEach(el => {
      if (!vis(el) || !el.textContent.trim() || el.querySelector('[data-dust-src],.sr')) return;   // a wrapper of a shape, or with hidden text: not a shape
      const cs = getComputedStyle(el), fs = parseFloat(cs.fontSize);
      if (cs.visibility === 'hidden' || +cs.opacity === 0 || lines(el, cs) > 1 || fs < 28) return;
      if (fs > bs) { bs = fs; best = el; }
    });
    return best;
  }
  function shape(el) {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    const probe = document.createElement('span'); probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    el.appendChild(probe); const base = probe.getBoundingClientRect().top - r.top; probe.remove();
    return { t: el.textContent.replace(/\s+/g, ' ').trim(), f: `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, ls: cs.letterSpacing, x: r.left, y: r.top, w: r.width, h: r.height, b: base };
  }

  // ---------- fallback: no engine ----------
  const show = box => box && box.classList.add('lit', 'now');
  if (!live) {
    D.classList.remove('dust');
    if (titleEl) titleEl.classList.add('on');
    window.Dust = { image: (box) => { show(box); return Promise.resolve(true); }, ready: false };
    document.addEventListener('click', e => { const a = leaveLink(e); if (a) save(a); });
    return;
  }
  function save(a) { try { const own = a && (a.matches('[data-dust-src]') ? a : a.querySelector('[data-dust-src]')); const s = own && vis(own) ? own : source(); if (s) sessionStorage.setItem(KEY, JSON.stringify(shape(s))); else sessionStorage.removeItem(KEY); } catch (e) {} }
  function leaveLink(e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download') || a.origin !== location.origin) return null;
    if (a.pathname === location.pathname) return null;          // a jump within this page
    return a;
  }

  // ---------- the engine ----------
  const cv = document.createElement('canvas'); cv.className = 'ww-dust'; cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:15;pointer-events:none';
  document.body.appendChild(cv);
  const gl = cv.getContext('webgl', { premultipliedAlpha: false, antialias: false });
  if (!gl) { cv.remove(); D.classList.remove('dust'); if (titleEl) titleEl.classList.add('on'); window.Dust = { image: b => { show(b); return Promise.resolve(true); } }; return; }

  const small = innerWidth < 600, N = small ? 5200 : 9000;
  const px = new Float32Array(N), py = new Float32Array(N), vx = new Float32Array(N), vy = new Float32Array(N);
  const tnx = new Float32Array(N), tny = new Float32Array(N), dl = new Float32Array(N), seed = new Float32Array(N);
  const col = new Float32Array(N * 4), colT = new Float32Array(N * 4), pos = new Float32Array(N * 2);
  for (let i = 0; i < N; i++) seed[i] = Math.random();
  let anchor = null, t0 = 0, alpha = 0, fade = null, onSettle = null, size = 2, kk = 0, tw = null, spring = .028, blending = false, running = false;

  const vs = `attribute vec2 p; attribute vec4 c; uniform vec2 r; uniform float s, a; varying vec4 vc;
    void main(){ gl_Position = vec4(p / r * vec2(2.,-2.) + vec2(-1.,1.), 0., 1.); gl_PointSize = s; vc = vec4(c.rgb, c.a * a); }`;
  const fs = `precision mediump float; uniform float k; varying vec4 vc; void main(){ vec2 d = gl_PointCoord - .5; if (dot(d,d) > .25 + k * .25) discard; gl_FragColor = vc; }`;
  const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
  const bp = gl.createBuffer(), bc = gl.createBuffer(), aP = gl.getAttribLocation(pr, 'p'), aC = gl.getAttribLocation(pr, 'c');
  const uR = gl.getUniformLocation(pr, 'r'), uS = gl.getUniformLocation(pr, 's'), uA = gl.getUniformLocation(pr, 'a'), uK = gl.getUniformLocation(pr, 'k');
  gl.bindBuffer(gl.ARRAY_BUFFER, bc); gl.bufferData(gl.ARRAY_BUFFER, col, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(aC); gl.vertexAttribPointer(aC, 4, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, bp); gl.bufferData(gl.ARRAY_BUFFER, pos, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(aP); gl.vertexAttribPointer(aP, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  let dpr = 1;
  function resize() { dpr = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; gl.viewport(0, 0, cv.width, cv.height); }
  resize(); addEventListener('resize', resize);
  const upCol = () => { gl.bindBuffer(gl.ARRAY_BUFFER, bc); gl.bufferSubData(gl.ARRAY_BUFFER, 0, col); };

  // samplers
  function textPoints(sp, gap) {     // sp: a shape() record; points normalised to its box
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(sp.w)); c.height = Math.max(1, Math.ceil(sp.h));
    const x = c.getContext('2d'); x.font = sp.f; if ('letterSpacing' in x) x.letterSpacing = sp.ls; x.fillStyle = '#fff'; x.fillText(sp.t, 0, sp.b);
    const d = x.getImageData(0, 0, c.width, c.height).data, out = [];
    for (let y = 0; y < c.height; y += gap) for (let xx = 0; xx < c.width; xx += gap) if (d[(y * c.width + xx) * 4 + 3] > 140) out.push([xx / c.width, y / c.height]);
    if (!out.length) out.push([.5, .5]);
    return out;
  }
  // the picture as it is shown in the box (object-fit: cover, positioned top or centre), one cell per dot
  async function imagePoints(img, w, h, gap, top) {
    if (!img.complete || !img.naturalWidth) await new Promise(r => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); });
    const cw = Math.max(1, Math.round(w / gap)), ch = Math.max(1, Math.round(h / gap));
    const nw = img.naturalWidth || 1, nh = img.naturalHeight || 1, s = Math.max(w / nw, h / nh), sw = w / s, shh = h / s;
    const crop = [(nw - sw) / 2, top ? 0 : (nh - shh) / 2, sw, shh];
    const c = document.createElement('canvas'); c.width = cw; c.height = ch; const x = c.getContext('2d');
    x.drawImage(img, ...crop, 0, 0, cw, ch);
    const d = x.getImageData(0, 0, cw, ch).data, out = [];
    for (let y = 0; y < ch; y++) for (let xx = 0; xx < cw; xx++) { const k = (y * cw + xx) * 4; out.push([(xx + .5) / cw, (y + .5) / ch, d[k] / 255, d[k + 1] / 255, d[k + 2] / 255, d[k + 3] / 255]); }
    out.cw = cw; out.ch = ch; out.crop = crop;
    return out;
  }
  const INK = [.918, .953, 1], AMB = [1, .812, .42], RED = [1, .357, .318];
  function aim(el, S, sweep, keep) {
    anchor = el; t0 = performance.now();
    const order = [...S.keys()].sort(() => Math.random() - .5), X = sweep === 'x';
    for (let i = 0; i < N; i++) {
      const s = S[order[i % S.length]], k = i * 4;
      tnx[i] = s[0]; tny[i] = s[1];
      if (s.length > 2) { colT[k] = s[2]; colT[k + 1] = s[3]; colT[k + 2] = s[4]; colT[k + 3] = i < S.length ? s[5] : 0; }
      else { const q = seed[i], c = q < .06 ? RED : q < .2 ? AMB : INK; colT[k] = c[0]; colT[k + 1] = c[1]; colT[k + 2] = c[2]; colT[k + 3] = i < S.length * 1.6 ? .95 : 0; }
      dl[i] = X ? s[0] * 420 + seed[i] * 260 : s[1] * 220 + seed[i] * 140;
    }
    if (keep) blending = true; else { col.set(colT); upCol(); }
  }
  function placeOn(r, S) { for (let i = 0; i < N; i++) { const s = S[(i * 7919) % S.length]; px[i] = r.left + s[0] * r.width; py[i] = r.top + s[1] * r.height; vx[i] = vy[i] = 0; } }
  function cloud(r) { for (let i = 0; i < N; i++) { px[i] = Math.random() * innerWidth; py[i] = r.top + r.height / 2 + (Math.random() - .5) * Math.min(innerHeight * .7, 520); vx[i] = vy[i] = 0; } }

  function frame(now) {
    const dt = Math.min(32, now - (frame.last || now)) / 16.67; frame.last = now;
    if (tw) { const q = Math.min(1, (now - tw.t0) / tw.dur), e = 1 - Math.pow(1 - q, 3); size = tw.s0 + (tw.s1 - tw.s0) * e; kk = tw.k0 + (tw.k1 - tw.k0) * e; if (q >= 1) { const f = tw.done; tw = null; f && f(); } }
    if (anchor) {
      const r = anchor.getBoundingClientRect(), el = now - t0; let moving = 0;
      for (let i = 0; i < N; i++) {
        if (el < dl[i]) { vx[i] += Math.sin(seed[i] * 40 + now * .002) * .05; vy[i] += Math.cos(seed[i] * 31 + now * .0017) * .05; }
        else {
          const dx = r.left + tnx[i] * r.width - px[i], dy = r.top + tny[i] * r.height - py[i], d = Math.hypot(dx, dy), sw = .0035 * Math.min(1, d / 300) * (seed[i] - .5) * 2;
          vx[i] += dx * spring * dt - dy * sw; vy[i] += dy * spring * dt + dx * sw;
          if (d > 1.2) moving++;
        }
        vx[i] *= .82; vy[i] *= .82; px[i] += vx[i] * dt; py[i] += vy[i] * dt;
      }
      if (blending) { let d = 0; for (let k = 0; k < N * 4; k++) { const e = colT[k] - col[k]; col[k] += e * Math.min(1, .06 * dt); d += Math.abs(e); } upCol(); if (d < N * .01) blending = false; }
      const fast = spring > .03;
      if (moving < N * (fast ? .04 : .015) && el > (fast ? 350 : 600)) { if (!frame.st) frame.st = now; } else frame.st = 0;
      if (frame.st && now - frame.st > 120 && onSettle) { const f = onSettle; onSettle = null; frame.st = 0; f(); }
    } else if (alpha > 0) {          // free flight (the burst on leaving)
      for (let i = 0; i < N; i++) { vx[i] *= .94; vy[i] = vy[i] * .94 + .12; px[i] += vx[i] * dt; py[i] += vy[i] * dt; }
    }
    if (fade) { alpha += (fade.to - alpha) * Math.min(1, dt * fade.k); if (Math.abs(alpha - fade.to) < .01) { alpha = fade.to; fade = null; } }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    if (alpha > 0) {
      for (let i = 0; i < N; i++) { pos[i * 2] = px[i]; pos[i * 2 + 1] = py[i]; }
      gl.bindBuffer(gl.ARRAY_BUFFER, bp); gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos);
      gl.uniform2f(uR, innerWidth, innerHeight); gl.uniform1f(uS, size * dpr); gl.uniform1f(uA, alpha); gl.uniform1f(uK, kk);
      gl.drawArrays(gl.POINTS, 0, N);
    }
    if (alpha > 0 || anchor || tw || fade) requestAnimationFrame(frame); else running = false;
  }
  const run = () => { if (!running) { running = true; frame.last = 0; requestAnimationFrame(frame); } };

  // ---------- titles ----------
  const tgap = () => small ? 4 : 5;
  function fuse(el, done) { tw = { t0: performance.now(), dur: 260, s0: size, s1: size * 2.3, k0: 0, k1: 1, done: () => { el.classList.add('on', 'now'); requestAnimationFrame(() => { alpha = 0; anchor = null; kk = 0; done && done(); }); } }; }
  let busy = null;                   // the image job in flight, if any
  function arrive() {
    if (!titleEl) return;
    let from = null; try { from = JSON.parse(sessionStorage.getItem(KEY) || 'null'); sessionStorage.removeItem(KEY); } catch (e) {}
    const target = shape(titleEl), T = textPoints(target, tgap());
    if (from && from.t) { const F = textPoints(from, tgap()); placeOn({ left: from.x, top: from.y, width: from.w, height: from.h }, F); }
    else cloud(titleEl.getBoundingClientRect());
    size = small ? 2.2 : 2.6; kk = 0; spring = .028; alpha = 1; fade = null;
    aim(titleEl, T, 'x');
    onSettle = () => fuse(titleEl, () => { const q = queue.shift(); q && q(); });
    run();
  }

  // ---------- pictures: dots → mosaic → picture ----------
  const queue = [];
  function image(box, img, opts = {}) {
    return new Promise(res => {
      const go = () => job(box, img, opts, res);
      if (titleEl && !titleEl.classList.contains('on')) queue.push(go); else go();
    });
  }
  async function job(box, img, opts, res) {
    if (busy && busy.box !== box) busy.finish();               // one at a time: the earlier one jumps to its end
    const me = { box, done: false, res, finish() { if (me.done) return; me.done = true; box.querySelectorAll('.mz').forEach(c => c.remove()); show(box); res(false); } };
    busy = me;
    const b = box.getBoundingClientRect(), top = opts.top !== false;
    const gap = Math.max(small ? 6 : 7, Math.sqrt(b.width * b.height / (N * .92)));
    const S = await imagePoints(img, b.width, b.height, gap, top);
    if (busy !== me) return;
    if (opts.fromImg) {                                          // the picture on screen becomes dots, in its own colours
      const P0 = await imagePoints(opts.fromImg, b.width, b.height, gap, top); if (busy !== me) return;
      for (let k = 0; k < N; k++) { const q = P0[(k * 7919) % P0.length], c = k * 4; px[k] = b.left + q[0] * b.width; py[k] = b.top + q[1] * b.height; vx[k] = vy[k] = 0; col[c] = q[2]; col[c + 1] = q[3]; col[c + 2] = q[4]; col[c + 3] = k < P0.length ? q[5] : 0; }
      upCol(); opts.onFrom && opts.onFrom();
      const cell = Math.max(b.width / P0.cw, b.height / P0.ch) * dpr * 1.12 + 1.5;
      size = cell; kk = 1; alpha = 1; fade = null; tw = { t0: performance.now(), dur: 320, s0: cell, s1: gap * .62, k0: 1, k1: 0 };
      spring = .045; aim(box, S, 'y', true);
    } else {
      if (alpha < .05) { if (opts.from) { const sp = shape(opts.from); placeOn({ left: sp.x, top: sp.y, width: sp.w, height: sp.h }, textPoints(sp, 3)); } else cloud(b); }
      size = gap * .62; kk = 0; tw = null; alpha = 1; fade = null;
      spring = .045; aim(box, S, 'y');
    }
    onSettle = () => resolve(me, box, img, S, top);
    run();
  }
  function resolve(me, box, img, S, top) {
    if (busy !== me) return;
    const r = box.getBoundingClientRect(), cell = Math.max(r.width / S.cw, r.height / S.ch);
    tw = { t0: performance.now(), dur: 380, s0: size, s1: cell * dpr * 1.12 + 1.5, k0: 0, k1: 1, done: () => {
      if (busy !== me) return;
      const c = document.createElement('canvas'); c.className = 'mz'; c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr);
      c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:2;image-rendering:pixelated;pointer-events:none';
      if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      box.appendChild(c); const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
      const t = document.createElement('canvas'), tx = t.getContext('2d');
      const step = m => { t.width = S.cw * m; t.height = S.ch * m; tx.clearRect(0, 0, t.width, t.height); tx.drawImage(img, ...S.crop, 0, 0, t.width, t.height); x.clearRect(0, 0, c.width, c.height); x.drawImage(t, 0, 0, t.width, t.height, 0, 0, c.width, c.height); };
      step(1); alpha = 0; fade = null; anchor = null; kk = 0;    // the canvas takes over, cell for cell
      const ms = [2, 4, 8, 16]; let n = 0;
      const tick = () => {
        if (busy !== me) { c.remove(); return; }
        if (n < ms.length) { step(ms[n++]); setTimeout(tick, 90); }
        else { me.done = true; show(box); busy = null; requestAnimationFrame(() => requestAnimationFrame(() => c.remove())); me.res && me.res(true); }
      };
      setTimeout(tick, 100);
    } };
  }

  // ---------- leaving ----------
  document.addEventListener('click', e => {
    const a = leaveLink(e); if (!a) return;
    const own = a.matches('[data-dust-src]') ? a : a.querySelector('[data-dust-src]');   // the name you clicked, if it is one
    const s = own && vis(own) ? own : source(); let sp = null;
    try { if (s) { sp = shape(s); sessionStorage.setItem(KEY, JSON.stringify(sp)); } else sessionStorage.removeItem(KEY); } catch (er) {}
    if (!s || !titleEl) return;                                  // nothing of ours on screen to break: just go
    e.preventDefault();
    if (busy) busy.finish();
    anchor = null; onSettle = null; tw = null; kk = 0; size = small ? 2.2 : 2.6;
    const P = textPoints(sp, tgap()); placeOn(s.getBoundingClientRect(), P);
    for (let i = 0; i < N; i++) { const k = i * 4, q = seed[i], c = q < .06 ? RED : q < .2 ? AMB : INK; col[k] = c[0]; col[k + 1] = c[1]; col[k + 2] = c[2]; col[k + 3] = i < P.length * 1.6 ? .95 : 0; vx[i] = (Math.random() - .5) * 22; vy[i] = (Math.random() - .75) * 18; }
    upCol(); s.style.visibility = 'hidden'; alpha = 1; fade = { to: 0, k: .05 }; run();
    setTimeout(() => { location.href = a.href; }, 300);
  });
  // back/forward cache: a restored page shows itself as it was left, without dust
  addEventListener('pageshow', e => { if (!e.persisted) return; document.querySelectorAll('[style*="visibility"]').forEach(el => el.style.visibility = ''); if (titleEl) titleEl.classList.add('on', 'now'); alpha = 0; anchor = null; });

  window.Dust = { image, ready: true };
  if (titleEl) { if (document.fonts && document.fonts.ready) document.fonts.ready.then(arrive); else arrive(); }
})();
