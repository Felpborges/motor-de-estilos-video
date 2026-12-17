"""Chiado agudo numa janela de tempo: para "di"/"ti" no meio da frase (BR africado × PT-PT oclusivo).
run_ms  = maior trecho seguido com razão >3 kHz acima de 0,35 (africada surda [tʃ] dá 50–100 ms; [t] dá < 25 ms)
acima_ms = quadros com a banda 2,5–8 kHz ≥ 6 dB acima da mediana da janela (pega também a sonora [dʒ])
uso: python3 chiado_janela.py ARQ ini fim [ini fim ...]
"""
import sys, warnings
import numpy as np, librosa
warnings.filterwarnings('ignore')
SR, HOP = 16000, 80
p = sys.argv[1]; y, _ = librosa.load(p, sr=SR, mono=True)
S = np.abs(librosa.stft(y, n_fft=512, hop_length=HOP)) ** 2
f = librosa.fft_frequencies(sr=SR, n_fft=512)
tot = 10 * np.log10(S.sum(0) + 1e-12); ag = 10 * np.log10(S[(f > 2500) & (f < 8000)].sum(0) + 1e-12)
raz = S[f > 3000].sum(0) / (S.sum(0) + 1e-12); fala = tot > tot.max() - 35
v = sys.argv[2:]
out = []
for a, b in zip(v[::2], v[1::2]):
    i, j = int(float(a) * SR / HOP), int(float(b) * SR / HOP)
    m = (raz[i:j] > 0.35) & fala[i:j]
    best = cur = 0
    for x in m:
        cur = cur + 1 if x else 0; best = max(best, cur)
    acima = int((ag[i:j] > np.median(ag[i:j]) + 6).sum())
    out.append(f'[{a}-{b}] run {best * 5} ms, acima {acima * 5} ms')
print(p.split('/')[-1], ' | '.join(out))
