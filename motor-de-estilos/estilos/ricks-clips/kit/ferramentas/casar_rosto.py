#!/usr/bin/env python3
"""Casa a câmera da réplica pelo ROSTO (a pele) em vez do tronco: para cada quadro de uma faixa, mede a caixa da pele no
original e na réplica e compõe a correção com a que já está em camera-medida.json.

Use nos planos fechados no rosto (close, plano final), onde o que o olho compara é o rosto. Nos planos abertos, prefira
casar_camera.py (tronco), que não puxa o cenário junto com cada gesto da cabeça.

    python3 casar_rosto.py REF.mp4 PASTA_DOS_QUADROS planos.json camera-medida.json --faixas D:566-612,I:1094-1171 [--passo 2]

PASTA_DOS_QUADROS tem os quadros da réplica com a correção ATUAL ligada, nomeados tSSS.SS.jpg (o `node render.mjs at`).
A pasta precisa ter os quadros da lista que o script imprime com --listar.
Convenção de camera-medida.json: [q, fator de distância, desvio x, desvio y] (frações da tela; + move o conteúdo para a
direita / para baixo; fator < 1 aproxima).
"""
import sys, json, argparse, os
import numpy as np, cv2

def pele(im):
    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV).astype(int); h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    p = (((h <= 25) | (h >= 168)) & (s < 120) & (v > 140)).astype(np.uint8); p = cv2.morphologyEx(p, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
    k, lab, st, _ = cv2.connectedComponentsWithStats(p, 8)
    if k < 2: return None
    i = 1 + int(np.argmax(st[1:, 4])); x, y, w, hh, a = st[i]
    if w < 0.12 * im.shape[1]: return None
    return x + w / 2, y + hh / 2, w

def interp(tab, q):
    t = sorted(tab); qs = [r[0] for r in t]
    if q <= qs[0]: return t[0][1:]
    if q >= qs[-1]: return t[-1][1:]
    j = int(np.searchsorted(qs, q)); a, b = t[j - 1], t[j]; u = (q - a[0]) / (b[0] - a[0])
    return [a[k] + (b[k] - a[k]) * u for k in (1, 2, 3)]

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('ref'); ap.add_argument('pasta'); ap.add_argument('planos'); ap.add_argument('tabela')
    ap.add_argument('--faixas', required=True); ap.add_argument('--passo', type=int, default=2); ap.add_argument('--listar', action='store_true')
    ap.add_argument('--fps', type=float, default=30)
    a = ap.parse_args()
    pl = json.load(open(a.planos)); pl = pl if isinstance(pl, list) else pl.get('planos', pl); f0 = {p['id']: p['f0'] for p in pl}
    faixas = [(n, *map(int, r.split('-'))) for n, r in (x.split(':') for x in a.faixas.split(','))]
    quadros = sorted({f for _, i, j in faixas for f in range(i, j + 1, a.passo)})
    if a.listar: print(' '.join(f'{f / a.fps:.4f}' for f in quadros)); return
    cap = cv2.VideoCapture(a.ref); O = {}; f = 0; S = set(quadros)
    while f <= max(quadros):
        ok, im = cap.read()
        if not ok: break
        if f in S: O[f] = (pele(im), im.shape[1], im.shape[0])
        f += 1
    tab = json.load(open(a.tabela))
    for nome, i, j in faixas:
        velho = tab.get(nome, [[0, 1, 0, 0]]); novos = []
        for f in range(i, j + 1, a.passo):
            arq = os.path.join(a.pasta, f't{f / a.fps:06.2f}.jpg'); o, W, H = O.get(f, (None, 0, 0))
            if o is None or not os.path.exists(arq): continue
            im = cv2.resize(cv2.imread(arq), (W, H)); r = pele(im)
            if r is None: continue
            k = o[2] / r[2]; q = f - f0[nome]; fat, sx, sy = interp(velho, q)
            cx_o, cy_o, cx_r, cy_r = o[0] / W, o[1] / H, r[0] / W, r[1] / H
            dx = cx_o - 0.5 - k * (cx_r - 0.5); dy = cy_o - 0.5 - k * (cy_r - 0.5)
            novos.append([q, fat / k, k * sx + dx, k * sy + dy])
        if len(novos) < 3: print(nome, ': poucos quadros medidos'); continue
        A = np.array(novos)
        for c in (1, 2, 3):      # mediana de 5 e média de 3: tira o tremor da medida sem atrasar o movimento
            v = A[:, c].copy(); m = np.array([np.median(v[max(0, t - 2):t + 3]) for t in range(len(v))]); A[:, c] = np.convolve(np.pad(m, 1, mode='edge'), np.ones(3) / 3, 'valid')
        qi, qf = A[0, 0], A[-1, 0]
        resto = [r for r in velho if r[0] < qi - a.passo or r[0] > qf + a.passo]
        tab[nome] = sorted(resto + [[int(r[0]), round(r[1], 4), round(r[2], 4), round(r[3], 4)] for r in A])
        print(f'{nome}: {len(A)} quadros · escala {A[:, 1].min():.3f}–{A[:, 1].max():.3f}')
    json.dump(tab, open(a.tabela, 'w'))

if __name__ == '__main__': main()
