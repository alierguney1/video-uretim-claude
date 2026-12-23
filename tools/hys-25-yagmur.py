#!/usr/bin/env python3
# hys-25-yagmur: il merkezine düşen damla hangi denize gider? İlin yüzölçümü hangi denizlere akar?
# Veri: HydroSHEDS HydroBASINS v1c (seviye 12) ve HydroRIVERS v1.0 (Lehner & Grill 2013; atıfla serbest),
#       il sınırı/merkezi lib/iller.js (Natural Earth, GeoNames).
# Yöntem: merkeze en yakın nehir kolundan NEXT_DOWN zinciri sonuna kadar izlenir. İl payı: ilin içinde ~3 km aralıklı
#         noktaların havzası NEXT_DOWN zinciriyle sona kadar izlenip sayılır (enlem cos ağırlıklı).
import sys, os, json, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak, shapefile
import numpy as np
from shapely.geometry import shape, Point, LineString
from shapely.strtree import STRtree

BD = ortak.ac('https://data.hydrosheds.org/file/hydrobasins/standard/hybas_eu_lev12_v1c.zip')
RD = ortak.ac('https://data.hydrosheds.org/file/HydroRIVERS/HydroRIVERS_v10_eu_shp.zip')
KUTU = (24.0, 33.0, 48.0, 44.0)
kesisir = lambda b: not (b[2] < KUTU[0] or b[0] > KUTU[2] or b[3] < KUTU[1] or b[1] > KUTU[3])

# ── havzalar ──
sf = shapefile.Reader(os.path.join(BD, 'hybas_eu_lev12_v1c'))
alan = [f[0] for f in sf.fields[1:]]
rec = {}
for i, r in enumerate(sf.iterRecords()):
    d = dict(zip(alan, r)); d['i'] = i; rec[d['HYBAS_ID']] = d
geo, ids = [], []
for i, sh in enumerate(sf.iterShapes()):
    if kesisir(sh.bbox): geo.append(shape(sh.__geo_interface__)); ids.append(sf.record(i)['HYBAS_ID'])
agac = STRtree(geo)
print('havza', len(rec), 'bölgede', len(geo))

def havza(p):
    for k in agac.query(p, predicate='intersects'): return ids[k]
    return ids[agac.nearest(p)]

# Van Gölü kapalı havzadır; HydroBASINS v1c onu Dicle'ye bağlıyor. Göl havzalarından geçen her zincir gölde biter.
GOLLER = json.load(open(ortak.indir('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_lakes.geojson')))
VAN_POLI = next(shape(f['geometry']) for f in GOLLER['features'] if shape(f['geometry']).contains(Point(42.9, 38.65)))
VAN_GOL = {ids[k] for k in agac.query(VAN_POLI, predicate='intersects') if geo[k].intersection(VAN_POLI).area > .04 * geo[k].area}
VAN = 'VAN'
son_onbellek = {}
def son(h):
    zincir = []
    while h not in son_onbellek and h not in VAN_GOL and rec[h]['NEXT_DOWN'] != 0:
        zincir.append(h); h = rec[h]['NEXT_DOWN']
    s = VAN if h in VAN_GOL else son_onbellek.get(h, h)
    for z in zincir: son_onbellek[z] = s
    return s

def nokta_of(h):
    i = rec[h]['i']; return shape(sf.shape(i).__geo_interface__).representative_point()

sinif_onbellek = {}
def sinif(s):
    """Son havzanın konumundan alıcı ortam."""
    if s == VAN: return 'Kapali'
    if s in sinif_onbellek: return sinif_onbellek[s]
    p = nokta_of(s); x, y = p.x, p.y; endo = rec[s]['ENDO']
    if x > 46 and y > 35.5: k = 'Hazar'
    elif x > 45 and y < 33: k = 'Basra'
    elif endo == 2: k = 'Kapali'
    elif 26.6 <= x <= 30.1 and 40.15 <= y <= 41.05: k = 'Marmara'
    elif (y >= 40.85 and x >= 27.3) or (y >= 40.6 and 36 < x < 42): k = 'Karadeniz'
    elif x <= 28.3 and y > 36.6: k = 'Ege'
    elif y < 37.6 and x < 36.6: k = 'Akdeniz'
    else: k = f'?{x:.2f},{y:.2f},{endo}'
    sinif_onbellek[s] = k
    return k

# ── nehir kolları ──
sr = shapefile.Reader(os.path.join(RD, 'HydroRIVERS_v10_eu_shp', 'HydroRIVERS_v10_eu'))
ra = [f[0] for f in sr.fields[1:]]
R = {}
for i, r in enumerate(sr.iterRecords()):
    d = dict(zip(ra, r)); R[d['HYRIV_ID']] = (d['NEXT_DOWN'], d['DIST_DN_KM'], d['UPLAND_SKM'], d['HYBAS_L12'], d['ORD_FLOW'], i)
