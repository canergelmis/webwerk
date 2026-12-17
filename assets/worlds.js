// assets/worlds.js: what moves inside the frames and on the project pages.
// Posters play only while on screen; scroll stages draw numbered frames; everything rests under reduced motion.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const all = s => [...document.querySelectorAll(s)];

  // posters and loops: load and play in view, rest out of view
  const seen = new Map();
  const io = new IntersectionObserver(es => es.forEach(e => { const f = seen.get(e.target); if (f) f(e.isIntersecting); }), { rootMargin: '80px 0px' });
  const watch = (el, f) => { seen.set(el, f); io.observe(el); };
  all('video[data-src]').forEach(v => {
    if (calm) return;
    watch(v, on => { if (on) { if (!v.src) v.src = v.dataset.src; const p = v.play(); if (p) p.catch(() => {}); } else v.pause(); });
  });

  // a stack where each picture arrives over the last (Ember covers, Ramen banners)
  all('[data-cycle]').forEach(box => {
    const im = [...box.querySelectorAll('img')]; let k = 0, t = 0;
    im.forEach((e, i) => { e.style.zIndex = i ? 0 : 1; }); im[0].classList.add('on');
    if (calm) return;
    let z = 1;
    const step = () => { im.forEach(e => e.classList.remove('off')); im[k].classList.replace('on', 'off'); k = (k + 1) % im.length;
      const e = im[k]; if (e.dataset.src) { e.src = e.dataset.src; delete e.dataset.src; }
      e.style.zIndex = ++z; e.classList.add('on'); };
    watch(box, on => { clearInterval(t); if (on) t = setInterval(step, +box.dataset.cycle); });
  });

  // Lounbreck: the days add up to the 35th, then start again
  all('.days').forEach(box => {
    for (let i = 0; i < 35; i++) box.append(document.createElement('i'));
    const d = [...box.children]; let n = calm ? 35 : 9, t = 0, hold = 0;
    const draw = () => d.forEach((e, i) => e.classList.toggle('on', i < n)); draw();
    if (calm) return;
    watch(box, on => { clearInterval(t); if (on) t = setInterval(() => { if (n === 35 && hold++ < 16) return; hold = 0; n = n === 35 ? 0 : n + 1; draw(); }, 130); });
  });
  all('.frame').forEach(f => watch(f, on => f.classList.toggle('still', !on)));

  // how far an element has travelled up the screen, 0..1
  const rise = (el, from = .95, to = .35) => { const r = el.getBoundingClientRect(), h = innerHeight; return Math.min(1, Math.max(0, (h * from - r.top) / (h * (from - to)))); };
  const jobs = [];

  // scroll stages: <section class="stage" data-dir data-n> <canvas>
  all('.stage').forEach(s => {
    const c = s.querySelector('canvas'), x = c.getContext('2d'), n = +s.dataset.n, im = []; let cur = 0, want = 0, shown = -1;
    const load = i => { if (im[i] || i < 0 || i >= n) return; const e = new Image(); im[i] = e; e.onload = () => { e.ok = 1; shown = -1; paint(); }; e.src = `${s.dataset.dir}/${String(i).padStart(2, '0')}.webp`; };
    const paint = () => { const i = Math.round(cur); if (i === shown) return; let j = -1;
      for (let d = 0; d < n && j < 0; d++) { if (im[i - d] && im[i - d].ok) j = i - d; else if (im[i + d] && im[i + d].ok) j = i + d; }
      if (j < 0) return; if (j === i) shown = i; x.drawImage(im[j], 0, 0, c.width, c.height); };
    if (calm) { cur = n - 1; load(n - 1); return; }
    load(0);
    let begun = 0;
    watch(s, on => { if (!on || begun) return; begun = 1; for (let i = 0; i < n; i += 6) load(i); setTimeout(() => { for (let i = 0; i < n; i++) load(i); }, 350); });
    jobs.push(() => { const r = s.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight) / .88)); want = p * (n - 1);
      cur += (want - cur) * .22; if (Math.abs(want - cur) < .05) cur = want; paint(); return cur !== want; });
  });
  // Ramen banners unroll as they come up the screen
  all('.cloth div').forEach(d => { if (!calm) jobs.push(() => { d.style.setProperty('--k', rise(d, .92, .3)); }); });
  // Ember covers run past in two rows
  all('.belt').forEach(b => { if (!calm) jobs.push(() => { const p = rise(b, 1, -.6); [...b.children].forEach((r, i) => { const w = r.scrollWidth - innerWidth; r.style.transform = `translateX(${-(i % 2 ? 1 - p : p) * w}px)`; }); }); });
  // Lounbreck: one scroll, thirty-five days
  all('.day35').forEach(g => { for (let i = 1; i < 36; i++) { const b = document.createElement('b'); b.textContent = i; g.append(b); } const d = [...g.children];
    const set = n => d.forEach((e, i) => e.classList.toggle('on', i < n)); if (calm) set(35); else jobs.push(() => set(Math.round(rise(g, .85, .12) * 35))); });

  if (jobs.length) { let run = 0; const tick = () => { run = 0; let more = false; for (const j of jobs) more = j() || more; if (more) kick(); };
    const kick = () => { if (!run) run = requestAnimationFrame(tick); };
    addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick); kick(); }
})();
