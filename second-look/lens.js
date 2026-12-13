// Second Look — particle lens engine (v1 prototype, Webwerk).
// Each topic's everyday object is drawn in code, sampled into dots, and morphs into the next one.
// A magnifying lens passes over it: inside the lens the dots enlarge and the theory labels appear.
(function () {
  const TAU = Math.PI * 2;
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const cut = g => { g.globalCompositeOperation = 'destination-out'; };
  const paint = g => { g.globalCompositeOperation = 'source-over'; };

  // 360 x 360 drawings, centre 180,180
  const DRAW = {
    cup(g) {
      g.beginPath(); g.moveTo(92, 150); g.lineTo(258, 150); g.lineTo(242, 262);
      g.quadraticCurveTo(237, 290, 210, 290); g.lineTo(140, 290); g.quadraticCurveTo(113, 290, 108, 262); g.closePath(); g.fill();
      g.lineWidth = 15; g.beginPath(); g.arc(252, 205, 32, -Math.PI / 2, Math.PI / 2); g.stroke();
      g.beginPath(); g.ellipse(176, 306, 118, 13, 0, 0, TAU); g.fill();
      g.lineWidth = 9; for (const x of [140, 176, 212]) { g.beginPath(); g.moveTo(x, 132); g.bezierCurveTo(x - 20, 110, x + 20, 92, x, 62); g.stroke(); }
    },
    heart(g) {
      g.beginPath(); g.moveTo(180, 290);
      g.bezierCurveTo(62, 215, 66, 118, 135, 112); g.bezierCurveTo(160, 110, 175, 124, 180, 142);
      g.bezierCurveTo(185, 124, 200, 110, 225, 112); g.bezierCurveTo(294, 118, 298, 215, 180, 290); g.fill();
      g.lineWidth = 7; for (const r of [128, 160]) { g.beginPath(); g.arc(180, 200, r, -2.55, -0.59); g.stroke(); }
    },
    tag(g) {
      g.save(); g.translate(180, 182); g.rotate(-0.32);
      g.beginPath(); g.moveTo(-138, -58); g.lineTo(84, -58); g.lineTo(140, 0); g.lineTo(84, 58); g.lineTo(-138, 58); g.closePath(); g.fill();
      cut(g); g.beginPath(); g.arc(94, 0, 11, 0, TAU); g.fill();
      g.font = '900 42px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SOLD OUT', -28, 3);
      paint(g); g.lineWidth = 5; g.beginPath(); g.moveTo(94, 0); g.bezierCurveTo(130, -40, 150, -90, 120, -120); g.stroke();
      g.restore();
    },
    badge(g) {
      g.beginPath();
      for (let i = 0; i <= 32; i++) { const a = i / 32 * TAU, r = i % 2 ? 110 : 128; const x = 180 + Math.cos(a) * r, y = 180 + Math.sin(a) * r; i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.fill(); cut(g); g.lineWidth = 26; g.beginPath(); g.moveTo(124, 184); g.lineTo(164, 224); g.lineTo(238, 144); g.stroke(); paint(g);
    },
    phone(g) {
      rr(g, 116, 36, 128, 288, 26); g.fill(); cut(g); rr(g, 127, 58, 106, 244, 10); g.fill(); paint(g);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { rr(g, 139 + c * 30, 72 + r * 36, 22, 22, 6); g.fill(); }
      rr(g, 139, 266, 82, 24, 9); g.fill();
    },
    tv(g) {
      rr(g, 48, 82, 264, 176, 18); g.fill(); cut(g); rr(g, 64, 98, 232, 144, 8); g.fill(); paint(g);
      g.beginPath(); g.moveTo(160, 136); g.lineTo(160, 204); g.lineTo(216, 170); g.closePath(); g.fill();
      g.lineWidth = 10; g.beginPath(); g.moveTo(120, 258); g.lineTo(100, 296); g.moveTo(240, 258); g.lineTo(260, 296);
      g.moveTo(155, 82); g.lineTo(120, 38); g.moveTo(205, 82); g.lineTo(240, 38); g.stroke();
    },
    lipstick(g) {
      rr(g, 132, 196, 96, 118, 8); g.fill(); cut(g); g.fillRect(132, 236, 96, 7); paint(g);
      rr(g, 143, 152, 74, 46, 4); g.fill();
      g.beginPath(); g.moveTo(151, 152); g.lineTo(151, 96); g.quadraticCurveTo(170, 66, 209, 54); g.lineTo(209, 152); g.closePath(); g.fill();
    },
    second(g) {
      g.lineWidth = 11; rr(g, 34, 66, 236, 152, 14); g.stroke();
      g.beginPath(); g.moveTo(152, 218); g.lineTo(152, 252); g.moveTo(108, 256); g.lineTo(196, 256); g.stroke();
      rr(g, 222, 138, 100, 182, 18); g.fill(); cut(g); rr(g, 232, 154, 80, 140, 6); g.fill(); paint(g);
      g.beginPath(); g.moveTo(262, 200); g.lineTo(262, 244); g.lineTo(290, 222); g.closePath(); g.fill();
    },
    bag(g) {
      g.beginPath(); g.moveTo(82, 140); g.lineTo(278, 140); g.lineTo(296, 316); g.lineTo(64, 316); g.closePath(); g.fill();
      g.lineWidth = 12; g.beginPath(); g.arc(140, 140, 30, Math.PI, 0); g.stroke(); g.beginPath(); g.arc(220, 140, 30, Math.PI, 0); g.stroke();
      cut(g); g.beginPath(); g.arc(140, 172, 7, 0, TAU); g.arc(220, 172, 7, 0, TAU); g.fill(); paint(g);
    },
    news(g) {
      rr(g, 56, 66, 248, 240, 8); g.fill(); cut(g);
      g.fillRect(70, 124, 220, 6);
      for (let y = 148; y < 290; y += 16) { g.fillRect(74, y, 96, 7); if (y > 210) g.fillRect(190, y, 96, 7); }
      g.fillRect(190, 148, 96, 50); paint(g); rr(g, 198, 156, 80, 34, 3); g.fill();
    },
    voice(g) {
      rr(g, 42, 92, 276, 152, 76); g.fill();
      g.beginPath(); g.moveTo(92, 226); g.lineTo(66, 290); g.lineTo(146, 238); g.closePath(); g.fill();
      cut(g); const h = [18, 40, 72, 34, 92, 56, 26, 66, 42, 20];
      h.forEach((v, i) => { rr(g, 92 + i * 18, 168 - v / 2, 9, v, 4); g.fill(); }); paint(g);
    },
    hello(g) {
      // an open notebook with spiral rings, ruled lines and a pen
      rr(g, 62, 70, 220, 250, 16); g.fill(); cut(g);
      for (let y = 140; y <= 280; y += 26) g.fillRect(96, y, 150, 7);
      for (let y = 92; y <= 296; y += 34) { g.beginPath(); g.arc(62, y, 9, 0, TAU); g.fill(); }
      paint(g); g.lineWidth = 6; for (let y = 92; y <= 296; y += 34) { g.beginPath(); g.arc(56, y, 13, Math.PI * .5, Math.PI * 1.5); g.stroke(); }
      g.save(); g.translate(300, 150); g.rotate(.35); rr(g, -11, -90, 22, 170, 6); g.fill();
      g.beginPath(); g.moveTo(-11, 80); g.lineTo(11, 80); g.lineTo(0, 108); g.closePath(); g.fill(); g.restore();
    },
    agent(g) {
      g.lineWidth = 12; g.beginPath(); g.moveTo(34, 96); g.lineTo(80, 96); g.lineTo(118, 236); g.lineTo(272, 236); g.stroke();
      g.beginPath(); g.moveTo(92, 124); g.lineTo(296, 124); g.lineTo(276, 208); g.lineTo(112, 208); g.closePath(); g.fill();
      g.beginPath(); g.arc(136, 276, 17, 0, TAU); g.arc(252, 276, 17, 0, TAU); g.fill();
      g.beginPath(); g.moveTo(290, 18); g.quadraticCurveTo(295, 55, 332, 60); g.quadraticCurveTo(295, 65, 290, 102);
      g.quadraticCurveTo(285, 65, 248, 60); g.quadraticCurveTo(285, 55, 290, 18); g.fill();
    },
  };

  // theory labels revealed by the lens: [x, y] in -1..1 drawing space, text
  const META = {
    hello: { cap: 'LENS · HOW THIS WORKS', l: [[-0.25, -0.45, 'READ'], [0.1, -0.05, 'TRY'], [-0.2, 0.4, 'WRITE'], [0.55, -0.6, 'ASK']] },
    cup: { cap: 'LENS · THE 4Ps', l: [[-0.05, 0.18, 'PRODUCT'], [0.02, 0.7, 'PRICE'], [-0.2, -0.55, 'PLACE'], [0.5, 0.12, 'PROMOTION']] },
    heart: { cap: 'LENS · WHY PEOPLE SHARE', l: [[-0.3, -0.25, 'AROUSAL'], [0.3, -0.22, 'AWE'], [0, 0.25, 'SOCIAL CURRENCY'], [0.62, -0.62, 'USEFUL?']] },
    tag: { cap: 'LENS · MEANING TRANSFER', l: [[-0.55, 0.15, 'SEEN ON'], [-0.1, -0.05, 'MEANING'], [0.3, -0.3, 'SEARCH SPIKE'], [0.42, -0.75, 'SOLD OUT']] },
    badge: { cap: 'LENS · PARASOCIAL BONDS', l: [[-0.45, -0.4, 'FOLLOWING'], [0.45, -0.35, 'TRUST'], [-0.4, 0.4, 'ONE-SIDED'], [0.4, 0.45, '#AD']] },
    phone: { cap: 'LENS · USES & GRATIFICATIONS', l: [[-0.05, -0.55, 'ESCAPE'], [0.05, -0.2, 'CONNECT'], [-0.05, 0.15, 'IDENTITY'], [0.05, 0.6, 'INFORM']] },
    tv: { cap: 'LENS · RECOMMENDERS', l: [[-0.45, -0.3, 'SIMILAR USERS'], [0.45, -0.25, 'WATCH TIME'], [-0.4, 0.3, 'WORD OF MOUTH'], [0.35, -0.75, 'CLIP → SERIES']] },
    lipstick: { cap: 'LENS · CUSTOMER JOURNEY', l: [[0.15, -0.55, 'SEE'], [0, -0.05, 'TRY'], [-0.05, 0.4, 'COMPARE'], [0.05, 0.7, 'BUY']] },
    second: { cap: 'LENS · MULTITASKING', l: [[-0.4, -0.3, 'ATTENTION'], [-0.15, 0.0, 'SPLIT'], [0.48, 0.2, 'SWITCH'], [0.5, 0.65, 'RECALL?']] },
    bag: { cap: 'LENS · THE FUNNEL', l: [[-0.3, -0.45, 'ATTENTION'], [0, -0.05, 'INTEREST'], [-0.2, 0.35, 'DESIRE'], [0.3, 0.65, 'ACTION']] },
    news: { cap: 'LENS · AGENDA SETTING', l: [[-0.3, -0.5, 'AGENDA'], [0.35, -0.2, 'FRAMING'], [-0.35, 0.3, "WHAT'S LEFT OUT"], [0.35, 0.55, 'SOURCE?']] },
    voice: { cap: 'LENS · MEDIA RICHNESS', l: [[-0.4, -0.25, 'TONE'], [0.05, 0.0, 'RICHNESS'], [0.45, -0.3, 'EFFORT'], [-0.5, 0.55, 'CLOSENESS']] },
    agent: { cap: 'LENS · TRUST IN MACHINES', l: [[-0.2, -0.1, 'TRUST'], [0.55, -0.7, 'AI'], [-0.55, 0.55, 'ERROR'], [0.45, 0.32, 'CHECK EVERY STEP']] },
  };

  function sample(name, n) {
    const c = document.createElement('canvas'); c.width = c.height = 360;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.fillStyle = g.strokeStyle = '#000'; g.lineCap = g.lineJoin = 'round';
    DRAW[name](g);
    const d = g.getImageData(0, 0, 360, 360).data, pts = [];
    for (let y = 0; y < 360; y += 3) for (let x = 0; x < 360; x += 3) if (d[(y * 360 + x) * 4 + 3] > 128) pts.push([(x - 180) / 180, (y - 180) / 180]);
    for (let i = pts.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [pts[i], pts[j]] = [pts[j], pts[i]]; }
    const out = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { const p = pts[i % pts.length]; out[i * 2] = p[0] + (Math.random() - 0.5) * 0.012; out[i * 2 + 1] = p[1] + (Math.random() - 0.5) * 0.012; }
    return out;
  }

  window.LensEngine = function (opts) {
    const cv = opts.canvas, g = cv.getContext('2d');
    const small = matchMedia('(max-width: 760px)').matches;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = opts.count || (small ? 1100 : 1800);
    const INK = opts.ink || '#151312', LENS = opts.lens || '#ff3d7f', PAPER = opts.paper || '#f4efe7';
    const cache = {};
    const X = new Float32Array(N), Y = new Float32Array(N), VX = new Float32Array(N), VY = new Float32Array(N), SP = new Float32Array(N);
    for (let i = 0; i < N; i++) { const a = Math.random() * TAU, r = 1.2 + Math.random() * 0.8; X[i] = Math.cos(a) * r; Y[i] = Math.sin(a) * r; SP[i] = 0.7 + Math.random() * 0.6; }
    let T = null, meta = META.cup, W = 0, H = 0, dpr = 1, alpha = 0, running = true;
    const lens = { x: -999, y: -999 }, ptr = { x: 0, y: 0, t: -1e9 };

    function setShape(name) {
      if (!DRAW[name]) return;
      if (!cache[name]) cache[name] = sample(name, N);
      const kick = T && !reduce ? 0.05 : 0;
      T = cache[name]; meta = META[name];
      for (let i = 0; i < N; i++) { VX[i] += (Math.random() - 0.5) * kick; VY[i] += (Math.random() - 0.5) * kick; }
    }
    function resize() {
      const r = cv.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2);
      if (r.width !== W || r.height !== H) { W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; }
    }
    const onPtr = (x, y) => { const r = cv.getBoundingClientRect(); ptr.x = x - r.left; ptr.y = y - r.top; ptr.t = performance.now(); };
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse') onPtr(e.clientX, e.clientY); }, { passive: true });
    addEventListener('touchmove', e => { const t = e.touches[0]; if (t) onPtr(t.clientX, t.clientY); }, { passive: true });
    addEventListener('touchstart', e => { const t = e.touches[0]; if (t) onPtr(t.clientX, t.clientY); }, { passive: true });

    function frame(now) {
      requestAnimationFrame(frame);
      if (!running || !T) return;
      resize();
      const st = opts.stage(W, H);
      alpha += ((st.alpha ?? 1) - alpha) * 0.12;
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      if (alpha < 0.01) return;
      g.globalAlpha = alpha;
      const { cx, cy, S } = st, R = S * (opts.lensSize || 0.52);
      // lens: follows the pointer, or drifts over the object
      const live = now - ptr.t < 2600 && ptr.y > 0 && ptr.y < H;
      const ax = live ? ptr.x : cx + S * 0.38 * Math.cos(now * 0.00042), ay = live ? ptr.y : cy + S * 0.3 * Math.sin(now * 0.00067);
      if (lens.x < -900) { lens.x = ax; lens.y = ay; }
      const k = reduce ? 1 : 0.11; lens.x += (ax - lens.x) * k; lens.y += (ay - lens.y) * k;
      // particles
      const bt = now * 0.0012;
      for (let i = 0; i < N; i++) {
        const tx = T[i * 2] + Math.sin(bt + i) * 0.004, ty = T[i * 2 + 1] + Math.cos(bt * 0.9 + i) * 0.004;
        VX[i] = (VX[i] + (tx - X[i]) * 0.035 * SP[i]) * 0.86; VY[i] = (VY[i] + (ty - Y[i]) * 0.035 * SP[i]) * 0.86;
        X[i] += VX[i]; Y[i] += VY[i];
      }
      const ds = small ? 1.7 : 1.9, R2 = R * R;
      g.fillStyle = INK;
      for (let i = 0; i < N; i++) {
        const sx = cx + X[i] * S, sy = cy + Y[i] * S, dx = sx - lens.x, dy = sy - lens.y;
        if (dx * dx + dy * dy < R2 * 0.92) continue;
        g.fillRect(sx - ds / 2, sy - ds / 2, ds, ds);
      }
      // inside the lens
      const m = 1.35, lx = lens.x, ly = lens.y;
      g.save(); g.beginPath(); g.arc(lx, ly, R, 0, TAU); g.clip();
      g.fillStyle = LENS; g.fillRect(lx - R, ly - R, R * 2, R * 2);
      g.fillStyle = INK; const bs = ds * 1.6;
      for (let i = 0; i < N; i++) {
        const sx = lx + (cx + X[i] * S - lx) * m, sy = ly + (cy + Y[i] * S - ly) * m, dx = sx - lx, dy = sy - ly;
        if (dx * dx + dy * dy > R2) continue;
        g.fillRect(sx - bs / 2, sy - bs / 2, bs, bs);
      }
      g.restore();
      // the lens rim and handle
      g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.arc(lx, ly, R, 0, TAU); g.stroke();
      const ha = 0.85, hx = lx + Math.cos(ha) * R, hy = ly + Math.sin(ha) * R;
      g.lineCap = 'round'; g.lineWidth = Math.max(7, S * 0.06); g.beginPath();
      g.moveTo(hx + Math.cos(ha) * 4, hy + Math.sin(ha) * 4); g.lineTo(hx + Math.cos(ha) * R * 0.55, hy + Math.sin(ha) * R * 0.55); g.stroke();
      const fs = Math.max(10, Math.min(13, S * 0.075));
      g.font = `700 ${fs}px "Space Mono", ui-monospace, monospace`; g.textBaseline = 'middle';
      for (const [nx, ny, txt] of meta.l) {
        const sx = lx + (cx + nx * S - lx) * m, sy = ly + (cy + ny * S - ly) * m;
        const dx = sx - lx, dy = sy - ly; if (dx * dx + dy * dy > R2 * 0.8) continue;
        const w = g.measureText(txt).width + fs * 1.1, h = fs * 1.9;
        g.fillStyle = INK; g.beginPath(); g.arc(sx, sy, fs * 0.32, 0, TAU); g.fill();
        g.beginPath(); g.roundRect(sx + fs * 0.6, sy - h / 2, w, h, h / 2); g.fill();
        g.fillStyle = PAPER; g.fillText(txt, sx + fs * 1.15, sy + 0.5);
      }
      g.font = `700 ${Math.max(9, fs * 0.8)}px "Space Mono", ui-monospace, monospace`;
      const cw = g.measureText(meta.cap).width + fs * 1.4, ch = fs * 1.8, cy2 = ly - R;
      g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 1.5; g.beginPath(); g.roundRect(lx - cw / 2, cy2 - ch / 2, cw, ch, ch / 2); g.fill(); g.stroke();
      g.fillStyle = INK; g.textAlign = 'center'; g.fillText(meta.cap, lx, cy2 + 0.5); g.textAlign = 'left';
      g.globalAlpha = 1;
    }
    setShape(opts.shape || 'cup');
    requestAnimationFrame(frame);
    return { setShape, pause() { running = false; }, play() { running = true; } };
  };
})();
