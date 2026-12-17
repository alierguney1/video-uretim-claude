// hys-23 "Yılbaşında güneşe göre gece yarısı kaçta?" — doğrulama hesabı. Bağımlılık yok.
//
// Soru: 31 Aralık 2026 → 1 Ocak 2027 gecesi, her il merkezinde GERÇEK (güneşe göre) gece yarısı
// saat kaçta (TSİ)? Gerçek gece yarısı = güneşin yerel meridyenin tam karşısından geçtiği an
// (görünür yerel güneş zamanı 00:00). Ufuk, kırılma, rakım bu anı etkilemez.
//
// Yöntem: NOAA güneş hesabı (Meeus'tan; zaman denklemi ±~5 sn), her il için o anın kendi
// Jülyen tarihinde iki tur yineleme. TSİ = UTC+3 (2016'dan beri kalıcı).
// Karşılaştırma: 2016 öncesi kış saati UTC+2 (yılbaşı 2015/16'ya kadar).
// İl merkezi: veri/hys-14/merkezler.json (GeoNames PPLA/PPLC) · kontrol: aynı dosyadaki Wikidata.
// Türkiye'nin en doğu / en batı noktası: veri/iller.topo.json sınırlarından.
// Nüfus: veri/hys-16/nufus-2025.json (TÜİK ADNKS 2025), il nüfusu il merkezinin saatine sayılır.
//
//   node tools/hys-23-yilbasi.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'veri/hys-23');
const RAD = Math.PI / 180;
const sin = d => Math.sin(d * RAD), cos = d => Math.cos(d * RAD), tan = d => Math.tan(d * RAD);

// NOAA zaman denklemi (dakika) — Jülyen tarihine göre
function eqt(jd) {
  const T = (jd - 2451545) / 36525;
  const L0 = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360;
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const om = 125.04 - 1934.136 * T;
  const eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
  const eps = eps0 + 0.00256 * cos(om);
  const y = tan(eps / 2) ** 2;
  const E = y * sin(2 * L0) - 2 * e * sin(M) + 4 * e * y * sin(M) * cos(2 * L0)
    - 0.5 * y * y * sin(4 * L0) - 1.25 * e * e * sin(2 * M);
  return 4 * E / RAD;
}
// 1 Ocak 2027 00:00 UTC'nin Jülyen tarihi
const JD0 = Date.UTC(2027, 0, 1) / 864e5 + 2440587.5;

// Gerçek gece yarısı, 1 Ocak 2027 00:00 TSİ'ye göre dakika (+ = sonra). tz saat.
function geceYarisi(lon, tz) {
  let m = tz * 60 - 4 * lon;                 // ilk tahmin (EoT yok)
  for (let i = 0; i < 3; i++) {
    const utcDk = m - tz * 60;              // 1 Ocak 00:00 UTC'ye göre dakika
    m = tz * 60 - 4 * lon - eqt(JD0 + utcDk / 1440);
  }
  return m;
}
const saat = (m, sn = true) => {
  const s = Math.round(m * 60), mod = ((s % 86400) + 86400) % 86400;
  const h = Math.floor(mod / 3600), d = Math.floor(mod / 60) % 60, x = mod % 60;
  const p = n => String(n).padStart(2, '0');
  return sn ? `${p(h)}:${p(d)}:${p(x)}` : `${p(h)}:${p(d)}`;
};

const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'veri/hys-14/merkezler.json'), 'utf8'));
const N = JSON.parse(fs.readFileSync(path.join(ROOT, 'veri/hys-16/nufus-2025.json'), 'utf8'));
const nufus = Object.fromEntries(N.iller.map(i => [i.ad, i]));

const ADI = a => a.replace('Hakkâri', 'Hakkari');
const WD = Object.fromEntries(Object.entries(M.wd || {}).map(([a, v]) => [ADI(a), v]));
const iller = Object.entries(M.gn).map(([ad0, [lon, lat]]) => {
  const ad = ADI(ad0);
  const n = nufus[ad];
  if (!n) throw new Error('nüfus yok: ' + ad);
  const g = geceYarisi(lon, 3), g2 = geceYarisi(lon, 2);
  const wd = WD[ad];
  const gWd = wd ? geceYarisi(wd[0], 3) : null;
  return {
    ad, plaka: n.plaka, nufus: n.nufus, lon: +lon.toFixed(4), lat: +lat.toFixed(4),
    dk: +g.toFixed(3), saat: saat(g), hm: saat(g, false),
    erken_dk: Math.round(g),                  // yeni yıla kaç dakika erken giriyor
    dk_utc2: +g2.toFixed(3), saat_utc2: saat(g2),
    wd_fark_sn: gWd == null ? null : Math.round((gWd - g) * 60),
  };
}).sort((a, b) => a.dk - b.dk);
if (iller.length !== 81) throw new Error('il sayısı ' + iller.length);
iller.forEach((il, i) => { il.sira = i + 1; });

