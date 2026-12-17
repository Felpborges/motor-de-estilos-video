#!/usr/bin/env python3
"""Perícia do som e da fala do short de referência.

Entradas: o áudio estéreo original (48 kHz) e dados/transcricao.json (faster-whisper, palavras com tempo).
Mede:
  - loudness integrado, pico real e LRA (ffmpeg loudnorm, sem alterar nada);
  - correlação E/D e o canal lateral (E−D): a voz fica no centro, a cama e os efeitos largos sobram no lateral;
  - nível da voz (RMS com porta, só nas palavras) contra a cama (RMS nas pausas > 0,25 s), em dB;
  - curva da cama ao longo do tempo (lateral, janelas de 0,5 s) e onde ela some ou cresce;
  - ataques fortes fora da fala (efeitos: tiro, porta, cavalo) com tempo;
  - altura da voz (F0 mediano por frase, pyin) para separar narrador e falas de personagem;
  - ritmo da fala: palavras/s por frase, pausas entre frases, palavras por frase.
Escreve dados/som.json e imprime o resumo.

Uso: python3 pericia_som.py AUDIO_ESTEREO.wav PASTA_DADOS
"""
import json
import os
import re
import subprocess
import sys

import numpy as np


def db(x):
    return 20 * np.log10(max(float(x), 1e-9))


def main():
    wav, d = sys.argv[1], sys.argv[2]
    T = json.load(open(os.path.join(d, "transcricao.json")))
    words, frases = T["palavras"], T["frases"]
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", wav, "-af", "loudnorm=print_format=json", "-f", "null", "-"],
                       capture_output=True, text=True)
    ln = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', r.stderr, re.S).group(0))
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", wav, "-ac", "2", "-ar", "48000", "-f", "f32le", "-"], capture_output=True).stdout
    a = np.frombuffer(raw, np.float32).reshape(-1, 2)
    sr = 48000
    mid, side = (a[:, 0] + a[:, 1]) / 2, (a[:, 0] - a[:, 1]) / 2
    corr = float(np.corrcoef(a[:, 0], a[:, 1])[0, 1])
    n = len(mid)
    fala = np.zeros(n, bool)
    for w in words:
        fala[int(w["ini"] * sr):int(w["fim"] * sr)] = True
    # pausas reais: buracos > 0,25 s entre palavras
    pausas = []
    for w0, w1 in zip(words, words[1:]):
        g = w1["ini"] - w0["fim"]
        if g > 0.25:
            pausas.append((w0["fim"], w1["ini"]))
    pmask = np.zeros(n, bool)
    for a0, a1 in pausas:
        pmask[int((a0 + 0.04) * sr):int((a1 - 0.04) * sr)] = True

    def rms(x):
        return float(np.sqrt(np.mean(x.astype(np.float64) ** 2))) if len(x) else 0.0
    voz = db(rms(mid[fala]))
    cama_pausa = db(rms(mid[pmask])) if pmask.any() else None
    lado_fala = db(rms(side[fala]))
    lado_pausa = db(rms(side[pmask])) if pmask.any() else None
    # curva do lateral em janelas de 0,5 s
    hop = sr // 2
    curva = [round(db(rms(side[i:i + hop])), 1) for i in range(0, n - hop, hop)]
    # ataques fora da fala (envelope em 10 ms, salto > 9 dB sobre a média de 300 ms)
    env = np.sqrt(np.convolve(mid.astype(np.float64) ** 2, np.ones(480) / 480, mode="same"))[::480]
    envdb = 20 * np.log10(env + 1e-9)
    base = np.convolve(envdb, np.ones(30) / 30, mode="same")
    ataques = []
    last = -1
    for i in range(1, len(envdb)):
        t = i * 0.01
        if envdb[i] - base[i] > 9 and envdb[i] > -38 and t - last > 0.25:
            em_fala = fala[min(int(t * sr), n - 1)]
            ataques.append({"t": round(t, 2), "db": round(float(envdb[i]), 1), "na_fala": bool(em_fala)})
            last = t
    # altura da voz por frase
    try:
        import librosa
        y16 = librosa.resample(mid.astype(np.float32), orig_sr=sr, target_sr=16000)
        alt = []
        for f in frases:
            seg = y16[int(f["ini"] * 16000):int(f["fim"] * 16000)]
            if len(seg) < 3200:
                continue
            f0, vo, _ = librosa.pyin(seg, fmin=60, fmax=400, sr=16000, frame_length=1024)
            f0 = f0[vo & ~np.isnan(f0)]
            if len(f0) > 10:
                alt.append({"ini": f["ini"], "texto": f["texto"], "f0_med": round(float(np.median(f0)), 1),
                            "f0_iqr": round(float(np.percentile(f0, 75) - np.percentile(f0, 25)), 1)})
    except Exception as e:  # noqa: BLE001
        alt = [{"erro": str(e)}]
    # ritmo
    ritmo = []
    for f in frases:
        nw = len(f["texto"].split())
        ritmo.append({"ini": f["ini"], "dur": round(f["fim"] - f["ini"], 2), "palavras": nw, "pps": round(nw / max(f["fim"] - f["ini"], 0.1), 2)})
    gaps = [round(b["ini"] - a["fim"], 2) for a, b in zip(frases, frases[1:])]
    R = {
        "loudness": {"lufs_integrado": float(ln["input_i"]), "pico_real_dbtp": float(ln["input_tp"]), "lra": float(ln["input_lra"])},
        "estereo": {"correlacao_ED": round(corr, 3), "lateral_na_fala_db": round(lado_fala, 1), "lateral_nas_pausas_db": lado_pausa and round(lado_pausa, 1)},
        "voz_db": round(voz, 1), "meio_nas_pausas_db": cama_pausa and round(cama_pausa, 1),
        "voz_menos_cama_db": cama_pausa and round(voz - cama_pausa, 1),
        "pausas": {"n": len(pausas), "mediana_s": round(float(np.median([b - a for a, b in pausas])), 2) if pausas else 0,
                   "max_s": round(float(max([b - a for a, b in pausas])), 2) if pausas else 0},
        "entre_frases_s": {"mediana": float(np.median(gaps)), "p90": float(np.percentile(gaps, 90)), "lista": gaps},
        "fala": {"palavras": len(words), "duracao_s": T["duracao"], "pps_total": round(len(words) / T["duracao"], 3),
                 "primeira_palavra_s": words[0]["ini"], "ultima_palavra_fim_s": words[-1]["fim"],
                 "palavras_por_frase_mediana": float(np.median([x["palavras"] for x in ritmo])), "ritmo_por_frase": ritmo},
        "ataques_fora_da_fala": [x for x in ataques if not x["na_fala"]],
        "ataques_total": len(ataques),
        "lateral_curva_0p5s_db": curva,
        "altura_por_frase": alt,
    }
    json.dump(R, open(os.path.join(d, "som.json"), "w"), ensure_ascii=False, indent=1)
    print(json.dumps({k: v for k, v in R.items() if k not in ("lateral_curva_0p5s_db", "altura_por_frase", "fala", "entre_frases_s")}, ensure_ascii=False, indent=1)[:3000])
    print("fala:", {k: v for k, v in R["fala"].items() if k != "ritmo_por_frase"})
    print("entre frases:", R["entre_frases_s"]["mediana"], R["entre_frases_s"]["p90"])
    for x in alt:
        print(x)


if __name__ == "__main__":
    main()
