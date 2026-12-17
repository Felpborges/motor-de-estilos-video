#!/usr/bin/env python3
"""Trilha e efeitos SEM separar a voz: mede o som só nos buracos da fala (fora das palavras, com folga de 60 ms).

Para cada referência (PASTA/z*/dados com transcricao.json, e o áudio em PASTA/z*/fonte/audio_original_en.flac):
  - curva da cama: RMS (dB FS) nos buracos, em janelas de 4 s, e em % do vídeo (início, meio, clímax, fim)
  - voz: RMS nas palavras (mediana) → distância voz − cama
  - caráter da cama nos buracos: centroide espectral (Hz), planura (0 = tonal, 1 = ruído), energia < 150 Hz
    (grave/impacto), croma dominante (nota mais forte e quão estável ela é)
  - pulso: autocorrelação da força de ataque no vídeo inteiro (tem batida regular? em que BPM?)
  - efeitos: ataques nos buracos que passam a cama em ≥ 8 dB (tempo, dB, duração)
  - fim: nível nos últimos 2 s (a trilha some, segura ou corta?)
Escreve PASTA/trilha.md e PASTA/trilha.json.

Uso: python3 analisar_trilha.py PASTA_ZELVA
Limite: sem separador de fontes (Demucs), efeito embaixo da fala não aparece, e a cama medida nos buracos inclui o
rabo da reverberação da voz.
"""
import glob
import json
import os
import sys

import numpy as np


def main():
    import librosa
    base = sys.argv[1]
    R, L = {}, ["# Trilha e efeitos das referências (medidos nos buracos da fala)", ""]
    NOTAS = "C C# D D# E F F# G G# A A# B".split()
    for D in sorted(glob.glob(os.path.join(base, "z*", "dados"))):
        ref = D.split(os.sep)[-2]
        aud = os.path.join(os.path.dirname(D), "fonte", "audio_original_en.flac")
        if not os.path.exists(aud):
            continue
        y, sr = librosa.load(aud, sr=22050, mono=True)
        T = json.load(open(os.path.join(D, "transcricao.json")))
        dur = len(y) / sr
        hop = 512
        n = 1 + len(y) // hop
        t = np.arange(n) * hop / sr
        fala = np.zeros(n, bool)
        for w in T["palavras"]:
            fala[(t >= w["ini"] - 0.06) & (t <= w["fim"] + 0.06)] = True
        rms = librosa.feature.rms(y=y, frame_length=2048, hop_length=hop)[0][:n]
        db = 20 * np.log10(rms + 1e-6)
        voz = float(np.median(db[fala]))
        cama = float(np.median(db[~fala])) if (~fala).sum() > 20 else None
        S = np.abs(librosa.stft(y, n_fft=2048, hop_length=hop))[:, :n]
        cen = librosa.feature.spectral_centroid(S=S, sr=sr)[0]
        fla = librosa.feature.spectral_flatness(S=S)[0]
        freqs = librosa.fft_frequencies(sr=sr, n_fft=2048)
        grave = S[freqs < 150].sum(0) / (S.sum(0) + 1e-9)
        cro = librosa.feature.chroma_stft(S=S ** 2, sr=sr)
        m = ~fala
        cro_b = cro[:, m].mean(1) if m.sum() else cro.mean(1)
        nota = NOTAS[int(np.argmax(cro_b))]
        estab = float(cro_b.max() / (cro_b.sum() + 1e-9))
        # curva da cama em janelas de 4 s
        curva = []
        for a in np.arange(0, dur, 4.0):
            sel = m & (t >= a) & (t < a + 4)
            curva.append(round(float(np.median(db[sel])), 1) if sel.sum() >= 4 else None)
        # pulso
        oenv = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
        ac = librosa.autocorrelate(oenv - oenv.mean(), max_size=int(sr / hop * 2.5))
        ac /= ac[0] + 1e-9
        lags = np.arange(len(ac)) * hop / sr
        ok = (lags > 0.3) & (lags < 2.0)
        k = int(np.argmax(np.where(ok, ac, -1)))
        bpm, forca = round(60 / lags[k], 1), round(float(ac[k]), 3)
        # efeitos nos buracos
        efe = []
        if cama is not None:
            on = librosa.onset.onset_detect(onset_envelope=oenv, sr=sr, hop_length=hop, units="frames")
            for f in on:
                if f < n and m[f] and db[f:f + 4].max() >= cama + 8:
                    j = f
                    while j < n - 1 and db[j] > cama + 4:
                        j += 1
                    efe.append({"t": round(float(t[f]), 2), "db": round(float(db[f:f + 4].max()), 1), "dur_s": round(float(t[j] - t[f]), 2),
                                "acima_da_voz_db": round(float(db[f:f + 4].max() - voz), 1)})
        fim = round(float(np.median(db[t > dur - 2])), 1)
        r = {"voz_db": round(voz, 1), "cama_db": round(cama, 1) if cama else None, "voz_menos_cama_db": round(voz - cama, 1) if cama else None,
             "cama_centroide_hz": round(float(np.median(cen[m])), 0), "cama_planura": round(float(np.median(fla[m])), 3),
             "cama_grave_frac": round(float(np.median(grave[m])), 3), "croma_dominante": nota, "croma_estabilidade": round(estab, 3),
             "pulso_bpm": bpm, "pulso_forca": forca, "efeitos_nos_buracos": efe, "fim_2s_db": fim, "curva_cama_4s_db": curva}
        R[ref] = r
        L += [f"## {ref}", "", f"voz {r['voz_db']} dB · cama {r['cama_db']} dB · voz−cama **{r['voz_menos_cama_db']} dB** · centroide {r['cama_centroide_hz']} Hz · "
              f"planura {r['cama_planura']} · grave {r['cama_grave_frac']} · croma {nota} ({r['croma_estabilidade']}) · pulso {bpm} BPM (força {forca}) · últimos 2 s {fim} dB", "",
              "curva da cama (4 s): " + " ".join("·" if c is None else f"{c:.0f}" for c in curva), "",
              f"efeitos nos buracos ({len(efe)}): " + "; ".join(f"{e['t']} s {e['db']} dB ({e['acima_da_voz_db']:+} da voz, {e['dur_s']} s)" for e in efe), ""]
    json.dump(R, open(os.path.join(base, "trilha.json"), "w"), ensure_ascii=False, indent=1)
    open(os.path.join(base, "trilha.md"), "w").write("\n".join(L))
    print("\n".join(L))


if __name__ == "__main__":
    main()
