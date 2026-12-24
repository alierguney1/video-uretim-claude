# hys-34-koy — brif

**Tek cümle:** Türkiye'de en çok tekrar eden yerleşim adı Yeniköy: GeoNames kaydında 221 yerleşim, 69 ilde; ardından Dereköy 130,
Ortaköy 101, Yenice 98, Yeşilköy 84.

## Veri
`python3 tools/hys-34-koy.py` → `veri/hys-34/koy.js`

- GeoNames TR dışa aktarımı (CC BY 4.0), yerleşim sınıfı (P). Terk edilmiş, tarihî, yıkık yerler ve mahalle bölümleri
  (PPLQ/PPLH/PPLW/PPLX) hariç. Aynı adlı iki kayıt 2 km'den yakınsa tek sayıldı.
- "Yerleşim" köy, mahalle ve beldeleri kapsar; resmî köy listesi değildir (bazıları artık mahalle statüsünde).
- İl: noktanın düştüğü il (lib/iller.js).

## Sahneler
1. 0. karede mavi tabela ve soru. 2. 221 nokta yağar. 3. 69 il yanar, Adana'da 10. 4. Dereköy, Kastamonu'da 12.
5. Ortaköy, Yenice, Yeşilköy. 6. Hepsi birlikte. 7. 42 adlık tablo (durdur-bul) + yorum çağrısı.
