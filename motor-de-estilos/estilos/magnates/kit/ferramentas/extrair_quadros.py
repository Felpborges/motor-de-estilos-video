#!/usr/bin/env python3
"""Vídeo → sequência de quadros para o plano "arquivo" do motor (assets/<pasta>/f0001.jpg, f0002.jpg, …).

  python3 extrair_quadros.py <video> assets/<pasta> [--de 12.5] [--ate 15.2] [--fps 25] [--largura 1920]

Imprime o trecho para colar no roteiro: "seq": {"pasta": "/assets/<pasta>", "n": N}.
Só a imagem: o som do arquivo entra pela lista "voz" (com "arquivo_de_tv": true) ou pelo som.py.
Use material com licença (próprio, Wikimedia Commons, banco licenciado) e anote o crédito em assets/creditos.json.
Precisa do ffmpeg no PATH (Mac: brew install ffmpeg · Windows: winget install Gyan.FFmpeg).
"""
import argparse, shutil, subprocess, sys
from pathlib import Path

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('video'); ap.add_argument('pasta'); ap.add_argument('--de', type=float); ap.add_argument('--ate', type=float)
ap.add_argument('--fps', type=float, default=25); ap.add_argument('--largura', type=int, default=1920)
a = ap.parse_args()
if not shutil.which('ffmpeg'): sys.exit('ffmpeg não encontrado no PATH.')
out = Path(a.pasta); out.mkdir(parents=True, exist_ok=True)
for f in out.glob('f*.jpg'): f.unlink()
cmd = ['ffmpeg', '-v', 'error', '-y']
if a.de is not None: cmd += ['-ss', str(a.de)]
cmd += ['-i', a.video]
if a.ate is not None: cmd += ['-t', str(a.ate - (a.de or 0))]
# só reduz (nunca amplia: vídeo ampliado fica mole, defeito apontado pelo crítico), largura par
cmd += ['-vf', f"fps={a.fps},scale='min({a.largura},iw)':-2:flags=lanczos", '-q:v', '2', '-start_number', '1', str(out / 'f%04d.jpg')]
subprocess.run(cmd, check=True)
n = len(list(out.glob('f*.jpg')))
rel = '/assets/' + out.resolve().as_posix().split('/assets/', 1)[1] if '/assets/' in out.resolve().as_posix() else out.as_posix()
print(f'{n} quadros em {out}\n"seq": {{"pasta": "{rel}", "n": {n}}}')
