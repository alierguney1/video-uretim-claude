#!/usr/bin/env node
// hys-24-katla: Türkiye haritasını ikiye katla, iğne batır, karşıda hangi il çıkar?
// Kat yeri = en batı ve en doğu noktanın tam ortasındaki boylam. Merkez boylamı bu olan her simetrik haritada katlamak
// (boylam, enlem) → (2·λ0 − boylam, enlem) demektir; sonuç haritanın izdüşümüne bağlı değildir.
// İkinci kat (kuzey-güney) eşdikdörtgen haritada enlemi de aynı şekilde yansıtır.
// Veri: geoBoundaries TUR ADM1 (sınır), veri/hys-14/merkezler.json (GeoNames il merkezi), world-atlas 10m (komşu ülke).
// Çıktı: veri/hys-24/katla.json + .js (window.KATLA)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const GB = path.join(ROOT, '.cache/hys-14/geoBoundaries-TUR-ADM1.geojson');
const ISO = Object.fromEntries(fs.readFileSync(path.join(ROOT, 'tools/hys-20-yaris.mjs'), 'utf8')
  .match(/const ISO_AD = \{([\s\S]*?)\};/)[1].matchAll(/'(\d\d)':'([^']+)'/g).map(m => [m[1], m[2]]));
const MZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'veri/hys-14/merkezler.json'))).gn;
MZ['Hakkari'] = MZ['Hakkâri']; delete MZ['Hakkâri'];

const polys = g => g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates];
const inRing = (r, x, y) => { let k = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
  const [a, b] = r[i], [c, d] = r[j]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) k = !k; } return k; };
const inGeom = (g, x, y) => polys(g).some(p => inRing(p[0], x, y) && !p.slice(1).some(h => inRing(h, x, y)));

const iller = JSON.parse(fs.readFileSync(GB)).features.map(f => {
  const ad = ISO[f.properties.shapeISO.slice(-2)]; let b = [180, 90, -180, -90];
  for (const p of polys(f.geometry)) for (const [x, y] of p[0]) b = [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)];
  return { ad, g: f.geometry, b };
});
const B = iller.reduce((a, i) => [Math.min(a[0], i.b[0]), Math.min(a[1], i.b[1]), Math.max(a[2], i.b[2]), Math.max(a[3], i.b[3])], [180, 90, -180, -90]);
const L0 = (B[0] + B[2]) / 2, F0 = (B[1] + B[3]) / 2;
const ilBul = (x, y) => (iller.find(i => x >= i.b[0] && x <= i.b[2] && y >= i.b[1] && y <= i.b[3] && inGeom(i.g, x, y)) || {}).ad || null;

const topo = JSON.parse(fs.readFileSync(path.join(ROOT, '.cache/npm/world-atlas/countries-10m.json')));
const ULKE = { Georgia: 'Gürcistan', Armenia: 'Ermenistan', Azerbaijan: 'Azerbaycan', Iran: 'İran', Iraq: 'Irak', Syria: 'Suriye', Greece: 'Yunanistan', Bulgaria: 'Bulgaristan', Russia: 'Rusya', Cyprus: 'Kıbrıs', 'N. Cyprus': 'Kıbrıs' };
const dunya = require(path.join(ROOT, '.cache/npm/topojson-client')).feature(topo, topo.objects.countries).features.filter(f => ULKE[f.properties.name]);
const disari = (x, y) => { const f = dunya.find(f => inGeom(f.geometry, x, y)); return f ? ULKE[f.properties.name] : y > 40.5 ? 'Karadeniz' : x < 30 && y > 36.9 ? 'Ege' : 'Akdeniz'; };

const R = 6371.0088, rad = Math.PI / 180;
const km = ([a, b], [c, d]) => 2 * R * Math.asin(Math.sqrt(Math.sin((d - b) * rad / 2) ** 2 + Math.cos(b * rad) * Math.cos(d * rad) * Math.sin((c - a) * rad / 2) ** 2));
const yan = ([x, y]) => [2 * L0 - x, y], dik = ([x, y]) => [x, 2 * F0 - y];
const yer = p => { const il = ilBul(...p); return il ? { il } : { dis: disari(...p) }; };

