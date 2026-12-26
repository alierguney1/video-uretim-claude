# CLAUDE.md

Kodla (Canvas 2D / SVG / Three.js) animasyon; görüntü modeli yok. Kurallar: [MOTION_RULES.md](MOTION_RULES.md) · kimlik: [STYLE.md](STYLE.md) · fikirler: [docs/fikirler.md](docs/fikirler.md).

## İş akışı

1. **Brif** → `animasyonlar/<ad>.brief.md` ([promptlar/02-brif.md](promptlar/02-brif.md), 12 parça). Zorunlu: kanca türü, ara ödüller, merak haritası ([promptlar/03-senaryo.md](promptlar/03-senaryo.md), ≥5 araç), gönderilme sebebi, farklılık. Önce son brifleri ve `yayinlar.csv`'yi oku.
2. **Sahne listesi + süre + geçiş nesneleri.** Göster, **onay al**; önce kod yazma.
3. **Kod:** `template.html` kopyala; en alttaki sözleşme bloğuna dokunma.
4. `npm run check -- animasyonlar/<ad>.html` temiz geçmeli.
5. `npm run contact -- animasyonlar/<ad>.html` → `out/<ad>/contact.png`'yi **Read ile aç**. Bakmadan "bitti" deme.
6. **Cilalama:** [promptlar/10-cilalama.md](promptlar/10-cilalama.md) (≤3 tur, her başlık 8+).
7. `npm run render -- animasyonlar/<ad>.html` (ses varsa `--audio dosya.mp3`).
8. **Kapak:** [promptlar/12-kapak.md](promptlar/12-kapak.md) (≥3 varyant) → `npm run kapak -- animasyonlar/<ad>.kapak.json`, önizlemeyi aç, `--sec <varyant>` ile göm. Yayında `<ad>-kapakli.mp4`.
9. **Kayıt:** `yayinlar.csv`'ye satır; metrikler gelince doldur.

Paralel ajanlar: başlamadan `git fetch origin`; `check` temizse `claude/clever-newton-v18p72` dalına pushla. Kare dili: 60 kare = 1 sn; kontrol: `npm run contact -- animasyonlar/<ad>.html --times 4.2,4.4`.

## Tuzaklar

- **Gerçek veri:** kullanıcının vermediği sayı/özellik/müşteri uydurma; hesaplanabiliyorsa kodda hesapla.
- **Türkçe glifler:** ayrı alt küme; yeni fontu `CONFIG.fonts`'a ekle (`GLYPHS` yükler).
- **Değişen sayı:** `textTab()` kullan (canvas'ta tabular yok, sayaç titrer).
- **Easing taşması:** `roundRect` negatifte hata verir → `Math.max(0, …)`.
- **Canvas durumu** (`lineCap`, `setLineDash`, `globalAlpha`…) sızar → `save()/restore()` koru.
- **Olay zamanı:** kare sayacı değil ters hesap; sesler `SOUNDS` listesinde.
- **Three.js:** `preserveDrawingBuffer: true`, `__setTime(t)` içinde `renderer.render`.
- **`headerBand()`** `EP.draw()` sonrası üst 610 px'e gölge basar; net rozet/tabloyu `EP.header(t, g)` içinde çiz.
- **Yavaş render:** 50m poligon ~160 ms/kare → bölge bbox filtresi + sabit kamerada `BG_CACHE`.
- **`⏸` vb. karakterler** emoji kutusu basar → vektör çiz (`drawPauseBars()`, `lib/ikonlar.js`).
- **Hayalet sahne:** tam ekran tablo arkasında önceki sahne kalmasın; son 0,65 sn ilk kareye dön (döngü).
- **İkon yükleme sırası:** `ikonlar.js`, `ikon-seti.js`, `iller.js`, `ikon-katmani.js`, `harita-motoru.js`'den önce.
- **CDN engeli:** `tools/lib.mjs` aynı sürümü `.cache/cdn/`'den sunar.
