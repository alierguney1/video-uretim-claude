# hys-23-yilbasi — viral süzgeç raporu (adım 6) + cilalama

İlk sürüm: `hys-23-yilbasi.html` (39,89 sn, check temiz, kontak sayfası incelendi). Süzgeçler: `viral-hooks`
(hook-checklist), `viral-short-form` (retention), `viral-captions-and-ctas` (bait-check).
Durum: **uygulandı.** Ali (17 Ara): "Ok ok devam. Bitince her şeyi maine pushla." Bu yüzden süzgeç bulguları ayrıca onaya
sunulmadan uygulandı; aşağıda her değişiklik ve gerekçesi var.

## Kontak sayfası turu 1 (ilk sürüm)

| sn (kare) | Bulgu | Düzeltme |
| --- | --- | --- |
| 14,3 (859) | Iğdır etiketi "00:06", ses "00:07" (00:06:59 aşağı yuvarlanmış) | Haritadaki etiketler ve tablo saniyeli: **00:06:59**, 01:17:32 vb. Ses dakikayı söyler, ekran saniyeyi gösterir: çelişki yok |
| 23,4 (1405) | "78 dakika erken" (77,5 yukarı yuvarlanmış); ses ve brif 77 diyor | Saat mantığıyla aşağı: **77** |
| 23,9 | "Edirne'den 34 sn" (3 ondalıklı dakikadan) | Yuvarlanmış veri saniyelerinden: **35 sn** |
| 0,75 (45) | Saat fişekten önce 00:00:00 gösteriyor | Saat aşağı yuvarlanır (gerçek saat gibi) |
| 18,1–21,1 (1086–1266) | Edirne / Çanakkale satırları "yeni yıla giren il" kutusunun üstüne biniyor | Foto finişte sayaç kutusu çekilir |
| 10,9 (651) | "en doğu nokta" etiketi noktadan uzakta, "00:03" (00:03:56) | Etiket noktanın yanında, **00:03:56** |
| 2,25 (135) | 00:00 fişekleri neredeyse görünmüyor | Yarıçap 34 → 50, çizgi kalınlığı arttı |

## 1. KANCA (0–3 sn) · puan 6 → 8/10

| Katman | İlk sürüm | Sorun → düzeltme |
| --- | --- | --- |
| Görsel | Gece haritası, saat 23:59:59 akıyor, 00:00'da 81 ilde fişek | İyi: sessizde de "yılbaşı" okunuyor ✓ |
| Sözel | "Yılbaşı, saat 12. 81 il aynı anda yeni yıla giriyor." (4,2 sn) | Checklist: "2 sn'nin altında" ✗. "Yılbaşı" ekranda zaten yazıyor → **"Saat 12. 81 il aynı anda yeni yıla giriyor."** 00:00 anı 1,25 sn'den **0,5 sn'ye** geldi |
| Ekran yazısı | "Yılbaşı gecesi · 81 il" + saat + "YENİ YIL" + 2,4 sn'de "Peki güneşe göre senin ilinde?" | 3–7 kelime ✓; sözel cümleyi tekrar etmiyor, soruyu açıyor ✓ |

Kalıp: **önce mutabakatı söyle, sonra kır** (checklist "State the consensus, then break it"). CLAUDE.md'deki "önce açıklık"
kuralıyla uyumlu. Anti-pattern yok (logo, selam, abone çağrısı yok). Vaat (güneşe göre gece yarısı) videoda karşılanıyor ✓.

**Alternatif kancalar** (üçü de hesaplı):
1. **Kimlik:** "İstanbul'daysan yeni yıla 67 dakika erken giriyorsun." → kapak varyantı olarak kullanılabilir.
2. **Görsel paradoks:** "Yeni yıl Türkiye'ye tek seferde gelmiyor: 70 dakikalık bir dalga."
3. **Mevcut, sıkılaştırılmış** (seçilen): açıklık kuralını en iyi bu karşılıyor.

## 2. RETENTION: düşüş riskli saniyeler

