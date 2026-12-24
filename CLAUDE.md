# CLAUDE.md

Bu repo kodla (Canvas 2D / SVG / Three.js) dikey video üretir; görüntü modeli yok, her piksel `draw(t)` ile çizilir.
Kanal: **Harita Yalan Söyler** (`hys-`), kimliği [STYLE.md](STYLE.md). Fikirler: [docs/fikirler.md](docs/fikirler.md).

**Kanca, yapı, sahne sayısı, kamera, görsel dil, tempo ve anlatım sana ait.** Aşağıdakiler dışında kural yok. Önceki bölümler
örnek değil geçmiştir: aynı kalıbı tekrarlamak yerine yeni bir şey dene.

## Değişmez 5 kural

1. **Uydurma yok.** Ekrandaki her sayı kodda gerçek veriden hesaplanır ya da kaynağı açıklamada yazılır.
2. **İlk 2 saniyede ne izlediğimiz belli.** 0. karede hareket var; ses kapalıyken de anlaşılır.
3. **Telefonda okunur.** Yazı büyük, kısa, yeterince ekranda; üst %12, alt %20 ve sağ %12'de önemli bir şey yok.
4. **Kimse aşağılanmaz.** Siyaset, din, etnik köken, kulüp yok. Görsel ve sesin lisansı bizde ya da serbest (MIT / CC0).
5. **Bitti demeden önce bak.** Kontak sayfasını Read ile aç, gördüğün sorunu düzelt.

## Ali'nin tercihleri (iyi bir sebebin varsa esnet, söyle)

- Süre 30–40 sn (veri: [docs/metrikler-2026-12-05.md](docs/metrikler-2026-12-05.md)). Konu insanların zaten merak ettiği bir şey.
- Son cümle yorum çağrısı ("… Yorumlara yaz."). Gelecek bölüm sözü verilmez.
- İller sıralanıyorsa 81 ilin tam listesi 3–4 sn "durdur-bul" olarak görünür.
- MP4 verirken YouTube, Instagram ve TikTok metinleri kopyalanabilir bloklarla aynı mesajda gelir.

## Akış

1. Fikri seç, `animasyonlar/<ad>.brief.md`'ye kısaca yaz: tek cümle, veri + kaynak, sahneler. Kullanıcı istemedikçe onay bekleme.
2. `template.html` ya da `lib/harita-motoru.js` ile kodla. Seslendirme: `npm run tts -- animasyonlar/<ad>.voice.json`.
3. `npm run check -- animasyonlar/<ad>.html`, sonra `npm run contact -- …` → `out/<ad>/contact.png`.
4. `npm run render -- animasyonlar/<ad>.html --audio ses/<ad>/voice.wav`.
5. Kapak: `<ad>.kapak.json` → `npm run kapak -- …`, `--sec <varyant>` ile 0. kareye göm (alanlar `tools/kapak.mjs` başında).
   Yayında `<ad>-kapakli.mp4` kullanılır.
6. Yayın: `<ad>.yayin.json` ([docs/otomatik-yayin.md](docs/otomatik-yayin.md)). `"onay": true` ve `main`'de olan **otomatik yayınlanır**;
   Ali videoyu görmeden `true` yapma.

Her adımda dalına commit + push et; sadece konteynerde kalan iş olmasın. Başlamadan `git fetch origin`, güncel hat `main`.

**MP4'ler de saklanır (Ali, 24 Ara 2026).** Bu repo herkese açık, `*.mp4` burada git'e girmez. Teslim edilen her videonun
`<ad>-kapakli.mp4` dosyası private medya reposuna (`alierguney1/video-uretim-medya`) `<ad>/` klasörüyle push edilir.
Kullanıcı kare ile konuşabilir (60 kare = 1 sn); düzeltilen anı `npm run contact -- … --times 4.2,4.4` ile göster.

## Teknik sözleşme (araçlar buna dayanır)

`draw(t)` zamanın saf fonksiyonudur: kareler arası biriken durum ve `Math.random` yok (tohumlu üreteç kullan). Sayfada
`window.__setTime(t)`, `__duration`, `__cover` olur; `?t=3.2` o anı çizer. Motor ve şablon bunu hazır verir. Ses hedefi −14 LUFS.

## Tuzaklar

- **Türkçe harfler** ayrı font alt kümesinde: yeni fontu `CONFIG.fonts`'a ekle. Değişen sayıda `textTab()` (yoksa titrer).
- **Easing taşması** boyutu negatife düşürür, `roundRect` patlar: `Math.max(0, …)`.
- **Canvas durumu** (`globalAlpha`, `setLineDash`…) kareler arası sızar: `save()/restore()`.
- **`headerBand()`** üst 610 px'e gölge basar; orada net kalacak şeyi `EP.header(t, g)` içinde çiz.
- **Yavaş render:** 50m dünya poligonları kare başına ~160 ms; bölgeye göre filtrele, sabit kamerada önbelleğe al.
- **`⏸` gibi karakterler** emoji kutusu basar; vektör çiz.
- **Script sırası:** `ikonlar.js`, `ikon-seti.js`, `iller.js`, `ikon-katmani.js`, sonra `harita-motoru.js`.
- **Three.js:** `preserveDrawingBuffer: true`, `__setTime(t)` içinde `renderer.render`.
- **Deniz rotası** karadan geçebilir: ara noktaları `d3.geoContains(LAND, p)` ile denetle.
- **CDN engelliyse** `tools/lib.mjs` aynı sürümü npm paketinden sunar (`.cache/cdn/`).
- **Sesi duyamazsın:** spektrogram çiz, olay saniyelerini gözle doğrula ([docs/ses-rehberi.md](docs/ses-rehberi.md)).
