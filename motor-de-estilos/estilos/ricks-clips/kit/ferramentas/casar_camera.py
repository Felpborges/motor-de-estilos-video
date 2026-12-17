#!/usr/bin/env python3
"""Casa a câmera da réplica com a da referência POR MEDIDA.

Segue, quadro a quadro, uma mancha de cor conhecida do personagem (o tronco) nos dois vídeos e
escreve, por plano, a correção [q, fator de distância, desvio x, desvio y] (frações da tela) que o
motor aplica por cima da câmera do planos.json (historia.AJUSTE).

  python3 casar_camera.py REFERENCIA.mp4 REPLICA-sem-ajuste.mp4 planos.json --saida camera-medida.json \
      --planos A:0-113,B:124-314 [--matiz 100-120] [--passo 3]

A réplica tem de ser renderizada SEM a correção anterior (node render.mjs video --p="semAjuste=1&semlegenda=1").
"""
import argparse, json, sys
import cv2, numpy as np

def medir(caminho, quadros, matiz, larg=540):
    cap = cv2.VideoCapture(caminho); n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)); out = {}; alvo = set(quadros); f = 0
    while True:
        ok, im = cap.read()
        if not ok: break
        if f in alvo:
            h = int(im.shape[0] * larg / im.shape[1]); im = cv2.resize(im, (larg, h), interpolation=cv2.INTER_AREA)
            hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)
            m = cv2.inRange(hsv, (matiz[0], 80, 50), (matiz[1], 255, 255))
            m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((21, 21), np.uint8))
            k, rot, st, _ = cv2.connectedComponentsWithStats(m, 8)
            if k > 1:
                i = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA])); x, y, w, hh, area = st[i]
                if area > 0.004 * larg * h and x > 1 and x + w < larg - 1:      # mancha grande e inteira dentro do quadro
                    out[f] = ((x + w / 2) / larg, (y + hh) / h, w / larg, y / h)
        f += 1
        if f > max(quadros): break
    cap.release(); return out

def mediana(v, r=2):
    v = np.array(v, float); o = v.copy()
    for i in range(len(v)): o[i] = np.median(v[max(0, i - r):i + r + 1])
    # depois da mediana (tira o quadro errado), uma média gaussiana (tira o tremor de 1 pixel, que viraria câmera "respirando")
    p = np.exp(-0.5 * (np.arange(-4, 5) / 1.6) ** 2); p /= p.sum(); e = np.pad(o, 4, mode='edge')
    return np.convolve(e, p, mode='valid')

ap = argparse.ArgumentParser(); ap.add_argument('ref'); ap.add_argument('rep'); ap.add_argument('planos'); ap.add_argument('--saida', default='camera-medida.json')
ap.add_argument('--planos-faixas', '--faixas', dest='faixas', required=True); ap.add_argument('--matiz', default='100-120'); ap.add_argument('--passo', type=int, default=3)
ap.add_argument('--base', default=None, help='camera-medida.json anterior, para manter os planos que não forem medidos agora')
a = ap.parse_args(); matiz = tuple(int(x) for x in a.matiz.split('-'))
doc = json.load(open(a.planos, encoding='utf-8')); f0 = {p['id']: p['f0'] for p in doc['planos']}
tab = json.load(open(a.base, encoding='utf-8')) if a.base else {}
for item in a.faixas.split(','):
    pid, fx = item.split(':'); ini, fim = (int(x) for x in fx.split('-')); qs = list(range(ini, fim + 1, a.passo))
    o, r = medir(a.ref, qs, matiz), medir(a.rep, qs, matiz)
    bons = [q for q in qs if q in o and q in r]
    if len(bons) < 3: print(f'plano {pid}: só {len(bons)} quadros medidos nos dois vídeos, pulei', file=sys.stderr); continue
    fat = mediana([r[q][2] / o[q][2] for q in bons])
    sx = mediana([o[q][0] - (0.5 + (r[q][0] - 0.5) / k) for q, k in zip(bons, fat)])
    sy = mediana([o[q][1] - (0.5 + (r[q][1] - 0.5) / k) for q, k in zip(bons, fat)])
    tab[pid] = [[q - f0[pid], round(float(k), 4), round(float(x), 4), round(float(y), 4)] for q, k, x, y in zip(bons, fat, sx, sy)]
    print(f'plano {pid}: {len(bons)}/{len(qs)} quadros · fator {fat.min():.2f}–{fat.max():.2f} · x {sx.min():+.3f}…{sx.max():+.3f} · y {sy.min():+.3f}…{sy.max():+.3f}')
json.dump(tab, open(a.saida, 'w', encoding='utf-8')); print('gravado', a.saida)
