#!/usr/bin/env python3
"""Separa CORTE de verdade de MOVIMENTO RÁPIDO (chicote, órbita, recua pelo ombro) entre os candidatos do pericia_planos.

O detector de cortes do pericia_planos marca qualquer salto grande de imagem. Num estilo de câmera que viaja, chicotes e
órbitas rápidas dão o mesmo salto. Para cada candidato (quadro i) mede:
  pc        pico da correlação de fase entre i-1 e i (cinza, 256 px de largura, janela de Hann): um conteúdo que só
            DESLIZOU dá pico alto mesmo com deslocamento grande; um corte dá pico baixo
  pc_viz    o maior pico entre i-1 e i+1, i+2 (pega chicote com borrão no quadro i)
  ponte     correlação do quadro i-2 com i+2 depois do melhor deslocamento (continuidade de 2 quadros para cada lado)
  paleta    distância de histograma de cor (8x8x8) entre a média de i-4..i-1 e a de i+1..i+4
  v_antes / v_depois  velocidade de câmera (px/q a 1080) nos 3 quadros antes e depois (quadros.csv)
Classifica: CORTE se a imagem não continua (pc_viz < LIM_PC e ponte < LIM_PONTE) ou se a paleta muda e a câmera estava
calma antes; MOVIMENTO caso contrário. Os limiares foram ajustados com os cortes conferidos a olho no z0
(analise_visual.md §5.2/§5.4) e conferidos nos outros vídeos.

Escreve PASTA_DADOS/cortes_verificados.json e acrescenta "corte_verificado" em cada evento do planos.json.
Uso: python3 -I verificar_cortes.py VIDEO_1080 PASTA_DADOS [--rotulos=q1,q2,...:q3,q4,...]  (cortes:nao-cortes, para calibrar)
"""
import csv
import json
import os
import subprocess
import sys

import cv2
import numpy as np

LIM_PC, LIM_PONTE, LIM_PALETA = 0.10, 0.35, 0.45


def ler(video, q, fps, w=256):
    r = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{max(q, 0) / fps + 0.001:.4f}", "-i", video, "-frames:v", "1",
                        "-vf", f"scale={w}:-2", "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], capture_output=True).stdout
    h = len(r) // (w * 3)
    return np.frombuffer(r[:h * w * 3], np.uint8).reshape(h, w, 3) if h else None


def pico(a, b):
    ga, gb = [cv2.cvtColor(x, cv2.COLOR_BGR2GRAY).astype(np.float32) for x in (a, b)]
    win = cv2.createHanningWindow(ga.shape[::-1], cv2.CV_32F)
    (sx, sy), resp = cv2.phaseCorrelate(ga, gb, win)
    return float(resp), (sx, sy)


def ponte(a, b):
    resp, (sx, sy) = pico(a, b)
    M = np.float32([[1, 0, sx], [0, 1, sy]])
    ga, gb = [cv2.cvtColor(x, cv2.COLOR_BGR2GRAY).astype(np.float32) for x in (a, b)]
    wa = cv2.warpAffine(ga, M, ga.shape[::-1])
    h, w = ga.shape
    m = int(abs(sy)) + 2, int(abs(sx)) + 2
    A, B = wa[m[0]:h - m[0], m[1]:w - m[1]], gb[m[0]:h - m[0], m[1]:w - m[1]]
    if A.size < 500 or A.std() == 0 or B.std() == 0:
        return 0.0
    return float(np.corrcoef(A.ravel(), B.ravel())[0, 1])


def hist(fs):
    h = sum(cv2.calcHist([f], [0, 1, 2], None, [8, 8, 8], [0, 256] * 3).ravel() for f in fs)
    return h / (h.sum() + 1e-9)


def main():
    video, D = sys.argv[1], sys.argv[2]
    rot = [a for a in sys.argv[3:] if a.startswith("--rotulos=")]
    R = list(csv.DictReader(open(os.path.join(D, "quadros.csv"))))
    fps = 1 / float(R[1]["t"])
    v = np.array([np.hypot(float(r["dx"]), float(r["dy"])) + abs(float(r["escala_pct"])) * 5.4 + abs(float(r["rot_grau"])) * 9.4 for r in R])
    P = json.load(open(os.path.join(D, "planos.json")))
    # uma passada só pelo vídeo, guardando as janelas de ±4 quadros em volta de cada candidato (busca por tempo erra 1 quadro)
    quero = {e["q"] + k for e in P["eventos"] for k in range(-4, 5)}
    W = 256
    pr = subprocess.Popen(["ffmpeg", "-v", "error", "-i", video, "-an", "-vf", f"scale={W}:-2", "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], stdout=subprocess.PIPE)
    Hh = None
    guard, n = {}, 0
    r0 = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", video], capture_output=True, text=True).stdout.strip().split(",")
    Hh = int(round(int(r0[1]) * W / int(r0[0]) / 2) * 2)
    while True:
        b = pr.stdout.read(W * Hh * 3)
        if len(b) < W * Hh * 3:
            break
        if n in quero:
            guard[n] = np.frombuffer(b, np.uint8).reshape(Hh, W, 3).copy()
        n += 1
    pr.wait()
    out = []
    for e in P["eventos"]:
        q = e["q"]
        F = {k: guard.get(q + k) for k in range(-4, 5)}
        if any(x is None for x in F.values()):
            continue
        pc, _ = pico(F[-1], F[0])
        pcv = max(pico(F[-1], F[1])[0], pico(F[-1], F[2])[0], pc)
        pt = ponte(F[-2], F[2])
        pal = float(0.5 * np.abs(hist([F[k] for k in range(-4, 0)]) - hist([F[k] for k in range(1, 5)])).sum())
        va, vd = float(np.median(v[max(q - 3, 1):q])), float(np.median(v[q + 1:q + 4]))
        if e["tipo"] == "clarao":
            cls = "clarao"
        elif (pcv < LIM_PC and pt < LIM_PONTE) or (pal > LIM_PALETA and va < 20):
            cls = "corte"
        else:
            cls = "movimento"
        out.append({"q": q, "t": e["t"], "tipo_planos": e["tipo"], "pc": round(pc, 3), "pc_viz": round(pcv, 3), "ponte": round(pt, 3),
                    "paleta": round(pal, 3), "v_antes": round(va, 1), "v_depois": round(vd, 1), "classe": cls})
        e["corte_verificado"] = cls
    json.dump(P, open(os.path.join(D, "planos.json"), "w"), ensure_ascii=False, indent=1)
    cortes = [o["q"] for o in out if o["classe"] == "corte"]
    res = {"candidatos": len(out), "cortes": len(cortes), "movimentos": sum(o["classe"] == "movimento" for o in out),
           "clarões": sum(o["classe"] == "clarao" for o in out), "cortes_q": cortes, "eventos": out}
    if rot:
        a, b = rot[0].split("=", 1)[1].split(":")
        sim, nao = {int(x) for x in a.split(",") if x}, {int(x) for x in b.split(",") if x}
        ok = sum((o["q"] in sim and o["classe"] == "corte") or (o["q"] in nao and o["classe"] != "corte") for o in out if o["q"] in sim | nao)
        res["acerto_nos_rotulos"] = f"{ok}/{len([o for o in out if o['q'] in sim | nao])}"
    json.dump(res, open(os.path.join(D, "cortes_verificados.json"), "w"), ensure_ascii=False, indent=1)
    for o in out:
        print(o)
    print({k: v for k, v in res.items() if k != "eventos"})


if __name__ == "__main__":
    main()
