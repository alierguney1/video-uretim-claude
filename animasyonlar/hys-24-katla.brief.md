# hys-24-katla

**Tek cümle:** Türkiye haritasını tam ortadan ikiye katlayıp bir ile iğne batırırsan karşıda bambaşka bir il çıkar; en kusursuz çift İzmir ile Van.

**Neden:** Herkesin kendi sonucu var (yorum) ve her sonuç iki ilin insanını birbirine bağlıyor (gönderme). Yeni mekanik: seride ilk kez
gerçek 3B kâğıt (Three.js), eğrilikle bükülen harita, içinden geçen toplu iğne.

## Veri

`node tools/hys-24-katla.mjs` → `veri/hys-24/`. Sınır: geoBoundaries TUR ADM1 (CC BY 4.0). İl merkezi: GeoNames. Komşu ülke: Natural Earth.

- Kat yeri: en batı (25,665° D) ile en doğu (44,818° D) noktanın ortası, **35,24° D**. Katlamak = boylamı bu çizgide yansıtmak;
  bu boylama göre simetrik her haritada sonuç aynı çıkar.
- İkinci kat eşdikdörtgen haritanın ortası (38,96° K).
- İstanbul → Artvin · Erzurum → Bursa · Antalya → Şanlıurfa · Edirne → Gürcistan · Adana → Adana.
- Ankara iki katta: Ankara, Sivas, Konya, Malatya.
- **İzmir → Van: Van merkezine 9,7 km** (81 il içinde merkezi merkeze en yakın çift; ikinci Kırıkkale–Sivas 11,3 km).
- 12 ilin iğnesi Türkiye dışına (deniz ya da komşu ülke) çıkıyor.

## Sahneler

Katlama → İstanbul iğnesi, "?" → çevir: Artvin → Erzurum/Bursa → Antalya/Şanlıurfa → Edirne boşa → Adana yine Adana, kat yeri →
ikinci kat, tek iğne, dört delik → 81 ilin katlanma yayları → İzmir–Van, yakın plan 9,7 km → 81 il tablosu → yeniden katlanmaya başlar.
