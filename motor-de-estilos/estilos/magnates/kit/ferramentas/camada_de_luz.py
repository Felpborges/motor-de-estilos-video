#!/usr/bin/env python3
"""Clipe de luz sobre preto (fogo, light leak, queima de filme, estática) → camada do motor em "tela".

  python3 camada_de_luz.py <video> assets/<pasta> [--de 3.0] [--ate 5.0] [--ganho 1.0] [--saturacao 1.0]

Escreve, por quadro (1920×1080, 25 fps), dois PNG: a0001.png (a luz que SOMA) e m0001.png (quanto a imagem de baixo
fica: 1 − luz). O motor aplica fundo·m + a, que é exatamente o modo "tela" (screen) do editor.
  · nas fotos emolduradas:  "fogoSeq": {"pasta": "/assets/<pasta>", "n": N, "ini": 0}
  · numa transição:         "seq": {"pasta": "/assets/<pasta>", "n": N, "k0": -2}   (k0 = quadro do 1º PNG em relação ao corte)
A referência usa camada FILMADA; a procedural do motor é rascunho (o crítico reprovou o fogo procedural).
Use clipe de banco com licença comercial e anote o crédito em assets/creditos.json. Precisa do ffmpeg no PATH.
"""
import argparse, shutil, subprocess, sys
from pathlib import Path

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('video'); ap.add_argument('pasta'); ap.add_argument('--de', type=float); ap.add_argument('--ate', type=float)
ap.add_argument('--ganho', type=float, default=1.0); ap.add_argument('--saturacao', type=float, default=1.0)
a = ap.parse_args()
if not shutil.which('ffmpeg'): sys.exit('ffmpeg não encontrado no PATH.')
out = Path(a.pasta); out.mkdir(parents=True, exist_ok=True)
for f in list(out.glob('a*.png')) + list(out.glob('m*.png')): f.unlink()
ent = ['ffmpeg', '-v', 'error', '-y'] + (['-ss', str(a.de)] if a.de is not None else []) + ['-i', a.video] + (['-t', str(a.ate - (a.de or 0))] if a.ate is not None else [])
base = (f'fps=25,scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080,format=rgb24,'
        f'eq=saturation={a.saturacao},colorchannelmixer=rr={a.ganho}:gg={a.ganho}:bb={a.ganho}')
subprocess.run(ent + ['-vf', base, '-start_number', '1', str(out / 'a%04d.png')], check=True)
subprocess.run(ent + ['-vf', base + ',negate', '-start_number', '1', str(out / 'm%04d.png')], check=True)
n = len(list(out.glob('a*.png')))
rel = '/assets/' + out.resolve().as_posix().split('/assets/', 1)[1] if '/assets/' in out.resolve().as_posix() else out.as_posix()
print(f'{n} quadros em {out}\nfotos:     "fogoSeq": {{"pasta": "{rel}", "n": {n}, "ini": 0}}\ntransição: "seq": {{"pasta": "{rel}", "n": {n}, "k0": -2}}')
