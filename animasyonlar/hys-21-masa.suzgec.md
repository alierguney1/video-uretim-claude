# hys-21-masa — viral süzgeç raporu

Skill'ler: `viral-hooks` (üç katman, `assets/hook-checklist.md`, anti-pattern), `viral-short-form` (`references/retention.md`),
`viral-captions-and-ctas` (`assets/bait-check.md`, send-CTA). Ali'nin "üret, viral olsun" isteğiyle (5 Ara) onay beklenmeden
uygulandı; her bulgu → kodda değişiklik → `check` + kontak tekrarlandı.

## KANCA (0–3 sn) · 8/10

| Katman | İçerik | Kontrol |
| --- | --- | --- |
| Görsel | Tek büyük masa 72°, ayakta tek karton ama şekli gizli (turuncu "?"), solda 80 ilin yığını; kare 0'da Bolu yığına düşüyor | Duraklatılmış oynatıcıda okunur ✓, ilk 0,3 sn'de hareket ✓, ses kapalıyken anlaşılır ✓ |
| Sözel | "Masayı 72 dereceye eğdim. 81 ilden sadece BİRİ ayakta kaldı." | Somut sayı (72°, 81) ✓, söz-vaat ✓, boğaz temizleme yok ✓, 3 sn'de kapanır ✓ |
| Yazı | "81 il, aynı boy karton / AYAKTA KALAN / TEK İL?" + açı sayacı | 3–6 kelime ✓ |

- **Düzeltme 1 (ilk sürüm 5/10):** kanca kalabalık 81'lik ızgaraydı, kare 0'da hiçbir şey seçilmiyordu. → Tek büyük masa + gizli karton
  (Investigator/Withhold arketipi: "1 kaldı, söylemiyorum").
- **Düzeltme 2:** kare 0 durağandı. → Sondan ikinci düşen Bolu kancada yığına düşer (`pop` 0,75 sn); döngüde aynı karton geri gelir.
- **Düzeltme 3:** ilk metin "Geçen hafta yokuşu kazanan il…" idi; hys-20'yi görmeyen için bağlamsız (anti-pattern: önceki bölüme dayanan kanca).
  Maraş ters köşesi 2. cümleye (5 sn) indi, kanca tek başına anlaşılır oldu.
- **Vaat ↔ ödeme:** "tek il" sorusu 32 sn'de Yalova ile ödenir (%69); arada 6 ara ödül var. Kancanın gösterdiği kare aynen geri döner ✓.

**Alternatif kancalar** (kapak / A/B): (1) *Ters köşe:* "Geçen haftanın şampiyonu bu masada sondan ikinci düştü." (2) *Gizem:* "72 derecede
tek bir il ayakta kalıyor. Tahmin et." (3) *Küçük-büyük:* "Türkiye'nin en küçük ili, 80 ili devirdi." (cevabı verir; kapak için zayıf).

## RETENTION

| Sn (kare) | Risk | Çözüm (uygulandı) |
| --- | --- | --- |
| 5,0 (302) | Kanca → Maraş geçişinde masa 0°'a çöküyordu, "kaldı." yazısıyla çelişki | Masa geçişte 72°'de kalır, panel solar |
| 8–12 | 81 il ızgarası kalabalık, kim düştü okunmuyor | Üstte "AYAKTA n / 81" + "ŞİMDİ DÜŞTÜ <İL>" (her düşüşte pop), kritik iller etiketli |
| 12,6–15,6 (756–935) | Duraklat ikonu sayaçla çakışıyordu ("‖41,0°") | İkon "MASA" etiketinin yanına küçüldü |
| 15,7–19,5 | Açıklama sahnesi ders gibi | Tek karşılaştırma (Maraş 34° vs Mersin 64,6°), kütle merkezi kılavuzu |
| 23–29 | İstanbul cümlesi uzun (5,4 sn) | Bölünmüş ekran: yokuş + masa aynı anda; rövanş cevabı buraya katıldı (ayrı sahne yok) |
| 31,3–32,0 | 0,5 sn sessizlik | Bilinçli: büyük an öncesi gerilim; sayaç 69,5 → 72° tırmanır, kare boş değil |
| 35–39 | Tablo okunmaz | 3×27, Bursa / İzmir satırı turuncu; durdur-bul; dipnot satırı altyazıyla çakışmıyor |

`check`: 0 uyarı, en uzun ödülsüz aralık 4,8 sn. Ritim: her 2–4 sn'de yeni nesne (karton, sayaç, halka, panel, tablo, kapı) ✓.
Tepe noktaları: MARAŞ 80., YUVARLAK OLAN YUVARLANIR, 60° İSTANBUL, YALOVA, BURSA.

## YAZI / CTA

