// hys-20-yaris: 81 il yokuş yarışı — fizik simülasyonu (bağımlılık yok).
//
// Model (her il düz, düzgün kalınlıkta bir levha; aynı alana ölçeklenir):
//   - Sınır: geoBoundaries TUR ADM1 (gbOpen), .cache/hys-14/ (yoksa indirilir). Adalar hariç: en büyük halka.
//   - Düzlem: il merkezli Lambert azimutal eşit alan izdüşümü (şekil ve alan oranı korunur), kuzey yukarı.
//   - Kütle merkezi ve eylemsizlik momenti poligon formülleriyle (içbükey poligon da doğru).
//   - Zemine yalnızca dış bükey zarfın köşeleri değer. Gövde kaymadan, zarf köşesi etrafında döner.
//   - Yeni köşe zemine değince çarpma tam esnek değil (sekme yok, kayma yok): yeni temas noktasına göre
//     açısal momentum korunur  ->  ω' = ω (I_c + m r·s) / (I_c + m |r|²).
//   - Parkur: θ0 eğimli rampa → yumuşak kavis → düz zemin. Yerçekimi yönü, temas noktasının parkurdaki
//     yerine göre eğilir (kavis yarıçapı gövdeden çok büyük olduğu için iyi bir yaklaşıklık).
//   - Hepsi haritadaki gibi KUZEY YUKARI başlar, durağan bırakılır. Sonuç: düz zeminde durduğu yer.
//
// Çıktı: veri/hys-20/yaris.json (sıralama + 60 fps yörünge) ve veri/hys-20/yaris.js (window.YARIS).
// Kullanım: node tools/hys-20-yaris.mjs [--dene]   (--dene: 8 farklı başlangıç açısıyla sağlamlık testi)
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const GB_URL = 'https://media.githubusercontent.com/media/wmgeolab/geoBoundaries/main/releaseData/gbOpen/TUR/ADM1/geoBoundaries-TUR-ADM1.geojson';
const GB = path.join(ROOT, '.cache/hys-14/geoBoundaries-TUR-ADM1.geojson');
const OUT = path.join(ROOT, 'veri/hys-20');

// ---- parkur ve fizik sabitleri ----
const P = {
  g: 9.81,           // m/s²
  alan: Math.PI,     // her levhanın alanı (m²) = 1 m yarıçaplı daire kadar
  teta0: +(process.env.EGIM || 30) * Math.PI / 180, // rampa eğimi
  rampa: +(process.env.RAMPA || 60), // m (rampa boyu, temas noktası yol uzunluğu)
  bitis: +(process.env.BITIS || 40), // m (bitiş çizgisi: kütle merkezi bu mesafeyi geçince varış)
  kavis: 15,         // m (rampa → düz geçiş yolu)
  dt: 1 / 2400,      // s (integrasyon adımı)
  fps: 60,
  tMax: 60,          // s
  itis: +(process.env.ITIS || 4),         // J/kg: ilk itiş (≈ 2,8 m/s hızla kayan bir cismin enerjisi)
};

// Parkur: temas noktasının yol uzunluğu s → zemin eğimi (radyan, aşağı doğru pozitif)
function egim(s) {
  if (s <= P.rampa) return P.teta0;
  if (s >= P.rampa + P.kavis) return 0;
  const u = (s - P.rampa) / P.kavis; // doğrusal azalan eğim = sabit eğrilikli kavis
  return P.teta0 * (1 - u);
}

const TR = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
const trSira = (a, b) => a.localeCompare(b, 'tr');

async function sinirlar() {
  if (!fs.existsSync(GB)) {
    fs.mkdirSync(path.dirname(GB), { recursive: true });
    const r = await fetch(GB_URL); if (!r.ok) throw new Error('geoBoundaries indirilemedi: ' + r.status);
    fs.writeFileSync(GB, Buffer.from(await r.arrayBuffer()));
  }
  return JSON.parse(fs.readFileSync(GB)).features;
}

// geoBoundaries adları (ASCII olabilir) → Türkçe ad, ISO koduyla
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

// küresel halka alanı (yaklaşık, sadece en büyük halkayı seçmek için)
function halkaAlanKaba(r) { let a = 0; for (let i = 0; i < r.length - 1; i++) a += (r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1]); return Math.abs(a / 2); }

