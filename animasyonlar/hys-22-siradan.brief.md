# hys-22-siradan — brif

Seri: Harita Yalan Söyler · Bölüm 22 · tek bölüm (lig dışı; lig kartonlarının görsel dilini kullanır).
Ali (11 Ara): fikir listesinden #2 "81 ili üst üste koydum: Türkiye'nin en sıradan ili", "viral olsun".

Durum: **brif + sahne listesi, onay bekliyor.** Kod yazılmadı.

**Tek cümle:** 81 ilin şeklini aynı boyda kartondan kesip üst üste koyunca ortaya bir "ortalama il" çıkıyor. Ona en çok
benzeyen il, yani **Türkiye'nin şekil olarak en sıradan ili, Kütahya** (%80,5). En tuhaf il **Edirne** (%28,8). Her ilin bir de
şekil ikizi var: **Isparta ile Kırşehir %82 aynı.**

## Veri (ekrandaki her sayı buradan)

`node tools/hys-22-siradan.mjs` → `veri/hys-22/siradan.json` / `.js` (`window.SIRADAN`).

**Model:** şekil hys-20 / hys-21 ile birebir aynı (geoBoundaries TUR ADM1, en büyük kara parçası, il merkezli Lambert azimutal
eşit alan, her il π alan). Ağırlık merkezleri üst üste, **kuzey yukarı, döndürme yok** (haritadaki hâli).
- Izgara 0,01 (1000×1000 hücre). Yoğunluk = bir noktayı örten il sayısı (en yoğun nokta 81 ilin 81'i).
- **Ortalama il** = 81 ilin **en az 41'inin** örttüğü bölge (çoğunluk şekli; alanı bir ilin %90'ı).
- **Benzerlik** = örtüşme / birleşim (IoU). Tam aynı şekil %100.
- **İkiz** = bir ile en yüksek IoU'lu diğer il.
- **Duyarlılık:** ızgara 0,02 ve "ortalama il alanı = bir il alanı" eşiğiyle 3 ek hesap + bağımsız ikinci ölçüt (diğer 80 ile
  ortalama benzerlik). **Kütahya dördünde de 1., Edirne dördünde de 81.** İlk 3 ve son 10 sabit.

