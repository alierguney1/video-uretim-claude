#!/usr/bin/env python3
# hys-31-eyfel: 81 il merkezinin deniz seviyesinden yüksekliği.
# Yükseklik AWS Terrain Tiles z12 (merkezin ~400x400 m çevresinde medyan); merkez koordinatı veri/hys-14 (GeoNames).
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak, dem
import numpy as np
M = json.load(open(os.path.join(ortak.KOK, 'veri/hys-14/merkezler.json')))['gn']
ad = lambda a: a.replace('â', 'a')
R = []
for a, (lo, la, _) in M.items():
    h = dem.izgara(lo - .0025, la - .002, lo + .0025, la + .002, 5, 5, 12)
    R.append(dict(ad=ad(a), m=max(0, int(round(float(np.median(h)))))))
R.sort(key=lambda r: r['m'])
print(len(R), 'Eyfel(330) üstü', sum(r['m'] > 330 for r in R), 'Burç(828) üstü', sum(r['m'] > 828 for r in R))
print([(r['ad'], r['m']) for r in R if r['ad'] in ('İstanbul', 'Ankara', 'İzmir', 'Erzurum', 'Ordu', 'Konya', 'Bursa', 'Antalya')])
ortak.yaz('hys-31', 'rakim', 'RAKIM', dict(iller=R, eyfel=330, burc=828))
