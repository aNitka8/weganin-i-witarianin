// Pobiera ostrzeżenia publiczne GIS i zapisuje gis.json (uruchamia GitHub Actions).
import { writeFileSync } from 'node:fs';
const BASE = 'https://www.gov.pl';
const ENT = { '&quot;': '"', '&amp;': '&', '&#39;': "'", '&apos;': "'", '&lt;': '<', '&gt;': '>', '&nbsp;': ' ', '&ndash;': '–', '&bdquo;': '„', '&rdquo;': '”' };
const clean = s => s.replace(/&[#\w]+;/g, e => ENT[e] ?? e).replace(/\s+/g, ' ').trim();
const items = [];
for (const page of [1, 2]) {
  const r = await fetch(`${BASE}/web/gis/ostrzezenia?page=${page}&size=10`, { headers: { 'User-Agent': 'GlutenFreeApp/1.0 (educational hobby project)' }, signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const re = /<span class="date">\s*(\d\d)\.(\d\d)\.(\d{4})\s*<\/span>\s*<\/div>\s*<div class="title">\s*<a href="(\/web\/gis\/[^"]+)">([\s\S]*?)<\/a>/g;
  for (const m of (await r.text()).matchAll(re)) items.push({ date: `${m[3]}-${m[2]}-${m[1]}`, title: clean(m[5]), url: BASE + m[4] });
}
if (items.length < 5) throw new Error('Za mało wpisów (' + items.length + '): strona GIS mogła się zmienić.');
const checked = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Warsaw' }).format(new Date());
writeFileSync('gis.json', JSON.stringify({ checked, items }, null, 1) + '\n');
console.log(items.length, items[0].date, items[0].title);