const adlar = Object.keys(MZ).sort((a, b) => a.localeCompare(b, 'tr'));

const M = Object.fromEntries(adlar.map(a => [a, MZ[a].slice(0, 2)]));
const satir = adlar.map(ad => {
  const p = M[ad], q = yan(p), y = yer(q);
  const [enAd, enKm] = adlar.map(a => [a, km(q, M[a])]).sort((a, b) => a[1] - b[1])[0];
  const dort = [p, q, dik(p), dik(q)];
  return { ad, m: p, q, ...y, enYakin: enAd, enKm: +enKm.toFixed(1), dort, dortYer: dort.map(d => { const z = yer(d); return z.il || '(' + z.dis + ')'; }) };
});
const cift = [];
for (let i = 0; i < 81; i++) for (let j = i + 1; j < 81; j++) cift.push([adlar[i], adlar[j], +km(yan(M[adlar[i]]), M[adlar[j]]).toFixed(1)]);
cift.sort((a, b) => a[2] - b[2]);
const out = { sinir: B, L0, F0, iller: satir, enIyi: cift.slice(0, 12), karsilikli: satir.filter(s => s.il && s.ad < s.il && satir.find(t => t.ad === s.il).il === s.ad).map(s => [s.ad, s.il]),
  disari: satir.filter(s => s.dis).length, kendine: satir.filter(s => s.il === s.ad).map(s => s.ad), katYeri: iller.filter(i => i.b[0] < L0 && i.b[2] > L0).map(i => i.ad) };
fs.writeFileSync(path.join(ROOT, 'veri/hys-24/katla.json'), JSON.stringify(out, null, 1));
fs.writeFileSync(path.join(ROOT, 'veri/hys-24/katla.js'), '// ÜRETİLDİ: node tools/hys-24-katla.mjs\nwindow.KATLA = ' + JSON.stringify(out) + ';\n');
console.log('sınır', B, 'λ0', L0.toFixed(4), 'φ0', F0.toFixed(4));
console.log(satir.map(s => `${s.ad} → ${s.il || '(' + s.dis + ')'}  [${s.enYakin} ${s.enKm}]  | ${s.dortYer.join(' · ')}`).join('\n'));
console.log('en iyi', out.enIyi.map(c => c.join(' ')).join(' | ')); console.log('karşılıklı', out.karsilikli.map(c => c.join('↔')).join(' ')); console.log('dışarı', out.disari, 'kendine', out.kendine, 'kat yeri', out.katYeri);
console.log('4 farklı il', satir.filter(s => new Set(s.dortYer).size === 4 && !s.dortYer.some(x => x[0] === '(')).map(s => s.dortYer.join('·')).join('\n'));

// ── doku için sadeleştirilmiş sınırlar (Douglas-Peucker 0,004°) → veri/hys-24/sinir.js ──
const dp = (r, e) => { const k = new Uint8Array(r.length); k[0] = k[r.length - 1] = 1; const st = [[0, r.length - 1]];
  while (st.length) { const [a, b] = st.pop(); let m = 0, mi = -1; const [x1, y1] = r[a], [x2, y2] = r[b], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
    for (let i = a + 1; i < b; i++) { const d = L < 1e-9 ? Math.hypot(r[i][0] - x1, r[i][1] - y1) : Math.abs(dy * (r[i][0] - x1) - dx * (r[i][1] - y1)) / L; if (d > m) { m = d; mi = i; } }
    if (m > e) { k[mi] = 1; st.push([a, mi], [mi, b]); } }
  return r.filter((_, i) => k[i]).map(([x, y]) => [+x.toFixed(3), +y.toFixed(3)]); };
const sinir = Object.fromEntries(iller.map(i => [i.ad, polys(i.g).map(p => dp(p[0], .004)).filter(r => r.length > 4)]));
fs.writeFileSync(path.join(ROOT, 'veri/hys-24/sinir.js'), '// ÜRETİLDİ: node tools/hys-24-katla.mjs (geoBoundaries TUR ADM1, CC BY 4.0, sadeleştirilmiş)\nwindow.SINIR = ' + JSON.stringify(sinir) + ';\n');
