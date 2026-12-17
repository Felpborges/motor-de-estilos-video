#!/usr/bin/env python3
"""Perícia fina do som: o que há POR BAIXO da voz.

Sem separador neural. Três truques de sinal:
  1. canal lateral (E−D): cancela tudo o que está no centro (a voz) e deixa só o que é estéreo (música/efeitos largos)
  2. sub-grave (< 90 Hz) e "ar" (> 9 kHz): faixas onde a voz quase não chega
  3. F0 da voz (pyin) nos trechos de fala: altura e variação do narrador

Escreve <dir>/som.json, <dir>/som.md e <dir>/lateral_sem_voz.wav (normalizado, para OUVIR a cama sem a voz)
Uso: python3 pericia_som.py VIDEO.mp4 DIR
"""
import json, os, subprocess, sys
import numpy as np, librosa, soundfile as sf

FPS = 30
video, d = sys.argv[1], sys.argv[2]
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-vn", "-ac", "2", "-ar", "44100", "-f", "f32le", "-"],
                     capture_output=True).stdout
a = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2)
sr = 44100
mid, side = (a[:, 0] + a[:, 1]) / 2, (a[:, 0] - a[:, 1]) / 2
corr = float(np.corrcoef(a[:, 0], a[:, 1])[0, 1])
words = json.load(open(os.path.join(d, "transcricao.json")))["palavras"]
tl = json.load(open(os.path.join(d, "linha_do_tempo.json")))["eventos"]
hop = sr // FPS
db = lambda x: 20 * np.log10(np.maximum(x, 1e-9))
n = len(mid) // hop
env = lambda x: np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1))
em, es = env(mid), env(side)
pk = np.abs(side).max()
sf.write(os.path.join(d, "lateral_sem_voz.wav"), (side / max(pk, 1e-6) * 0.8).astype(np.float32), sr)

S = np.abs(librosa.stft(mid, n_fft=4096, hop_length=hop)) ** 2
fr = librosa.fft_frequencies(sr=sr, n_fft=4096)
band = lambda lo, hi: np.sqrt(S[(fr >= lo) & (fr < hi)].sum(0))[:n]
sub, low, voice, pres, air = band(20, 90), band(90, 300), band(300, 3000), band(3000, 9000), band(9000, 20000)

speech = np.zeros(n, bool)
for w in words:
    speech[max(0, w["f_ini"]):min(n, w["f_fim"] + 1)] = True

# a cama é contínua? % de quadros em que o lateral está acima de -12 dB do seu próprio p90
es_db = db(es)
cont = float((es_db > np.percentile(es_db, 90) - 15).mean())
# andamento e tom da cama (lateral)
ys = side / max(pk, 1e-6)
tempo, beats = librosa.beat.beat_track(y=ys, sr=sr, hop_length=512)
tempo = float(np.atleast_1d(tempo)[0])
chroma = librosa.feature.chroma_cqt(y=ys, sr=sr).mean(1)
names = "C C# D D# E F F# G G# A A# B".split()
maj = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88])
mnr = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17])
best = max(((np.corrcoef(np.roll(p, k), chroma)[0, 1], names[k] + s) for k in range(12)
            for p, s in ((maj, " maior"), (mnr, " menor"))))
