// hys-22-siradan: "81 ili üst üste koydum" — Türkiye'nin en sıradan (tipik) ili ve her ilin şekil ikizi.
//
// Şekil modeli hys-20 / hys-21 ile birebir aynı: geoBoundaries TUR ADM1, en büyük kara parçası, il merkezli Lambert
// azimutal eşit alan izdüşümü, kuzey yukarı (haritadaki hâli, döndürme yok), her il alanı π, ağırlık merkezi (0,0).
//
// Hesap (ızgara, hücre = H):
//   yogunluk(p) = p noktasını örten il sayısı (0..81)
//   ortalama il = yoğunluğun ≥ 41 olduğu bölge (81 ilin çoğunluğunun örttüğü alan; medyan şekil)
//   tipiklik(il) = IoU(il, ortalama il) = |il ∩ O| / |il ∪ O|
//   benzerlik(a,b) = IoU(a, b), ikiz(a) = en yüksek IoU'lu diğer il
//   ort_benzerlik(il) = diğer 80 ile IoU ortalaması (ikinci, bağımsız sıralama ölçütü)
// Duyarlılık: H = 0.02 / 0.01 ve eşik 41 / 50%-alan eşleşmeli (ortalama il alanı π olacak şekilde eşik) ile sıralama kontrolü.
//
// Çıktı: veri/hys-22/siradan.json, veri/hys-22/siradan.js (window.SIRADAN)
// Kullanım: node tools/hys-22-siradan.mjs
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const GB_URL = 'https://media.githubusercontent.com/media/wmgeolab/geoBoundaries/main/releaseData/gbOpen/TUR/ADM1/geoBoundaries-TUR-ADM1.geojson';
const GB = path.join(ROOT, '.cache/hys-14/geoBoundaries-TUR-ADM1.geojson');
const OUT = path.join(ROOT, 'veri/hys-22');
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

function sekil(f) { // hys-21-lig.mjs ile aynı izdüşüm ve ölçek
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
  return { pts, adaPay: 1 - enbA / toplam, kmOlcek: 1 / s };
}

// Çokgeni ızgaraya dök (hücre merkezi içerde mi, çift-tek kuralı, satır taraması)
function rasterle(pts, H, R) {
  const N = Math.round(2 * R / H), m = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) {
    const y = -R + (j + 0.5) * H, xs = [];
    for (let i = 0; i < pts.length; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length];
      if ((y0 <= y) !== (y1 <= y)) xs.push(x0 + (y - y0) / (y1 - y0) * (x1 - x0));
    }
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      const a = Math.max(0, Math.ceil((xs[k] + R) / H - 0.5)), b = Math.min(N - 1, Math.floor((xs[k + 1] + R) / H - 0.5));
      for (let i = a; i <= b; i++) m[j * N + i] = 1;
    }
  }
  return m;
}

function iou(a, b) { let i = 0, u = 0; for (let k = 0; k < a.length; k++) { const x = a[k], y = b[k]; i += x & y; u += x | y; } return u ? i / u : 0; }

function hesapla(iller, H, esikTuru) {
  const R = 5; // her şekil |x|,|y| < 5 içinde (kontrol edilir)
  const N = Math.round(2 * R / H);
  const maske = iller.map(il => rasterle(il.pts, H, R));
  const yog = new Uint8Array(N * N);
  for (const m of maske) for (let k = 0; k < m.length; k++) yog[k] += m[k];
  let esik;
  if (esikTuru === 'cogunluk') esik = 41;
  else { // ortalama il alanı ≈ π olacak eşik
    const hedef = ALAN / (H * H); esik = 81;
    for (let e = 81; e >= 1; e--) { let n = 0; for (let k = 0; k < yog.length; k++) n += yog[k] >= e; if (n >= hedef) { esik = e; break; } }
  }
  const ort = new Uint8Array(N * N); for (let k = 0; k < yog.length; k++) ort[k] = yog[k] >= esik ? 1 : 0;
  const tip = maske.map(m => iou(m, ort));
  const P = iller.map(() => new Float64Array(iller.length));
  for (let a = 0; a < iller.length; a++) for (let b = a + 1; b < iller.length; b++) { const v = iou(maske[a], maske[b]); P[a][b] = P[b][a] = v; }
  const ortB = P.map((row, a) => row.reduce((s, v, b) => s + (b === a ? 0 : v), 0) / (iller.length - 1));
  return { N, R, H, esik, yog, ort, tip, P, ortB, ortAlan: ort.reduce((s, v) => s + v, 0) * H * H };
}

// Ortalama ilin kontürü (marching squares yerine: sınır hücrelerinden kaba, animasyon için yeterli olmayan → yön taramalı yarıçap)
function kontur(ort, N, R, H, n = 180) {
  const out = [];
  for (let s = 0; s < n; s++) {
    const a = s / n * 2 * Math.PI, dx = Math.cos(a), dy = Math.sin(a);
    let r = 0;
    for (let t = 0; t < R; t += H / 2) {
      const i = Math.floor((t * dx + R) / H), j = Math.floor((t * dy + R) / H);
      if (i < 0 || j < 0 || i >= N || j >= N) break;
      if (ort[j * N + i]) r = t;
    }
    out.push([+(r * dx).toFixed(3), +(r * dy).toFixed(3)]);
  }
  return out;
}

function sadele(pts, eps) { // Douglas–Peucker (kapalı halka, animasyon için)
  const dp = (a, b, P) => {
    let md = 0, mi = -1; const [x0, y0] = P[a], [x1, y1] = P[b], L = Math.hypot(x1 - x0, y1 - y0) || 1e-9;
    for (let i = a + 1; i < b; i++) { const d = Math.abs((x1 - x0) * (y0 - P[i][1]) - (x0 - P[i][0]) * (y1 - y0)) / L; if (d > md) { md = d; mi = i; } }
    if (md > eps) return [...dp(a, mi, P).slice(0, -1), ...dp(mi, b, P)];
    return [P[a], P[b]];
  };
  // halkayı ilk noktaya en uzak noktadan ikiye böl (kapalı halkada uç noktalar çakışır)
  let m = 0; pts.forEach(([x, y], i) => { if (Math.hypot(x - pts[0][0], y - pts[0][1]) > Math.hypot(pts[m][0] - pts[0][0], pts[m][1] - pts[0][1])) m = i; });
  const P = pts.concat([pts[0]]);
  const sonuc = [...dp(0, m, P).slice(0, -1), ...dp(m, P.length - 1, P).slice(0, -1)];
  return sonuc.map(([x, y]) => [+x.toFixed(3), +y.toFixed(3)]);
}

const feats = await sinirlar();
const iller = feats.map(f => {
  const kod = f.properties.shapeISO.slice(3), ad = ISO_AD[kod];
  if (!ad) throw new Error('ad yok: ' + f.properties.shapeISO);
  const s = sekil(f);
  for (const [x, y] of s.pts) if (Math.abs(x) >= 5 || Math.abs(y) >= 5) throw new Error('ızgara dışı: ' + ad);
  return { ad, plaka: +kod, ...s };
}).sort((a, b) => a.plaka - b.plaka);

const ana = hesapla(iller, 0.01, 'cogunluk');
const kontroller = [hesapla(iller, 0.02, 'cogunluk'), hesapla(iller, 0.01, 'alan'), hesapla(iller, 0.02, 'alan')];

const sira = arr => { const ix = arr.map((v, i) => i).sort((a, b) => arr[b] - arr[a]); const r = new Array(arr.length); ix.forEach((i, k) => { r[i] = k + 1; }); return r; };
const tipS = sira(ana.tip), ortBS = sira(ana.ortB), kS = kontroller.map(k => sira(k.tip));

