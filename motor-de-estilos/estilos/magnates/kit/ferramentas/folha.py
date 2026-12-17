#!/usr/bin/env python3
"""Folha de contato dos quadros de out/folha/ (gerados por: node render.mjs folha --cada=0.25).

  python3 folha.py [out/folha] [--saida out/folha.jpg] [--colunas 8]

Cada miniatura leva o instante (s). Pillow; roda em macOS, Windows e Linux.
"""
import argparse, re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ap = argparse.ArgumentParser(); ap.add_argument('pasta', nargs='?', default='out/folha'); ap.add_argument('--saida', default='out/folha.jpg')
ap.add_argument('--colunas', type=int, default=8); a = ap.parse_args()
fs = sorted(Path(a.pasta).glob('t*.jpg')) + sorted(Path(a.pasta).glob('t*.png'))
if not fs: raise SystemExit(f'nenhum quadro em {a.pasta}: rode "node render.mjs folha" antes')
try: fonte = ImageFont.truetype('DejaVuSans.ttf', 18)
except OSError:
    try: fonte = ImageFont.truetype('arial.ttf', 18)
    except OSError: fonte = ImageFont.load_default()
w = 320; im0 = Image.open(fs[0]); h = round(w * im0.height / im0.width); gap, lab = 6, 24
lin = (len(fs) + a.colunas - 1) // a.colunas
folha = Image.new('RGB', (a.colunas * (w + gap) + gap, lin * (h + lab + gap) + gap), (18, 18, 18)); g = ImageDraw.Draw(folha)
for i, f in enumerate(fs):
    x = gap + (i % a.colunas) * (w + gap); y = gap + (i // a.colunas) * (h + lab + gap)
    t = re.sub(r'^t0*', '', f.stem) or '0'
    g.text((x + 2, y + 2), f'{float(t):.2f} s', fill=(230, 230, 230), font=fonte)
    folha.paste(Image.open(f).convert('RGB').resize((w, h), Image.LANCZOS), (x, y + lab))
Path(a.saida).parent.mkdir(parents=True, exist_ok=True); folha.save(a.saida, quality=90); print(a.saida, f'({len(fs)} quadros)')
