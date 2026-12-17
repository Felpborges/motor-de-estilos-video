#!/usr/bin/env python3
"""Pranchas com TODOS os quadros do vídeo, 60 consecutivos por imagem (10 colunas × 6 linhas), para estudar a
evolução do movimento. Nenhum quadro é pulado.

Cada célula traz: número do quadro, tempo, e (se PASTA_DADOS/quadros.csv existir) uma barra com a velocidade da
câmera daquele quadro (cinza = parada < 1 px/q, azul = deriva 1–4, laranja = movimento 4–40, vermelho = chicote
> 40), o sinal da escala (+ empurra / − recua) e uma borda vermelha no quadro de corte (planos.json).
Escreve PASTA/pranchas60/p_NNN_qAAAA-qBBBB.jpg

Uso: python3 -I pranchas_60.py VIDEO PASTA [PASTA_DADOS]
"""
import csv
import json
import os
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont

CW, CH, LAB = 162, 288, 18
COLS, ROWS = 10, 6


def main():
    video, pasta = sys.argv[1], sys.argv[2]
    dados = sys.argv[3] if len(sys.argv) > 3 else None
    out = os.path.join(pasta, "pranchas60")
    os.makedirs(out, exist_ok=True)
    fps = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", video],
                         capture_output=True, text=True).stdout.strip()
    a, b = fps.split("/")
    fps = float(a) / float(b)
    vel, esc, cortes = {}, {}, set()
    if dados and os.path.exists(os.path.join(dados, "quadros.csv")):
        for r in csv.DictReader(open(os.path.join(dados, "quadros.csv"))):
            q = int(r["q"])
            vel[q] = np.hypot(float(r["dx"]), float(r["dy"])) + abs(float(r["escala_pct"])) * 5.4 + abs(float(r["rot_grau"])) * 9.4
            esc[q] = float(r["escala_pct"])
        pj = os.path.join(dados, "planos.json")
        if os.path.exists(pj):
            cortes = {e["q"] for e in json.load(open(pj))["eventos"]}
    try:
        fnt = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 13)
    except OSError:
        fnt = ImageFont.load_default()
    cmd = ["ffmpeg", "-v", "error", "-i", video, "-an", "-vf", f"scale={CW}:{CH}:flags=area", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"]
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE, bufsize=CW * CH * 3 * 60)
    n = 0
    folha = None
    k = 0
    while True:
        buf = p.stdout.read(CW * CH * 3)
        if len(buf) < CW * CH * 3:
            break
        i = n % (COLS * ROWS)
        if i == 0:
            folha = Image.new("RGB", (COLS * CW, ROWS * (CH + LAB)), (255, 255, 255))
            d = ImageDraw.Draw(folha)
            q0 = n
        x, y = (i % COLS) * CW, (i // COLS) * (CH + LAB)
        folha.paste(Image.frombuffer("RGB", (CW, CH), buf, "raw", "RGB", 0, 1), (x, y + LAB))
        txt = f"q{n} {n / fps:.2f}s"
        if n in vel:
            v = vel[n]
            cor = (150, 150, 150) if v < 1 else (60, 110, 220) if v < 4 else (240, 140, 30) if v < 40 else (220, 30, 30)
            w = int(min(v, 80) / 80 * (CW - 4)) + 2
            d.rectangle((x + 1, y + 14, x + 1 + w, y + 17), fill=cor)
            txt += f" {v:.0f}{'+' if esc[n] > 0.3 else '−' if esc[n] < -0.3 else ''}"
        d.text((x + 3, y), txt, fill=(0, 0, 0), font=fnt)
        if n in cortes:
            d.rectangle((x, y + LAB, x + CW - 1, y + LAB + CH - 1), outline=(255, 0, 0), width=4)
        n += 1
        if n % (COLS * ROWS) == 0:
            k += 1
            folha.save(os.path.join(out, f"p_{k:03d}_q{q0:04d}-q{n - 1:04d}.jpg"), quality=80)
    if n % (COLS * ROWS):
        k += 1
        folha.save(os.path.join(out, f"p_{k:03d}_q{q0:04d}-q{n - 1:04d}.jpg"), quality=80)
    p.wait()
    print(n, "quadros em", k, "pranchas")


if __name__ == "__main__":
    main()
