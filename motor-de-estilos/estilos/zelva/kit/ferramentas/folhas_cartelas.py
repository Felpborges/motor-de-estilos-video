#!/usr/bin/env python3
"""Folhas de conferência das cartelas de legenda: o recorte da legenda queimada de CADA cartela (no meio do tempo
dela), com o texto que a transcrição atribuiu à cartela escrito embaixo. Serve para conferir a transcrição contra o
texto que o próprio criador escreveu (a legenda é o roteiro literal) e para ver se o detector separou certo.

Saída: PASTA_DADOS/cartelas/folha_NN.jpg, 40 cartelas por folha (2 colunas × 20 linhas).
Uso: python3 -I folhas_cartelas.py VIDEO_1080 PASTA_DADOS
"""
import json
import os
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont


def main():
    video, D = sys.argv[1], sys.argv[2]
    L = json.load(open(os.path.join(D, "legenda.json")))["cartelas"]
    out = os.path.join(D, "cartelas")
    os.makedirs(out, exist_ok=True)
    f = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 17)
    cw, ch, lab = 540, 70, 22
    por = 40
    # uma passada só: guarda os quadros do meio de cada cartela (busca por tempo erra 1 quadro)
    fps_s = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", video],
                           capture_output=True, text=True).stdout.strip().split("/")
    fps = float(fps_s[0]) / float(fps_s[1] if len(fps_s) > 1 else 1)
    alvo = {int(round((c["de_s"] + c["ate_s"]) / 2 * fps)): k for k, c in enumerate(L)}
    W, H = 1080, 1920
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", video, "-an", "-vf", f"scale={W}:{H},crop={W}:200:0:{int(H * 0.70)}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                         stdout=subprocess.PIPE)
    rec, n = {}, 0
    while True:
        b = p.stdout.read(W * 200 * 3)
        if len(b) < W * 200 * 3:
            break
        if n in alvo:
            rec[alvo[n]] = Image.fromarray(np.frombuffer(b, np.uint8).reshape(200, W, 3)).resize((cw, ch * 200 // 140))
        n += 1
    p.wait()
    for fo in range(0, len(L), por):
        lote = list(range(fo, min(fo + por, len(L))))
        sh = Image.new("RGB", (2 * cw + 10, 20 * (ch * 200 // 140 + lab)), (25, 25, 25))
        d = ImageDraw.Draw(sh)
        for i, k in enumerate(lote):
            x, y = (i // 20) * (cw + 10), (i % 20) * (ch * 200 // 140 + lab)
            c = L[k]
            d.text((x + 4, y + 2), f"#{k} {c['de_s']:.2f}s  [{c.get('texto_provavel', '')}]", fill=(120, 230, 255), font=f)
            if k in rec:
                sh.paste(rec[k], (x, y + lab))
        sh.save(os.path.join(out, f"folha_{fo // por + 1:02d}.jpg"), quality=82)
    print(f"{len(L)} cartelas em {(len(L) + por - 1) // por} folhas")


if __name__ == "__main__":
    main()
