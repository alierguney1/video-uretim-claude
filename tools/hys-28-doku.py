#!/usr/bin/env python3
# hys-28-zirve görselleri: şafak kabartma dokusu, Ağrı ve Erciyes görüş katmanları, il etiket noktaları, tablo.
# Önce tools/hys-28-zirve.py (.cache/ham/zirve*.npy) çalıştırılır. Veri: AWS Terrain Tiles, Natural Earth.
import sys, os, io, json, math, base64
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak, dem
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
from shapely.geometry import shape, box

Z = json.load(open(os.path.join(ortak.HAM, 'zirve.json')))
LON0, LAT0, LON1, LAT1 = Z['kutu']
H = np.load(os.path.join(ortak.HAM, 'zirve-H.npy'))
G = np.load(os.path.join(ortak.HAM, 'zirve-gorus.npy'), mmap_mode='r')
NY, NX = H.shape
CS = math.cos(math.radians(39))
NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/'
ne = lambda ad: [shape(f['geometry']) for f in json.load(open(ortak.indir(NE + ad)))['features']]
rgb = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
L = ortak.iller()
TRP = [p for _, g in L for p in getattr(g, 'geoms', [g])]

def cizici(w, h, b):
    lo0, la0, lo1, la1 = b
    return lambda pts, k=1: [((x - lo0) / (lo1 - lo0) * w * k, (la1 - y) / (la1 - la0) * h * k) for x, y in pts]

def maske(polys, w, h, b, k=2, deger=None):
    im = Image.new('L', (w * k, h * k), 0); d = ImageDraw.Draw(im); px = cizici(w, h, b)
    kutu = box(*b)
    for i, p in enumerate(polys):
        if p.geom_type != 'Polygon' or not p.intersects(kutu): continue
        d.polygon(px(p.exterior.coords, k), fill=255)
        for r in p.interiors: d.polygon(px(r.coords, k), fill=0)
    return np.asarray(im.resize((w, h), Image.LANCZOS), np.float32) / 255

def rampa(h, duraklar):
    x = [d[0] for d in duraklar]
    return np.stack([np.interp(h, x, [rgb(d[1])[i] for d in duraklar]) for i in range(3)], -1).astype(np.float32)

def boya(Hm, b, w, h, z=10, sinirlar=True):
    """Şafak: doğudan alçak güneş (sıcak), gölgeler mavi."""
    lo0, la0, lo1, la1 = b
    kutu = box(*b)
    kirp = lambda gs: [p for g in gs if g.intersects(kutu) for p in (lambda q: getattr(q, 'geoms', [q]))(g.intersection(kutu))]
    kara = maske(kirp(ne('ne_10m_land.geojson')), w, h, b) * (1 - maske(kirp(ne('ne_10m_lakes.geojson')), w, h, b))
    tr = maske(TRP, w, h, b) * kara
    dx = (lo1 - lo0) / w * 111200 * CS; dy = (la1 - la0) / h * 111200
    gy, gx = np.gradient(ndimage.gaussian_filter(np.maximum(Hm, 0), .7)); gx /= dx; gy /= dy
    def golge(az, el, ab):
        a, e = math.radians(az), math.radians(el)
        lx, ly, lz = math.sin(a) * math.cos(e), math.cos(a) * math.cos(e), math.sin(e)
        nx, ny = -gx * ab, gy * ab
        return np.clip((nx * lx + ny * ly + lz) / np.sqrt(nx * nx + ny * ny + 1), 0, 1)
    gunes = golge(95, 22, z); gok = golge(300, 50, z)
    taban = rampa(Hm, [(0, '#2A3650'), (600, '#35405A'), (1400, '#474C66'), (2400, '#66657A'), (3500, '#A7A3B4'), (5000, '#F2ECF2')])
    disari = taban * .72
    renk = disari + (taban - disari) * tr[..., None]
    aydinlik = .42 + .42 * gok
    img = renk * aydinlik[..., None] + rampa(gunes, [(0, '#000000'), (.38, '#000000'), (.62, '#5A2E20'), (.85, '#B46A3C'), (1, '#FFC98A')]) * .75 * (.55 + .45 * tr)[..., None]
    uzak = ndimage.distance_transform_edt(kara < .5) * dy / 1000
    deniz = rampa(uzak, [(0, '#24406A'), (10, '#182F54'), (50, '#102443'), (300, '#0C1B35')])
    img = deniz + (img - deniz) * kara[..., None]
    kenar = np.clip(ndimage.gaussian_filter(np.abs(kara - ndimage.gaussian_filter(kara, 1.3)), .6) * 3, 0, 1)
    img += (np.array(rgb('#8FB0D8'), np.float32) - img) * (kenar * .6)[..., None]
    im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).convert('RGBA')
    if sinirlar:
        ov = Image.new('RGBA', (w * 2, h * 2), (0, 0, 0, 0)); d = ImageDraw.Draw(ov); px = cizici(w, h, b)
        for p in TRP: d.line(px(p.exterior.coords, 2), fill=(232, 236, 255, 70), width=2)
        for g in kirp(ne('ne_10m_admin_0_boundary_lines_land.geojson')):
            if g.geom_type == 'LineString': d.line(px(g.coords, 2), fill=(236, 232, 255, 150), width=4)
        im.alpha_composite(ov.resize((w, h), Image.LANCZOS))
    return im.convert('RGB')

def b64(im, tur='JPEG', **kw):
    f = io.BytesIO(); im.save(f, tur, **kw)
    return f'data:image/{tur.lower()};base64,' + base64.b64encode(f.getvalue()).decode()