| sn (kare) | Risk | Çözüm (uygulandı) |
| --- | --- | --- |
| 7,0–10,4 (420–624) | Açıklama karesi ("saatimiz bu çizgiye göre") durağan: yalnız kesikli çizgi çiziliyor | Turuncu **gerçek gece yarısı çizgisi "bu çizgiye" anında belirir**: 00:00'da 45,8° D'de, yani Türkiye'nin dışında. Sözün görsel kanıtı |
| 16,9–20,9 (1014–1254) | %49 kutusu yalnız ~0,2 sn görünüyordu (01:00 geçişi foto finişe denk geliyor) | Kutu satırların altına taşındı, Edirne anına kadar kalıyor |
| 17–20 | İstanbul etiketi hiç görünmüyordu | 01:07:23'te çıkar, Edirne'ye kadar kalır |
| 24,9–27,5 (1494–1650) | 2016 karesinde yalnız yazı: "SAATLER / 1 SAAT GERİ" | **Saat görünür biçimde 1 saat geri sarılır** (01:17:32 → 00:17:32), sonra çizgi 30° D'ye atlar |
| 20–23 | Haritadaki etiketler yalnız saat gösteriyordu, hangi il olduğu belli değildi | Etiketlerde il adı: "Çanakkale 01:17:32", "Iğdır 00:06:59" |

Desen kırma: 11 sahne + sürekli akan saat; `check` ölü zaman bulmadı ✓. Döngü: son kare = ilk kare (23:59:59) ✓.
Ana soru (benim ilimde kaçta?) 2,4 sn'de açılır, 34,9 sn'de tabloyla kapanır ✓.

## 3. YAZI / CTA

- **Kapanış:** "Senin ilinde gece yarısı kaçta? Durdur, bul ve yorumlara yaz." Bait-check: içeriği istiyor (ilin saati),
  tek istek, değerden sonra ✓. CLAUDE.md "… yorumlara yaz" kuralı ✓. Sonraki bölüm vaadi yok ✓.
- **Gönderme çağrısı videoda yok** (MOTION_RULES); açıklamada belirli alıcıyla: "Yılbaşı grubuna at".
- **Tablo karesinde altyazı yok** (`captionSkip`), çünkü 81 il tablosuyla çakışırdı; aynı cümle başlıkta yazılı.

**Yayın açıklaması ve sabit yorum:** `hys-23-yilbasi.yayin.json` (bait-check ✓: tek istek, içerik soruyor).

## Ele alınan öneriler (kurala takılan)

- "Abone ol / takip et" kapanışı: MOTION_RULES ve bait-check yasaklıyor, eklenmedi.
- Kimlik kancası (alternatif 1) videonun ilk cümlesi olursa "önce açıklık" kuralı zayıflar → kapak varyantına taşındı.
- Kamera foto finişte Trakya'ya yaklaşmadı: brifteki "saat akarken kamera durur" kuralı. Gerilimi başlıktaki iki satırlık
  sayaç (Edirne ✓ / Çanakkale ··:··:··) ve 0,6 sn sessizlik taşıyor.

## Cilalama (adım 7), tek tur

| Başlık | Puan | Not |
| --- | :-: | --- |
| Hikâye netliği | 9 | Tek fikir: saat aynı, güneş değil. Her sahne buna hizmet ediyor |
| Zamanlama / ritim | 8 | 39,6 sn; hızlı tarama + Trakya'da yavaşlama + sessizlik |
| Easing | 8 | Saat parçalı `inOutCubic` / `outCubic`; elastik yok |
| Tipografi | 8 | Inter + Plex Mono; değişen sayılar `textTab` |
| Hiyerarşi | 8 | Büyük saat > başlık > etiket; foto finiş satırları ayrı katmanda |
| Kompozisyon | 8 | 2016/Antalya karesinde doğu ucu güvenli alan dışına taşıyor (bilinçli: odak Antalya) |
| Geçiş sürekliliği | 8 | Tüm geçişler saat ve turuncu çizgi üzerinden |
| Renk | 9 | Turuncu yalnız gerçek gece yarısı ve gerçek saatler |
| Okunabilirlik | 8 | Tablo 3×27 tam çözünürlükte kontrol edildi |
| KANCA | 8 | 0,5 sn'de 00:00 + fişek |
| MERAK | 8 | A/C/D/E döngüleri; ters köşe 2016 |
| DÖNGÜ | 9 | Son kare = ilk kare |
| BEDEL | 7 | "77 dakika erken" somut ama hafif bir bedel; konu gereği |

"Ve sonra" testi: Saat 12 → **ama** hiçbirinde değil → **çünkü** çizgi → **bu yüzden** Iğdır → **ama** Ankara ancak →
**peki** son il → Çanakkale → **ama** 2016'ya kadar → **bu yüzden** Antalya → senin ilin. Bağlanamayan geçiş yok.
