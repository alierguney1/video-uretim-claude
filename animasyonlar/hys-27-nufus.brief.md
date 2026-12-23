# hys-27-nufus — "Bu harita sana yalan söylüyor"

**Tek cümle:** İllerin alanı toprağa göre değil nüfusa göre çizilince Türkiye bambaşka bir şekil alıyor.

**Veri** (`tools/hys-27-nufus.py` → `veri/hys-27/nufus.js`)
- İl nüfusu: TÜİK ADNKS 2025 (86.092.168); il yüzölçümü: Harita Genel Müdürlüğü; sınırlar `lib/iller.js` (Natural Earth 1:10m).
- Kartogram: Gastner–Newman difüzyon yöntemi (alan ∝ nüfus). Ortalama alan hatası %3,1.
- Nokta: 10.000 kişiye 1 nokta, ilin içine dağıtılır (gerçek yerleşim konumu değil).
- İstanbul ×26, Kocaeli ×5,8, İzmir ×3,4, Ankara ×2,1, Konya ×0,52, Tunceli ×0,10. 56 il küçülüyor, 25 büyüyor.

**Sahneler:** nokta yağmuru → "YALAN" kaşesi → İstanbul'da sıkışma → morf (toprağa göre / insana göre) → İstanbul, Kocaeli, İzmir şişer (krem parça = gerçek boy) → Konya, Tunceli erir → 56 küçülen → 81 il tablosu → başa döner.
