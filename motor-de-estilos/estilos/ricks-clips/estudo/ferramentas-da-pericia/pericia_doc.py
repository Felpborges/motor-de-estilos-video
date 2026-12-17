#!/usr/bin/env python3
"""Perícia quadro a quadro de um documentário 16:9 LONGO (ex.: 78 min), em fluxo, sem carregar o vídeo na RAM.

Lê TODOS os quadros (nenhum é pulado) por um cano do ffmpeg já reduzido a 480x270 e escreve em PASTA/:
  metricas.csv     uma linha por quadro: luz, contraste, saturação, cor, vinheta, nitidez, tarja preta, grão,
                   diferença para o anterior e movimento global (zoom, x, y, rotação) por fluxo óptico
  cortes.json      cortes secos, transições graduais (fusão/escurecimento), flashes, e a lista de planos
  denso/           pranchas com TODOS os quadros dos primeiros --denso segundos (8x8 por prancha, numerados)

Uso: python3 -I pericia_doc.py VIDEO.mp4 PASTA [--denso 180] [--ate SEGUNDOS]
Memória: ~200 MB. Tempo: ~1/6 da duração do vídeo num M-series.
"""
import argparse
import csv
import json
import math
import os
import subprocess

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H = 480, 270
TW, TH = 240, 135
COLS, ROWS = 8, 8


def fonte(n):
    for p in ("/System/Library/Fonts/Helvetica.ttc", "/Library/Fonts/Arial.ttf", "C:/Windows/Fonts/arial.ttf"):
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, n)
            except Exception:
                pass
    return ImageFont.load_default()


