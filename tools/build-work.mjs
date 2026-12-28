// Writes the project wall and the project pages from tools/work-data.mjs, in English, with their FR/DE strings:
//   work/index.html, work/<slug>/index.html, assets/work/<dir>/i18n.js, assets/work/i18n.js,
//   and the wall + its strings inside index.html and assets/i18n.js (between the wall markers).
// Run:  node tools/build-work.mjs && node tools/build-locales.mjs && node tools/sitemap-lastmod.mjs
import { readFileSync, writeFileSync, mkdirSync, openSync, readSync, closeSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { P, ALTS } from './work-data.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = s => esc(s).replace(/"/g, '&quot;');

const COMMON = {
  nav_work: ['Work', 'Projets', 'Arbeiten'],
  nav_about: ['About', 'À propos', 'Über uns'],
  nav_contact: ['Contact', 'Contact', 'Kontakt'],
  legal: ['Legal notice', 'Mentions légales', 'Impressum'],
  foot_place: ['Webwerk, Luxembourg', 'Webwerk, Luxembourg', 'Webwerk, Luxemburg'],
  dlu: ['Member of Design Luxembourg', 'Membre de Design Luxembourg', 'Mitglied von Design Luxembourg'],
  cta: ["Let's build yours.", 'Construisons le vôtre.', 'Sprechen wir über Ihr Projekt.'],
};
const BY = ['By Webwerk, a web design agency in Luxembourg.', 'Par Webwerk, agence de web design à Luxembourg.', 'Von Webwerk, einer Webdesign-Agentur in Luxemburg.'];
const NEXT = ['Next project', 'Projet suivant', 'Nächstes Projekt'];
const LIVE = ['Visit the site', 'Voir le site', 'Zur Website'];
const OPEN = ['Open the concept', 'Ouvrir le concept', 'Konzept öffnen'];

// the real size of a webp, so width/height always match the file (no layout shift, no stretching)
function size(src) {
  const b = Buffer.alloc(30), f = openSync(join(ROOT, src), 'r'); readSync(f, b, 0, 30, 0); closeSync(f);
  const kind = b.toString('latin1', 12, 16);
  if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (kind === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}

// t(key, [en, fr, de]) registers a string for the page being written; returns the attribute, ">" and the English text
let dict;
const t = (key, v) => { dict[key] = v; return ` data-t="${key}">${esc(v[0])}`; };
let altN = 0;
const ta = alt => { const v = ALTS[alt]; if (!v) { if (alt) console.warn('no FR/DE alt for: ' + alt); return ''; } const k = 'alt_' + (++altN); dict[k] = [alt, ...v]; return ` data-ta="${k}"`; };
const h = {
  t,
  video: (src, w, ht) => `<video data-src="${src}.mp4" poster="${src}.webp" width="${w}" height="${ht}" muted loop playsinline preload="none" aria-hidden="true"></video>`,
  // alt text is English in the markup; ALTS gives its French and German, which build-locales writes into /fr/ and /de/ (data-ta)
  img: (src, alt, cls = '') => { const [w, ht] = size(src); return `<img src="${src}" alt="${attr(alt)}"${ta(alt)} width="${w}" height="${ht}" loading="lazy" decoding="async"${cls && ` class="${cls}"`}>`; },
  // a screenshot of a client site: the laptop capture, and on phones the phone capture of the same page
  shot: (src, msrc, alt) => { const [w, ht] = size(src), [mw, mh] = size(msrc); return `<picture><source media="(max-width:700px)" srcset="${msrc}" width="${mw}" height="${mh}"><img src="${src}" alt="${attr(alt)}"${ta(alt)} width="${w}" height="${ht}" loading="lazy" decoding="async"></picture>`; },
  say: (k, head, paras, flip) => `
  <section class="col say${flip ? ' flip' : ''}"><h2 class="hd"${t(k, head)}</h2><div>${paras.map((p, i) => `<p${t(`${k}_${i + 1}`, p)}</p>`).join('')}</div></section>`,
  stage: (dir, n, cls, cw, ch, inner, style = '') => `
  <section class="stage ${cls}" data-dir="/assets/worlds/${dir}" data-n="${n}"><div class="pin">${inner}<canvas width="${cw}" height="${ch}" style="--ar:${cw}/${ch}${style}" aria-hidden="true"></canvas></div></section>`,
};

// ---------- the wall: one frame per project ----------
const frame = p => `<span class="frame w-${p.w}" style="view-transition-name:w-${p.w}">${p.frame(h)}<span class="nm">${esc(p.name)}</span></span>`;
const tile = p => `
      <li class="w-${p.w}"><a class="poster" href="/work/${p.slug}/" data-path="/work/${p.slug}/">${frame(p)}<span class="cap"${t('cap_' + p.w, p.cap)}</span></a></li>`;
const group = g => P.filter(p => p.group === g).map(tile).join('');
// on the home page the frames speak for themselves: the heading is kept for screen readers only
const wall = (H, quiet) => `
    <${H} class="wh${quiet ? ' sr' : ''}" id="wh"${t('w_h', ['Our work', 'Nos réalisations', 'Unsere Arbeiten'])}</${H}>
    <ul class="wall">${group('work')}
    </ul>
${P.some(p => p.group === 'concept') ? `<div class="whead"><h2 class="wh"${t('wc_h', ['Concepts', 'Concepts', 'Konzepte'])}</h2><p${t('wc_p', ['Three restaurants in Luxembourg that we redesigned on our own initiative. None of them commissioned it.', 'Trois restaurants du Luxembourg que nous avons repensés de notre propre initiative. Aucun ne nous l’a commandé.', 'Drei Restaurants in Luxemburg, die wir aus eigenem Antrieb neu gestaltet haben. Keines hat es beauftragt.'])}</p></div>
    <ul class="wall">${group('concept')}
    </ul>` : ''}`;

// ---------- page shell ----------
// structured data (schema.org JSON-LD): the page, what it shows, and where it sits. build-locales.mjs localizes it for /fr/ and /de/.
const SITE = 'https://webwerk.lu', STUDIO = { '@id': SITE + '/#studio' };
const ldPage = ({ path, title, desc, type = 'WebPage', main, crumb, extra = [] }) => {
  const url = SITE + path, crumbs = [['Webwerk', SITE + '/'], ...(crumb || [])];
  return [{ '@type': type, '@id': url, url, name: title, description: desc, inLanguage: 'en',
    isPartOf: { '@id': SITE + '/#website' }, publisher: STUDIO, breadcrumb: { '@id': url + '#breadcrumb' }, ...(main ? { mainEntity: main } : {}) },
  { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
    itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) }, ...extra];
};
const ldTag = graph => `\n<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}\n</script>`;

const head = ({ path, title, desc, og, image, color, robots = '', ld = '' }) => `<!doctype html>
<!-- Written by tools/build-work.mjs from tools/work-data.mjs. Edit those, not this file. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${attr(desc)}">${robots}
<link rel="canonical" href="https://webwerk.lu${path}">
<link rel="alternate" hreflang="en" href="https://webwerk.lu${path}">
<link rel="alternate" hreflang="fr" href="https://webwerk.lu/fr${path}">
<link rel="alternate" hreflang="de" href="https://webwerk.lu/de${path}">
<link rel="alternate" hreflang="x-default" href="https://webwerk.lu${path}">
<meta property="og:type" content="website">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(og)}">
<meta property="og:locale" content="en_GB">
<meta property="og:locale:alternate" content="fr_LU">
<meta property="og:locale:alternate" content="de_LU">
<meta property="og:url" content="https://webwerk.lu${path}">
<meta property="og:image" content="https://webwerk.lu${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(title)}">
<meta name="twitter:description" content="${attr(og)}">
<meta name="twitter:image" content="https://webwerk.lu${image}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="${color}">${ld}
<link rel="preload" href="/fonts/archivo-var-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/fonts/archivo-var.css">
<link rel="stylesheet" href="/assets/worlds.css?v=9">
</head>`;
const links = here => `<a href="/work/" data-path="/work/"${here ? ' aria-current="page"' : ''}${t('nav_work', COMMON.nav_work)}</a>
    <a href="/about/" data-path="/about/"${t('nav_about', COMMON.nav_about)}</a>
    <a href="/contact/" data-path="/contact/"${t('nav_contact', COMMON.nav_contact)}</a>`;
const top = (path, here) => `
<header class="top">
  <a class="wm" href="/" data-home="" aria-label="Webwerk">WEB<span class="sl">/</span>WERK</a>
  <nav class="nav" aria-label="Main">
    ${links(here)}
    <div class="lang"><a href="${path}" aria-current="true" lang="en" hreflang="en">EN</a><a href="/fr${path}" lang="fr" hreflang="fr">FR</a><a href="/de${path}" lang="de" hreflang="de">DE</a></div>
  </nav>
</header>`;
const end = i18n => `
<footer class="end"><div class="pad">
  <a class="cta" href="/contact/" data-path="/contact/"${t('cta', COMMON.cta)}</a>
  <nav aria-label="Footer">
    ${links()}
    <a href="/legal/"${t('legal', COMMON.legal)}</a>
    <span${t('foot_place', COMMON.foot_place)}</span>
  </nav>
  <a class="dlu" href="https://www.designluxembourg.lu/" target="_blank" rel="noopener"><span${t('dlu', COMMON.dlu)}</span><i aria-hidden="true"></i></a>
</div></footer>
<script src="/${i18n}"></script>
<script src="/assets/site.js"></script>
<script src="/assets/worlds.js?v=3"></script>
<!-- privacy-friendly, cookieless analytics (no consent banner needed); disclosed on /legal/ -->
<script data-goatcounter="https://webwerklu.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
`;

const save = (file, s) => { mkdirSync(dirname(join(ROOT, file)), { recursive: true }); writeFileSync(join(ROOT, file), s); console.log('wrote', file); };
const strings = i => Object.fromEntries(Object.entries(dict).map(([k, v]) => [k, v[i]]));
const saveDict = file => save(file, `// FR/DE strings (English is in the markup). Written by tools/build-work.mjs; edit tools/work-data.mjs.\nwindow.WW_I18N = ${JSON.stringify({ fr: strings(1), de: strings(2) }, null, 1)};\n`);

// ---------- one page per project ----------
P.forEach((p, i) => {
  dict = {}; altN = 0;
  const path = `/work/${p.slug}/`, i18n = `assets/work/${p.dir}/i18n.js`, n = P[(i + 1) % P.length], concept = p.group === 'concept';
  const titles = [0, 1, 2].map(k => p.title ? `${p.name}${k === 1 ? ' :' : ':'} ${p.title[k]} · Webwerk` : `${p.name} · Webwerk`), title = titles[0], vt = `view-transition-name:w-${p.w}`;
  dict.meta_title = titles; dict.meta_desc = p.cap.map((c, k) => `${c} ${BY[k]}`); dict.og_desc = p.cap;
  // the opening: the name, what the brand is, what we did. Nothing else is said on the page.
  const h1 = `<div class="col"><h1 class="hd">${esc(p.name)}</h1><div class="intro"><p${t('about', p.about || p.scope)}</p><p${t('did', p.did || p.made)}</p></div></div>`;
  const hero = p.stage ? h.stage(...p.stage, h1, ';' + vt) : `
  <section class="open">${h1}${p.media ? `
  <div class="col still-hero"><div class="scr" style="${vt}">${p.media(h).replace(' loading="lazy"', '')}</div></div>` : ''}</section>`;
  save(`work/${p.slug}/index.html`, head({ path, title, desc: dict.meta_desc[0], og: p.cap[0], image: `/assets/work/${p.dir}/og.jpg`, color: p.color,
    robots: concept ? '\n<meta name="robots" content="noindex">' : '',
    ld: concept ? '' : ldTag(ldPage({ path, title, desc: dict.meta_desc[0], main: { '@id': SITE + path + '#work' },
      crumb: [['Work', SITE + '/work/'], [p.name, SITE + path]],
      extra: [{ '@type': 'CreativeWork', '@id': SITE + path + '#work', name: p.name, description: p.cap[0],
        creator: STUDIO, image: SITE + `/assets/work/${p.dir}/og.jpg`, ...(/^https:/.test(p.url) ? { url: p.url } : {}) }] })) }) + `
<body class="world w-${p.w}">` + top(path) + `
<main>${hero}${p.body(h)}
  <div class="col made">${(p.links || [[p.url, concept ? OPEN : LIVE]]).map(([u, label], k) => `<a class="go" href="${u}"${concept ? '' : ' target="_blank" rel="noopener"'}${t('go' + (k || ''), label)}</a>`).join('')}</div>
</main>
<a class="next w-${n.w}" href="/work/${n.slug}/" data-path="/work/${n.slug}/"><span class="col in"><span><small${t('next', NEXT)}</small><span class="hd">${esc(n.name)}</span></span>${frame(n)}</span></a>` + end(i18n));
  saveDict(i18n);
});

// ---------- the work page ----------
dict = {
  meta_title: ['Work: websites, logos, print and packaging · Webwerk', 'Réalisations : sites web, logos, imprimés et emballages · Webwerk', 'Arbeiten: Websites, Logos, Drucksachen und Verpackungen · Webwerk'],
  meta_desc: ['Websites, logos, print and packaging designed and built by Webwerk, a web design studio in Luxembourg.', 'Sites web, logos, imprimés et emballages conçus et réalisés par Webwerk, studio de web design à Luxembourg.', 'Websites, Logos, Drucksachen und Verpackungen, gestaltet und gebaut von Webwerk, einem Webdesign-Studio in Luxemburg.'],
  og_desc: ['One studio, a different world for every client.', 'Un studio, un monde différent pour chaque client.', 'Ein Studio, für jeden Kunden eine eigene Welt.'],
};
save('work/index.html', head({ path: '/work/', title: dict.meta_title[0], desc: dict.meta_desc[0], og: dict.og_desc[0], image: '/og.png', color: '#f3efe7',
  ld: ldTag(ldPage({ path: '/work/', title: dict.meta_title[0], desc: dict.meta_desc[0], type: 'CollectionPage', crumb: [['Work', SITE + '/work/']],
    main: { '@type': 'ItemList', itemListElement: P.filter(p => p.group === 'work').map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${SITE}/work/${p.slug}/` })) } })) }) + `
<body class="world paper">` + top('/work/', true) + `
<main class="walls pagewalls">${wall('h1')}
</main>` + end('assets/work/i18n.js'));
saveDict('assets/work/i18n.js');

// ---------- the same wall on the home page ----------
dict = {};
function between(file, a, b, s) {
  const src = readFileSync(join(ROOT, file), 'utf8'), i = src.indexOf(a), j = src.indexOf(b);
  if (i < 0 || j < i) throw new Error(`${file}: markers ${a} ${b} missing`);
  save(file, src.slice(0, i + a.length) + s + src.slice(j));
}
between('index.html', '<!-- wall -->', '<!-- /wall -->', wall('h2', true) + '\n  ');
const lines = i => Object.entries(dict).map(([k, v]) => `\n    ${k}: ${JSON.stringify(v[i])},`).join('') + '\n    ';
between('assets/i18n.js', '/* wall fr */', '/* end fr */', lines(1));
between('assets/i18n.js', '/* wall de */', '/* end de */', lines(2));

// ---------- llms.txt: the studio in plain text, for AI assistants and answer engines (llmstxt.org) ----------
// Every line restates what the site already says; nothing here may go beyond it.
save('llms.txt', `# Webwerk

> Webwerk is a web design and branding agency in Luxembourg (we call ourselves a design studio). We design and build websites in English, French and German, and make logos, brand identities, print and packaging. The web looks the same. Yours won't.

Webwerk is run by its two partners, Melis Pilavci Ergelmis and Can Ergelmis, and is published by Lux Lucis Consulting S.à r.l. S, Luxembourg. Contact: hello@webwerk.lu. The site is in English, French (/fr/) and German (/de/).

## What we make

- Web design: we design and build websites, in as many languages as your customers speak.
- Logo and brand identity: a logo and a visual identity your customers recognize at a glance.
- Print design: brochures, flyers, menus and business cards, ready for the printer.
- Packaging design: boxes, labels and gift packaging for your products.

## Work

${P.filter(p => p.group === 'work').map(p => `- [${p.name}](${SITE}/work/${p.slug}/): ${p.cap[0]}${/^https:/.test(p.url) ? ` Live at ${p.url}` : ''}`).join('\n')}

## About

- [About us](${SITE}/about/): who we are. Melis is an industrial designer (Politecnico di Milano; Demirden Design, Istanbul; led design at Famelog). Can spent twenty years building consumer businesses, including leading marketing and Prime expansion across 16 European countries at Amazon in Luxembourg.
- [Contact](${SITE}/contact/): tell us about your business. hello@webwerk.lu

## Optional

- [Français](${SITE}/fr/)
- [Deutsch](${SITE}/de/)
- [Legal notice and privacy](${SITE}/legal/)
`);
