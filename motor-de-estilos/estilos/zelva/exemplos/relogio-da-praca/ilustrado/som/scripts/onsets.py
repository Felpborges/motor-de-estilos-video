"""Lista os ataques de cada arquivo de efeito: tempo, pico (dBFS) e duração até cair 20 dB. uso: python3 onsets.py arq..."""
import sys, warnings, numpy as np, librosa
warnings.filterwarnings('ignore')
for p in sys.argv[1:]:
    y, sr = librosa.load(p, sr=22050, mono=True)
    env = librosa.feature.rms(y=y, frame_length=512, hop_length=128)[0]
    db = 20 * np.log10(env + 1e-9)
    on = librosa.onset.onset_detect(y=y, sr=sr, hop_length=128, backtrack=True, units='frames', delta=0.12)
    t = librosa.frames_to_time(on, sr=sr, hop_length=128)
    out = []
    for f, tt in zip(on, t):
        seg = db[f:f + 200]
        pk = seg[:40].max(); k = np.argmax(seg[:40]); fim = np.argmax(seg[k:] < pk - 20) if (seg[k:] < pk - 20).any() else len(seg) - k
        out.append(f'{tt:.2f}({pk:.0f}dB,{(fim) * 128 / sr:.2f}s)')
    print(f'{p.split("/")[-1]:22s} pico {db.max():.0f} dB | ' + ' '.join(out[:24]) + (' …' if len(out) > 24 else ''))