| Bulgu | Değer |
| --- | --- |
| **1. Kütahya** | **%80,48** (ikinci ölçütte de 1.) |
| 2. Bartın · 3. Diyarbakır | %76,11 · %76,09 (fark 0,02 puan: berabere say) |
| 4.–9. | Aksaray 75,86 · Sivas 75,49 · Uşak 75,42 · Düzce 75,40 · Yozgat 74,82 · Bursa 74,76 |
| **81. Edirne** | **%28,75** (en tuhaf) |
| 80. Yalova · 79. İzmir · 78. Muğla · 77. Antalya | 33,47 · 35,83 · 40,44 · 40,51 |
| Büyükler | Konya 42. (63,4) · Ankara 50. (60,7) · İstanbul 57. (56,8) · İzmir 79. |
| Merkez sanılan | Kırşehir 13. (73,9) |
| **En benzer ikiz** | **Isparta ↔ Kırşehir %81,86** (Kütahya'nın ortalamaya benzerliğinden bile yüksek) |
| Diğer ikizler (karşılıklı) | Bursa ↔ Diyarbakır 79,3 · Uşak ↔ Zonguldak 80,1 · Çankırı ↔ Eskişehir 80,1 · Kahramanmaraş ↔ Van 77,8 · Konya ↔ Malatya 68,9 · Trabzon ↔ Iğdır 75,2 · Kütahya ↔ Aksaray 76,2 (16 karşılıklı çift) |
| En çok ikiz seçilen | Uşak (7 ilin ikizi) |
| İkizi en az benzeyen | İzmir → Osmaniye %49 (İzmir'e benzeyen il yok) |

**Dürüstlük notu (ekranda küçük):** "Her il aynı alana ölçeklendi · kuzey yukarı · adalar hariç (İstanbul: Avrupa yakası,
Çanakkale: Anadolu yakası) · ortalama il = 81 ilin en az 41'inin örttüğü alan".

## Normal insan testi

1. **Önceden fikri var mı?** Herkes kendi ilinin şeklini tanır. "Ortalama il" sorulunca çoğu kişinin aklına Kırşehir/Ankara
   (orta = sıradan) gelir: video bunu kırar.
2. **Kendisi sorar mı?** "Benim ilim kaçıncı?" ve "benim ilimin ikizi kim?" iki ayrı kişisel soru. Herkesin iki cevabı var.
3. **Kime gönderir?** Kütahyalıya ("sıradan çıktınız"), Edirneliye ("en tuhaf il sizsiniz"), Ispartalı ↔ Kırşehirli
   arkadaşa ("ikiziz"), Bursalı ↔ Diyarbakırlıya, İzmirliye ("size benzeyen il yok").

## Brif (15 parça)

1. **Rol:** animasyon yönetmeni + bilgi tasarımcısı. Deney ciddi, sonuç eğlenceli.
2. **Hedef:** "81 ili üst üste koydum. Ortalama il çıktı. En çok Kütahya benziyor, en az Edirne. Senin ilin kaçıncı?"
3. **Format:** ~38 sn (kural 30–40), 1080x1920, 60 fps, seslendirme (Charon, hys-21 ayarı) + `lib/ses.js` sentez. Reels / TikTok / Shorts.
4. **Sahne listesi:** aşağıda.
5. **Sanat yönü:** STYLE.md. Zemin `#0F1C26`. İl kartonları kâğıt `#E8E2D4` (hys-21 ile aynı karton dili, takipçi tanır).
   Üst üste binme **ekleyici ışık** gibi: az örtülen yer koyu, çok örtülen yer parlak kâğıt. Bu yoğunluk bulutu videonun imza görüntüsü.
   **Turuncu `#FF6B2C` = ortalama il kontürü** ve benzerlik yüzdesi. Inter 800/600 + IBM Plex Mono 500 (yüzde, sıra). İkonlar `IKON`.
6. **Hareket dili:** (1) Açılışta harita, iller batıdan doğuya kalkıp merkeze uçar, döner değil **kayarak** (kuzey yukarı kalır), üst üste biner.
   (2) Bir il "test edilirken" kontürün üstüne iner, örtüşen kısım turuncuya, taşan kısım koyulaşır; yüzde sayacı `textTab` ile.
   (3) Eleme ızgarası: 81 küçük şekil, sondan başa sönerek elenir; kalan sayacı.
7. **Yasaklar:** MOTION_RULES + uydurma yüzde yok (hepsi `siradan.json`); "sıradan" kelimesi her yerde "şekil olarak" bağlamıyla;
   dürüstlük notu ekranda; sonraki bölüm vaadi yok.
8. **Kanca türü:** **kurulum + soru** (önce açıklık kuralı). Son üç: 19 soru + kişisel, 20 gizem + yarım hareket, 21 kurulum + soru.
   Art arda 2. kez kurulum + soru (sınır 2). Farkı ilk karede: deney eylemi değil, **sonuç görüntüsü** (parlayan yoğunluk bulutu) da 0. karede görünür.
9. **Ara ödüller:** aşağıda.
10. **Gönderilme sebebi:** "Kütahya Türkiye'nin en sıradan ili çıktı" → Kütahyalı arkadaşa; "Isparta ile Kırşehir ikiz" → o iki ilden birine.
11. **Farklılık:** seride ilk kez **sıralama bir yarış ya da fizik değil, benzerlik**. Hareket yok, birleşme var (81 il tek şekle eriyor).
    Yeni görsel: yoğunluk bulutu. Yeni kişisel soru: ikiz il.
12. **Yayın paketi:** kapak 0. kare (yoğunluk bulutu + turuncu kontür + Kütahya kartonu yanında, "TÜRKİYE'NİN EN SIRADAN İLİ").
    Başlık taslağı: "81 ili üst üste koydum. En sıradan il belli oldu 😳" · etiketler #81il #harita #türkiye #kütahya #edirne ·
    AI etiketi: evet (sentetik ses) · kaynak: geoBoundaries TUR ADM1, hesap `tools/hys-22-siradan.mjs`.
13. **Hikâye omurgası:** istek (her il "normal" olmak ister / izleyici kendi ilini arar) · engel (81 il, tek kontür) · bedel (en tuhaf ilan edilmek).
    Orta nokta kırılması: 15 sn, büyük şehirlerin hiçbiri ilk 40'ta değil. Tuhaf detay: Isparta–Kırşehir ikizliği (%82) en sıradan ilin
    ortalamaya benzerliğinden yüksek.
14. **Döngü haritası:** aşağıda (`window.__beats`).
15. **Ses planı:** aşağıda.

## Sahne listesi (onay için)

| # | sn | Seslendirme (taslak) | Ekran | Geçiş nesnesi |
| :-: | --- | --- | --- | --- |
| 1 | 0–3,5 | "81 ilin şeklini aynı boyda kartondan kestim ve hepsini üst üste koydum." | Türkiye haritası (0. karede hareket); iller batıdan doğuya kalkıp aynı boya gelir, merkeze kayar, üst üste biner. Yoğunluk bulutu her inişte parlar. Başlık: "81 İL · ÜST ÜSTE" | İl kartonları |
| 2 | 3,5–7 | "Ortaya bu şekil çıktı: Türkiye'nin ortalama ili. Peki ona en çok hangi il benziyor?" | Bulutun ortasında turuncu kontür çizilir. "TÜRKİYE'NİN ORTALAMA İLİ". Küçük not: "81 ilin en az 41'inin örttüğü alan" | Turuncu kontür |
| 3 | 7–11 | "Önce en az benzeyen: Edirne. Yüzde 29. İzmir ve Yalova da dipte." | Edirne kartonu kontüre iner: dar uzun şekil iki uçtan taşar, sayaç %28,8, "81." · ardından İzmir 79. / Yalova 80. küçük | Edirne kartonu |
| 4 | 11–15 | "Büyük şehirler de sıradan değil: Konya 42., Ankara 50., İstanbul 57." | Üç karton yan yana mini kontürlerle, yüzdeler; dipnot "İstanbul: Avrupa yakası" | Üç mini kontür |
| 5 | 15–20 | "Merkezdeki Kırşehir bile 13. Sıradanlık başka yerde." | **Eleme ızgarası** 9×9 (plaka sırası), sondan başa sönerek: KALAN 81 → 3 sayacı; Kırşehir 13.'de yanıp söner | Izgara |
| 6 | 20–25 | "Son üç: Diyarbakır yüzde 76. Bartın da 76. Ama biri açık ara önde." | Üç karton kontür önünde; Diyarbakır / Bartın sayaçları aynı yerde durur (gerilim); 0,5 sn sessizlik | 3. karton (gizli, "?") |
| 7 | 25–29 | "Türkiye'nin şekil olarak en sıradan ili: KÜTAHYA. Yüzde 80." | **Büyük an:** "?" kartı Kütahya'ya döner, kontüre oturur, örtüşen alan turuncu parlar; IKON Kütahya; "%80,5 · 1." | Kütahya kartonu |
| 8 | 29–33 | "Bir de ikizler var: Isparta ile Kırşehir yüzde 82 aynı. Bursa'nın ikizi Diyarbakır." | İki çift üst üste kayar: Isparta+Kırşehir (en benzer), Bursa+Diyarbakır; küçük şerit: "Maraş ↔ Van · Konya ↔ Malatya" (tek izlemede kaçan detay) | Çift kartonlar |
| 9 | 33–38 | "Senin ilin kaçıncı, ikizi hangisi? Durdur, bul ve yorumlara yaz." | **Durdur-bul:** 81 ilin tam sırası, 3×27 (sıra · il · % · ikiz), Kütahya turuncu, Edirne en altta | Tablo |
| — | 38–39 | — | Harita geri gelir (son kare = ilk kare) | Harita |

## Ara ödüller

3,5 sn ortalama il kontürü · 9 sn Edirne %29 · 13 sn büyük şehirler ilk 40 dışı · 17 sn Kırşehir 13. · 22 sn Diyarbakır = Bartın ·
27 sn Kütahya · 31 sn Isparta–Kırşehir %82 · 32 sn Bursa–Diyarbakır (doğu–batı ikizi) · 35 sn tam tablo.

## Merak haritası / döngü haritası

| Döngü | Açılış sn | Soru | Kapanış sn |
| --- | --- | --- | --- |
| A | 0 | Üst üste koyunca ne çıkacak? | 3,5 (ortalama il) |
| B | 6 | Ona en çok hangi il benziyor? | 27 (Kütahya) |
| C | 7 | En tuhaf il hangisi? | 9 (Edirne) |
| D | 20 | Son üçten hangisi? | 27 |
| E (kapanış) | 33 | Benim ilim kaçıncı, ikizi kim? | 35 tablo + yorumlar |

**Ters köşe:** 15–20 sn, "ortadaki il ortalamadır" varsayımı (Kırşehir / Ankara) kırılır; 22 sn Karadeniz'in küçük Bartın'ı ile
güneydoğunun büyük Diyarbakır'ı aynı şekil.
**Kapanış / döngü:** "Durdur, bul ve yorumlara yaz." → son kare = ilk kare (harita).

## Ses planı

| sn | Görsel olay | Ses | Katman |
| --- | --- | --- | --- |
| 0–3,5 | 81 karton iniyor | her inişte kısa kâğıt "fıs" (perde artar), 81 tanesi dalga gibi | doku |
| 3,5 | kontür çizilir | `rise` → `chime` | vurgu |
| 9 | Edirne taşar | alçak `sub` | vurgu |
| 15–20 | eleme | sönen her il hafif `tick`, hızlanır | ritim |
| 24,5–25 | son üç | 500 ms sessizlik | büyük an üçlüsü |
| 25,2 | Kütahya | `pop` + seri imzası iki notalı `ping` | vurgu |
| 29–33 | ikizler kayar | iki yumuşak `pulse` | doku |
| 33–38 | tablo | `chime` | kapanış |

## Açık sorular (Ali)

1. **"Sıradan" kelimesi:** Kütahyalıları kızdırabilir ama yorum motoru bu. Alternatif: "en tipik". Öneri: başlıkta "sıradan",
   seslendirmede "şekil olarak en sıradan".
2. **İkiz bölümü (8. sahne):** 4 sn ekliyor. Kesilirse süre 34 sn; ama "ikizim kim?" ikinci yorum sorusu. Öneri: kalsın.
