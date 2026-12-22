# STYLE.md — "Harita Yalan Söyler"

Kanalın tanınmasını sağlayan sabitler. Burada yazmayan her şey serbest.

- **Vaat:** bildiğini sandığın harita, mesafe, il, saat aslında başka türlü. Konu gündelik hayata ve "benim ilim"e değsin.
- **Renkler:** okyanus `#0F1C26` · kâğıt `#E8E2D4` · yazı `#F4F1EA` / `#8FA1AD`. **Turuncu `#FF6B2C` = gerçek olan**; süs için kullanılmaz.
- **Yazı:** Inter (başlık, metin), IBM Plex Mono (sayılar).
- **Görünüm:** düz ve keskin, kâğıt ve karton hissi. Bayrak ve il ikonları çıkartma gibi (`lib/ikon-katmani.js`).
- **Harita omurgadır:** diğer görseller ondan doğar, ona döner. Son kare ilk kareye bağlanırsa iyi olur.
- **Ses:** Gemini TTS, Charon, enerjik, `atempo 1.12`. Gerçek ortaya çıkınca iki notalı "ping".

**Kapakta** renkler daha canlı olabilir: 2–5 kelime, kalın Anton, sarı `#FFD23F` vurgu, tek odak. Soruyu sorar, cevabı vermez.
Önemli her şey y 240–1680 arasında (3:4 ızgara kırpması).

**Hesap:** alan `d3.geoArea × R²` (R = 6371,0088 km), mesafe `d3.geoDistance`, rota `d3.geoInterpolate`.
