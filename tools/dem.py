#!/usr/bin/env python3
# Yükseklik ızgarası: AWS "Terrain Tiles" (terrarium PNG; SRTM, GMTED, ETOPO1 birleşimi, açık veri) → enlem-boylam ızgarası.
import io, math, os, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak

def karo(z, x, y):
    n = 2 ** z; x %= n; y = min(max(y, 0), n - 1)   # 180° boylam sarar, kutup dışı kenar karosu
    f = ortak.indir(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png', f'dem/{z}-{x}-{y}.png')
    a = np.asarray(Image.open(f).convert('RGB'), dtype=np.float64)
    return a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768

def izgara(lon0, lat0, lon1, lat1, nx, ny, z):
    """Döner: (ny, nx) yükseklik dizisi (m); satır 0 = kuzey. Deniz tabanı negatif."""
    n = 2 ** z
    tx = lambda lon: (lon + 180) / 360 * n
    ty = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n
    x0, x1, y0, y1 = int(tx(lon0)), int(tx(lon1)), int(ty(lat1)), int(ty(lat0))
    mozaik = np.empty(((y1 - y0 + 2) * 256, (x1 - x0 + 2) * 256), dtype=np.float32)
    isler = [(x, y) for x in range(x0, x1 + 2) for y in range(y0, y1 + 2)]
    with ThreadPoolExecutor(16) as h:
        for (x, y), a in zip(isler, h.map(lambda q: karo(z, *q), isler)):
            mozaik[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = a
    lon = lon0 + (np.arange(nx) + .5) * (lon1 - lon0) / nx
    lat = lat1 - (np.arange(ny) + .5) * (lat1 - lat0) / ny
    px = (((lon + 180) / 360 * n) - x0) * 256 - .5
    py = ((1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n - y0) * 256 - .5
    ix, iy = np.floor(px).astype(int), np.floor(py).astype(int)
    fx, fy = (px - ix).astype(np.float32), (py - iy).astype(np.float32)[:, None]
    a = mozaik[np.ix_(iy, ix)]; b = mozaik[np.ix_(iy, ix + 1)]; c = mozaik[np.ix_(iy + 1, ix)]; d = mozaik[np.ix_(iy + 1, ix + 1)]
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy
