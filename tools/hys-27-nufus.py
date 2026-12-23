#!/usr/bin/env python3
# hys-27-nufus: Türkiye haritasını nüfusa göre yeniden çiz (difüzyon kartogramı, Gastner & Newman 2004).
# Her ilin alanı nüfusuyla orantılı olur; komşuluklar korunur. Her nokta ≈ 10.000 kişi (il içinde eşit dağıtılır).
# Veri: veri/hys-16/nufus-2025.json (TÜİK ADNKS 2025), veri/hys-14/hgm-alan.json (HGM yüzölçümü), sınır lib/iller.js.
import sys, os, json, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak
import numpy as np
from scipy.fft import dctn, idctn
from shapely.geometry import Point, Polygon
from shapely.prepared import prep

KOK = ortak.KOK
NUF = {i['ad']: i['nufus'] for i in json.load(open(os.path.join(KOK, 'veri/hys-16/nufus-2025.json')))['iller']}
ALAN = json.load(open(os.path.join(KOK, 'veri/hys-14/hgm-alan.json')))['alan']
for d in (NUF, ALAN):
    if 'Hakkâri' in d: d['Hakkari'] = d.pop('Hakkâri')
LON0, LAT0 = 35.25, 39.0; CS = math.cos(math.radians(LAT0))
prj = lambda a: np.stack([(a[..., 0] - LON0) * CS, a[..., 1] - LAT0], axis=-1)

# ── topoloji: yaylar paylaşımlı kalsın ──
s = open(os.path.join(KOK, 'lib/iller.js'), encoding='utf8').read()
topo = json.loads(s[s.index('{'):s.rindex('}') + 1])['topo']
sc, tr = topo['transform']['scale'], topo['transform']['translate']
yaylar = []
for a in topo['arcs']:
    p = np.cumsum(np.array(a, float), axis=0) * sc + tr
    p = prj(p)
    out = [p[0]]
    for u, v in zip(p[:-1], p[1:]):               # sık noktala: büyük deformasyonda kenar yumuşak kalsın
        n = max(1, int(math.ceil(np.linalg.norm(v - u) / .03)))
        out += [u + (v - u) * (k / n) for k in range(1, n + 1)]
    yaylar.append(np.array(out))
geos = topo['objects']['iller']['geometries']
ILLER = []
for g in geos:
    ps = g['arcs'] if g['type'] == 'MultiPolygon' else [g['arcs']]
    ILLER.append(dict(ad=g['properties']['ad'], poli=[[list(r) for r in p] for p in ps], merkez=g['properties']['merkez']))

def halka_noktalari(ix, Y):
    r = []
    for i in ix:
        p = Y[i] if i >= 0 else Y[~i][::-1]
        r.append(p if not r else p[1:])
    return np.concatenate(r)

def dis_halkalar(il, Y):
    return [r for r in (halka_noktalari(p[0], Y) for p in il["poli"]) if len(r) >= 4]

def alan_of(r):
    x, y = r[:, 0], r[:, 1]
    return .5 * abs(np.dot(x, np.roll(y, -1)) - np.dot(y, np.roll(x, -1)))

# ── ızgara ──
W, H = 36.0, 18.0; NX, NY = 1024, 512; dx, dy = W / NX, H / NY
gx = -W / 2 + (np.arange(NX) + .5) * dx; gy = -H / 2 + (np.arange(NY) + .5) * dy
from PIL import Image, ImageDraw

def izgarala(Y):
    """Her hücreye il indeksi (deniz/yurt dışı = -1)."""
    im = Image.new('I', (NX * 2, NY * 2), 0); d = ImageDraw.Draw(im)
    for k, il in enumerate(ILLER):
        for r in dis_halkalar(il, Y):
            d.polygon([((x + W / 2) / dx * 2, (y + H / 2) / dy * 2) for x, y in r], fill=k + 1)
    return np.asarray(im)[1::2, 1::2] - 1

