// Writes <lastmod> into sitemap.xml: the day each page's own HTML last changed in git, or today when it has
// uncommitted changes. Never the build date for every page: search engines ignore a sitemap whose dates are not true.
// Run last, before the commit:  node tools/sitemap-lastmod.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8' }).trim();
const today = new Date().toLocaleDateString('sv');   // local YYYY-MM-DD, like git's %cs

const changed = file => {
  const last = git('log', '-1', '--format=%cs', '--', file);
  return !last || git('diff', 'HEAD', '--name-only', '--', file) ? today : last;
};

const map = join(ROOT, 'sitemap.xml'), src = readFileSync(map, 'utf8'), nl = src.includes('\r\n') ? '\r\n' : '\n';
let n = 0;
const out = src.replace(/[ \t]*<lastmod>[^<]*<\/lastmod>\r?\n/g, '')
  .replace(/^([ \t]*)<loc>https:\/\/webwerk\.lu(\/[^<]*)<\/loc>/gm, (m, pad, path) => {
    n++;
    return `${m}${nl}${pad}<lastmod>${changed(path.slice(1) + 'index.html')}</lastmod>`;
  });
writeFileSync(map, out);
console.log(`sitemap.xml: ${n} dates`);