def prancha(celulas, pasta, idx, fps, f):
    im = Image.new("RGB", (COLS * TW, ROWS * TH), (15, 15, 15))
    d = ImageDraw.Draw(im)
    for i, (n, th, corte) in enumerate(celulas):
        x, y = (i % COLS) * TW, (i // COLS) * TH
        im.paste(th, (x, y))
        lab = f"{n} · {n / fps:.2f}s"
        w = d.textlength(lab, font=f)
        d.rectangle([x, y, x + w + 6, y + 17], fill=(200, 0, 0) if corte else (0, 0, 0))
        d.text((x + 3, y + 1), lab, fill=(255, 255, 255), font=f)
        if corte:
            d.rectangle([x, y, x + TW - 1, y + TH - 1], outline=(255, 40, 40), width=3)
    a, b = celulas[0][0], celulas[-1][0]
    im.save(os.path.join(pasta, f"denso_{idx:03d}_f{a:06d}-f{b:06d}.jpg"), quality=86)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("pasta")
    ap.add_argument("--denso", type=float, default=180.0)
    ap.add_argument("--ate", type=float, default=0.0)
    a = ap.parse_args()
    os.makedirs(os.path.join(a.pasta, "denso"), exist_ok=True)

    pr = json.loads(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                                    "stream=r_frame_rate,nb_frames:format=duration", "-of", "json", a.video],
                                   capture_output=True, text=True).stdout)
    num, den = pr["streams"][0]["r_frame_rate"].split("/")
    fps = float(num) / float(den)
    cmd = ["ffmpeg", "-v", "error", "-threads", "4", "-i", a.video]
    if a.ate:
        cmd += ["-t", str(a.ate)]
    cmd += ["-vf", f"scale={W}:{H}:flags=area", "-pix_fmt", "bgr24", "-f", "rawvideo", "-"]
    proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, bufsize=W * H * 3 * 4)

    f = fonte(13)
    denso_max = int(a.denso * fps)
    cel, pidx = [], 0
    csvf = open(os.path.join(a.pasta, "metricas.csv"), "w", newline="")
    wr = csv.writer(csvf)
    wr.writerow("frame t luma contraste p5 p95 saturacao r g b calor tinta luma_centro luma_borda "
                "nitidez_centro nitidez_borda tarja_sup tarja_inf grao mad hist_diff zoom tx ty rot inliers".split())
    prev_g = prev_h = None
    serie = []  # (mad, hdiff, luma, inliers) para a detecção de transições
    n = 0
    cy0, cy1, cx0, cx1 = int(H * .3), int(H * .7), int(W * .3), int(W * .7)
    bw = int(W * .08)
    mask_borda = np.zeros((H, W), bool)
    mask_borda[:bw // 2 + 6, :] = True
    mask_borda[-(bw // 2 + 6):, :] = True
    mask_borda[:, :bw] = True
    mask_borda[:, -bw:] = True
    while True:
        buf = proc.stdout.read(W * H * 3)
        if len(buf) < W * H * 3:
            break
        fr = np.frombuffer(buf, np.uint8).reshape(H, W, 3)
        g = cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY)
        hsv = cv2.cvtColor(fr, cv2.COLOR_BGR2HSV)
        lab = cv2.cvtColor(fr, cv2.COLOR_BGR2LAB)
        gf = g.astype(np.float32)
        luma = gf.mean() / 255
        contr = gf.std() / 255
        p5, p95 = np.percentile(g, [5, 95]) / 255
        sat = hsv[..., 1].mean() / 255
        b_, g_, r_ = (fr.reshape(-1, 3).mean(0) / 255).tolist()
        calor = float(lab[..., 2].mean()) - 128
        tinta = float(lab[..., 1].mean()) - 128
        lc = gf[cy0:cy1, cx0:cx1].mean() / 255
        lb = gf[mask_borda].mean() / 255
        lap = cv2.Laplacian(g, cv2.CV_32F)
        nc = float(lap[cy0:cy1, cx0:cx1].var())
        nb = float(lap[mask_borda].var())
        rowm = gf.mean(1)
        tsup = int(np.argmax(rowm > 10)) if (rowm > 10).any() else H
        tinf = int(np.argmax(rowm[::-1] > 10)) if (rowm > 10).any() else H
        # grão: desvio do resíduo de alta frequência nas áreas lisas (gradiente baixo)
        blur = cv2.GaussianBlur(gf, (0, 0), 1.2)
        res = gf - blur
        gx = cv2.Sobel(blur, cv2.CV_32F, 1, 0)
        gy = cv2.Sobel(blur, cv2.CV_32F, 0, 1)
        liso = (np.abs(gx) + np.abs(gy)) < 6
        grao = float(res[liso].std()) if liso.sum() > 500 else -1.0
        hist = cv2.calcHist([hsv], [0, 1, 2], None, [12, 6, 6], [0, 180, 0, 256, 0, 256])
        cv2.normalize(hist, hist)
        mad = hd = 0.0
        zoom, tx, ty, rot, inl = 1.0, 0.0, 0.0, 0.0, 0
        corte = False
        if prev_g is not None:
            mad = float(np.abs(gf - prev_g).mean()) / 255
            hd = float(cv2.compareHist(prev_h, hist, cv2.HISTCMP_BHATTACHARYYA))
            pts = cv2.goodFeaturesToTrack(prev_g.astype(np.uint8), 300, 0.01, 6)
            if pts is not None and len(pts) >= 12:
                nx_, st, _ = cv2.calcOpticalFlowPyrLK(prev_g.astype(np.uint8), g, pts, None, winSize=(21, 21),
                                                      maxLevel=3)
                ok = st.ravel() == 1
                if ok.sum() >= 12:
                    M, il = cv2.estimateAffinePartial2D(pts[ok], nx_[ok], method=cv2.RANSAC, ransacReprojThreshold=1.5)
                    if M is not None:
                        zoom = math.hypot(M[0, 0], M[1, 0])
                        rot = math.degrees(math.atan2(M[1, 0], M[0, 0]))
                        cx, cy = W / 2, H / 2
                        tx = (M[0, 0] * cx + M[0, 1] * cy + M[0, 2] - cx) / W
                        ty = (M[1, 0] * cx + M[1, 1] * cy + M[1, 2] - cy) / H
                        inl = int(il.sum()) if il is not None else 0
            corte = hd > 0.40 and mad > 0.06
        serie.append((mad, hd, luma, inl, corte))
        wr.writerow([n, round(n / fps, 3), round(luma, 4), round(contr, 4), round(float(p5), 3), round(float(p95), 3),
                     round(sat, 4), round(r_, 4), round(g_, 4), round(b_, 4), round(calor, 2), round(tinta, 2),
                     round(lc, 4), round(lb, 4), round(nc, 1), round(nb, 1), tsup, tinf, round(grao, 3),
                     round(mad, 5), round(hd, 4), round(zoom, 5), round(tx, 5), round(ty, 5), round(rot, 4), inl])
        if n < denso_max:
            th = Image.fromarray(cv2.cvtColor(cv2.resize(fr, (TW, TH), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2RGB))
            cel.append((n, th, corte))
            if len(cel) == COLS * ROWS:
                prancha(cel, os.path.join(a.pasta, "denso"), pidx, fps, f)
                pidx += 1
                cel = []
        elif cel:
            prancha(cel, os.path.join(a.pasta, "denso"), pidx, fps, f)
            pidx += 1
            cel = []
        prev_g, prev_h = gf, hist
        n += 1
        if n % 5000 == 0:
            print(f"{n} quadros ({n / fps / 60:.1f} min)", flush=True)
    if cel:
        prancha(cel, os.path.join(a.pasta, "denso"), pidx, fps, f)
    proc.wait()
    csvf.close()

    # ---- transições ----
    mads = np.array([s[0] for s in serie])
    lum = np.array([s[2] for s in serie])
    cortes = [i for i, s in enumerate(serie) if s[4]]
    # fusões: trechos de 4 a 40 quadros com mudança moderada contínua, sem corte seco no meio e com poucos pontos rastreados
    grad = []
    i = 1
    while i < len(serie):
        if 0.012 < mads[i] and serie[i][3] < 60 and not serie[i][4]:
            j = i
            while j < len(serie) and mads[j] > 0.008 and not serie[j][4] and serie[j][3] < 90:
                j += 1
            if 4 <= j - i <= 40:
                grad.append({"ini": i, "fim": j - 1, "quadros": j - i})
            i = j + 1
        else:
            i += 1
    pretos = [i for i in range(len(lum)) if lum[i] < 0.02]
    flashes = [i for i in range(1, len(lum) - 1) if lum[i] - max(lum[i - 1], lum[i + 1]) > 0.18]
    bordas = [0] + cortes + [len(serie)]
    planos = []
    rows = list(csv.reader(open(os.path.join(a.pasta, "metricas.csv"))))[1:]
    for k in range(len(bordas) - 1):
        a0, b0 = bordas[k], bordas[k + 1] - 1
        if b0 < a0:
            continue
        seg = rows[a0:b0 + 1]
        z = float(np.prod([float(r[21]) for r in seg[1:]])) if len(seg) > 1 else 1.0
        planos.append({"plano": len(planos) + 1, "f_ini": a0, "f_fim": b0, "quadros": b0 - a0 + 1,
                       "t_ini": round(a0 / fps, 3), "dur_s": round((b0 - a0 + 1) / fps, 3),
                       "zoom_acum": round(z, 4),
                       "pan_x": round(sum(float(r[22]) for r in seg[1:]), 4),
                       "pan_y": round(sum(float(r[23]) for r in seg[1:]), 4),
                       "rot": round(sum(float(r[24]) for r in seg[1:]), 3),
                       "luma": round(float(np.mean([float(r[2]) for r in seg])), 3),
                       "sat": round(float(np.mean([float(r[6]) for r in seg])), 3),
                       "calor": round(float(np.mean([float(r[10]) for r in seg])), 2),
                       "vinheta": round(float(np.mean([float(r[12]) - float(r[13]) for r in seg])), 3),
                       "grao": round(float(np.median([float(r[18]) for r in seg])), 3),
                       "mad_med": round(float(np.mean([float(r[19]) for r in seg])), 5)})
    json.dump({"fps": fps, "quadros": len(serie), "cortes": cortes, "graduais": grad, "pretos": len(pretos),
               "flashes": flashes, "planos": planos},
              open(os.path.join(a.pasta, "cortes.json"), "w"), indent=1)
    d = np.array([p["dur_s"] for p in planos])
    print(f"{len(serie)} quadros · {len(planos)} planos · duração média {d.mean():.2f}s · mediana {np.median(d):.2f}s"
          f" · {len(grad)} trechos graduais · {len(flashes)} flashes · {len(pretos)} quadros pretos")


if __name__ == "__main__":
    main()
