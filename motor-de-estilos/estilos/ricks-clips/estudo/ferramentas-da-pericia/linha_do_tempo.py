#!/usr/bin/env python3
"""Cruza imagem + som + fala numa linha do tempo de PLANOS e TRANSIÇÕES.

Os vídeos de referência quase não têm corte seco: a câmera viaja de um enquadramento ao outro (chicote).
Aqui um "plano" é um trecho em que a câmera está assentada (movimento baixo) e uma "transição" é o trecho de
movimento alto entre dois planos (chicote, corte seco ou travelling rápido).

Lê <dir>/metricas.csv, <dir>/transcricao.json, o vídeo (canal lateral do estéreo = música + efeitos sem a voz)
Escreve <dir>/linha_do_tempo.md e <dir>/linha_do_tempo.json

Uso: python3 linha_do_tempo.py VIDEO.mp4 DIR
"""
import csv
import json
import os
import subprocess
import sys

import numpy as np

FPS = 30


def load_side(video):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-vn", "-ac", "2", "-ar", "44100", "-f", "f32le", "-"],
                         capture_output=True).stdout
    a = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2)
    mid, side = (a[:, 0] + a[:, 1]) / 2, (a[:, 0] - a[:, 1]) / 2
    hop = 44100 // FPS
    n = len(mid) // hop
    f = lambda x: np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1))
    return f(mid), f(side)


def db(x):
    return 20 * np.log10(np.maximum(x, 1e-7))


