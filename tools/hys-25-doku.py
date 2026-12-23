#!/usr/bin/env python3
# hys-25-yagmur görsel varlıkları: gece kabartma dokusu, yükseklik ızgarası, havza renk katmanları.
# Veri: yükseklik AWS Terrain Tiles; kıyı, göl ve ülke sınırı Natural Earth 1:10m; nehir/havza tools/hys-25-yagmur.py çıktısı.
# Önce tools/hys-25-yagmur.py çalıştırılır.
import sys, os, io, json, math, base64
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak, dem
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
from shapely.geometry import shape, box

LON0, LAT0, LON1, LAT1 = 23.0, 28.0, 52.0, 45.5
CS = math.cos(math.radians(37))
TW = 4096; TH = round(TW * (LAT1 - LAT0) / ((LON1 - LON0) * CS))
SINIF = ['Karadeniz', 'Basra', 'Hazar', 'Akdeniz', 'Ege', 'Marmara', 'Kapali']
RENK = {'Karadeniz': '#3EC6E0', 'Basra': '#FFB238', 'Hazar': '#B06CF0', 'Akdeniz': '#5BE38B',
        'Ege': '#4F8BFF', 'Marmara': '#7FE7D4', 'Kapali': '#FF5A5F'}
rgb = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))

s = open(os.path.join(ortak.KOK, 'veri', 'hys-25', 'yagmur.js'), encoding='utf8').read()
Y = json.loads(s[s.index('{'):s.rindex('}') + 1])
NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/'
ne = lambda ad: [shape(f['geometry']) for f in json.load(open(ortak.indir(NE + ad)))['features']]
KUTU = box(LON0 - 1, LAT0 - 1, LON1 + 1, LAT1 + 1)
kirp = lambda gs: [p for g in gs if g.intersects(KUTU) for p in (lambda q: getattr(q, 'geoms', [q]))(g.intersection(KUTU))]

def cizici(w, h, b=(LON0, LAT0, LON1, LAT1)):
    lo0, la0, lo1, la1 = b
    return lambda pts: [((x - lo0) / (lo1 - lo0) * w, (la1 - y) / (la1 - la0) * h) for x, y in pts]

def maske(polys, w, h, b=(LON0, LAT0, LON1, LAT1), kat=2):
    im = Image.new('L', (w * kat, h * kat), 0); d = ImageDraw.Draw(im); px = cizici(w * kat, h * kat, b)
    for p in polys:
        if p.geom_type != 'Polygon': continue
        d.polygon(px(p.exterior.coords), fill=255)
        for r in p.interiors: d.polygon(px(r.coords), fill=0)
    return np.asarray(im.resize((w, h), Image.LANCZOS), np.float32) / 255

# ── yükseklik ──
H = dem.izgara(LON0, LAT0, LON1, LAT1, TW, TH, 7).astype(np.float32)
kara = maske(kirp(ne('ne_10m_land.geojson')), TW, TH)
gol = maske(kirp(ne('ne_10m_lakes.geojson')), TW, TH)
kara = kara * (1 - gol)
L = ortak.iller()
turkiye = maske([p for _, g in L for p in getattr(g, 'geoms', [g])], TW, TH)
turkiye = np.clip(ndimage.gaussian_filter(turkiye, 1.2) * 1.6, 0, 1) * kara

# gölge: kuzeybatıdan ışık
dy_m = (LAT1 - LAT0) / TH * 111200; dx_m = (LON1 - LON0) / TW * 111200 * CS
gy, gx = np.gradient(ndimage.gaussian_filter(np.maximum(H, 0), .8))
gx /= dx_m; gy /= dy_m
def golge(azimut, egim, z):
    a, e = math.radians(azimut), math.radians(egim)
    lx, ly, lz = math.sin(a) * math.cos(e), math.cos(a) * math.cos(e), math.sin(e)
    nx, ny = -gx * z, gy * z          # satır güneye artar
    return np.clip((nx * lx + ny * ly + lz) / np.sqrt(nx * nx + ny * ny + 1), 0, 1) - lz
g1 = golge(315, 42, 9); g2 = golge(260, 55, 9)
isik = 1 + 1.25 * g1 + .35 * g2

def rampa(h, duraklar):
    x = [d[0] for d in duraklar]
    return np.stack([np.interp(h, x, [rgb(d[1])[i] for d in duraklar]) for i in range(3)], -1).astype(np.float32)

tr_renk = rampa(H, [(0, '#27434B'), (500, '#2F4A52'), (1100, '#3F545B'), (2000, '#5A696C'), (3500, '#8C989B'), (5000, '#CBD3D6')])
dis_renk = rampa(H, [(0, '#1A2831'), (800, '#223240'), (2000, '#34444F'), (3500, '#566571'), (5000, '#8E9AA3')])
kara_renk = dis_renk + (tr_renk - dis_renk) * turkiye[..., None]
kara_renk *= isik[..., None]

