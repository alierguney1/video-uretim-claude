// hys-21-lig: 81 İl Ligi — geometri testleri (bağımlılık yok).
//
// Şekil modeli hys-20-yaris.mjs ile aynı: geoBoundaries TUR ADM1, en büyük kara parçası, il merkezli
// Lambert azimutal eşit alan izdüşümü, kuzey yukarı, her il alanı π m² (1 m yarıçaplı daire kadar).
//
// Testler (karşılaştırma ölçütü: 1 m yarıçaplı daire):
//   kapi     : ilin geçebildiği en dar kapı = dış bükey zarfın en küçük genişliği (döner kumpas). Daire: 200 cm.
//              Duvardaki bir aralıktan döndürülüp itilen düz levha, ancak bu genişlik ≤ aralık ise geçer.
//   katlama  : en iyi katlama çizgisiyle ikiye katlanınca alanın yüzde kaçı üst üste biner (yansıma simetrisi).
//              |A ∩ R(A)| / |A|. Daire: %100. Satır taraması, x yönünde tam (sürekli) aralık kesişimi.
//   devrilme : ilin en sağlam kenarı üstünde dik dururken masa kaç dereceye kadar eğilebilir (en kötü yöne).
//              Kenar uçlarından kütle merkezine olan yatay mesafe / yükseklik. Daire sonsuz (yuvarlanır), hesaplanmaz.
//
// Çıktı: veri/hys-21/lig.json, veri/hys-21/lig.js (window.LIG)
// Kullanım: node tools/hys-21-lig.mjs
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const GB_URL = 'https://media.githubusercontent.com/media/wmgeolab/geoBoundaries/main/releaseData/gbOpen/TUR/ADM1/geoBoundaries-TUR-ADM1.geojson';
const GB = path.join(ROOT, '.cache/hys-14/geoBoundaries-TUR-ADM1.geojson');
const OUT = path.join(ROOT, 'veri/hys-21');
const ALAN = Math.PI;

const ISO_AD = {
  '01':'Adana','02':'Adıyaman','03':'Afyonkarahisar','04':'Ağrı','05':'Amasya','06':'Ankara','07':'Antalya','08':'Artvin','09':'Aydın','10':'Balıkesir',
  '11':'Bilecik','12':'Bingöl','13':'Bitlis','14':'Bolu','15':'Burdur','16':'Bursa','17':'Çanakkale','18':'Çankırı','19':'Çorum','20':'Denizli',
  '21':'Diyarbakır','22':'Edirne','23':'Elazığ','24':'Erzincan','25':'Erzurum','26':'Eskişehir','27':'Gaziantep','28':'Giresun','29':'Gümüşhane','30':'Hakkari',
  '31':'Hatay','32':'Isparta','33':'Mersin','34':'İstanbul','35':'İzmir','36':'Kars','37':'Kastamonu','38':'Kayseri','39':'Kırklareli','40':'Kırşehir',
  '41':'Kocaeli','42':'Konya','43':'Kütahya','44':'Malatya','45':'Manisa','46':'Kahramanmaraş','47':'Mardin','48':'Muğla','49':'Muş','50':'Nevşehir',
  '51':'Niğde','52':'Ordu','53':'Rize','54':'Sakarya','55':'Samsun','56':'Siirt','57':'Sinop','58':'Sivas','59':'Tekirdağ','60':'Tokat',
  '61':'Trabzon','62':'Tunceli','63':'Şanlıurfa','64':'Uşak','65':'Van','66':'Yozgat','67':'Zonguldak','68':'Aksaray','69':'Bayburt','70':'Karaman',
  '71':'Kırıkkale','72':'Batman','73':'Şırnak','74':'Bartın','75':'Ardahan','76':'Iğdır','77':'Yalova','78':'Karabük','79':'Kilis','80':'Osmaniye','81':'Düzce',
};

async function sinirlar() {
  if (!fs.existsSync(GB)) {
    fs.mkdirSync(path.dirname(GB), { recursive: true });
    const r = await fetch(GB_URL); if (!r.ok) throw new Error('geoBoundaries indirilemedi: ' + r.status);
    fs.writeFileSync(GB, Buffer.from(await r.arrayBuffer()));
  }
  return JSON.parse(fs.readFileSync(GB)).features;
}

