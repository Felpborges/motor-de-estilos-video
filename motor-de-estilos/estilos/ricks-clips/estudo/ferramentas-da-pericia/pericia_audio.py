#!/usr/bin/env python3
"""Perícia de áudio + roteiro de um vídeo de referência (faixa ORIGINAL, sem dublagem).

Escreve em <out>/:
  audio.wav                 faixa original, 44,1 kHz mono
  transcricao.json          palavras com início/fim (faster-whisper, idioma forçado)
  transcricao.txt           texto literal + frases com tempo e quadro
  audio_metricas.csv        por quadro de vídeo (1/30 s): rms total, rms percussivo, rms harmônico,
                            centroide espectral, força de ataque (onset), fala? (1/0)
  audio_resumo.json         duração, palavras/s, pausas, nível da cama (música) x voz, ataques fora da fala,
                            andamento estimado

Uso: python3 pericia_audio.py VIDEO.mp4 PASTA_DE_SAIDA [idioma=en] [modelo=medium]
"""
import csv
import json
import os
import subprocess
import sys

import librosa
import numpy as np

FPS = 30


def db(x):
    return float(20 * np.log10(max(x, 1e-9)))


def main():
    video, out = sys.argv[1], sys.argv[2]
    lang = sys.argv[3] if len(sys.argv) > 3 else "en"
    model_name = sys.argv[4] if len(sys.argv) > 4 else "medium"
    os.makedirs(out, exist_ok=True)
    wav = os.path.join(out, "audio.wav")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", video, "-vn", "-ac", "1", "-ar", "44100", wav], check=True)

    # ---------- transcrição literal, palavra a palavra ----------
    from faster_whisper import WhisperModel
    model = WhisperModel(model_name, device="cpu", compute_type="int8")
    segs, _ = model.transcribe(wav, language=lang, word_timestamps=True, vad_filter=False,
                               condition_on_previous_text=True, beam_size=5)
    words, sentences = [], []
    for s in segs:
        sentences.append({"ini": round(s.start, 3), "fim": round(s.end, 3), "texto": s.text.strip()})
        for w in s.words or []:
            words.append({"p": w.word.strip(), "ini": round(w.start, 3), "fim": round(w.end, 3),
                          "f_ini": int(round(w.start * FPS)), "f_fim": int(round(w.end * FPS))})
    del model
    json.dump({"idioma": lang, "palavras": words, "segmentos": sentences},
              open(os.path.join(out, "transcricao.json"), "w"), ensure_ascii=False, indent=1)

    # frases reais (por pontuação)
    frases, cur = [], []
    for w in words:
        cur.append(w)
        if w["p"][-1:] in ".?!":
            frases.append(cur)
            cur = []
    if cur:
        frases.append(cur)
    with open(os.path.join(out, "transcricao.txt"), "w") as f:
        f.write(" ".join(w["p"] for w in words) + "\n\n")
        for i, fr in enumerate(frases, 1):
            dur = fr[-1]["fim"] - fr[0]["ini"]
            f.write(f"{i:02d} [{fr[0]['ini']:6.2f}s f{fr[0]['f_ini']:04d} → {fr[-1]['fim']:6.2f}s f{fr[-1]['f_fim']:04d}] "
                    f"{len(fr):2d} pal, {len(fr) / max(dur, 0.01):.2f} pal/s | {' '.join(w['p'] for w in fr)}\n")

    # ---------- medidas de som ----------
    y, sr = librosa.load(wav, sr=44100, mono=True)
    hop = sr // FPS  # 1470 amostras = 1 quadro
    n_fr = int(np.ceil(len(y) / hop))
    yh, yp = librosa.effects.hpss(y)
    rms = librosa.feature.rms(y=y, frame_length=2 * hop, hop_length=hop)[0]
    rms_h = librosa.feature.rms(y=yh, frame_length=2 * hop, hop_length=hop)[0]
    rms_p = librosa.feature.rms(y=yp, frame_length=2 * hop, hop_length=hop)[0]
    cen = librosa.feature.spectral_centroid(y=y, sr=sr, n_fft=2 * hop, hop_length=hop)[0]
    onset = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
    S = np.abs(librosa.stft(y, n_fft=4096, hop_length=hop)) ** 2
    freqs = librosa.fft_frequencies(sr=sr, n_fft=4096)
    low = np.sqrt(S[(freqs < 150)].sum(0))
    high = np.sqrt(S[(freqs > 5000)].sum(0))
    n = min(len(rms), len(cen), len(onset), S.shape[1], n_fr)
    speech = np.zeros(n, dtype=int)
    for w in words:
        speech[max(0, w["f_ini"]):min(n, w["f_fim"] + 1)] = 1
    with open(os.path.join(out, "audio_metricas.csv"), "w", newline="") as f:
        cw = csv.writer(f)
        cw.writerow("frame t rms_db rms_harm_db rms_perc_db centroide_hz onset graves agudos fala".split())
        for i in range(n):
            cw.writerow([i, round(i / FPS, 4), round(db(rms[i]), 2), round(db(rms_h[i]), 2), round(db(rms_p[i]), 2),
                         int(cen[i]), round(float(onset[i]), 3), round(db(low[i]), 2), round(db(high[i]), 2),
                         speech[i]])

    # pausas entre palavras
    gaps = [(words[i]["fim"], words[i + 1]["ini"]) for i in range(len(words) - 1)
            if words[i + 1]["ini"] - words[i]["fim"] >= 0.18]
    # nível da cama: rms nas pausas (>= 0,25 s, miolo) x rms na fala
    bed = []
    for a, b in gaps:
        if b - a >= 0.25:
            ia, ib = int((a + 0.06) * FPS), int((b - 0.06) * FPS)
            bed.extend(rms[ia:ib + 1])
    head = rms[:max(1, words[0]["f_ini"] - 1)] if words else rms
    tail = rms[words[-1]["f_fim"] + 2:n] if words else rms
    v = rms[:n][speech == 1]
    voice_rms = float(np.sqrt(np.mean(v ** 2))) if len(v) else 0
    bed_rms = float(np.sqrt(np.mean(np.array(bed) ** 2))) if len(bed) else 0
    bed_med = float(np.median(bed)) if len(bed) else 0
    # ataques (efeitos) fora da fala e dentro dela
    thr = float(np.percentile(onset[:n], 92))
    peaks = librosa.util.peak_pick(onset[:n], pre_max=3, post_max=3, pre_avg=6, post_avg=6, delta=thr * 0.5, wait=4)
    tempo, beats = librosa.beat.beat_track(y=yp, sr=sr, hop_length=hop)
    tempo = float(np.atleast_1d(tempo)[0])
    total = len(y) / sr
    dur_fala = (words[-1]["fim"] - words[0]["ini"]) if words else 0
    lufs = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", wav, "-af", "ebur128=peak=true", "-f", "null",
                           "-"], capture_output=True, text=True).stderr
    summ = [l.strip() for l in lufs.splitlines()[-14:] if any(k in l for k in ("I:", "LRA:", "Peak:"))]
    json.dump({
        "duracao_s": round(total, 3), "frames": n,
        "palavras": len(words), "frases": len(frases),
        "palavras_por_s_total": round(len(words) / total, 3),
        "palavras_por_s_na_fala": round(len(words) / max(dur_fala, 0.01), 3),
        "primeira_palavra_s": words[0]["ini"] if words else None,
        "ultima_palavra_s": words[-1]["fim"] if words else None,
        "silencio_final_s": round(total - words[-1]["fim"], 3) if words else None,
        "pausas_>=0.18s": len(gaps), "pausa_media_s": round(float(np.mean([b - a for a, b in gaps])), 3) if gaps else 0,
        "pausa_max_s": round(float(max([b - a for a, b in gaps])), 3) if gaps else 0,
        "pausas": [[round(a, 2), round(b - a, 2)] for a, b in gaps],
        "voz_rms_db": round(db(voice_rms), 2), "cama_rms_db_nas_pausas": round(db(bed_rms), 2),
        "cama_mediana_db_nas_pausas": round(db(bed_med), 2),
        "cama_menos_voz_db": round(db(bed_rms) - db(voice_rms), 2),
        "cama_mediana_menos_voz_db": round(db(bed_med) - db(voice_rms), 2),
        "cabeca_rms_db": round(db(float(np.sqrt(np.mean(head ** 2)))), 2),
        "cauda_rms_db": round(db(float(np.sqrt(np.mean(tail ** 2)))), 2) if len(tail) else None,
        "andamento_bpm_estimado": round(tempo, 1),
        "ataques_fortes": [{"frame": int(p), "t": round(p / FPS, 2), "forca": round(float(onset[p]), 2),
                            "na_fala": int(speech[p]), "centroide_hz": int(cen[p])} for p in peaks],
        "loudness": summ,
    }, open(os.path.join(out, "audio_resumo.json"), "w"), ensure_ascii=False, indent=1)
    print(os.path.basename(video), "ok:", len(words), "palavras,", len(frases), "frases")


if __name__ == "__main__":
    main()
