#!/usr/bin/env python3
"""Mede a legenda queimada do short (texto amarelo-mostarda com contorno escuro), quadro a quadro.

Lê o vídeo em 1080x1920 só na faixa 62-92 % da altura. Em cada quadro acha a máscara do preenchimento amarelo
(matiz 35-60°, saturação > 0,55, valor > 0,65) que encosta em pixel escuro (o contorno), e mede:
caixa do texto (x0, x1, y0, y1), altura das letras, centro vertical, cor do preenchimento e do contorno,
espessura do contorno. Separa as CARTELAS quando a assinatura da máscara muda.
Cruza cada cartela com as palavras (transcricao.json): quantas palavras, quantos caracteres,
quanto a cartela entra antes/depois da 1ª palavra e se ela some na pausa ou emenda na próxima.
Escreve dados/legenda.json e imprime o resumo.

Uso: python3 -I pericia_legenda.py VIDEO PASTA_DADOS
"""
import json
import os
import subprocess
import sys

import cv2
import numpy as np

W, H = 1080, 1920
Y0, Y1 = int(H * 0.70), int(H * 0.90)
FPS = 24  # trocado pelo real (ffprobe)


def main():
    video, d = sys.argv[1], sys.argv[2]
    global FPS
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", video],
                       capture_output=True, text=True).stdout.strip().split("/")
    FPS = float(r[0]) / float(r[1] if len(r) > 1 else 1)
    tp = os.path.join(d, "transcricao.json")
    words = json.load(open(tp))["palavras"] if os.path.exists(tp) else []  # sem fala: mede só a forma da legenda
    bh = Y1 - Y0
    cmd = ["ffmpeg", "-v", "error", "-i", video, "-an", "-vf", f"scale={W}:{H}:flags=area,crop={W}:{bh}:0:{Y0}", "-pix_fmt", "bgr24", "-f", "rawvideo", "-"]
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE, bufsize=W * bh * 3 * 8)
    rows = []
    n = 0
    while True:
        buf = p.stdout.read(W * bh * 3)
        if len(buf) < W * bh * 3:
            break
        fr = np.frombuffer(buf, np.uint8).reshape(bh, W, 3)
        hsv = cv2.cvtColor(fr, cv2.COLOR_BGR2HSV)
        # preenchimento da legenda: amarelo-mostarda (214,181,1) com AZUL ~0. Os amarelos do cenário têm azul > 40.
        R, G, Bc = fr[..., 2].astype(np.int16), fr[..., 1].astype(np.int16), fr[..., 0].astype(np.int16)
        amar = (R >= 180) & (G >= 140) & (G <= 210) & (Bc <= 60) & (R - G >= 15) & (R - G <= 70)
        esc = (fr.max(2) < 60).astype(np.uint8)
        perto = cv2.dilate(esc, np.ones((7, 7), np.uint8)) > 0
        m = (amar & perto).astype(np.uint8)
        # o preenchimento inteiro: componente amarela que encosta no contorno
        num, lab, st, _ = cv2.connectedComponentsWithStats(amar.astype(np.uint8), 8)
        keep = np.zeros(num, bool)
        tocam = np.unique(lab[m > 0])
        keep[tocam] = True
        keep[0] = False
        # descarta blocos grandes demais (céu amarelo, chapéu) ou altos demais e, principalmente, o amarelo DO CENÁRIO:
        # a letra da legenda é cercada de preto por todos os lados (contorno grosso + sombra); um objeto amarelo do
        # desenho encosta no traço só em parte da borda. Teste: ≥ 80 % do anel de 3 px em volta da peça é escuro.
        esc_d = fr.max(2) < 70
        for i in range(1, num):
            x, y, w, h, a = st[i]
            if not keep[i]:
                continue
            if h > 90 or h < 12 or w > 700 or a < 25:
                keep[i] = False
                continue
            sub = (lab[max(y - 4, 0):y + h + 4, max(x - 4, 0):x + w + 4] == i).astype(np.uint8)
            # anel a 2–4 px da peça: pula a borda serrilhada (mistura amarelo/preto) e cai no contorno preto
            anel = (cv2.dilate(sub, np.ones((9, 9), np.uint8)) > 0) & ~(cv2.dilate(sub, np.ones((5, 5), np.uint8)) > 0)
            if anel.sum() == 0 or esc_d[max(y - 4, 0):y + h + 4, max(x - 4, 0):x + w + 4][anel].mean() < 0.80:
                keep[i] = False
        fill = keep[lab]
        ys, xs = np.where(fill)
        if len(xs) > 400:
            x0, x1 = np.percentile(xs, [0.5, 99.5])
            y0, y1 = np.percentile(ys, [0.5, 99.5])
            sig = cv2.resize(fill[int(y0):int(y1) + 1, int(x0):int(x1) + 1].astype(np.float32), (64, 12), interpolation=cv2.INTER_AREA)
            cor = np.median(fr[fill], axis=0)[::-1]
            # contorno: anel escuro em volta do preenchimento
            anel = (cv2.dilate(fill.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0) & ~fill
            cont = np.median(fr[anel & (fr.max(2) < 90)], axis=0)[::-1] if (anel & (fr.max(2) < 90)).sum() > 50 else np.array([0, 0, 0])
            # espessura do contorno: distância do preenchimento até o fim do escuro, por amostras horizontais
            dist_esc = cv2.distanceTransform((~(fr.max(2) < 90)).astype(np.uint8), cv2.DIST_L2, 3)
            rows.append({"q": n, "x0": float(x0), "x1": float(x1), "y0": float(y0 + Y0), "y1": float(y1 + Y0), "sig": sig, "cor": cor.tolist(), "contorno": cont.tolist(), "area": int(fill.sum())})
        else:
            rows.append({"q": n, "sig": None})
        n += 1
    p.wait()
    # cartelas
    cart = []
    cur = None
    for r in rows:
        if r["sig"] is None:
            if cur:
                cart.append(cur)
                cur = None
            continue
        if cur is not None:
            a, b = cur["sig"], r["sig"]
            c = float(np.corrcoef(a.ravel(), b.ravel())[0, 1]) if a.std() > 0 and b.std() > 0 else 0
            # a entrada da cartela escala 0,83 → 1,05 → 1,0 em ~4 quadros: a largura muda mas a assinatura (normalizada)
            # continua parecida. Cartela nova = assinatura diferente, ou largura muito diferente E assinatura só razoável.
            la, lb = cur["x1"] - cur["x0"], r["x1"] - r["x0"]
            mudou_caixa = abs(lb - la) / max(la, 1) > 0.25
            if c < 0.70 or (mudou_caixa and c < 0.90):
                cart.append(cur)
                cur = None
        if cur is None:
            cur = {"de_q": r["q"], "ate_q": r["q"] + 1, "sig": r["sig"], "x0": r["x0"], "x1": r["x1"], "y0": r["y0"], "y1": r["y1"], "cores": [r["cor"]], "cont": [r["contorno"]]}
        else:
            cur["ate_q"] = r["q"] + 1
            cur["sig"], cur["x0"], cur["x1"], cur["y0"], cur["y1"] = r["sig"], r["x0"], r["x1"], r["y0"], r["y1"]  # segue a última forma (pega o fim da escala)
            cur["cores"].append(r["cor"])
            cur["cont"].append(r["contorno"])
    if cur:
        cart.append(cur)
    cart = [c for c in cart if c["ate_q"] - c["de_q"] >= 3]
    # Que palavras estão em cada cartela? O tempo do Whisper erra ±0,1–0,2 s, então o tempo sozinho não decide.
    # Alinhamento por programação dinâmica: cada cartela recebe um bloco contíguo de 1 a 6 palavras, na ordem, e o custo
    # é a diferença entre a LARGURA medida do texto e a largura prevista do bloco escrito na fonte da legenda
    # (Futura Bold 73 px a 1080 de largura, medida no z0), mais um custo pequeno de tempo (1ª palavra longe da entrada).
    from PIL import ImageFont

    def alinhar(corpo):
        try:
            fonte = ImageFont.truetype("/System/Library/Fonts/Supplemental/Futura.ttc", int(round(corpo)), index=2)
            larg = lambda t: fonte.getbbox(t)[2] - fonte.getbbox(t)[0]
        except Exception:
            larg = lambda t: 34.0 * len(t) * corpo / 73
        nW, nC = len(words), len(cart)
        INF = 1e9
        best = np.full((nC + 1, nW + 1), INF)
        back = {}
        best[0, :] = [0.6 * j for j in range(nW + 1)]  # palavras antes da 1ª cartela: pulo caro
        for k in range(1, nC + 1):
            c = cart[k - 1]
            t0 = (c["de_q"] - 2) / FPS
            Wc = c["x1"] - c["x0"]
            for j in range(nW + 1):
                # cartela sem palavra nenhuma (raro: texto que não é fala)
                cand = [(best[k - 1, j] + 1.5, (k - 1, j, 0))]
                for L in range(1, 7):
                    i = j - L
                    if i < 0:
                        break
                    txt = " ".join(w["w"] for w in words[i:j])
                    cw = abs(larg(txt) - Wc) / max(Wc, 1)
                    ct = min(abs(words[i]["ini"] - t0), 2.0) * 0.8
                    cand.append((best[k - 1, i] + cw + ct, (k - 1, i, L)))
                # palavras sem cartela (caem num buraco): pulo caro
                if j > 0:
                    cand.append((best[k, j - 1] + 0.6, (k, j - 1, -1)))
                v, bk = min(cand, key=lambda x: x[0])
                best[k, j], back[(k, j)] = v, bk
        dono = {}
        k, j = nC, nW
        while k > 0:
            pk, pj, L = back[(k, j)]
            if L > 0:
                for wi in range(pj, j):
                    dono[wi] = k - 1
            k, j = pk, pj
        return dono, larg

    dono, larg = alinhar(73)
    # o corpo da legenda pode mudar de um canal/época para outro: estima pela razão medido/previsto e realinha
    raz = [(c["x1"] - c["x0"]) / max(larg(" ".join(words[wi]["w"] for wi in sorted(w for w, k2 in dono.items() if k2 == k))), 1)
           for k, c in enumerate(cart) if any(k2 == k for k2 in dono.values())]
    CORPO = 73.0
    if raz and abs(float(np.median(raz)) - 1) > 0.04:
        CORPO = 73.0 * float(np.median(raz))
        dono, larg = alinhar(CORPO)
    out = []
    for k, c in enumerate(cart):
        t0, t1 = c["de_q"] / FPS, c["ate_q"] / FPS
        ws = [w for wi, w in enumerate(words) if dono.get(wi) == k]
        txt = " ".join(w["w"] for w in ws)
        out.append({"largura_prevista_px": round(larg(" ".join(w["w"] for w in ws))) if ws else None, "de_s": round(t0, 3), "ate_s": round(t1, 3), "dur_s": round(t1 - t0, 3), "palavras": len(ws), "texto_provavel": txt,
                    "chars": len(txt), "entra_menos_1a_palavra_s": round(t0 - ws[0]["ini"], 3) if ws else None,
                    "fade_comeca_menos_1a_palavra_s": round(t0 - 2 / FPS - ws[0]["ini"], 3) if ws else None,
                    "sai_menos_fim_ultima_s": round(t1 - ws[-1]["fim"], 3) if ws else None,
                    "largura_px": round(c["x1"] - c["x0"]), "altura_px": round(c["y1"] - c["y0"]), "centro_y_frac": round((c["y0"] + c["y1"]) / 2 / H, 4),
                    "centro_x_frac": round((c["x0"] + c["x1"]) / 2 / W, 4),
                    "cor": [int(x) for x in np.median(c["cores"], 0)], "contorno": [int(x) for x in np.median(c["cont"], 0)]})
    gaps = [round(b["de_s"] - a["ate_s"], 3) for a, b in zip(out, out[1:])]
    pres = sum(1 for r in rows if r["sig"] is not None) / len(rows)
    res = {"corpo_futura_bold_px1080": round(CORPO, 1), "quadros_com_legenda_frac": round(pres, 3), "cartelas": len(out),
           "dur_mediana_s": float(np.median([o["dur_s"] for o in out])), "palavras_por_cartela": dict(zip(*np.unique([o["palavras"] for o in out], return_counts=True))),
           "chars_mediana": float(np.median([o["chars"] for o in out])), "chars_max": int(max(o["chars"] for o in out)),
           "entra_menos_palavra_mediana_s": float(np.median([o["entra_menos_1a_palavra_s"] for o in out if o["entra_menos_1a_palavra_s"] is not None])) if words else None,
           "buraco_entre_cartelas_mediana_s": float(np.median(gaps)) if gaps else None, "buracos_zero_frac": round(float(np.mean([g <= 0.05 for g in gaps])), 3),
           "altura_px_mediana": float(np.median([o["altura_px"] for o in out])), "centro_y_mediana": float(np.median([o["centro_y_frac"] for o in out])),
           "centro_x_mediana": float(np.median([o["centro_x_frac"] for o in out])), "cor_mediana": np.median([o["cor"] for o in out], 0).tolist(),
           "contorno_mediana": np.median([o["contorno"] for o in out], 0).tolist()}
    res["palavras_por_cartela"] = {str(int(k)): int(v) for k, v in res["palavras_por_cartela"].items()}
    json.dump({"resumo": res, "cartelas": out}, open(os.path.join(d, "legenda.json"), "w"), ensure_ascii=False, indent=1)
    print(json.dumps(res, ensure_ascii=False, indent=1))
    for o in out[:25]:
        print(o["de_s"], o["dur_s"], o["palavras"], repr(o["texto_provavel"]), o["entra_menos_1a_palavra_s"], o["altura_px"], o["centro_y_frac"])


if __name__ == "__main__":
    main()
