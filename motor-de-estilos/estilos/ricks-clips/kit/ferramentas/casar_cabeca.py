#!/usr/bin/env python3
"""Casa a CABEÇA da réplica com a do original quadro a quadro, sem mexer na câmera nem no cenário.

O original é 3D: com a câmera perto e acima, a cabeça aparece maior e mais alta que o tronco, e o animador dá "pulinhos"
de cabeça de 2-3 quadros nos tempos fortes, e achata a cabeça (squash) nos sorrisos. O boneco da réplica é um cartão 2D; este script mede a caixa da pele (o rosto)
nos dois vídeos e escreve, por quadro, o que a cabeça precisa fazer: [zoom (pivô no queixo), afunda (unidades do canvas,
+ desce), deslocamento x (unidades), achatamento vertical (squash, pivô no queixo)]. Compõe com o que já está na tabela, então dá para rodar de novo e refinar.

    python3 casar_cabeca.py REF.mp4 PASTA planos.json cabeca-medida.json --faixas B:124-316 [--listar]

PASTA tem os quadros da réplica (tSSS.SS.jpg, de `node render.mjs at`) com a tabela ATUAL ligada.
"""
import json, argparse, os
import numpy as np, cv2

PELE_UN = 294      # largura da pele do boneco pintado, em unidades do canvas (zoom 1)

def pele(im):
    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV).astype(int); h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    p = (((h <= 25) | (h >= 168)) & (s < 120) & (v > 140)).astype(np.uint8); p = cv2.morphologyEx(p, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
    k, lab, st, _ = cv2.connectedComponentsWithStats(p, 8)
    if k < 2: return None
    i = 1 + int(np.argmax(st[1:, 4])); x, y, w, hh, a = st[i]
    if w < 0.1 * im.shape[1]: return None
    return x + w / 2, y + hh, w, hh

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('ref'); ap.add_argument('pasta'); ap.add_argument('planos'); ap.add_argument('tabela')
    ap.add_argument('--faixas', required=True); ap.add_argument('--listar', action='store_true'); ap.add_argument('--fps', type=float, default=30)
    a = ap.parse_args()
    faixas = [(n, *map(int, r.split('-'))) for n, r in (x.split(':') for x in a.faixas.split(','))]
    quadros = sorted({f for _, i, j in faixas for f in range(i, j + 1)})
    if a.listar: print(' '.join(f'{f / a.fps:.4f}' for f in quadros)); return
    cap = cv2.VideoCapture(a.ref); O = {}; f = 0; S = set(quadros)
    while f <= max(quadros):
        ok, im = cap.read()
        if not ok: break
        if f in S: O[f] = (pele(im), im.shape[1], im.shape[0])
        f += 1
    tab = json.load(open(a.tabela)) if os.path.exists(a.tabela) else {}
    for nome, i, j in faixas:
        velho = {int(k): v for k, v in tab.get(nome, {}).items()}; med = {}
        for f in range(i, j + 1):
            arq = os.path.join(a.pasta, f't{f / a.fps:06.2f}.jpg'); o, W, H = O.get(f, (None, 0, 0))
            if o is None or not os.path.exists(arq): continue
            r = pele(cv2.resize(cv2.imread(arq), (W, H)))
            if r is None: continue
            z0, af0, dx0, sy0 = (velho.get(f, [1, 0, 0, 1]) + [1])[:4]; un = PELE_UN * z0 / r[2]       # unidades por pixel na réplica
            k = o[2] / r[2]; sy = sy0 * o[3] / (r[3] * k)       # squash: a altura do rosto depois do zoom, contra a do original
            med[f] = [z0 * k, af0 - (r[1] - o[1]) * un, dx0 - (r[0] - o[0]) * un, sy]
        if len(med) < 3: print(nome, ': poucos quadros medidos'); continue
        fs = sorted(med); A = np.array([med[f] for f in fs])
        for c in range(4):      # mediana de 3: tira o ruído da medida sem apagar os pulinhos de 2-3 quadros
            v = A[:, c].copy(); A[:, c] = [np.median(v[max(0, t - 1):t + 2]) for t in range(len(v))]
        novo = dict(velho); novo.update({f: [round(float(A[t, 0]), 4), round(float(A[t, 1]), 1), round(float(A[t, 2]), 1), round(float(A[t, 3]), 4)] for t, f in enumerate(fs)})
        tab[nome] = {str(k): novo[k] for k in sorted(novo)}
        print(f'{nome}: {len(fs)} quadros · zoom {A[:, 0].min():.2f}–{A[:, 0].max():.2f} · squash {A[:, 3].min():.2f}–{A[:, 3].max():.2f} · afunda {A[:, 1].min():.0f}–{A[:, 1].max():.0f} · dx {A[:, 2].min():.0f}–{A[:, 2].max():.0f}')
    json.dump(tab, open(a.tabela, 'w'))

if __name__ == '__main__': main()
