# hys-21-masa — brif

Seri: Harita Yalan Söyler · Bölüm 21 · **81 İl Ligi, 2. hafta** (fikir havuzu 4 Ara, N4). Ali (4 Ara): "Güzel fikir yapalım."
Ön koşul: `hys-20-yokus` (1. hafta) yayında olmalı; bu bölüm onun rövanş sorusunu cevaplar.

Durum: **brif + sahne listesi, onay bekliyor.** Kod yazılmadı.

**Tek cümle:** 81 il aynı boyda kartondan kesilip eğilen bir masaya dikildi. **Geçen haftanın şampiyonu Kahramanmaraş
sondan ikinci düştü; Türkiye'nin en küçük ili Yalova 73 dereceye kadar ayakta kaldı.** Yuvarlak olan yokuşta kazanır,
masada kaybeder.

## Veri (ekrandaki her sayı buradan)

`node tools/hys-21-lig.mjs` → `veri/hys-21/lig.json` / `.js` (81 il: kapı, katlama, devrilme; sıralar).

**Model:** şekil `hys-20` ile birebir aynı (geoBoundaries TUR ADM1, en büyük kara parçası, il merkezli Lambert azimutal eşit
alan, her il π m²). Masa testi:
- Her il düzgün kalınlıkta karton levha, **en sağlam kenarının üstüne dik** konur (karton iki yüzlü: istenirse ters çevrilir).
- Masa tek yöne, yavaşça eğilir. Alçak uçta **kaymayı önleyen çıta** var (levha kaymaz, alt köşesinin üstünde devrilir).
- Devrilme açısı = atan(kütle merkezinin alt köşeye yatay uzaklığı / kenara yüksekliği). Yalnız dış bükey zarf yere değer.
- Duyarlılık: 2 cm, 5 cm ve 10 cm'den kısa kenarları yok saymak sıralamayı **hiç** değiştirmiyor (statik geometri, başlangıç
  açısı yok, sonuç deterministik).

