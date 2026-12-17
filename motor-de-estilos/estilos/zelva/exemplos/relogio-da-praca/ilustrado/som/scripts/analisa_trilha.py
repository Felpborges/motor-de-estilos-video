"""Mede uma trilha candidata: envelope (dB RMS por 2 s), pulso (força de onsets periódicos), tonalidade e final."""
import sys, warnings, numpy as np, librosa
warnings.filterwarnings('ignore')
NOTAS = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
maj = np.array([6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88]); mi = np.array([6.33,2.68,3.52,5.38,2.60,3.53,2.54,4.75,3.98,2.69,3.34,3.17])
def tom(c):
    best = max(((np.corrcoef(np.roll(p, k), c)[0,1], NOTAS[k] + (' maior' if p is maj else ' menor')) for p in (maj, mi) for k in range(12)))
    return best[1]
for p in sys.argv[1:]:
    y, sr = librosa.load(p, sr=22050, mono=True)
    rms = librosa.feature.rms(y=y, frame_length=4096, hop_length=2048)[0]
    db = 20*np.log10(rms + 1e-9); t = librosa.frames_to_time(np.arange(len(db)), sr=sr, hop_length=2048)
    blocos = [np.mean(db[(t >= a) & (t < a+2)]) for a in range(0, int(t[-1]), 2)]
    on = librosa.onset.onset_strength(y=y, sr=sr)
    ac = librosa.autocorrelate(on - on.mean()); ac /= ac[0]
    lag = np.arange(len(ac)) * 512 / sr
    j = (lag > 0.3) & (lag < 2.0)
    pulso = ac[j].max(); bpm = 60 / lag[j][ac[j].argmax()]
    perc = librosa.effects.percussive(y); h = librosa.effects.harmonic(y)
    razao_perc = 10*np.log10(np.mean(perc**2) / np.mean(h**2))
    ch = librosa.feature.chroma_cqt(y=h, sr=sr)
    n = ch.shape[1]
    print(p.split('/')[-1])
    print('  dB por 2 s:', ' '.join(f'{b:.0f}' for b in blocos))
    print(f'  faixa (p95-p10) {np.percentile(db,95)-np.percentile(db,10):.1f} dB | pulso autocorr {pulso:.2f} (~{bpm:.0f} bpm) | percussivo/harmônico {razao_perc:.1f} dB')
    print(f'  tom inteiro: {tom(ch.mean(1))} | 0-30 s: {tom(ch[:, :int(n*30/46)].mean(1))} | últimos 8 s: {tom(ch[:, int(n*38/46):].mean(1))}')
    print(f'  primeiro som acima de -40 dBFS: {t[np.argmax(db > -40)]:.2f} s | últimos 4 s: {np.mean(db[t > t[-1]-4]):.0f} dB')
