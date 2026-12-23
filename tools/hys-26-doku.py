#!/usr/bin/env python3
# hys-26-delik görselleri: küre dokusu (eşdikdörtgen), Pasifik yaması, il çizgileri ve karşı noktaları.
# Veri: AWS Terrain Tiles (kara + deniz tabanı), Natural Earth kıyı/sınır, lib/iller.js.
import sys, os, io, json, math, base64
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak, dem
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
from shapely.geometry import shape, box
from shapely.ops import unary_union

NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/'
ne = lambda ad: [shape(f['geometry']) for f in json.load(open(ortak.indir(NE + ad)))['features']]
rgb = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
KARA = [p for g in ne('ne_10m_land.geojson') + ne('ne_10m_minor_islands.geojson') for p in getattr(g, 'geoms', [g])]
SINIR = [g for g in ne('ne_50m_admin_0_boundary_lines_land.geojson')]
L = ortak.iller()

def rampa(h, duraklar):
    x = [d[0] for d in duraklar]
    return np.stack([np.interp(h, x, [rgb(d[1])[i] for d in duraklar]) for i in range(3)], -1).astype(np.float32)

def boya(b, w, h, z, kabart=10, tr_renkli=True):
    lo0, la0, lo1, la1 = b
    H = dem.izgara(lo0, max(la0, -84.9), lo1, min(la1, 84.9), w, round(h * (min(la1, 84.9) - max(la0, -84.9)) / (la1 - la0)), z).astype(np.float32)
    ust = round((la1 - min(la1, 84.9)) / (la1 - la0) * h)
    H = np.pad(H, ((ust, h - ust - H.shape[0]), (0, 0)), mode='edge')
    px = lambda pts, k: [((x - lo0) / (lo1 - lo0) * w * k, (la1 - y) / (la1 - la0) * h * k) for x, y in pts]
    kutu = box(lo0 - 1, la0 - 1, lo1 + 1, la1 + 1)
    def maske(polys, k=2):
        im = Image.new('L', (w * k, h * k), 0); d = ImageDraw.Draw(im)
        for p in polys:
            if p.geom_type != 'Polygon' or not p.intersects(kutu): continue
            d.polygon(px(p.exterior.coords, k), fill=255)
            for r in p.interiors: d.polygon(px(r.coords, k), fill=0)
        return np.asarray(im.resize((w, h), Image.LANCZOS), np.float32) / 255
    kara = maske(KARA)
    dx = (lo1 - lo0) / w * 111200 * np.maximum(np.cos(np.radians(np.linspace(la1, la0, h))), .15)[:, None]
    dy = (la1 - la0) / h * 111200
    gy, gx = np.gradient(ndimage.gaussian_filter(H, .7)); gx /= dx; gy /= dy
    def golge(az, el, z_):
        a, e = math.radians(az), math.radians(el)
        lx, ly, lz = math.sin(a) * math.cos(e), math.cos(a) * math.cos(e), math.sin(e)
        nx, ny = -gx * z_, gy * z_
        return np.clip((nx * lx + ny * ly + lz) / np.sqrt(nx * nx + ny * ny + 1), 0, 1) - lz
    g = golge(315, 42, kabart)
    deniz = rampa(H, [(-8000, '#06121D'), (-5500, '#0A1C2C'), (-4000, '#0E263A'), (-2500, '#143349'), (-1000, '#1B4058'), (0, '#245570')])
    deniz *= (1 + .55 * g)[..., None]
    kr = rampa(H, [(0, '#3E5E60'), (600, '#4F6B66'), (1500, '#6B7D72'), (3000, '#96998C'), (5000, '#D8D8D0')])
    kr *= (1 + 1.0 * g)[..., None]
    if tr_renkli:
        tr = maske([p for _, gg in L for p in getattr(gg, 'geoms', [gg])])
        turuncu = rampa(H, [(0, '#FF6B2C'), (1500, '#FF7E3E'), (3500, '#FFB68A')]) * (1 + .75 * g)[..., None]
        kr = kr + (turuncu - kr) * tr[..., None]
    img = deniz + (kr - deniz) * kara[..., None]
    kenar = np.clip(ndimage.gaussian_filter(np.abs(kara - ndimage.gaussian_filter(kara, 1.1)), .5) * 3, 0, 1)
    img += (np.array(rgb('#8FC1D8'), np.float32) - img) * (kenar * .6)[..., None]
    im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).convert('RGBA')
    ov = Image.new('RGBA', (w * 2, h * 2), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    for s in SINIR:
        for part in getattr(s, 'geoms', [s]):
            if part.intersects(kutu): d.line(px(part.coords, 2), fill=(215, 228, 236, 70), width=2)
    im.alpha_composite(ov.resize((w, h), Image.LANCZOS))
    return im.convert('RGB')

def b64(im, q=85):
    f = io.BytesIO(); im.save(f, 'JPEG', quality=q)
    return 'data:image/jpeg;base64,' + base64.b64encode(f.getvalue()).decode()

dunya = boya((-180, -90, 180, 90), 4096, 2048, 4, kabart=14)
pb = (-169.33, -52.6, -119.33, -2.6)
pasifik = boya(pb, 2048, 2048, 6, kabart=8, tr_renkli=False)

# il sınır çizgileri (seyreltilmiş): karşı noktaları sayfada hesaplanır (nokta yansıması)
cizgi = []
for _, g in L:
    for p in getattr(g, 'geoms', [g]):
        if p.area < .01: continue
        cizgi.append([[round(x, 3), round(y, 3)] for x, y in p.exterior.simplify(.03).coords])
ulke = [[[round(x, 3), round(y, 3)] for x, y in q.exterior.simplify(.02).coords]
        for q in (lambda u: getattr(u, 'geoms', [u]))(unary_union([g for _, g in L]))]
os.makedirs(os.path.join(ortak.KOK, 'out'), exist_ok=True)
dunya.resize((1600, 800)).save(os.path.join(ortak.KOK, 'out', 'hys-26-dunya.jpg'))
pasifik.resize((800, 800)).save(os.path.join(ortak.KOK, 'out', 'hys-26-pasifik.jpg'))
ortak.yaz('hys-26', 'doku', 'DOKU', dict(dunya=b64(dunya, 84), pasifik=dict(kutu=pb, doku=b64(pasifik, 85)), il=cizgi, turkiye=ulke))
print('boyut', os.path.getsize(os.path.join(ortak.KOK, 'veri', 'hys-26', 'doku.js')) // 1024, 'KB')
