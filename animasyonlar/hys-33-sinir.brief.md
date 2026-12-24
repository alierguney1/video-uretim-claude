# hys-33-sinir — brif

**Tek cümle:** Edirne'den Hakkâri'ye en az 13 il sınırı geçilir ve Türkiye'de hiçbir iki il birbirinden bundan uzak değildir;
Yozgat'tan her ile en fazla 7 sınırla ulaşılır; en çok komşu (9) Konya, Erzurum ve Erzincan'da.

## Veri
`python3 tools/hys-33-sinir.py` → `veri/hys-33/sinir.js`

- İl sınırı: Natural Earth 1:10m (lib/iller.js). İki il ortak sınır yayı paylaşıyorsa komşu; yalnız köşede değen iller komşu
  sayılmaz. İstanbul'un iki yakası tek il.
- Mesafe = geçilen il sınırı sayısı (genişlik öncelikli arama), km değil; yol ağı da değil.
- Aynı "7" değerine sahip başka iller de var (Niğde, Kırıkkale, Kırşehir, Nevşehir, Çorum, Mersin); Yozgat toplam adımı en
  küçük olanı. Anlatım "herkese en yakın il" derken bunu kasteder, açıklamada yazılır.

## Sahneler
1. 0. karede Edirne sallanıyor, Hakkâri soru işaretli. 2. Dalga yayılır, sayaç 13'e. 3. En kısa rota numaralanır.
4. Yozgat dalgası (7). 5. Komşu rekoru. 6. 81 il tablosu + yorum çağrısı.