cen_side = float(np.median(librosa.feature.spectral_centroid(y=ys, sr=sr)[0]))
# evolução da cama em 8 fatias (a música cresce? some no fim?)
parts = [round(float(db(np.sqrt((es[i * n // 8:(i + 1) * n // 8] ** 2).mean()))), 1) for i in range(8)]
sub_parts = [round(float(db(np.sqrt((sub[i * n // 8:(i + 1) * n // 8] ** 2).mean()))), 1) for i in range(8)]

# voz: F0
f0, vf, _ = librosa.pyin(mid, fmin=60, fmax=350, sr=sr, frame_length=2048, hop_length=hop)
f0 = f0[:n]
v = f0[speech[:len(f0)] & ~np.isnan(f0)]
voz = {"f0_mediana_hz": round(float(np.median(v)), 1), "f0_p10": round(float(np.percentile(v, 10)), 1),
       "f0_p90": round(float(np.percentile(v, 90)), 1),
       "variacao_semitons_p10_p90": round(float(12 * np.log2(np.percentile(v, 90) / np.percentile(v, 10))), 1)}

# eventos (efeitos): picos do lateral e do sub-grave acima da própria mediana móvel
def peaks(x_db, thr, wait=6):
    med = np.array([np.median(x_db[max(0, i - 20):i + 21]) for i in range(len(x_db))])
    ex = x_db - med
    out, i = [], 1
    while i < len(ex) - 1:
        if ex[i] > thr and ex[i] >= ex[i - 1] and ex[i] >= ex[i + 1]:
            out.append((i, float(ex[i])))
            i += wait
        else:
            i += 1
    return out

def ctx(f):
    w = [x["p"] for x in words if abs((x["f_ini"] + x["f_fim"]) / 2 - f) <= 12]
    return " ".join(w)

tr = [(e["f_ini"], e["f_fim"], e["classe"]) for e in tl if e["tipo"] == "transicao"]
def near_tr(f):
    for a0, b0, k in tr:
        if a0 - 5 <= f <= b0 + 5:
            return k
    return ""

ev = []
for f, x in peaks(es_db, 8):
    # duração do evento: quadros seguidos acima de metade do excesso
    j = f
    while j + 1 < n and es_db[j + 1] > es_db[f] - 9:
        j += 1
    i0 = f
    while i0 > 0 and es_db[i0 - 1] > es_db[f] - 9:
        i0 -= 1
    seg = side[i0 * hop:(j + 1) * hop]
    cen = float(librosa.feature.spectral_centroid(y=seg, sr=sr, n_fft=min(2048, max(256, len(seg) // 2 * 2)))[0].mean()) if len(seg) > 512 else 0
    ev.append({"frame": int(f), "t": round(f / FPS, 2), "excesso_db": round(x, 1), "dur_quadros": int(j - i0 + 1),
               "centroide_hz": int(cen), "sub_grave_db_sobre_mediana": round(float(db(sub[f]) - np.median(db(sub))), 1),
               "na_transicao": near_tr(f), "palavras_perto": ctx(f)})
sub_ev = [{"frame": int(f), "t": round(f / FPS, 2), "excesso_db": round(x, 1), "na_transicao": near_tr(f),
           "palavras_perto": ctx(f)} for f, x in peaks(db(sub), 12, wait=8)]

tr_hit = 0
for a0, b0, k in tr:
    w = es_db[max(0, a0 - 4):min(n, b0 + 8)]
    base = np.median(es_db[max(0, a0 - 30):a0])
    tr_hit += int(w.max() - base > 6)
res = {
    "correlacao_E_D": round(corr, 4), "lateral_menos_centro_db": round(float(db(np.sqrt((side ** 2).mean())) - db(np.sqrt((mid ** 2).mean()))), 1),
    "cama_continua_pct_quadros": round(cont * 100, 1), "cama_andamento_bpm": round(tempo, 1), "cama_tom_estimado": best[1],
    "cama_tom_confianca": round(float(best[0]), 2), "cama_centroide_hz": int(cen_side),
    "cama_nivel_em_8_fatias_db": parts, "subgrave_em_8_fatias_db": sub_parts, "voz": voz,
    "transicoes": len(tr), "transicoes_com_efeito(+6dB no lateral)": tr_hit,
    "eventos_lateral": ev, "eventos_subgrave": sub_ev,
}
json.dump(res, open(os.path.join(d, "som.json"), "w"), ensure_ascii=False, indent=1)
md = [f"# Som — {os.path.basename(d.rstrip('/'))}\n", "```json", json.dumps({k: v for k, v in res.items() if not k.startswith("eventos")}, ensure_ascii=False, indent=1), "```\n",
      "## Eventos no canal lateral (efeitos e acentos de música)\n", "| quadro | t | +dB | dur (q) | centroide | sub-grave | transição | palavras perto |", "|---|---|---|---|---|---|---|---|"]
for e in ev:
    md.append(f"| {e['frame']} | {e['t']} | {e['excesso_db']} | {e['dur_quadros']} | {e['centroide_hz']} | {e['sub_grave_db_sobre_mediana']} | {e['na_transicao']} | {e['palavras_perto']} |")
md += ["\n## Golpes de sub-grave (impactos)\n", "| quadro | t | +dB | transição | palavras perto |", "|---|---|---|---|---|"]
for e in sub_ev:
    md.append(f"| {e['frame']} | {e['t']} | {e['excesso_db']} | {e['na_transicao']} | {e['palavras_perto']} |")
open(os.path.join(d, "som.md"), "w").write("\n".join(md) + "\n")
print(os.path.basename(d.rstrip('/')), json.dumps({k: v for k, v in res.items() if not k.startswith("eventos")}, ensure_ascii=False), "| eventos", len(ev), "sub", len(sub_ev))