kx = math.pi * np.arange(NX) / W; ky = math.pi * np.arange(NY) / H
K2 = kx[None, :] ** 2 + ky[:, None] ** 2

def ara(F, P):
    fx = (P[:, 0] + W / 2) / dx - .5; fy = (P[:, 1] + H / 2) / dy - .5
    ix = np.clip(np.floor(fx).astype(int), 0, NX - 2); iy = np.clip(np.floor(fy).astype(int), 0, NY - 2)
    tx = np.clip(fx - ix, 0, 1); ty = np.clip(fy - iy, 0, 1)
    return (F[iy, ix] * (1 - tx) + F[iy, ix + 1] * tx) * (1 - ty) + (F[iy + 1, ix] * (1 - tx) + F[iy + 1, ix + 1] * tx) * ty

def akit(Y, P0):
    """Yoğunluğu nüfusa göre kur, difüzyonu çöz, noktaları taşı. Döner: kare listesi (her biri noktaların konumu)."""
    G = izgarala(Y)
    alan = np.array([sum(alan_of(r) for r in dis_halkalar(il, Y)) for il in ILLER])
    pop = np.array([NUF[il['ad']] for il in ILLER], float)
    ort = pop.sum() / alan.sum()
    rho = np.full((NY, NX), ort)
    hucre = np.bincount(G[G >= 0], minlength=81) * dx * dy
    for k in range(81): rho[G == k] = pop[k] / hucre[k]
    rho /= ort
    F0 = dctn(rho, norm='ortho') * np.exp(-K2 * (1.2 * dx) ** 2)      # hafif yumuşatma
    P = P0.copy(); t = 0.0; dt = 2e-4; kareler = [(0.0, P.copy())]
    def hiz(t, P):
        r = idctn(F0 * np.exp(-K2 * t), norm='ortho')
        gy_, gx_ = np.gradient(r, dy, dx)
        r = np.maximum(r, 1e-3)
        return np.stack([ara(-gx_ / r, P), ara(-gy_ / r, P)], axis=1)
    while t < 60:
        v1 = hiz(t, P); m = P + v1 * dt / 2; v2 = hiz(t + dt / 2, m)
        adim = np.abs(v2 * dt).max()
        if adim > .6 * dx: dt *= .5; continue
        P = P + v2 * dt; t += dt
        kareler.append((t, P.copy()))
        if adim < .25 * dx: dt *= 1.4
        if np.abs(v2).max() < 2e-4 and t > 5: break
    return kareler

# taşınacak noktalar: tüm yay köşeleri + nüfus noktaları + il etiketleri
rng = np.random.default_rng(2025)
nokta, nokta_il = [], []
for k, il in enumerate(ILLER):
    rs = dis_halkalar(il, yaylar); ps = [Polygon(r).buffer(0) for r in rs]
    from shapely.ops import unary_union
    g = unary_union(ps); pg = prep(g); n = round(NUF[il['ad']] / 10000); x0, y0, x1, y1 = g.bounds
    # titreşimli ızgara: nokta yığılması olmadan eşit dağılım
    adim = math.sqrt(g.area / n) * .97
    while True:
        xs = np.arange(x0, x1, adim); ys = np.arange(y0, y1, adim)
        aday = [(x + rng.uniform(-.3, .3) * adim, y + rng.uniform(-.3, .3) * adim) for y in ys for x in xs]
        ic = [q for q in aday if pg.contains(Point(q))]
        if len(ic) >= n: break
        adim *= .97
    sec = rng.choice(len(ic), n, replace=False)
    nokta += [ic[i] for i in sec]; nokta_il += [k] * n
etiket = []
for il in ILLER:
    rs = dis_halkalar(il, yaylar); r = max(rs, key=alan_of); p = Polygon(r).buffer(0)
    from shapely.ops import polylabel
    q = polylabel(p if p.geom_type == 'Polygon' else max(p.geoms, key=lambda a: a.area), .01); etiket.append((q.x, q.y))