function halkaAlanKaba(r) { let a = 0; for (let i = 0; i < r.length - 1; i++) a += (r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1]); return Math.abs(a / 2); }

function sekil(f) { // hys-20-yaris.mjs ile aynı izdüşüm ve ölçek
  const g = f.geometry;
  const polys = g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates];
  let enb = null, enbA = -1, toplam = 0;
  for (const p of polys) { const a = halkaAlanKaba(p[0]); toplam += a; if (a > enbA) { enbA = a; enb = p[0]; } }
  let lo = 0, la = 0; for (const [x, y] of enb) { lo += x; la += y; } lo /= enb.length; la /= enb.length;
  const D = Math.PI / 180, l0 = lo * D, f0 = la * D;
  let pts = enb.map(([x, y]) => {
    const l = x * D, ph = y * D;
    const k = Math.sqrt(2 / (1 + Math.sin(f0) * Math.sin(ph) + Math.cos(f0) * Math.cos(ph) * Math.cos(l - l0)));
    return [k * Math.cos(ph) * Math.sin(l - l0), k * (Math.cos(f0) * Math.sin(ph) - Math.sin(f0) * Math.cos(ph) * Math.cos(l - l0))];
  });
  if (pts.length > 1 && pts[0][0] === pts.at(-1)[0] && pts[0][1] === pts.at(-1)[1]) pts.pop();
  let A = 0, cx = 0, cy = 0;
  for (let i = 0; i < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length]; const c = x0 * y1 - x1 * y0; A += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c; }
  A /= 2; cx /= 6 * A; cy /= 6 * A;
  if (A < 0) { pts.reverse(); A = -A; }
  const s = Math.sqrt(ALAN / A);
  pts = pts.map(([x, y]) => [(x - cx) * s, (y - cy) * s]);
  return { pts, adaPay: 1 - enbA / toplam };
}

function zarf(pts) {
  const p = pts.map(q => [q[0], q[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo.at(-2), lo.at(-1), q) <= 1e-12) lo.pop(); lo.push(q); }
  for (const q of p.slice().reverse()) { while (up.length >= 2 && cr(up.at(-2), up.at(-1), q) <= 1e-12) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); // saat yönünün tersine
}

// ---- Test 1: en dar kapı (zarfın en küçük genişliği) ----
function kapi(h) {
  let enk = Infinity, aci = 0;
  for (let i = 0; i < h.length; i++) {
    const a = h[i], b = h[(i + 1) % h.length];
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1e-12) continue;
    const nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L; // içe dönük normal (CCW)
    let w = 0; for (const p of h) w = Math.max(w, (p[0] - a[0]) * nx + (p[1] - a[1]) * ny);
    if (w < enk) { enk = w; aci = Math.atan2(b[1] - a[1], b[0] - a[0]); }
  }
  return { genislik: enk, aci };
}

