#!/usr/bin/env python3
"""Limpia las capas de bioma/vegetacion de data/world-map.js.

Que corrige:
  * lineas finas de frontera dibujadas dentro de las capas de bioma (producian rejillas y manchas),
  * motas verdes sueltas y agujeros pequenos (discos alrededor de ciudades),
  * bordes serrados -> bordes suaves,
  * arboles fuera de su bioma (selva sin selva, palmeras fuera de desierto, etc.).

No toca: costa/agua (S), montanas (K, N, H, R), tierras bajas (L) ni el mapa de reinos.

Uso:  python3 tools/clean_planes.py [data/world-map.js] [--out salida.js]
Requiere: numpy y scipy.
"""
import re, argparse, base64, zlib
import numpy as np
from scipy import ndimage as ndi

G = 896
NAMES = ['S', 'D', 'R', 'K', 'N', 'H', 'T', 'J', 'M', 'W', 'V', 'L', 'TB', 'TP', 'TJ', 'TM', 'TD', 'TS']


def clean(p, min_blob=40, max_hole=900, sigma=1.1, close=3):
    f = ndi.grey_closing(p.astype(np.float32), size=(close, close))   # rellena fronteras de 1-2 px
    m = f >= 110
    m = ndi.binary_opening(m, structure=np.ones((2, 2))) | ndi.binary_closing(m, structure=np.ones((3, 3)))
    lab, n = ndi.label(m)                                              # quita motas
    if n:
        sizes = ndi.sum(m, lab, range(1, n + 1))
        m &= ~np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s < min_blob])
    inv = ~m                                                           # rellena agujeros pequenos
    lab, n = ndi.label(inv)
    if n:
        sizes = ndi.sum(inv, lab, range(1, n + 1))
        m |= np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s < max_hole])
    out = ndi.gaussian_filter(m.astype(np.float32), sigma)             # bordes suaves
    return (np.clip((out - .15) / .7, 0, 1) * 255).astype(np.uint8)


def process(raw):
    arr = np.frombuffer(raw, dtype=np.uint8).copy()
    P = {n: arr[k * G * G:(k + 1) * G * G].reshape(G, G).copy() for k, n in enumerate(NAMES)}
    land = (P['S'].astype(np.float32) * .5 - 32) > .5
    land_d = ndi.binary_dilation(land, iterations=2)
    for n in ['J', 'W', 'V', 'M', 'T', 'TB', 'TP', 'TJ', 'TM', 'TD', 'TS']:
        P[n] = clean(P[n])
        P[n][~land_d] = 0
    P['D'] = clean(P['D'], min_blob=30, sigma=1.0)
    P['D'][~land_d] = 0

    # coherencia arbol <-> bioma
    def soft(mask, it=3):
        return ndi.gaussian_filter(ndi.binary_dilation(mask, iterations=it).astype(np.float32), 1.2)

    jw = (P['J'] >= 110) | (P['W'] >= 110)
    P['TJ'] = (P['TJ'] * soft(jw)).astype(np.uint8)
    P['TM'] = (P['TM'] * soft(P['M'] >= 110)).astype(np.uint8)
    P['TD'] = (P['TD'] * soft(P['D'] >= 110)).astype(np.uint8)
    P['TS'] = (P['TS'] * soft(P['V'] >= 110)).astype(np.uint8)
    snow = P['T'] >= 110
    for n in ('TJ', 'TB', 'TM', 'TD', 'TS'):
        P[n][snow] = 0
    desert = P['D'] >= 110
    for n in ('TB', 'TP', 'TJ'):
        P[n][desert] = 0
    P['J'][snow] = 0

    out = arr.copy()
    for k, n in enumerate(NAMES):
        out[k * G * G:(k + 1) * G * G] = P[n].ravel()
    return out.tobytes()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src', nargs='?', default='data/world-map.js')
    ap.add_argument('--out')
    a = ap.parse_args()
    txt = open(a.src, encoding='utf-8').read()
    m = re.search(r"(DATA\s*=\s*')([A-Za-z0-9+/=]+)(')", txt)
    raw = zlib.decompress(base64.b64decode(m.group(2)))
    new = base64.b64encode(zlib.compress(process(raw), 9)).decode()
    txt = txt[:m.start(2)] + new + txt[m.end(2):]
    open(a.out or a.src, 'w', encoding='utf-8').write(txt)
    print('OK ->', a.out or a.src)


if __name__ == '__main__':
    main()
