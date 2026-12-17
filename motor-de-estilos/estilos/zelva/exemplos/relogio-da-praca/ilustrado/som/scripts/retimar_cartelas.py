"""Realinha as cartelas (mesmo texto, mesma ordem) à narração: cada cartela entra na 1ª palavra que ela mostra.

Entrada: som/work/falas.json (montar_voz.py) + som/work/transcricao.json (transcrever.py sobre voz.wav).
Saída: som/work/cartelas_voz.json no formato de rel4/out/cartelas.json.
Regras: a 1ª cartela de cada fala entra no início da fala; as seguintes, no início da sua 1ª palavra; dentro da fala as
cartelas encostam (o 1º quadro do pop entra quase transparente, e o buraco medido fica em ≈ 0,08 s, como no vídeo
entregue); a última da fala segura 8 quadros depois da fala e encosta na próxima se a pausa for curta.
"""
import json, unicodedata, re

S = '/private/tmp/claude-501/s/984110479370/scratchpad'
FPS = 24
CAPS = json.load(open(f'{S}/rel4/out/cartelas.json'))
FALAS = json.load(open(f'{S}/som/work/falas.json'))
PAL = json.load(open(f'{S}/som/work/transcricao.json'))['palavras']


def norm(w):
    w = unicodedata.normalize('NFD', w.lower())
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in w if unicodedata.category(c) != 'Mn'))


# cartelas que a fala diz de uma vez só viram uma (a 2ª ficaria < 0,35 s): "No dia 21," + "o menor"
MESCLAR = {29: 'No dia 21, o menor'}
base = CAPS['cartelas']
LEG, FMAP = [], []          # LEG: [a, b, texto, ponto] na ordem; FMAP: (fala, textos falados das cartelas dela)
for f in FALAS:
    c0, c1 = f['cartelas']
    txts, falados, k = [], [], c0
    while k <= c1:
        if k in MESCLAR:
            txts.append([base[k][0], base[k + 1][1], MESCLAR[k], base[k + 1][3]]); falados.append(f['texto'][k - c0]); k += 2
        else:
            txts.append(base[k]); falados.append(f['texto'][k - c0]); k += 1
    f['_i0'] = len(LEG); LEG += txts; f['_falados'] = falados
CAPS = {'fps': FPS, 'cartelas': LEG}
ini_q = {}
for f in FALAS:
    ws = [w for w in PAL if f['ini'] - 0.2 <= w['ini'] <= f['fim'] + 0.1]
    j = 0
    for k, txt in enumerate(f['_falados']):
        c = f['_i0'] + k
        if k == 0:
            t = f['ini']
            j = 1
        else:
            alvo = norm(txt.split()[0])
            achou = next((i for i in range(j, len(ws)) if norm(ws[i]['w']) == alvo), None)
            if achou is None:
                raise SystemExit(f'não achei "{alvo}" na fala {f["fala"]}: {[w["w"] for w in ws]}')
            t, j = ws[achou]['ini'], achou + 1
        ini_q[c] = int(round(t * FPS))

out = []
fim_fala = {f['_i0'] + k: f['fim'] for f in FALAS for k in range(len(f['_falados']))}
ult_da_fala = {f['_i0'] + len(f['_falados']) - 1 for f in FALAS}
n = len(CAPS['cartelas'])
for c, (a, b, txt, ponto) in enumerate(CAPS['cartelas']):
    a2 = ini_q[c]
    prox = ini_q[c + 1] if c + 1 < n else None
    if c in ult_da_fala:
        b2 = int(round(fim_fala[c] * FPS)) + 8
        if prox is not None:
            b2 = min(b2, prox - 1)
    else:
        b2 = prox - 1
    b2 = max(b2, a2 + 8)
    out.append([a2, b2, txt, ponto])
    print(f'{c:2d} {txt:24s} antes {a:4d}-{b:4d}  agora {a2:4d}-{b2:4d}  ({(b2 - a2 + 1) / FPS:.2f} s)')
for x, y in zip(out, out[1:]):
    assert x[1] < y[0], (x, y)
json.dump({'fps': FPS, 'cartelas': out}, open(f'{S}/som/work/cartelas_voz.json', 'w'), ensure_ascii=False, indent=1)
cob = sum(b - a + 1 for a, b, _, _ in out) / 1084
print(f'quadros com legenda: {cob:.3f}')