# deniz: kıyıdan uzaklaştıkça koyulaşan
uzak = ndimage.distance_transform_edt(kara < .5) * dy_m / 1000
deniz = rampa(uzak, [(0, '#173A52'), (12, '#102C42'), (60, '#0B1E2F'), (400, '#08151F')])
derin = np.clip(-H / 3000, 0, 1)
deniz *= (1 - .18 * derin)[..., None]
img = deniz + (kara_renk - deniz) * kara[..., None]

# kıyı çizgisi
kenar = np.clip(ndimage.gaussian_filter(np.abs(kara - ndimage.gaussian_filter(kara, 1.6)), .7) * 3.2, 0, 1)
img += (np.array(rgb('#6FA8C4'), np.float32) - img) * (kenar * .75)[..., None]
img = np.clip(img, 0, 255)

# nehir ağı (soluk), il ve ülke sınırları
def ciz(w, h, b, cizimler, kat=2):
    ov = Image.new('RGBA', (w * kat, h * kat), (0, 0, 0, 0)); d = ImageDraw.Draw(ov); px = cizici(w * kat, h * kat, b)
    for pts, renk, kal in cizimler:
        d.line(px(pts), fill=renk, width=max(1, round(kal * kat)), joint='curve')
    return ov.resize((w, h), Image.LANCZOS)

nehir = []
for sn, u, pts in sorted(Y['ag'], key=lambda a: a[1]):
    k = min(1, math.log10(max(u, 100) / 100) / 3)
    nehir.append((pts, (110, 180, 220, int(90 + 160 * k)), 1.0 + 3.8 * k ** 1.6))
ulke = []
for g in kirp(ne('ne_10m_admin_0_boundary_lines_land.geojson')):
    if g.geom_type == 'LineString': ulke.append((list(g.coords), (190, 208, 220, 105), 1.6))
il = []
for _, g in L:
    for p in getattr(g, 'geoms', [g]):
        il.append((list(p.exterior.coords), (226, 238, 244, 58), 1.1))
taban = Image.fromarray(img.astype(np.uint8)).convert('RGBA')
for katman in (il, ulke, nehir):
    taban.alpha_composite(ciz(TW, TH, (LON0, LAT0, LON1, LAT1), katman))
ImageDraw.Draw(taban)
# göller: nehirlerin üstünde kalsın
g_im = Image.new('RGBA', taban.size, (18, 52, 74, 255)); g_im.putalpha(Image.fromarray((np.clip(gol, 0, 1) * 235).astype(np.uint8)))
taban.alpha_composite(g_im)

def b64(im, tur, **kw):
    f = io.BytesIO(); im.save(f, tur, **kw)
    return f'data:image/{tur.lower()};base64,' + base64.b64encode(f.getvalue()).decode()

# ── havza renk katmanları: alan dolgusu + o havzanın kolları ──
S = np.load(os.path.join(ortak.HAM, 'yagmur-sinif.npy'))
SB = (25.6, 42.15 - .01 * (S.shape[0] - 1), 25.6 + .01 * (S.shape[1] - 1), 42.15)

def sinif_alani(w, h, b, kod):
    lo0, la0, lo1, la1 = b
    lon = lo0 + (np.arange(w) + .5) / w * (lo1 - lo0); lat = la1 - (np.arange(h) + .5) / h * (la1 - la0)
    fx = (lon - 25.6) / .01; fy = (42.15 - lat) / .01
    m = ndimage.gaussian_filter((S == kod).astype(np.float32), 1.0)
    return ndimage.map_coordinates(m, np.meshgrid(fy, fx, indexing='ij'), order=1, mode='constant')

def katman(w, h, b, siniflar, dolgu=.50, kol_kat=1.0, kenarlik=None):
    rgba = np.zeros((h, w, 4), np.float32)
    for ad in siniflar:
        a = np.clip((sinif_alani(w, h, b, SINIF.index(ad)) - .5) * 4 + .5, 0, 1) * dolgu
        yeni = a > rgba[..., 3]
        rgba[..., :3][yeni] = rgb(RENK[ad]); rgba[..., 3] = np.maximum(rgba[..., 3], a)
    ov = Image.fromarray(np.dstack([rgba[..., :3], rgba[..., 3] * 255]).astype(np.uint8), 'RGBA')
    olcek = w / (b[2] - b[0]) / (TW / (LON1 - LON0))
    kollar = []
    for sn, u, pts in sorted(Y['ag'], key=lambda a: a[1]):
        if sn not in siniflar: continue
        k = min(1, math.log10(max(u, 100) / 100) / 3)
        kollar.append((pts, rgb(RENK[sn]) + (255,), (1.0 + 4.2 * k ** 1.5) * kol_kat * olcek))
    if kollar: ov.alpha_composite(ciz(w, h, b, kollar))
    if kenarlik:
        ov.alpha_composite(ciz(w, h, b, kenarlik))
    return ov

W2 = 2048; H2 = round(TH / 2)
kat = {ad: b64(katman(W2, H2, (LON0, LAT0, LON1, LAT1), sn), 'WEBP', quality=82) for ad, sn in
       [('basra', ['Basra']), ('kapali', ['Kapali']), ('diger', ['Karadeniz', 'Hazar', 'Akdeniz', 'Ege', 'Marmara'])]}

