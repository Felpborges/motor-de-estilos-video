#!/usr/bin/env python3
"""Estudo dos roteiros: transcrição literal (idioma original) com tempo + métricas de estrutura, lado a lado.

Para cada referência (PASTA/z*/dados/transcricao.json e som.json):
  - texto literal frase a frase, com início em s e em % do vídeo, palavras, palavras/s e a altura da voz (F0)
    da frase (marca [PERSONAGEM?] quando a F0 passa de 1,35 × a mediana do narrador)
  - métricas: palavras, duração, palavras/s, frases, palavras por frase (mediana, máx.), pausas entre frases,
    1ª frase (palavras), perguntas, exclamações, números falados, marcadores de tempo ("years later", "today",
    "at 15", "the next day", "that night"...), contadores ("two down", "three left"...), frases de 1 a 4 palavras
Escreve PASTA/roteiros.md (literal + métricas) e PASTA/roteiros.json

Uso: python3 -I estudo_roteiro.py PASTA_ZELVA
"""
import glob
import json
import os
import re
import sys

import numpy as np

UN = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
DZ = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()


def num_en(n):
    if n < 20: return UN[n]
    if n < 100: return DZ[n // 10] + ("" if n % 10 == 0 else " " + UN[n % 10])
    if n < 1000: return UN[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + num_en(n % 100))
    if 1100 <= n < 2100 and n % 100: return num_en(n // 100) + " " + num_en(n % 100)  # ano: 1848 = eighteen forty-eight
    if n < 1000000: return num_en(n // 1000) + " thousand" + ("" if n % 1000 == 0 else " " + num_en(n % 1000))
    return num_en(n // 1000000) + " million"


def silabas_en(palavra):
    """Sílabas faladas de uma palavra inglesa (heurística: grupos de vogais, -e mudo; números por extenso)."""
    w = palavra.lower().replace("$", "")
    if re.fullmatch(r"\d+", w.strip(".,!?;:")):
        extra = 2 if "$" in palavra else 0
        return sum(silabas_en(x) for x in num_en(int(w.strip(".,!?;:"))).split()) + extra
    tot = 0
    for parte in re.split(r"[-\s]", w):
        parte = re.sub(r"[^a-z]", "", parte)
        if not parte: continue
        if re.fullmatch(r"\d+", parte): continue
        g = len(re.findall(r"[aeiouy]+", parte))
        if parte.endswith("e") and not parte.endswith(("le", "ee", "ye")) and g > 1: g -= 1
        if parte.endswith("ed") and not parte.endswith(("ted", "ded")) and g > 1: g -= 1
        tot += max(g, 1)
    return max(tot, 1)

NUM = r"\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|millions|billion|\d[\d,.]*)\b"
TEMPO = r"\b((\w+ )?(years?|months?|days?|weeks?|decades?) (later|earlier)|the next (day|morning|night|year)|that night|(one|every) (day|morning|night)|today|now|at (age )?\d+|within (days|weeks|hours)|for (years|days|weeks|\d+ \w+|\w+ (minutes|hours|days|years))|it's \d{4}|in \d{4}|by \d{4}|day \d+|back then|meanwhile|overnight)\b"
CONT = r"\b((one|two|three|four|five|six|seven|eight|nine|ten) (down|left|to go)|all \w+ (are|were) dead|the last one|day \d+)\b"


def main():
    base = sys.argv[1]
    saida, R = [], {}
    for tj in sorted(glob.glob(os.path.join(base, "z*", "dados", "transcricao.json"))):
        ref = tj.split(os.sep)[-3]
        T = json.load(open(tj))
        sj = tj.replace("transcricao.json", "som.json")
        alt = {}
        if os.path.exists(sj):
            for a in json.load(open(sj)).get("altura_por_frase", []):
                if "ini" in a:
                    alt[round(a["ini"], 2)] = a["f0_med"]
        dur = T["duracao"]
        fr = T["frases"]
        f0s = [v for v in alt.values()]
        f0n = float(np.median(f0s)) if f0s else None
        linhas, wpf, pps = [], [], []
        for f in fr:
            nw = len(f["texto"].split())
            wpf.append(nw)
            pps.append(nw / max(f["fim"] - f["ini"], 0.1))
            f0 = alt.get(round(f["ini"], 2))
            pers = f0 and f0n and f0 > 1.35 * f0n
            linhas.append(f"| {f['ini']:.2f} | {100 * f['ini'] / dur:.0f} % | {nw} | {pps[-1]:.1f} | {f0 or '—'} | {'**[PERSONAGEM?]** ' if pers else ''}{f['texto']} |")
        texto = " ".join(f["texto"] for f in fr)
        low = texto.lower()
        gaps = [b["ini"] - a["fim"] for a, b in zip(fr, fr[1:])]
        sil = sum(silabas_en(w["w"]) for w in T["palavras"])
        fala_s = sum(f["fim"] - f["ini"] for f in fr)
        m = {"silabas": sil, "silabas_por_s_total": round(sil / dur, 3), "silabas_por_s_falando": round(sil / fala_s, 3),
             "fala_frac_do_tempo": round(fala_s / dur, 3), "palavras": len(T["palavras"]), "duracao_s": round(dur, 2), "palavras_por_s": round(len(T["palavras"]) / dur, 3),
             "frases": len(fr), "palavras_por_frase_mediana": float(np.median(wpf)), "palavras_por_frase_max": int(max(wpf)),
             "frases_curtas_1a4_frac": round(float(np.mean([w <= 4 for w in wpf])), 3), "pausa_entre_frases_mediana_s": round(float(np.median(gaps)), 3),
             "primeira_frase_palavras": wpf[0], "primeira_palavra_s": T["palavras"][0]["ini"], "fim_ultima_palavra_s": T["palavras"][-1]["fim"],
             "perguntas": texto.count("?"), "exclamacoes": texto.count("!"), "numeros_falados": len(re.findall(NUM, low)),
             "marcadores_de_tempo": [x[0] for x in re.findall(TEMPO, low)], "contadores": [x[0] for x in re.findall(CONT, low)],
             "f0_narrador_mediana": f0n, "frases_personagem": sum(1 for l in linhas if "PERSONAGEM" in l)}
        R[ref] = m
        saida += [f"## {ref}", "", "```", texto, "```", "", "| início | % | palavras | pal/s | F0 Hz | frase (literal) |", "|---|---|---|---|---|---|"] + linhas
        saida += ["", "Métricas: `" + json.dumps(m, ensure_ascii=False) + "`", ""]
    # tabela comparativa
    keys = ["duracao_s", "palavras", "palavras_por_s", "silabas", "silabas_por_s_total", "silabas_por_s_falando", "fala_frac_do_tempo", "frases", "palavras_por_frase_mediana", "palavras_por_frase_max", "frases_curtas_1a4_frac",
            "pausa_entre_frases_mediana_s", "primeira_frase_palavras", "perguntas", "exclamacoes", "numeros_falados", "frases_personagem", "f0_narrador_mediana"]
    tab = ["# Roteiros das referências: transcrição literal (inglês original) e métricas", "",
           "Transcrição: faster-whisper `medium`, idioma forçado `en`, tempo por palavra, a partir da faixa de áudio ORIGINAL "
           "(não dublada) de cada vídeo. Literal: nada corrigido nem traduzido. Frases marcadas [PERSONAGEM?] têm a voz bem mais "
           "aguda que a do narrador (F0 > 1,35 × a mediana) e provavelmente são falas de personagem.", "",
           "| medida | " + " | ".join(R) + " |", "|---|" + "---|" * len(R)]
    for k in keys:
        tab.append(f"| {k} | " + " | ".join(str(R[r][k]) for r in R) + " |")
    tab.append("| marcadores de tempo | " + " | ".join(", ".join(R[r]["marcadores_de_tempo"]) for r in R) + " |")
    tab.append("| contadores | " + " | ".join(", ".join(R[r]["contadores"]) or "—" for r in R) + " |")
    open(os.path.join(base, "roteiros.md"), "w").write("\n".join(tab + [""] + saida))
    json.dump(R, open(os.path.join(base, "roteiros.json"), "w"), ensure_ascii=False, indent=1)
    print("\n".join(tab))


if __name__ == "__main__":
    main()