def kucult(A, w, h):
    return np.asarray(Image.fromarray(A.astype(np.float32), 'F').resize((w, h), Image.BILINEAR))

TW = 4096; TH = round(TW * (LAT1 - LAT0) / ((LON1 - LON0) * CS))
taban = boya(kucult(H, TW, TH), Z['kutu'], TW, TH, z=11)
DB = (6.0, 18.0, 66.0, 58.0)
dw = 2048; dh = round(dw * (DB[3] - DB[1]) / ((DB[2] - DB[0]) * CS))
dis = boya(dem.izgara(DB[0], DB[1], DB[2], DB[3], dw, dh, 5).astype(np.float32), DB, dw, dh, z=16, sinirlar=False)

# ── görüş katmanları: R = en yakın görünen hücrenin uzaklığı / 2 km, G = görünen oran, B = Türkiye ──
VW, VH = NX // 3, NY // 3
tr_v = maske(TRP, VW, VH, Z['kutu'])
il_no = np.full((NY, NX), -1, np.int16)
for i, (p, g) in enumerate(L):
    im = Image.new('1', (NX, NY), 0); d = ImageDraw.Draw(im); px = cizici(NX, NY, Z['kutu'])
    for q in getattr(g, 'geoms', [g]): d.polygon(px(q.exterior.coords), fill=1)
    il_no[np.asarray(im)] = i
adlar = [p['ad'] for p, _ in L]
lon = LON0 + (np.arange(NX) + .5) * (LON1 - LON0) / NX
lat = LAT1 - (np.arange(NY) + .5) * (LAT1 - LAT0) / NY

dag_ix = {m['ad']: i for i, m in enumerate(Z['dag'])}
katman = {}
for anahtar, ad in [('agri', 'Ağrı Dağı'), ('erciyes', 'Erciyes')]:
    m = Z['dag'][dag_ix[ad]]; A = np.asarray(G[dag_ix[ad]])[:VH * 3, :VW * 3]
    blok = A.reshape(VH, 3, VW, 3).transpose(0, 2, 1, 3).reshape(VH, VW, 9)
    gor = (blok > 0).mean(-1)
    uz = np.where(blok > 0, blok, 1e9).min(-1); uz[uz > 1e8] = 0
    _, (iy, ix) = ndimage.distance_transform_edt(uz == 0, return_indices=True)
    uz = uz[iy, ix]
    rgb_ = np.dstack([np.clip(uz / 2, 0, 255), np.clip(gor * 255 * 1.35, 0, 255), tr_v * 255]).astype(np.uint8)
    etiket = []
    dolu = np.asarray(G[dag_ix[ad]]) > 0
    for il, km2, min_km in m['gorunen']:
        i = adlar.index(il)
        yy, xx = np.nonzero(dolu & (il_no == i))
        # görünen hücrelerin ortasına en yakın görünen hücre
        cx, cy = lon[xx].mean(), lat[yy].mean()
        k = np.argmin(((lon[xx] - cx) * CS) ** 2 + (lat[yy] - cy) ** 2)
        etiket.append(dict(ad=il, km2=km2, min=min_km, p=[round(float(lon[xx[k]]), 3), round(float(lat[yy[k]]), 3)],
                           uzak=round(float(np.asarray(G[dag_ix[ad]])[yy[k], xx[k]]))))
    tr_alan = float((dolu & (il_no >= 0)).sum()); tum = float(dolu.sum())
    katman[anahtar] = dict(doku=b64(Image.fromarray(rgb_, 'RGB'), 'PNG', optimize=True), lon=m['lon'], lat=m['lat'], h=m['h'],
                           il=sorted(etiket, key=lambda e: e['min']), disari=round(100 * (1 - tr_alan / tum)))
    print(ad, 'il', len(etiket), 'dışarıda %', katman[anahtar]['disari'])

# ── tablo: ilin en geniş alanının göründüğü zirve ──
tablo = {}
for m in Z['dag']:
    for il, km2, _ in m['gorunen']:
        if il not in tablo or km2 > tablo[il][1]: tablo[il] = (m['ad'], km2)
tablo = {a: tablo.get(a, (None, 0))[0] for a in ortak.tr_sirala(adlar)}
print('görünmeyen', [a for a, v in tablo.items() if v is None])

MX, MY = 700, round(700 * (LAT1 - LAT0) / ((LON1 - LON0) * CS))
HM = np.maximum(kucult(H, MX, MY), 0)
# zirveler ızgarada ezilmesin
for m in Z['dag']:
    i = int((m['lon'] - LON0) / (LON1 - LON0) * MX); j = int((LAT1 - m['lat']) / (LAT1 - LAT0) * MY)
    HM[j, i] = max(HM[j, i], m['h'])
ortak.yaz('hys-28', 'doku', 'DOKU', dict(
    kutu=Z['kutu'], doku=b64(taban, quality=85), dis=dict(kutu=DB, doku=b64(dis, quality=82)),
    nx=MX, ny=MY, yuk=base64.b64encode(HM.astype('<i2').tobytes()).decode(), gorus=katman, tablo=tablo,
    dag=[dict(ad=m['ad'], il=m['il'], lon=m['lon'], lat=m['lat'], h=m['h'], sayi=m['sayi']) for m in Z['dag']]))
os.makedirs(os.path.join(ortak.KOK, 'out'), exist_ok=True)
taban.resize((1600, round(1600 * TH / TW))).save(os.path.join(ortak.KOK, 'out', 'hys-28-doku.jpg'))
print('boyut', os.path.getsize(os.path.join(ortak.KOK, 'veri', 'hys-28', 'doku.js')) // 1024, 'KB')
