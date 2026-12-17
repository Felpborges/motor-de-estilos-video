"""F0 mediana (pyin) de cada arquivo de voz. uso: python3 f0.py arq1 arq2 ..."""
import sys, warnings, numpy as np, librosa
warnings.filterwarnings('ignore')
for p in sys.argv[1:]:
    y, sr = librosa.load(p, sr=16000, mono=True)
    f0, vf, _ = librosa.pyin(y, fmin=60, fmax=400, sr=sr, frame_length=1024)
    f = f0[vf & ~np.isnan(f0)]
    print(f'{p.split("/")[-1]:28s} F0 mediana {np.median(f):6.1f} Hz  p10-p90 {np.percentile(f,10):5.0f}-{np.percentile(f,90):5.0f}  dur {len(y)/sr:5.1f}s' if len(f) else f'{p} sem voz')