print('kol', len(R))
GEOM = {}
def kol_geom(h):
    if h not in GEOM: GEOM[h] = [(round(x, 4), round(y, 4)) for x, y in sr.shape(R[h][5]).points]
    return GEOM[h]

# merkez çevresindeki kollar
bolge = []
for h, v in R.items():
    pass
def yakin_kol(merkez, hb):
    aday = [h for h, v in R.items() if v[3] == hb]
    if not aday:
        cx, cy = merkez
        aday = [h for h in bolge_kol if abs(bolge_kol[h][0] - cx) < .25 and abs(bolge_kol[h][1] - cy) < .25]
    c = math.cos(math.radians(merkez[1]))
    def uzak(h):
        return min(((x - merkez[0]) * c) ** 2 + (y - merkez[1]) ** 2 for x, y in kol_geom(h))
    return min(aday, key=uzak)

from collections import defaultdict
hb_kol = defaultdict(list)
for h, v in R.items(): hb_kol[v[3]].append(h)

# görsel için Türkiye ve akış yönündeki büyük kollar
bolge_kol = {}
for i, sh in enumerate(sr.iterShapes()):
    if kesisir(sh.bbox):
        h = sr.record(i)['HYRIV_ID']
        x, y = sh.points[len(sh.points) // 2]; bolge_kol[h] = (x, y)
print('bölgede kol', len(bolge_kol))

def yakin(merkez):
    hb = havza(Point(merkez))
    aday = list(hb_kol.get(hb, []))
    cx, cy = merkez; c = math.cos(math.radians(cy))
    if not aday:
        aday = [h for h, (x, y) in bolge_kol.items() if abs(x - cx) < .2 and abs(y - cy) < .2]
    return min(aday, key=lambda h: min(((x - cx) * c) ** 2 + (y - cy) ** 2 for x, y in kol_geom(h))), hb

def sadelestir(pts, tol=.008):
    return [[round(x, 3), round(y, 3)] for x, y in LineString(pts).simplify(tol).coords] if len(pts) > 2 else [[round(x, 3), round(y, 3)] for x, y in pts]

L = ortak.iller()
sonuc = []
for p, g in L:
    ad, m = p['ad'], p['merkez']
    h, hb = yakin(m)
    pts = kol_geom(h)
    cx, cy = m; c = math.cos(math.radians(cy))
    k0 = min(range(len(pts)), key=lambda i: ((pts[i][0] - cx) * c) ** 2 + (pts[i][1] - cy) ** 2)
    yol = [tuple(m)] + pts[k0:]
    km = R[h][1]
    n = h; vanda = son(hb) == VAN
    while R[n][0] != 0 and not (vanda and VAN_POLI.contains(Point(yol[-1]))):
        n = R[n][0]; q = kol_geom(n); yol += q[1:]
    if vanda:
        kes = next((i for i, q in enumerate(yol) if VAN_POLI.contains(Point(q))), len(yol) - 1)
        yol = yol[:kes + 3]; km = sum(math.dist((a[0] * c, a[1]), (b[0] * c, b[1])) * 111.2 for a, b in zip(yol, yol[1:]))
        hedef = 'Kapali'
    else:
        # damlanın vardığı yer: nehir zincirinin sonundaki havzanın zinciri
        hedef = sinif(son(R[n][3]))
    # il yüzölçümü payı
    pay = defaultdict(float)
    x0, y0, x1, y1 = g.bounds; adim = .03
    from shapely.prepared import prep
    pg = prep(g)
    for y in np.arange(y0 + adim / 2, y1, adim):
        w = math.cos(math.radians(y))
        for x in np.arange(x0 + adim / 2, x1, adim):
            q = Point(x, y)
            if pg.contains(q): pay[sinif(son(havza(q)))] += w
    t = sum(pay.values())
    pay = {k: round(v / t * 100, 1) for k, v in sorted(pay.items(), key=lambda kv: -kv[1])}
    sonuc.append(dict(ad=ad, merkez=m, hedef=hedef, km=round(km), bitis=[round(yol[-1][0], 3), round(yol[-1][1], 3)], pay=pay, yol=sadelestir(yol)))
    print(f"{ad:16s} {hedef:10s} {km:7.0f} km  {pay}")

sira = ortak.tr_sirala([s['ad'] for s in sonuc]); sonuc.sort(key=lambda s: sira.index(s['ad']))
# Türkiye'nin yüzölçümünün paylaşımı (il alanı ağırlıklı)
ALAN = {p['ad']: g.area * math.cos(math.radians(g.centroid.y)) for p, g in L}
tum = defaultdict(float)
for s in sonuc:
    for k, v in s['pay'].items(): tum[k] += v * ALAN[s['ad']]
T = sum(tum.values()); tum = {k: round(v / T * 100, 1) for k, v in sorted(tum.items(), key=lambda kv: -kv[1])}
print('Türkiye payı', tum)

# görsel ağ: Türkiye içinden geçen her kolun aşağı zinciri + yeterince büyük kollar
ciz = set()
for h, (x, y) in bolge_kol.items():
    if 25 < x < 45.5 and 35.5 < y < 42.6 and R[h][2] >= 120:
        n = h
        while n and n not in ciz:
            ciz.add(n); n = R[n][0]
for s in sonuc: pass
ag = []
for h in ciz:
    u = R[h][2]
    pts = sadelestir(kol_geom(h), .015)
    sn = sinif(son(R[h][3]))
    ag.append([sn, int(u), pts])
print('ağ kolu', len(ag))
gol = [sadelestir(list(shape(f['geometry']).geoms[0].exterior.coords) if f['geometry']['type'] == 'MultiPolygon' else f['geometry']['coordinates'][0], .01)
       for f in GOLLER['features'] if (lambda b: 24 < b[0] < 55 and 30 < b[1] < 47 and (b[2] - b[0]) > .15)(shape(f['geometry']).bounds)]

# ── her hücrenin vardığı deniz (görsel katman) ──
import shapely
G = .01
xs = np.arange(25.6, 44.85, G); ys = np.arange(42.15, 35.75, -G)
XX, YY = np.meshgrid(xs, ys)
from PIL import Image, ImageDraw
def raster(geom):
    im = Image.new('L', (len(xs), len(ys)), 0); d = ImageDraw.Draw(im)
    for poly in (geom.geoms if geom.geom_type == 'MultiPolygon' else [geom]):
        d.polygon([((x - 25.6) / G, (42.15 - y) / G) for x, y in poly.exterior.coords], fill=1)
    return np.asarray(im).astype(bool)
tr = np.zeros(XX.shape, bool)
for p, g in L: tr |= raster(g)
pts = shapely.points(XX[tr], YY[tr])
pi, gi = agac.query(pts, predicate='intersects')
SIRA = ['Karadeniz', 'Basra', 'Hazar', 'Akdeniz', 'Ege', 'Marmara', 'Kapali']
kod = np.full(len(pts), 255, np.uint8)
onbellek = {}
for a, b in zip(pi, gi):
    hb = ids[b]
    if hb not in onbellek:
        k = sinif(son(hb)); onbellek[hb] = SIRA.index(k) if k in SIRA else 0
    kod[a] = onbellek[hb]
S = np.full(XX.shape, 255, np.uint8); S[tr] = kod
np.save(os.path.join(ortak.HAM, 'yagmur-sinif.npy'), S)

# ── Erzurum: birbirine en yakın üç hücre, üç ayrı denize ──
ez = next(g for p, g in L if p['ad'] == 'Erzurum'); m = raster(ez)
P = {k: np.stack([XX[m & (S == i)] * math.cos(math.radians(40)), YY[m & (S == i)]], 1) for i, k in enumerate(SIRA[:3])}
from scipy.spatial import cKDTree
T = {k: cKDTree(v) for k, v in P.items()}
aday = P['Karadeniz']
d1, i1 = T['Basra'].query(aday); d2, i2 = T['Hazar'].query(aday)
k = int(np.argmin(np.maximum(d1, d2)))
uc = {'Karadeniz': aday[k], 'Basra': P['Basra'][i1[k]], 'Hazar': P['Hazar'][i2[k]]}
merkez = np.mean(list(uc.values()), axis=0)
uclu = []
def iz(pt):
    h, hb = yakin(pt); pts_ = kol_geom(h); cx, cy = pt; c = math.cos(math.radians(cy))
    k0 = min(range(len(pts_)), key=lambda i: ((pts_[i][0] - cx) * c) ** 2 + (pts_[i][1] - cy) ** 2)
    yol = [tuple(pt)] + pts_[k0:]; n = h
    while R[n][0] != 0:
        n = R[n][0]; yol += kol_geom(n)[1:]
    return yol, sinif(son(R[n][3])), R[h][1]
for k, q in uc.items():
    # üç noktayı damla görseli için birkaç km dışa kaydır ki akacağı kol doğru havzada bulunsun
    v = q - merkez; yon = v / (np.linalg.norm(v) + 1e-9)
    for it in [0, .03, .06, .1, .15, .22]:
        r = q + yon * it; pt = (float(r[0] / math.cos(math.radians(40))), float(r[1]))
        yol, hedef, km = iz(pt)
        if hedef == k: break
    assert hedef == k, (k, hedef)
    uclu.append(dict(hedef=k, nokta=[round(pt[0], 3), round(pt[1], 3)], km=round(km), yol=sadelestir(yol)))
    print('Erzurum', k, pt, round(km), 'km')
print('üç nokta arası en fazla', round(max(np.linalg.norm(uc[a] - uc[b]) for a in uc for b in uc) * 111), 'km')
ortak.yaz('hys-25', 'yagmur', 'YAGMUR', dict(iller=sonuc, turkiye=tum, ag=ag, gol=gol, uclu=uclu))
