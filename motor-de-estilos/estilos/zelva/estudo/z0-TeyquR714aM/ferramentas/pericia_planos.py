#!/usr/bin/env python3
"""Cruza quadros.csv + transcricao.json + som.json e monta a linha do tempo de TOMADAS, CORTES e MOVIMENTOS.

1. Classifica cada salto de imagem: corte seco, clarão (tiro: luz dispara e volta à mesma imagem),
   montagem (cortes a < 0,5 s um do outro), soco de zoom (mesmo assunto, escala salta), fusão (mudança gradual).
2. Dentro de cada tomada, separa FASES de câmera pela velocidade global (deslocamento + escala + rotação):
   segurar (quase parada), deriva (lenta), movimento (rápido), com duração, pico, forma da curva (onde fica o pico,
   0 = começa no pico, 0,5 = meio, 1 = no fim) e tipo dominante (empurra, recua, pan, tilt, rola, paralaxe).
3. Sincronia: distância de cada corte ao início de palavra/frase mais próximo; de cada ataque de som ao corte.
Escreve dados/planos.json e dados/planos.md

Uso: python3 pericia_planos.py PASTA_DADOS
"""
import csv
import json
import os
import sys

import numpy as np

FPS = 24  # trocado pelo real, lido da coluna t de quadros.csv


