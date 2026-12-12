/**
 * Submit page URLs to IndexNow (Bing, Yandex, etc.).
 *
 *   node scripts/indexnow.mjs --dry-run            # list what would be sent (all sitemap URLs)
 *   node scripts/indexnow.mjs                      # submit every URL in dist/sitemap.xml
 *   node scripts/indexnow.mjs --live               # read the live https://ainexustools.online/sitemap.xml instead
 *   node scripts/indexnow.mjs --since-days 2       # only URLs whose sitemap <lastmod> is within N days (used by deploy.yml)
 *   node scripts/indexnow.mjs --filter /blog/      # only URLs whose path contains the text
 *   node scripts/indexnow.mjs --url https://ainexustools.online/blog/x/ --url ...   # explicit URLs
 *
 * The key file must be live at https://<host>/<key>.txt (public/<key>.txt). Run this AFTER deploy.
 */
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOST = 'ainexustools.online';
const KEY = 'c77b73bf52984321a0009ddd249c0a20';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const BATCH = 10000; // IndexNow limit per request

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const values = (n) => args.flatMap((a, i) => (a === n && args[i + 1] ? [args[i + 1]] : []));

async function sitemapUrls() {
  let xml;
  if (flag('--live')) {
    const res = await fetch(`https://${HOST}/sitemap.xml`);
    if (!res.ok) throw new Error(`Could not fetch live sitemap: HTTP ${res.status}`);
    xml = await res.text();
  } else {
    const file = resolve(root, 'dist', 'sitemap.xml');
    if (!existsSync(file)) throw new Error('dist/sitemap.xml not found. Run `npm run build` or use --live.');
    xml = readFileSync(file, 'utf8');
  }
  const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
    loc: (m[1].match(/<loc>\s*([^<\s]+)\s*<\/loc>/) || [])[1],
    lastmod: (m[1].match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/) || [])[1],
  })).filter((e) => e.loc);
  const days = Number(values('--since-days')[0]);
  if (!days) return entries.map((e) => e.loc);
  const cutoff = new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);
  return entries.filter((e) => e.lastmod && e.lastmod >= cutoff).map((e) => e.loc);
}

let urls = values('--url');
if (urls.length === 0) urls = await sitemapUrls();
const filter = values('--filter')[0];
if (filter) urls = urls.filter((u) => u.includes(filter));
urls = [...new Set(urls)].filter((u) => new URL(u).hostname === HOST);

if (urls.length === 0) {
  console.log('No URLs to submit.');
  process.exit(0);
}
console.log(`${urls.length} URL(s) for ${HOST}`);
if (flag('--dry-run')) {
  urls.slice(0, 10).forEach((u) => console.log('  ' + u));
  if (urls.length > 10) console.log(`  ... and ${urls.length - 10} more`);
  console.log('Dry run: nothing submitted.');
  process.exit(0);
}

let failed = false;
for (let i = 0; i < urls.length; i += BATCH) {
  const batch = urls.slice(i, i + BATCH);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: batch }),
  });
  // 200 = received, 202 = received and key validation pending. Anything else is a problem.
  const ok = res.status === 200 || res.status === 202;
  console.log(`${ok ? 'OK ' : 'ERR'} HTTP ${res.status} (${batch.length} URLs)${ok ? '' : ' ' + (await res.text())}`);
  if (!ok) failed = true;
}
process.exit(failed ? 1 : 0);
