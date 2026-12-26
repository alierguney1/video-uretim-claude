# MOTION_RULES.md

Çatışma sırası: **doğru → anlaşılır (sessiz de) → ilk sn tutar → sonuna kadar tutar → tekrar izletir/gönderilir → güzel.**
**(V)** = çalışma varsayımı (kendi verimizle güncellenir, §7).

## 1) Render sözleşmesi

- Görsel durum `draw(t)` saf fonksiyonu; kareler arası durum yok. `Math.random` yasak (tohumlu üreteç).
- `window.__duration`, `window.__setTime(t)`, `window.__cover` (kapak zamanı); `?t=3.2` o anı çizip durur.
- Sabit çözünürlük/fps. Tek dosya HTML, sabit sürüm CDN (istisna: ortak seri motoru `lib/`).

## 2) Tutma yapısı

- **0. kare:** hareket + konu ekranda; logo/"merhaba"/fade-in yok. İlk 1 sn'de soru/vaat/çelişki okunur.
- **Kancalar:** sayı şoku · yanlış inanış · sonuçtan başla · görsel paradoks · ya …olursa · yarım hareket · tahmin et (cevap öncesi 600 ms durgunluk) · gizem/cold open (ad 4–8. sn).
- **Merak motoru** ([promptlar/03-senaryo.md](promptlar/03-senaryo.md)): açık sorusu olmayan >1 sn aralık yok.
- Ara ödül: her 3–5 sn (V); anlamlı görsel değişim: her 1,5–2,5 sn (V); ölü zaman ≤0,7 sn (büyük an öncesi 300–600 ms durgunluk hariç).
- En kısa süre; büyük andan hemen sonra biter (outro/"abone ol" yok). Dikeyde son kare ilk kareye bağlanır; tek izlemede kaçan detay; hesapsız soruyla bitirme; abartılı şok yanına dürüstlük notu.

## 3) Görünüm

- Şablon yok (ortalı başlık + mor/mavi gradyan, anlamsız parçacık, lens flare, neon, RGB kayma, sürekli sallantı, her yerde elastik easing).
- ≤2 font, tek vurgu rengi. Sahne başına tek iş, ekranda tek cümle.
- Okuma süresi ≥ `max(1.2, 0.4 + kelime × 0.3)` sn (V). Dikey ana ≥%7 / ikincil ≥%4,5 genişlik; yatay ana ≥%6 yükseklik. Kontrast ≥4,5:1.
- Geçiş önceki sahnedeki nesneden doğar.
- **Güvenli alan (1080×1920):** üst %12, alt %20, sağ %12 boş.

## 3b) Bayrak ve ikon katmanı

Ülke → bayrak, il → ikon ([lib/ikon-katmani.js](lib/ikon-katmani.js), `animasyonlar/ornek-ikonlar.html`). İlk geçiş: `IKON.pop`, tekrar: `IKON.zipla`, durdur-bul: `IKON.iller81`.

- **Seçim:** il halkının gururla anlattığı, bilinen şey. Yasak: kişi, din, siyaset, etnik köken, kulüp logosu, afet/terör, telifli marka/karakter, aşağılayıcı kalıp yargı.
- **Lisans:** yalnız kendi çizimimiz (`lib/ikonlar.js`, 32×32 SVG) veya MIT/kamu malı (`lib/ikon-seti.js`). İnternetten görsel yok.
- İkon süstür; vurgu rengi (`#FF6B2C`) yasak. Sayı varsa kaynağı brifte.
- Boyut: tek ≥90 px, kalabalık ≥44 px, bayrak ≥40 px. Aynı anda ≤1 vurgulu ikon (diğerleri %40).
- Kontrol: `npm run ikonlar`. Yeni bayrak: `npm run ikon-seti -- --bayrak jp,kr`.

## 4) Ses

- İnsan sesi tercih; altyazı/sahneler sese oturur. Her efekt ekrandaki olaya bağlı (`SOUNDS`). Telifsiz/bize ait müzik (önce BPM/vuruş analizi).
- Hedef −14 LUFS, tepe ≤−1 dBTP (yalnız seyrek efektte −16/−17 kabul).

## 5) Kimlik ve çeşitlilik

**Sabit** ([STYLE.md](STYLE.md)): palet, font, çizgi karakteri, ses imzası, hareket dili, kapak düzeni. **Değişen:** kanca türü, sahne yapısı, konu, kamera, geçiş nesnesi, büyük an, süre. Aynı kanca art arda ≤2 kez; brifte son 5 videoya göre "farklılık".

## 6) Yayın paketi

Kapak karesi (soruyu tek başına taşır), başlık (merak bırakır, cevabı vermez), açıklama + 3–5 etiket, sayı kaynakları. Gerçekçi sentetik insan/yer/olayda AI etiketi aç (emin değilsen aç).

## 7) Ölçüm

`yayinlar.csv`: 48 saat / 7 gün. Shorts: izlemeye devam + ort. % · TikTok: ort. + tam % · Reels: erişim başına gönderme/kaydetme. A/B'de yalnız kanca değişir. 10 videoda bir (V) güncellenir.