// ---- Test 2: katlama (yansıma simetrisi), satır taraması ----
function satirlar(pts, aci, N) { // şekli -aci döndür, N satırda x aralıkları
  const c = Math.cos(-aci), s = Math.sin(-aci);
  const q = pts.map(([x, y]) => [x * c - y * s, x * s + y * c]);
  let y0 = Infinity, y1 = -Infinity; for (const p of q) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  const dy = (y1 - y0) / N, rows = [];
  for (let r = 0; r < N; r++) {
    const y = y0 + (r + 0.5) * dy, xs = [];
    for (let i = 0; i < q.length; i++) {
      const a = q[i], b = q[(i + 1) % q.length];
      if ((a[1] <= y) !== (b[1] <= y)) xs.push(a[0] + (y - a[1]) * (b[0] - a[0]) / (b[1] - a[1]));
    }
    xs.sort((u, v) => u - v);
    const sp = []; for (let k = 0; k + 1 < xs.length; k += 2) sp.push([xs[k], xs[k + 1]]);
    rows.push(sp);
  }
  return { rows, dy };
}
function ortusme(rows, dy, x0) { // katlama çizgisi x = x0 (dikey); |A ∩ R(A)|
  let t = 0;
  for (const sp of rows) {
    for (const [a, b] of sp) for (const [c, d] of sp) {
      const ra = 2 * x0 - d, rb = 2 * x0 - c; // yansıyan aralık
      const lo = Math.max(a, ra), hi = Math.min(b, rb); if (hi > lo) t += hi - lo;
    }
  }
  return t * dy;
}
function katlama(pts) {
  const tara = (acilar, N, ofsetler) => {
    let en = { oran: -1 };
    for (const aci of acilar) {
      const { rows, dy } = satirlar(pts, aci, N);
      for (const x0 of ofsetler) { const o = ortusme(rows, dy, x0) / ALAN; if (o > en.oran) en = { oran: o, aci, x0 }; }
    }
    return en;
  };
  const kaba = tara(Array.from({ length: 90 }, (_, i) => i * Math.PI / 90), 220, Array.from({ length: 31 }, (_, i) => (i - 15) * 0.02));
  const ince = tara(Array.from({ length: 21 }, (_, i) => kaba.aci + (i - 10) * Math.PI / 900), 600,
    Array.from({ length: 21 }, (_, i) => kaba.x0 + (i - 10) * 0.004));
  return ince;
}

// ---- Test 3: devrilme (en sağlam kenarda masanın en büyük eğimi) ----
// tekYon: masa tek yöne eğilir, karton istenirse ters çevrilip konur (iki yüzü aynı) -> uzak uç aşağıda.
// Masanın alçak ucunda kaymayı önleyen çıta var: levha kaymaz, alt köşesi üstünde devrilir.
function devrilme(h, tekYon = false, enKisa = 0.05) { // kütle merkezi orijinde
  let en = { aci: 0 };
  for (let i = 0; i < h.length; i++) {
    const a = h[i], b = h[(i + 1) % h.length];
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < enKisa) continue; // çok kısa kenarda durmaz
    const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
    const t = (0 - a[0]) * ux + (0 - a[1]) * uy;  // kütle merkezinin kenar üstündeki izdüşümü
    if (t <= 0 || t >= L) continue;               // izdüşüm kenar dışında: bu kenarda duramaz
    const hgt = Math.abs((0 - a[0]) * uy - (0 - a[1]) * ux); // kütle merkezinin kenara uzaklığı
    const d = tekYon ? Math.max(t, L - t) : Math.min(t, L - t);
    const aci = Math.atan(d / hgt) * 180 / Math.PI;
    if (aci > en.aci) en = { aci, kenar: L, yukseklik: hgt, yon: Math.atan2(uy, ux), ters: t < L - t };
  }
  return en;
}

const feats = await sinirlar();
const iller = [];
for (const f of feats) {
  const kod = f.properties.shapeISO.slice(3), ad = ISO_AD[kod];
  if (!ad) throw new Error('ad yok: ' + f.properties.shapeISO);
  const { pts, adaPay } = sekil(f);
  const h = zarf(pts);
  const k = kapi(h), kt = katlama(pts), dv = devrilme(h), dt = devrilme(h, true), dt2 = devrilme(h, true, 0.02), dt10 = devrilme(h, true, 0.10);
  iller.push({ ad, plaka: +kod, adaPay: +adaPay.toFixed(4),
    kapi_cm: +(k.genislik * 100).toFixed(1), kapi_aci: +k.aci.toFixed(4),
    katlama_yuzde: +(kt.oran * 100).toFixed(2), katlama_aci: +kt.aci.toFixed(4), katlama_x0: +kt.x0.toFixed(4),
    devrilme_derece: +dv.aci.toFixed(2), devrilme_kenar_cm: +((dv.kenar || 0) * 100).toFixed(1), devrilme_yon: +(dv.yon || 0).toFixed(4),
    devrilme1_derece: +dt.aci.toFixed(2), devrilme1_kenar_cm: +(dt.kenar * 100).toFixed(1), devrilme1_yon: +dt.yon.toFixed(4), devrilme1_ters: dt.ters,
    devrilme1_2cm: +dt2.aci.toFixed(2), devrilme1_10cm: +dt10.aci.toFixed(2) });
  process.stdout.write('.');
}
console.log();

