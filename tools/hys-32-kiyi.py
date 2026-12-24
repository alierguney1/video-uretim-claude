#!/usr/bin/env python3
# hys-32-kiyi: Türkiye anakara kıyısı farklı cetvel boylarıyla (pergel yöntemi, Richardson) kaç km çıkar?
# Kıyı: GSHHG tam çözünürlük (L1); hangi parçanın Türkiye'nin olduğu lib/iller.js sınırından (4 km tampon).
# Adalar hariç (iki anakara parçası: Trakya ve Anadolu, boğazlar dahil).
import sys, os, json, math, zipfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak
import numpy as np, shapefile
from shapely.geometry import shape, box, LineString, MultiLineString
from shapely.ops import unary_union, linemerge
from shapely.prepared import prep

ZIP = ortak.indir('https://www.soest.hawaii.edu/pwessel/gshhg/gshhg-shp-2.3.7.zip', 'gshhg-shp.zip')
SHP = os.path.join(ortak.HAM, 'gshhg')
if not os.path.isdir(SHP):
    z = zipfile.ZipFile(ZIP); z.extractall(SHP, [n for n in z.namelist() if '/f/GSHHS_f_L1' in n])
L = ortak.iller()
TR = unary_union([g.buffer(.004) for _, g in L]).buffer(-.004)
YAKIN = prep(TR.buffer(.045))
K = math.cos(math.radians(39)); DEG = 111.195

def km(a, b): return math.hypot((a[0] - b[0]) * math.cos(math.radians((a[1] + b[1]) / 2)), a[1] - b[1]) * DEG

parcalar = []
for s in shapefile.Reader(os.path.join(SHP, 'GSHHS_shp', 'f', 'GSHHS_f_L1.shp')).iterShapes():
    x0, y0, x1, y1 = s.bbox
    if x1 < 25.5 or x0 > 45 or y1 < 35.5 or y0 > 42.5: continue
    kutu_alan = (x1 - x0) * (y1 - y0)
    if kutu_alan < 40: continue  # adalar: yalnız büyük kara kütleleri (Avrupa, Asya)
    pts = [tuple(p) for p in s.points]
    ic = [25.5 < x < 45 and 35.5 < y < 42.5 and YAKIN.contains(__import__('shapely').geometry.Point(x, y)) for x, y in pts]
    # il sınırı kaba olduğu için kıyı yer yer tamponun dışına taşar: iki ucu 25 km'den yakın boşluklar kıyıya dahildir
    cur, bosluk = [], []
    for p, i in zip(pts, ic):
        if i:
            if cur and bosluk and km(cur[-1], p) < 25: cur += bosluk
            elif cur and bosluk:
                if len(cur) > 1: parcalar.append(cur)
                cur = []
            bosluk = []
            cur.append(p)
        elif cur: bosluk.append(p)
    if len(cur) > 1: parcalar.append(cur)
uzunluk = lambda c: sum(km(a, b) for a, b in zip(c, c[1:]))
parcalar = [c for c in parcalar if uzunluk(c) > 60]
for c in parcalar: print('parça', len(c), round(uzunluk(c)), 'km', c[0], '→', c[-1])

def pergel(c, r):
    """r km'lik açıklıkla yürü: bir sonraki nokta, son noktadan tam r uzakta ilk kesişim."""
    X = np.array([[x * math.cos(math.radians(y)) * DEG, y * DEG] for x, y in c])
    yol = [X[0]]; ix = [0]; i = 1; p = X[0]
    while i < len(X):
        if np.hypot(*(X[i] - p)) < r: i += 1; continue
        a, b = X[i - 1], X[i]
        d = b - a; f = a - p
        A = d @ d; B = 2 * f @ d; C = f @ f - r * r
        t = (-B + math.sqrt(max(0, B * B - 4 * A * C))) / (2 * A) if A else 0
        p = a + d * min(1, max(0, t)); yol.append(p)
    son = float(np.hypot(*(X[-1] - p)))
    boy = (len(yol) - 1) * r + son
    ll = [[round(float(q[0] / DEG / math.cos(math.radians(q[1] / DEG))), 4), round(float(q[1] / DEG), 4)] for q in yol] + [[round(c[-1][0], 4), round(c[-1][1], 4)]]
    return boy, ll

sonuc = []
for r in [200, 100, 50, 20, 10, 5, 2, 1]:
    top = 0; yollar = []
    for c in parcalar:
        b, y = pergel(c, r); top += b; yollar.append(y)
    sonuc.append(dict(r=r, km=round(top), yol=yollar if r >= 5 else None))
    print('cetvel', r, 'km →', round(top))
ham = sum(map(uzunluk, parcalar)); print('ham nokta zinciri', round(ham))
from shapely.geometry import LineString
def sade(c, t): return [[round(x, 4), round(y, 4)] for x, y in LineString(c).simplify(t).coords]
# çizim için kara: Türkiye (il sınırı ∩ GSHHG) ve çevre ülkeler
BOLGE = box(22, 33, 49, 45.5)
kara = []
for s in shapefile.Reader(os.path.join(SHP, 'GSHHS_shp', 'f', 'GSHHS_f_L1.shp')).iterShapes():
    x0, y0, x1, y1 = s.bbox
    if x1 < 22 or x0 > 49 or y1 < 33 or y0 > 45.5 or (x1 - x0) * (y1 - y0) < .004: continue
    g = shape(s.__geo_interface__).intersection(BOLGE)
    kara += [q for q in getattr(g, 'geoms', [g]) if q.geom_type == 'Polygon']
KARA = unary_union([q.buffer(0) for q in kara])
genis = TR.buffer(.04)
def halkalar(g, tol, mina=2e-5):
    out = []
    for q in getattr(g, 'geoms', [g]):
        if q.geom_type != 'Polygon' or q.area < mina: continue
        q = q.simplify(tol)
        if q.is_empty: continue
        for r in [q.exterior, *q.interiors]: out.append([[round(x, 4), round(y, 4)] for x, y in r.coords])
    return out
tr_kara = halkalar(KARA.intersection(genis), .0015)
diger = halkalar(KARA.difference(genis), .008, 4e-4)
print('kara köşe', sum(map(len, tr_kara)), sum(map(len, diger)))
ortak.yaz('hys-32', 'kiyi', 'KIYI', dict(cetvel=sonuc, ham=round(ham), resmi=8333, kiyi=[sade(c, .0012) for c in parcalar],
    kara=tr_kara, diger=diger))
