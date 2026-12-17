#!/usr/bin/env python3
"""Cruza as perícias de várias referências e separa REGRA (o que se repete) de VARIÁVEL (o que cada vídeo escolhe).

Lê PASTA/<ref>/dados/medidas.json de cada referência, achata os números e, para cada medida, mostra o valor de cada
vídeo, mínimo, máximo, mediana e a variação relativa (amplitude / |mediana|). Classifica:
  REGRA     amplitude ≤ 25 % da mediana (ou, em frações 0–1, amplitude ≤ 0,08)  → vira número fixo na skill
  FAIXA     amplitude ≤ 60 %                                                      → vira faixa (mín–máx dos vídeos)
  VARIÁVEL  acima disso                                                           → é escolha da história, não do estilo
Escreve PASTA/comparacao.md e PASTA/medidas_estilo.json (o alvo do aceite.py: mediana e faixa de cada medida).

A FAIXA ACEITA é o mín–máx dos vídeos alargado, de cada lado, em max(0,5 × amplitude, 0,05 × |mediana|). A margem
foi calibrada por deixa-um-fora (validar_aceite.py): com faixa feita de 4 vídeos, o 5º, que a régua nunca viu,
passa em ~92 % das medidas; com a margem antiga de 10 % passava em 73 % (a faixa mín–máx de poucas amostras é
estreita demais para julgar um vídeo novo por natureza). Cada medida ganha também "obrigatorio": verdadeiro quando,
nos 5 deixa-um-fora, ela nunca reprovou a referência deixada de fora. Falha num critério obrigatório reprova o
vídeo; falha num não obrigatório é SINAL (olhar o caso).

Uso: python3 -I comparar_referencias.py PASTA_ZELVA
"""
import glob
import json
import os
import sys

import numpy as np


def achatar(d, pre=""):
    out = {}
    for k, v in d.items():
        kk = f"{pre}.{k}" if pre else k
        if isinstance(v, dict):
            out.update(achatar(v, kk))
        elif isinstance(v, (int, float)) and not isinstance(v, bool):
            out[kk] = float(v)
        elif isinstance(v, list) and v and all(isinstance(x, (int, float)) for x in v) and len(v) <= 4:
            for i, x in enumerate(v):
                out[f"{kk}[{i}]"] = float(x)
    return out


# medidas de um lado só: o estilo pede "no máximo", não "perto de" (menos grão ou menos repetição não é defeito)
TETOS = {"grao.espacial_dp_niveis": (0.0, 0.6, "sem grão: só teto (as refs medem 0,04)"),
         "cadencia.quadros_repetidos_frac": (0.0, 0.06, "animado em 1s: só teto (z4 repete quadros por conversão de cadência)"),
         "fontes.bateria_na_grade_frac": (0.0, 0.40, "sem batida: só teto (ataques na grade do pulso; o acaso dá ≈ 0,24)")}


def margem(lo, hi, med):
    return max(0.5 * (hi - lo), 0.05 * abs(med))


def main():
    base = sys.argv[1]
    refs = sorted(glob.glob(os.path.join(base, "z*", "dados", "medidas.json")))
    nomes = [p.split(os.sep)[-3] for p in refs]
    dados = [achatar(json.load(open(p))) for p in refs]
    chaves = sorted(set().union(*[d.keys() for d in dados]))
    linhas, alvo = [], {}
    for k in chaves:
        vals = [d.get(k) for d in dados]
        vv = np.array([v for v in vals if v is not None])
        if len(vv) < 2 or k.startswith("formato.") or "palavras_por_cartela" in k:
            continue
        lo, hi, med = float(vv.min()), float(vv.max()), float(np.median(vv))
        amp = hi - lo
        frac = 0 <= lo and hi <= 1
        rel = amp / abs(med) if med else (0 if amp == 0 else 9)
        if (frac and amp <= 0.08) or rel <= 0.25:
            cls = "REGRA"
        elif rel <= 0.60:
            cls = "FAIXA"
        else:
            cls = "VARIÁVEL"
        m = margem(lo, hi, med)
        loo = True
        for i, v in enumerate(vals):
            outros = [x for j, x in enumerate(vals) if j != i and x is not None]
            if v is None or len(outros) < 2:
                continue
            l2, h2 = min(outros), max(outros)
            m2 = margem(l2, h2, float(np.median(outros)))
            loo = loo and (l2 - m2 <= v <= h2 + m2)
        alvo[k] = {"mediana": round(med, 4), "min": round(lo - m, 4), "max": round(hi + m, 4), "classe": cls, "n": int(len(vv)),
                   "obrigatorio": bool(loo)}
        if k in TETOS:
            t0, t1, motivo = TETOS[k]
            alvo[k].update(min=t0, max=t1, obrigatorio=True, limite_fixo=motivo)
        linhas.append((k, vals, lo, hi, med, rel, cls))
    L = ["# Cruzamento das referências", "", f"Referências: {', '.join(nomes)}", "",
         "REGRA = quase não varia entre os vídeos (vira número fixo). FAIXA = varia pouco (vira faixa). VARIÁVEL = escolha de cada história.", "",
         "| medida | " + " | ".join(nomes) + " | mín | máx | mediana | variação | classe |", "|---|" + "---|" * (len(nomes) + 5)]
    for k, vals, lo, hi, med, rel, cls in linhas:
        cel = " | ".join("—" if v is None else f"{v:.3g}" for v in vals)
        L.append(f"| {k} | {cel} | {lo:.3g} | {hi:.3g} | {med:.3g} | {rel * 100:.0f} % | **{cls}** |")
    cont = {c: sum(1 for x in linhas if x[6] == c) for c in ("REGRA", "FAIXA", "VARIÁVEL")}
    L += ["", f"Total: {cont}"]
    open(os.path.join(base, "comparacao.md"), "w").write("\n".join(L))
    json.dump({"referencias": nomes, "medidas": alvo}, open(os.path.join(base, "medidas_estilo.json"), "w"), ensure_ascii=False, indent=1)
    print("\n".join(L))


if __name__ == "__main__":
    main()
