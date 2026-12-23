# hys-28-zirve — "En yüksek dağa çıkarsan en çok ili görür müsün?"

**Tek cümle:** Türkiye'nin zirvesi Ağrı'dan 13 il, Kayseri'deki Erciyes'ten 21 il görünüyor.

**Veri** (`tools/hys-28-zirve.py`, `tools/hys-28-doku.py` → `veri/hys-28/doku.js`)
- Yükseklik: AWS Terrain Tiles (z9, ~240 m); il sınırları `lib/iller.js`, ülke/kıyı Natural Earth 1:10m.
- Görüş analizi: zirveden her yöne ışın; Dünya eğriliği + standart kırılma (k = 0,13). Zemin doğrudan görünüyorsa sayılır.
- 20 zirve tarandı. Erciyes 21, Demirkazık 19, Hasan 18, Uludağ 18 … Ağrı 13, Cilo 5.
- Ağrı'nın gördüğü alanın %54'ü Türkiye dışında. Erciyes'ten en uzak görülen il Çankırı (en az 273 km).
- Varsayım: hava tertemiz. Gerçekte pus yüzünden bu mesafeler nadiren görülür. Ağaç ve bina hesaba katılmadı.

**Sahneler:** Ağrı yakın plan → "Değil." → ışık Ağrı'dan yayılır, il sayacı 13 → sınır ötesi pembe %54 → Erciyes'e uçuş → ışık, 21 il → Çankırı / Gaziantep / Hatay bakış çizgileri → "İlin hangi dağdan?" tablosu → başa döner.
