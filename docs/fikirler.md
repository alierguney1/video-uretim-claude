# Sıradaki Fikirler ve Öğrenimler (`Harita Yalan Söyler`)

Bu dosya diğer ajanların aynı araştırmayı sıfırdan tekrarlamaması için hazırlanmış **aktif fikir havuzu, içerik stratejisi ve üretim öğrenimleri** özetidir. Her yeni fikir veya bölüm kararı doğrudan buraya eklenir ve varsayılan dala (`main` / `claude/clever-newton-v18p72`) pushlanır.

> Temel kural ([MOTION_RULES.md](../MOTION_RULES.md) · [STYLE.md](../STYLE.md)):
> Ekrandaki her sayı **kodda gerçek veriden** hesaplanır. Uydurma istatistik yok. Her video kendi kancası, ters köşesi, ara ödülleri ve döngüsüyle ayrışır.

## 000000000. Pazar güncellemesi + yılbaşı kancaları (17 Ara 2026)

**Girdiler:** YouTube Data API, TR, Shorts, 20 Kas – 17 Ara, 11 arama (görüntülenme sıralı). vidIQ ücretli çağrı yapılmadı.
Skill'ler: `viral-reverse-engineering` (paylaşım tetiği), `hook-writer` (kanca üretim + puanlama), `vidiq-shorts-inspiration`.

**Pazar sinyalleri (izlenme / yorum):**