// Türkiye sınırı: en doğu / en batı nokta
const topo = JSON.parse(fs.readFileSync(path.join(ROOT, 'veri/iller.topo.json'), 'utf8'));
const { scale: sc, translate: tl } = topo.transform;
let dogu = [-1e9, 0], bati = [1e9, 0];
for (const arc of topo.arcs) {
  let x = 0, y = 0;
  for (const [dx, dy] of arc) {
    x += dx; y += dy;
    const lon = x * sc[0] + tl[0], lat = y * sc[1] + tl[1];
    if (lon > dogu[0]) dogu = [lon, lat];
    if (lon < bati[0]) bati = [lon, lat];
  }
}
const gDogu = geceYarisi(dogu[0], 3), gBati = geceYarisi(bati[0], 3);

const ilk = iller[0], son = iller.at(-1);
const toplam = N.toplam;
const pay = f => { const s = iller.filter(f).reduce((a, i) => a + i.nufus, 0); return { nufus: s, oran: +(s / toplam * 100).toFixed(1) }; };
const yakin2 = iller.slice().sort((a, b) => Math.abs(a.dk_utc2) - Math.abs(b.dk_utc2));
const eqtGece = eqt(JD0 - 3 / 24 + 40 / 1440);

const sonuc = {
  kaynak: 'NOAA güneş hesabı (Meeus); il merkezi GeoNames (veri/hys-14/merkezler.json); nüfus TÜİK ADNKS 2025; sınır veri/iller.topo.json',
  yontem: 'gerçek gece yarısı = görünür yerel güneş zamanı 00:00; TSİ = UTC+3; 2016 öncesi kış = UTC+2; dk = 1 Ocak 2027 00:00 TSİ\'den sonra dakika',
  gece: '31 Aralık 2026 → 1 Ocak 2027',
  zaman_denklemi_dk: +eqtGece.toFixed(2),
  meridyen_utc3: 45, meridyen_utc2: 30,
  en_dogu_nokta: { lon: +dogu[0].toFixed(4), lat: +dogu[1].toFixed(4), saat: saat(gDogu), dk: +gDogu.toFixed(2) },
  en_bati_nokta: { lon: +bati[0].toFixed(4), lat: +bati[1].toFixed(4), saat: saat(gBati), dk: +gBati.toFixed(2) },
  ilk: { ad: ilk.ad, saat: ilk.saat }, son: { ad: son.ad, saat: son.saat },
  fark_dk: +(son.dk - ilk.dk).toFixed(2),
  bir_saatten_fazla_erken: { ...pay(i => i.dk >= 60), il: iller.filter(i => i.dk >= 60).length },
  yarim_saatten_az_erken: { ...pay(i => i.dk < 30), il: iller.filter(i => i.dk < 30).length },
  utc2_en_yakin: yakin2.slice(0, 3).map(i => ({ ad: i.ad, saat: i.saat_utc2, dk: i.dk_utc2 })),
  iller,
};
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'yilbasi.json'), JSON.stringify(sonuc, null, 1));
fs.writeFileSync(path.join(OUT, 'yilbasi.js'), 'window.YILBASI = ' + JSON.stringify(sonuc) + ';\n');

const bul = a => iller.find(i => i.ad === a);
console.log(`${sonuc.gece} · zaman denklemi ${sonuc.zaman_denklemi_dk} dk (güneş ortalamadan geride)`);
console.log(`En doğu nokta ${dogu[0].toFixed(3)}°D → ${sonuc.en_dogu_nokta.saat} · en batı ${bati[0].toFixed(3)}°D → ${sonuc.en_bati_nokta.saat}`);
console.log(`İlk il ${ilk.ad} ${ilk.saat} · son il ${son.ad} ${son.saat} · fark ${sonuc.fark_dk} dk`);
console.log('Son 4:', iller.slice(-4).map(i => `${i.ad} ${i.saat}`).join(' · '));
console.log('İlk 5:', iller.slice(0, 5).map(i => `${i.ad} ${i.saat}`).join(' · '));
console.log('Büyükler:', ['Ankara', 'İstanbul', 'İzmir', 'Bursa', 'Antalya', 'Konya', 'Adana', 'Diyarbakır', 'Erzurum', 'Trabzon'].map(a => `${a} ${bul(a).saat} (${bul(a).sira}.)`).join(' · '));
console.log(`≥1 saat erken: ${sonuc.bir_saatten_fazla_erken.il} il, nüfusun %${sonuc.bir_saatten_fazla_erken.oran}`);
console.log(`<30 dk erken: ${sonuc.yarim_saatten_az_erken.il} il, nüfusun %${sonuc.yarim_saatten_az_erken.oran}`);
console.log('UTC+2 (2016 öncesi) gece yarısına en yakın:', sonuc.utc2_en_yakin.map(i => `${i.ad} ${i.saat}`).join(' · '),
  `· Iğdır ${bul('Iğdır').saat_utc2} · İstanbul ${bul('İstanbul').saat_utc2} · Çanakkale ${bul('Çanakkale').saat_utc2}`);
const wd = iller.filter(i => i.wd_fark_sn != null).sort((a, b) => Math.abs(b.wd_fark_sn) - Math.abs(a.wd_fark_sn));
console.log('GeoNames–Wikidata en büyük fark (sn):', wd.slice(0, 5).map(i => `${i.ad} ${i.wd_fark_sn}`).join(' · '));
console.log('\n→ veri/hys-23/yilbasi.json / .js');
