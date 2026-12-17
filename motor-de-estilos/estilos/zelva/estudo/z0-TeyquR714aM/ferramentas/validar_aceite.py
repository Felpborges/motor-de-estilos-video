#!/usr/bin/env python3
"""Valida a régua do teste de aceite nas próprias referências, de dois jeitos:

1. AUTOCONSISTÊNCIA: cada referência contra as faixas dos 5 (medidas_estilo.json). Tem de passar em tudo; se não
   passar, o aceite.py e o comparar_referencias.py estão lendo números diferentes.
2. DEIXA-UM-FORA (o teste que importa): as faixas são refeitas com 4 referências (mesma fórmula do
   comparar_referencias.py) e a 5ª, que a régua nunca viu, é julgada. Mostra quais critérios generalizam para um
   vídeo novo no mesmo estilo e quais são apertados demais (falham num vídeo que É do estilo).

Escreve PASTA_ZELVA/validacao_aceite.md.

Uso: python3 -I validar_aceite.py PASTA_ZELVA
"""
import glob
import json
import os
import subprocess
import sys

import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
SO_INFORMA_PREFIXO = ("formato.", "montagem.eventos.", "fala.duracao_s", "fala.palavras", "fala.ultima_palavra_fim_s",
                      "fala.pps", "legenda.cartelas", "montagem.tomadas", "montagem.tomada_max_s",
                      "fontes.efeitos_fortes_n")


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


def faixa(vals):  # a mesma margem do comparar_referencias.py
    vv = np.array(vals)
    lo, hi, med = float(vv.min()), float(vv.max()), float(np.median(vv))
    m = max(0.5 * (hi - lo), 0.05 * abs(med))
    return lo - m, hi + m


def main():
    base = sys.argv[1]
    E = json.load(open(os.path.join(base, "medidas_estilo.json")))
    est = E["medidas"]
    crits = [k for k, f in est.items() if f["classe"] != "VARIÁVEL" and not k.startswith(SO_INFORMA_PREFIXO) and not k.endswith(".n")]
    refs = sorted(glob.glob(os.path.join(base, "z*", "dados", "medidas.json")))
    nomes = [p.split(os.sep)[-3] for p in refs]
    D = [achatar(json.load(open(p))) for p in refs]
    L = ["# Validação do teste de aceite nas 5 referências", "", f"{len(crits)} critérios (REGRA e FAIXA de `medidas_estilo.json`).", ""]

    # 1. autoconsistência, pelo próprio aceite.py
    L += ["## 1. Autoconsistência (cada referência contra as faixas dos 5, via `aceite.py --so-comparar`)", "",
          "| referência | passam |", "|---|---|"]
    for nome, p in zip(nomes, refs):
        out = os.path.join(base, nome, "aceite_auto")
        subprocess.run([sys.executable, "-I", os.path.join(AQUI, "aceite.py"), "-", out, os.path.join(base, "medidas_estilo.json"),
                        f"--so-comparar={p}"], check=True, capture_output=True)
        r = json.load(open(os.path.join(out, "aceite.json")))
        L.append(f"| {nome} | {r['veredito']}: {r['passam']} de {r['criterios']}"
                 + (f" (falham: {', '.join(r['falhas'] + r['sinais'])})" if r["falhas"] or r["sinais"] else "") + " |")

    # 2. deixa-um-fora
    falhas_por_crit = {k: [] for k in crits}
    L += ["", "## 2. Deixa-um-fora (faixa feita com 4, julga o 5º)", "", "| referência julgada | passam | falham |", "|---|---|---|"]
    for i, nome in enumerate(nomes):
        outros = [D[j] for j in range(len(D)) if j != i]
        ok, fal = 0, []
        for k in crits:
            vals = [d[k] for d in outros if k in d]
            v = D[i].get(k)
            if len(vals) < 2 or v is None:
                continue
            lo, hi = (est[k]["min"], est[k]["max"]) if "limite_fixo" in est[k] else faixa(vals)
            if lo <= v <= hi:
                ok += 1
            else:
                fal.append(f"{k} = {v:.3g} (faixa {lo:.3g}–{hi:.3g})")
                falhas_por_crit[k].append(nome)
        L.append(f"| {nome} | {ok} de {ok + len(fal)} | {'; '.join(fal) if fal else '—'} |")
    tot = sum(len(v) for v in falhas_por_crit.values())
    L += ["", "## 3. Critérios que reprovaram uma referência que não viram", "",
          "Um critério que reprova um vídeo do próprio estilo está apertado demais para julgar sozinho: no `aceite.md` uma",
          "falha nele pede olhar o caso, não refazer o vídeo.", "", "| critério | reprovou | classe |", "|---|---|---|"]
    for k, v in sorted(falhas_por_crit.items(), key=lambda kv: -len(kv[1])):
        if v:
            L.append(f"| `{k}` | {', '.join(v)} | {est[k]['classe']} |")
    robustos = [k for k, v in falhas_por_crit.items() if not v]
    n_testes = sum(1 for i in range(len(D)) for k in crits if D[i].get(k) is not None)
    L += ["", f"**{len(robustos)} de {len(crits)} critérios nunca reprovaram uma referência deixada de fora (são os OBRIGATÓRIOS do"
          f" aceite); {tot} reprovações em {n_testes} julgamentos ({100 * (1 - tot / n_testes):.1f} % passam).**"]
    open(os.path.join(base, "validacao_aceite.md"), "w").write("\n".join(L) + "\n")
    json.dump({"robustos": robustos, "apertados": {k: v for k, v in falhas_por_crit.items() if v}},
              open(os.path.join(base, "validacao_aceite.json"), "w"), ensure_ascii=False, indent=1)
    print("\n".join(L))


if __name__ == "__main__":
    main()
