// Tells Bing and other IndexNow search engines which pages changed. Google does not use IndexNow.
// Run once after each deploy: node scripts/indexnow.mjs --send   (without --send it only prints the list)
import { readFileSync } from 'node:fs';
const key = readFileSync('src/lib/site.ts', 'utf8').match(/INDEXNOW_KEY = '(\w+)'/)[1];
const host = 'www.thewhiteguava.in'; const base = `https://${host}`;
const map = await (await fetch(`${base}/sitemap.xml`)).text();
const urlList = [...map.matchAll(/<loc>([^<]+)/g)].map((m) => m[1]);
const proof = (await (await fetch(`${base}/${key}.txt`)).text()).trim();
if (proof !== key) throw new Error('The key file is not live, so search engines would refuse the list');
console.log(`${urlList.length} live pages`);
if (!process.argv.includes('--send')) { console.log('Nothing sent. Add --send to send the list.'); process.exit(0); }
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ host, key, keyLocation: `${base}/${key}.txt`, urlList }) });
console.log('Answer:', r.status, r.status < 300 ? 'accepted' : await r.text());
