import sys
from faster_whisper import WhisperModel
m = WhisperModel("medium", device="cpu", compute_type="int8")
for p in sys.argv[1:]:
    segs, info = m.transcribe(p, language='pt', beam_size=5, word_timestamps=True)
    ws = [w for s in segs for w in s.words]
    print(f'{p.split("/")[-1]:12s} | ' + " ".join(f'{w.word.strip()}[{w.start:.2f}-{w.end:.2f} p{w.probability:.2f}]' for w in ws))