def segment(video, n, mad, kinds):
    """Acha as trocas de enquadramento de verdade: corte seco, fusão curta, chicote e viagem de câmera.

    Diferença de pixels não serve aqui (os cenários são muito texturizados e a câmera nunca para). O que separa
    "a câmera andou" de "a cena trocou" é a CONTINUIDADE: pontos de interesse (ORB) do quadro i-3 ainda existem
    no quadro i+3? Se quase nenhum sobrevive, o enquadramento trocou. O tipo sai de duas provas:
      (1) os quadros do meio são uma MISTURA linear das pontas (alfa subindo de 0 a 1)? → fusão; quantos quadros?
      (2) a nitidez despenca (borrão de movimento)? → chicote.
    Uma troca em 0-1 quadro → corte seco. O resto → viagem (a câmera atravessa o espaço até o novo quadro).
    """
    import cv2
    cap = cv2.VideoCapture(video)
    G = []
    while True:
        ok, fr = cap.read()
        if not ok:
            break
        G.append(cv2.cvtColor(cv2.resize(fr, (270, 480), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY))
    cap.release()
    G = G[:n]
    th = np.array([cv2.resize(g, (90, 160), interpolation=cv2.INTER_AREA).astype(np.float32) / 255 for g in G])
    sharp = np.array([cv2.Laplacian(g, cv2.CV_32F).var() for g in G])
    orb = cv2.ORB_create(600)
    bf = cv2.BFMatcher(cv2.NORM_HAMMING)
    KD = [orb.detectAndCompute(g, None) for g in G]
    K = 3
    c = np.full(n, 999, dtype=int)
    for i in range(K, n - K):
        (k1, d1), (k2, d2) = KD[i - K], KD[i + K]
        cnt = 0
        if d1 is not None and d2 is not None and len(k1) >= 8 and len(k2) >= 8:
            good = [m[0] for m in bf.knnMatch(d1, d2, k=2) if len(m) == 2 and m[0].distance < 0.75 * m[1].distance]
            if len(good) >= 6:
                p1 = np.float32([k1[g.queryIdx].pt for g in good])
                p2 = np.float32([k2[g.trainIdx].pt for g in good])
                _, inl = cv2.estimateAffinePartial2D(p1, p2, method=cv2.RANSAC, ransacReprojThreshold=4)
                cnt = int(inl.sum()) if inl is not None else 0
        c[i] = cnt
    low = c < 12
    groups, i = [], 0
    while i < n:
        if low[i]:
            j = i
            while j + 1 < n and (low[j + 1] or low[min(n - 1, j + 2)] or low[min(n - 1, j + 3)]
                                 or low[min(n - 1, j + 4)]):
                j += 1
            while not low[j]:
                j -= 1
            groups.append((i, j))
            i = j + 1
        else:
            i += 1
    trans = []
    for g0, g1 in groups:
        a0, b0 = max(0, g0 - K), min(n - 1, g1 + K)
        A, B = th[a0], th[b0]
        dAB = float(np.abs(A - B).mean())
        if dAB < 0.035:
            continue  # voltou para o mesmo quadro: foi ação em cena, não troca
        den = float(((B - A) ** 2).sum()) + 1e-9
        al, res = [], []
        for k in range(a0, b0 + 1):
            x = float(((th[k] - A) * (B - A)).sum()) / den
            al.append(x)
            res.append(float(np.abs(th[k] - (A + x * (B - A))).mean()) / dAB)
        al, res = np.array(al), np.array(res)
        mix = np.where((al > 0.1) & (al < 0.9))[0]
        if len(mix) == 0:
            first = int(np.argmax(al >= 0.5))
            a = b = a0 + first
            L = 1
        else:
            a, b = a0 + int(mix[0]), a0 + int(mix[-1])
            L = b - a + 1
        ref = float(np.median(sharp[max(0, a0 - 10):a0 + 1])) + 1e-6
        blur = float(sharp[a:b + 1].min()) / ref
        r = float(res[mix].mean()) if len(mix) else 0.0
        if L <= 1 or (L <= 2 and mad[a:b + 2].max() > 0.12):
            kind = "corte"
        elif r < 0.30 and L <= 12:
            kind = "fusao"
        elif blur < 0.5:
            kind = "chicote"
        else:
            kind = "viagem"
        trans.append((a, b, kind))
    segs, pos = [], 0
    for a, b, k in trans:
        a = max(a, pos)
        if b < a:
            continue
        if a > pos:
            segs.append([False, pos, a - 1])
        segs.append([True, a, b])
        kinds[a] = k
        pos = b + 1
    if pos < n:
        segs.append([False, pos, n - 1])
    return segs


def main():
    video, d = sys.argv[1], sys.argv[2]
    rows = list(csv.DictReader(open(os.path.join(d, "metricas.csv"))))
    M = {k: np.array([float(r[k]) for r in rows]) for k in rows[0]}
    n = len(rows)
    words = json.load(open(os.path.join(d, "transcricao.json")))["palavras"]
    mid, side = load_side(video)
    side = np.pad(side, (0, max(0, n - len(side))))[:n]
    mid = np.pad(mid, (0, max(0, n - len(mid))))[:n]

    mad = M["mad"]
    kinds = {}
    segs = segment(video, n, mad, kinds)

    def text(a, b):
        return " ".join(w["p"] for w in words if a <= (w["f_ini"] + w["f_fim"]) / 2 <= b)

    side_db = db(side)
    side_med = float(np.median(side_db))
    out, md = [], []
    k_shot = k_tr = 0
    for mv, a, b in segs:
        fr = b - a + 1
        sl = slice(a, b + 1)
        e = {"tipo": "transicao" if mv else "plano", "f_ini": a, "f_fim": b, "frames": fr, "t_ini": round(a / FPS, 2),
             "dur_s": round(fr / FPS, 2), "fala": text(a, b)}
        if mv:
            k_tr += 1
            e["n"] = k_tr
            e["classe"] = kinds.get(a, "?")
            e["corte_seco"] = e["classe"] == "corte"
            e["mad_pico"] = round(float(mad[sl].max()), 3)
            w0, w1 = max(0, a - 6), min(n, b + 7)
            pk = int(np.argmax(side_db[w0:w1])) + w0
            e["som_lateral_pico_db_sobre_mediana"] = round(float(side_db[pk] - side_med), 1)
            e["som_pico_frame_rel_inicio"] = pk - a
        else:
            k_shot += 1
            e["n"] = k_shot
            zs = M["zoom"][a + 1:b + 1]
            z = float(np.prod(zs)) if len(zs) else 1.0
            e["zoom_total"] = round(z, 4)
            e["zoom_pct_por_s"] = round((z - 1) * 100 / max(fr / FPS, 1e-3), 2)
            e["pan_x"] = round(float(M["tx"][a + 1:b + 1].sum()), 4)
            e["pan_y"] = round(float(M["ty"][a + 1:b + 1].sum()), 4)
            e["rot_graus"] = round(float(M["rot"][a + 1:b + 1].sum()), 2)
            e["mov_medio"] = round(float(mad[sl].mean()), 4)
            e["quadros_parados"] = int((mad[sl] < 0.0015).sum())
            for k in ("luma", "contraste", "saturacao", "calor", "p5", "p95", "luma_centro", "luma_borda"):
                e[k] = round(float(M[k][sl].mean()), 3)
            e["nitidez_centro_sobre_borda"] = round(float(M["nitidez_centro"][sl].mean() /
                                                           max(M["nitidez_borda"][sl].mean(), 1e-3)), 2)
        out.append(e)

    shots = [e for e in out if e["tipo"] == "plano"]
    trs = [e for e in out if e["tipo"] == "transicao"]
    sd = np.array([s["dur_s"] for s in shots])
    td = np.array([t["frames"] for t in trs]) if trs else np.array([0])
    resumo = {
        "frames": n, "dur_s": round(n / FPS, 2), "planos": len(shots), "transicoes": len(trs),
        "cortes_secos": int(sum(t["classe"] == "corte" for t in trs)),
        "fusoes": int(sum(t["classe"] == "fusao" for t in trs)),
        "chicotes": int(sum(t["classe"] == "chicote" for t in trs)),
        "viagens": int(sum(t["classe"] == "viagem" for t in trs)),
        "fusao_frames_mediana": float(np.median([t["frames"] for t in trs if t["classe"] == "fusao"] or [0])),
        "chicote_frames_mediana": float(np.median([t["frames"] for t in trs if t["classe"] == "chicote"] or [0])),
        "plano_dur_media_s": round(float(sd.mean()), 2), "plano_dur_mediana_s": round(float(np.median(sd)), 2),
        "plano_dur_min_s": round(float(sd.min()), 2), "plano_dur_max_s": round(float(sd.max()), 2),
        "planos_por_10s": round(len(shots) / (n / FPS) * 10, 2),
        "transicao_frames_mediana": float(np.median(td)), "transicao_frames_min": int(td.min()),
        "transicao_frames_max": int(td.max()),
        "pct_planos_com_push_in(>0.5%/s)": round(100 * np.mean([s["zoom_pct_por_s"] > 0.5 for s in shots]), 1),
        "pct_planos_com_pull_out(<-0.5%/s)": round(100 * np.mean([s["zoom_pct_por_s"] < -0.5 for s in shots]), 1),
        "zoom_pct_por_s_mediana_abs": round(float(np.median([abs(s["zoom_pct_por_s"]) for s in shots])), 2),
        "quadros_parados_pct": round(100 * float((mad < 0.0015).mean()), 2),
        "luma_media": round(float(M["luma"].mean()), 3), "saturacao_media": round(float(M["saturacao"].mean()), 3),
        "contraste_medio": round(float(M["contraste"].mean()), 3), "calor_medio": round(float(M["calor"].mean()), 2),
        "p5_medio": round(float(M["p5"].mean()), 3), "p95_medio": round(float(M["p95"].mean()), 3),
        "vinheta_borda_sobre_centro": round(float(M["luma_borda"].mean() / M["luma_centro"].mean()), 3),
        "som_lateral_menos_centro_db": round(float(np.median(side_db) - np.median(db(mid))), 1),
        "transicoes_com_pico_de_som(>6dB)_pct": round(100 * np.mean([t["som_lateral_pico_db_sobre_mediana"] > 6
                                                                      for t in trs]), 1) if trs else 0,
    }
    json.dump({"resumo": resumo, "eventos": out}, open(os.path.join(d, "linha_do_tempo.json"), "w"),
              ensure_ascii=False, indent=1)

    md.append(f"# Linha do tempo — {os.path.basename(d.rstrip('/'))}\n")
    md.append("```json\n" + json.dumps(resumo, ensure_ascii=False, indent=1) + "\n```\n")
    md.append("| # | tipo | quadros | t (s) | dur | câmera / som | luz (luma·sat·calor) | fala |")
    md.append("|---|---|---|---|---|---|---|---|")
    for e in out:
        if e["tipo"] == "plano":
            cam = f"zoom {e['zoom_pct_por_s']:+.1f}%/s · pan x{e['pan_x']:+.2f} y{e['pan_y']:+.2f} · rot {e['rot_graus']:+.1f}° · parados {e['quadros_parados']}"
            luz = f"{e['luma']:.2f} · {e['saturacao']:.2f} · {e['calor']:+.0f}"
            md.append(f"| P{e['n']} | plano | {e['f_ini']}–{e['f_fim']} | {e['t_ini']} | {e['dur_s']}s | {cam} | {luz} | {e['fala']} |")
        else:
            cam = f"{e['classe'].upper()} · {e['frames']} q · pico mov {e['mad_pico']} · som +{e['som_lateral_pico_db_sobre_mediana']} dB (q{e['som_pico_frame_rel_inicio']:+d})"
            md.append(f"| T{e['n']} | **transição** | {e['f_ini']}–{e['f_fim']} | {e['t_ini']} | {e['frames']}q | {cam} |  | {e['fala']} |")
    open(os.path.join(d, "linha_do_tempo.md"), "w").write("\n".join(md) + "\n")
    print(os.path.basename(d.rstrip("/")), json.dumps(resumo, ensure_ascii=False))


if __name__ == "__main__":
    main()
