# hys-20-yokus — viral süzgeç raporu (adım 6)

İlk sürüm: `hys-20-yokus.html` (54,93 sn, check temiz, kontak sayfası incelendi). Süzgeçler: `viral-hooks`
(hook-checklist, anti-patterns), `viral-short-form` (retention), `viral-captions-and-ctas` (bait-check).
Durum: **onaylandı ve uygulandı (Ali, 1 Ara: "tamam bunları da yap").** Uygulananlar: (1) açılış yazısı "81 İL YOKUŞTAN AŞAĞI" + yarış ×0,25;
(2) start 11,7 → 10,0 sn; (3) köşe sahnesi Kahramanmaraş / İstanbul çift şerit; (4) "önde: ? · x m" göstergesi (Rize–Karaman sahneleri);
(5) kuyruk 1,4 sn (53,65 sn), rövanşta titreme. Cilalama: "ve sonra" testi → l10 "Peki öndekiler?" ile bağlandı; alt başlık "ilk kıyı ili ancak 9.: Kastamonu".
check temiz, kontak + spektrogram incelendi, final render + kapak (istanbul) gömüldü.

## 1. KANCA (0–3,2 sn) · puan 6/10

| Katman | Şu an | Sorun |
| --- | --- | --- |
| Görsel | İki "?" levha bitiş çizgisine yakın, ağır çekim ×0,11 | Hareket neredeyse yok (0,37 sn yarış 3,3 sn'ye yayılmış). Sessiz izleyen "yarış" olduğunu ilk karede anlamıyor. |
| Sözel | "Bu iki il arasında sadece 0,11 saniye var." | Somut sayı ve açık döngü var. Ama **neyin** yarışı olduğu ancak 3,4 sn'de geliyor ("81 ilin yokuş yarışı"). Hook-checklist: "targeted enough that the right viewer feels this is for me". "Senin ilin" ilk 3 sn'de yok. |
| Ekran yazısı | "Bu iki il arasında / 0,11 SANİYE" | Sözlü cümleyi tekrarlıyor, keskinleştirmiyor (checklist: 3–7 kelime, tekrar değil). |

Anti-pattern: yok (logo, selam, "abone ol" yok). Vaat videoda karşılanıyor ✓.

**Alternatif kancalar** (üçü de doğru, hesaplı):
1. **Sonuç + ters köşe:** "81 ili yokuştan aşağı bıraktım. İstanbul yokuşta kaldı." (İstanbul'un adı, en büyük kitle.)
2. **Seçim / sen:** "İlin tekerlek olsaydı, 81 il içinde kaçıncı gelirdi?"
3. **Mevcut, sıkılaştırılmış:** sözlü aynı kalır, ekran yazısı "81 İL YOKUŞTAN AŞAĞI" + büyük "0,11 SN".

**Öneri:** 3 (seslendirme değişmez, kancanın gücü korunur). Ek olarak ilk 3 sn'de yarış hızı ×0,11'den ×0,25'e çıkar:
levhalar gözle görülür yuvarlanır, bitişe yaklaşır ama geçmez (yarım hareket korunur).

## 2. RETENTION: düşüş riskli saniyeler

| sn (kare) | Risk | Çözüm |
| --- | --- | --- |
| 5,9–11,7 (354–702) | **Kurulum uzun** (harita → ızgara → bekleyen başlangıç). 6 sn yarış yok. "Buried payoff" riski. | Start'ı 11,7'den **9,9 sn'ye** çek: "Senin ilin bitişi görebilecek mi?" cümlesi yarış başlarken okunur. Izgara beklemesi 1,7 sn kısalır. |
| 12,1–14,4 (726–864) | Geniş planda levhalar 20 px. "Tekerleğin köşesi olmaz" sözü **görselle karşılanmıyor**. | **Çift anlatım:** iki büyük şerit yan yana: Kahramanmaraş akıp gider, İstanbul ilk saniyede kenarına oturur. İstanbul tehlikesi önceden gösterilir (gerilim > sürpriz), 17 sn'deki "yokuşta kaldı" ödülü güçlenir. |
| 23,4–29,9 (1404–1794) | Rize/Trabzon ve Karaman sahneleri **durağan** (levhalar zaten durmuş). Ana soru (A: kim birinci?) görünmüyor, "bleeds out" riski. | Köşeye canlı **"önde: ? · 21,3 m"** göstergesi (lider adı gizli, mesafe simülasyondan). A döngüsü her karede açık kalır. |
| 46–54,9 (2760–3296) | Rövanş sahnesi 8 sn, son 2,6 sn seslendirmesiz kuyruk. | Kuyruk 2,6 → 1,4 sn (video ~53,7 sn). Rövanş sahnesinde rampa dikleşirken İstanbul levhası titrer (yarım hareket), döngüye daha erken akış. |

Pattern reset (2–3 sn'de bir değişim): 14 sahne, check'te ölü zaman yok ✓. Döngü (son kare = ilk kare) ✓.

## 3. YAZI / CTA

- **Kapanış CTA'ları** bait-check'ten geçiyor: "Senin ilin kaçıncı geldi? Durdur, bul." (izleme) ve
  "İstanbul inebilecek mi? Yaz." (tahmin = içerik, tek istek, değerden sonra) ✓. Değişiklik yok.
- **Gönderme CTA'sı videoda yok, olmamalı da** (MOTION_RULES: outro/çağrı kartı yok). Açıklamaya ve sabit yoruma girer.
- Ekran yazıları 3–7 kelime kuralına uyuyor. Tek istisna 32,6 sn: "Hiçbirinin denizi yok / ilk 8: hepsi iç kesimde" (tekrar) → alt satır
  "ilk kıyı ili ancak 9.: Kastamonu" gibi **yeni bilgi** verir (doğru: 9. Kastamonu).

**Yayın açıklaması (taslak):**
> 81 ili aynı büyüklükte kesip 30 derecelik yokuştan aynı itişle bıraktım. Birinci Kahramanmaraş, Erzurum 0,11 saniye geride.
> 27 il bitişi göremedi: İstanbul, İzmir, Antalya, Trabzon, Rize…
> Trabzonlu arkadaşına gönder: Rize 32 santim önde kaldı.
> Nasıl hesaplandı: her il düzgün bir levha (aynı alan, kuzey yukarı), kaymadan yuvarlanıyor, köşesi yere her çarptığında enerji kaybediyor.
> Şans mı diye 8 farklı başlangıç açısıyla tekrar attım: 8'inde de Kahramanmaraş birinci. Orta sıralar açıya göre değişebilir.
> Adalar hariç (İstanbul: Avrupa yakası, Çanakkale: Anadolu yakası). Sınırlar: geoBoundaries TUR ADM1.

**Sabit yorum (taslak):** "Senin ilin kaçıncı oldu? 👇 Rövanşta 27 il 45 derecelik yokuşta. İstanbul inebilecek mi, tahminini yaz."
(bait-check: içerik istiyor, tek istek ✓)

## Ele alınan öneriler (kurala takılan)

- "Abone ol / takip et" kapanışı: MOTION_RULES ve bait-check ikisi de yasaklıyor, eklenmedi.
- Kancaya "İstanbul yokuşta kaldı" yazmak (alternatif 1) kapak için iyi, videoda ters köşeyi (17 sn) harcar: **kapak varyantı** olarak kalsın.
