# hys-30-baraj — brif

**Tek cümle:** Atatürk Barajı'nın tüm suyunu (48,7 milyar m³) İstanbul'un içine döksek ilin %31'i sular altında kalır
(su 72 m'ye çıkar); Yalova'da %47, Sivas'ta %1,5.

## Veri ve model
`python3 tools/hys-30-baraj.py` → `veri/hys-30/baraj.js`

- Hacim 48,7 milyar m³ (Atatürk Barajı toplam göl hacmi, DSİ değeri; Wikipedia ve AA aynı rakamı verir).
- Arazi: AWS Terrain Tiles (terrarium), ~250 m hücre; il sınırı Natural Earth 1:10m; kara maskesi GSHHG (tam çözünürlük).
- Model: il sınırı ve kıyı boyunca sızdırmaz duvar; su her çukurda aynı seviyeye gelir (küvet modeli). Sızma, buharlaşma,
  barajlar, mevcut göller ayrıca hesaplanmadı. Deniz seviyesinin altındaki hücreler 0 sayıldı.
- Küpün kenarı: 48,7 milyar m³'ün küp kökü = 3,65 km. 3B görselde yükseklik abartılı (küp hariç).

## Sahneler
1. Küp İstanbul'un üstünde (0. karede), ölçüsü. 2. Duvar örülür, küp boşalır, % sayacı gerçek hacim-seviye eğrisinden.
3. Yalova, Sivas karşılaştırması. 4. 81 il tablosu (durdur-bul) ve yorum çağrısı.
