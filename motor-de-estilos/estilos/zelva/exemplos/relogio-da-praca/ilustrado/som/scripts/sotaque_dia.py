"""Fala que COMEÇA com "Dia": o "D" é africado (BR, [dʒ], chiado agudo de 40–110 ms) ou oclusivo (PT-PT, estalo < 20 ms)?
E o fim: há vogal sonora depois da última fricativa (BR "dozi", "dezenóvi") ou a fala acaba na consoante (PT-PT "doz")?
afric_ms: quadros de 5 ms, nos primeiros 150 ms da fala, com a banda 2,5–8 kHz ≥ 6 dB acima da vogal que vem depois.
cauda_ms: vogal sonora (pyin) com pouco agudo depois do último quadro de chiado, nos últimos 300 ms da fala.
uso: python3 sotaque_dia.py arq...
"""
import sys, warnings
import numpy as np, librosa
warnings.filterwarnings('ignore')
SR, HOP = 16000, 80
for p in sys.argv[1:]:
    y, _ = librosa.load(p, sr=SR, mono=True)
    S = np.abs(librosa.stft(y, n_fft=512, hop_length=HOP)) ** 2
    f = librosa.fft_frequencies(sr=SR, n_fft=512)
    tot = 10 * np.log10(S.sum(0) + 1e-12)
    agudo = 10 * np.log10(S[(f > 2500) & (f < 8000)].sum(0) + 1e-12)
    razao = S[f > 3000].sum(0) / (S.sum(0) + 1e-12)
    _, vo, _ = librosa.pyin(y, fmin=60, fmax=400, sr=SR, frame_length=1024, hop_length=HOP)
    n = min(len(tot), len(vo)); tot, agudo, razao, vo = tot[:n], agudo[:n], razao[:n], vo[:n]
    fala = tot > tot.max() - 35
    i0 = int(np.argmax(fala)); i1 = n - 1 - int(np.argmax(fala[::-1]))
    vogal = np.median(agudo[i0 + 24:i0 + 44])                 # 120–220 ms depois do início: a vogal de "dia"
    afric = int((agudo[i0:i0 + 30] > vogal + 6).sum()) * 5
    j0 = max(i0, i1 - 60)
    chiado = np.where((razao[j0:i1 + 1] > 0.35) & fala[j0:i1 + 1])[0]
    k = j0 + (chiado[-1] + 1 if len(chiado) else 0)
    cauda = int((vo[k:i1 + 1] & (razao[k:i1 + 1] < 0.15)).sum()) * 5
    print(f'{p.split("/")[-1]:14s} afric {afric:3d} ms   cauda_vogal {cauda:3d} ms   dur fala {(i1 - i0) * 5 / 1000:.2f} s')