function sekil(f) {
  const g = f.geometry;
  const polys = g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates];
  let enb = null, enbA = -1, toplam = 0;
  for (const p of polys) { const a = halkaAlanKaba(p[0]); toplam += a; if (a > enbA) { enbA = a; enb = p[0]; } }
  // merkez: halkanın ortalaması (izdüşüm merkezi; sonuç buna duyarsız)
  let lo = 0, la = 0; for (const [x, y] of enb) { lo += x; la += y; } lo /= enb.length; la /= enb.length;
  const D = Math.PI / 180, l0 = lo * D, f0 = la * D;
  let pts = enb.map(([x, y]) => { // Lambert azimutal eşit alan, birim küre
    const l = x * D, ph = y * D;
    const k = Math.sqrt(2 / (1 + Math.sin(f0) * Math.sin(ph) + Math.cos(f0) * Math.cos(ph) * Math.cos(l - l0)));
    return [k * Math.cos(ph) * Math.sin(l - l0), k * (Math.cos(f0) * Math.sin(ph) - Math.sin(f0) * Math.cos(ph) * Math.cos(l - l0))];
  });
  if (pts.length > 1 && pts[0][0] === pts.at(-1)[0] && pts[0][1] === pts.at(-1)[1]) pts.pop();
  // alan, kütle merkezi, eylemsizlik (birim yoğunluk)
  let A = 0, cx = 0, cy = 0;
  for (let i = 0; i < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length]; const c = x0 * y1 - x1 * y0; A += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c; }
  A /= 2; cx /= 6 * A; cy /= 6 * A;
  if (A < 0) { pts.reverse(); A = -A; }
  const s = Math.sqrt(P.alan / A); // eşit alana ölçekle
  pts = pts.map(([x, y]) => [(x - cx) * s, (y - cy) * s]);
  let Iz = 0;
  for (let i = 0; i < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length]; const c = x0 * y1 - x1 * y0; Iz += c * (x0 * x0 + x0 * x1 + x1 * x1 + y0 * y0 + y0 * y1 + y1 * y1); }
  Iz = Math.abs(Iz) / 12; // kütle merkezine göre (m = alan, yoğunluk 1)
  const adaPay = 1 - enbA / toplam;
  return { pts, I: Iz, m: P.alan, adaPay };
}

function zarf(pts) { // monoton zincir, saat yönünün tersine
  const p = pts.map((q, i) => [q[0], q[1], i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo.at(-2), lo.at(-1), q) <= 1e-12) lo.pop(); lo.push(q); }
  for (const q of p.slice().reverse()) { while (up.length >= 2 && cr(up.at(-2), up.at(-1), q) <= 1e-12) up.pop(); up.push(q); }
  let h = lo.slice(0, -1).concat(up.slice(0, -1)).map(q => [q[0], q[1]]);
  // milimetrik kıyı tırtıkları: 2 cm'den kısa kenarları birleştir (1 m yarıçaplı tekerleğe göre)
  let degisti = true;
  while (degisti && h.length > 3) {
    degisti = false;
    for (let i = 0; i < h.length; i++) {
      const a = h[i], b = h[(i + 1) % h.length];
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.02) { h.splice((i + 1) % h.length, 1); degisti = true; break; }
    }
  }
  return h;
}

const rot = ([x, y], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];

