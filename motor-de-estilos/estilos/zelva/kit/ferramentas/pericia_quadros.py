#!/usr/bin/env python3
"""Perícia quadro a quadro do short vertical de referência (24 q/s), em fluxo, sem pular nenhum quadro.

Lê o vídeo por um cano do ffmpeg reduzido a 540x960 e escreve em PASTA/:
  quadros.csv   uma linha por quadro:
                luz (média, p5, p50, p95), saturação, calor (R-B), contraste,
                nitidez no centro e nas bordas (variância do laplaciano), grão (desvio do passa-alta em áreas lisas),
                diferença para o quadro anterior (média abs, 0-255), distância de histograma de cor,
                movimento global por fluxo óptico ajustado a uma similaridade: dx, dy (px a 1080 de largura),
                escala (%/quadro), rotação (graus/quadro), resíduo local (o que se mexe fora da câmera),
                fração de pixels quase parados (< 0,3 px), legenda presente (máscara amarela na faixa de baixo)
  resumo.json   médias gerais

Uso: python3 -I pericia_quadros.py VIDEO PASTA
"""
import csv
import json
import os
import subprocess
import sys

import cv2
import numpy as np

W, H = 540, 960
FW, FH = 270, 480          # fluxo óptico em meia resolução
ESC = 1080 / FW            # px do fluxo -> px a 1080 de largura


def qps(video):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", video],
                       capture_output=True, text=True).stdout.strip().split("/")
    return float(r[0]) / float(r[1] if len(r) > 1 else 1)


