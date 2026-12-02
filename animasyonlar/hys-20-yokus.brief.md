# hys-20-yokus — brif

Seri: Harita Yalan Söyler · Bölüm 20 · Ali (1 Ara 2026): fikir havuzu §0000000 sıra 1, "1'i yapalım".
Turnuva serisinin 1. turu. hys-19'un (il kartondan kesilir, parmakta dengelenir) doğal devamı: bu kez kesilen il yokuştan bırakılıyor.

Durum: **render + kapak hazır** (out/hys-20-yokus/hys-20-yokus-kapakli.mp4, 53,65 sn, kapak: yaris-izgara, Ali 2 Ara: "illeri yarıştırdım diyelim"). Süzgeç: `hys-20-yokus.suzgec.md`.
Yayın paketi: `hys-20-yokus.yayin.json` (YouTube / Instagram / TikTok), **onay: false** (Ali'nin yayın onayı bekleniyor).

**Tek cümle:** 81 il aynı alana kesilip 30°'lik yokuştan aynı itişle bırakıldı. **Kahramanmaraş, Erzurum'u 0,12 saniyeyle
geçip birinci oldu.** 81 ilin 27'si bitişi göremedi: İstanbul, İzmir, Antalya, Adana, Trabzon da yokuşta kaldı.

## Veri (ekrandaki her sayı buradan)

`node tools/hys-20-yaris.mjs` → `veri/hys-20/yaris.json` / `.js` (sıralama + her il için 60 fps yörünge ve şekil).
`node tools/hys-20-yaris.mjs --dene` → `veri/hys-20/saglamlik.json` (8 başlangıç açısı).

**Model (gerçek fizik, el ayarı yok):**
- İl sınırı: geoBoundaries TUR ADM1 (gbOpen), hys-14'te kullanılan kaynak. İl merkezli Lambert azimutal eşit alan izdüşümü, kuzey yukarı.
- Her il düzgün kalınlıkta bir levha, alanı π m² (1 m yarıçaplı daire kadar). Kütle merkezi ve eylemsizlik momenti poligondan.
- Zemine yalnız dış bükey zarf değer. Kaymadan yuvarlanır. Her köşe çarpması esnek olmayan çarpmadır (sekme yok):
  yeni temas noktasına göre açısal momentum korunur. Enerji kaybı buradan gelir. Yuvarlak şekil daha az kaybeder.
- Parkur: 30° yokuş, bitiş çizgisi 40 m (**her ilin kendi kütle merkezi** başlangıçtan 40 m gidince; ilk sürümdeki ortak temas noktası ölçümü ±2 m haksız avantaj veriyordu, 1 Ara düzeltildi). Herkese aynı ilk itiş (4 J/kg). "Yokuşta kaldı" = bir kenarının üstüne oturup durdu.
- **Adalar ve boğazlar:** her ilin en büyük kara parçası yarışır. İstanbul = Avrupa yakası (%65), Çanakkale = Anadolu yakası
  (%84; Gelibolu ve adalar hariç). Diğer illerde ada payı %1,4'ün altında. Ekranda dipnot.

**Sonuç (30°, kuzey yukarı):**

| Bulgu | Değer |
| --- | --- |
| 1. Kahramanmaraş | 9,52 sn |
| 2. Erzurum | 9,63 sn (**0,11 sn** geride; 9,517 → 9,626) |
| 3. Çorum · 4. Bingöl | 9,88 · 10,17 sn |
| Bitişi gören | 54 il. Sonuncu Tekirdağ, 20,07 sn |
| Yokuşta kalan | **27 il** bu yarışta (kuzey yukarı). 25'i 8 açının hepsinde kalıyor; Bolu ve Tunceli bazı açılarda iniyor |
| İlk 8 | Kahramanmaraş, Erzurum, Çorum, Bingöl, Kütahya, Karabük, Aksaray, Kırşehir: **hiçbirinin denize kıyısı yok** (9. Kastamonu) |
| Üç büyük | Ankara 35. (13,77 sn). İstanbul 64. (3,44 m'de kaldı), İzmir 65. (3,38 m) |
| Rakipler | Rize 4,29 m · Trabzon 3,97 m (ikisi de kaldı, Rize **32 cm** önde) · Konya 18. · Karaman 0,75 m'de kaldı · Gaziantep 40. · Şanlıurfa 34. |
| Tuhaf detay | **Iğdır geri devrildi:** 0,56 m ileri gitti, sonra geri yuvarlandı; başladığı yerin 12 cm gerisinde durdu. Geri giden tek il (81.) |

> Fark 9,626 − 9,517 = 0,109 sn → ekranda ve seste **"0,11 saniye"**.

**Sağlamlık (dürüstlük):** aynı yarış 8 farklı başlangıç açısıyla (her 45°'de bir) tekrarlandı. Kahramanmaraş 8'de 8 birinci.
Erzurum 7'sinde 2., Çorum 7'sinde 3., Bingöl 8'inde 4. Eğim 15°, 20°, 25°, 30° ve 35°'te de Kahramanmaraş 1., Erzurum 2. (15°'de Bingöl–Çorum yer değiştiriyor). 25 il her açıda yokuşta (bu yarışta 27).
Orta sıralar (10–50) açıya duyarlı: tablodaki sıra **bu yarışın** sırası, "ilin şekil puanı" değil. Dipnotta yazar.

**Rövanş (cliffhanger, önceden hesaplandı):** yokuşta kalan 27 il 45°'de yeniden. 13'ü iner (Tunceli 11,97 · Bolu 12,18 · Ordu · İzmir ·
Düzce · Karaman · … · Trabzon · Adana · Kilis). **İstanbul yine iner mi? Hayır, 3,4 m'de yine kalıyor. Rize de kalıyor, Trabzon iniyor.**
Tunceli–Bolu farkı 0,21 sn: 2. bölümde sağlamlık testi şart, kazanan açıya göre değişiyorsa öyle söylenir.

## Normal insan testi (dürüst değerlendirme)

1. **Önceden fikri var mı?** Kısmen. Herkes ilinin şeklini tanır ("bizimki ince uzun"), memleket rekabeti hazır: Trabzon–Rize, Konya–Karaman, Antep–Maraş.
2. **Kendisi sorar mı? Hayır.** Kimse "ilim yuvarlansa kaçıncı olur" diye sormaz. **Fikrin zayıf noktası bu.**
   Yine de denemeye değer, çünkü soru yarışın içinde doğuyor: "senin ilin kaçıncı?" sorusunu izleyici ilk 5 saniyede soruyor.
   Format kanıtlı: yuvarlanan ülke yarışları 0,3–3,7 M izlenme ve "Do one where Greece wins" tipi taraftar yorumu alıyor.
   Ayrıca hys-14 / hys-16'daki "herkesin bir sonucu var" motorunu taşıyor.
   **Ölçüm kuralı:** 48 saatte paylaşım/1000 < 3 ise rövanş bölümü yapılır ama turnuva orada kapanır.
3. **Kime gönderir?** Evet: Trabzonlu arkadaşa ("Rize senden 32 cm önde"), Erzurumluya ("0,11 saniyeyle kaybettiniz"),
   Maraşlıya (övünç), İstanbullu/İzmirliye ("yokuşta kaldınız"), Karamanlıya (hys-14 rövanşı).

## Brif (15 parça)

1. **Rol:** Spor yayını rejisörü + animasyon yönetmeni (merak motoru) + bilgi tasarımcısı. Yarış canlı yayın gibi anlatılır.
2. **Hedef:** İzleyici şunu hatırlamalı: "İller tekerlek olsa Kahramanmaraş kazanır, Erzurum 0,11 saniyeyle ikinci. İstanbul yokuşta kalıyor. Benim ilim X'inci."
3. **Format:** ~45 sn, 1080x1920, 60 fps. Charon TTS (tempo 1.12) + `lib/ses.js`.
4. **Sahne listesi:** aşağıda.
5. **Sanat yönü:** STYLE.md. Okyanus zemini `#0F1C26`, il levhaları kâğıt `#E8E2D4` (çıkartma kenarı + ince koyu çizgi, il ikonu ortada).
   **Vurgu turuncu = gerçek:** liderin levhası, bitiş çizgisi, süre sayaçları. Yokuşta kalan il gri `#8FA1AD`'ye söner.
   Rampa: kâğıt renginde ince çizgi, 30°, metre işaretleri (Plex Mono). Harita yalnız 3. sahnede (illerin söküldüğü yer).
6. **Hareket dili:** (a) **Yörünge simülasyondan gelir**, kare `t`'den okunur; animasyonda el ile hareket yok. (b) Kamera öndeki ile
   kilitli, yavaş itme; yokuşta kalan il kadrajdan geriye akar. (c) Ağır çekim yalnız fotofinişte (ilk kare ve büyük an), ekranda "AĞIR ÇEKİM" etiketi.
7. **Yasaklar:** MOTION_RULES.md. Bu işe özel:
   - Simülasyonda olmayan hareket yok. Ağır çekim ve geri sarma dışında zaman oynanmaz.
   - "En yuvarlak il" denmez: ölçülen şey bu parkurdaki yarış. "Şekil puanı" iddiası yok.
   - "Denize kıyısı olan iller yavaş" denmez. Sadece gerçek: "ilk sekizin hiçbirinin denizi yok."
   - İstanbul/Çanakkale dipnotu atlanmaz.
   - Alay yok: "yokuşta kaldı" sevimli bir damga, il aşağılanmaz.
8. **Kanca türü:** **gizem + yarım hareket** (iki adsız il bitiş çizgisine burun buruna). Son üç: 17 "sen" bağı + gizem (beklemede),
   18 tahmin/yanlış inanış, 19 soru + kişisel → gizem son 2 yayında yok.
9. **Ara ödüller + merak haritası:** aşağıda.
10. **Gönderilme sebebi:** Rakip ildeki arkadaşına: "Rize Trabzon'dan 32 cm önde kaldı" / "Erzurum 0,11 saniyeyle kaybetti".
11. **Farklılık:** Kanalda ilk kez **fizik yarışı** (simülasyon + canlı sıralama). Önceki 5 bölüm statik harita boyama ya da yeniden
    dağıtımdı (16 plaka, 17 harika, 18 gece, 19 il merkezi). İlk kez harita sadece 3. sahnede.
12. **Yayın paketi:** aşağıda.
13. **Hikâye omurgası:** istek: her il bitişi görmek ister · engel: tekerleğin köşesi olmaz, ilin var · bedel: yokuşta kalmak
    (27 il) · kırılma (~%40, 17 sn): İstanbul, İzmir, Antalya yokuşta kalır · tuhaf detay: Iğdır geri devrilir (simülasyon).
    **Hikâye testi:** istek 2 · engel 2 · bedel 1 · saat 2 · kırılma 2 · tuhaf detay 2 · cevap 2 · harita ve bağ 2 = **15/16**.
14. **Döngü haritası:** aşağıda (`window.__beats`).
15. **Ses planı:** aşağıda.

## Sahne listesi (onay bekliyor)

| # | sn | Ses (taslak) | Görüntü | Kamera | Geçiş nesnesi |
| --- | --- | --- | --- | --- | --- |
| 1 | 0–3,2 | "Bu iki il arasında 0,11 saniye var." | **Cold open:** ağır çekim, iki levha bitiş çizgisine burun buruna, adları "?" ve ikon yerine soru işareti. Üstte "HANGİ İL BİRİNCİ?". Turuncu "0,11 SN". | Yakın, yana kayan | bitiş çizgisi |
| 2 | 3,2–5,8 | "Biri, 81 ilin yokuş yarışını kazandı." | Görüntü hızla **geri sarar** (yörünge ters oynar), levhalar yokuş yukarı kaçar | Rampanın tepesine geri çekilme | rampa |
| 3 | 5,8–10,3 | "Her ili aynı büyüklükte kestim, 30 derecelik yokuştan bıraktım." | Türkiye haritası: 81 il çıkartma gibi kopar, **eşit alana ölçeklenir** (Konya küçülür, Yalova büyür, küçük etiketler), başlangıç rafına dizilir. Dipnot: "aynı alan · kuzey yukarı · aynı itiş" | Harita → rampa | il çıkartmaları |
| 4 | 10,3–13,3 | "Senin ilin bitişi görebilecek mi?" | Başlangıç düdüğü, 81 levha yuvarlanmaya başlar. Sayaç: "bitiren 0/81 · yokuşta 0". | Geniş | yarış |
| 5 | 13,3–17 | "Ama tekerleğin köşesi olmaz. İlin var. Iğdır daha ilk saniyede geri devrildi." | Köşe çarpmaları (tak tak). **Iğdır** geriye devrilir, "−2,2 m" etiketi. | Iğdır'a kısa kesme, sonra öne | Iğdır |
| 6 | 17–21,5 | "İstanbul, İzmir, Antalya… yokuşta kaldı." | Büyük şehir levhaları bir kenarının üstüne oturur, griye söner, "YOKUŞTA" damgası; sayaç tırmanır, "27 il yokuşta kalacak". İstanbul dipnotu: "Avrupa yakası". | Geri akan kalabalık | yokuşta sayacı |
| 7 | 21,5–25,5 | "Trabzon da kaldı, Rize de. Ama Rize 32 santim önde. Karaman bu kez Konya'yı geçemedi." | İki yan yana kart: Rize 4,29 m / Trabzon 3,97 m · Konya akar geçer / Karaman 0,75 m. (hys-14 göndermesi) | Bölünmüş kadraj | rakip kartları |
| 8 | 25,5–29,4 | "Öndeki sekizin ortak noktası: hiçbirinin denizi yok." | Lider grubu; köşedeki mini Türkiye'de ilk 8 turuncu, hepsi iç kesimde. | Lider grubuna itme | lider grubu |
| 9 | 29,4–29,9 | (durgunluk, 500 ms) | Bitişe 1 m kala, ses kesilir, **ilk karenin kadrajı** | Durgun | — |
| 10 | 29,9–33,8 | "Kahramanmaraş! Erzurum'u 0,11 saniyeyle geçti. Çorum üçüncü." | Fotofiniş: adlar açılır, ikonlar gelir, ping2. Kürsü 1-2-3. | Fotofiniş, sonra kürsü | kürsü |
| 11 | 33,8–36,8 | "Şans mı? Sekiz farklı açıdan tekrar attım. Sekizinde de Kahramanmaraş." | 8 küçük tekrar penceresi, her biri farklı başlangıç açısı, hepsinde "1" damgası. | Izgara | 8 tekrar |
| 12 | 36,8–41,5 | "Senin ilin kaçıncı geldi? Durdur, bul." | **81 il durdur-bul tablosu** (3×27): sıra · il · süre / "yokuşta X m". Dipnot: model, kaynak, ada notu. | Sabit, yavaş itme | tablo |
| 13 | 41,5–45 | "Yokuşta kalan 27 il rövanş istiyor. 45 derece. İstanbul inebilecek mi? Yaz." | Rampa 30°'den 45°'ye dikleşir, İstanbul levhası tepede, yarım hareket → **son kare = ilk kare** (döngü) | Rampa → fotofiniş | rampa |

## Ara ödüller

3,2 "0,11 SN" · 7 Konya küçülür, Yalova büyür · 10,3 start · 14,5 Iğdır geri · 17,5 İstanbul kalır · 20,5 "27 il" · 23 Rize > Trabzon ·
25 Karaman · 28 "denizi yok" · 30,5 Kahramanmaraş · 35,5 "8/8" · 38 tablo · 43 45°. **Aralık ≤ 5 sn ✓.**

## Merak haritası / döngü haritası (`window.__beats`)

| Döngü | Açıldığı sn | Soru (izleyicinin kafasında) | Kapandığı sn |
| --- | --- | --- | --- |
| A | 0 | Bu iki il kim, hangisi birinci? | 30,5 |
| B | 10,3 | Benim ilim bitişi görebilecek mi? | 38 (tablo) |
| C | 13,3 | Kimler yokuşta kalacak? | 20,5 (27 il) |
| D | 21,5 | Rakibim benden önde mi? | 25 |
| E | 33,8 | Şans mıydı? | 35,5 (8/8) |
| Z (cliffhanger) | 41,5 | İstanbul 45°'de inebilecek mi? | sonraki bölüm (cevap hazır: hayır) |

- **Hız:** yarış çoğunlukla ağır çekimde (×0,3–0,8) oynar; ekranda her an "YARIŞ x,xx sn · ağır çekim ×0,3" yazar. Geri sarma da etiketli.
- **Ters köşe (17 sn):** büyükşehirler (İstanbul, İzmir, Antalya) yokuşta kalıyor. Bitişi gören il sayısı 81 değil 54.
- **Cliffhanger / döngü:** 45° rövanş sorusu + son kare = ilk kare (fotofiniş).
- **Kanca kalıbı:** soğuk açılış (rehber §3). Yasak açılış yok.
- Kontrol: açık döngü olmayan aralık yok. Aynı anda en fazla 3 açık soru (A, B, C ya da A, B, D).

## Ses planı

| sn | Görsel olay | Ses | Katman |
| --- | --- | --- | --- |
| 0 | ağır çekim yuvarlanma | alçak drone + yavaşlatılmış çarpma "tok" | yatak + efekt |
| 3,2 | geri sarma | ters whoosh | geçiş |
| 6–9 | iller sökülüp dizilir | 81 küçük pop (sıkıştırılmış, ~2 sn) | efekt |
| 10,3 | start | düdük benzeri kısa ton + `rise` | vurgu |
| 10,3–29 | yarış | köşe çarpmaları: **simülasyondaki çarpma anlarından** (öndeki 3 il, pan sağ/sol), altında `pulse` | ortam |
| 14,5 | Iğdır devrilir | komik düşen ton (kısa) | efekt |
| 17–21 | iller kalır | her "YOKUŞTA" damgasında tok `pop` | efekt |
| 28,4–29,4 | gerilim | `rise` yükseliş | büyük an 1/3 |
| 29,4–29,9 | durgunluk | sessizlik | büyük an 2/3 |
| 29,9 | fotofiniş | `sub` vuruş + **ping2** (seri imzası) | büyük an 3/3 |
| 35,5 | 8/8 | 8 hızlı `chime` | ödül |
| 41,5 | rampa dikleşir | gıcırtı yerine yükselen ton | cliffhanger |
| 45 | döngü | ilk karenin drone'una akar | döngü |

Spektrogramla olay saniyeleri doğrulanır (CLAUDE.md, ses notu).

## Yayın paketi

- **Kapak:** fotofiniş karesi (~30 sn) ya da özel kapak. Varyantlar: (a) "81 İLİ YOKUŞTAN BIRAKTIM · SENİN İLİN KAÇINCI?"
  (b) "İSTANBUL YOKUŞTA KALDI" (c) "0,11 SANİYE" fotofiniş.
- **Başlık:** "81 ili tekerlek yapıp yokuştan bıraktım 😳 Senin ilin kaçıncı geldi? #harita #türkiye"
- **Açıklama:** model (aynı alan, 30°, aynı itiş, kaymadan yuvarlanma, köşe çarpmaları), 8 açılı sağlamlık testi, İstanbul/Çanakkale
  ada notu, "orta sıralar başlangıç açısına duyarlı", kaynak: geoBoundaries TUR ADM1. Sabit yorum: "Senin ilin kaçıncı oldu? Yaz 👇 Rövanş: 45 derece."
- **Etiketler:** #harita #türkiye #kahramanmaraş #erzurum #fizik
- **AI etiketi:** açık (yapay seslendirme), seri pratiği.