// Tek yarış. Koordinatlar zemin çerçevesinde: x ileri (aşağı yön), y yukarı (zemin normali).
// Gövde açısı phi (saat yönünün tersine +). İleri yuvarlanma = saat yönünde = omega < 0.
function yaris(S, phi0 = 0, kayit = true) {
  const H = zarf(S.pts); const n = H.length; const { I, m } = S;
  // başlangıç: phi0 ile döndür, en alttaki zarf köşesi pivot
  let phi = phi0;
  const dunya = (k, ph) => rot(H[k], ph);
  let piv = 0; { let my = Infinity; for (let k = 0; k < n; k++) { const y = dunya(k, phi)[1]; if (y < my) { my = y; piv = k; } } }
  let s = 0;           // pivotun yol üzerindeki konumu
  // aynı ilk itiş: herkese aynı ilk kinetik enerji (birim kütle başına P.itis J/kg), ileri yönde
  const r0 = rot([-H[piv][0], -H[piv][1]], phi);
  let om = -Math.sqrt(2 * P.itis * m / (I + m * (r0[0] ** 2 + r0[1] ** 2)));
  let t = 0, carp = 0;
  const iz = []; let sonrakiKare = 0;
  // pivot etrafında açısal ivme: tork = r_c × F,  r_c = c - p (c = 0 gövde çerçevesinde)
  const ivme = (ph, ss) => {
    const r = rot([-H[piv][0], -H[piv][1]], ph); // pivottan kütle merkezine
    const th = egim(ss);
    const Fx = m * P.g * Math.sin(th), Fy = -m * P.g * Math.cos(th);
    const tork = r[0] * Fy - r[1] * Fx;
    return tork / (I + m * (r[0] * r[0] + r[1] * r[1]));
  };
  const kaydet = () => {
    while (t >= sonrakiKare / P.fps - 1e-12 && kayit) {
      // kütle merkezinin yol çerçevesindeki konumu
      const pc = rot([-H[piv][0], -H[piv][1]], phi);
      iz.push([+(s + pc[0] - x0).toFixed(4), +pc[1].toFixed(4), +phi.toFixed(4)]);
      sonrakiKare++;
    }
  };
  let durgun = 0, sifirCarp = 0, tBitis = null;
  const x0 = rot([-H[piv][0], -H[piv][1]], phi)[0]; // kütle merkezinin başlangıç konumu: mesafe buradan ölçülür (adil başlangıç)
  while (t < P.tMax) {
    kaydet();
    // RK4 (phi, om)
    const a1 = ivme(phi, s);
    const a2 = ivme(phi + om * P.dt / 2, s); const o2 = om + a1 * P.dt / 2;
    const a3 = ivme(phi + o2 * P.dt / 2, s); const o3 = om + a2 * P.dt / 2;
    const o4 = om + a3 * P.dt; const a4 = ivme(phi + o3 * P.dt, s);
    const phiN = phi + P.dt * (om + 2 * o2 + 2 * o3 + o4) / 6;
    const omN = om + P.dt * (a1 + 2 * a2 + 2 * a3 + a4) / 6;
    // komşu köşelerin yüksekliği (pivota göre)
    const ileri = (piv + 1) % n, geri = (piv - 1 + n) % n; // zarf saat yönünün tersine: altta soldan sağa gider
    const yk = (k, ph) => { const a = rot(H[k], ph), b = rot(H[piv], ph); return a[1] - b[1]; };
    let degen = -1;
    if (omN < 0 && yk(ileri, phiN) < -1e-12) degen = ileri;
    else if (omN > 0 && yk(geri, phiN) < -1e-12) degen = geri;
    if (degen < 0) { phi = phiN; om = omN; t += P.dt; }
    else {
      // temas anını ikiye bölerek bul
      let lo = 0, hi = P.dt;
      for (let it = 0; it < 30; it++) { const md = (lo + hi) / 2; const ph = phi + om * md + 0.5 * a1 * md * md; if (yk(degen, ph) <= 0) hi = md; else lo = md; }
      phi = phi + om * hi + 0.5 * a1 * hi * hi; om = om + a1 * hi; t += hi;
      // çarpma: yeni pivot etrafında açısal momentum korunur
      const rOld = rot([-H[piv][0], -H[piv][1]], phi), rNew = rot([-H[degen][0], -H[degen][1]], phi);
      const dot = rOld[0] * rNew[0] + rOld[1] * rNew[1];
      om = om * (I + m * dot) / (I + m * (rNew[0] ** 2 + rNew[1] ** 2));
      // pivot yol üzerinde ilerler/geriler (köşeler arası zemin mesafesi)
      const a = rot(H[piv], phi), b = rot(H[degen], phi);
      s += b[0] - a[0];
      piv = degen; carp++;
      // sıfır sürede peş peşe çarpma = iki köşe arasında sıkıştı, gövde durdu
      // sıfır sürede peş peşe çarpma: gövde bir kenarının üstüne oturdu (Zeno sallanması) → durdu
      if (hi < 1e-5) { if (++sifirCarp > 40) { om = 0; break; } } else sifirCarp = 0;
    }
    if (tBitis === null) { const pc = rot([-H[piv][0], -H[piv][1]], phi); if (s + pc[0] - x0 >= P.bitis) tBitis = t; }
    if (tBitis !== null && t > tBitis + 1.5) break; // bitişten 1,5 sn sonra kaydı kes
    // durma: düz zeminde, çok yavaş ve uzun süredir hareketsiz
    if (s > P.rampa + P.kavis && Math.abs(om) < 1e-3) { durgun += P.dt; if (durgun > 0.5) break; } else durgun = 0;
  }
  kaydet();
  const pc = rot([-H[piv][0], -H[piv][1]], phi);
  return { mesafe: s + pc[0] - x0, sure: t, bitis: tBitis, carp, iz, zarfN: n };
}

