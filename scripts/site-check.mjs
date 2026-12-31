// Checks a running copy of the site: node scripts/site-check.mjs [https://www.thewhiteguava.in]
// Add --ban=word,word to fail when a page contains one of those words.
// Every sitemap page must load with one H1, a canonical, a share picture and valid structured data.
const ban = (process.argv.find((a) => a.startsWith('--ban=')) || '').slice(6).split(',').filter(Boolean);
const B = (process.argv.slice(2).find((a) => !a.startsWith('--')) || 'http://localhost:3120').replace(/\/$/, '');
const get = async (u) => { const r = await fetch(u, { redirect: 'manual' }); return [r.status, await r.text(), r.headers]; };
const errors = []; const titles = new Map(); const links = new Map(); const pages = [];
const home = await get(B + '/');
const csp = home[2].get('content-security-policy') || '';
for (const host of ['googletagmanager.com', 'clarity.ms']) if (!csp.includes(host)) errors.push(`Tracking is blocked: security settings do not allow ${host}`);
const [, map] = await get(B + '/sitemap.xml');
const queue = [...map.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)/g)].map((m) => m[1] || '/');
if (!queue.length) errors.push('The sitemap is empty');
const work = async (list, fn) => { const q = [...list]; await Promise.all(Array.from({ length: 6 }, async () => { let x; while ((x = q.shift()) !== undefined) await fn(x); })); };
await work(queue, async (p) => {
  const [status, s] = await get(B + p); const say = (t) => errors.push(`${p}: ${t}`);
  if (status !== 200) return say(`status ${status}`);
  for (const w of ban) if (s.toLowerCase().includes(w.toLowerCase())) say(`contains "${w}"`);
  const title = (s.match(/<title>([^<]*)/) || [])[1] || ''; const desc = (s.match(/name="description" content="([^"]*)/) || [])[1] || '';
  if ((s.match(/<h1[ >]/g) || []).length !== 1) say('needs exactly one H1');
  if (!/rel="canonical"/.test(s)) say('no canonical'); if (!/property="og:image"/.test(s)) say('no share picture');
  if (title.length > 65) say(`title has ${title.length} letters`); if (desc.length < 90 || desc.length > 165) say(`description has ${desc.length} letters`);
  if (titles.has(title)) say(`same title as ${titles.get(title)}`); titles.set(title, p);
  for (const m of s.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { say('broken structured data'); } }
  for (const m of s.matchAll(/href="(\/[^"#?]*)/g)) if (!/^\/(_next|api)/.test(m[1])) links.set(m[1], p);
  pages.push(p);
});
await work(links.keys(), async (l) => { const r = await fetch(B + l, { redirect: 'manual' }); if (r.status !== 200) errors.push(`${links.get(l)}: link to ${l} gives ${r.status}`); });
console.log(`${B}: ${pages.length} pages, ${links.size} links, ${errors.length} problems`);
errors.sort().forEach((e) => console.log('-', e));
process.exitCode = errors.length ? 1 : 0;