| Video | Kanal | İzlenme | Yorum | Bize dersi |
| --- | --- | --: | --: | --- |
| En Uzun Ülke Hangisi? | Haritalar Konuşuyor | 936 B | 303 | Yarış/uzunluk hâlâ en güçlü format (N8 ve hys-20'yi destekliyor) |
| Kar alarmı: il il son durum | Görkem Yavuz | 353 B | **1.973** | Kış + "il il" = yorum motoru |
| Yaşamak için en iyi şehir? İstanbul sonuncu | TYRON | 233 B | 544 | Sıralama + İstanbul kaybeder = rekabet tetiği |
| İllerin adı nereden geliyor? | Franko | 200 B | 122 | İl tarihi talebi canlı (N2) |
| 1920'de Türkiye'yi böyle paylaştılar, senin şehrin kimindi? | Everytime Bilgi | 82 B | 316 | "Senin şehrin" + tarih (N2'ye yakın, rakip yaklaşıyor) |
| Türkiye'nin en soğuk 10 şehri | KESİN BİLGİ | 60 B | 55 | **En soğuk il doydu:** son 1 ayda 8+ rakip Short |
| Türkiye'nin tam ortası (2 ayrı kanal) | Franko / Harita Kurdu | 49 B / 37 B | 58 / 37 | Merkez konusu rakiplerde |
| Yeni yıla ilk giren ülke | ROKA | 31 B | 7 | Dünya ölçeğinde yılbaşı doydu; **81 il ölçeğinde rakip yok** |

**Karar değişiklikleri:**
- **N1 yılbaşı → 1. sıra (9).** **Üretildi (17 Ara): `hys-23-yilbasi`, yayın kuyruğunda 30 Ara 18:00** (veri `veri/hys-23/yilbasi.json`; 2016 öncesi UTC+2'de Antalya 24 sn = ters köşe). Türkiye içinde il bazlı "gerçek gece yarısı" yapan rakip bulunmadı. Iğdır en yakın il olduğu için "en doğu" borcunu da kapatır. Yayın 29–31 Ara; render en geç 28 Ara.
- **En soğuk il → ele** (7 → 5). Pazar doydu; ancak MGM verisi gerçek bir ters köşe verirse geri gelir.
- **hys-09-gunes → ele.** 21 Aralık konusunu `hys-18-uzun-gece` kullandı, pencere 21 Ara'da kapanıyor.
- **N2 il yaşı → Ocak ilk hafta.** Talep kanıtlandı (200 B + 82 B) ama rakipler il tarihine yaklaşıyor; gecikme riski var.

**N1 kanca adayları (`hook-writer`, 5 mekanizma):**

| # | Mekanizma | Kanca (ilk 2 sn, ses + ekran) | Not |
| :-: | --- | --- | --- |
| 1 | İmkânsız iddia | "Bu gece 81 ilin hiçbiri yeni yıla gece yarısında girmeyecek." | **Seçilen.** Son üç kanca (gizem, sonuçtan başla, kurulum+soru) ile çakışmıyor |
| 2 | Kimlik | "İstanbul'daysan yeni yıla 67 dakika erken gireceksin." | Ekran yazısı olarak 1'in altına: "Senin ilin kaç dakika erken?" |
| 3 | Görsel paradoks | (ekranda 00:00, harita karanlık) "Yeni yıl Türkiye'ye tek seferde gelmiyor. 70 dakikalık bir dalga." | Sessiz izlemede en güçlüsü; havai fişek dalgası doğudan batıya |
| 4 | Pratik / sonuç | "Çanakkale'deysen geri sayımı 77 dakika erken yapıyorsun." | Bir ili hedef alıyor, gönderme tetiği dar |
| 5 | Borç / seri | "En doğu sorusunun cevabını yılbaşı gecesi veriyorum." | Yalnız sabit yorum veya kapak alt satırı; kanca olarak zayıf |

**Paylaşım tetiği:** kimlik (her ilin kendi dakikası, durdur-bul) + gündem (yılbaşı gecesi aile/arkadaş grupları) + sosyal para
("biliyor muydun, aslında 01:07'de"). **Yasak:** "Türkiye'nin saati yanlış" yargısı yok; sadece güneşe göre saat.
**Kodla doğrulanacak:** "Türkiye'nin hiçbir noktası" iddiası (en doğu boylam ~44,8° D < 45° + zaman denklemi ~+3 dk).

## 00000000. Viral denetim + 8 yeni fikir (4 Ara 2026)

**Girdiler:** YouTube Data API: kanalın 13 Short'u ve tüm yorumları, TR'de 1 Kas sonrası en çok izlenen kısa harita/il
videoları (7 arama). vidIQ kredisi yok, Instagram verisi bu turda yok. `hys-20-yokus` hâlâ yayında değil (onay bekliyor).

**Kanal (YT, 4 Ara):** Türkiye içi bölümler 1,3–1,7 B'de sabit; yorum yalnız "senin ilin" bölümlerinde (plaka-nüfus 11, Konya 8).
**Ödenmemiş borç:** "En doğu?" iki ayrı yorumda soruldu (11 ve 12'nin altında); 12'nin sabit yorumu "cevap sonraki videoda" diyor.
Üç haftadır cevapsız.

**Pazar (TR, 1 Kas – 4 Ara, izlenme / yorum):**

| Video | Kanal | İzlenme | Yorum | Bize dersi |
| --- | --- | --: | --: | --- |
| 1990'da Türkiye Fırat'ı 30 gün durdurdu | ERN Maps | 1,63 M | 1.240 | Su + harita + tarihî olay |
| Uzunluk Yarışı: Türkiye ve 5 ülke | Neşeli Ülkeler | 1,36 M | 208 | **Yarış formatı** (hys-20'yi destekliyor) |
| Cumhuriyet döneminde adı değişen il | Coğrafya Dersim | 1,17 M | 161 | İl tarihi / plaka kimliği |
| Türkiye Avrupa'da olsaydı? | Haritalar Konuşuyor | 1,08 M | 716 | Türkiye ölçeği (gerçek boyut borcu) |
| Türkiye'nin doğusunda kış neden sert? | Akıbet TV | 907 B | 492 | **Mevsim: kış / soğuk** |
| Türkiye'nin en yaygın isimleri Türkçe değil | Everytime Bilgi | 690 B | **4.078** | İsim kimliği = yorum motoru |
| Bu ülke %93,4 kusursuz daire | Geo on the go | 625 B | 597 | Şekil / yuvarlaklık (hys-20) |
| Türkiye'ye iki Almanya sığar | compalecof | 302 B | 22 | Gerçek boyut, rakip doluyor |
| 81 İli Gezmenin En Kısa Yolu | Kafa Haritası | 181 B | 86 | hys-09'un konusu, rakip büyüdü |
| Sular yükselirse en son hangi il batar? | Franko | 141 B | 52 | 1 Ara #6'yı rakip yaptı |
| 81 İl Turnuvası Bölüm 4 | ÇizgiGece | 54 B | **2.590** | Turnuva = %4,8 yorum oranı (taraftarlık) |

### Kayıtlı fikirlerin viral puanı (1–10; normal insan testi + pazar kanıtı)

| Fikir (kaynak) | Puan | Gerekçe | Karar |
| --- | :-: | --- | --- |
| **81 İl Yokuş Yarışı** (1 Ara #1, `hys-20`) | **8** | Yarış 1,36 M, turnuva %4,8 yorum, daire 625 B. Herkesin bir sırası var + Kahramanmaraş/Erzurum ikilisi | **Hemen yayınla.** 53,65 sn hedefin (30–45) üstünde: tutmazsa 45 sn'lik kesim dene |
| İlini yaz seri motoru (1 Ara #4) | 8 | Kendi yorumlarımız sorulmadan il yazıyor | Yarış yorumlarıyla başlat |
| Google Haritalar ilini şişiriyor (27 Kas #2) | 8 | Herkeste Google Haritalar var, kanal adının özü, 63 ters çift | Gerçek boyutla aynı bölüm ya da hemen ardı |
| Gerçek boyut: Avrupa (1 Ara #2) | 7 | Talep kanıtlı (1,08 M + borç yorumu) ama bu ay 2 rakip yaptı | Yalnız Mercator oran sayacı + illerle farklılaşırsa |
| Adı değişen il / plaka yoklaması (29 Kas #1) | 7 | 1,17 M kanıt, ama rakip 9 Kas'ta yaptı | Yeni fikir N2'ye birleştir |
| En soğuk il (29 Kas #3) | 7 | Kış ilgisi 907 B; MGM ters köşe vermezse ele | Aralık ortası, doğrulamaya bağlı |
| Piyango haritası (29 Kas #2) | 7 | 31 Aralık penceresi, kişi başına oran = harita yalanı; resmî il listesi bulunmazsa ölü | Veri ara |
| Neredeyse komşu iller (1 Ara #3) | 7 | Gizem güçlü, sınır verisi iki kaynakla doğrulanmalı | Ocak |
| İlçe ↔ komşu il (27 Kas #5) | 7 | Kimlik en güçlü, veri ağır | Ocak |
| 81 ilden hayvan (1 Ara #5) | 6 | İzletir, göndertmez; kanal kimliğinden uzak | Araya |
| İlin hangi ülke kadar (27 Kas #3) | 6 | Yabancı kıyas (NY dersi: 0,39/1000 paylaşım) | Düşük |
| 81 il arabayla (29 Kas #4) | 5 | hys-09'un tekrarı, rakip aynı konuda | Ele |
| Buzullar erise (1 Ara #6) | 5 | Rakip 26 Kas'ta yaptı (141 B), ters köşe belirsiz | Ele |
| Denizden en uzak il (27 Kas #4) | 5 | Kimse sormuyor | Ele |

### 8 yeni fikir

Hesaplananlar repo verisiyle (`veri/hys-14/merkezler.json` GeoNames il merkezi, `veri/hys-14/hgm-alan.json` HGM alan).
**"Doğrulanacak"** yazanlar kaynak bulunmadan ekrana çıkmaz.

| # | Fikir | Kanca (ilk 2 sn) | Neden viral | Veri | Puan |
| :-: | --- | --- | --- | --- | :-: |
| N1 | **Yılbaşını 81 ilin 81'i de yanlış saatte kutluyor** | "Bu gece 81 ilin hiçbiri yeni yıla gece yarısında girmeyecek." | Türkiye saati (UTC+3) 45° D boylamına göre. Gerçek güneş gece yarısı **Iğdır'da 00:06:58**, Ankara 00:51, İstanbul 01:07, **Çanakkale 01:17:30** (fark 70,5 dk). 81 ilin 81'i erken kutluyor. Herkesin bir saati var (durdur-bul) + Iğdır'ın en doğru il olması **"en doğu" borcunu kapatır**. Doğudan batıya akan havai fişek dalgası | Hesaplandı (NOAA zaman denklemi −3,15 dk, 31 Ara 21:00 UTC, il merkezi). Yayın 29–31 Aralık | **9** |
| N2 | **Senin ilin senden genç mi?** | "1999'dan önce doğduysan Düzce'den büyüksün." | İl sayısı sayacı 1923 → 81; yeni iller ana ilden kopar (Konya→Karaman, Bolu→Düzce). Çifte kimlik: doğum yılı + il. Yorum: "98 doğumluyum, Düzce'den büyüğüm". Kazanan/kaybeden: ana il toprak kaybeder. Adı değişen il 1,17 M | Kuruluş yılları ve ana iller Resmî Gazete + ikinci kaynaktan **doğrulanacak** | **8,5** |
| N3 | **Atatürk Barajı'nı senin iline boşaltsak** | "Bu barajın suyunu Yalova'ya döksek 20 katlı bina boyunda su basar." | Her ile bir derinlik: **Yalova 61 m, Kilis 34,5 m, İstanbul 8,9 m, Konya 1,2 m** (Türkiye'nin tamamına yayınca 6 cm). Su yükselme sayacı, küçük iller "kazanır". Fırat videosu 1,63 M | Hesap HGM alanıyla; hacim 48,7 km³ DSİ'den **doğrulanacak** | 7,5 |
| N4 | **81 İl Ligi** (yarışın serileşmesi) | "Geçen hafta Kahramanmaraş kazandı. Bu hafta kural değişti." | Her hafta yeni fizik testi (yokuş, karton denge = hys-19, suda yüzme / devrilme, rüzgâr), toplam puan tablosu. Turnuva yorum oranı %4,8. Ali'nin "çok tekrar" itirazına cevap: mekanik her hafta değişir, tablo kalıcı | hys-19 + hys-20 verisi hazır | 8 |
| N5 | **Silüetten ili tanı (10 soru)** | "İlk 3'ü herkes bilir. 10'uncuyu bilen yok." | Puanını yorumlara yazdırır; 697 B / 1.187 yorum (şehir tanıma) ve 839 B (Türkiye'yi bul). Üretimi kolay. **Risk:** Ali 26 Kas'ta plaka testini beğenmedi; harita yalanıyla bağla (son soru Mercator'da şişen il) | Sınırlar hazır | 7,5 |
| N6 | **Senin ilinde en çok verilen bebek adı** | "Türkiye'nin yarısında bu yıl aynı isim kazandı." (veriye bağlı) | İsim videosu 4.078 yorum aldı; isim + il çifte kimlik. **Risk:** etnik isim tartışması, moderasyon planı şart | TÜİK Doğum İstatistikleri il bazında isim tablosu **varsa**; yoksa ele | 7,5 |
| N7 | **Yol yalan söyler: haritada yan yana, yolda uzak** | "Rize ile Bayburt kuşuçuşu yakın. Arabayla kaç saat sürer?" | Komşu il çiftlerinde kuşuçuşu / karayolu oranı; en kötü çift iki ilin insanına gider. Kanal adına tam oturur | OSRM gerçek yol mesafesi, il çiftleri hesaplanacak | 7 |
| N8 | **Türkiye'nin en uzun ili** | "En büyük il belli. Peki en uzun il hangisi?" | İlin içine çizilebilen en uzun düz çizgi, uzunluk yarışı formatı (1,36 M). Konya kancası hys-14'te kullanıldı, ters köşe sonuca bağlı | Poligondan hesaplanacak (yüksek çözünürlüklü sınır) | 6,5 |

**Önerilen sıra:** hys-20 yarış (hemen) → N2 il yaşı (~9 Ara) → Google Haritalar şişirmesi / gerçek boyut (~13 Ara) →
en soğuk il, doğrulanırsa (~17 Ara) → yarış 2. tur (N4) → **N1 yılbaşı (29–30 Ara, takvime kilitli)** → N3 / piyango (Ocak başı).
Kanca türleri sırayla: yarış → yaş/kimlik → yanlış inanış → yanlış inanış (aradaya yarış girer) → imkânsız iddia.

## 0000000. Yeni mekanikler: pazar sinyali + kendi yorumlarımız (1 Ara 2026)

**Girdiler (gerçek sinyal, uydurma yok):** YouTube Data API ile TR ve EN Shorts araması (Haz 2025 – Kas 2026, izlenmeye göre),
kendi kanalımızın 13 Short'u ve tüm yorumları (YT, 1 Ara). vidIQ kredisi yine yok.

**Kendi kanalımız (YT, 1 Ara):** 21,7 B toplam izlenme, 15 abone. En iyi iki YT bölümü küresel paradoks: "eğri çizgi" 3.674,
Kırşehir 3.157. Türkiye içi bölümler 1,0–1,6 B. **En çok yorum "senin ilin" mekaniğinden:** plaka-nüfus 11, Konya 8
("Büyüdü (giresun) 52->62", "73-52 Bayburt", "63 Şanlıurfalıyım", "Gümüşhane"). İnsanlar sorulmadan ilini yazıyor.
**Açık borçlar:** (1) Grönland yorumunda "Türkiye'nin gerçek boyutu yakında ayrı videoda!" dedik. (2) Batı yorumunda
"benim ilimde kaç dakika?" isteği. (3) Kırşehir yorumları: "Dünyanın merkezi Burdur / Çorum".

**Pazar sinyali (izlenme / yorum):**

| Video | Kanal | İzlenme | Yorum | Ders |
| --- | --- | --: | --: | --- |
| Türkiye Gerçekte Ne Kadar Büyük? | Evrim Ağacı | 9,55 M | 2.343 | Türkiye'nin gerçek boyutu talebi dev; yorum: "ne o minnacık görünüyor ülkemiz" |
| Türkiye Haritasını Yorumlarla Kuruyoruz · 1. Gün | Haritayı Yönet | 781 B | **38.795** | "Şehrini yaz" = yorum oranı %5. Seri boyunca "380k yorum". Yorumlar: "İzmirliler buraya 👇" |
| Can Countries Roll Down a Hill (seri) | Had I Known | 0,3–3,7 M | — | Ülke şekilleri fizik yarışında; yorum: "Do one where Greece wins" (taraftarlık) |
| Every part of this chicken is a real country | MossBox | 7,7 M | 10.167 | Şekil pareidolisi; TR'de "Nesnelere Benzeyen Ülkeler" 2,1 M |
| Negara negara yang hampir bersentuhan | Harus Tahu | 3,7 M | — | "Neredeyse komşu" formatı |
| If all the ice melted, which city survives | The Missing Context | 4,85 M | — | Su yükselir, herkes kendi şehrini bekler |
| Cumhuriyet döneminde adı değişen il | Coğrafya Dersim | 1,17 M | — | "Plaka yoklaması" fikrini (aşağıda) güçlendiriyor |
| Türkiye Avrupa'da Olsaydı? / Haritalarda Neden Küçük | Haritalar Konuşuyor / Bilgiye Katıl | 1,07 M / 950 B | — | Türkiye ölçeği tekrar tekrar tutuyor |

**Ali'nin kuralı korunuyor:** "yeniden sırala → eski → yeni" (plaka) tekrarı yok. Aşağıdakilerin hepsi **yeni bir mekanik**
getiriyor ama kanıtlanmış iki motoru koruyor: *herkesin bir sonucu var* (yorum) + *kazanan/kaybeden ikilisi* (gönderme).

| Sıra | Fikir | Yeni mekanik | Kanca (ilk 2 sn) | Kanca türü | Veri / ilk hesap | Karar |
| :-: | --- | --- | --- | --- | --- | --- |
| 1 | **81 İl Yokuş Yarışı** (turnuva serisi) | Fizik yarışı + eleme turu: 81 il poligonu eşit alana ölçeklenir, aynı rampadan yuvarlanır. Gruplar → çeyrek → final, her bölüm bir tur | "81 ili tekerlek yaptım. Senin ilin kaçıncı geldi?" | yarış / tahmin et | Gerçek 2B katı cisim simülasyonu `tools/` içinde önceden hesaplanır, yörünge JSON, kare `t`'den okunur. Taslak yuvarlaklık (Polsby-Popper, düşük çözünürlüklü topo): en yuvarlak Rize, Zonguldak, Bartın, Kars; en girintili Muğla, İzmir, Çanakkale. **Kıyı girintisi sonucu belirler, yüksek çözünürlüklü sınırla tekrar hesapla** | **Seçildi (Ali, 1 Ara) → `hys-20-yokus`.** Simülasyon bitti: 1. Kahramanmaraş, 2. Erzurum (0,13 sn), 25 il yokuşta (İstanbul, İzmir, Antalya…); 8 açıda kürsü aynı. Kanalın hiç kullanmadığı mekanik, seri + taraftarlık (yorum: "Bursa finale"), harita yorgunluğunu kırar |
| 2 | **Türkiye'nin gerçek boyutu: Avrupa'ya karşı** (borç kapanışı) | Türkiye haritada Avrupa ülkelerinin üstüne kayar, her durakta Mercator'un yediği oran sayaçta | "Türkiye, Almanya'nın 2 katından büyük. Haritada neden aynı boyda?" | yanlış inanış | Kaba hesap: Türkiye/Almanya alanı ~2,2 kat; Mercator ölçeği Türkiye ~1,66, Almanya ~2,55 → haritada ~1,4 kat görünür. Kodda poligonla kesinleşir. Evrim Ağacı'ndan farkı: Grönland değil Avrupa; **gurbetçi akrabaya gönderme** (Almanya, Hollanda, Fransa) | **Yüksek.** Yorumda söz verdik; talep 9,5 M ile kanıtlı. Kapanışta cliffhanger: "Türkiye kendi içinde de yalan söylüyor: Kastamonu Adana'dan büyük görünür" → 27 Kas #2 |
| 3 | **Neredeyse komşu iller / Arada kalan il** | Merak boşluğu iki ilin arasındaki dar şeritte: "Bu ~9 km kimin?" Cevap üçüncü il | "Ankara ile Karabük komşu değil. Aradaki birkaç km kimin?" | gizem | Taslak (komşu olmayan il çiftlerinde en kısa sınır mesafesi): Ankara–Karabük ~9 km, İzmir–Denizli ~12 km, Rize–Bayburt ~15 km, Isparta–Denizli ~15 km, Kocaeli–Bilecik ~16 km. **Topo düşük çözünürlüklü** (Kilis–Hatay, Şırnak–Batman 0 km çıktı = topoloji hatası): HGM/GADM sınırıyla iki kaynaktan doğrulamadan ekrana yazılmaz | **Yüksek.** Rakip ikililer + "arada kalan" il üç ayrı kitle |
| 4 | **"İlini yaz" seri motoru** | Format: sabit yorum "İlini yaz, en çok yazılan il sıradaki bölüm". Her bölüm bir ilin haritada söylediği yalan: Mercator şişmesi, hangi ülke kadar, gün doğumu, merkezden en uzak sınır (Mersin ~199 km, Yalova ~32 km), komşu sayısı (Konya/Erzincan/Erzurum 9, Kilis 1) | "En çok yorum Sivas'tan geldi. Sivas, haritan sana yalan söylüyor." | kimlik / söz | Tek `il-karti` şablonu, 81 ilin verisi tek JSON'da. Yorum kanıtı: kendi kanalımızda sorulmadan il yazılıyor; Haritayı Yönet'te %5 yorum oranı | **Sırada (Ali, 1 Ara: "sonra 4").** Kendi oyununu kopyalamaz: biz il kurmuyoruz, gerçek hesap veriyoruz. Fikir sıkıntısını kalıcı çözer |
| 5 | **81 ilden bir hayvan** (şekil pareidolisi) | Harita yok: il silüetleri döndürülüp birleşerek tavuk/kartal olur, her parça etiketli | "Bu tavuğun her parçası Türkiye'de bir il. Gagası hangisi?" | görsel bulmaca | Sadece döndürme + ölçek, ölçek oranı ekranda (dürüstlük). Uydurma sayı yok | **Orta-yüksek.** Durdur-bul doğal; TR'de 2,1 M ve EN'de 7,7 M kanıtı. "Harita yalan söyler" çatısına "haritada hiç bu açıdan bakmadın" diye bağlanır |
| 6 | **Buzullar erise hangi ile deniz gelir?** | Su seviyesi sayacı metre metre yükselir, her il kendi anını bekler | "Buzullar tamamen erise Türkiye'de hangi il denize kavuşur?" | ya …olursa | Yükselti modeli (ETOPO/SRTM) + tüm buzullar erirse yükselme miktarı resmî kaynakla (USGS vb.) doğrulanmalı. Bizim IG yorumu: "Karaman'a deniz gelmiş" | **Araştır.** Ters köşe çıkmazsa (yalnız kıyı illeri) ele |

**Mevcut havuza destek:** "Plaka yoklaması" (adı değişen iller) 1,17 M'lik rakip videoyla kanıtlandı, öne alınabilir.
"Dünyanın merkezi" yorumları (Burdur, Çorum) "Her il kendini merkez sanıyor, hangisi haklı?" diye kısa bir devam bölümü olabilir.

**Önerilen sıra** (09-gunes, hys-18-uzun-gece olarak yayında): **2 (gerçek boyut)** → **1 (yarış, 1. tur)** → 3 → 1'in 2. turu →
4'ün ilk bölümü (yarış yorumlarından en çok yazılan il). 5 araya, 6 hesaplanınca.

## 000000. Arama verisiyle fikirler (29 Kas 2026)

Kaynak: Google Trends TR günlük (zayıf: futbol, İstanbul rüzgârı, tapu), Google otomatik tamamlama (TR), vidIQ trend Shorts
(rakip "Kafa Haritası" — "81 İli Gezmenin En Kısa Yolu", 25 Kas, 50 B izlenme / 1,3 B abone). vidIQ kredisi bitti.

| # | Fikir | Arama kanıtı | Kanca | Veri |
| :-: | --- | --- | --- | --- |
| 1 | Plakaların gizli kuralı | "mersin plakası neden 33", "ardahan… 75", "batman… 72", "aksaray… 68", "56 neden" | "Mersin'in plakası neden 33? Çünkü Mersin diye bir il yoktu." | İçel→Mersin, Maraş, Urfa + 68–81 kuruluş yılları (kaynakla doğrulanacak) |
| 2 | Piyango haritası yalan söyler | "büyük ikramiye hangi illere çıktı", "en çok hangi illere çıktı" | "Büyük ikramiye hep İstanbul'a çıkıyor. Nüfusa bölünce en şanslı il başka." | Yıllara göre kazanan iller (resmî liste aranacak); 31 Aralık penceresi |
| 3 | En soğuk il | "türkiye'nin en soğuk ili/şehri" (otomatik tamamlamada 1.) | "En soğuk il Erzurum değil." (MGM doğrulamasına bağlı) | MGM il ortalamaları + rekor |
| 4 | 81 il arabayla | rakip 50 B / 4 gün | "81 ili arabayla gezmek kaç gün sürer?" | OSRM gerçek yol süresi matrisi |
| 5 | 2027'nin ilk güneşi | hys-18 devamı, 31 Aralık | "2027'nin ilk güneşini Türkiye'de ilk kim görecek?" | Hazır: Hakkari 07:20, Edirne 08:40 (1 Ocak 2027) |

## 00000. Memleket + "harita yalan söyler" (27 Kas 2026)

Ali: 7 harika (`hys-17-yedi-harika` brifi) kanaldan fazla koptu → **beklemede**. Ölçüt: memleket ilgisi + harita/ölçek/saat/mesafe yanılgısı.

| # | Fikir | Kanca | Veri |
| :-: | --- | --- | --- |
| 1 | hys-09-gunes (21 Aralık) | "Aynı saatte uyanıyoruz ama Edirneli güneşi Hakkarili'den 81 dakika geç görüyor." | Hazır: Hakkari 07:16, Edirne 08:37 (NOAA, il merkezi) |
| 2 | Google Haritalar ilini şişiriyor (Mercator) | "Google Haritalar'da Kastamonu Adana'dan büyük görünür. Değil." | Taslak (HGM alan + il merkezi enlemi): Sinop Hatay'a göre ~%18 şişik; Kastamonu > Adana, Ardahan > Hatay, Edirne > Gaziantep ters görünür; 63 il çifti. Poligon üzerinde d3 ile kesinleştirilecek |
| 3 | İlin hangi ülke kadar | "Konya Belçika'dan büyük. Senin ilin hangi ülke kadar?" | HGM alan hazır; ülke alanları world-atlas ile kodda |
| 4 | Denizden en uzak il | "Türkiye'de denizden en uzak nokta İç Anadolu'da değil." | Hesaplanacak; ters köşe çıkmazsa ele |
| 5 | İlçe ↔ komşu il (Fikir D) | "Bu ilçe kendi il merkezinden çok komşu ilin merkezine yakın." | İlçe merkezleri gerekli (ağır) |

## 0000. İl gururu: "senin ilin dünyada neyde 1." (26 Kas 2026, Ali: plaka formatları beğenilmedi)

Yön: illerin dünya/Türkiye birincilikleri, memleket gururu → o ilin insanına gönderme. **Her bilgi ekrana çıkmadan
iki kaynakla doğrulanır** (oranlar FAO/TÜİK/ilgili kurum; aşağıdakiler henüz doğrulanmadı).

| # | Fikir | Kanca | İçerik (doğrulanacak) |
| :-: | --- | --- | --- |
| 1 | Kahvaltı masası haritası | "Bu kahvaltı masasındaki 6 şeyde dünya birincisiyiz." | Fındık (Ordu/Giresun), kuru kayısı (Malatya), incir (Aydın), çekirdeksiz kuru üzüm (Manisa), çam balı (Muğla), kişi başı çay (Rize); her öge masadan iline uçar |
| 2 | Dünyanın en eskileri | "Stonehenge'den 6.000 yıl önce: Şanlıurfa." | Göbeklitepe (en eski anıtsal tapınak), Çatalhöyük/Konya, Kırkpınar/Edirne (en eski süren spor turnuvası), "Hristiyan" adı ilk Antakya'da |
| 3 | 7 harikanın 2'si | "Dünyanın 7 harikasından 2'si Türkiye'deydi. İkisi de yok." | Artemis (Selçuk, İzmir), Mausoleion (Bodrum, Muğla); yerlerinde bugün ne var |
| 4 | Tek balıklı göl | "Türkiye'nin en büyük gölünde tek bir balık türü yaşayabiliyor." | Van Gölü dünyanın en büyük sodalı gölü, inci kefali, akıntıya karşı göç |
| 5 | Dünyada tek yer | "Bu taş dünyada neredeyse sadece bir ilden çıkıyor." | Lületaşı (Eskişehir); seri: bor (Eskişehir/Balıkesir/Kütahya), gül yağı (Isparta) |

## 000. Plaka serisi 3. bölüm için 5 fikir (26 Kas 2026)

hys-16 (nüfus) tuttu → aynı formül, **farklı kural**. Hepsi `tools/plaka-kurallar.py` ile 81 ilde hesaplandı
(TÜİK ADNKS 2025, HGM alan, il merkezi GeoNames + Wikidata; kuşuçuşu). Konum kurallarında iki koordinat kaynağı aynı sonucu veriyor.
Son kancalar: 14 yanlış inanış, 15 ya…olursa, 16 kayıp → bu sefer kayıp açılışından kaçın.

| Sıra | Kural | Kanca (ilk 2 sn) | Kanca türü | Gerçek bulgular | Kime gönderilir |
| :-: | --- | --- | --- | --- | --- |
| 1 | Ankara'ya uzaklık | "Plakaları Ankara'ya uzaklığa göre baştan dağıttım. İstanbul yine **34** çıktı." | imkânsız tesadüf | Ankara 01, Kırıkkale 71→**02**, Karabük 06, Hakkari 81. Plakasını **4 il** korur: İstanbul 34, Şanlıurfa 63, Muğla 48, Ardahan 75. Ağrı 04→76. **Dikkat:** İstanbul 349 km, 35. Sivas 357 km (8 km fark) → dipnot şart | Kırıkkaleli, Urfalı ("63 kader"), Ağrılı |
| 2 | Yüzölçümü (büyük 01) | Ekranda imkânsız plaka: **34 MARDİN**. "34 artık Mardin'in." | görsel paradoks | Konya 01, Sivas 02, Ankara 03; İstanbul 34→**64** (Uşak'ın), İzmir 23, Yalova 81. Koruyan yalnız **Erzincan 24** | Mardinli ↔ İstanbullu, Uşaklı, Erzincanlı |
| 3 | Batıdan doğuya (boylam) | "Bursa ile Bilecik plakalarını **takas** etti." | rekabet / takas | Çanakkale 01, Edirne 02, İzmir 03, İstanbul 10, Iğdır 81. Tam takas: **Bursa 16↔11 Bilecik**, **Manisa 45↔05 Amasya**. Koruyan yalnız Tunceli 62 | Bursalı ↔ Bilecikli, Manisalı ↔ Amasyalı |
| 4 | Ters nüfus (en az nüfuslu 01) | "**İstanbul ile Düzce** plakalarını değiştirdi." | ters köşe + geri çağırma (hys-16'nın aynası) | Bayburt 01, Tunceli 02; **İstanbul 34↔81 Düzce** tam takas; Ankara 80. Koruyan yalnız Bilecik 11 | Düzceli ("34 Düzce"), İstanbullu |
| 5 | Kuzeyden güneye (enlem) | "Adana bu hafta ikinci kez kaybediyor: **01'den 77'ye**." | running gag + sayı şoku | Sinop 01, Kırklareli 02, Hatay 81; Adana 77, Antalya 78, Bartın 74→04. **0 il** korur (hys-16 ile aynı final: farklı ödül seç) | Adanalı, Sinoplu, Bartınlı |

Yedek: nüfus yoğunluğu (İstanbul 01, Yalova 77→03, Konya 51, Tunceli 81, Erzincan↔Kilis takas, yalnız Diyarbakır 21 korur).
Öneri sırası: 1 → (3 gün) 3 → 2. 1 ve 2 aynı "34" kancası, art arda değil.

**Ali (26 Kas): "Çok tekrar olacak."** Bu beşi de aynı mekanik (yeniden sırala → eski → yeni). Bekletiliyor; plaka konusu
**başka formatla** sürecek:

| Fikir | Format | Kanca | Veri durumu |
| --- | --- | --- | --- |
| Plaka yoklaması | karakterli skeç: öğretmen 1963 alfabesiyle yoklama alır | "33… İçel? — Burada, ama adım artık Mersin." | Ad değişiklikleri (İçel→Mersin, Maraş→Kahramanmaraş, Urfa→Şanlıurfa) kaynakla doğrulanacak |
| 81 plaka testi | artan zorlukta quiz, puan yorumda | "34'ü herkes bilir. 79'u bilen yok." | Veri hazır |
| Plaka avı | çocukluk oyunu + olasılık hesabı | "Yolda 81 ilin plakasını da görmek için kaç araba saymalısın?" | TÜİK il bazında araç sayısı gerekli |
| İlinden yaşlı mısın | doğum yılı zaman çizelgesi | "1989'dan önce doğduysan çocukluğunda 67'den büyük plaka yoktu." | İl kuruluş yılları kaynakla doğrulanacak |
| Yorumdan video | hys-16'nın en çok sorulan yorumuna cevap | Yorum ekran görüntüsü + cevap | vidIQ ile yorum taraması |

## 00. Değerlendirme (24 Kas 2026): "yeniden dağıtım" formülü kanıtlandı

Instagram (vidIQ owner insights, 24 Kas), 1000 izlenme başına:

| Reel | İzlenme | Paylaşım | Yorum | Ne tetikledi |
| --- | --: | --: | --: | --- |
| Konya (en yakın il merkezi, hys-14) | 225.599 | **31,6** | 1,3 | Rekabet: "Karaman bizden çıktı", "Karaman'a deniz gelmiş", "Hangi Karamanlı yaptı" (355 beğeni) |
| Plaka alfabe sırasıyla (21 Kas, **repoda yok**) | 155.900 | 4,4 | **4,8** | Tek kelimelik kimlik yorumu: "16'dan 21'e", "64 77 olmuş", "Kocaeli hâlâ 41" |
| Anamur (hys-10) | 95.230 | 10,3 | 0,2 | Okul bilgisi bozma + Mersinli/Anamurlu |
| New York (hys-04 v2) | 49.083 | 0,4 | 0,0 | Yabancı karşılaştırma: izletiyor, göndertmiyor |

**Formül:** Herkesin ezberindeki bir Türkiye düzenini (il sınırı, plaka) **tek basit kuralla yeniden kur** → 81 ilin
her biri yeni bir sonuç alır → herkes kendi ilini arar (durdur-bul) → yorum tek bir sayı/ad ("eski → yeni"), paylaşım
rakip ile ("Karaman Konya'yı geçti"). Paylaşımı **kazanan/kaybeden ikilisi** (Karaman ↑ Konya ↓) taşıyor, yorumu
**herkesin bir sayısı olması** taşıyor. İkisini aynı videoda birleştirmek hedef.

**Not:** Plaka alfabe bölümünün brif/html/yayın dosyaları hiçbir dalda yok; `yayinlar.csv`'ye de girmemiş. Hangi
oturumda/hangi repoda üretildiği bulunup eklenmeli (sıradaki bölüm numarası buna bağlı).

| Sıra | Fikir | Test | Kanca | Veri | Karar |
| :-: | --- | :-: | --- | --- | --- |
| 1 | **Plakalar nüfusa göre dağıtılsaydı** ("01 artık Adana değil") | ✓ ✓ ✓ | kayıp + sayı şoku | TÜİK ADNKS 2025 il nüfusu | **Üretildi: `hys-16-plaka-nufus` (24 Kas, kuyrukta).** 81 ilin 0'ı plakasını koruyor; Konya 06, Adana 07 (Antalya'nın), Şanlıurfa 63→08 = Artvin'in plakası, Artvin 08→76 (en çok düşen). |
| 2 | **İl merkezi ilin en kalabalık ilçesi olsaydı** (Bodrum Muğla'yı, İskenderun Antakya'yı alır mı?) + yeniden Voronoi | ✓ ✓ ✓ | gizem / ters köşe | TÜİK ilçe nüfusu + ilçe merkezi koordinatı (2 kaynak) | Yüksek, veri ağır |
| 3 | **Türkiye 81 eşit nüfuslu ile bölünseydi** ("İstanbul ~15 il olurdu, doğuda X il birleşirdi") | ✓ ✓ ✓ | sayı şoku | TÜİK ADNKS 2025 | Yüksek; vergi'den (17 Kas) sonra 3 bölüm geçti mi kontrol |
| 4 | **Plakalar Ankara'ya uzaklığa göre verilseydi** (06 → 01, Kırıkkale 02…) | ✓ ~ ✓ | ya …olursa | `veri/hys-14/merkezler.json` hazır | Yedek (1'in alternatifi, aynı gün değil) |
| 5 | hys-15-dogu (cliffhanger borcu) · hys-09-gunes (1–21 Aralık penceresi) | ✓ ✓ ✓ | — | hazır | Takvime bağlı, araya |

## 0. Değerlendirme (18 Kas 2026, Instagram verisiyle)

**Paylaşım / 1000 izlenme** (vidIQ owner insights, 18 Kas): Anamur 10,4 · Kuzey 7,3 · Kırşehir 6,5 · Batı 3,7 ·
Plaka 3,3 · Vergi 2,3 (1 günlük) · Grönland 1,6 · Rota 0,8 · **New York (hys-04 v2) 0,39**.

- **viral-analiz §7 testi sonuçlandı:** hys-04 v2 41 bin izlenme ve %59,5 izlenme oranı aldı (seride en yüksek) ama
  paylaşım 0,39/1000. Yabancı karşılaştırma **izletiyor ama göndertmiyor.** Kanalı büyüten şey gönderme → yabancı
  odaklı fikirler (meridyen ikizleri, NY tipi) son sıraya.
- **Tek kanıtlı formül:** okulda öğrenilmiş bir Türkiye bilgisini bozmak + o yerin insanına gönderme. Ama uç nokta
  serisi yoruluyor (10,4 → 7,3 → 3,7); aynı kalıbı dördüncü kez düz tekrarlamak yetmez, yeni bir ters köşe lazım.

| Sıra | Fikir | Test (fikir/sorar/gönderir) | Neden | Karar |
| :-: | --- | :-: | --- | --- |
| 1 | **hys-14-dogu: "En doğu Iğdır. Ama güneş Türkiye'de ilk orada doğmuyor."** | ✓ ✓ ✓ | Cliffhanger borcu (12'de söz verildi) + okul bilgisi doğru olduğu için ters köşe güneşten gelir: 21 Aralık'ta güneş Hakkari'de 07:16, Iğdır'da 07:22 (`veri/hys-09/gunes-2026-12-21.json`, il merkezi; kış gündönümünde güney avantajı boylamı yener). Uç noktalar (Dilucu / Şemdinli) için ayrı hesap şart. | **Hemen** |
| 2 | **hys-09-gunes** ("21 Aralık'ta güneş senin ilinde kaçta doğuyor?") | ✓ ✓ ✓ | Her kış "sabahlar karanlık" derdi; 81 il durdur-bul = herkesin kendi sayısı. Veri + brif hazır. **Pencere 1–21 Aralık.** 1 ile aynı veriyi paylaşır: 14 ↔ 09-gunes arasına en az 3 gün koy ya da 14 teaser, 09-gunes ana video olsun. | **Aralık başı** |
| 3 | **ilçe ↔ komşu il** (Fikir D, yeniden çerçeve: "Bu ilçeler il olmak istiyor / aslında komşu ile bağlı olmalı") | ✓ ✓ ✓ | Mevcut tartışma (il olma talepleri, "biz X'e daha yakınız"). Kimlik tetikleyicisi en güçlüsü: ilçe adı ekranda = o ilçenin grupları. Kuşuçuşu / yol farkı dürüstlük notu. Koordinat doğrulaması ağır. | Yüksek |
| 4 | **"Türkiye'nin en soğuk yeri"** (yeni) | ✓ ✓ ✓ | Herkesin cevabı var (Erzurum / Kars / Sarıkamış / Ardahan); kış mevsimi; memleket rekabeti yorumları açar. Ters köşe ancak MGM rekor verisi yaygın inanışı bozuyorsa var; **önce MGM ekstrem kayıtlarıyla doğrula, bozmuyorsa ele.** | Araştır |
| 5 | İstanbul trafikte yılda kaç gün (2b) | ✓ ✓ ✓ | Herkesin derdi, İstanbullu iş arkadaşına gider. TomTom Traffic Index yıllık "kayıp saat" doğrulanınca. Haritadan çıkma riski: rota + takvimden silinen günler. | Orta-yüksek |
| 6 | En az nüfuslu kaç il = İstanbul (Fikir B) | ✓ ~ ✓ | Tahmin kancası + küçük iller kimliği. Ama vergi bölümünün "İstanbul = 80 il" mesajına çok yakın; en az 3 bölüm ara ver. TÜİK ADNKS 2025. | Orta (sonra) |
| 7 | İstanbul barajları (2b) | ✓ ✓ ~ | Gündemdeyse güçlü (aile grubuna gider), değilse sönük. İSKİ günlük veriyle anlık karar. | Gündeme bağlı |
| 8 | Erivan'a Ankara'dan yakın iller (baskentler) | ~ ✗ ✓ | Doğu illeri bunu zaten biliyor; yabancı karşılaştırma (NY dersi). | Düşük |
| 9 | Van Gölü kaç il (E) | ~ ✗ ~ | Boyut karşılaştırması Grönland'da 1,6 aldı. | Düşük |
| 1b | **Voronoi (A), yeniden çerçeve: "Türkiye'nin en büyük ili Konya değil(miş)"** | ✓ ✓ ✓ | Ali'nin itirazıyla (18 Kas) hesaplandı (`tools/hys-voronoi.mjs`, taslak): sınırlar en yakın il merkezine göre çizilirse **Karaman 35. sıradan 1.'ye** çıkar (24.777 km², Konya 24.563), **Uşak 68. → 14.** (alanı 3,1 kat), **İzmir 20. → 68.** (toprağının %59'u başka ile). Türkiye'nin %27'si il değiştirir. Okul bilgisi ("en büyük il Konya") bozuluyor + Karaman–Konya rekabeti (Karaman 1989'a kadar Konya'nındı) = gönderme. **Dikkat:** Karaman–Konya farkı %0,9; ince ızgara + iki kaynaklı il merkezi (valilik/HGM) ile yeniden hesaplanmadan ekrana çıkmaz. Fark kapanırsa kanca Uşak/İzmir'e kayar. | **Üretildi: `hys-14-konya` (18 Kas, kuyrukta).** 6 hesabın 6'sında Karaman 1. (fark %0,8–2); Efes→Aydın, Bergama→Manisa, Hattuşa→Yozgat, Uzungöl→Bayburt, Anamur→Karaman. Doğu bölümü artık `hys-15`. |
| — | plaka 2 (C), meridyen ikizleri (F), sınırlar (G), 100 kişilik köy, İstanbul ülke olsa, elektrik | ✗ | Kimse sormuyor / ders kitabı / yabancı / zayıf bölümün devamı. | **Ele** |

**Önerilen sıra:** 14-konya (yayında/kuyrukta) → 15-dogu → (3 gün) → 09-gunes (1–10 Aralık) → ilçe ↔ komşu il → trafik. "En soğuk" doğrulamadan geçerse Aralık ortasına.

---

## 1. Seri Durumu ve Açık Halkalar

| Bölüm | Konu | Kanca türü | Durum | Not |
| --- | --- | --- | --- | --- |
| `01`–`08` | Kırşehir, Grönland, Rota, Paralel, Sandy, Diomede, Sülün, Samoa | karışık | Yayında / hazır | Temel seri |
| **`09` (`hys-09-plaka`)** | **81 ili plaka sırasıyla gezsen (`46.555` vs `6.948 km`)** | Sayı şoku | **Üretildi (V2)** | V2 motor + `IKON` + `70 Karaman === #70` easter egg + durdur-bul |
| `10` (`hys-10-anamur`) | Türkiye'nin en güneyi Anamur değil (Hatay) | Gizem (cold open) | Yayında (YT/IG) | Uç noktalar 1 + 3 kapak varyantı |
| `11` (`hys-11-kuzey`) | Türkiye'nin en kuzeyi Sinop değil (Kofçaz) | İtiraf / düzeltme | Yayında (YT/IG) | Uç noktalar 2 (`~800 m`) |
| `12` (`hys-12-bati`) | Türkiye'nin en batısı Babakale değil (Gökçeada) | Yanlış inanış + geri sayım | Üretildi | **Açık cliffhanger:** *"Peki en doğu ucu? Yaz."* |

### Rafta / Hazır Adaylar
- **`hys-13-dogu` ("Türkiye'nin en doğusu neresi?")** — `hys-12-bati`'nin açık bıraktığı halkanın kapanışı (Dilucu / Iğdır sınır üçgeni; önce en az iki bağımsız kaynakla koordinat doğrulaması şart + ilk ışık / gün doğumu farkı + 81 il durdur-bul).
- **`hys-09-gunes` ("21 Aralık'ta güneş senin ilinde kaçta doğuyor?")** — Verisi (`veri/hys-09/gunes-2026-12-21.json`), seslendirmesi ve brifi hazır. **Mevsimlik pencere: 1–21 Aralık.**
- **`hys-09-baskentler` ("81 ilin 43'ü Ankara'dan çok yabancı başkente yakın")** — Verisi (`veri/hys-09/sonuc.json`) hazır. Tek video yerine **"Erivan'a Ankara'dan yakın 23 il"** veya tekil il ikilileri olarak uyarlanabilir.


## 2b. Yeni yön (Ali, 16 Kas): gündelik hayat + istatistik, sadece harita değil

Ali'nin örnekleri: "İstanbul trafiği neden böyle?", "Türkiye'nin kaynakları nasıl dağılıyor?", "İstanbul'daki garip
istatistikler". Hepsi normal insan testinden (viral-analiz §4a) geçmeli. Sayılar **doğrulanmadı**; brif aşamasında
kaynağı bulunmayan hiçbir sayı ekrana çıkmaz.

| Fikir | Neden tutar (test) | Veri kaynağı (doğrulanacak) | Görsel dil |
| --- | --- | --- | --- |
| İstanbul'da trafikte yılda kaç gün geçiriyorsun? | Herkes yaşıyor; İstanbullu iş arkadaşına gönderilir | TomTom Traffic Index (İstanbul), İBB Açık Veri | 24 saatlik dairesel ısı saati + takvimden silinen günler |
| İstanbul trafiği neden böyle? | Herkesin bir teorisi var | İBB boğaz geçiş sayıları, köprü/tünel kapasiteleri | Huni/akış animasyonu: milyonlarca araç 5 geçitten |
| Vergin nereden toplanıp nerede harcanıyor? | Herkesin fikri var; "benim ilim" | Strateji ve Bütçe / Muhasebat il bazında gelir-gider | Sankey akışı, il seçmeli |
| Türkiye 100 kişilik bir köy olsaydı | Kendini bulma; çok paylaşılır formatı | TÜİK ADNKS | Kare (waffle) grafik, insan ikonları |
| İstanbul bir ülke olsaydı Avrupa'da kaçıncı olurdu? | Şaşırtıcı ama tanıdık | TÜİK + Eurostat nüfus | Sıralama yarışı (bar race) |
| Suyun nereden geliyor? (İstanbul barajları) | Kuraklık gündemi, her ev | İSKİ günlük doluluk açık verisi | Dolup boşalan su tankları |
| Elektriğin nereden geliyor? | Fatura derdi | TEİAŞ / EPİAŞ kaynak dağılımı | Yığılmış çubuk + harita üzerinde santraller |

**Görsel çeşitlilik (harita yorgunluğu):** kare grafik, sankey, sıralama yarışı, dairesel saat ısı haritası,
izotip (insan ikonları), büyüyen 3B sütunlar (Three.js), bölünmüş ekran karşılaştırma, kinetik büyük sayılar.
Harita sadece bağlam için; ana sahne grafik. Ortak araçlar `lib/` altında tekrar kullanılabilir modül olarak yazılmalı.

---

## 2. Yüksek Potansiyelli Yeni Video Fikirleri (V2 Motoru İçin)

Algoritma hedefi: **İlk 1 sn hareketle durdur** → **her 3–5 sn'de ara ödül + merak boşluğu** → **DM ile arkadaşa attır** ("senin ilin", memleket gururu/şaşırması) → **Durdur-Bul / tek izlemede kaçan easter egg ile %100+ tamamlama**.

### Fikir A · `hys-voronoi` — "Sınırları silsek ilin kime bağlanırdı?" (Voronoi Türkiye)
- **Tek cümlelik şok:** İl sınırlarını çizgiyle değil, *"kuşuçuşu en yakın il merkezine göre"* (Voronoi diyagramı) yeniden çizsek hangi iller büyür, hangileri komşusuna gider?
- **Görsel güç:** 81 resmi il sınırı ince koyu kalırken, turuncu Voronoi sınırları canlı olarak büyür/morph eder. Tek izlemede kaçan detay + herkes kendi ilinin daralıp genişlemesini durdurup inceler.
- **Kanca türü:** Görsel paradoks ("Bu haritada 81 il var ama sınırlar böyle değil").
- **Doğrulama:** `veri/iller.topo.json` il merkezleri (`d3.geoDistance` ile yüksek çözünürlüklü ızgarada gerçek küresel Voronoi hesabı + il sınırlarına göre piksel/alan örtüşme yüzdesi).

### Fikir B · `hys-istanbul-esit` — "En az nüfuslu kaç ili toplarsan İstanbul eder?"
- **Tek cümlelik şok:** Haritanın sağından/Anadolu'dan illeri teker teker turuncuya boyuyoruz; sayaç İstanbul'un nüfusuna ulaşana kadar kaç il boyanır?
- **Neden paylaşılır (DM):** Boyanan her ilden izleyici videoyu hemşehrisine atar ("bizim 40 il birleşince anca İstanbul ediyor"); büyükşehir vs Anadolu dengesi yorumları patlatır.
- **Kanca türü:** Tahmin et ("Sence haritanın yüzde kaçı boyanacak? Tahmin et.").
- **Doğrulama:** Güncel resmî TÜİK ADNKS il nüfusları kaynaklı `veri/` JSON'u (kesin tarih ekranda ve açıklamada belirtilir; tahmin/eski yıl kullanılmaz).

### Fikir C · `hys-plaka-senin-ilin` — "`hys-09-plaka` Bölüm 2: Kendi ilinden başlasan kaç km?"
- **Tetikleyici:** `hys-09-plaka` yorumlarından doğar ("34 İstanbul'dan başlasak kaç km olur?").
- **İçerik:** Büyük nüfuslu 4–5 çıkış ili (ör. İstanbul `34`, Ankara `06`, İzmir `35`, Adana `01`) için `veri/hys-09/plaka.json`'daki aynı algoritma (`en yakın komşu + 2-opt + or-opt`, büyük daire kuşuçuşu) ile hesaplanan en kısa 81 il turu karşılaştırması + yorumdaki diğer iller için devam sözü.

### Fikir D · `hys-ilce-komsusu` — "Kendi il merkezinden çok komşu il merkezine yakın ilçeler"
- **Tek cümlelik şok:** Bazı ilçeler resmi olarak bağlı oldukları il merkezinden **2–3 kat daha yakın** başka bir il merkezine sahiptir (ör. geniş yüzölçümlü Konya, Antalya, Sivas, Erzurum, Muğla, Balıkesir ilçeleri).
- **Görsel:** İlçe noktasından iki ok çıkar: biri kendi il merkezine (kâğıt renk, uzun km), diğeri komşu il merkezine (turuncu `#FF6B2C`, kısa km).
- **Doğrulama:** Her ilçe koordinatı en az iki bağımsız kaynaktan (Resmî Gazete/HGM/GeoNames) doğrulanmadan eklenmez.

### Fikir E · `hys-gol-olcegi` — "Van Gölü gerçekte kaç il büyüklüğünde?"
- **Tek cümlelik şok:** Van Gölü uzaktan haritada küçük bir leke gibi durur ama gerçek yüzölçümü (`~3.713 km²` civarı — kodla sınır poligonundan doğrulanır) Türkiye'deki birden fazla ilden büyüktür (`Yalova`, `Bartın`, `Kilis` vb. ile sürükle-kıyasla).
- **Görsel:** `hys-01`/`hys-02`'nin çok sevilen **"haritadan söküp üzerine taşıma"** hareketinin V2 sürümü (`IKON` + alan `meter` çubuğu + dürüstlük notu).

### Fikir F · `hys-meridyen-ikizleri` — "Aynı anda öğle: Türkiye'nin boylam ikizleri"
- **Mekanik:** Enlem videoları (`hys-04`, `hys-10`, `hys-11`) hep yüksek etkileşim getiriyor; bunun dikey (meridyen) karşılığı: İstanbul (`~29° D`), Ankara (`~32,9° D`), Iğdır (`~44° D`) boylam çizgileri kuzeye/güneye süpürülünce hangi şaşırtıcı şehirler aynı anda öğleyi yaşıyor? (Kahire/İskenderiye, Kiev/St. Petersburg, Riyad/Bagdat vb.)

### Fikir G · `hys-sinir-komsu` — "Türkiye'nin en uzun kara sınırı & 4 ilin 3 ülke kesişimi"
- **Mekanik:** 8 komşu kara sınırını uzunluklarına göre tek tek haritada çizip dizmek (Suriye `911 km`'den Nahçıvan `18 km`'ye; kıyı şeridinde ada/girinti etkisi dürüstlük notuyla) + Iğdır / Edirne / Ardahan gibi çoklu ülke sınır illeri.

---

## 3. Algoritma & Tasarım İlkeleri (V2 Özeti)

1. **Tek izlemede kaçan detay + Durdur-Bul:** 81 il listesi veya kaçan harita detayı (`70 Karaman === #70`, `Ardahan 184 vs 187 km`), duraklatma ve tekrar izlemeyi (`%100+` tamamlama) doğrudan yükseltir.
2. **Ses kapalıyken tam anlaşılırlık:** V2'deki `headerSeq` + `captionStyle: 'kinetic'` + `statPill` + `meter` dörtlüsü anlatımı sessizde de tamamen okunur kılar.
3. **Kalıp kırma (Anti-Şablon):** Arka arkaya iki bölüm aynı kanca türüyle, aynı harita kadrajıyla ve aynı cümle açılışıyla çıkmaz ([STYLE.md](../STYLE.md) + `yayinlar.csv` son 5 satır kontrolü).
4. **Hızlı kapak döngüsü:** Üretim bitince `promptlar/12-kapak.md` ve `npm run kapak` ile mutlaka en az 3 farklı formülden (`?nocap&nohead`) kapak üretilip `kapak-onizleme.png` incelenir.
5. **Bilgiyi hemen main'e/varsayılan dala aktar:** Paralel çalışan tüm ajanların aynı motor iyileştirmelerinden ve derslerden yararlanması için her iş bitiminde güncel dala (`origin/claude/clever-newton-v18p72` / `main`) senkronize edilip pushlanır.
