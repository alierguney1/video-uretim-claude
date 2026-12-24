# hys-32-kiyi — brif

**Tek cümle:** Türkiye anakarasının kıyısı 200 km'lik cetvelle 2.796 km, 1 km'lik cetvelle 5.893 km çıkar; cetvel kısaldıkça kıyı
uzar (kıyı paradoksu).

## Veri
`python3 tools/hys-32-kiyi.py` → `veri/hys-32/kiyi.js`

- Kıyı: GSHHG 2.3.7 tam çözünürlük (L1). Hangi parçanın Türkiye'nin olduğu il sınırından (Natural Earth, 4 km tampon).
- Anakara (Trakya + Anadolu), boğazlar dahil, **adalar hariç**.
- Pergel (Richardson) yöntemi: cetvelin iki ucu kıyıda, adım adım yürür; son parça kalan uzaklık eklenir.
- Sonuçlar (km): 200→2.796, 100→3.128, 50→3.595, 20→4.140, 10→4.610, 5→4.965, 2→5.489, 1→5.893.
- 8.333 km: yaygın anılan resmî rakam (adalar 1.067 km dahil; ör. Ankara Üniversitesi ders notu, Sayıştay dergisi). Başka
  veri ve ölçekten geldiği için grafikte ayrı renkte "adalarla" diye gösterilir, bizim ölçümlerle kıyaslanmaz.

## Sahneler
1. Pergel 0. karede yürüyor (200 km). 2. 50 km. 3. 10 km, Ege'de yakınlaşma. 4. 1 km. 5. Sütun grafik (paradoks).
6. 8.333. 7. Koylara dalış ve soru.
