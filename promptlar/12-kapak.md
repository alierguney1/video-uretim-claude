# 12 — Kapak (thumbnail) rehberi

Render sonrası, yayından önce her videoda 3 varyant üretilir; seçilen 0. kareye gömülür.

```bash
npm run kapak -- animasyonlar/<ad>.kapak.json             # 3 varyant + out/<ad>/kapak-onizleme.png
npm run kapak -- animasyonlar/<ad>.kapak.json --sec <ad>  # 0. kareye göm → <ad>-kapakli.mp4
```

Kanal ızgarası, arama, öneri rafı ve paylaşılan link tıklamasını kapak belirler.

## 1. Araştırma özeti (12 Kasım 2026)

Kaynaklar: vidIQ patlayan harita Shorts'ları (5–21× kanal ort., ör. "Countries With A Secret Twin" 462 B, "Countries That Look Like They Touch" 357 B, "Sweden vs Cameroon"), platform rehberleri, Paddy Galloway (kesin CTR yok; ilkeler tutarlı).

- **Tek fikir/odak** (1 sn'de okunur) · **2–5 kelime, kalın büyük harf** (Anton/Impact, beyaz + sarı vurgu + kalın siyah kontur/gölge).
- **Merak boşluğu** (soruyu sor, cevabı verme; tıklamanın %80–90 psikoloji, %10–20 tasarım).
- **Yönlendirici** kırmızı ok/halka + duygu emojisi (🤔 🤯 👀) · **bayrak = anında tanıma** · **karşılaştırma** ("A mı B mi?") · **yüksek kontrast**.
- İlk kapak hataları (`hys-03`, `hys-10`): küçük/ince yazı, altyazı kutusu, 3–4 yarışan metin katmanı, %25 boyutta okunmaz.

## 2. Altı kapak formülü (en az 3 farklı formül dene)

| Formül | Örnek metin | Görsel | Ne zaman |
| --- | --- | --- | --- |
| **İmkânsız iddia** | BU SAHİLDEN *BAŞKA ÜLKE* GÖRÜNÜYOR | Kanıt anı + ok | Büyük an görselse |
| **Sayı şoku** | İL MERKEZİ 179 KM / *KIBRIS 76 KM* | Mesafe çizgisi + rozet | İki karşılaştırılan sayı |
| **Karşılaştırma** | HANGİSİ *BÜYÜK?* | İki bayraklı şekil | Alan/boyut/mesafe yarışı |
| **Kendi ilin** | İLİN HANGİ *BAŞKENTLE* AYNI HİZADA? | 81 il haritası, ikonlar | Durdur-bul il videoları |
| **Gizem nesnesi** | BU *NERESİ?* | Tek nokta/şekil + "?" + halka | Cold open bölümleri |
| **Yanlış inanış** | HARİTA *YALAN* SÖYLÜYOR | Yanlış (kâğıt) vs gerçek (turuncu) | Mercator/boyut yanılgısı |

## 3. Kurallar

**Metin**
- 2–5 kelime, ≤3 satır; başlığı tekrar etme, tamamla. Cevabı (ve kullanıcının yasakladığı kelimeyi, ör. "Tunus") yazma.
- **Anton**, Türkçe büyük harf (`toLocaleUpperCase('tr')`: i→İ), 130–160 px, vurgu `*sarı*`.
- İsteğe bağlı `alt`: **Inter 900**, 60–70 px, ≤5 kelime (genelde soru).

**Kompozisyon (1080×1920)**
- Başlık y 250–750 (sola hizalı), özne y 700–1300, `alt` y 1450–1620.
- **IG/TikTok 3:4 ızgara:** üst/alt ~240 px kesilir → kritik her şey y 240–1680 arasında.
- **YouTube:** sağ alt düğmeler ve alt 300 px boş.
- `zoom` 1,15–1,4 + `dy` ile özneyi büyüt; ≤1 ok/halka, 1 emoji, ≤2 bayrak, toplam ≤4 görsel öğe.
- Altyazı ve başlık bandı girmez (`?nocap&nohead`).

**Renk ve dürüstlük**
- Videodan kare → kimlik korunur. Kapakta "gölge yok" kuralı askıda (kontur/gölge serbest).
- Sarı (`#FFD23F`) yalnız kapak vurgusu; turuncu (`#FF6B2C`) "gerçek". Açık zeminde otomatik koyu geçiş yetmezse `karart: 0.3`.
- Her iddia videoda kodla hesaplanmış; abartı olur, yalan yok ("Afrika'dan güneyde" değil "2 başkentinden güneyde"). Siyasi sembol yok; tartışmalı yerde bayrak yok (ör. Kıbrıs). `MOTION_RULES §3b` geçerli.

## 4. Süreç

1. Senaryo bitince `animasyonlar/<ad>.kapak.json` yaz (≥3 farklı formül; temiz/sade kare `t` kontak sayfasından).
2. `npm run kapak -- animasyonlar/<ad>.kapak.json` → `out/<ad>/kapak-onizleme.png` **Read ile aç** (≤3 tur):
   - [ ] %25 boyutta okunuyor mu? 1 sn'de tek fikir mi?
   - [ ] IG/TT 3:4 ve YT 16:9 (bulanık yanlar) kırpmada sağlam mı?
   - [ ] Açık temada kenarlar kayboluyor mu? Cevap gizli mi? Ok/halka doğru yerde mi?
3. Önerilen varyantı tek satır gerekçeyle sun (üçünü de göster; opsiyonel: `vidiq_score_thumbnail`).
4. `npm run kapak -- … --sec <varyant>` → 0. kareye gömer (1/60 sn; süre/ses değişmez):
   - **YT Shorts:** ilk kare (mobil Studio'da `kapak-<varyant>.png` yükle) · **TikTok:** ilk kare (metin ekleme) · **IG:** Kapağı düzenle → Kameradan yükle → profil ızgarasını kontrol et.
5. Yayında `<ad>-kapakli.mp4` kullan; PNG'leri `/mnt/project-files/<bölüm>/` klasörüne kopyala.
6. `yayinlar.csv` `notlar`: `kapak: <formül>`. 10 videoda bir formül karşılaştırması.

## 5. Spec referansı

Örnek: `animasyonlar/hys-10-anamur.kapak.json` (alan tanımları `tools/kapak.mjs` başında):
`t`, `zoom {x,y,olcek,dx,dy}`, `karart`, `baslik[]`, `baslikY`, `boyut`, `alt`, `altY`, `oklar[]`, `halkalar[]`, `emoji[]` (`lib/ikon-seti.js`: thinking-face, exploding-head, eyes, red-question-mark, fire…), `bayraklar[]` (ISO), `etiketler[]` (sarı rozet).

Ok: `x,y` uç; `aci` gövde yönü (0 sağ, 90 aşağı, 180 sol).
Zoom koordinatı: `x' = zx + (x − zx)·olcek + dx`, `y' = zy + (y − zy)·olcek + dy`.