boy = [len(a) for a in yaylar]
tum = np.concatenate(yaylar + [np.array(nokta), np.array(etiket)])
ny_ = sum(boy)
def ayir(P):
    Y = []; i = 0
    for b in boy: Y.append(P[i:i + b]); i += b
    return Y

print('nokta', len(nokta), 'yay köşesi', ny_)
k1 = akit(yaylar, tum)
P1 = k1[-1][1]
# düzeltme turları: kalan alan hatasını gider
P = P1
for tur in range(3):
    Y = ayir(P[:ny_])
    alan = np.array([sum(alan_of(r) for r in dis_halkalar(il, Y)) for il in ILLER])
    pop = np.array([NUF[il['ad']] for il in ILLER], float)
    oran = (alan / alan.sum()) / (pop / pop.sum())
    print(f'tur {tur}: alan/nüfus oranı min {oran.min():.3f} max {oran.max():.3f} ort.hata %{100*np.mean(np.abs(oran-1)):.1f}')
    P = akit(Y, P)[-1][1]
Y = ayir(P[:ny_]); alan = np.array([sum(alan_of(r) for r in dis_halkalar(il, Y)) for il in ILLER])
oran = (alan / alan.sum()) / (np.array([NUF[il['ad']] for il in ILLER]) / sum(NUF.values()))
print(f'son: min {oran.min():.3f} max {oran.max():.3f} ort.hata %{100*np.mean(np.abs(oran-1)):.1f}')

# ara kareler: ilk akışın ortalama yer değiştirmesine göre eşit aralıklı 40 kare
yol = np.concatenate([[0], np.cumsum([np.linalg.norm(b[1] - a[1], axis=1).mean() for a, b in zip(k1[:-1], k1[1:])])])
KARE = 40; kareler = []
for i in range(KARE):
    u = i / (KARE - 1); h = u * yol[-1]; j = min(np.searchsorted(yol, h, 'right') - 1, len(k1) - 2)
    a = (h - yol[j]) / max(1e-12, yol[j + 1] - yol[j]); q = k1[j][1] * (1 - a) + k1[j + 1][1] * a
    kareler.append(q + (P - P1) * u)

# yayları seyrelt (görsel için yeterli), 0.001 birim tam sayıya çevir
tut = []
i = 0
for b in boy:
    ilk = list(range(i, i + b - 1, 2)) + [i + b - 1]; tut.append(ilk); i += b
ix = [j for t in tut for j in t]
enc = lambda A: np.round(A * 1000).astype(np.int32).ravel().tolist()
n_ilk, n_nok = len(ix), len(nokta)
veri = dict(kare=KARE, yayBoy=[len(t) for t in tut], nokta_il=nokta_il,
            yay=[enc(q[ix]) for q in kareler], nok=[enc(q[ny_:ny_ + n_nok]) for q in kareler[::3] + ([kareler[-1]] if (KARE - 1) % 3 else [])],
            noktaKare=list(range(0, KARE, 3)) + ([KARE - 1] if (KARE - 1) % 3 else []),
            et=[enc(q[ny_ + n_nok:]) for q in kareler])
top_p, top_a = sum(NUF.values()), sum(ALAN[il['ad']] for il in ILLER)
veri['iller'] = [dict(ad=il['ad'], poli=il['poli'], nufus=NUF[il['ad']], alan=ALAN[il['ad']],
                      kat=round((NUF[il['ad']] / top_p) / (ALAN[il['ad']] / top_a), 3)) for il in ILLER]
veri['toplam'] = top_p; veri['alanToplam'] = top_a
ortak.yaz('hys-27', 'nufus', 'NUFUS', veri)
s = sorted(veri['iller'], key=lambda i: -i['kat'])
print('en çok büyüyen', [(i['ad'], i['kat']) for i in s[:6]]); print('en çok küçülen', [(i['ad'], i['kat']) for i in s[-6:]])
print('büyüyen il sayısı', sum(i['kat'] > 1 for i in s), 'küçülen', sum(i['kat'] < 1 for i in s))
