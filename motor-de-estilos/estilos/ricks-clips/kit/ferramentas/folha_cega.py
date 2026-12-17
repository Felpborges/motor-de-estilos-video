#!/usr/bin/env python3
"""Folhas para a LEITURA CEGA: os quadros do vídeo, sem legenda, numerados 1, 2, 3…, numa pasta de nome neutro.

    node render.mjs folha --cada=0.33 --q=final --p="semlegenda=1"      # antes, dentro do projeto (pela fila)
    python3 folha_cega.py ~/shorts/<slug> [--pasta out/folha] [--por-folha 24] [--colunas 6] [--altura 540] [--ate 3]

O leitor cego (references/leitor-cego.md) não pode saber nada da história. Por isso:
- a pasta de saída fica FORA do projeto, em ~/shorts/_cega/<código aleatório>/, sem o nome do vídeo no caminho;
- cada quadro vira quadros/001.jpg, 002.jpg… e as folhas (folha-1.jpg, folha-2.jpg…) só mostram o número;
- a tabela número → tempo → quadro fica DENTRO do projeto, em revisao/cega-<n>/mapa.json, onde o leitor não olha.

A cada rodada de correção sai uma pasta nova e um leitor novo: quem já leu uma vez já sabe a história.
"""
import argparse, glob, json, os, re, secrets
from PIL import Image, ImageDraw, ImageFont

ap = argparse.ArgumentParser()
ap.add_argument('projeto')
ap.add_argument('--pasta', default='out/folha', help='quadros renderizados sem legenda (relativo ao projeto)')
ap.add_argument('--por-folha', type=int, default=24)
ap.add_argument('--colunas', type=int, default=6)
ap.add_argument('--altura', type=int, default=540, help='altura de cada quadro na folha (540 px = o rosto lê)')
ap.add_argument('--fps', type=float, default=30)
ap.add_argument('--ate', type=float, help='só os quadros antes deste tempo em segundos (ex.: 3 para a leitura do gancho)')
a = ap.parse_args()

proj = os.path.abspath(os.path.expanduser(a.projeto))
arqs = sorted(glob.glob(os.path.join(proj, a.pasta, '*.jpg')) + glob.glob(os.path.join(proj, a.pasta, '*.png')))
if not arqs:
    raise SystemExit('nenhum quadro em %s: rode antes  node render.mjs folha --cada=0.33 --q=final --p="semlegenda=1"'
                     % os.path.join(proj, a.pasta))

def tempo(arq):
    m = re.match(r't(\d+(?:\.\d+)?)$', os.path.splitext(os.path.basename(arq))[0])
    return float(m.group(1)) if m else None

arqs.sort(key=lambda f: (tempo(f) is None, tempo(f) or 0, f))
if a.ate is not None:
    arqs = [f for f in arqs if tempo(f) is not None and tempo(f) < a.ate]
    if not arqs: raise SystemExit('nenhum quadro antes de %.2f s' % a.ate)

# pasta neutra, fora do projeto
raiz = os.path.join(os.path.expanduser('~'), 'shorts', '_cega')
cega = os.path.join(raiz, secrets.token_hex(4))
os.makedirs(os.path.join(cega, 'quadros'))

# a rodada, dentro do projeto
rev = os.path.join(proj, 'revisao')
os.makedirs(rev, exist_ok=True)
n_rodada = 1 + len([d for d in os.listdir(rev) if d.startswith('cega-')])
dir_mapa = os.path.join(rev, 'cega-%d' % n_rodada)
os.makedirs(dir_mapa)

try:
    fonte = ImageFont.truetype('DejaVuSans-Bold.ttf', 26)
except OSError:
    try:
        fonte = ImageFont.truetype('Arial Bold.ttf', 26)
    except OSError:
        fonte = ImageFont.load_default()

mapa = []
for i, arq in enumerate(arqs, 1):
    im = Image.open(arq).convert('RGB')
    im.save(os.path.join(cega, 'quadros', '%03d.jpg' % i), quality=92)
    t = tempo(arq)
    mapa.append({'numero': i, 'tempo': t, 'quadro': None if t is None else round(t * a.fps), 'origem': os.path.basename(arq)})

im0 = Image.open(arqs[0]); h = a.altura; w = round(im0.width * h / im0.height); faixa = 36
folhas = []
for k in range(0, len(arqs), a.por_folha):
    parte = list(range(k + 1, min(k + a.por_folha, len(arqs)) + 1))
    cols = min(a.colunas, len(parte)); lin = -(-len(parte) // cols)
    folha = Image.new('RGB', (cols * w, lin * (h + faixa)), (24, 24, 24)); d = ImageDraw.Draw(folha)
    for j, num in enumerate(parte):
        x, y = (j % cols) * w, (j // cols) * (h + faixa)
        folha.paste(Image.open(os.path.join(cega, 'quadros', '%03d.jpg' % num)).resize((w, h)), (x, y + faixa))
        d.text((x + 10, y + 4), str(num), fill=(240, 240, 240), font=fonte)
    nome = 'folha-%d.jpg' % (len(folhas) + 1)
    folha.save(os.path.join(cega, nome), quality=90); folhas.append(nome)

json.dump({'pasta_cega': cega, 'passo_s': None if len(mapa) < 2 or mapa[1]['tempo'] is None else round(mapa[1]['tempo'] - mapa[0]['tempo'], 3),
           'quadros': mapa}, open(os.path.join(dir_mapa, 'mapa.json'), 'w'), ensure_ascii=False, indent=1)

print('pasta cega:', cega)
print('folhas:', ', '.join(folhas), '· %d quadros' % len(mapa))
print('mapa (não mostrar ao leitor):', os.path.join(dir_mapa, 'mapa.json'))
print('leitura do leitor: grave em', os.path.join(dir_mapa, 'leitura.md'), '(copie da pasta cega)')
