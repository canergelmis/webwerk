// assets/site.js: what every inner page shares (work index, case pages, services, about, contact).
// Quiet reveals (.rv → .in), and the language switch: English is in the markup, FR/DE come from window.WW_I18N
// (each page loads its own strings first). /fr/... and /de/... are the same pages pre-rendered by
// tools/build-locales.mjs, with the English kept in data-en. A switch swaps the text in place, moves the address,
// and points the site's own links (data-home: the home page; data-path: an inner page) at that language.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els = document.querySelectorAll('.rv');
  if (reduce || !('IntersectionObserver' in window)) els.forEach(e => e.classList.add('in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
    els.forEach(e => io.observe(e));
  }

  // page titles (.ttl) stay on one line: the CSS size is the cap, shrunk to fit the column in any language.
  // Runs before the dust samples the title (dust.js waits for document.fonts.ready, registered after this).
  const ttls = [...document.querySelectorAll('.ttl')];
  function fit() {
    ttls.forEach(el => {
      el.style.fontSize = ''; const cap = parseFloat(getComputedStyle(el).fontSize);
      const avail = el.parentElement.clientWidth - parseFloat(getComputedStyle(el.parentElement).paddingLeft) - parseFloat(getComputedStyle(el.parentElement).paddingRight);
      const rg = document.createRange(); rg.selectNodeContents(el); const w = rg.getBoundingClientRect().width;   // the text itself, not its (possibly stretched) box
      if (w > avail) el.style.fontSize = Math.floor(cap * avail / w * .985) + 'px';
    });
  }
  fit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  addEventListener('resize', fit); addEventListener('ww:lang', fit);

  const D = window.WW_I18N || {}, tx = [...document.querySelectorAll('[data-t]')];
  tx.forEach(el => { if (!('en' in el.dataset)) el.dataset.en = el.textContent; });
  const links = [...document.querySelectorAll('.lang a[lang]')];
  window.wwT = (key, en) => { const l = document.documentElement.lang; return (D[l] && D[l][key]) || en; };
  function setLang(l) {
    document.documentElement.lang = l;
    tx.forEach(el => { el.textContent = (D[l] && D[l][el.dataset.t]) || el.dataset.en; });
    links.forEach(a => a.toggleAttribute('aria-current', a.lang === l));
    document.querySelectorAll('a[data-home]').forEach(a => { a.href = (l === 'en' ? '/' : '/' + l + '/') + a.dataset.home; });
    document.querySelectorAll('a[data-path]').forEach(a => { a.href = (l === 'en' ? '' : '/' + l) + a.dataset.path; });
    try { localStorage.setItem('webwerk_lang', l); } catch (e) {}
    dispatchEvent(new Event('ww:lang'));
  }
  const go = a => { try { history.replaceState(null, '', a.getAttribute('href')); } catch (e) {} };
  links.forEach(a => a.addEventListener('click', e => { e.preventDefault(); setLang(a.lang); go(a); }));
  if (document.documentElement.lang !== 'en') return;
  let saved = 'en'; try { saved = localStorage.getItem('webwerk_lang') || 'en'; } catch (e) {}
  if (saved !== 'en' && D[saved]) { setLang(saved); go(links.find(a => a.lang === saved)); }
})();
