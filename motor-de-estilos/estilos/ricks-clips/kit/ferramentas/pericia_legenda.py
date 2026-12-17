#!/usr/bin/env python3
"""Mede a legenda queimada: posição, altura do texto, largura, duração de cada cartela, palavras por cartela.
A cartela é achada pela máscara de texto branco puro cercado de contorno preto na faixa central do quadro.
Uso: python3 pericia_legenda.py VIDEO.mp4 DIR"""
import json, os, sys
import cv2, numpy as np
video, d = sys.argv[1], sys.argv[2]
cap = cv2.VideoCapture(video)
rows, prev, n = [], None, 0
Y0, Y1 = 1150, 1500
while True:
    ok, fr = cap.read()
    if not ok:
        break
    band = fr[Y0:Y1]
    white = (band.min(2) > 235).astype(np.uint8)
    dark = (band.max(2) < 45).astype(np.uint8)
    near = cv2.dilate(dark, np.ones((9, 9), np.uint8))
    m = white & near
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    ys, xs = np.where(m > 0)
    if len(xs) > 250:
        x0, x1 = np.percentile(xs, [1, 99]); y0, y1 = np.percentile(ys, [1, 99])
        sig = cv2.resize(m[int(y0):int(y1) + 1, int(x0):int(x1) + 1] * 255, (48, 12)).astype(np.float32) / 255
        rows.append((n, x0, x1, y0 + Y0, y1 + Y0, sig))
    else:
        rows.append((n, None, None, None, None, None))
    n += 1
cards, cur = [], None
for f, x0, x1, y0, y1, sig in rows:
    if sig is None:
        if cur: cards.append(cur); cur = None
        continue
    if cur and abs((x1 - x0) - cur["w"]) < 14 and np.abs(sig - cur["sig"]).mean() < 0.16:
        cur["f1"] = f
    else:
        if cur: cards.append(cur)
        cur = {"f0": f, "f1": f, "w": x1 - x0, "h": y1 - y0, "cx": (x0 + x1) / 2, "cy": (y0 + y1) / 2, "sig": sig}
if cur: cards.append(cur)
cards = [c for c in cards if c["f1"] - c["f0"] >= 1]
words = json.load(open(os.path.join(d, "transcricao.json")))["palavras"]
for c in cards:
    c["palavras"] = [w["p"] for w in words if c["f0"] - 1 <= (w["f_ini"] + w["f_fim"]) / 2 <= c["f1"] + 1]
dur = np.array([c["f1"] - c["f0"] + 1 for c in cards])
npal = np.array([len(c["palavras"]) for c in cards])
chars = np.array([len(" ".join(c["palavras"])) for c in cards])
res = {"cartelas": len(cards), "quadros_com_legenda_pct": round(100 * sum(r[1] is not None for r in rows) / n, 1),
       "dur_quadros_media": round(float(dur.mean()), 1), "dur_quadros_mediana": float(np.median(dur)),
       "dur_min": int(dur.min()), "dur_max": int(dur.max()),
       "palavras_por_cartela_media": round(len(words) / len(cards), 2),
       "dist_palavras_por_cartela": {str(k): int((npal == k).sum()) for k in range(0, 5)},
       "centro_y_px_mediana": float(np.median([c["cy"] for c in cards])),
       "centro_y_pct_da_altura": round(float(np.median([c["cy"] for c in cards])) / 1920 * 100, 1),
       "centro_x_px_mediana": float(np.median([c["cx"] for c in cards])),
       "altura_bloco_px_mediana": float(np.median([c["h"] for c in cards])),
       "largura_px_mediana": float(np.median([c["w"] for c in cards])), "largura_px_max": float(max(c["w"] for c in cards)),
       "largura_max_pct_do_quadro": round(float(max(c["w"] for c in cards)) / 1080 * 100, 1),
       "primeiras_cartelas": [{"f": [c["f0"], c["f1"]], "txt": " ".join(c["palavras"]), "w": int(c["w"])} for c in cards[:14]]}
json.dump(res, open(os.path.join(d, "legenda.json"), "w"), ensure_ascii=False, indent=1)
print(os.path.basename(d.rstrip("/")), json.dumps({k: v for k, v in res.items() if k != "primeiras_cartelas"}, ensure_ascii=False))
print("   ", [(c["f"], c["txt"]) for c in res["primeiras_cartelas"][:9]])
