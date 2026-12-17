#!/usr/bin/env python3
"""Perícia da IMAGEM em 4K: traço, cor, luz/sombra, grão, foco e vinheta, num par de quadros do meio de cada tomada.

Para cada par (Tnn_qAAAA.png e o quadro seguinte) mede, com tudo convertido para a escala de 1080 de largura:
  traço   : máscara de nanquim (pixel escuro e mais escuro que a vizinhança), espessura = 2 x distância ao fundo
            no esqueleto (mediana, p25, p75, p90), cor mediana do miolo do traço (RGB) e cobertura (% da tela)
  paleta  : 8 cores por k-means (proporção), em hex
  luz x sombra: entre os pixels que não são traço, o 15 % mais claro e o 15 % mais escuro de cada matiz;
            mede a cor média e a razão sombra/luz por canal (R, G, B) — mostra para onde a sombra puxa
  grão    : desvio do passa-alta em áreas lisas (espacial) e a diferença do mesmo trecho liso entre os dois quadros
            (temporal: grão animado ou fixo)
  foco    : fração da tela nítida (variância do laplaciano por bloco de 64 px acima de um limiar) e nitidez
            do bloco mais nítido / mediana dos blocos (profundidade de campo)
  vinheta : luz dos cantos / luz do centro
Escreve dados/imagem.json e pranchas/paletas.jpg

Uso: python3 -I pericia_imagem.py PASTA_PNG PASTA_ANALISE
"""
import glob
import json
import os
import sys

import cv2
import numpy as np


def hexc(c):
    return "#%02X%02X%02X" % tuple(int(x) for x in c)


