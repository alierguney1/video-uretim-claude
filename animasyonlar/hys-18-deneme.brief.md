# hys-18a-sabah ve hys-18b-ucak — brif (Instagram deneme reels)

`hys-18-uzun-gece` Instagram'da 8.758 izlenmede kaldı: %46,5 hemen geçti, %34,6 izlendi (25 Ara 2026). Sorun giriş ve uzunluk (48 sn).
Aynı konu, iki yeni kurgu. Eski videodan görüntü ya da cümle yok. Yayın kuralı: [docs/otomatik-yayin.md](../docs/otomatik-yayin.md).

| | 18a sabah (35 sn) | 18b uçak (34 sn) |
| --- | --- | --- |
| Tek cümle | En uzun gece bitti ama sabahlar hâlâ kararıyor | Hakkari'den Edirne'ye güneş mi önce varır, uçak mı? |
| Kanca | Ters köşe | Yarış |
| Mekanik | Saat 08:00'de sabit, takvim ilerliyor | 1 Ocak sabahı, dakika dakika yarış |
| Görsel | Düz harita, çalar saat, takvim, İstanbul gün şeridi | Eğik kabartma harita, uçak, iki kulvar |
| Sahneler | kanca → 34 il → 41 il → şerit → dönüş → tablo | ilk ışık → 81 dk → uçak → hız → Malatya/Ankara → İstanbul/Bolu → Edirne → tablo |

Veri: `node tools/hys-18-deneme.mjs` → `veri/hys-18/deneme.js` (NOAA, ufuk 90,833°, il merkezi, deniz seviyesi, ±2 dk).

- 08:00'de güneşi doğmamış il: 21 Aralık 34, 1–8 Ocak 41, 23 Şubat 0. Sınırdaki iller (Samsun, Amasya) ±2 dk payı içinde.
- İstanbul 21 Aralık → 4 Ocak: doğuş 08:25 → 08:29, batış 17:39 → 17:48.
- Hakkari–Edirne 1.536 km, ışık 80,9 dk (ortalama 1.140 km/sa). Uçak 900 km/sa kabulü: ışık varınca 323 km geride.
- Işık İstanbul'dayken (69. dk) uçak 32,4° doğuda, Bolu 31,6° doğuda: Bolu'ya varmamış.