// sıralar (1 = testi kazanan) ve lig puanı (1. = 81 puan)
const sirala = (anahtar, artan) => {
  const s = iller.slice().sort((a, b) => artan ? a[anahtar] - b[anahtar] : b[anahtar] - a[anahtar]);
  s.forEach((il, i) => { il[anahtar + '_sira'] = i + 1; });
  return s;
};
const kapiS = sirala('kapi_cm', true), katS = sirala('katlama_yuzde', false), devS = sirala('devrilme_derece', false), dev1S = sirala('devrilme1_derece', false);
fs.mkdirSync(OUT, { recursive: true });
const sonuc = {
  kaynak: 'geoBoundaries TUR ADM1 (gbOpen); il merkezli Lambert azimutal eşit alan; her il π m²; en büyük kara parçası',
  daire: { kapi_cm: 200, katlama_yuzde: 100 },
  iller: iller.sort((a, b) => a.plaka - b.plaka),
};
fs.writeFileSync(path.join(OUT, 'lig.json'), JSON.stringify(sonuc, null, 1));
fs.writeFileSync(path.join(OUT, 'lig.js'), 'window.LIG = ' + JSON.stringify(sonuc) + ';\n');

const yaz = (baslik, s, k, b) => {
  console.log('\n== ' + baslik);
  console.log(' ilk 6 :', s.slice(0, 6).map(i => `${i.ad} ${i[k]}${b}`).join(' · '));
  console.log(' son 6 :', s.slice(-6).map(i => `${i.ad} ${i[k]}${b}`).join(' · '));
  console.log(' büyükler:', ['İstanbul', 'Ankara', 'İzmir', 'Konya', 'Karaman', 'Kahramanmaraş', 'Erzurum'].map(a => { const i = s.find(x => x.ad === a); return `${a} ${s.indexOf(i) + 1}. (${i[k]}${b})`; }).join(' · '));
};
yaz('KAPI (en dar geçen kazanır)', kapiS, 'kapi_cm', ' cm');
yaz('KATLAMA (en simetrik kazanır)', katS, 'katlama_yuzde', '%');
yaz('DEVRİLME (en sağlam kazanır)', devS, 'devrilme_derece', '°');
yaz('DEVRİLME tek yön (masa sağa eğilir, en sağlam kazanır)', dev1S, 'devrilme1_derece', '°');

