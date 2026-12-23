#!/usr/bin/env python3
# hys-26-delik: her il merkezinin tam karşı noktası (antipod), oraya en yakın kara ve Dünya'nın içinden düşüş süresi.
# Veri: Natural Earth 1:10m kara + küçük adalar (kamu malı). İl merkezleri lib/iller.js.
# Düşüş: sürtünmesiz tünel, yoğunluk PREM (Dziewonski & Anderson 1981); eşit yoğunluk sonucu karşılaştırma için.
import sys, os, json, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak
import numpy as np
from shapely.geometry import shape, Point
from shapely.strtree import STRtree

NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/'
parca = []
for f in ['ne_10m_land', 'ne_10m_minor_islands']:
    for ft in json.load(open(ortak.indir(NE + f + '.geojson')))['features']:
        g = shape(ft['geometry'])
        parca += list(g.geoms) if g.geom_type.startswith('Multi') else [g]
V = np.radians(np.concatenate([np.array(p.exterior.coords)[:, :2] for p in parca]))
agac = STRtree(parca)
karada = lambda p: len(agac.query(Point(p), predicate='intersects')) > 0
R = 6371.0088

def en_yakin(lon, lat):
    l, f = math.radians(lon), math.radians(lat)
    h = np.sin((V[:, 1] - f) / 2) ** 2 + math.cos(f) * np.cos(V[:, 1]) * np.sin((V[:, 0] - l) / 2) ** 2
    d = 2 * R * np.arcsin(np.sqrt(h))
    i = int(np.argmin(d))
    return float(d[i]), [round(math.degrees(V[i, 0]), 3), round(math.degrees(V[i, 1]), 3)]

anti = lambda lon, lat: (lon - 180 if lon > 0 else lon + 180, -lat)
ADALAR = [('Chatham Adaları', (-176.5, -43.9)), ('Rapa Adası', (-144.33, -27.6)), ('Austral Adaları', (-149.5, -23.4)), ('Pitcairn', (-128.3, -25.07)),
          ('Tahiti', (-149.45, -17.65)), ('Gambier Adaları', (-134.95, -23.12)), ('Yeni Zelanda', (176.5, -40.0)), ('Cook Adaları', (-159.8, -21.2))]
iller = []
for p, g in ortak.iller():
    m = p['merkez']; a = anti(*m)
    d, q = en_yakin(*a)
    ada = min(ADALAR, key=lambda x: (x[1][0] - q[0]) ** 2 + (x[1][1] - q[1]) ** 2)
    iller.append(dict(ad=p['ad'], m=m, anti=[round(a[0], 3), round(a[1], 3)], karada=karada(a), km=round(d), kara=q, ada=ada[0] if math.dist(ada[1], q) < 3 else '?'))
sira = ortak.tr_sirala([x['ad'] for x in iller]); iller.sort(key=lambda s: sira.index(s['ad']))
print('karada olan:', [s['ad'] for s in iller if s['karada']])
for s in iller: print(f"{s['ad']:16s} {s['anti']} {s['km']:5d} km {s['ada']} {s['kara']}")

# ── PREM ile düşüş ──
def rho(r):  # r: km, sonuç g/cm³
    x = r / 6371.0
    if r <= 1221.5: return 13.0885 - 8.8381 * x * x
    if r <= 3480: return 12.5815 - 1.2638 * x - 3.6426 * x ** 2 - 5.5281 * x ** 3
    if r <= 5701: return 7.9565 - 6.4761 * x + 5.5283 * x ** 2 - 3.0807 * x ** 3
    if r <= 5771: return 5.3197 - 1.4836 * x
    if r <= 5971: return 11.2494 - 8.0298 * x
    if r <= 6151: return 7.1089 - 3.8045 * x
    if r <= 6346.6: return 2.6910 + 0.6924 * x
    if r <= 6356: return 2.900
    if r <= 6368: return 2.600
    return 1.020

G = 6.6743e-11
N = 200000; Rm = 6371000.0; dr = Rm / N
r = (np.arange(N) + .5) * dr
M = np.cumsum(4 * math.pi * r ** 2 * np.array([rho(x / 1000) * 1000 for x in r]) * dr)
kutle = M[-1]
g = G * M / (r + dr / 2) ** 2
# hız: v² = 2∫g dr (yüzeyden r'ye)
v2 = np.concatenate([2 * np.cumsum((g * dr)[::-1])[::-1], [0]])
v = np.sqrt(v2[:-1])
kenar = np.arange(N + 1) * dr
# yarım yol süresi: yüzeye yakın tekilliği analitik ele al
vv = np.sqrt(v2); ort = (vv[:-1] + vv[1:]) / 2
yarim = np.sum(dr / ort)
T = 2 * yarim
# zaman–derinlik tablosu (yüzeyden karşı yüzeye)
t_ic = np.concatenate([[0], np.cumsum((dr / ort)[::-1])])       # yüzeyden merkeze
tablo = []
for k in np.linspace(0, 1, 121):
    t = k * T
    if t <= yarim: z = np.interp(t, t_ic, np.arange(N + 1) * dr); rr = Rm - z
    else: z = np.interp(T - t, t_ic, np.arange(N + 1) * dr); rr = -(Rm - z)
    hiz = float(np.interp(abs(rr), kenar, np.sqrt(v2)))
    tablo.append([round(float(t), 1), round(float(rr / Rm), 5), round(hiz * 3.6)])
esit = math.pi * math.sqrt(Rm / 9.81)
print(f'PREM kütle {kutle:.4e} kg (gerçek 5.972e24) · yüzey g {g[-1]:.3f}')
print(f'düşüş PREM {T/60:.1f} dk · eşit yoğunluk {esit/60:.1f} dk · merkezde {math.sqrt(v2[0])*3.6:.0f} km/sa')

# Çin'e çıkmak için nereden kazmalı: Pekin'in karşıtı
pek = anti(116.39, 39.91); print('Pekin karşıtı', pek, 'karada', karada(pek))
ortak.yaz('hys-26', 'delik', 'DELIK', dict(iller=iller, sure_dk=round(T / 60, 1), esit_dk=round(esit / 60, 1),
          merkez_kmh=round(math.sqrt(v2[0]) * 3.6), tablo=tablo, pekin_karsi=[round(pek[0], 3), round(pek[1], 3)]))
