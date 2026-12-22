# hys-23-yilbasi — brif

Seri: Harita Yalan Söyler · Bölüm 23 · tek bölüm, takvime kilitli (yayın **30 Aralık**, en geç 31 Aralık öğlen).
Kaynak: `docs/fikirler.md` N1 (4 Ara, puan 9) + 17 Ara pazar güncellemesi (il bazında rakip yok). Ali (17 Ara): "1. videoyu üret".

Durum: **üretildi (17 Ara).** Ali sahne listesini onayladı ("Ok ok devam"). 39,6 sn · check temiz · kontak sayfası + spektrogram incelendi ·
viral süzgeç + cilalama: `hys-23-yilbasi.suzgec.md` · kapak `hicbiri` gömüldü · yayın kuyruğu 30 Ara 18:00 (`hys-23-yilbasi.yayin.json`).
**Briften sapmalar:** seslendirme 47,9 sn çıktı → kısaltıldı; %49 seste değil yalnız ekranda; ilk cümle "Saat 12. 81 il aynı anda yeni yıla giriyor.";
kesin metin `hys-23-yilbasi.voice.json`, süreler `ses/hys-23-yilbasi/timing.json`.

**Tek cümle:** Yılbaşında saat 00:00'da 81 il yeni yıla aynı anda giriyor, ama güneşe göre hiçbir ilde gece yarısı değil.
Gerçek gece yarısı önce Iğdır'a geliyor (00:07), en son Çanakkale'ye (01:17). Arada 70 dakikalık bir dalga var.

## Veri (ekrandaki her sayı buradan)

`node tools/hys-23-yilbasi.mjs` → `veri/hys-23/yilbasi.json` / `.js` (`window.YILBASI`).

**Yöntem:** gerçek gece yarısı = görünür yerel güneş zamanı 00:00 (güneş yerel meridyenin tam karşısında). Ufuk, kırılma ve rakım
bu anı etkilemez. NOAA güneş hesabı (Meeus), her il için kendi anındaki zaman denklemiyle. TSİ = UTC+3. İl merkezi GeoNames
(`veri/hys-14/merkezler.json`); Wikidata koordinatlarıyla en büyük fark **8 sn** (Van). Nüfus TÜİK ADNKS 2025 (`veri/hys-16`).
Sınır `veri/iller.topo.json`.

