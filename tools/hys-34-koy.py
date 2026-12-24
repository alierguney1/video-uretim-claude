#!/usr/bin/env python3
# hys-34-koy: Türkiye'de en çok tekrar eden yerleşim adları. Veri: GeoNames TR (CC BY 4.0), özellik sınıfı P (yerleşim).
# Aynı ad 2 km'den yakın iki kayıtsa tek sayılır. İl, noktanın düştüğü il (lib/iller.js); sınır dışı noktalar atlanır.
import sys, os, json, math, zipfile, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak
from shapely.geometry import Point
from shapely.strtree import STRtree

f = ortak.indir('https://download.geonames.org/export/dump/TR.zip', 'geonames-TR.zip')
L = ortak.iller()
agac = STRtree([g for _, g in L]); adlar = [p['ad'] for p, _ in L]
ham = collections.defaultdict(list)
for l in zipfile.ZipFile(f).read('TR.txt').decode('utf8').splitlines():
    r = l.split('\t')
    if r[6] != 'P' or r[7] in ('PPLQ', 'PPLH', 'PPLW', 'PPLX'): continue  # terk edilmiş, tarihî, yıkık, mahalle bölümü
    ham[r[1]].append((float(r[5]), float(r[4])))

def km(a, b): return math.hypot((a[0] - b[0]) * math.cos(math.radians(a[1])), a[1] - b[1]) * 111.2

def ayikla(noktalar):
    out = []
    for p in noktalar:
        if all(km(p, q) > 2 for q in out): out.append(p)
    return out

sayi = {}
for ad, ps in ham.items():
    if len(ps) < 25: continue
    out = []
    for lo, la in ayikla(ps):
        ix = agac.query(Point(lo, la), predicate='intersects')
        if len(ix): out.append((round(lo, 3), round(la, 3), adlar[ix[0]]))
    sayi[ad] = out
sira = sorted(sayi, key=lambda a: (-len(sayi[a]), a))
print('yerleşim adı', len(ham), 'kayıt', sum(map(len, ham.values())))
for a in sira[:20]: print(a, len(sayi[a]), 'il', len({x[2] for x in sayi[a]}), collections.Counter(x[2] for x in sayi[a]).most_common(2))
ortak.yaz('hys-34', 'koy', 'KOY', dict(
    ilk=[dict(ad=a, n=len(sayi[a]), il=len({x[2] for x in sayi[a]}), nokta=[[x[0], x[1], x[2]] for x in sayi[a]]) for a in sira[:8]],
    liste=[[a, len(sayi[a])] for a in sira[:60]]))