def main():
    video, pasta = sys.argv[1], sys.argv[2]
    os.makedirs(pasta, exist_ok=True)
    fps = qps(video)
    cmd = ["ffmpeg", "-v", "error", "-i", video, "-an", "-vf", f"scale={W}:{H}:flags=area", "-pix_fmt", "bgr24", "-f", "rawvideo", "-"]
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE, bufsize=W * H * 3 * 4)
    out = open(os.path.join(pasta, "quadros.csv"), "w", newline="")
    wr = csv.writer(out)
    wr.writerow(["q", "t", "luz", "p5", "p50", "p95", "sat", "calor", "contraste", "nit_centro", "nit_borda", "grao",
                 "dif", "hist", "dx", "dy", "escala_pct", "rot_grau", "residuo", "parado_frac", "legenda", "fonte_mov", "orb_inl"])
    # 2º estimador (ORB + RANSAC em resolução 540): o fluxo denso perde o alvo em cena escura/chapada, em borrão e
    # em mudança de escala rápida e marca ~0 com a câmera voando. Máscara tira a faixa da legenda (texto parado).
    orb = cv2.ORB_create(1500, fastThreshold=10)
    bf = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True)
    mask_orb = np.full((H, W), 255, np.uint8)
    mask_orb[int(H * 0.68):int(H * 0.92)] = 0
    prev_kd = None
    linhas = []
    do_fluxo = {}
    prev_g, prev_h, prev_small = None, None, None
    n = 0
    ys, xs = np.mgrid[0:FH:6, 0:FW:6]
    pts = np.stack([xs.ravel(), ys.ravel()], 1).astype(np.float32)
    while True:
        buf = p.stdout.read(W * H * 3)
        if len(buf) < W * H * 3:
            break
        fr = np.frombuffer(buf, np.uint8).reshape(H, W, 3)
        hsv = cv2.cvtColor(fr, cv2.COLOR_BGR2HSV)
        g = cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY)
        L = g.astype(np.float32) / 255
        p5, p50, p95 = np.percentile(L, [5, 50, 95])
        sat = hsv[..., 1].mean() / 255
        b, gg, r = [fr[..., i].astype(np.float32).mean() for i in range(3)]
        calor = (r - b) / 255
        lap = cv2.Laplacian(g, cv2.CV_32F)
        cen = lap[H // 4:3 * H // 4, W // 4:3 * W // 4].var()
        borda = np.concatenate([lap[:H // 8].ravel(), lap[-H // 8:].ravel(), lap[:, :W // 8].ravel(), lap[:, -W // 8:].ravel()]).var()
        # grão: passa-alta (imagem - borrão 3x3) só onde a imagem é lisa (gradiente baixo)
        hp = g.astype(np.float32) - cv2.GaussianBlur(g, (0, 0), 1.2).astype(np.float32)
        grad = cv2.GaussianBlur(np.abs(lap), (0, 0), 3)
        liso = grad < np.percentile(grad, 30)
        grao = float(hp[liso].std()) if liso.sum() > 100 else 0.0
        # legenda: amarelo-mostarda saturado (H 20-32 no OpenCV) na faixa 74-86 % da altura
        band = hsv[int(H * 0.74):int(H * 0.86)]
        amar = ((band[..., 0] > 18) & (band[..., 0] < 32) & (band[..., 1] > 170) & (band[..., 2] > 170)).mean()
        small = cv2.resize(fr, (FW, FH), interpolation=cv2.INTER_AREA)
        sg = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY)
        hist = cv2.calcHist([small], [0, 1, 2], None, [8, 8, 8], [0, 256] * 3).ravel()
        hist /= hist.sum() + 1e-9
        kd = orb.detectAndCompute(g, mask_orb)
        fonte, oinl = "F", 0
        if prev_g is None:
            dif = hst = dx = dy = es = rot = res = parado = 0.0
        else:
            dif = float(np.abs(sg.astype(np.int16) - prev_g.astype(np.int16)).mean())
            hst = float(0.5 * np.abs(hist - prev_h).sum())
            fl = cv2.calcOpticalFlowFarneback(prev_g, sg, None, 0.5, 4, 21, 3, 5, 1.1, 0)
            v = fl[::6, ::6].reshape(-1, 2)
            dst = pts + v
            M, inl = cv2.estimateAffinePartial2D(pts, dst, method=cv2.RANSAC, ransacReprojThreshold=1.5)
            if M is None:
                dx = dy = es = rot = 0.0
                res = float(np.linalg.norm(v, axis=1).mean())
            else:
                s = float(np.hypot(M[0, 0], M[1, 0]))
                rot = float(np.degrees(np.arctan2(M[1, 0], M[0, 0])))
                # deslocamento medido no centro do quadro
                cx, cy = FW / 2, FH / 2
                ncx = M[0, 0] * cx + M[0, 1] * cy + M[0, 2]
                ncy = M[1, 0] * cx + M[1, 1] * cy + M[1, 2]
                dx, dy = float((ncx - cx) * ESC), float((ncy - cy) * ESC)
                es = (s - 1) * 100
                pred = pts @ M[:, :2].T + M[:, 2]
                res = float(np.linalg.norm(dst - pred, axis=1).mean() * ESC)
            parado = float((np.linalg.norm(v, axis=1) < 0.3 / ESC * 4).mean())
            vF = np.hypot(dx, dy) + abs(es) * 5.4 + abs(rot) * 9.4
            # ORB: usado quando o fluxo diz "quase parado" mas a imagem mudou, ou quando o fluxo não achou transformação
            (k0, d0), (k1, d1) = prev_kd, kd
            # gatilho: o fluxo é grande mas não cabe numa transformação rígida (resíduo alto) e o ajuste diz "quase parado"
            # = rastreador perdido (borrão, cena chapada, voo 3D). Objeto que cresce sozinho (bolha, fumaça) tem resíduo baixo.
            if (vF < 4 and res > 8.0) or M is None:
                if d0 is not None and d1 is not None and len(k0) > 30 and len(k1) > 30:
                    mt = bf.match(d0, d1)
                    if len(mt) >= 30:
                        p0 = np.float32([k0[m.queryIdx].pt for m in mt])
                        p1 = np.float32([k1[m.trainIdx].pt for m in mt])
                        Mo, io = cv2.estimateAffinePartial2D(p0, p1, method=cv2.RANSAC, ransacReprojThreshold=3)
                        if Mo is not None:
                            oinl = int(io.sum())
                            pin = p1[io.ravel() > 0]
                            espalho = (np.ptp(np.percentile(pin[:, 0], [10, 90])) / W, np.ptp(np.percentile(pin[:, 1], [10, 90])) / H) if len(pin) else (0, 0)
                            # pontos concordantes espalhados pelo quadro (fundo), não juntos num personagem que se mexe
                            so_ = float(np.hypot(Mo[0, 0], Mo[1, 0]))
                            # zoom/dolly forte: os pontos que sobram ficam perto do centro, então o espalho exigido é menor
                            lim = (0.20, 0.12) if abs(so_ - 1) > 0.03 else (0.35, 0.22)
                            if oinl >= 25 and oinl / len(mt) >= 0.35 and espalho[0] >= lim[0] and espalho[1] >= lim[1]:
                                so = float(np.hypot(Mo[0, 0], Mo[1, 0]))
                                cxo, cyo = W / 2, H / 2
                                ncx = Mo[0, 0] * cxo + Mo[0, 1] * cyo + Mo[0, 2]
                                ncy = Mo[1, 0] * cxo + Mo[1, 1] * cyo + Mo[1, 2]
                                ox, oy = (ncx - cxo) * 1080 / W, (ncy - cyo) * 1080 / W
                                oes, orot = (so - 1) * 100, float(np.degrees(np.arctan2(Mo[1, 0], Mo[0, 0])))
                                vO = np.hypot(ox, oy) + abs(oes) * 5.4 + abs(orot) * 9.4
                                if vO > max(4.0, 2 * vF):
                                    do_fluxo[n] = (dx, dy, es, rot)
                                    dx, dy, es, rot, fonte = float(ox), float(oy), float(oes), orot, "O"
        linhas.append([n, round(n / fps, 4), round(float(L.mean()), 4), round(p5, 4), round(p50, 4), round(p95, 4), round(sat, 4),
                     round(calor, 4), round(float(L.std()), 4), round(float(cen), 1), round(float(borda), 1), round(grao, 3),
                     round(dif, 3), round(hst, 4), round(dx, 3), round(dy, 3), round(es, 4), round(rot, 4), round(res, 3),
                     round(parado, 4), round(float(amar), 5), fonte, oinl])
        prev_g, prev_h, prev_kd = sg, hist, kd
        n += 1
        if n % 240 == 0:
            print(f"  {n} quadros", flush=True)
    # ORB isolado: troca de 1 quadro só, cercada de quadros calmos pelo fluxo, é suspeita (personagem, não câmera): desfaz
    vel = lambda r: np.hypot(r[14], r[15]) + abs(r[16]) * 5.4 + abs(r[17]) * 9.4
    for i, r in enumerate(linhas):
        if r[21] == "O":
            viz = [linhas[j] for j in (i - 1, i + 1) if 0 <= j < len(linhas)]
            if not any(x[21] == "O" or vel(x) > 4 for x in viz):
                r[14], r[15], r[16], r[17] = [round(x, 4) for x in do_fluxo.get(r[0], (0.0, 0.0, 0.0, 0.0))]
                r[21] = "O?"
    for r in linhas:
        wr.writerow(r)
    out.close()
    p.wait()
    print("quadros:", n)


if __name__ == "__main__":
    main()