# Erzurum yaması: il içi üç havza, yakın plan için yüksek çözünürlük
EB = (39.4, 38.7, 43.6, 41.7)
ew = 1200; eh = round(ew * (EB[3] - EB[1]) / ((EB[2] - EB[0]) * CS))
ez = next(g for p, g in L if p['ad'] == 'Erzurum')
ezm = maske(list(getattr(ez, 'geoms', [ez])), ew, eh, EB)
ov = np.array(katman(ew, eh, EB, ['Karadeniz', 'Basra', 'Hazar'], dolgu=.46, kol_kat=.55), np.float32)
ov[..., 3] *= ezm
ov = Image.fromarray(ov.astype(np.uint8), 'RGBA')
sinirlar = [(list(p.exterior.coords), (255, 255, 255, 235), 4.5) for p in getattr(ez, 'geoms', [ez])]
ov.alpha_composite(ciz(ew, eh, EB, sinirlar))

# yükseklik ızgarası (mesh için): deniz düz
NX, NY = 464, 352
HM = dem.izgara(LON0, LAT0, LON1, LAT1, NX, NY, 7)
km_maske = maske(kirp(ne('ne_10m_land.geojson')), NX, NY)
HM = (np.maximum(HM, 0) * np.clip(km_maske * 2, 0, 1)).astype('<i2')

# ── dış halka: aynı boyama, düşük çözünürlük (geniş planlarda harita ekranı doldursun) ──
DB = (6.0, 10.0, 69.0, 62.0)
def dis_doku(tw=2048):
    lo0, la0, lo1, la1 = DB
    cs = CS; th = round(tw * (la1 - la0) / ((lo1 - lo0) * cs))
    h = dem.izgara(lo0, la0, lo1, la1, tw, th, 5).astype(np.float32)
    kutu = box(lo0 - 1, la0 - 1, lo1 + 1, la1 + 1)
    kirpd = lambda gs: [p for g in gs if g.intersects(kutu) for p in (lambda q: getattr(q, 'geoms', [q]))(g.intersection(kutu))]
    k = maske(kirpd(ne('ne_10m_land.geojson')), tw, th, DB) * (1 - maske(kirpd(ne('ne_10m_lakes.geojson')), tw, th, DB))
    dym = (la1 - la0) / th * 111200; dxm = (lo1 - lo0) / tw * 111200 * cs
    ggy, ggx = np.gradient(ndimage.gaussian_filter(np.maximum(h, 0), .6)); ggx /= dxm; ggy /= dym
    def g(az, el, z):
        a, e = math.radians(az), math.radians(el); lx, ly, lz = math.sin(a) * math.cos(e), math.cos(a) * math.cos(e), math.sin(e)
        nx, ny = -ggx * z, ggy * z
        return np.clip((nx * lx + ny * ly + lz) / np.sqrt(nx * nx + ny * ny + 1), 0, 1) - lz
    ışık = 1 + 1.25 * g(315, 42, 13) + .35 * g(260, 55, 13)
    kr = rampa(h, [(0, '#1A2831'), (800, '#223240'), (2000, '#34444F'), (3500, '#566571'), (5000, '#8E9AA3')]) * ışık[..., None]
    uz = ndimage.distance_transform_edt(k < .5) * dym / 1000
    dz = rampa(uz, [(0, '#173A52'), (12, '#102C42'), (60, '#0B1E2F'), (400, '#08151F')])
    dz *= (1 - .18 * np.clip(-h / 3000, 0, 1))[..., None]
    im = dz + (kr - dz) * k[..., None]
    kn = np.clip(ndimage.gaussian_filter(np.abs(k - ndimage.gaussian_filter(k, 1.2)), .5) * 3.0, 0, 1)
    im += (np.array(rgb('#6FA8C4'), np.float32) - im) * (kn * .6)[..., None]
    t = Image.fromarray(np.clip(im, 0, 255).astype(np.uint8)).convert('RGBA')
    sn = [(list(x.coords), (190, 208, 220, 80), 1.0) for x in kirpd(ne('ne_10m_admin_0_boundary_lines_land.geojson')) if x.geom_type == 'LineString']
    t.alpha_composite(ciz(tw, th, DB, sn))
    return t.convert('RGB')

veri = dict(kutu=[LON0, LAT0, LON1, LAT1], dis=dict(kutu=DB, doku=b64(dis_doku(), 'JPEG', quality=84)), doku=b64(taban.convert('RGB'), 'JPEG', quality=86), kat=kat,
            erz=dict(kutu=EB, doku=b64(ov, 'WEBP', quality=88)), nx=NX, ny=NY, yuk=base64.b64encode(HM.tobytes()).decode())
ortak.yaz('hys-25', 'doku', 'DOKU', veri)
os.makedirs(os.path.join(ortak.KOK, 'out'), exist_ok=True)
taban.convert('RGB').resize((1600, round(1600 * TH / TW))).save(os.path.join(ortak.KOK, 'out', 'hys-25-doku.jpg'))
print('doku', TW, TH, 'boyut', os.path.getsize(os.path.join(ortak.KOK, 'veri', 'hys-25', 'doku.js')) // 1024, 'KB')
