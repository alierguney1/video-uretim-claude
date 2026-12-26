// hys-18a (sabahlar) ve hys-18b (ışık ile uçak) — hesap. Yöntem hys-18-uzun-gece.mjs ile aynı:
// NOAA / Spencer serisi, ufuk 90,833°, il merkezi, deniz seviyesi, TSİ, ±2 dk.
//   node tools/hys-18-deneme.mjs → veri/hys-18/deneme.js
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const RAD = Math.PI / 180, R = 6371.0088;
const topo = JSON.parse(fs.readFileSync(path.join(ROOT, 'veri/hys-09/iller.topo.json'), 'utf8'));
const IL = topo.objects.iller.geometries.map(x => x.properties);
const gun = (s, n) => { const d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
function gunes(dt) {
  const d = new Date(dt + 'T00:00:00Z'), y = d.getUTCFullYear(), doy = Math.round((d - Date.UTC(y, 0, 1)) / 864e5) + 1;
  const g = 2 * Math.PI / (y % 4 === 0 ? 366 : 365) * (doy - 1);
  return { eqt: 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g)),
    decl: 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g) };
}
const ha = (lat, decl) => Math.acos(Math.cos(90.833 * RAD) / (Math.cos(lat * RAD) * Math.cos(decl)) - Math.tan(lat * RAD) * Math.tan(decl)) / RAD;
const dogus = (dt, [lon, lat]) => { const s = gunes(dt); return 900 - 4 * lon - s.eqt - 4 * ha(lat, s.decl); };
const batis = (dt, [lon, lat]) => { const s = gunes(dt); return 900 - 4 * lon - s.eqt + 4 * ha(lat, s.decl); };
const hm = m => { const r = Math.round(m); return String(Math.floor(r / 60)).padStart(2, '0') + ':' + String(r % 60).padStart(2, '0'); };
const km = (a, b) => { const [x, y, u, v] = [a[0], a[1], b[0], b[1]].map(q => q * RAD); return 2 * R * Math.asin(Math.sqrt(Math.sin((v - y) / 2) ** 2 + Math.cos(y) * Math.cos(v) * Math.sin((u - x) / 2) ** 2)); };
const merkez = ad => IL.find(p => p.ad === ad).merkez;

// ── A: saat 08:00'de güneşi görmeyen iller, gün gün ──
const ILKGUN = '2026-12-01', N = 100, GUNLER = Array.from({ length: N }, (_, i) => gun(ILKGUN, i));
const ESIK = 480;
const karanlik = GUNLER.map(dt => IL.filter(p => dogus(dt, p.merkez) > ESIK).length);
const i21 = GUNLER.indexOf('2026-12-21');
const A = IL.map(p => {
  const s = GUNLER.map(dt => dogus(dt, p.merkez));
  const gec = s.indexOf(Math.max(...s));
  // en geç doğuştan sonra 08:00'den önce doğan ilk gün; hiç geçmediyse null
  const don = Math.max(...s) <= ESIK ? null : GUNLER[s.findIndex((v, i) => i > gec && v <= ESIK)];
  return { il: p.ad, lon: p.merkez[0], lat: p.merkez[1], gecGun: GUNLER[gec], gec: +s[gec].toFixed(2), don, seri: s.map(v => +v.toFixed(2)) };
});
const ist = merkez('İstanbul');
const istSeri = GUNLER.map(dt => ({ dt, d: +dogus(dt, ist).toFixed(2), b: +batis(dt, ist).toFixed(2) }));

// ── B: 1 Ocak 2027 sabahı, ışık ile uçak ──
const GUN = '2027-01-01', HIZ = 900;
const B = IL.map(p => ({ il: p.ad, lon: p.merkez[0], lat: p.merkez[1], d: +dogus(GUN, p.merkez).toFixed(2) })).sort((a, b) => a.d - b.d);
const ilk = B[0], son = B.at(-1), yol = km([ilk.lon, ilk.lat], [son.lon, son.lat]);
const out = { gunler: GUNLER, i21, karanlik, istSeri, gunes: GUNLER.map(dt => { const s = gunes(dt); return [+s.eqt.toFixed(4), +s.decl.toFixed(6)]; }), a: A,
  b: { gun: GUN, hiz: HIZ, ilk: ilk.il, son: son.il, fark: +(son.d - ilk.d).toFixed(2), km: +yol.toFixed(1), ucakDk: +(yol / HIZ * 60).toFixed(2),
    isikHiz: +(yol / (son.d - ilk.d) * 60).toFixed(0), gunes: gunes(GUN), iller: B } };
fs.writeFileSync(path.join(ROOT, 'veri/hys-18/deneme.js'), '// tools/hys-18-deneme.mjs çıktısı\nwindow.DENEME = ' + JSON.stringify(out) + ';\n');

const mx = Math.max(...karanlik);
console.log('08:00 güneşsiz il: 1 Ara', karanlik[0], '| 21 Ara', karanlik[i21], '| en çok', mx, GUNLER[karanlik.indexOf(mx)], '…', GUNLER[karanlik.lastIndexOf(mx)], '| ilk 0:', GUNLER[karanlik.indexOf(0, i21)]);
console.log(GUNLER.map((g, i) => g.slice(5) + ':' + karanlik[i]).join(' '));
console.log('21 Ara sonrası kararan:', A.filter(p => p.seri[i21] <= ESIK && p.gec > ESIK).map(p => p.il + ' ' + hm(p.seri[i21]) + '→' + hm(p.gec)).join(', '));
console.log('dönüş:', A.filter(p => p.don).sort((a, b) => a.don.localeCompare(b.don)).map(p => p.il + ' ' + p.don.slice(5)).join(', '));
console.log('hep aydınlık:', A.filter(p => !p.don).length, A.filter(p => !p.don).map(p => p.il).join(', '));
const g = istSeri.reduce((a, b) => b.d > a.d ? b : a), q = istSeri[i21];
console.log('İstanbul 21 Ara', hm(q.d), hm(q.b), q.d, q.b, '| en geç', g.dt, hm(g.d), hm(g.b), 'sabah +', (g.d - q.d).toFixed(1), 'akşam +', (g.b - q.b).toFixed(1), 'öğle kayması/gün sn', (((g.d + g.b) - (q.d + q.b)) / 2 / (istSeri.indexOf(g) - i21) * 60).toFixed(1));
console.log(JSON.stringify({ ...out.b, iller: undefined }));
console.log(B.map((x, i) => (i + 1) + '.' + x.il + ' ' + hm(x.d) + ' +' + Math.round(x.d - ilk.d)).join(' · '));
