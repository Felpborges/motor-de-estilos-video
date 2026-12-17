#!/usr/bin/env python3
"""Uma célula por PLANO (o quadro do meio, com início, duração e movimento medidos), 30 planos por prancha.
Também guarda o 1º, o do meio e o último quadro de cada plano em 960x540 (planos/) para estudo fino.

Uso: python3 -I pranchas_planos.py VIDEO.mp4 PASTA   (PASTA já tem cortes.json, do pericia_doc.py)
Em fluxo, uma passada só pelo vídeo.
"""
import json
import os
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont

video, pasta = sys.argv[1], sys.argv[2]
C = json.load(open(os.path.join(pasta, "cortes.json")))
fps, planos = C["fps"], C["planos"]
W, H = 960, 540
CW, CH = 384, 216
COLS, ROWS = 5, 6
os.makedirs(os.path.join(pasta, "planos"), exist_ok=True)
os.makedirs(os.path.join(pasta, "pranchas"), exist_ok=True)

quer = {}
for p in planos:
    a, b = p["f_ini"], p["f_fim"]
    for tag, f in (("a", a), ("m", (a + b) // 2), ("z", b)):
        quer.setdefault(f, []).append((p["plano"], tag))


def fonte(n):
    for q in ("/System/Library/Fonts/Helvetica.ttc", "/Library/Fonts/Arial.ttf", "C:/Windows/Fonts/arial.ttf"):
        if os.path.exists(q):
            return ImageFont.truetype(q, n)
    return ImageFont.load_default()


fnt = fonte(14)
proc = subprocess.Popen(["ffmpeg", "-v", "error", "-threads", "4", "-i", video, "-vf", f"scale={W}:{H}:flags=area",
                         "-pix_fmt", "rgb24", "-f", "rawvideo", "-"], stdout=subprocess.PIPE, bufsize=W * H * 3 * 2)
meio = {}
n = 0
while True:
    buf = proc.stdout.read(W * H * 3)
    if len(buf) < W * H * 3:
        break
    if n in quer:
        im = Image.fromarray(np.frombuffer(buf, np.uint8).reshape(H, W, 3))
        for pl, tag in quer[n]:
            im.save(os.path.join(pasta, "planos", f"p{pl:04d}{tag}.jpg"), quality=88)
            if tag == "m":
                meio[pl] = im.resize((CW, CH), Image.LANCZOS)
    n += 1
proc.wait()

for s in range(0, len(planos), COLS * ROWS):
    grupo = planos[s:s + COLS * ROWS]
    sh = Image.new("RGB", (COLS * CW, ROWS * (CH + 20)), (12, 12, 12))
    d = ImageDraw.Draw(sh)
    for i, p in enumerate(grupo):
        x, y = (i % COLS) * CW, (i // COLS) * (CH + 20)
        if p["plano"] in meio:
            sh.paste(meio[p["plano"]], (x, y + 20))
        mm, ss = divmod(p["t_ini"], 60)
        mov = f"z{(p['zoom_acum'] - 1) * 100:+.0f}% x{p['pan_x'] * 100:+.0f} y{p['pan_y'] * 100:+.0f}"
        d.text((x + 3, y + 2), f"#{p['plano']} {int(mm)}:{ss:05.2f} {p['dur_s']:.2f}s {mov}", fill=(255, 230, 120),
               font=fnt)
    a, b = grupo[0]["plano"], grupo[-1]["plano"]
    sh.save(os.path.join(pasta, "pranchas", f"planos_{a:04d}-{b:04d}.jpg"), quality=84)
print(f"{len(planos)} planos · {len(os.listdir(os.path.join(pasta, 'pranchas')))} pranchas")
