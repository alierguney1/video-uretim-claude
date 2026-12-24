#!/usr/bin/env python3
# hys-30-baraj: Atatürk Barajı'nın toplam hacmi (48,7 milyar m³) tek bir ile boşaltılsa ne olur?
# Model: il sınırı ve kıyı boyunca duvar; su gerçek arazide en alçak yerden dolar. Deniz hücreleri hesap dışı.
# Yükseklik AWS Terrain Tiles z9 (~240 m); il sınırı lib/iller.js; kara maskesi GSHHG (tam çözünürlük).
import sys, os, io, json, math, base64
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak, dem
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
import shapefile
from shapely.geometry import shape, box

V = 48.7e9  # m³
L = ortak.iller()

# GSHHG kara poligonları (Türkiye çevresi)
import zipfile
ZIP = ortak.indir('https://www.soest.hawaii.edu/pwessel/gshhg/gshhg-shp-2.3.7.zip', 'gshhg-shp.zip')
SHP = os.path.join(ortak.HAM, 'gshhg')
if not os.path.isdir(SHP):
    zipfile.ZipFile(ZIP).extractall(SHP, [n for n in zipfile.ZipFile(ZIP).namelist() if '/f/GSHHS_f_L1' in n])
BOLGE = box(24, 34, 46, 44)
KARA = []
for s in shapefile.Reader(os.path.join(SHP, 'GSHHS_shp', 'f', 'GSHHS_f_L1.shp')).iterShapes():
    if s.bbox[2] < 24 or s.bbox[0] > 46 or s.bbox[3] < 34 or s.bbox[1] > 44: continue
    g = shape(s.__geo_interface__).intersection(BOLGE)
    KARA += [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon' and not p.is_empty]

def maske(polys, nx, ny, b):
    lo0, la0, lo1, la1 = b
    im = Image.new('1', (nx, ny), 0); dr = ImageDraw.Draw(im); kutu = box(*b)
    px = lambda cs: [((x - lo0) / (lo1 - lo0) * nx, (la1 - y) / (la1 - la0) * ny) for x, y in cs]
    for p in polys:
        if not p.intersects(kutu): continue
        q = p.intersection(kutu)
        for r in getattr(q, 'geoms', [q]):
            if r.geom_type != 'Polygon': continue
            dr.polygon(px(r.exterior.coords), fill=1)
            for h in r.interiors: dr.polygon(px(h.coords), fill=0)
    return np.asarray(im)

def izgara(g, b, hucre_m, z):
    lo0, la0, lo1, la1 = b
    cs = math.cos(math.radians((la0 + la1) / 2))
    nx = max(60, round((lo1 - lo0) * cs * 111200 / hucre_m)); ny = max(60, round((la1 - la0) * 111200 / hucre_m))
    h = dem.izgara(lo0, la0, lo1, la1, nx, ny, z).astype(np.float64)
    m = maske(getattr(g, 'geoms', [g]), nx, ny, b) & maske(KARA, nx, ny, b)
    alan = (lo1 - lo0) / nx * 111200 * cs * (la1 - la0) / ny * 111200
    return np.maximum(h, 0), m, alan

def seviye(z_sirali, hucre, hacim):
    kum = np.concatenate([[0], np.cumsum(z_sirali)])
    n = np.arange(1, len(z_sirali) + 1)
    v = (z_sirali * n - kum[1:]) * hucre
    k = int(np.searchsorted(v, hacim))
    if k >= len(z_sirali): return (hacim / hucre + kum[-1]) / len(z_sirali)
    return (hacim / hucre + kum[k]) / k

tablo = {}
for p, g in L:
    h, m, hucre = izgara(g, g.bounds, 250, 9)
    z = np.sort(h[m])
    s = seviye(z, hucre, V)
    tablo[p['ad']] = dict(yuzde=round(100 * float((z < s).mean()), 1), seviye=round(float(s)), alan=round(len(z) * hucre / 1e6), duz=round(V / (len(z) * hucre), 1))
sira = sorted(tablo.items(), key=lambda q: -q[1]['yuzde'])
print('en çok', sira[:6]); print('en az', sira[-6:])

def b64(a, tur='PNG'):
    f = io.BytesIO(); Image.fromarray(a).save(f, tur, optimize=True)
    return f'data:image/{tur.lower()};base64,' + base64.b64encode(f.getvalue()).decode()

# kahraman iller: 3B maket için ızgara + hacim→seviye eğrisi
KAHRAMAN = ['İstanbul', 'Yalova', 'Sivas']
kah = {}
ad2g = {p['ad']: g for p, g in L}
for ad in KAHRAMAN:
    g = ad2g[ad]
    lo0, la0, lo1, la1 = g.bounds
    pad = .02; b = (lo0 - pad, la0 - pad, lo1 + pad, la1 + pad)
    cs = math.cos(math.radians((la0 + la1) / 2))
    W = (b[2] - b[0]) * cs * 111200; Hh = (b[3] - b[1]) * 111200
    hucre_m = max(W, Hh) / 460
    z = 11 if hucre_m < 150 else 10 if hucre_m < 320 else 9
    h, m, hucre = izgara(g, b, hucre_m, z)
    kara = maske(KARA, h.shape[1], h.shape[0], b)
    zs = np.sort(h[m])
    egri = [round(float(seviye(zs, hucre, V * i / 60)), 1) if i else float(zs[0]) for i in range(61)]
    yuzde = [round(100 * float((zs < s).mean()), 1) for s in egri]
    kah[ad] = dict(kutu=b, nx=h.shape[1], ny=h.shape[0], h=base64.b64encode(np.round(h).astype('<i2').tobytes()).decode(),
                   m=b64((m * 255).astype(np.uint8)), kara=b64((kara * 255).astype(np.uint8)), egri=egri, egri_yuzde=yuzde,
                   km=[round(W / 1000, 1), round(Hh / 1000, 1)], zirve=int(zs[-1]), **tablo[ad])
    print(ad, 'seviye', tablo[ad]['seviye'], '%', tablo[ad]['yuzde'], 'ızgara', h.shape, 'zirve', int(zs[-1]))

ortak.yaz('hys-30', 'baraj', 'BARAJ', dict(hacim=V, kup=round(V ** (1 / 3)), iller=kah, tablo={a: tablo[a] for a in ortak.tr_sirala(list(tablo))}))
