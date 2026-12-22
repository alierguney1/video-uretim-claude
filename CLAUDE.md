# CLAUDE.md

Bu repo kodla (Canvas 2D / SVG / Three.js) animasyon üretir; görüntü modeli yok. Kurallar: [MOTION_RULES.md](MOTION_RULES.md),
seri kimliği: [STYLE.md](STYLE.md).

## İş akışı

1. **Brif** → `animasyonlar/<ad>.brief.md`, [promptlar/02-brif.md](promptlar/02-brif.md)'deki 12 parça. Zorunlu satırlar: kanca türü,
   ara ödüller, merak haritası ([promptlar/03-senaryo.md](promptlar/03-senaryo.md), en az 5 merak aracı), gönderilme sebebi, farklılık.
   Önce son brifleri ve `yayinlar.csv`'yi oku.
2. **Sahne listesi + süreler + geçiş nesneleri.** Göster, **onay al**; onaydan önce kod yazma.
3. **Kod:** `template.html`'i kopyala; en alttaki sözleşme bloğuna dokunma.
4. `npm run check -- animasyonlar/<ad>.html` temiz geçmeli.
5. `npm run contact -- animasyonlar/<ad>.html` → `out/<ad>/contact.png`'yi **Read ile aç ve bak**. Buna bakmadan "bitti" deme.
6. **Cilalama:** [promptlar/10-cilalama.md](promptlar/10-cilalama.md), en fazla 3 tur, her başlıkta 8+.
7. `npm run render -- animasyonlar/<ad>.html` (ses dosyası varsa `--audio dosya.mp3`).
8. **Kapak:** [promptlar/12-kapak.md](promptlar/12-kapak.md), en az 3 varyant → `npm run kapak -- animasyonlar/<ad>.kapak.json`, önizlemeyi
   aç, `--sec <varyant>` ile göm. Yayında `<ad>-kapakli.mp4` kullanılır.
9. **Kayıt:** `yayinlar.csv`'ye satır; kullanıcı metrikleri verince doldur.

Fikirler: [docs/fikirler.md](docs/fikirler.md). Paralel ajanlar çalıştığı için başlamadan `git fetch origin`; `check` temizse
değişiklikleri bekletmeden varsayılan dala (`claude/clever-newton-v18p72`) pushla.

Kullanıcı kare ile konuşabilir ("12 kare geciktir"; 60 kare = 1 sn). Düzeltmeden sonra ilgili anı göster:
`npm run contact -- animasyonlar/<ad>.html --times 4.2,4.4`.

## Tuzaklar

- **Gerçek veri:** kullanıcının vermediği sayı, özellik, müşteri uydurma; hesaplanabiliyorsa kodda hesapla.
- **Türkçe glifler** ayrı font alt kümesinde; yeni fontu `CONFIG.fonts`'a ekle (şablondaki `GLYPHS` yükler).
- **Değişen sayı** için `textTab()`; canvas'ta tabular rakam yok, sayaç titrer.
- **Easing taşması** boyutu negatife düşürür, `roundRect` hata fırlatır: `Math.max(0, …)`.
- **Canvas durumu** (`lineCap`, `setLineDash`, `globalAlpha`…) kareler arası sızar; şablondaki `save()/restore()` yapısını koru.
- **Olay zamanı** kare sayacıyla değil, ters hesapla bulunur. Sesler `SOUNDS` listesinde.
- **Three.js:** `preserveDrawingBuffer: true`, `__setTime(t)` içinde `renderer.render`.
- **`headerBand()`** `EP.draw()`'dan sonra üst 610 px'e gölge basar; net kalacak rozet ve tabloyu `EP.header(t, g)` içinde çiz.
- **Yavaş render:** 50m dünya poligonları kare başına ~160 ms; bölgeye göre bbox filtresi + kamera sabitken `BG_CACHE`.
- **`⏸` gibi karakterler** emoji kutusu basar; vektör çiz (`drawPauseBars()`, `lib/ikonlar.js`).
- **Tam ekran tablo** arkasında önceki sahne hayalet kalmasın; son 0,65 sn'de ilk kareyi geri kur (döngü).
- **İkonlar:** `ikonlar.js`, `ikon-seti.js`, `iller.js`, `ikon-katmani.js`, `harita-motoru.js`'den önce yüklenir.
- **CDN engelliyse** `tools/lib.mjs` aynı sürümü npm paketinden sunar (`.cache/cdn/`).