- Kinetik altyazı tüm cümlelerde; tablo cümlesinde tablo görünür kalır (alt bant).
- **Kapanış:** "İzmir dipten çıkabilecek mi? Yaz." → içerikle ilgili tahmin istiyor, tek istek ✓. Ekranda "Tahminini yaz" ipucu.
- **Bait-check:** "beğen / takip et / etiketle / parça 2 için yorum" yok ✓. "Yaz" = görüş sorusu (geçer).
- **Gönderme cümlesi (açıklamada, alıcıyı adlandırır):** "Yalovalı arkadaşına gönder: 81 il içinde ayakta kalan sizinki 🏆"
- **Sabit yorum:** "Kendi ilini tabloda buldun mu? Kaçıncı? 👇 (Bursa 104 puanla lider, İzmir 57 ile son)"
- **Açıklama (ilk satır, 125 karakter sınırı içinde anahtar kelime):** "81 ili aynı boy kartondan kesip masayı eğdim: en son hangi il düştü?"

## Elenenler

- "Geçen hafta izlemediysen…" önsözü → kancayı geciktirir.
- Lig puan kuralı cümlesi (l3) → 2,5 sn ölü bilgi; tablonun dipnotuna taşındı.
- Ağır çekim → gerek kalmadı (düşüşler gerçek açı hızında okunuyor); MOTION_RULES "ağır çekim ekranda yazar" kuralı tetiklenmedi.

## Cilalama turu (promptlar/10-cilalama.md) · 1 tur

| Başlık | Puan | Not |
| --- | :-: | --- |
| Hikâye netliği | 8 | Tek soru (kim ayakta?) → tek cevap (Yalova) → lig ters köşesi (Bursa) |
| Zamanlama / ritim | 8 | Düşüşler sözcük anına bağlı (`wt`), büyük andan önce 0,5 sn sessizlik |
| Easing | 8 | Kartlar köşe üstünde döner (`inCubic`), sayaç `textTab`, elastik yok |
| Tipografi / hiyerarşi | 8 | Sayaç sağ üst sabit, başlık sol üst, altyazı tek yerde |
| Kompozisyon | 8 | Paneller y ≥ 520 (headerBand gölgesi dışında) |
| Geçiş sürekliliği | 8 | Kanca karesi = Yalova karesi = son kare; yokuş → masa bölünmüş ekran |
| Okunabilirlik | 8 | 81'lik ızgara küçük; "ŞİMDİ DÜŞTÜ" bandı taşır |
| KANCA / MERAK / DÖNGÜ / BEDEL | 8 / 8 / 9 / 8 | Döngü: Bolu kartonu son 0,7 sn'de başlangıç pozuna döner |

P0/P1 (uygulandı): 7,74–8,30 sn (kare 464–498) ana sayaç "0,0°" Maraş başlığının üstüne biniyordu → sayaç panel başlıkları
tamamen sönünce gelir (s3/s6/s8 + 0,3 sn). 5,04 sn (302) masa geçişte düzleşiyordu. 12,6–15,6 sn duraklat ikonu sayaçla çakışıyordu.
P2 (bırakıldı): 19,6 / 28,9 sn çapraz geçişte iki başlık 0,25 sn üst üste (kısa, okunurluğu bozmuyor).
"Ve sonra" testi: l4 → l5 "ama" (yokuşun ilk 8'i… neden?), l5 → l6 "çünkü", l8 → l9 "bu yüzden" değil "ve sonra" (kabul: sayım akışı), l10 → l11 "ama" ✓.

## v2 (5 Ara 2026) — Ali geri bildirimi sonrası yeniden üretim

- Kanca v1 (gizli "?" karton) **ret:** izleyici ne olduğunu anlamıyor. Yeni kural: önce açıklık. v2 kancası: harita → karton → masa,
  ilk cümle kurulumu söyler, soru ekranda 1,3 sn'de ("en son hangisi düşer?").
- 81 satırlık lig tablosu ve Bursa/İzmir anlatısı çıktı → kürsü + yalnız puanı olan 6 il (3-2-1).
- "Gelecek hafta dar kapı" çıktı. Kapanış: "Sence senin ilin kaçıncı düştü? Yorumlara yaz." (bait-check: içerik sorusu, tek istek ✓).
- Süre 46,6 → 39,1 sn. `check` 0 uyarı. Kontak: açıklama paneli, kürsü, tablo altyazının üstüne alındı; kapanıştaki
  "Yorumlara yaz" hapı altyazıyla tekrar ettiği için kaldırıldı.
- **Tam sıralama karesi** (Ali, 5 Ara): kapanışta 81 ilin düşüş sırası 3,7 sn durdur-bul tablosu; kapanış "Durdur, bul ve yorumlara yaz." Süre 40,0 sn.
