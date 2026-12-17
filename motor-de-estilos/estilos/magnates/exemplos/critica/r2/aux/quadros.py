# utilitário: lê quadros da referência e da réplica (1920x1080 RGB) por número de quadro, a 25 fps
import subprocess, numpy as np, os
import os
BASE = os.environ.get("BASE", ".")  # pasta do projeto
REF = BASE + "/referencias/videos/51fWzJ-A5w4.mp4"
REP = BASE + "/piloto/magnates-teste-15s/out/teste-15s-v2-com-som.mp4"
W, H = 1920, 1080
def ler(video, q0, n=1):
    t = q0 / 25.0
    cmd = ["ffmpeg", "-v", "error", "-ss", f"{max(0,t-1):.3f}", "-i", video, "-ss", f"{min(t,1):.3f}",
           "-frames:v", str(n), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
    buf = subprocess.run(cmd, capture_output=True).stdout
    k = len(buf) // (W * H * 3)
    return np.frombuffer(buf[:k * W * H * 3], np.uint8).reshape(k, H, W, 3)
def hexc(c):
    c = np.clip(np.round(c), 0, 255).astype(int); return "#%02x%02x%02x" % tuple(c)
