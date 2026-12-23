# hys-25-yagmur — "Erzurum'a düşen yağmur üç ayrı denize gidiyor"

**Tek cümle:** Birbirine ~1 km uzaklıkta düşen üç damla Karadeniz'e, Hazar'a ve Basra'ya gidiyor; 81 il merkezinin damlası da gerçek nehirlerden denize akıyor.

**Veri** (`tools/hys-25-yagmur.py` → `veri/hys-25/yagmur.js`)
- HydroSHEDS HydroBASINS v1c (seviye 12) ve HydroRIVERS v1.0 (Lehner & Grill, 2013; atıfla serbest).
- İl sınırı ve merkezleri: `lib/iller.js` (Natural Earth 1:10m, GeoNames).
- Damla yolu: il merkezine en yakın nehir kolu, NEXT_DOWN zinciriyle sonuna kadar.
- Toprağın payı: her ilin içinde ~3 km aralıklı noktalar, havzalarının vardığı yer (cos ağırlıklı).
- Van Gölü havzası HydroBASINS'te Dicle'ye bağlı görünüyor; gerçekte kapalı olduğu için öyle işlendi.
- Görseller (`tools/hys-25-doku.py`): AWS Terrain Tiles yükseklik, Natural Earth kıyı/göl/sınır.

**Sayılar:** Erzurum toprağı %37,5 Karadeniz, %35,1 Basra, %27,4 Hazar. Üç damla: 206 km, 1.072 km, 2.844 km.
En uzun merkez yolu Ağrı → Basra 2.937 km. Türkiye yüzölçümünün %22,5'i Basra, %11'i kapalı havza.

**Sahneler:** üç damla düşer → üç yol → 81 damla ve deniz sayaçları → Ağrı'yı takip → toprağın payı → Konya (yol bitiyor) → 81 il durdur-bul → başa döner.
