#!/usr/bin/env python3
"""Junta as saídas da perícia num só medidas.json (o arquivo que o aceite.py usa como referência).

Precisa em PASTA_DADOS: quadros.csv, planos.json, legenda.json, som.json, imagem.json
(rodar antes: pericia_quadros → pericia_som → pericia_planos → pericia_imagem → pericia_legenda).
Os níveis de voz e trilha em janelas de 50 ms vêm de som.json quando existirem; senão ficam nulos.

Uso: python3 -I juntar_medidas.py PASTA_DADOS [LARGURA ALTURA QPS]
"""
import csv
import json
import os
import sys

import numpy as np


def main():
    D = sys.argv[1]
    larg, alt, qps = (int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (1080, 1920, 24)
    P = json.load(open(os.path.join(D, "planos.json")))
    L = json.load(open(os.path.join(D, "legenda.json")))["resumo"]
    S = json.load(open(os.path.join(D, "som.json")))
    I = json.load(open(os.path.join(D, "imagem.json")))
    R = list(csv.DictReader(open(os.path.join(D, "quadros.csv"))))
    A = {k: np.array([float(r[k]) for r in R]) for k in R[0] if k not in ("fonte_mov",)}  # fonte_mov é texto (F / O / O?)
    cs = set(e["q"] for e in P["eventos"])
    dif = np.array([A["dif"][i] for i in range(1, len(R)) if i not in cs])
    sp = np.hypot(A["dx"], A["dy"]) + np.abs(A["escala_pct"]) * 5.4 + np.abs(A["rot_grau"]) * 9.4
    spn = np.array([sp[i] for i in range(1, len(R)) if i not in cs and i - 1 not in cs])
    tipos = {}
    for e in P["eventos"]:
        tipos[e["tipo"]] = tipos.get(e["tipo"], 0) + 1
    durs = np.array([t["dur_s"] for t in P["tomadas"]])
    larguras = [x["traco"]["largura_px1080"]["mediana"] for x in I if x["traco"]["largura_px1080"]]
    pct = lambda v, q: round(float(np.percentile(v, q)), 3)  # noqa: E731
    M = {
        "formato": {"largura": larg, "altura": alt, "qps": qps, "duracao_s": round(len(R) / qps, 2), "quadros": len(R)},
        "cadencia": {"quadros_repetidos_frac": round(float((dif < 0.5).mean()), 4)},
        "montagem": {"eventos": tipos, "tomadas": len(durs), "tomada_mediana_s": float(np.median(durs)), "tomada_max_s": float(durs.max()),
                     "tomadas_acima_4s_frac_tempo": P["resumo"]["tomadas_acima_4s_frac_tempo"],
                     "corte_menos_inicio_de_palavra_mediana_s": P["resumo"]["corte_menos_palavra_mediana_s"]},
        "camera": {"vel_px_q_1080": {k: pct(spn, q) for k, q in (("p10", 10), ("p50", 50), ("p90", 90), ("p99", 99))},
                   "frac_tempo_parada_<1px": round(float((spn < 1).mean()), 3),
                   "frac_tempo_deriva_1a4px": round(float(((spn >= 1) & (spn < 4)).mean()), 3),
                   "frac_tempo_movendo_>4px": round(float((spn >= 4).mean()), 3),
                   "fases": P["resumo"]["fases"], "move_pico_em_mediana": P["resumo"]["move_pico_em_mediana"],
                   "move_pico_vel_mediana": P["resumo"]["move_pico_vel_mediana"], "residuo_local_mediana_px": round(float(np.median(A["residuo"])), 2)},
        "grade": {k: {"p10": pct(A[k], 10), "p50": pct(A[k], 50), "p90": pct(A[k], 90)} for k in ["luz", "sat", "calor", "contraste", "p5", "p95"]},
        "traco": {"largura_mediana_px1080": float(np.median(larguras)), "por_tomada_p25_p75": [float(v) for v in np.percentile(larguras, [25, 75])],
                  "cor_mediana_rgb": [int(v) for v in np.median([[int(x["traco"]["cor"][i:i + 2], 16) for i in (1, 3, 5)] for x in I], 0)],
                  "cobertura_mediana_pct": float(np.median([x["traco"]["cobertura_pct"] for x in I]))},
        "grao": {"espacial_dp_niveis": float(np.nanmedian([x["grao"]["espacial_dp"] for x in I]))},
        "vinheta_cantos_sobre_centro_media": round(float(np.mean([x["vinheta_cantos_sobre_centro"] for x in I])), 3),
        "legenda": L,
        "som": {"lufs": S["loudness"]["lufs_integrado"], "pico_dbtp": S["loudness"]["pico_real_dbtp"], "lra": S["loudness"]["lra"],
                "correlacao_ED": S["estereo"]["correlacao_ED"], "voz_db": S.get("voz_db"), "meio_nas_pausas_db": S.get("meio_nas_pausas_db")},
        "fala": {k: v for k, v in S["fala"].items() if k != "ritmo_por_frase"} | {"entre_frases_mediana_s": S["entre_frases_s"]["mediana"],
                                                                                 "entre_frases_p90_s": S["entre_frases_s"]["p90"]},
    }
    fr = os.path.join(D, "fontes_resumo.json")  # som nas faixas separadas (analisar_fontes.py), quando existir
    if os.path.exists(fr):
        M["fontes"] = {k: v for k, v in json.load(open(fr)).items() if isinstance(v, (int, float)) and not isinstance(v, bool)}
    json.dump(M, open(os.path.join(D, "medidas.json"), "w"), ensure_ascii=False, indent=1)
    print("escrito", os.path.join(D, "medidas.json"))


if __name__ == "__main__":
    main()
