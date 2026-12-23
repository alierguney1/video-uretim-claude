#!/usr/bin/env python3
# hys-28-zirve: bir dağın tepesinden hangi iller görünür? Geometrik görüş analizi (viewshed).
# Yükseklik: AWS Terrain Tiles z9 (~240 m), ızgara 0,0033° (~300 m). Eğrilik + standart kırılma (k = 0,13):
# görünen yükseklik = h − d²(1−k)/2R. Hava tertemiz varsayılır; bitki/bina yok. Bir il "görünür" sayılır:
# toprağının en az 2 km²'si görünüyorsa (tek piksellik gürültü sayılmasın).
import sys, os, json, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak, dem
import numpy as np
from numba import njit
from PIL import Image, ImageDraw

LON0, LAT0, LON1, LAT1 = 25.0, 34.8, 46.0, 43.0
ADIM = 1 / 300
NX, NY = round((LON1 - LON0) / ADIM), round((LAT1 - LAT0) / ADIM)
H = dem.izgara(LON0, LAT0, LON1, LAT1, NX, NY, 9)
print('ızgara', H.shape)

# il rasteri (ülke dışı = -1)
L = ortak.iller()
adlar = [p['ad'] for p, _ in L]
im = Image.new('I', (NX, NY), 0); d = ImageDraw.Draw(im)
px = lambda lo, la: ((lo - LON0) / ADIM, (LAT1 - la) / ADIM)
for k, (p, g) in enumerate(L):
    for poly in (g.geoms if g.geom_type == 'MultiPolygon' else [g]):
        d.polygon([px(*c) for c in poly.exterior.coords], fill=k + 1)
IL = np.asarray(im).astype(np.int16) - 1
lat = LAT1 - (np.arange(NY) + .5) * ADIM
KM2 = (ADIM * 111.195) ** 2 * np.cos(np.radians(lat))[:, None] * np.ones((1, NX))

R = 6371008.8

@njit(cache=True)
def gorus(H, i0, j0, h0, coslat, maxd, nray, adim_m, out):
    ny, nx = H.shape
    deg = ADIM_
    for a in range(nray):
        th = 2 * math.pi * a / nray
        sx = math.sin(th) / coslat; sy = math.cos(th)
        egim = -1e9
        d = adim_m
        while d < maxd:
            x = j0 + sx * d / 111195.0 / deg; y = i0 - sy * d / 111195.0 / deg
            if x < 0 or y < 0 or x >= nx - 1 or y >= ny - 1: break
            ix = int(x); iy = int(y); fx = x - ix; fy = y - iy
            h = (H[iy, ix] * (1 - fx) + H[iy, ix + 1] * fx) * (1 - fy) + (H[iy + 1, ix] * (1 - fx) + H[iy + 1, ix + 1] * fx) * fy
            if h < 0: h = 0.0
            e = (h - h0 - d * d * (1 - 0.13) / (2 * R)) / d
            if e >= egim - 1e-7:
                egim = e
                gi = int(y + .5); gj = int(x + .5)
                if out[gi, gj] == 0 or out[gi, gj] > d / 1000.0: out[gi, gj] = d / 1000.0
            d += adim_m
ADIM_ = ADIM

DAGLAR = [('Ağrı Dağı', 44.2983, 39.7019, 'Ağrı'), ('Cilo (Uludoruk)', 44.0030, 37.4890, 'Hakkari'), ('Süphan', 42.8289, 38.9307, 'Bitlis'),
          ('Kaçkar', 41.1608, 40.8358, 'Rize'), ('Erciyes', 35.4475, 38.5319, 'Kayseri'), ('Demirkazık', 35.1560, 37.7970, 'Niğde'),
          ('Hasan Dağı', 34.1683, 38.1286, 'Aksaray'), ('Uludağ', 29.2220, 40.0690, 'Bursa'), ('Ilgaz', 33.7600, 41.0900, 'Kastamonu'),
          ('Nemrut (Adıyaman)', 38.7410, 37.9810, 'Adıyaman'), ('Spil', 27.4200, 38.5600, 'Manisa'), ('Kaz Dağı', 26.8500, 39.7000, 'Balıkesir'),
          ('Honaz', 29.2870, 37.6750, 'Denizli'), ('Kızlar Sivrisi', 30.1060, 36.5890, 'Antalya'), ('Bolkar (Medetsiz)', 34.6200, 37.3960, 'Mersin'),
          ('Munzur (Akbaba)', 39.1300, 39.4900, 'Erzincan'), ('Sultan Dağları', 31.3000, 38.3000, 'Konya'), ('Köroğlu', 31.8700, 40.5200, 'Bolu'),
          ('Ganos', 27.2800, 40.8000, 'Tekirdağ'), ('Akdağ (Muğla)', 29.5700, 36.5400, 'Muğla')]

def bul(lo, la, yc=.035):
    x, y = px(lo, la); r = int(yc / ADIM)
    blok = H[int(y) - r:int(y) + r + 1, int(x) - r:int(x) + r + 1]
    i, j = np.unravel_index(np.argmax(blok), blok.shape)
    return int(y) - r + i, int(x) - r + j

sonuc = []
for ad, lo, la, il in DAGLAR:
    i, j = bul(lo, la)
    h = float(H[i, j]); tepe_lat = LAT1 - (i + .5) * ADIM; tepe_lon = LON0 + (j + .5) * ADIM
    ufuk = math.sqrt(2 * R * h / (1 - .13)) / 1000
    out = np.zeros_like(H)
    gorus(H, i, j, h + 2, math.cos(math.radians(tepe_lat)), 480000.0, 14400, 200.0, out)
    g = out > 0
    # ışın aralığı uzakta hücreden genişler: 3x3 kapatma
    g2 = g.copy()
    for di, dj in ((0, 1), (1, 0), (0, -1), (-1, 0)):
        g2 |= np.roll(g, (di, dj), (0, 1))
    g2 &= np.roll(g, 1, 0) | np.roll(g, -1, 0) | np.roll(g, 1, 1) | np.roll(g, -1, 1) | g
    alan = np.bincount(IL[g & (IL >= 0)], weights=KM2[g & (IL >= 0)], minlength=81)
    dist = np.where(g, out, 1e9)
    gorunen = [(adlar[k], round(float(alan[k])), round(float(dist[IL == k].min()))) for k in range(81) if alan[k] >= 2]
    uzak = float(out[g & (IL >= 0)].max()) if (g & (IL >= 0)).any() else 0
    sonuc.append(dict(ad=ad, il=il, lon=round(tepe_lon, 4), lat=round(tepe_lat, 4), h=round(h), ufuk=round(ufuk), sayi=len(gorunen),
                      uzak=round(uzak), alan=round(float(alan.sum())), gorunen=gorunen, _v=out))
    print(f'{ad:20s} {h:6.0f} m  {len(gorunen):3d} il  görünen {alan.sum():8.0f} km²  en uzak {uzak:4.0f} km')

sonuc.sort(key=lambda s: -s['sayi'])
np.save(os.path.join(ortak.HAM, 'zirve-gorus.npy'), np.stack([s.pop('_v') for s in sonuc]))
np.save(os.path.join(ortak.HAM, 'zirve-H.npy'), H)
json.dump(dict(kutu=[LON0, LAT0, LON1, LAT1], adim=ADIM, dag=sonuc), open(os.path.join(ortak.HAM, 'zirve.json'), 'w'), ensure_ascii=False)
for s in sonuc[:5]:
    print(s['ad'], s['sayi'], [(a, km) for a, _, km in sorted(s['gorunen'], key=lambda q: -q[2])][:12])