def main():
    src, base = sys.argv[1], sys.argv[2]
    arqs = sorted(glob.glob(os.path.join(src, "T*_q*.png")))
    pares = {}
    for a in arqs:
        k = os.path.basename(a).split("_")[0]
        pares.setdefault(k, []).append(a)
    out = []
    pal_img = []
    for k, (a, b) in sorted(pares.items()):
        im = cv2.imread(a)
        im2 = cv2.imread(b)
        H, W = im.shape[:2]
        f = 1080 / W
        g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
        hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)
        # --- traço: escuro absoluto e bem mais escuro que a média local
        loc = cv2.GaussianBlur(g, (0, 0), 12)
        ink = ((g < 70) & (g.astype(int) < loc.astype(int) - 25)).astype(np.uint8)
        ink = cv2.morphologyEx(ink, cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))
        dist = cv2.distanceTransform(ink, cv2.DIST_L2, 5)
        # esqueleto aproximado: máximos locais da distância
        mx = cv2.dilate(dist, np.ones((3, 3), np.uint8))
        esq = (dist > 0.9) & (dist >= mx - 1e-3)
        larg = 2 * dist[esq] * f
        larg = larg[larg < 40]
        nucleo = (dist >= 2)
        cor_traco = np.median(im[nucleo][:, ::-1], axis=0) if nucleo.sum() > 50 else np.array([0, 0, 0])
        # --- paleta
        sm = cv2.resize(im, (270, 480), interpolation=cv2.INTER_AREA).reshape(-1, 3).astype(np.float32)
        crit = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 30, 0.5)
        _, lab, cen = cv2.kmeans(sm, 8, None, crit, 3, cv2.KMEANS_PP_CENTERS)
        cont = np.bincount(lab.ravel(), minlength=8) / len(lab)
        ordem = np.argsort(-cont)
        paleta = [{"hex": hexc(cen[i][::-1]), "frac": round(float(cont[i]), 3)} for i in ordem]
        pal_img.append((k, paleta))
        # --- luz x sombra por matiz (sem traço, saturação > 0.15)
        nao = (ink == 0) & (hsv[..., 1] > 38)
        hue = hsv[..., 0][nao].astype(int)
        val = hsv[..., 2][nao].astype(int)
        rgb = im[nao][:, ::-1].astype(float)
        pares_ls = []
        for h0 in range(0, 180, 15):
            m = (hue >= h0) & (hue < h0 + 15)
            if m.sum() < 4000:
                continue
            v = val[m]
            lo, hi = np.percentile(v, 15), np.percentile(v, 85)
            if hi - lo < 25:
                continue
            cl = rgb[m][v >= hi].mean(0)
            cs = rgb[m][v <= lo].mean(0)
            pares_ls.append({"matiz_graus": h0 * 2, "frac": round(float(m.mean()), 3), "luz": [int(x) for x in cl], "sombra": [int(x) for x in cs],
                             "razao_RGB": [round(float(s / max(l, 1)), 2) for s, l in zip(cs, cl)]})
        # --- grão espacial e temporal
        hp = g.astype(np.float32) - cv2.GaussianBlur(g, (0, 0), 1.5).astype(np.float32)
        grad = cv2.GaussianBlur(np.abs(cv2.Laplacian(cv2.GaussianBlur(g, (0, 0), 3), cv2.CV_32F)), (0, 0), 6)
        liso = grad < np.percentile(grad, 25)
        grao = float(hp[liso].std())
        g2 = cv2.cvtColor(im2, cv2.COLOR_BGR2GRAY)
        hp2 = g2.astype(np.float32) - cv2.GaussianBlur(g2, (0, 0), 1.5).astype(np.float32)
        corr_t = float(np.corrcoef(hp[liso][::7], hp2[liso][::7])[0, 1])
        # --- foco por blocos
        lapv = []
        B = 64
        for y in range(0, H - B, B):
            for x in range(0, W - B, B):
                lapv.append(cv2.Laplacian(g[y:y + B, x:x + B], cv2.CV_32F).var())
        lapv = np.array(lapv)
        nitida = float((lapv > 150).mean())
        dof = float(np.percentile(lapv, 98) / max(np.median(lapv), 1))
        # --- vinheta
        c = g[H // 3:2 * H // 3, W // 3:2 * W // 3].mean()
        cantos = np.mean([g[:H // 8, :W // 6].mean(), g[:H // 8, -W // 6:].mean(), g[-H // 8:, :W // 6].mean(), g[-H // 8:, -W // 6:].mean()])
        out.append({"tomada": k, "arquivo": os.path.basename(a),
                    "traco": {"cobertura_pct": round(float(ink.mean() * 100), 2),
                              "largura_px1080": {"p25": round(float(np.percentile(larg, 25)), 2), "mediana": round(float(np.median(larg)), 2),
                                                 "p75": round(float(np.percentile(larg, 75)), 2), "p90": round(float(np.percentile(larg, 90)), 2)} if len(larg) else None,
                              "cor": hexc(cor_traco)},
                    "paleta": paleta, "luz_sombra": pares_ls,
                    "grao": {"espacial_dp": round(grao, 2), "correlacao_entre_quadros": round(corr_t, 3)},
                    "foco": {"frac_nitida": round(nitida, 3), "contraste_nitidez": round(dof, 1)},
                    "vinheta_cantos_sobre_centro": round(float(cantos / max(c, 1)), 3)})
        print(k, out[-1]["traco"], out[-1]["grao"], out[-1]["foco"], out[-1]["vinheta_cantos_sobre_centro"], flush=True)
    json.dump(out, open(os.path.join(base, "dados", "imagem.json"), "w"), ensure_ascii=False, indent=1)
    # prancha de paletas
    from PIL import Image, ImageDraw, ImageFont
    fnt = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 13)
    Wd = 900
    img = Image.new("RGB", (Wd, 26 * len(pal_img) + 10), (250, 250, 250))
    d = ImageDraw.Draw(img)
    for r, (k, p) in enumerate(pal_img):
        y = 5 + r * 26
        d.text((5, y + 5), k, fill=(0, 0, 0), font=fnt)
        x = 50
        for c in p:
            w = int(c["frac"] * (Wd - 60))
            d.rectangle((x, y, x + w, y + 22), fill=c["hex"])
            if w > 60:
                d.text((x + 3, y + 5), c["hex"], fill=(255, 255, 255) if sum(int(c["hex"][i:i + 2], 16) for i in (1, 3, 5)) < 380 else (0, 0, 0), font=fnt)
            x += w
    img.save(os.path.join(base, "pranchas", "paletas.jpg"), quality=90)


if __name__ == "__main__":
    main()
