// Builds the crawlable French and German pages: the home page, fr/index.html and de/index.html,
// from index.html (English, the source) and assets/i18n.js (FR/DE strings); and each case page in CASES,
// fr/work/<slug>/index.html and de/work/<slug>/index.html, from work/<slug>/index.html and its own i18n.js.
// Run after any change to either file:  node tools/build-locales.mjs
// tools/check-locales.mjs fails when the committed pages are out of date.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://webwerk.lu';
export const LOCALES = {
  fr: { path: '/fr/', og: 'fr_LU' },
  de: { path: '/de/', og: 'de_LU' },
};
const OG_EN = 'en_GB';
// case pages: path (English, under the site root) -> its FR/DE strings
export const CASES = {
  '/work/ida-nefes/': 'assets/work/ida-nefes/i18n.js',
  '/about/': 'assets/about/i18n.js',
  '/work/': 'assets/work/i18n.js',
  '/work/the-ember-review/': 'assets/work/emberreview/i18n.js',
  '/work/books-worth-reading/': 'assets/work/bwr/i18n.js',
  '/work/lounbreck/': 'assets/work/lounbreck/i18n.js',
  '/work/pasharo/': 'assets/work/pasharo/i18n.js',
  '/work/lux-lucis-consulting/': 'assets/work/luxlucis/i18n.js',
  '/contact/': 'assets/contact/i18n.js',
  '/web-design-luxembourg/': 'assets/web-design/i18n.js',
};

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = s => esc(s).replace(/"/g, '&quot;');

export function loadDict(file = 'assets/i18n.js') {
  const src = readFileSync(join(ROOT, file), 'utf8');
  const ctx = { window: {} };
  vm.runInNewContext(src, ctx);
  return ctx.window.WW_I18N;
}

// Replace exactly one match of re in html, or throw: a silent miss would ship an English tag on a French page.
function once(html, re, fn, what) {
  let n = 0;
  const out = html.replace(re, (...m) => { n++; return fn(...m); });
  if (n !== 1) throw new Error(`${what}: expected 1 match, found ${n}`);
  return out;
}

// links to the About page carry data-t nav_about or us_more: point them at this language's copy
const aboutLinks = (html, lang) => html.replace(/<a\b([^>]*?) href="\/about\/"([^>]*\sdata-t="(?:nav_about|us_more)")/g, (m, pre, rest) => `<a${pre} href="${LOCALES[lang].path}about/"${rest}`)
  // links to an inner page carry data-path (its English path): point them at this language's copy
  .replace(/(<a\b[^>]*\shref=")[^"]*("[^>]*\sdata-path="([^"]*)")/g, (m, a, b, path) => `${a}${LOCALES[lang].path.slice(0, -1)}${path}${b}`);

function need(dict, key, lang) {
  const v = dict[key];
  if (!v) throw new Error(`assets/i18n.js ${lang}.${key} is missing; the ${lang} page needs it`);
  return v;
}

export function render(lang, html, dict) {
  const L = LOCALES[lang], T = dict[lang], url = SITE + L.path;
  const title = need(T, 'meta_title', lang), desc = need(T, 'meta_desc', lang), ogDesc = need(T, 'og_desc', lang);

  html = once(html, /<html lang="en">/, () => `<html lang="${lang}">`, 'html lang');
  html = once(html, /<link rel="canonical" href="https:\/\/webwerk\.lu\/">/, () => `<link rel="canonical" href="${url}">`, 'canonical');
  html = once(html, /<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`, 'title');
  html = once(html, /<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${attr(desc)}">`, 'meta description');
  html = once(html, /<meta property="og:title" content="[^"]*">/, () => `<meta property="og:title" content="${attr(title)}">`, 'og:title');
  html = once(html, /<meta property="og:description" content="[^"]*">/, () => `<meta property="og:description" content="${attr(ogDesc)}">`, 'og:description');
  html = once(html, /<meta property="og:url" content="[^"]*">/, () => `<meta property="og:url" content="${url}">`, 'og:url');
  html = once(html, /<meta name="twitter:title" content="[^"]*">/, () => `<meta name="twitter:title" content="${attr(title)}">`, 'twitter:title');
  html = once(html, /<meta name="twitter:description" content="[^"]*">/, () => `<meta name="twitter:description" content="${attr(ogDesc)}">`, 'twitter:description');
  // og:locale: this page's locale first, the other two as alternates
  const others = [OG_EN, ...Object.entries(LOCALES).filter(([k]) => k !== lang).map(([, v]) => v.og)];
  html = once(html, /<meta property="og:locale" content="[^"]*">(?:\s*<meta property="og:locale:alternate" content="[^"]*">)+/,
    () => [`<meta property="og:locale" content="${L.og}">`, ...others.map(o => `<meta property="og:locale:alternate" content="${o}">`)].join('\n'), 'og:locale block');
  html = once(html, /"description":"Web design studio in Luxembourg\."/, () => `"description":${JSON.stringify(need(T, 'lead', lang))}`, 'JSON-LD description');

  // language switch: the current language carries aria-current
  html = once(html, /(<div class="lang">)([\s\S]*?)(<\/div>)/, (m, a, links, b) =>
    a + links.replace(/ aria-current="true"/g, '').replace(new RegExp(`(<a href="[^"]*")( lang="${lang}")`), '$1 aria-current="true"$2') + b, 'language switch');

  // every data-t element: the translated text, with the English kept in data-en for the in-page switch
  html = html.replace(/(<(\w+)\b[^>]*\sdata-t="([a-z0-9_]+)")([^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, rest, text, close) => {
    const tr = T[key];
    return tr ? `${open} data-en="${text.replace(/"/g, '&quot;')}"${rest}${esc(tr)}${close}` : m;
  });
  html = html.replace(/alt="[^"]*"( data-ta="([a-z0-9_]+)")/g, (m, rest, key) => T[key] ? `alt="${attr(T[key])}"${rest}` : m);

  // links home (data-home) point at this language's home page
  html = html.replace(/(<a\b[^>]*\shref=")\/(#[^"]*|)("[^>]*\sdata-home="\2")/g, (m, a, hash, b) => `${a}${L.path}${hash}${b}`);
  html = aboutLinks(html, lang);
  // the note goes after the doctype: anything before it would put the page in quirks mode
  return once(html, /^<!doctype html>\r?\n/i, m => m + '<!-- Generated by tools/build-locales.mjs from index.html + assets/i18n.js. Do not edit; edit those and rebuild. -->\n', 'doctype');
}

// A case page's JSON-LD (written in English by build-work.mjs or by hand): this language's URLs, title, description
// and breadcrumb. Stable ids (/#studio, /#website, /#can, /#melis) stay as they are. Runs before the <head> is
// translated, so the English strings are read from the English tags.
const unesc = s => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function localizeLd(html, lang, path, url, tr) {
  const m = html.match(/(<script type="application\/ld\+json">\n)([^\n]*)(\n<\/script>)/);
  if (!m) return html;
  const en = re => { const x = html.match(re); if (!x) throw new Error(`${path}: ${re} missing`); return unesc(x[1]); };
  const swap = (s, a, b) => s.split(a).join(b);
  let ld = m[2];
  ld = swap(ld, `"${SITE}${path}`, `"${url}`);
  ld = swap(ld, `"${SITE}/work/`, `"${SITE}${LOCALES[lang].path}work/`);
  ld = swap(ld, `"item":"${SITE}/"`, `"item":"${SITE}${LOCALES[lang].path}"`);
  ld = swap(ld, `"inLanguage":"en"`, `"inLanguage":"${lang}"`);
  ld = swap(ld, JSON.stringify(en(/<title>([^<]*)<\/title>/)), JSON.stringify(tr.title));
  ld = swap(ld, JSON.stringify(en(/<meta name="description" content="([^"]*)">/)), JSON.stringify(tr.desc));
  ld = swap(ld, JSON.stringify(en(/<meta property="og:description" content="([^"]*)">/)), JSON.stringify(tr.ogDesc));
  for (const [enName, name] of Object.entries(tr.names)) if (name) ld = swap(ld, `"name":${JSON.stringify(enName)}`, `"name":${JSON.stringify(name)}`);
  return html.replace(m[0], () => m[1] + ld.replace(/</g, '\\u003c') + m[3]);
}

// A case page: the same steps as the home page, without the home-only parts (JSON-LD, the work caption).
// Its links home (data-home) and its language switch point at the language's own copies.
export function renderCase(lang, html, dict, path) {
  const L = LOCALES[lang], T = dict[lang], url = SITE + L.path.slice(0, -1) + path;
  const title = need(T, 'meta_title', lang), desc = need(T, 'meta_desc', lang), ogDesc = need(T, 'og_desc', lang);
  html = localizeLd(html, lang, path, url, { title, desc, ogDesc, names: { 'Web design': T.crumb, Work: T.nav_work, 'About us': T.nav_about, Contact: T.nav_contact } });
  html = once(html, /<html lang="en">/, () => `<html lang="${lang}">`, 'html lang');
  html = once(html, new RegExp(`<link rel="canonical" href="${SITE}${path}">`), () => `<link rel="canonical" href="${url}">`, 'canonical');
  html = once(html, /<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`, 'title');
  html = once(html, /<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${attr(desc)}">`, 'meta description');
  html = once(html, /<meta property="og:title" content="[^"]*">/, () => `<meta property="og:title" content="${attr(title)}">`, 'og:title');
  html = once(html, /<meta property="og:description" content="[^"]*">/, () => `<meta property="og:description" content="${attr(ogDesc)}">`, 'og:description');
  html = once(html, /<meta property="og:url" content="[^"]*">/, () => `<meta property="og:url" content="${url}">`, 'og:url');
  html = once(html, /<meta name="twitter:title" content="[^"]*">/, () => `<meta name="twitter:title" content="${attr(title)}">`, 'twitter:title');
  html = once(html, /<meta name="twitter:description" content="[^"]*">/, () => `<meta name="twitter:description" content="${attr(ogDesc)}">`, 'twitter:description');
  const others = [OG_EN, ...Object.entries(LOCALES).filter(([k]) => k !== lang).map(([, v]) => v.og)];
  html = once(html, /<meta property="og:locale" content="[^"]*">(?:\s*<meta property="og:locale:alternate" content="[^"]*">)+/,
    () => [`<meta property="og:locale" content="${L.og}">`, ...others.map(o => `<meta property="og:locale:alternate" content="${o}">`)].join('\n'), 'og:locale block');
  html = once(html, /(<div class="lang">)([\s\S]*?)(<\/div>)/, (m, a, links, b) =>
    a + links.replace(/ aria-current="true"/g, '').replace(new RegExp(`(<a href="[^"]*")( lang="${lang}")`), '$1 aria-current="true"$2') + b, 'language switch');
  html = html.replace(/(<a\b[^>]*\shref=")\/(#[^"]*|)("[^>]*\sdata-home="\2")/g, (m, a, hash, b) => `${a}${L.path}${hash}${b}`);
  html = html.replace(/(<(\w+)\b[^>]*\sdata-t="([a-z0-9_]+)")([^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, rest, text, close) => {
    const tr = T[key];
    return tr ? `${open} data-en="${text.replace(/"/g, '&quot;')}"${rest}${esc(tr)}${close}` : m;
  });
  html = html.replace(/alt="[^"]*"( data-ta="([a-z0-9_]+)")/g, (m, rest, key) => T[key] ? `alt="${attr(T[key])}"${rest}` : m);
  html = aboutLinks(html, lang);
  return once(html, /^<!doctype html>\r?\n/i, m => m + '<!-- Generated by tools/build-locales.mjs from ' + path.slice(1) + 'index.html + ' + CASES[path] + '. Do not edit; edit those and rebuild. -->\n', 'doctype');
}

// LF only: a Windows checkout has CRLF, which localizeLd would not match, leaving the JSON-LD in English
const readLf = file => readFileSync(join(ROOT, file), 'utf8').replace(/\r\n/g, '\n');

export function buildAll() {
  const html = readLf('index.html'), dict = loadDict();
  const out = Object.fromEntries(Object.keys(LOCALES).map(l => [`${l}/index.html`, render(l, html, dict)]));
  for (const [path, dfile] of Object.entries(CASES)) {
    const src = readLf(path.slice(1) + 'index.html'), d = loadDict(dfile);
    for (const l of Object.keys(LOCALES)) out[`${l}${path}index.html`] = renderCase(l, src, d, path);
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const [file, out] of Object.entries(buildAll())) {
    mkdirSync(join(ROOT, dirname(file)), { recursive: true });
    writeFileSync(join(ROOT, file), out);
    console.log('wrote', file);
  }
}