// ---- Animasyon verisi: masa duruşu (tek yön), yokuş sırası, lig puanı ----
// Duruş çerçevesi: taban kenarı y = 0 üstünde, gövde yukarıda (y > 0), devrilme köşesi (alçak uç) x = 0'da, gövde x < 0'da.
// Masa saat yönünde (sağ uç aşağı) eğilir. Gerekirse karton ters çevrilir (ayna), uzak uç aşağıda kalsın diye.
function dp(pts, eps) { // Douglas-Peucker (kapalı halka için iki yarıya bölerek)
  const d = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1e-12; return Math.abs((p[0] - a[0]) * dy - (p[1] - a[1]) * dx) / L; };
  const rec = (a, b) => { let m = -1, mi = -1; for (let i = a + 1; i < b; i++) { const v = d(pts[i], pts[a], pts[b]); if (v > m) { m = v; mi = i; } } return m > eps ? [...rec(a, mi), ...rec(mi, b).slice(1)] : [pts[a], pts[b]]; };
  const h = Math.floor(pts.length / 2);
  return [...rec(0, h), ...rec(h, pts.length - 1).slice(1)];
}
function durus(pts) {
  const h = zarf(pts);
  let en = null;
  for (let i = 0; i < h.length; i++) {
    const a = h[i], b = h[(i + 1) % h.length];
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.05) continue;
    const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
    const t = -a[0] * ux - a[1] * uy; if (t <= 0 || t >= L) continue;
    const hgt = Math.abs(-a[0] * uy + a[1] * ux);
    const aci = Math.atan(Math.max(t, L - t) / hgt);
    if (!en || aci > en.aci) en = { aci, a, ux, uy, L, t, hgt };
  }
  // kenar x ekseni, gövde yukarı: (p - a) · u  ve  (p - a) × u ... CCW zarfta iç taraf solda → yukarı
  const tf = p => [(p[0] - en.a[0]) * en.ux + (p[1] - en.a[1]) * en.uy, -(p[0] - en.a[0]) * en.uy + (p[1] - en.a[1]) * en.ux];
  let P = pts.map(tf), H = h.map(tf);
  const ayna = en.t > en.L - en.t; // uzak uç a (solda) → aynala, sağa al
  if (ayna) { P = P.map(([x, y]) => [-x, y]); H = H.map(([x, y]) => [-x, y]); }
  const sag = Math.max(...H.filter(q => Math.abs(q[1]) < 1e-9).map(q => q[0]));
  P = P.map(([x, y]) => [x - sag, y]); H = H.map(([x, y]) => [x - sag, y]);
  // yatma: köşe etrafında saat yönünde dönünce taban kenarına bitişik sağ zarf kenarı masaya oturur
  // köşeden bakınca en küçük kutup açısındaki zarf köşesi yere ilk değen olur: dönme miktarı o açı
  let yatma = Infinity;
  for (const q of H) { if (Math.abs(q[1]) < 1e-9) continue; yatma = Math.min(yatma, Math.atan2(q[1], q[0])); }
  let cm = tf([0, 0]); if (ayna) cm = [-cm[0], cm[1]]; cm = [cm[0] - sag, cm[1]]; // kütle merkezi (orijindeydi)
  const sade = dp(P.concat([P[0]]), 0.006).slice(0, -1);
  return { aci: en.aci * 180 / Math.PI, ayna, yatma, cm, pts: sade.map(([x, y]) => [+x.toFixed(3), +y.toFixed(3)]) };
}
const yok = JSON.parse(fs.readFileSync(path.join(OUT, 'yokus.json')));
const masa = [];
for (const f of feats) {
  const ad = ISO_AD[f.properties.shapeISO.slice(3)];
  const il = iller.find(i => i.ad === ad);
  const d = durus(sekil(f).pts);
  if (Math.abs(d.aci - il.devrilme1_derece) > 0.01) throw new Error('duruş açısı tutmuyor: ' + ad);
  if (Math.abs(Math.atan2(-d.cm[0], d.cm[1]) * 180 / Math.PI - d.aci) > 0.01) throw new Error('kütle merkezi tutmuyor: ' + ad);
  masa.push({ ad, plaka: il.plaka, aci: il.devrilme1_derece, sira: il.devrilme1_derece_sira, yokus: yok.sira[ad],
    kapi: il.kapi_cm_sira, ayna: d.ayna, yatma: +d.yatma.toFixed(4), cm: d.cm.map(v => +v.toFixed(3)), pts: d.pts });
}
for (const m of masa) m.lig = (82 - m.yokus) + (82 - m.sira);
const ligS = masa.slice().sort((a, b) => b.lig - a.lig || a.ad.localeCompare(b.ad, 'tr'));
ligS.forEach((m, i) => { m.ligSira = i + 1; });
fs.writeFileSync(path.join(OUT, 'masa.js'), 'window.MASA = ' + JSON.stringify({ iller: masa.sort((a, b) => a.plaka - b.plaka), istanbul: yok.istanbul }) + ';\n');
console.log('\nmasa.js: ' + masa.length + ' il, ortalama nokta ' + Math.round(masa.reduce((s, m) => s + m.pts.length, 0) / 81) +
  ', ayna ' + masa.filter(m => m.ayna).length + '. Lig ilk 3: ' + ligS.slice(0, 3).map(m => m.ad + ' ' + m.lig).join(', ') + ' · son: ' + ligS.at(-1).ad + ' ' + ligS.at(-1).lig);
