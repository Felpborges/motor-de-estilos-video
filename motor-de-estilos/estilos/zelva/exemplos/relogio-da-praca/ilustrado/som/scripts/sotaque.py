"""Marcas de sotaque brasileiro × europeu, medidas no som de cada palavra (transcrição faster-whisper com tempo por palavra).

BR: "di"/"ti" viram africadas [dʒi]/[tʃi] (chiado de 50–110 ms antes da vogal) e o -e final átono vira [i] audível.
PT-PT: "d"/"t" ficam oclusivas (estalo de 10–30 ms) e o -e final some ou vira um [ɨ] mudo.
Mede: afric_ms = maior trecho seguido de chiado (energia > 3,5 kHz dominante) na sílaba "di"/"de"/"te" da palavra;
      vogal_ms = vogal sonora (sem chiado) depois da última consoante, no fim da palavra.
uso: python3 sotaque.py arq1 arq2 ...
"""
import sys, re, unicodedata, warnings
import numpy as np, librosa
from faster_whisper import WhisperModel
warnings.filterwarnings('ignore')
SR, HOP = 16000, 80                      # quadros de 5 ms


def norm(w):
    w = unicodedata.normalize('NFD', w.lower())
    return re.sub(r'[^a-z]', '', ''.join(c for c in w if unicodedata.category(c) != 'Mn'))


def medidas(y):
    S = np.abs(librosa.stft(y, n_fft=512, hop_length=HOP)) ** 2
    f = librosa.fft_frequencies(sr=SR, n_fft=512)
    hf = S[f > 3500].sum(0) / (S.sum(0) + 1e-12)
    e = 10 * np.log10(S.sum(0) + 1e-12)
    f0, vo, _ = librosa.pyin(y, fmin=60, fmax=400, sr=SR, frame_length=1024, hop_length=HOP)
    n = min(len(hf), len(vo))
    return hf[:n], e[:n], vo[:n]


def run_max(mask):
    best = cur = 0
    for m in mask:
        cur = cur + 1 if m else 0
        best = max(best, cur)
    return best


m = WhisperModel("medium", device="cpu", compute_type="int8")
for p in sys.argv[1:]:
    y, _ = librosa.load(p, sr=SR, mono=True)
    hf, e, vo = medidas(y)
    piso = e.max() - 35
    segs, _ = m.transcribe(y, language='pt', beam_size=5, word_timestamps=True)
    out = []
    for s in segs:
        for w in s.words:
            nw = norm(w.word)
            a, b = int(w.start * SR / HOP), min(len(hf), int(w.end * SR / HOP))
            tags = []
            if re.match(r'^(di|ti)', nw):                       # "dia", "dias", "dizer": africada no começo
                j0, j1 = max(0, a - 6), min(len(hf), a + 30)
                af = run_max((hf[j0:j1] > 0.45) & (e[j0:j1] > piso)) * 5
                tags.append(f'afric {af}ms')
            if re.search(r'(te|de)$', nw) and len(nw) > 2:      # "vinte", "cidade", "bate": africada no fim
                j0, j1 = max(0, b - 40), min(len(hf), b + 6)
                af = run_max((hf[j0:j1] > 0.45) & (e[j0:j1] > piso)) * 5
                tags.append(f'afric-fim {af}ms')
            if re.search(r'[^aeiou]e$', nw) and len(nw) > 2:    # -e final átono depois de consoante
                j0, j1 = max(0, b - 50), min(len(hf), b + 10)
                fala = e[j0:j1] > piso
                ult = np.where((hf[j0:j1] > 0.45) & fala)[0]
                k = ult[-1] + 1 if len(ult) else 0
                vog = int(((vo[j0:j1][k:]) & fala[k:] & (hf[j0:j1][k:] < 0.2)).sum()) * 5
                tags.append(f'vogal {vog}ms')
            if tags:
                out.append(f"{w.word.strip()}[{', '.join(tags)}]")
    print(f'{p.split("/")[-1]:10s} ' + '  '.join(out))