| Bulgu | Değer |
| --- | --- |
| Zaman denklemi (31 Ara gecesi) | −3,17 dk (güneş saatten ~3 dk geride) |
| Saatimizin çizgisi | 45° D (UTC+3). Türkiye'nin en doğu noktası 44,81° D: **çizgi Türkiye'nin dışında** |
| Türkiye'nin en doğu noktası | gerçek gece yarısı **00:03:56** → Türkiye'nin hiçbir noktası tam 00:00'da değil |
| **1. Iğdır** | **00:06:59** · 2. Hakkari 00:08:12 · 3. Van 00:09:38 · 4. Kars 00:10:49 · 5. Ağrı 00:11:00 |
| Büyükler | Adana 00:41 (39.) · Ankara 00:51:45 (52.) · Konya 00:53 (54.) · Antalya 01:00:24 (59.) · Bursa 01:06:56 (71.) · **İstanbul 01:07:23 (72.)** · İzmir 01:14:38 (79.) |
| Son dört | Kırklareli 01:14:17 · İzmir 01:14:38 · **Edirne 01:16:57** · **81. Çanakkale 01:17:32** (Edirne'den 35 sn sonra) |
| Fark | ilk il → son il **70,5 dk** |
| Bir saatten fazla erken | 23 il, **nüfusun %49'u** (il nüfusu il merkezinin saatine sayıldı) |
| 2016'ya kadar kış saati (UTC+2, çizgi 30° D) | gece yarısına en yakın **Antalya 00:00:24** (24 sn) · Isparta 00:00:58 · Afyonkarahisar 00:01:00 · o zaman Iğdır 23:07 (53 dk geç), İstanbul 00:07 |

**Dürüstlük notu (ekranda küçük):** "Güneşe göre gece yarısı · il merkezi · NOAA hesabı · ±10 sn". %49 karesinde: "il nüfusu il
merkezinin saatiyle". 2016 karesinde: "2016'ya kadar kışın UTC+2".

## Normal insan testi

1. **Önceden fikri var mı?** Evet. Herkes yeni yıla 00:00'da girdiğini biliyor; çoğu "doğuda erken kararıyor" deneyimini biliyor.
   Çoğu kişi 2016'ya kadar "saatlerin geri alındığını" hatırlıyor.
2. **Kendisi sorar mı?** Evet. "Yeni yıla ilk hangi ülke giriyor?" her yıl sorulan bir soru (17 Ara aramasında 5+ rakip Short).
   Türkiye içindeki karşılığı "bizde yeni yıla kaçta giriliyor?" kişisel bir soru.
3. **Kime gönderir?** Yılbaşı aile ve arkadaş grubuna ("aslında 01:07'de kutlamamız lazım"), Çanakkaleliye ("yeni yıla en son
   siz giriyorsunuz"), Iğdırlıya ("en doğru saat sizde"), Antalyalıya ("eskiden tam vaktinde kutluyordunuz").

## Brif (15 parça)

1. **Rol:** bilgi tasarımcısı + harita anlatıcısı. Ciddi hesap, şenlikli görüntü.
2. **Hedef:** "Yılbaşında güneşe göre hiçbir ilde gece yarısı değil. Gece yarısı Iğdır'dan Çanakkale'ye 70 dakikada geliyor. Benim ilimde saat X."
3. **Format:** ~38 sn (kural 30–40), 1080x1920, 60 fps, seslendirme (Charon, `atempo=1.12`) + `lib/ses.js` sentez. Shorts / Reels / TikTok.
4. **Sahne listesi:** aşağıda.
5. **Sanat yönü:** STYLE.md. Gece haritası: zemin `#0F1C26`, iller kâğıt %22 (karanlık). Gerçek gece yarısı geçince il tam kâğıt
   `#E8E2D4` olur ve küçük bir havai fişek patlar. **Turuncu `#FF6B2C` = gerçek gece yarısı çizgisi**, gerçek saatler, fişekler.
   Saatimizin çizgisi (45° D) kâğıt renginde kesikli: yanıltıcı olan kâğıtta kalır. Büyük saat IBM Plex Mono `textTab`,
   saniye haneleri akar. Inter 800/600. İl ikonları `IKON` (Iğdır, Çanakkale, Antalya, Edirne, Ankara, İstanbul).
6. **Hareket dili:** (1) Turuncu çizginin boylamı **büyük saatten hesaplanır**: `lon = 45 − (dk + zaman denklemi) / 4`. Saat ile çizgi
   birebir kayar, elle animasyon yok. (2) Bir il, kendi saniyesinde aydınlanır ve fişek atar (yeni yıla "gerçekten" girer).
   (3) Saat akarken kamera durur; saat dururken kamera kayar (2016 karesinde çizgi 45° → 30° atlar).
7. **Yasaklar:** MOTION_RULES + bu işe özel:
   - "Türkiye'nin saati yanlış" ya da yaz/kış saati politikası hakkında yargı yok. Yalnız güneşe göre saat ve tarihî gerçek.
   - "Erken kutluyorsunuz, yanlış kutluyorsunuz" küçümsemesi yok; dil "güneş oraya X'te geliyor".
   - Sonraki bölüm vaadi yok; "bu gece" denmez (yayın günü değişebilir), "yılbaşı gecesi" denir.
8. **Kanca türü:** **yanlış inanış (çelişki kalıbı)**: "81 il aynı anda yeni yıla giriyor. Ama güneşe göre hiçbirinde gece yarısı değil."
   Son üç: 20 gizem + yarım hareket, 21 sonuçtan başla + ters köşe, 22 kurulum + soru → tekrar yok. Kurulum ilk 2 sn'de açık
   (saat 00:00, havai fişekler, 81 il: ne izlediğin belli).
9. **Ara ödüller:** aşağıda.
10. **Gönderilme sebebi:** Yılbaşı grubuna "aslında İstanbul'da gece yarısı 01:07'de" diye atar; Çanakkaleliye "yeni yıla en son siz giriyorsunuz".
11. **Farklılık:** seride ilk **takvime kilitli** bölüm; ilk kez çizgi (meridyen) saatle birebir hareket eder; ilk **tarihî ters köşe**
    (2016 öncesi saat). Görsel olarak lig kartonları değil, gece haritası + fişek dalgası.
12. **Yayın paketi:** aşağıda.
13. **Hikâye omurgası:** istek (yeni yıla tam gece yarısında girmek) · engel (81 ilin tek saati, çizgi Türkiye'nin dışında) ·
    bedel (77 dakikaya kadar erken). Saat: gerçek bir geri sayım. Orta nokta kırılması: 19–23 sn Edirne / Çanakkale foto finiş.
    Tuhaf detay: Türkiye'nin en doğu ucu bile 00:04'te; 2016'ya kadar Antalya yeni yıla 24 saniye farkla girerdi (kaynak: hesap).
    **Hikâye testi (rehber §7):** istek 1 · engel 2 · bedel 1 · saat 2 · kırılma 2 · tuhaf detay 2 · cevap 2 · harita ve bağ 2 = **14/16**.
14. **Döngü haritası:** aşağıda (`window.__beats`).
15. **Ses planı:** aşağıda.

## Seslendirme (taslak, ~95 kelime) → `hys-23-yilbasi.voice.json`

"Ve sonra" testi: her geçişte *ama / çünkü / bu yüzden* konabiliyor (köşeli parantezde).

1. "Yılbaşı, saat 00:00. 81 il aynı anda yeni yıla giriyor."
2. [ama] "Ama güneşe göre bu anda hiçbir ilde gece yarısı değil."
3. [çünkü] "Çünkü saatimiz Türkiye'nin dışından geçen bu çizgiye göre ayarlı."
4. [bu yüzden] "Gerçek gece yarısı önce Iğdır'a geliyor: 00:07."
5. [ama] "Ankara'ya ise ancak 00:51'de ulaşıyor."
6. [bu yüzden] "Nüfusun neredeyse yarısı yeni yıla bir saatten fazla erken giriyor."
7. [ama] "Peki en son hangi il? Edirne mi, Çanakkale mi?"
8. "Çanakkale: 01:17. Edirne'den 35 saniye sonra."
9. [ama] "Ama 2016'ya kadar kışın saatler bir saat gerideydi."
10. [bu yüzden] "O zaman yeni yıla neredeyse tam vaktinde giren bir il vardı: Antalya. Sadece 24 saniye farkla."
11. "Senin ilinde gerçek gece yarısı kaçta? Durdur, bul ve yorumlara yaz."

## Sahne listesi (onay için)

Süreler seslendirme üretilince cümle sürelerinden yeniden hesaplanır (±1 sn).

| # | sn | Ses | Ekran | Geçiş nesnesi |
| :-: | --- | --- | --- | --- |
| 1 | 0–3,0 | 1 | **Kurulum.** Gece Türkiye haritası, 81 il karanlık. Üstte büyük saat **23:59:57** akıyor (0. karede hareket). 1,2 sn'de **00:00:00**: 81 ilde aynı anda havai fişek, başlık "YILBAŞI · 00:00 · 81 İL" | Büyük saat |
| 2 | 3,0–6,4 | 2 | Fişekler söner, iller yeniden kararır. Saatin altında turuncu satır: "GÜNEŞE GÖRE GECE YARISI: **HİÇBİR İLDE DEĞİL**" | Kararan iller |
| 3 | 6,4–9,8 | 3 | Kamera hafif doğuya kayar. Kâğıt renkli kesikli dikey çizgi: "45° D · saatimizin çizgisi", Iğdır ucunun dışında. 9,3 sn: statPill "Türkiye'nin en doğu noktası bile: **00:04**" | Dikey çizgi |
| 4 | 9,8–12,8 | 4 | Çizgi turuncuya döner = "gerçek gece yarısı". Saat 00:00'dan akmaya başlar (~10 dk/sn), çizgi batıya kayar. **12,2 sn Iğdır** aydınlanır + fişek + ping, etiket "IĞDIR 00:07 · 1." Köşede sayaç "YENİ YILA GİREN İL 1/81" | Turuncu çizgi |
| 5 | 12,8–16,0 | 5 | Çizgi doğu illerini tek tek yakar (her ilde küçük fişek, tık). 15,3 sn **Ankara 00:51**. Ekranda (seste yok) 16,9 sn **İstanbul 01:07** etiketi | Turuncu çizgi |
| 6 | 16,0–19,0 | 6 | Çizgi 01:00'ı geçtiği an batıdaki iller farklı tonla işaretlenir; statPill "**%49** · nüfusun bir saatten fazla erken" + küçük not | İşaretli iller |
| 7 | 19,0–22,2 | 7 | Çizgi Trakya'da yavaşlar (saat ~1 dk/sn). Edirne ve Çanakkale ikonları yan yana, iki saat sayacı. **21,2 sn Edirne 01:16:57** aydınlanır. 21,6–22,2 **sessizlik**, saniyeler tek tek | Edirne / Çanakkale |
| 8 | 22,2–25,0 | 8 | **Büyük an, 23,0 sn: Çanakkale 01:17:32**, 81/81, son fişek, büyük "**77 dk** erken". Küçük: "Edirne'den 35 sn sonra" | Son fişek |
| 9 | 25,0–28,0 | 9 | Saat geriye sarar, üstte "2016'ya kadar kış: UTC+2". 27,5 sn çizgi 45° → **30° D**'ye atlar, artık Türkiye'nin içinden geçiyor. Iğdır köşesinde "o zaman 23:07" | Atlayan çizgi |
| 10 | 28,0–32,4 | 10 | Çizgi Antalya'nın üstünde durur. **30,9 sn Antalya** aydınlanır: "00:00:24 · **24 sn**" + Antalya ikonu, ping | Antalya |
| 11 | 32,4–37,0 | 11 | **Durdur-bul (tam sıralama, 4 sn):** 81 il, 3 sütun × 27 satır: sıra · il · gerçek gece yarısı (SS:DD). Iğdır ve Çanakkale turuncu, büyükşehirler kalın. Altta vektör ⏸ "durdur, ilini bul". Altyazıyla çakışmaz | Tablo |
| — | 37,0–38,0 | — | Tablo dağılır, harita ve saat 23:59:57'ye döner (son kare = ilk kare) | Büyük saat |

## Ara ödüller

1,2 sn 00:00 fişekleri · 3,6 sn "hiçbir ilde değil" · 9,3 sn en doğu nokta bile 00:04 · 12,2 sn Iğdır 00:07 · 15,3 sn Ankara 00:51 ·
16,9 sn İstanbul 01:07 (ekranda, tek izlemede kaçan detay) · 18 sn %49 · 21,2 sn Edirne · 23,0 sn Çanakkale 01:17 / 77 dk ·
27,5 sn çizgi 30°'ye atlar, Iğdır 23:07 · 30,9 sn Antalya 24 sn · 33 sn tam tablo.

## Merak haritası / döngü haritası (`window.__beats`)

| Döngü | Açılış sn | Soru (izleyicinin kafasında) | Kapanış sn |
| --- | --- | --- | --- |
| A (ana) | 2,9 | Güneşe göre gece yarısı ne zaman geliyor? | 23,0 (son il Çanakkale, dalga bitti) |
| B | 6,4 | Neden hiçbir ilde değil? | 9,3 (çizgi Türkiye'nin dışında) |
| C | 12,2 | Benim ilime kaçta geliyor? | 33,0 (tablo) |
| D | 19,0 | Son il Edirne mi, Çanakkale mi? | 23,0 |
| E | 25,0 | Eskiden nasıldı? | 30,9 (Antalya) |
| F (kapanış) | 32,4 | Senin ilinde kaçta? | yorumlar |

**Ters köşe:** 25–31 sn. Bütün video "doğu erken, batı geç" der; 2016 karesinde çizgi batıya atlar ve Iğdır yeni yıla **geç** girer,
neredeyse tam vaktinde giren il Antalya olur. Kırılan şey izleyicinin "yılbaşı hep aynıydı" varsayımı, gerçek değil.
**Kapanış / döngü:** "Durdur, bul ve yorumlara yaz." → son kare = ilk kare (23:59:57).

## Ses planı (`lib/ses.js`)

| sn | Görsel olay | Ses | Katman |
| --- | --- | --- | --- |
| 0–1,2 | saat 23:59:57 → 00:00 | 3 saat tıkı (`kenney-arayuz/tick_001`) | ritim |
| 1,2 | 81 il fişek | alçak `darbe` + `ates` çıtırtısı 0,6 sn (sentez fişek) | büyük an |
| 3,6 | iller kararır | yumuşak `sub` düşüşü | vurgu |
| 0–38 | gece | alçak drone (seri imzası, konuşurken kısılır) | yatak |
| 6,6 | 45° çizgisi çizilir | `whoosh` kısa | geçiş |
| 12,2 | Iğdır | seri imzası iki notalı `ping` + küçük fişek | vurgu |
| 12,8–21 | il il aydınlanma | her ilde çok kısa `tick` (perde batıya doğru iner), 81 tanesi dalga | doku |
| 19–21,6 | Trakya yavaşlar | `yukselis` 2,5 sn | büyük an üçlüsü 1 |
| 21,6–22,2 | foto finiş | **sessizlik** (drone da kısılır) | büyük an üçlüsü 2 |
| 23,0 | Çanakkale | büyük `darbe` + fişek + `ping` | büyük an üçlüsü 3 |
| 25,0 | saat geri sarar | ters `whoosh` | geçiş |
| 30,9 | Antalya | `ping` | vurgu |
| 32,4 | tablo | `chime` | kapanış |

## Yayın paketi

- **Kapak:** 0. kare: saat 00:00, fişekli gece haritası, üstte "81 İLİN HİÇBİRİ GECE YARISINDA DEĞİL", Iğdır ve Çanakkale turuncu
  kontür. `hys-23-yilbasi.kapak.json` 3 varyant (yanlış inanış / sayı şoku "77 DK ERKEN" / soru "SENİN İLİNDE KAÇTA?").
- **Başlık (YT, taslak):** "Yılbaşında güneşe göre gece yarısı senin ilinde kaçta? 🎆"
- **Açıklama (taslak):** "Saat 00:00'da 81 il yeni yıla aynı anda giriyor ama güneşe göre gece yarısı Iğdır'da 00:07, Çanakkale'de 01:17.
  İlini yorumlara yaz. Hesap: NOAA güneş hesabı, il merkezleri (GeoNames), TÜİK ADNKS 2025."
- **Etiketler:** #yılbaşı #81il #harita #türkiye #yeniyıl
- **Sabit yorum:** "Senin ilinde gerçek gece yarısı kaçta? Tablodan bulup yaz 👇"
- **AI etiketi:** evet (sentetik seslendirme). **Kaynak:** `tools/hys-23-yilbasi.mjs`.
- **Takvim:** render en geç 28 Ara; yayın 30 Ara (yayın kuyruğu `yayin.json`).

## Açık sorular (Ali)

1. **2016 sahnesi (9–10, ~7 sn):** en güçlü ters köşe ve yorum motoru ("saatleri geri alalım" tartışması). Risk: yorumlar
   saat politikasına kayabilir; videoda yargı yok. Kesilirse süre ~31 sn. **Öneri: kalsın.**
2. **%49 karesi:** il nüfusu il merkezinin saatine sayılıyor (yaklaşık). Not ekranda. Kesin bulmazsan çıkarırım; süre −3 sn.