| Bulgu | Değer |
| --- | --- |
| 1. **Yalova** | **72,75°** (Türkiye'nin en küçük ili, HGM 798 km²; yokuşta 78.) |
| 2.–6. | Bolu 64,81° · Erzincan 64,74° · Adana 64,71° · Mersin 64,57° · Iğdır 64,35° (**beş il yarım derece içinde düşer**) |
| İlk düşen | **Bartın 32,63°** (81.), hemen ardından **Kahramanmaraş 33,98°** (80., geçen haftanın şampiyonu) |
| Yokuşun ilk 8'i | Masada **66.–80.** sıralar: hepsi son 16'da (Kahramanmaraş 80, Kütahya 78, Bingöl 74, Çorum 73, Aksaray 72, Kırşehir 70, Erzurum 68, Karabük 66) |
| Yokuşta kalan 27 il | Masada ortalama **17.** sıra (bitirenlerin ortalaması 53.). Sıra korelasyonu yokuş ↔ masa: −0,89 (ekrana yazılmaz, anlatının dayanağı) |
| Büyükler | İstanbul 18. (60,26°) · İzmir 42. (50,81°) · Ankara 49. (49,72°) · Konya 62. (42,01°) |
| Rakipler | **Rize 16. (61,12°) · Trabzon 31. (54,90°):** Rize yine önde (yokuşta 32 cm önündeydi) · Karaman 33. (54,61°) bu kez Konya'yı (62.) geçti |
| **Rövanş cevabı** (hys-20 sorusu) | 45°'de İstanbul **yine kaldı** (3,44 m). `EGIM` 50/55/59/60'ta da kalıyor, **60,5°'de iniyor.** Masada devrilme açısı **60,26°**. İki bağımsız hesap (dinamik yokuş simülasyonu ↔ statik masa geometrisi) aynı eşiği veriyor |

**Lig tablosu (2 hafta, sıra puanı: 1. = 81 puan, 81. = 1 puan, en çok 162):**

| Sıra | İl | Puan | Yokuş | Masa |
| --- | --- | --: | --: | --: |
| **1** | **Bursa** | **104** | 19. | 41. |
| 2–4 | Adıyaman · Afyonkarahisar · Antalya | 100 | 47./44./55. | 17./20./9. |
| 5–6 | Edirne · Muğla | 98 | 58./56. | 8./10. |
| … | Erzurum 11. (94) · Yalova 36. (85) · Kahramanmaraş 43. (83) · İstanbul 45. (82) · Ankara 48. (80) | | | |
| **81** | **İzmir** | **57** | 65. | 42. |

**Bursa hiçbir testte ilk 15'e girmeden lider** (istikrar). İzmir dipte. Lig puanı kuralı bizim tanımımız: ekranda yazar.

**Cliffhanger (önceden hesaplandı): 3. hafta "dar kapı"** (zarfın en küçük genişliği). Kazanan Iğdır (124,8 cm; daire 200 cm),
**sonuncu İzmir (252,0 cm)**, Ankara 77., Konya 75. İzmir'in kapıda da son olacağı biliniyor: cliffhanger sorusu
"İzmir dipten çıkabilecek mi?" (cevap: hayır, kapıda da 81.).

## Normal insan testi

1. **Önceden fikri var mı?** Evet: geçen haftaki yarışı izleyen kendi ilinin sırasını biliyor; "yuvarlak olan iyidir" sezgisi var
   ve video onu kırıyor. Yeni izleyici için: herkesin kendi ilinin şeklini tanıması.
2. **Kendisi sorar mı?** Evet: hys-20'nin sabit yorumu "İstanbul 45°'de inebilecek mi?" diye soruyor; lig formatı "benim ilim
   kaçıncı?" sorusunu her hafta tekrar açıyor.
3. **Kime gönderir?** Yalovalıya ("en küçük il şampiyon"), Maraşlıya ("geçen hafta 1., bu hafta 80."), Bursalıya ("hiçbir şey
   kazanmadan lider"), Trabzonluya ("Rize yine önde"), İzmirliye ("dipte").

## Brif (15 parça)

1. **Rol:** animasyon yönetmeni + bilgi tasarımcısı (fizik deneyini ciddi, sonucu eğlenceli göster).
2. **Hedef:** "Yuvarlak il yokuşta kazanır, masada ilk düşer. En küçük il Yalova en son düştü; ligde Bursa lider."
3. **Format:** ~42 sn, 1080x1920, 60 fps, seslendirme (Charon, `atempo=1.12`) + `lib/ses.js` sentez. Shorts / Reels / TikTok.
4. **Sahne listesi:** aşağıdaki tablo.
5. **Sanat yönü:** STYLE.md. Okyanus `#0F1C26` zemin; masa = koyu gri levha; il kartonları kâğıt `#E8E2D4`, ince koyu kenar;
   **turuncu `#FF6B2C` = gerçek:** açı sayacı, ayakta kalan son il, kütle merkezi noktası ve devrilme köşesi.
   Inter 800/600 + IBM Plex Mono 500 (açı, puan). İl ikonları (`IKON`) etiketlerde.
6. **Hareket dili:** (1) masa tek yöne, sabit ve yavaş eğilir; açı sayacı her karede gerçek açıdan (`textTab`).
   (2) Bir il **tam kendi devrilme açısında** düşer: köşesi üstünde döner, masadan kayıp gider (fizik görünümlü, `t`'den).
   (3) Kamera yalnızca hikâye ilini yakınlaştırır (inOutCubic); geri kalan iller küçük ızgarada devam eder.
7. **Yasaklar:** MOTION_RULES + uydurma açı yok (her düşüş `lig.json`'dan); düşüş anı ses vuruşuna göre kaydırılmaz;
   "ağır çekim" varsa ekranda yazar; lig puanı kuralı ekranda; "İstanbul Avrupa yakası" dipnotu.
8. **Kanca türü:** **sonuçtan başla + ters köşe** ("şampiyon düştü"). Son üç: 18 tahmin/yanlış inanış, 19 soru + kişisel,
   20 gizem + yarım hareket. Sonuçtan başla en son hys-05'te.
9. **Ara ödüller + merak haritası:** aşağıda.
10. **Gönderilme sebebi:** "Geçen hafta 1. olan Maraş bu hafta sondan ikinci; Yalova şampiyon" → Maraşlı ve Yalovalı arkadaşa.
11. **Farklılık:** hys-20 hız yarışıydı (kim önde); bu **eleme** (kim son ayakta), sayaç saniye değil derece. Harita yok, masa var.
    Lig tablosu seride ilk kez: iki bölümün birleşik sonucu.
12. **Yayın paketi:** kapak 0. sn (masa eğik, Maraş düşüyor, "ŞAMPİYON İLK DÜŞTÜ"); başlık taslağı:
    "Geçen hafta 1. olan il bu masada ilk düşenlerden 😳 81 İl Ligi 2. hafta"; etiketler #81il #harita #türkiye #yalova
    #kahramanmaraş; AI etiketi: evet (sentetik ses); kaynak: geoBoundaries TUR ADM1, hesap `tools/hys-21-lig.mjs`.
13. **Hikâye omurgası:** istek (her il ayakta kalmak ister) · engel (masa dikleşiyor) · bedel (düşen elenir, lig puanı kaybeder).
    Orta nokta kırılması: 16 sn "neden?" → yuvarlaklık açıklaması. Tuhaf detay: **İstanbul'u yokuştan indirmek için 60,5° gerekiyor;
    masada 60,26°'de devriliyor** (iki ayrı hesap aynı sayı). Hikâye testi: 13/16 (tahmini; seslendirmeden sonra kesinleşir).
14. **Döngü haritası:** aşağıdaki tablo (`window.__beats`).
15. **Ses planı:** düşen her il kısa ahşap "tak" (açıya göre perde düşer), kritik düşüşlerde `pop`; masa eğilirken alçak sürekli
    gıcırtı yerine `rise` dokusu; Yalova yalnız kalınca 500 ms sessizlik → seri imzası iki notalı `ping`; lig tablosu `chime`.

## Sahne listesi (onay için)

| # | sn | Seslendirme (taslak) | Ekran | Geçiş nesnesi |
| :-: | --- | --- | --- | --- |
| 1 | 0–3 | "Geçen hafta yokuşu kazanan il, bu masada sondan ikinci düştü." | **Cold open:** masa ~34°'de, Kahramanmaraş kartonu köşesinde dönüp düşüyor. Üst: "GEÇEN HAFTA 1. → BU HAFTA 80." Açı sayacı turuncu | Maraş kartonu |
| 2 | 3–7 | "Rövanşı soranlar: İstanbul 45 derecede yine yokuşta kaldı. Ama bu hafta oyun tersine döndü." | Yokuş sahnesinden 1 sn kesit (İstanbul tepede, 45°) → `statPill` "45°: YİNE KALDI" → yokuş levhası dönüp masaya dönüşür | Eğik düzlem (yokuş → masa) |
| 3 | 7–11 | "81 il aynı boyda karton. En sağlam kenarının üstüne dikiyoruz. Masa yavaş yavaş eğiliyor. Kim en son düşecek?" | 9×9 karton ızgarası düz masada; masa eğilmeye başlar, açı 0° → 30°; dipnot: "kaymasın diye çıta var" | Açı sayacı |
| 4 | 11–16 | "33 derece: ilk düşen Bartın. Hemen ardından şampiyon Maraş. Sonra Niğde, Kütahya, Çorum, Erzurum…" | İlk dalga: 16 il 32,6°–40,9° arasında düşer, adlar hızla akar; yokuşun ilk 8'i turuncu halkalı → "YOKUŞUN İLK 8'İ: HEPSİ İLK 16'DA DÜŞTÜ" | Turuncu halkalar |
| 5 | 16–21 | "Neden? Yuvarlak olan yuvarlanır. Yokuşta avantaj, masada felaket. Geçen hafta yokuşta kalanlar şimdi zirvede." | **Kırılma:** yan yana Maraş (yuvarlak) ve Yalova (uzun), kütle merkezi noktası + devrilme köşesi + açı yayı: Maraş 34°, Yalova 73° | Kütle merkezi noktası |
| 6 | 21–27 | "50 derece: başkent Ankara gitti. İzmir de. Rize yine Trabzon'dan sonra düştü. İstanbul 60 dereceye kadar dayandı." | Gerilim: masa 45° → 60°; Ankara 49,7°, İzmir 50,8°, Trabzon 54,9°, Rize 61,1° (Rize > Trabzon rozeti); İstanbul 60,26°'de düşer | İstanbul kartonu |
| 7 | 27–30 | "Tuhaf olan şu: İstanbul'u yokuştan indirmek için de tam 60 derece gerekiyor." | **Tuhaf detay:** bölünmüş ekran, üstte yokuş 60,5°'de İstanbul iner, altta masa 60,26° | Bölünmüş ekran |
| 8 | 30–35 | "64 derece: beş il yarım derecede düşüyor. Ayakta tek il kaldı." | **Büyük an:** Bolu, Erzincan, Adana, Mersin, Iğdır art arda; 500 ms sessizlik; Yalova yalnız, masa 72,75°'ye kadar → ping | Yalova kartonu |
| 9 | 35–40 | "Türkiye'nin en küçük ili Yalova. Geçen hafta 78., bu hafta şampiyon. Ama lig tablosunda lider o değil: hiçbir testte ilk 15'e girmeyen Bursa." | Yalova taç; lig tablosu (81 il, durdur-bul): Bursa 104 üstte, İzmir 57 dipte; kural satırı "1. = 81 puan" | Lig tablosu |
| 10 | 40–43 | "Gelecek hafta kural yine değişiyor: dar kapı. İzmir dipten çıkabilecek mi? Yaz." | Kapı silüeti, İzmir kartonu kapı önünde (yarım hareket) → masa düz, ilk kare (döngü) | Kapı → masa |

## Üretilen yapı (son, 46,6 sn) — taslak tablodan farkları

| # | sn | Seslendirme | Ekran |
| :-: | --- | --- | --- |
| 1 | 0–5,0 | "Masayı 72 dereceye eğdim. 81 ilden sadece biri ayakta kaldı." | **Cold open:** tek büyük masa 72°, ayakta duran kartonun yerinde turuncu "?" (Yalova gizli), solda 80 ilin yığını; 0. karede Bolu yığına düşüyor (hareket). Başlık "AYAKTA KALAN / TEK İL?" |
| 2 | 5,1–7,9 | "Geçen haftanın şampiyonu Maraş mı? Sondan ikinci düştü." | Maraş büyük panel: "YOKUŞTA 1. → MASADA 80.", 34°'de devrilir |
| 3 | 8,1–12,0 | "33 derece: ilk giden Bartın. Sonra Maraş, Niğde, Erzurum." | 9×9 ızgara (plaka sırası), masa 0 → 41°, AYAKTA n/81 + ŞİMDİ DÜŞTÜ |
| 4 | 12,2–15,6 | "Yokuşun ilk 8'i, burada ilk 16'da düştü. Neden?" | Duraklat; 8 turuncu halka |
| 5 | 15,7–19,5 | "Yuvarlak olan yuvarlanır. Yokuşta avantaj, masada felaket." | Maraş vs Mersin: kütle merkezi + devrilme köşesi |
| 6 | 19,7–23,3 | "50 derece: Ankara, İzmir gitti. Rize yine Trabzon'u geçti." | Izgara 41 → 56° |
| 7 | 23,4–28,9 | "İstanbul 60'a kadar dayandı. Tuhafı şu: yokuşta takılan İstanbul da ancak 60 dereceyi geçince iniyor." | Bölünmüş ekran (rövanş buraya katıldı): yokuş 60,0° kaldı / 60,5° iner + "Rövanş 45°: kaldı"; masa 60,26° |
| 8 | 29,0–31,3 (+0,5 sessizlik) | "64 derece: beş il, yarım derecede düştü." | Bolu, Erzincan, Adana, Mersin, Iğdır |
| 9 | 32,0–34,9 | "Ayakta tek il: YALOVA. Türkiye'nin en küçük ili." | Kanca karesine dönüş: "?" turuncuya döner, Yalova |
| 10 | 35,0–38,7 | "Ama lider o değil: hiçbir testte ilk 15'e giremeyen Bursa." | Lig tablosu 3×27 (durdur-bul) |
| 11 | 38,9–44,4 | "Sonuncu İzmir. Gelecek hafta: dar kapı. İzmir dipten çıkabilecek mi? Yaz." | İzmir dipte → kapı silüeti, İzmir kapı önünde |
| — | 45,0–46,6 | — | Döngü: kanca karesi (son kare = ilk kare) |

Kanca türü sonuçtan başla + gizem (cevap saklı, "?" ile); rövanş ayrı sahne olmaktan çıkıp tuhaf detaya katıldı; kural satırı (lig puanı) seslendirmeden çıktı, tabloda dipnot.

## Ara ödüller

3 sn rövanş cevabı · 11 sn ilk düşen Bartın · 14 sn "yokuşun ilk 8'i ilk 16'da" · 19 sn Maraş 34° / Yalova 73° · 23 sn Ankara düştü ·
25 sn Rize > Trabzon · 28 sn İstanbul 60° ↔ 60,5° · 32 sn beş il yarım derecede · 34 sn Yalova tek · 38 sn Bursa lider.

## Merak haritası / döngü haritası

| Döngü | Açılış sn | Soru | Kapanış sn |
| --- | --- | --- | --- |
| A | 0 | Şampiyon neden ilk düşenlerden? | 19 (yuvarlaklık) |
| B | 3 | İstanbul rövanşta inebildi mi? | 4 (hayır) |
| C | 9 | Kim en son düşecek? | 34 (Yalova) |
| D | 22 | Benim ilim kaçta düştü? | 37 (tablo, durdur-bul) |
| E | 27 | İstanbul'un 60 derecesi neden iki yerde aynı? | 30 |
| F | 36 | Lider kim? | 38 (Bursa) |
| G (cliffhanger) | 40 | İzmir kapıda dipten çıkar mı? | 3. hafta (cevap hazır: hayır, 81.) |

**Ters köşe:** 0–19 sn, "yuvarlak il iyidir" varsayımı (geçen haftanın dersi) kırılır; 37 sn "şampiyon lider değil".
**Cliffhanger / döngü:** dar kapı + İzmir; son kare = masa düz, ilk kare.

## Açık sorular (Ali)

1. **Rövanş cevabı ilk 7 saniyede mi?** Yeni izleyici yokuşu bilmiyor; ama hys-20'nin sabit yorumu bu soruyu soruyor. Öneri: 2 sn, tek `statPill`.
2. **Süre ~43 sn.** hys-20 53,65 sn'ydi; burada 45 sn tavan.
3. **Yayın sırası:** hys-20 yayınlanmadan bu bölüm anlamsız. hys-20'den en az 3 gün sonra.

## v2 (5 Ara 2026, Ali geri bildirimi) — geçerli sürüm

Geri bildirim: "ilk başta ne olduğu anlaşılmıyor", "sondaki sıralama ne alaka, sadece dereceye girenler puan alsın",
"haftaya ne olacağını söylemesin", kapanış her zaman "Yorumlara yaz". Maraş / yokuş bağlantısı anlatıdan çıktı.

| # | sn | Seslendirme | Ekran |
| :-: | --- | --- | --- |
| 1 | 0–4,2 | "Türkiye'nin 81 ilini aynı boyda kartondan kestim ve masaya diktim." | Türkiye haritası; iller batıdan doğuya kalkıp karton olarak masadaki yerine uçar. Başlık "Türkiye'nin 81 ili · en son hangisi düşer? / AYNI BOY KARTON / EĞİK MASADA" |
| 2 | 4,3–7,8 | "Şimdi masayı eğiyorum. Sence en son hangisi düşecek?" | Masa 0 → 30°, sayaç; "EN SON HANGİSİ DÜŞER?" |
| 3 | 7,9–11,7 | "33 derece: ilk giden Bartın. Sonra peş peşe düşüyorlar." | AYAKTA n/81, ŞİMDİ DÜŞTÜ |
| 4 | 11,8–15,0 | "Neden? Yuvarlak olan yuvarlanır, uzun olan dayanır." | Bartın vs Mersin, kütle merkezi |
| 5 | 15,1–19,3 | "50 derece: Ankara ve İzmir gitti. İstanbul 60'a kadar dayandı." | Izgara 44 → 62° |
| 6 | 19,4–22,3 (+0,5) | "64 derece: beş il, yarım derecede düştü." | Son beş |
| 7 | 22,9–26,2 | "Ayakta tek il kaldı: YALOVA. Türkiye'nin en küçük ili." | Büyük masa + 80 ilin yığını, Yalova turuncu |
| 8 | 26,4–28,8 | "Kürsü: Yalova, Bolu, Erzincan." | 1-2-3 kürsü |
| 9 | 29,0–34,9 | "81 İl Ligi'nde sadece ilk 3 puan alıyor. Puanların nasıl kazanıldığını profildeki videolarda görebilirsin." | Puan durumu (yalnız puanı olan 6 il, YOKUŞ / MASA / PUAN), kural satırı, "→ profildeki videolar" |
| 10 | 35,0–38,8 | "Senin ilin kaçıncı düştü? Durdur, bul ve yorumlara yaz." | **Durdur-bul:** 81 ilin tam düşüş sırası (sıra · il · açı, 3×27), kürsü turuncu |
| — | 39,0–40,0 | — | Harita geri gelir (son kare = ilk kare) |

Lig: 3-2-1. Yokuş: Kahramanmaraş, Erzurum, Çorum. Masa: Yalova, Bolu, Erzincan. Toplam: Yalova 3, Maraş 3, Bolu 2, Erzurum 2, Erzincan 1, Çorum 1.
Kanca türü: kurulum + soru (yeni kural: önce açıklık). Kapak: "81 İLİ MASAYA DİKTİM" (masa).
