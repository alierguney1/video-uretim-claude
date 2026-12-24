#!/usr/bin/env python3
# hys-33-sinir: il komşuluk ağı. Ortak sınır yayı olan iller komşu (lib/iller.js topolojisi, Natural Earth 1:10m).
import sys, os, json, itertools
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ortak
s = open(os.path.join(ortak.KOK, 'lib', 'iller.js'), encoding='utf8').read()
T = json.loads(s[s.index('{'):s.rindex('}') + 1])['topo']
yay = {}
for g in T['objects']['iller']['geometries']:
    ps = g['arcs'] if g['type'] == 'MultiPolygon' else [g['arcs']]
    for p in ps:
        for r in p:
            for i in r: yay.setdefault(i if i >= 0 else ~i, set()).add(g['properties']['ad'])
adlar = [g['properties']['ad'] for g in T['objects']['iller']['geometries']]
N = {a: set() for a in adlar}
for v in yay.values():
    for a, b in itertools.permutations(v, 2): N[a].add(b)
def bfs(s):
    d, q, onceki = {s: 0}, [s], {}
    for u in q:
        for v in sorted(N[u]):
            if v not in d: d[v] = d[u] + 1; onceki[v] = u; q.append(v)
    return d, onceki
D = {a: bfs(a) for a in adlar}
assert all(len(D[a][0]) == 81 for a in adlar), 'kopuk il var'
R = {a: dict(k=sorted(N[a]), m=max(D[a][0].values()), t=sum(D[a][0].values()), uzak=sorted(b for b, v in D[a][0].items() if v == max(D[a][0].values()))) for a in ortak.tr_sirala(adlar)}
en = sorted(R, key=lambda a: (R[a]['m'], R[a]['t']))
print('en merkez', [(a, R[a]['m'], R[a]['t']) for a in en[:8]])
print('en uç', [(a, R[a]['m'], R[a]['uzak']) for a in en[-6:]])
print('en çok komşu', sorted(((len(N[a]), a) for a in adlar), reverse=True)[:5])
for a in ('Erzurum', 'Konya', 'İstanbul', 'Yalova'): print(a, sorted(N[a]))
def yol(a, b):
    d, o = D[a]; p = [b]
    while p[-1] != a: p.append(o[p[-1]])
    return p[::-1]
print('Edirne→Hakkari', yol('Edirne', 'Hakkâri' if 'Hakkâri' in N else 'Hakkari'))
ortak.yaz('hys-33', 'sinir', 'SINIR', dict(iller=R))
