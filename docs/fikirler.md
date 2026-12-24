# Fikirler (`Harita Yalan Söyler`)

Ekrandaki her sayı kodda gerçek veriden hesaplanır ([STYLE.md](../STYLE.md)). Yeni fikir ve bölüm kararı buraya eklenir.

## Seri durumu

| Bölüm | Konu | Kanca türü | Durum |
| --- | --- | --- | --- |
| `01`–`08` | Kırşehir, Grönland, Rota, Paralel, Sandy, Diomede, Sülün, Samoa | karışık | Yayında / hazır |
| `09-plaka` | 81 ili plaka sırasıyla gezsen (`46.555` / `6.948 km`) | Sayı şoku | Üretildi |
| `10-anamur` | En güney Anamur değil (Hatay) | Gizem | Yayında |
| `11-kuzey` | En kuzey Sinop değil (Kofçaz) | İtiraf / düzeltme | Yayında |
| `12-bati` | En batı Babakale değil (Gökçeada) | Yanlış inanış + geri sayım | Üretildi; **açık cliffhanger: "Peki en doğu ucu?"** |

## Sırada

- **`hys-13-dogu`** — 12'nin açık bıraktığı soru (Dilucu / Iğdır). Koordinat en az iki bağımsız kaynakla doğrulanmadan yazılmaz.
- **`hys-09-gunes`** — "21 Aralık'ta güneş ilinde kaçta doğuyor?" Veri, ses ve brif hazır (`veri/hys-09/gunes-2026-12-21.json`).
  Mevsimlik pencere 1–21 Aralık; sonraki yıl için veri yeniden hesaplanır.
- **`hys-09-baskentler`** — "43 il Ankara'dan çok yabancı başkente yakın". Veri hazır; "Erivan'a Ankara'dan yakın 23 il" gibi parçalanabilir.

## Havuz

| Fikir | Şok | Kanca | Veri / doğrulama |
| --- | --- | --- | --- |
| `hys-voronoi` | Sınırlar "en yakın il merkezine" göre çizilse kim büyür? | Görsel paradoks | `veri/iller.topo.json`, küresel Voronoi |
| `hys-istanbul-esit` | En az nüfuslu kaç il bir İstanbul eder? | Tahmin et | Güncel TÜİK ADNKS, tarihi ekranda |
| `hys-plaka-senin-ilin` | 81 il turuna kendi ilinden başlasan kaç km? | Yorumdan devam | `veri/hys-09/plaka.json` algoritması |
| `hys-ilce-komsusu` | Komşu il merkezine 2–3 kat yakın ilçeler | — | Her ilçe koordinatı iki kaynaktan |
| `hys-gol-olcegi` | Van Gölü birden çok ilden büyük | Söküp üstüne taşıma | Alan poligondan |
| `hys-meridyen-ikizleri` | Aynı anda öğleyi yaşayan şehirler | — | Boylam hesabı |
| `hys-sinir-komsu` | En uzun kara sınırı + çoklu ülke sınırı illeri | — | Kıyı/girinti etkisi için dürüstlük notu |

İşe yarayanlar: durdur-bul listesi ve gizli detay (`70 Karaman === #70`), `headerSeq` + kinetik altyazı + `statPill` + `meter`,
en az 3 farklı formülden kapak.

## Yön arayışı: haritada hikâyeler (2026-12-24, henüz karar değil)

Kanalı "Harita Yalan Söyler"den, geo data ile haritanın üstünde hikâye anlatan daha geniş bir şeye çevirme isteği.
Daha yüksek render kalitesi için Blender ya da başka araç denenebilir. İlham:
[Jakarta, rebuilt in code](ilham/jakarta-rebuilt-in-code.md).

Denenecekler (araştırılmadı):

- 8–10 sn'lik tek sahne testi: aynı yer three.js ve Blender ile; görünüş ve render süresi karşılaştırılır.
- Veri: OpenStreetMap (bina, yol; atıf zorunlu), Copernicus / SRTM (arazi). `galata-1682` bu verilerle Godot'ta sokak kuruyor.
