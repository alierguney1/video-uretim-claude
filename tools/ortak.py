# Python veri betiklerinin ortak parçaları: il sınırları (lib/iller.js'teki Natural Earth 1:10m), il adları, ham veri indirme.
import json, os, threading, time, urllib.request, zipfile
from shapely.geometry import shape, Polygon, MultiPolygon, Point

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HAM = os.path.join(KOK, '.cache', 'ham')
os.makedirs(HAM, exist_ok=True)

def indir(url, ad=None):
    ad = ad or url.split('/')[-1]
    yol = os.path.join(HAM, ad)
    if not os.path.exists(yol):
        os.makedirs(os.path.dirname(yol), exist_ok=True)
        tmp = f'{yol}.{os.getpid()}.{threading.get_ident()}.tmp'
        for deneme in range(5):
            try:
                urllib.request.urlretrieve(url, tmp); break
            except Exception:
                if deneme == 4: raise
                time.sleep(1 + deneme)
        os.replace(tmp, yol)
    return yol

def ac(url):
    """zip indir + aç, klasör yolunu döndür."""
    z = indir(url)
    d = z[:-4]
    if not os.path.isdir(d):
        zipfile.ZipFile(z).extractall(d)
    return d

def topo_coz(topo, nesne):
    sc, tr = topo['transform']['scale'], topo['transform']['translate']
    arcs = []
    for a in topo['arcs']:
        x = y = 0; pts = []
        for dx, dy in a:
            x += dx; y += dy
            pts.append((x * sc[0] + tr[0], y * sc[1] + tr[1]))
        arcs.append(pts)
    def halka(ix):
        r = []
        for i in ix:
            p = arcs[i] if i >= 0 else arcs[~i][::-1]
            r += p if not r else p[1:]
        return r
    out = []
    for g in topo['objects'][nesne]['geometries']:
        ps = g['arcs'] if g['type'] == 'MultiPolygon' else [g['arcs']]
        polys = [Polygon(halka(p[0]), [h for h in map(halka, p[1:]) if len(h) >= 4]).buffer(0) for p in ps if len(halka(p[0])) >= 4]
        geom = polys[0] if len(polys) == 1 else MultiPolygon([q for p in polys for q in (p.geoms if p.geom_type == 'MultiPolygon' else [p])])
        out.append((g['properties'], geom))
    return out

def iller():
    s = open(os.path.join(KOK, 'lib', 'iller.js'), encoding='utf8').read()
    d = json.loads(s[s.index('{'):s.rindex('}') + 1])
    return topo_coz(d['topo'], 'iller')

def tr_sirala(adlar):
    abc = 'AaBbCcÇçDdEeFfGgĞğHhIıİiJjKkLlMmNnOoÖöPpRrSsŞşTtUuÜüVvYyZzÂâÎîÛû'
    return sorted(adlar, key=lambda a: [abc.find(c) for c in a])

def yaz(klasor, ad, degisken, veri):
    d = os.path.join(KOK, 'veri', klasor); os.makedirs(d, exist_ok=True)
    s = json.dumps(veri, ensure_ascii=False, separators=(',', ':'))
    open(os.path.join(d, ad + '.js'), 'w', encoding='utf8').write(f'// ÜRETİLDİ: tools/{klasor}-*.py\nwindow.{degisken} = {s};\n')