const feats = await sinirlar();
const iller = feats.map(f => {
  const kod = f.properties.shapeISO.slice(3); const ad = ISO_AD[kod];
  if (!ad) throw new Error('ad yok: ' + f.properties.shapeISO);
  return { ad, plaka: +kod, ...sekil(f) };
});

const dene = process.argv.includes('--dene');
const sonuc = [];
for (const il of iller) {
  const r = yaris(il, 0, !dene);
  const satir = { ad: il.ad, plaka: il.plaka, bitis: r.bitis === null ? null : +r.bitis.toFixed(3), mesafe: +r.mesafe.toFixed(2), sure: +r.sure.toFixed(2), carpma: r.carp, zarf: r.zarfN, adaPay: +il.adaPay.toFixed(4) };
  if (dene) {
    // sağlamlık: 8 farklı başlangıç açısında varış süresi (null = yokuşta kaldı)
    satir.denemeler = [];
    for (let k = 0; k < 8; k++) { const d = yaris(il, k * Math.PI / 4, false); satir.denemeler.push(d.bitis === null ? null : +d.bitis.toFixed(3)); }
  } else {
    satir.iz = r.iz;
    // çizim için sadeleştirilmiş şekil (kütle merkezine göre, eşit alan ölçeğinde)
    const st = Math.max(1, Math.floor(il.pts.length / 220));
    satir.sekil = il.pts.filter((_, i) => i % st === 0).map(([x, y]) => [+x.toFixed(3), +y.toFixed(3)]);
  }
  sonuc.push(satir);
  process.stderr.write(`${il.ad.padEnd(15)} ${r.mesafe.toFixed(1).padStart(7)} m  ${r.sure.toFixed(1)} s  çarpma ${r.carp}${dene ? '  ' + satir.denemeler.map(x => x ?? '-').join(' ') : ''}\n`);
}
// sıralama: bitişi görenler varış süresine göre, yokuşta kalanlar gittikleri mesafeye göre
sonuc.sort((a, b) => (a.bitis ?? 1e9) - (b.bitis ?? 1e9) || b.mesafe - a.mesafe);
sonuc.forEach((r, i) => r.sira = i + 1);

const meta = {
  yontem: 'Mesafe = her ilin kendi kütle merkezinin başlangıçtan yol boyunca gittiği (bitiş: 40 m). Düzgün levha, eşit alan (π m²), kaymadan yuvarlanma, zarf köşesinde esnek olmayan çarpma (açısal momentum korunumu); kuzey yukarı başlangıç, herkese aynı ilk itiş (aynı kinetik enerji).',
  kaynak: { sinir: 'geoBoundaries TUR ADM1 (gbOpen)', not: 'Adalar hariç: her ilin en büyük kara parçası.' },
  parkur: { itisJkg: P.itis, egimDerece: +(P.teta0 * 180 / Math.PI).toFixed(1), rampa: P.rampa, kavis: P.kavis, g: P.g, fps: P.fps },
};
fs.mkdirSync(OUT, { recursive: true });
if (dene) {
  fs.writeFileSync(path.join(OUT, 'saglamlik.json'), JSON.stringify({ ...meta, sonuc }, null, 1));
  fs.writeFileSync(path.join(OUT, 'saglamlik.js'), '// node tools/hys-20-yaris.mjs --dene ile üretildi\nwindow.SAGLAMLIK = ' + JSON.stringify({ ...meta, sonuc }) + ';\n');
} else {
  const j = JSON.stringify({ ...meta, sonuc });
  fs.writeFileSync(path.join(OUT, 'yaris.json'), j);
  fs.writeFileSync(path.join(OUT, 'yaris.js'), '// node tools/hys-20-yaris.mjs ile üretildi\nwindow.YARIS = ' + j + ';\n');
}
console.log(sonuc.map(r => `${String(r.sira).padStart(2)}. ${r.ad.padEnd(15)} ${r.bitis === null ? '  yokuşta' : (r.bitis.toFixed(2) + ' sn').padStart(9)} ${String(r.mesafe).padStart(7)} m`).join('\n'));
