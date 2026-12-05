# Brif

Her yeni animasyonda önce brif yazılır ve `animasyonlar/<ad>.brief.md` olarak kaydedilir.
Kısa prompt sürpriz üretir, uzun prompt kontrol üretir. Keşif aşamasında kısa yaz,
ne istediğini bulunca uzun yaz.

1. **Rol:** Hangi gözle bakılacak (motion designer, bilgi tasarımcısı, animasyon yönetmeni).
2. **Tek cümlelik hedef:** İzleyici videodan çıkınca neyi hatırlayacak?
3. **Format:** Süre, en-boy (1080x1920 / 1920x1080), fps, ses (yok / sentez / dosya).
4. **Sahne listesi:** Efekt listesi değil, fikir sırası. Her sahnenin tek işi var.
5. **Sanat yönü:** Arka plan, palet + tek vurgu rengi, en fazla 2 yazı tipi, doku.
6. **Hareket dili:** Hareketin anlamı, sabit kurallar (ör. sağa = ilerleme, büyüme = önem).
7. **Yasaklar:** MOTION_RULES.md + bu işe özel olanlar.
8. **Kanca türü:** MOTION_RULES.md §2 kataloğundan biri. Aynı tür art arda en fazla 2 kez.
9. **Ara ödüller + merak haritası:** Açık döngü boyunca her 3–5 sn'de gelen küçük "aaa"ların listesi ve
   saniyeleri. Altına [03-senaryo.md](03-senaryo.md) §4'teki **merak haritası** tablosu (hangi soru hangi
   saniyede açılıp kapanıyor), **ters köşe** satırı ve **kapanış (yorum çağrısı)/döngü** satırı. Hiçbiri boş kalamaz.
10. **Gönderilme sebebi:** "Bunu kime, neden gönderir?" Tek cümle. Yazılamıyorsa fikir zayıf.
11. **Farklılık:** Son 5 videodan kanca türü ve yapı olarak nasıl ayrılıyor.
12. **Yayın paketi:** kapak saniyesi, başlık, açıklama, 3–5 etiket, AI etiketi (gerekli mi), kaynak.
13. **Hikâye omurgası:** istek · engel · bedel (tek cümle), hikâye testi puanı (16 üzerinden,
    [docs/hikaye-rehberi.md](../docs/hikaye-rehberi.md) §7), orta nokta kırılması, tuhaf detay + kaynağı.
14. **Döngü haritası:** hangi soru kaç. saniyede açılıp kaç. saniyede kapanıyor, ara ödüller nerede,
    yorumlara hangi soru bırakılıyor (sonraki bölüm vaadi yok). Tablo olarak; kodda `window.__beats` olur.
15. **Ses planı:** saniye · görsel olay · ses · katman tablosu ([docs/ses-rehberi.md](../docs/ses-rehberi.md) §5):
    her durağın ortamı, büyük an üçlüsü (yükseliş → sessizlik → vuruş), seri ses imzası. Kodda `SOUNDS` olur.

## Tam iskelet

```text
Rolün: [kıdemli motion designer / bilgi tasarımcısı / animasyon yönetmeni].

HEDEF: İzleyici videodan çıktığında şunu hatırlamalı: [tek cümle].
FORMAT: [süre] sn, [1080x1920 / 1920x1080], [30/60] fps, ses: [yok / sentez / dosya ekli].
PLATFORM: [Shorts / Reels / TikTok / YouTube yatay].

SAHNELER:
0–[x] sn: [kanca: ilk kare kapak, 0. saniyede hareket]
[x]–[y] sn: [sorun / soru]
[y]–[z] sn: [dönüşüm / açıklama]
[z]–son: [sonuç; dikeyse son kare ilk kareye bağlansın]

SANAT YÖNÜ: [arka plan], [palet + tek vurgu rengi], [yazı tipi], [doku], referans: [varsa].
HAREKET DİLİ: [3 kural, her sahnede tutarlı].
YASAKLAR: MOTION_RULES.md + [bu işe özel].
KANCA TÜRÜ: [sayı şoku / yanlış inanış / sonuçtan başla / görsel paradoks / ya …olursa / yarım hareket / tahmin et / gizem]
ARA ÖDÜLLER: [sn: ne] · [sn: ne] · …
MERAK HARİTASI: A [açılış sn → kapanış sn: soru] · B [...] · C/cliffhanger [...]
TERS KÖŞE: [sn: kırılan varsayım]
CLIFFHANGER / DÖNGÜ: [son cümle ne açıyor / nereye bağlanıyor]
HİKÂYE: istek [..] · engel [..] · bedel [..] · kırılma [sn: ..] · tuhaf detay [.. (kaynak)] · test [../16]
KANCA KALIBI: [soğuk açılış / çelişki / seçim / belge / bedel sayısı] (rehber §3)
SES PLANI: [sn · olay · ses (ses/kutuphane/index.html adı) · katman] · …
GÖNDERİLME SEBEBİ: [kime, neden]
FARKLILIK: [son videolardan farkı].
PAKET: kapak [sn] · başlık [...] · açıklama [...] · etiketler [...] · AI etiketi [evet/hayır, neden] · kaynak [...]

Önce kod yazma. Sahne listesini, her sahnenin süresini ve sahneler arası geçişin
hangi nesne üzerinden olacağını göster. Onayımdan sonra kodla.
```

## Kısa yol: brifi Claude doldursun

```text
Konu: [bir cümle]
İzleyici videodan çıkınca şunu hatırlasın: [bir cümle]
Platform: [Shorts / Reels / TikTok / yatay]

Brifi sen doldur (15 parça). Kararlarını tek satırla gerekçelendir.
Hikâye testinden 12/16 altında kalırsa söyle ve daha güçlü bir açı ya da hikâye öner.
animasyonlar/ klasöründeki son brifleri ve yayinlar.csv'yi oku; kanca türünü ve farklılık satırını ona göre seç.
Kod yazma; brifi göster, ben düzelteyim, onaydan sonra kodla.
```

> Konuyu ve fikri mümkünse sen bul. Aynı soruyu soran herkes benzer fikir alır;
> özgünlük (ve algoritmanın "özgün içerik" sinyali) senden gelir.

## İki altın kural

- **Kodu hemen isteme.** Önce sahne listesini onayla.
- **Düzeltmeyi kare ile ver.** "Logoyu 12 kare geciktir."
