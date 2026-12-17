#!/usr/bin/env python3
"""Folha para CONFERIR NOS QUADROS os efeitos achados por analisar_fontes.py: para cada efeito forte, 3 quadros
(0,12 s antes do ataque, no pico, 0,25 s depois) com o tempo, a faixa, o tipo, o nível contra a voz e as palavras
ditas naquele instante. É assim que se diz o que o som está "vendo" (chicote, impacto, objeto, passagem de tempo).

Uso: python3 -I folhas_efeitos.py VIDEO_1080 PASTA_ZELVA REF PASTA_SAIDA [--n=12]
     (REF = nome da pasta da referência, ex. z4-4pz5ogZprEo; lê PASTA_ZELVA/fontes.json e REF/dados/transcricao.json)
Escreve PASTA_SAIDA/efeitos_REF.jpg (os N efeitos mais fortes, de cima para baixo na ordem do tempo).
"""
import json
import os
import subprocess
import sys
import tempfile

from PIL import Image, ImageDraw, ImageFont


def quadro(video, t, w=200):
    f = tempfile.NamedTemporaryFile(suffix=".png", delete=False).name
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{max(t, 0):.3f}", "-i", video, "-frames:v", "1", "-vf", f"scale={w}:-2", f],
                   check=True)
    im = Image.open(f).convert("RGB")
    os.unlink(f)
    return im


def main():
    video, base, ref, out = sys.argv[1:5]
    n = int(([a.split("=")[1] for a in sys.argv[5:] if a.startswith("--n=")] or ["12"])[0])
    R = json.load(open(os.path.join(base, "fontes.json")))[ref]
    T = json.load(open(os.path.join(base, ref, "dados", "transcricao.json")))
    fortes = [e for e in R["efeitos"] if e["sobre_a_base_db"] >= 12 and e["pico_menos_voz_db"] >= -15]
    fortes = sorted(sorted(fortes, key=lambda e: -e["pico_menos_voz_db"])[:n], key=lambda e: e["t"])
    try:
        fonte = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 15)
    except OSError:
        fonte = ImageFont.load_default()
    W, H, TX = 200, 356, 230
    folha = Image.new("RGB", (TX + 3 * (W + 6), len(fortes) * (H + 8) + 8), (24, 24, 24))
    d = ImageDraw.Draw(folha)
    for k, e in enumerate(fortes):
        y = 8 + k * (H + 8)
        fala = " ".join(w["w"] for w in T["palavras"] if e["t"] - 0.6 <= w["ini"] <= e["t"] + 0.6)
        txt = [f"t {e['t']} s  (q{round(e['t'] * 24)})", f"{e['tipo']}", f"faixa {e['faixa']}", f"pico−voz {e['pico_menos_voz_db']:+} dB",
               f"dur {e['dur_s']} s", f"{'debaixo da fala' if e['sob_fala'] else 'no buraco'}", "", "fala ±0,6 s:"]
        linha, linhas = "", []
        for p in fala.split():
            if len(linha) + len(p) > 24:
                linhas.append(linha)
                linha = ""
            linha += p + " "
        txt += linhas + [linha]
        for i, s in enumerate(txt):
            d.text((8, y + 4 + i * 19), s, fill=(235, 235, 235), font=fonte)
        for j, dt in enumerate((-0.12, e["pico_t"] - e["t"], 0.25 + e["pico_t"] - e["t"])):
            folha.paste(quadro(video, e["t"] + dt), (TX + j * (W + 6), y))
    os.makedirs(out, exist_ok=True)
    p = os.path.join(out, f"efeitos_{ref}.jpg")
    folha.save(p, quality=85)
    print(p, len(fortes), "efeitos")


if __name__ == "__main__":
    main()
