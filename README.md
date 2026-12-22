# video-uretim-claude

Claude ile **sadece kodla** animasyon üretme hattı: görüntü modeli yok, hazır görsel yok,
her piksel `draw(t)` ile çiziliyor. Shorts / Reels / TikTok için dikey, YouTube için yatay.

Claude video çizmez, videoyu çizen makineyi yazar. Bu yüzden düzenlemek kolay (bir sayıyı
değiştirirsin), tekrarlanabilir (aynı `t` her zaman aynı kare) ve hassas (yazı, grafik, formül
kusursuz). Zayıf olduğu yer gerçekçi insan yüzü ve kamera görüntüsü; bu yöntem *tasarlanmış hareket* için.

## Hızlı başlangıç

```bash
cp template.html animasyonlar/benim-videom.html   # sözleşmesi hazır iskelet
npm run check   -- animasyonlar/benim-videom.html # sözleşme + determinizm denetimi
npm run contact -- animasyonlar/benim-videom.html # out/benim-videom/contact.png
npm run render  -- animasyonlar/benim-videom.html # out/benim-videom/benim-videom.mp4
```

Tarayıcıda önizleme: dosyayı aç (tıkla: oynat · ←/→ kare). `?t=3.2` o anı gösterir,
`?guides=1` güvenli alanları çizer.

Gereksinimler: Node 18+, Playwright (Chromium) ve FFmpeg. Bağımlılık kurulumu yok; Playwright
bulunamazsa araç ne kuracağını söyler.

## Dosyalar

| Dosya | Ne |
| --- | --- |
| [CLAUDE.md](CLAUDE.md) | Tek kural dosyası: 5 değişmez kural, akış, teknik sözleşme, tuzaklar |
| [template.html](template.html) | Çalışan iskelet: `__setTime`, `?t=`, mulberry32, easing seti, tabular rakam, Web Audio + offline WAV |
| [tools/check.mjs](tools/check.mjs) | `Math.random`, tüm karelerde hata, determinizm, `?t=`, ilk saniye hareketi, font sayısı |
| [tools/contact.mjs](tools/contact.mjs) | Her sahnenin başı/ortası/sonu + geçişler, güvenli alan katmanıyla kontak sayfası |
| [tools/tts.mjs](tools/tts.mjs) | `npm run tts -- animasyonlar/<ad>.voice.json`: Gemini TTS ile cümle cümle seslendirme (önbellekli), zaman çizelgesi ve animasyondaki `VO` bloğu |
| [tools/firsat.mjs](tools/firsat.mjs) | `npm run firsat`: YouTube Data API + Gemini ile video türü bazında talep/arz (fırsat) raporu. Bkz. [docs/firsat-analizi.md](docs/firsat-analizi.md) |
| [lib/harita-motoru.js](lib/harita-motoru.js) | "Harita Yalan Söyler" seri motoru: küre/Mercator, altyazı, etiket, ses, render sözleşmesi |
| [lib/ikon-katmani.js](lib/ikon-katmani.js) | Bayrak + il ikonu katmanı (çıkartma görünümü): 81 il eşlemesi `lib/ikonlar.js`, emoji/bayrak seti `lib/ikon-seti.js` (MIT, `npm run ikon-seti` üretir), katalog `npm run ikonlar` |
| [STYLE.md](STYLE.md) | Seri kimliği (sabit): palet, yazı tipleri, hareket dili, ses |
| [tools/render.mjs](tools/render.mjs) | Paralel kare kare PNG → FFmpeg H.264 MP4; sentez sesi + kütüphane efektleri (`__sfx`) + `--audio`, −14 LUFS |
| [docs/fikirler.md](docs/fikirler.md) | Neyin işe yaradığı, bölümler, sıradaki fikirler |
| [docs/ses-rehberi.md](docs/ses-rehberi.md) | Ses tasarımı: katmanlar, seviyeler, kurallar, lisanslı kaynaklar, kullanım |
| [lib/ses.js](lib/ses.js) | Ortak ses motoru: ZzFX 8-bit (MIT), kod sentezi (yükseliş, darbe, dalga, rüzgâr…), kütüphane dosyaları, seslendirme altında kısma |
| [ses/kutuphane/](ses/kutuphane/) | CC0 ses kütüphanesi (Kenney: RPG, Impact, Interface, Digital; 343 dosya). `npm run sesler` katalog + dinleme sayfası (`index.html`) üretir |
| [docs/platform-notlari.md](docs/platform-notlari.md) | Instagram / YouTube / TikTok algoritmaları ve AI içerik kuralları (Kasım 2026) |
| [docs/kutuphaneler.md](docs/kutuphaneler.md) | Kütüphaneler ve her birini `draw(t)`'ye nasıl bağlayacağın |
| [animasyonlar/ornek-yuzde-bir.html](animasyonlar/ornek-yuzde-bir.html) | Örnek: "Her gün %1 daha iyi → 1 yılda 37,8x" (10 sn, dikey, sesli) |

İş akışı ve kurallar: [CLAUDE.md](CLAUDE.md).

## Kaynak

Kurallar ve yaklaşım [eraycoskunai/opus-animasyon-rehberi](https://github.com/eraycoskunai/opus-animasyon-rehberi)
([@AIMevzulari](https://x.com/AIMevzulari)) rehberinden alınıp bu repoda çalışan araçlara
dönüştürüldü ve platform notlarıyla genişletildi.
