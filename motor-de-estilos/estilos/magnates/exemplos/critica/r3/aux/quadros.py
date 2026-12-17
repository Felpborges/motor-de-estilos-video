# utilitário r3: quadros da referência (0–16 s) e da réplica v4 em memmap (1920x1080 RGB, 25 fps)
import numpy as np, os, subprocess
import os
BASE = os.environ.get("BASE", ".")  # pasta do projeto
REF = BASE + "/referencias/videos/51fWzJ-A5w4.mp4"
REP = BASE + "/piloto/magnates-teste-15s/out/teste-15s-v4-com-som.mp4"
TMP = "/private/tmp/claude-501/s/664177156498/scratchpad/r3"
W, H = 1920, 1080
def _dump(video, nome, n):
    p = f"{TMP}/{nome}.u8"
    if not os.path.exists(p):
        cmd = ["ffmpeg", "-v", "error", "-i", video, "-frames:v", str(n), "-f", "rawvideo", "-pix_fmt", "rgb24", p]
        subprocess.run(cmd, check=True)
    k = os.path.getsize(p) // (W * H * 3)
    return np.memmap(p, np.uint8, "r", shape=(k, H, W, 3))
def ref(): return _dump(REF, "ref", 425)
def rep(): return _dump(REP, "rep", 375)
def hexc(c):
    c = np.clip(np.round(c), 0, 255).astype(int); return "#%02x%02x%02x" % tuple(c)
