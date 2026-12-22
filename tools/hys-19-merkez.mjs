// hys-19 "Senin il merkezin, ilinin neresinde?" — hesap. Bağımlılık yok.
// Girdi: lib/iller.js (Natural Earth 1:10m il sınırları, videoda çizilen aynı geometri),
//        il merkezi: veri/hys-14/merkezler.json (GeoNames + Wikidata; ikisi ayrı ayrı hesaplanır).
// Ölçüler (her il için, yerel eşit-alan düzlem: x = lon·cos(lat0)·111,32 km, y = lat·110,57 km):
//   alan ağırlık merkezi (centroid), merkez→centroid km, "kaçıklık" = km / eşdeğer yarıçap √(A/π),
//   merkezden ilin en uzak sınır noktası (km + nokta), merkezden en yakın il sınırı (km).
//   node tools/hys-19-merkez.mjs → veri/hys-19/merkez.json + merkez.js
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const src = fs.readFileSync(path.join(ROOT, 'lib/iller.js'), 'utf8');
const ILLER = JSON.parse(src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1));
const topo = ILLER.topo, [sx, sy] = topo.transform.scale, [tx, ty] = topo.transform.translate;
const arcs = topo.arcs.map(a => { let x = 0, y = 0; return a.map(([dx, dy]) => { x += dx; y += dy; return [x * sx + tx, y * sy + ty]; }); });
const arc = i => i >= 0 ? arcs[i] : arcs[~i].slice().reverse();
const ring = r => r.flatMap((i, k) => { const a = arc(i); return k ? a.slice(1) : a; });
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'veri/hys-14/merkezler.json'), 'utf8'));
const norm = s => s.replace('â', 'a').replace('Â', 'A');
const merkezOf = (src, ad) => { const o = M[src]; const k = Object.keys(o).find(k => norm(k) === norm(ad)); return k ? o[k].slice(0, 2) : null; };
const R = Math.PI / 180;
const hav = ([l1, f1], [l2, f2]) => 12742 * Math.asin(Math.sqrt(Math.sin((f2 - f1) * R / 2) ** 2 + Math.cos(f1 * R) * Math.cos(f2 * R) * Math.sin((l2 - l1) * R / 2) ** 2));
const brg = ([l1, f1], [l2, f2]) => { const y = Math.sin((l2 - l1) * R) * Math.cos(f2 * R), x = Math.cos(f1 * R) * Math.sin(f2 * R) - Math.sin(f1 * R) * Math.cos(f2 * R) * Math.cos((l2 - l1) * R); return (Math.atan2(y, x) / R + 360) % 360; };
const yon = b => ['kuzey', 'kuzeydoğu', 'doğu', 'güneydoğu', 'güney', 'güneybatı', 'batı', 'kuzeybatı'][Math.round(b / 45) % 8];
// sınır kenarı üzerinde noktaya en yakın mesafe (yerel düzlem, km)
function segDist(p, a, b, kx) {
  const P = [p[0] * kx, p[1] * 110.57], A = [a[0] * kx, a[1] * 110.57], B = [b[0] * kx, b[1] * 110.57];
  const dx = B[0] - A[0], dy = B[1] - A[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / L)) : 0;
  return Math.hypot(P[0] - A[0] - t * dx, P[1] - A[1] - t * dy);
}
const sonuc = topo.objects.iller.geometries.map(g => {
  const ad = g.properties.ad;
  const polys = g.type === 'Polygon' ? [g.arcs] : g.arcs;
  const rings = polys.map(p => p.map(ring));
  const lat0 = rings[0][0].reduce((s, q) => s + q[1], 0) / rings[0][0].length, kx = Math.cos(lat0 * R) * 111.32;
  let A = 0, cx = 0, cy = 0;
  for (const poly of rings) for (const r of poly) for (let i = 0; i < r.length - 1; i++) {
    const [x0, y0] = [r[i][0] * kx, r[i][1] * 110.57], [x1, y1] = [r[i + 1][0] * kx, r[i + 1][1] * 110.57], c = x0 * y1 - x1 * y0;
    A += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c;
  }
  A /= 2; const cen = [cx / (6 * A) / kx, cy / (6 * A) / 110.57], alan = Math.abs(A), req = Math.sqrt(alan / Math.PI);
  const out = { ad, alanKm2: Math.round(alan), centroid: cen.map(v => +v.toFixed(4)), esYaricapKm: +req.toFixed(1) };
  for (const s of ['gn', 'wd']) {
    const m = merkezOf(s, ad); if (!m) continue;
    const d = hav(m, cen);
    let far = 0, farP = null, near = Infinity;
    for (const poly of rings) for (const r of poly) for (let i = 0; i < r.length - 1; i++) {
      const dd = hav(m, r[i]); if (dd > far) { far = dd; farP = r[i]; }
      near = Math.min(near, segDist(m, r[i], r[i + 1], kx));
    }
    out[s] = { merkez: m, merkezCentroidKm: +d.toFixed(1), kaciklik: +(d / req).toFixed(3), yon: yon(brg(cen, m)),
      enUzakKm: +far.toFixed(1), enUzakNokta: farP.map(v => +v.toFixed(4)), sinirKm: +near.toFixed(1) };
  }
  return out;
});
const get = (i, s) => i[s] || i.gn;
const rank = (k, s, desc = true) => [...sonuc].sort((a, b) => desc ? get(b, s)[k] - get(a, s)[k] : get(a, s)[k] - get(b, s)[k]);
const ozet = s => ({
  enKacik: rank('kaciklik', s).slice(0, 8).map(i => [i.ad, get(i, s).kaciklik, get(i, s).merkezCentroidKm, get(i, s).yon]),
  enMerkezde: rank('kaciklik', s, false).slice(0, 6).map(i => [i.ad, get(i, s).kaciklik, get(i, s).merkezCentroidKm]),
  enUzakKm: rank('merkezCentroidKm', s).slice(0, 6).map(i => [i.ad, get(i, s).merkezCentroidKm]),
  enUzakKose: rank('enUzakKm', s).slice(0, 6).map(i => [i.ad, get(i, s).enUzakKm]),
  sinirYakin: rank('sinirKm', s, false).slice(0, 8).map(i => [i.ad, get(i, s).sinirKm]),
});
const O = { kaynak: 'Natural Earth 1:10m il sınırları (lib/iller.js); il merkezi GeoNames (gn) ve Wikidata (wd)', ozet: { gn: ozet('gn'), wd: ozet('wd') }, iller: sonuc };
fs.mkdirSync(path.join(ROOT, 'veri/hys-19'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'veri/hys-19/merkez.json'), JSON.stringify(O, null, 1));
fs.writeFileSync(path.join(ROOT, 'veri/hys-19/merkez.js'), '// tools/hys-19-merkez.mjs çıktısı\nwindow.IL_MERKEZ = ' + JSON.stringify(O) + ';\n');
for (const s of ['gn', 'wd']) { console.log('== ' + s); for (const [k, v] of Object.entries(O.ozet[s])) console.log(k.padEnd(11), v.map(x => x.join(' ')).join(' · ')); }