const sonuc = {
  kaynak: 'geoBoundaries TUR ADM1 (gbOpen); il merkezli Lambert azimutal eşit alan; kuzey yukarı; her il π (eşit alan); ağırlık merkezleri üst üste; en büyük kara parçası',
  yontem: 'ızgara 0.01; ortalama il = 81 ilin en az 41\'inin örttüğü bölge; tipiklik = IoU(il, ortalama il); ikiz = en yüksek IoU\'lu il',
  esik: ana.esik, ortalama_alan_orani: +(ana.ortAlan / ALAN).toFixed(4),
  yogunluk_maks: ana.yog.reduce((m, v) => Math.max(m, v), 0),
  ortalama_kontur: kontur(ana.ort, ana.N, ana.R, ana.H),
  iller: iller.map((il, a) => {
    let ik = -1, iv = -1; ana.P[a].forEach((v, b) => { if (b !== a && v > iv) { iv = v; ik = b; } });
    return {
      ad: il.ad, plaka: il.plaka, adaPay: +il.adaPay.toFixed(4),
      tip: +(ana.tip[a] * 100).toFixed(2), tip_sira: tipS[a],
      ort_benzerlik: +(ana.ortB[a] * 100).toFixed(2), ort_benzerlik_sira: ortBS[a],
      ikiz: iller[ik].plaka, ikiz_ad: iller[ik].ad, ikiz_iou: +(iv * 100).toFixed(2),
      kontrol_sira: kS.map(s => s[a]),
      pts: sadele(il.pts, 0.006),
    };
  }),
};
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'siradan.json'), JSON.stringify(sonuc));
fs.writeFileSync(path.join(OUT, 'siradan.js'), 'window.SIRADAN = ' + JSON.stringify(sonuc) + ';\n');

const S = sonuc.iller.slice().sort((a, b) => a.tip_sira - b.tip_sira);
console.log('eşik', ana.esik, '· ortalama il alanı / π =', sonuc.ortalama_alan_orani, '· en yoğun nokta', sonuc.yogunluk_maks, 'il');
console.log('\n== EN SIRADAN (tipiklik, IoU %)');
S.slice(0, 10).forEach(i => console.log(` ${i.tip_sira}. ${i.ad} ${i.tip}  (ort.benz ${i.ort_benzerlik_sira}., kontroller ${i.kontrol_sira.join('/')})`));
console.log('== EN TUHAF');
S.slice(-10).forEach(i => console.log(` ${i.tip_sira}. ${i.ad} ${i.tip}  (ort.benz ${i.ort_benzerlik_sira}., kontroller ${i.kontrol_sira.join('/')})`));
console.log('== büyükler:', ['İstanbul', 'Ankara', 'İzmir', 'Konya', 'Kırşehir', 'Yalova', 'Kahramanmaraş', 'Iğdır'].map(a => { const i = S.find(x => x.ad === a); return `${a} ${i.tip_sira}. (${i.tip})`; }).join(' · '));
const ikiz = sonuc.iller.slice().sort((a, b) => b.ikiz_iou - a.ikiz_iou);
console.log('\n== EN BENZER İKİZLER');
const gor = new Set(); for (const i of ikiz) { const k = [i.plaka, i.ikiz].sort((x, y) => x - y).join('-'); if (gor.has(k)) continue; gor.add(k); console.log(` ${i.ad} ↔ ${i.ikiz_ad} ${i.ikiz_iou}%`); if (gor.size >= 10) break; }
console.log('== karşılıklı ikiz çiftleri:', sonuc.iller.filter(i => sonuc.iller[i.ikiz - 1].ikiz === i.plaka && i.plaka < i.ikiz).map(i => `${i.ad}↔${i.ikiz_ad}`).join(', '));
console.log('== ikizi en az benzeyen:', ikiz.slice(-5).map(i => `${i.ad}→${i.ikiz_ad} ${i.ikiz_iou}%`).join(' · '));
const say = {}; sonuc.iller.forEach(i => { say[i.ikiz_ad] = (say[i.ikiz_ad] || 0) + 1; });
console.log('== en çok ikiz seçilen:', Object.entries(say).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([a, n]) => `${a} ${n}`).join(' · '));
