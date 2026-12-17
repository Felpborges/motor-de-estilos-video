#!/usr/bin/env python3
"""Perícia quadro a quadro de um vídeo de referência.

Lê TODOS os quadros (nenhum é pulado) e escreve:
  <out>/pranchas/prancha_NNN_fAAAA-fBBBB.jpg   60 quadros consecutivos por imagem (10 x 6), numerados
  <out>/metricas.csv                           uma linha por quadro: luz, contraste, saturação, cor,
                                               diferença para o quadro anterior e movimento global
                                               (zoom, deslocamento x/y, rotação) estimado por fluxo óptico
  <out>/cortes.json                            cortes secos detectados e a lista de planos
  <out>/planos/plano_NN_fMEIO.jpg              um quadro em tamanho cheio do meio de cada plano

Uso: python3 -I pericia_frames.py VIDEO.mp4 PASTA_DE_SAIDA
"""
import csv
import json
import math
import os
import sys

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

COLS, ROWS = 10, 6
CW, CH = 216, 384
PER = COLS * ROWS


def font(size):
    for p in ("/System/Library/Fonts/Helvetica.ttc", "/Library/Fonts/Arial.ttf",
              "C:/Windows/Fonts/arial.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"):
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()


def flush(sheet_cells, first, out_dir, idx, fnt):
    sheet = Image.new("RGB", (COLS * CW, ROWS * CH), (20, 20, 20))
    d = ImageDraw.Draw(sheet)
    for i, (fno, im, cut) in enumerate(sheet_cells):
        x, y = (i % COLS) * CW, (i // COLS) * CH
        sheet.paste(im, (x, y))
        lab = str(fno)
        w = d.textlength(lab, font=fnt)
        d.rectangle([x, y, x + w + 8, y + 26], fill=(200, 0, 0) if cut else (0, 0, 0))
        d.text((x + 4, y + 2), lab, fill=(255, 255, 255), font=fnt)
        if cut:
            d.rectangle([x, y, x + CW - 1, y + CH - 1], outline=(255, 40, 40), width=4)
    last = sheet_cells[-1][0]
    sheet.save(os.path.join(out_dir, f"prancha_{idx:03d}_f{first:04d}-f{last:04d}.jpg"), quality=88)


def main():
    video, out = sys.argv[1], sys.argv[2]
    os.makedirs(os.path.join(out, "pranchas"), exist_ok=True)
    os.makedirs(os.path.join(out, "planos"), exist_ok=True)
    cap = cv2.VideoCapture(video)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    fnt = font(20)
    rows, cells = [], []
    prev_small = prev_gray = prev_hist = None
    n = 0
    sheet_idx = 0
    cuts = [0]
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        small = cv2.resize(frame, (270, 480), interpolation=cv2.INTER_AREA)
        gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY)
        hsv = cv2.cvtColor(small, cv2.COLOR_BGR2HSV)
        lab = cv2.cvtColor(small, cv2.COLOR_BGR2LAB).astype(np.float32)
        luma = float(gray.mean()) / 255
        contrast = float(gray.std()) / 255
        p5, p95 = np.percentile(gray, [5, 95]) / 255
        sat = float(hsv[..., 1].mean()) / 255
        b, g, r = [float(c) / 255 for c in small.reshape(-1, 3).mean(0)]
        warm = float((lab[..., 2].mean() - 128))  # >0 amarelado, <0 azulado
        # nitidez centro x borda (profundidade de campo / vinheta)
        lap = cv2.Laplacian(gray, cv2.CV_32F)
        c = lap[160:320, 68:202].var()
        e = (lap[:80].var() + lap[-80:].var()) / 2
        edge_luma = float(np.concatenate([gray[:, :20].ravel(), gray[:, -20:].ravel()]).mean()) / 255
        centre_luma = float(gray[160:320, 68:202].mean()) / 255
        hist = cv2.calcHist([hsv], [0, 1, 2], None, [12, 6, 6], [0, 180, 0, 256, 0, 256])
        cv2.normalize(hist, hist)
        mad = hdiff = 0.0
        zoom, tx, ty, rot, inl = 1.0, 0.0, 0.0, 0.0, 0
        cut = False
        if prev_small is not None:
            mad = float(np.abs(gray.astype(np.int16) - prev_gray.astype(np.int16)).mean()) / 255
            hdiff = float(cv2.compareHist(prev_hist, hist, cv2.HISTCMP_BHATTACHARYYA))
            pts = cv2.goodFeaturesToTrack(prev_gray, 300, 0.01, 6)
            if pts is not None and len(pts) >= 12:
                nxt, st, _ = cv2.calcOpticalFlowPyrLK(prev_gray, gray, pts, None, winSize=(21, 21), maxLevel=3)
                good = st.ravel() == 1
                if good.sum() >= 12:
                    M, inliers = cv2.estimateAffinePartial2D(pts[good], nxt[good], method=cv2.RANSAC,
                                                             ransacReprojThreshold=2.0)
                    if M is not None:
                        zoom = math.hypot(M[0, 0], M[1, 0])
                        rot = math.degrees(math.atan2(M[1, 0], M[0, 0]))
                        # deslocamento do centro do quadro, em fração da largura/altura
                        cx, cy = 135, 240
                        nx = M[0, 0] * cx + M[0, 1] * cy + M[0, 2]
                        ny = M[1, 0] * cx + M[1, 1] * cy + M[1, 2]
                        tx, ty = (nx - cx) / 270, (ny - cy) / 480
                        inl = int(inliers.sum()) if inliers is not None else 0
            cut = hdiff > 0.45 and mad > 0.10
        if cut:
            cuts.append(n)
        rows.append([n, round(n / fps, 4), round(luma, 4), round(contrast, 4), round(float(p5), 4),
                     round(float(p95), 4), round(sat, 4), round(r, 4), round(g, 4), round(b, 4), round(warm, 2),
                     round(float(c), 1), round(float(e), 1), round(centre_luma, 4), round(edge_luma, 4),
                     round(mad, 5), round(hdiff, 4), round(zoom, 5), round(tx, 5), round(ty, 5), round(rot, 4),
                     inl, int(cut)])
        cell = Image.fromarray(cv2.cvtColor(cv2.resize(frame, (CW, CH), interpolation=cv2.INTER_AREA),
                                            cv2.COLOR_BGR2RGB))
        cells.append((n, cell, cut))
        if len(cells) == PER:
            flush(cells, cells[0][0], os.path.join(out, "pranchas"), sheet_idx, fnt)
            sheet_idx += 1
            cells = []
        prev_small, prev_gray, prev_hist = small, gray, hist
        n += 1
    if cells:
        flush(cells, cells[0][0], os.path.join(out, "pranchas"), sheet_idx, fnt)
    cap.release()

    with open(os.path.join(out, "metricas.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow("frame t luma contraste p5 p95 saturacao r g b calor nitidez_centro nitidez_borda luma_centro "
                   "luma_borda mad hist_diff zoom tx ty rot inliers corte".split())
        w.writerows(rows)

    shots = []
    bounds = cuts + [n]
    for i in range(len(bounds) - 1):
        a, b = bounds[i], bounds[i + 1] - 1
        seg = rows[a:b + 1]
        zs = [r[17] for r in seg[1:]] or [1.0]
        zcum = float(np.prod(zs))
        txs = float(sum(r[18] for r in seg[1:]))
        tys = float(sum(r[19] for r in seg[1:]))
        shots.append({"plano": i + 1, "f_ini": a, "f_fim": b, "frames": b - a + 1,
                      "t_ini": round(a / fps, 3), "dur_s": round((b - a + 1) / fps, 3),
                      "zoom_acumulado": round(zcum, 4), "pan_x_total": round(txs, 4), "pan_y_total": round(tys, 4),
                      "luma": round(float(np.mean([r[2] for r in seg])), 3),
                      "saturacao": round(float(np.mean([r[6] for r in seg])), 3),
                      "calor": round(float(np.mean([r[10] for r in seg])), 2),
                      "mov_medio": round(float(np.mean([r[15] for r in seg])), 5)})
    json.dump({"fps": fps, "frames": n, "cortes": cuts, "planos": shots},
              open(os.path.join(out, "cortes.json"), "w"), indent=1)

    cap = cv2.VideoCapture(video)
    for s in shots:
        mid = (s["f_ini"] + s["f_fim"]) // 2
        cap.set(cv2.CAP_PROP_POS_FRAMES, mid)
        ok, fr = cap.read()
        if ok:
            cv2.imwrite(os.path.join(out, "planos", f"plano_{s['plano']:02d}_f{mid:04d}.jpg"), fr,
                        [cv2.IMWRITE_JPEG_QUALITY, 90])
    cap.release()
    print(f"{os.path.basename(video)}: {n} quadros, {sheet_idx + (1 if n % PER else 0)} pranchas, {len(shots)} planos")


if __name__ == "__main__":
    main()