def main():
    d = sys.argv[1]
    R = list(csv.DictReader(open(os.path.join(d, "quadros.csv"))))
    A = {k: np.array([float(r[k]) for r in R]) for k in R[0] if k not in ("fonte_mov",)}  # fonte_mov é texto (F / O / O?)
    n = len(R)
    global FPS
    FPS = 1 / float(R[1]["t"]) if float(R[1]["t"]) > 0 else 24
    T = json.load(open(os.path.join(d, "transcricao.json")))
    words, frases = T["palavras"], T["frases"]
    som = json.load(open(os.path.join(d, "som.json")))
    dif, hst, luz = A["dif"], A["hist"], A["luz"]
    # ---- saltos de imagem
    cand = [i for i in range(1, n) if (hst[i] > 0.25 and dif[i] > 12) or (dif[i] > 4 * np.median(dif[max(1, i - 12):i + 12]) and dif[i] > 18)]
    saltos = []
    for i in cand:
        if not saltos or i - saltos[-1] > 3:
            saltos.append(i)
    eventos = []
    for i in saltos:
        tipo = "corte"
        # clarão: luz sobe muito e em <= 3 quadros a imagem volta perto do que era
        # clarão = a luz dispara e em até 4 quadros volta ao nível de antes (tiro), não um corte para cena clara
        if luz[i] - luz[i - 1] > 0.12 and min(abs(luz[j] - luz[i - 1]) for j in range(i + 1, min(i + 5, n))) < 0.04:
            tipo = "clarao"
        eventos.append({"q": i, "t": round(i / FPS, 3), "tipo": tipo, "dif": round(float(dif[i]), 1), "hist": round(float(hst[i]), 3),
                        "escala_salto": round(float(A["escala_pct"][i]), 2)})
    for k, e in enumerate(eventos):
        viz = [x for x in eventos if x is not e and abs(x["q"] - e["q"]) <= 12]
        if viz and e["tipo"] == "corte":
            e["tipo"] = "montagem"
    # fusões: janela de 8 quadros com muita mudança acumulada e nenhum salto isolado
    fus = []
    for i in range(8, n - 8):
        if hst[i - 4:i + 4].sum() > 0.5 and hst[i - 4:i + 4].max() < 0.2 and dif[i - 4:i + 4].max() < 18:
            if not fus or i - fus[-1] > 12:
                fus.append(i)
    cortes = [e["q"] for e in eventos if e["tipo"] != "clarao"]
    lim = [0] + cortes + [n]
    # ---- velocidade de câmera (px/quadro a 1080 de largura, escala vira px na borda: 1 % = 5,4 px)
    sp = np.hypot(A["dx"], A["dy"]) + np.abs(A["escala_pct"]) * 5.4 + np.abs(A["rot_grau"]) * 9.4
    cs = set(cortes)
    for c in cs:
        sp[c] = np.nan
    tomadas = []
    for a, b in zip(lim, lim[1:]):
        seg = sp[a + 1:b]
        segv = np.nan_to_num(seg)
        dur = (b - a) / FPS
        ws = [w for w in words if a / FPS <= w["ini"] < b / FPS]
        tex = " ".join(w["w"] for w in ws)
        # fases
        fases = []
        if len(segv) > 2:
            sm = np.convolve(segv, np.ones(3) / 3, mode="same")
            lab = np.where(sm < 1.0, "segura", np.where(sm < 4.0, "deriva", "move"))
            s0 = 0
            for j in range(1, len(lab) + 1):
                if j == len(lab) or lab[j] != lab[s0]:
                    qa, qb = a + 1 + s0, a + 1 + j
                    ss = segv[s0:j]
                    pk = int(np.argmax(ss)) if len(ss) else 0
                    sx, sy = A["dx"][qa:qb].sum(), A["dy"][qa:qb].sum()
                    sz, sr = A["escala_pct"][qa:qb].sum(), A["rot_grau"][qa:qb].sum()
                    res = float(np.median(A["residuo"][qa:qb]))
                    comp = {"empurra" if sz > 0 else "recua": abs(sz) * 5.4, "pan": abs(sx), "tilt": abs(sy), "rola": abs(sr) * 9.4}
                    dom = max(comp, key=comp.get)
                    if lab[s0] != "segura" and res > 2.5 * (float(np.median(ss)) + 1):
                        dom += "+paralaxe"
                    fases.append({"de_q": qa, "ate_q": qb, "quadros": qb - qa, "tipo": str(lab[s0]), "dominante": dom,
                                  "pico_px_q": round(float(ss.max()), 1), "pico_em": round(pk / max(len(ss) - 1, 1), 2),
                                  "soma_dx": round(float(sx), 0), "soma_dy": round(float(sy), 0), "soma_escala_pct": round(float(sz), 1),
                                  "soma_rot": round(float(sr), 1), "residuo_med": round(res, 1)})
                    s0 = j
            # funde fases de 1-2 quadros na vizinha
            fases = [f for f in fases if f["quadros"] >= 3 or len(fases) == 1]
        nit = float(np.median(A["nit_centro"][a:b])) / max(float(np.median(A["nit_borda"][a:b])), 1)
        tomadas.append({"de_q": a, "ate_q": b, "de_s": round(a / FPS, 3), "dur_s": round(dur, 3), "fala": tex,
                        "vel_med": round(float(np.nanmedian(seg)) if len(seg) and not np.all(np.isnan(seg)) else 0, 2),
                        "escala_total_pct": round(float(np.nansum(A["escala_pct"][a + 1:b])), 1),
                        "luz": round(float(luz[a:b].mean()), 3), "sat": round(float(A["sat"][a:b].mean()), 3),
                        "calor": round(float(A["calor"][a:b].mean()), 3), "nitidez_centro_sobre_borda": round(nit, 1),
                        "residuo_med": round(float(np.median(A["residuo"][a + 1:b])), 1), "fases": fases})
    # ---- sincronia corte x fala
    ini_w = np.array([w["ini"] for w in words])
    ini_f = np.array([f["ini"] for f in frases])
    sinc = []
    for c in cortes:
        t = c / FPS
        dw = ini_w - t
        df = ini_f - t
        sinc.append({"t": round(t, 3), "palavra_mais_perto_s": round(float(dw[np.argmin(np.abs(dw))]), 3) if len(dw) else None,   # sem fala nem cartelas: sem sincronia
                     "frase_mais_perto_s": round(float(df[np.argmin(np.abs(df))]), 3) if len(df) else None})
    ataques = [x["t"] for x in som["ataques_fora_da_fala"]]
    at_corte = [{"ataque_s": t, "corte_mais_perto_s": round(float(min(cortes, key=lambda c: abs(c / FPS - t)) / FPS - t), 3)} for t in ataques]
    # ---- estatística de fases
    todas = [f for tm in tomadas for f in tm["fases"]]
    def est(tp):
        q = [f["quadros"] for f in todas if f["tipo"] == tp]
        return {"n": len(q), "quadros_mediana": float(np.median(q)) if q else 0, "p25": float(np.percentile(q, 25)) if q else 0,
                "p75": float(np.percentile(q, 75)) if q else 0, "frac_tempo": round(sum(q) / n, 3)}
    moves = [f for f in todas if f["tipo"] == "move"]
    picos = [f["pico_em"] for f in moves if f["quadros"] >= 6]
    durs = np.array([t["dur_s"] for t in tomadas])
    R = {"quadros": n, "eventos": eventos, "fusoes_q": fus, "tomadas": tomadas, "sincronia_corte_fala": sinc,
         "ataque_x_corte": at_corte,
         "resumo": {"tomadas": len(tomadas), "tomada_mediana_s": float(np.median(durs)), "tomada_p90_s": float(np.percentile(durs, 90)),
                    "tomadas_acima_4s_frac_tempo": round(float(durs[durs > 4].sum() / durs.sum()), 3),
                    "fases": {tp: est(tp) for tp in ("segura", "deriva", "move")},
                    "move_pico_em_mediana": float(np.median(picos)) if picos else None,
                    "move_pico_vel_mediana": float(np.median([f["pico_px_q"] for f in moves])) if moves else None,
                    "cortes_na_frase_frac": round(float(np.mean([abs(s["frase_mais_perto_s"]) < 0.35 for s in sinc])), 3),
                    "corte_menos_frase_mediana_s": float(np.median([s["frase_mais_perto_s"] for s in sinc])),
                    "corte_menos_palavra_mediana_s": float(np.median([s["palavra_mais_perto_s"] for s in sinc]))}}
    json.dump(R, open(os.path.join(d, "planos.json"), "w"), ensure_ascii=False, indent=1)
    L = ["# Tomadas, cortes e movimentos — medido quadro a quadro (24 q/s)", ""]
    L.append(f"Resumo: `{json.dumps(R['resumo'], ensure_ascii=False)}`")
    L += ["", "## Eventos de imagem", "", "| t (s) | quadro | tipo | dif | hist |", "|---|---|---|---|---|"]
    L += [f"| {e['t']:.2f} | {e['q']} | {e['tipo']} | {e['dif']} | {e['hist']} |" for e in eventos]
    L += ["", "## Tomadas e fases de câmera", ""]
    for k, tm in enumerate(tomadas, 1):
        L.append(f"### T{k:02d} · {tm['de_s']:.2f} s · {tm['dur_s']:.2f} s · luz {tm['luz']} · sat {tm['sat']} · nitidez centro/borda {tm['nitidez_centro_sobre_borda']}")
        L.append(f"Fala: {tm['fala'] or '—'}")
        for f in tm["fases"]:
            L.append(f"- q{f['de_q']}–{f['ate_q']} ({f['quadros']} q) **{f['tipo']}** {f['dominante']}: pico {f['pico_px_q']} px/q em {f['pico_em']}, "
                     f"Σx {f['soma_dx']} Σy {f['soma_dy']} Σescala {f['soma_escala_pct']} % Σrot {f['soma_rot']}°, resíduo {f['residuo_med']}")
        L.append("")
    open(os.path.join(d, "planos.md"), "w").write("\n".join(L))
    print(json.dumps(R["resumo"], ensure_ascii=False, indent=1))
    print("eventos:", [(e["t"], e["tipo"]) for e in eventos])
    print("fusões (s):", [round(q / FPS, 2) for q in fus])
    print("ataque x corte:", at_corte)


if __name__ == "__main__":
    main()
