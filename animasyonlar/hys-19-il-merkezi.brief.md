# hys-19-il-merkezi — brif

Seri: Harita Yalan Söyler · Bölüm 19. Fikir: Ali (29 Kas): "Senin il merkezin, ilinin neresinde? Bunu yapalım."
Ali'nin "yapalım"ı sahne listesi onayı yerine sayıldı (hys-16 / hys-18 ile aynı).

**Tek cümle:** İlini kartondan kessen parmak ucunda dengede durduğu nokta (alan ağırlık merkezi) ile il merkezi arasındaki mesafe:
Karabük 2 km (tam isabet), Balıkesir 3 km; ilin boyuna göre en kenardaki Edirne (kuzey ucu, 53 km), Sinop (yarımada ucu);
kilometre rekoru Mersin 73 km; Mersin ve Antalya merkezlerine en uzak nokta aynı köşe (iki ilin kıyı sınırı).

## Veri

`node tools/hys-19-merkez.mjs` → `veri/hys-19/merkez.json` / `.js`. İl sınırı Natural Earth 1:10m (`lib/iller.js`, videoda çizilen geometri),
alan ağırlık merkezi yerel eşit-alan düzlemde; il merkezi GeoNames ve Wikidata ile ayrı ayrı hesaplandı, sıralama aynı (fark ≤ 2 km).
"Kaçıklık" = merkez–orta km / eşdeğer yarıçap √(A/π) (ilin boyuna göre). NE alanları HGM'den %5–13 sapabildiği için ekrana alan yazılmaz.

| Bulgu | GeoNames | Wikidata |
| --- | --- | --- |
| En yakın (km) | Karabük 2,0 · Balıkesir 2,9 | Karabük 1,3 · Balıkesir 2,7 |
| En kaçık (oran) | Edirne 1,29 · Sinop 1,12 · Manisa 1,05 · Mersin 1,04 | aynı sıra |
| En uzak (km) | Mersin 72,6 · Manisa 67,7 · Adana 55,8 | Mersin 70,4 · Manisa 67,7 |
| En uzak köşe | Mersin 201 km, Antalya 191 km → aynı nokta (32,57° D, 36,09° K) | aynı |

## Normal insan testi
1. Fikri var mı? Evet: herkes ilinin şeklini ve merkezini bilir. 2. Sorar mı? "Bizim merkez hep kenarda" yakınması (ilçe tartışmaları).
3. Kime gönderir? Edirneli, Sinoplu, Mersinli ("merkez 73 km kaçık"), Karabüklü/Balıkesirli (övünç).

## Özet
- Kanca türü: soru + kişisel ("senin il merkezin"). Son üç: 16 kayıp, 17 (beklemede), 18 tahmin/yanlış inanış.
- Görsel: karton il parmak ucunda dengelenir (alan ağırlık merkezi sezgisi), 81 bağ çizgisi (orta → merkez), il zoomları, iki kesik çizginin aynı noktada buluşması, 81 il tablosu (km + yön).
- Merak haritası: A benim ilim (0 → tablo), B en ortada/en kenarda (12 → Edirne), C Mersin mi Antalya mı (24 → Edirne), D km rekoru, E tuhaf detay (aynı nokta).
- Kapak: "SENİN İL MERKEZİN NERESİNDE?" · "EDİRNE'NİN MERKEZİ EN UÇTA" · "2 KM: TAM İSABET".
