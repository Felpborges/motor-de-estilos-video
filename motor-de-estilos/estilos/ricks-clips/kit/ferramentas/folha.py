#!/usr/bin/env python3
"""Folha de contato: junta os quadros de uma pasta (cards/ ou out/folha/) numa imagem só, com o nome em cada um.

    python3 folha.py PASTA [--saida folha.jpg] [--colunas 8] [--altura 480] [--max 40]

Mais de --max quadros (a folha do vídeo inteiro a cada 0,25 s passa de 100) saem em várias folhas, folha-1.jpg,
folha-2.jpg…: uma folha gigante é reduzida pelo leitor de imagem e fica ilegível.
"""
import argparse, glob, os
from PIL import Image, ImageDraw

ap = argparse.ArgumentParser(); ap.add_argument('pasta'); ap.add_argument('--saida'); ap.add_argument('--colunas', type=int, default=8); ap.add_argument('--altura', type=int, default=480); ap.add_argument('--max', type=int, default=40)
a = ap.parse_args()
arqs = sorted(glob.glob(os.path.join(a.pasta, '*.jpg')) + glob.glob(os.path.join(a.pasta, '*.png')))
if not arqs: raise SystemExit('nenhuma imagem em ' + a.pasta)
im0 = Image.open(arqs[0]); h = a.altura; w = round(im0.width * h / im0.height)
saida = a.saida or os.path.join(a.pasta, '..', 'folha.jpg')
partes = [arqs[i:i + a.max] for i in range(0, len(arqs), a.max)]
for n, parte in enumerate(partes, 1):
    cols = min(a.colunas, len(parte)); lin = -(-len(parte) // cols)
    folha = Image.new('RGB', (cols * w, lin * (h + 22)), (18, 18, 18)); d = ImageDraw.Draw(folha)
    for i, arq in enumerate(parte):
        x, y = (i % cols) * w, (i // cols) * (h + 22)
        folha.paste(Image.open(arq).convert('RGB').resize((w, h)), (x, y + 22))
        d.text((x + 6, y + 5), os.path.splitext(os.path.basename(arq))[0], fill=(235, 235, 235))
    destino = saida if len(partes) == 1 else '%s-%d%s' % (os.path.splitext(saida)[0], n, os.path.splitext(saida)[1])
    folha.save(destino, quality=88); print('folha', destino, f'{len(parte)} quadros')
