# MOTION_RULES.md

Kurallar çatışırsa sıra: **doğru → anlaşılır (ses kapalıyken de) → ilk saniyede tutar → sonuna kadar tutar → tekrar izletir /
gönderilir → güzel.**

**(V)** işaretli sayılar platform gerçeği değil, çalışma varsayımımız; kendi verimizle güncellenir (§7).

## 1) Render sözleşmesi

* Görsel durum zamanın saf fonksiyonu: `draw(t)`. Kareler arası biriken durum yok. `Math.random` yasak, tohumlu üreteç kullan.
* `window.__duration`, `window.__setTime(t)`, `window.__cover` (kapak karesinin zamanı); `?t=3.2` o anı çizip durur.
* Sabit çözünürlük ve fps. Tek dosya HTML; kütüphane CDN'den, sabit sürüm. İstisna: serinin ortak motoru (`lib/`).

## 2) Tutma yapısı

* **0. karede** hareket ve konu ekranda; logo, "merhaba", fade-in yok. İlk 1 sn'de bir soru, vaat ya da çelişki okunur.
* **Kanca türleri:** sayı şoku · yanlış inanış · sonuçtan başla · görsel paradoks · ya …olursa · yarım hareket · tahmin et
  (cevaptan önce 600 ms durgunluk) · gizem / cold open (ad 4–8. sn'de açılır).
* **Merak motoru** her videoda ([promptlar/03-senaryo.md](promptlar/03-senaryo.md)). Açık sorusu olmayan 1 sn'den uzun an olmaz.
* Her 3–5 sn'de ara ödül (V), her 1,5–2,5 sn'de anlamlı görsel değişim (V). 0,7 sn'den uzun ölü zaman yok; büyük andan önce
  300–600 ms bilinçli durgunluk hariç.
* Sonucu taşıyan en kısa süre. Video en büyük andan hemen sonra biter; outro ya da "abone ol" yok.
* Dikeyde son kare ilk kareye bağlanır. Tek izlemede kaçan bir detay koy. Cevabı hesaplanmamış soruyla bitirme.
* Abartılı şokun yanına küçük bir dürüstlük notu.

## 3) Görünüm

* Şablon işaretleri yok: ortalanmış başlık + mor/mavi gradyan, anlamsız parçacık, lens flare, neon, RGB kayması, sürekli sallantı,
  her yerde elastik easing.
* En fazla 2 yazı tipi, tek vurgu rengi. Sahne başına tek iş, ekranda aynı anda tek cümle.
* Okuma süresi ≥ `max(1.2, 0.4 + kelime × 0.3)` sn (V). Dikeyde ana metin ≥ genişliğin %7'si, ikincil ≥ %4,5; yatayda ana metin ≥
  yüksekliğin %6'sı. Kontrast ≥ 4,5:1.
* Geçiş önceki sahnede görünen bir nesneden doğar.
* **Güvenli alan (1080x1920):** üst %12, alt %20, sağ %12 boş.

## 3b) Bayrak ve ikon katmanı

Ülke → bayrak, il → ikon ([lib/ikon-katmani.js](lib/ikon-katmani.js), örnek `animasyonlar/ornek-ikonlar.html`). Yer adı ilk geçtiğinde
`IKON.pop`, tekrarında `IKON.zipla`; durdur-bul karesinde `IKON.iller81`.

* **Seçim:** ilin insanının gururla anlattığı, herkesin bildiği şey. Yasak: kişi, din, siyaset, etnik köken, kulüp logosu, afet/terör
  çağrışımı, telifli karakter/marka, aşağılayıcı kalıp yargı. "Bu ilden biri güler mi, alınır mı?"
* **Lisans:** yalnız kendi çizimimiz (`lib/ikonlar.js`, 32x32 SVG) ya da MIT / kamu malı set (`lib/ikon-seti.js`). İnternetten görsel yok.
* İkon süstür, iddia taşımaz; vurgu rengi (`#FF6B2C`) ikonda kullanılmaz. Etikette sayı varsa kaynağı brifte.
* Boyut: tek ikon ≥ 90 px, kalabalıkta ≥ 44 px, bayrak ≥ 40 px. Aynı anda en fazla 1 vurgulu ikon, diğerleri %40'ta.
* Yeni ikonu `npm run ikonlar` kataloğunda gözle kontrol et. Yeni bayrak: `npm run ikon-seti -- --bayrak jp,kr`.

## 4) Ses

* İnsan sesi tercih edilir; altyazı ve sahneler sese oturur. Her efekt ekrandaki bir olaya bağlı (`SOUNDS`).
* Müzik ve sesin kullanım hakkı bizde olmalı. Müzik varsa önce analiz et (BPM, vuruş).
* Hedef −14 LUFS, tepe ≤ −1 dBTP. Yalnız seyrek efekt varsa −16/−17 kabul.

## 5) Kimlik ve çeşitlilik

Platformlar tanınan seriyi ödüllendirir, şablon gibi duranı cezalandırır. **Sabit** ([STYLE.md](STYLE.md)): palet, yazı tipi, çizgi
karakteri, ses imzası, hareket dili, kapak düzeni. **Her videoda değişir:** kanca türü, sahne yapısı, konu, kamera, geçiş nesnesi,
büyük anın biçimi, süre. Aynı kanca türü art arda en fazla 2 kez; brifte "farklılık" satırı son 5 videoya göre.

## 6) Yayın paketi

Brif sonunda: kapak karesi (soruyu tek başına taşır), başlık (merak bırakır, cevabı vermez, vaadi karşılar), açıklama + 3–5 etiket,
sayıların kaynağı. AI etiketi gerçekçi sentetik insan, yer ya da olay varsa açılır; emin değilsen aç.

## 7) Ölçüm

`yayinlar.csv`: 48 saat ve 7 gün. Shorts: izlemeye devam oranı, ort. izlenme %. TikTok: ort. ve tam izlenme %. Reels: erişim başına
gönderme ve kaydetme. A/B'de yalnız kanca değişir. 10 videoda bir (V) değerleri eğilime göre güncellenir.
