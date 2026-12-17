#!/usr/bin/env python3
"""Confere a transcrição literal: transcreve de novo com outro modelo (faster-whisper `small`), alinha as duas
sequências de palavras e, em cada trecho onde elas discordam, recorta a faixa da LEGENDA QUEIMADA do vídeo
(o texto que o próprio criador escreveu) para conferência no olho. Marca também palavras de baixa confiança
(p < 0,30) e palavras depois do fim da fala (alucinação típica do Whisper no silêncio final).

Saída em PASTA_DADOS: conferencia_transcricao.json e conferencia_legendas.jpg (uma linha por divergência:
tempo, texto do modelo medium, texto do modelo small, e 3 recortes da legenda em t-0,15 / t / t+0,25 s).

Uso: python3 conferir_transcricao.py AUDIO.wav VIDEO_1080 PASTA_DADOS [idioma=en]
"""
import difflib
import json
import os
import re
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont


def norm(w):
    return re.sub(r"[^\w']", "", w.lower())


def quadro(video, t, y0=0.70, y1=0.90):
    r = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{max(t, 0):.3f}", "-i", video, "-frames:v", "1", "-vf", "scale=540:-2",
                        "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True)
    a = np.frombuffer(r.stdout, np.uint8)
    h = a.size // (540 * 3)
    if h == 0:
        return Image.new("RGB", (540, 40))
    im = Image.fromarray(a[:h * 540 * 3].reshape(h, 540, 3))
    return im.crop((0, int(h * y0), 540, int(h * y1)))


def main():
    audio, video, D = sys.argv[1:4]
    lang = sys.argv[4] if len(sys.argv) > 4 else "en"
    from faster_whisper import WhisperModel
    M = json.load(open(os.path.join(D, "transcricao.json")))
    m = WhisperModel("small", device="cpu", compute_type="int8")
    segs, _ = m.transcribe(audio, language=lang, word_timestamps=True, beam_size=5)
    S = [{"w": w.word.strip(), "ini": round(w.start, 3), "fim": round(w.end, 3)} for s in segs for w in s.words]
    a = [norm(w["w"]) for w in M["palavras"]]
    b = [norm(w["w"]) for w in S]
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    div = []
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == "equal":
            continue
        t = M["palavras"][i1]["ini"] if i1 < len(a) else (S[j1]["ini"] if j1 < len(b) else M["duracao"])
        div.append({"t": round(t, 2), "medium": " ".join(w["w"] for w in M["palavras"][max(i1 - 2, 0):i2 + 2]),
                    "small": " ".join(w["w"] for w in S[max(j1 - 2, 0):j2 + 2]), "tipo": op})
    fim_fala = max((w["fim"] for w in M["palavras"] if w.get("p", 1) >= 0.3), default=0)
    baixa = [{"t": w["ini"], "w": w["w"], "p": w.get("p")} for w in M["palavras"] if w.get("p", 1) < 0.3]
    apos = [w for w in M["palavras"] if w["ini"] > fim_fala + 1.0]
    concord = sm.ratio()
    json.dump({"concordancia_palavras": round(concord, 4), "divergencias": div, "baixa_confianca": baixa,
               "provavel_alucinacao_no_fim": apos, "palavras_medium": len(a), "palavras_small": len(b)},
              open(os.path.join(D, "conferencia_transcricao.json"), "w"), ensure_ascii=False, indent=1)
    # prancha de conferência
    itens = div + [{"t": w["t"], "medium": f"{w['w']} (p={w['p']})", "small": "baixa confiança", "tipo": "p"} for w in baixa]
    if itens:
        f = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 18)
        H = 120
        sheet = Image.new("RGB", (540 * 3 + 20, (H + 52) * len(itens)), (30, 30, 30))
        d = ImageDraw.Draw(sheet)
        for k, it in enumerate(itens):
            y = k * (H + 52)
            d.text((8, y + 4), f"{it['t']:.2f}s  medium: {it['medium']}", fill=(255, 220, 120), font=f)
            d.text((8, y + 26), f"        small:  {it['small']}", fill=(150, 200, 255), font=f)
            for c, dt in enumerate((-0.15, 0.1, 0.35)):
                cr = quadro(video, it["t"] + dt).resize((540, H))
                sheet.paste(cr, (c * 545, y + 50))
        sheet.save(os.path.join(D, "conferencia_legendas.jpg"), quality=88)
    print(f"concordância {concord:.3f} | divergências {len(div)} | baixa confiança {len(baixa)} | após o fim {len(apos)}")


if __name__ == "__main__":
    main()
