#!/usr/bin/env python3
"""TESTE DE ACEITE: mede o NOSSO vídeo com as mesmas ferramentas da perícia e compara com as faixas do ESTILO
(medidas_estilo.json, escrito por comparar_referencias.py a partir das 5 referências).

Roda, em PASTA_SAIDA/dados (a mesma sequência da perícia das referências):
  transcrição (copiada de --transcricao, ou transcrever.py)  → transcricao.json
  pericia_quadros.py   → quadros.csv (cadência, câmera, grade)
  pericia_som.py       → som.json (loudness, estéreo, fala)            [pulado com --sem-som]
  pericia_planos.py    → planos.json (tomadas, fases de câmera)
  pares de quadros no meio de cada tomada + pericia_imagem.py → imagem.json (traço, grão, vinheta)
  pericia_legenda.py   → legenda.json                                   [pulado com --sem-legenda]
  analisar_fontes.py   → fontes_resumo.json: cama sob a fala, ducking, efeitos   [só com --faixas=PASTA: as faixas do
                         NOSSO mix, vocals = voz, drums = efeitos, other = cama (.wav ou .flac); o Python precisa de
                         librosa e scipy, escolha com --python-som=CAMINHO]
  juntar_medidas.py    → medidas.json
e compara cada número com a faixa do estilo. Escreve PASTA_SAIDA/aceite.md:
  REGRA e FAIXA  → critério: PASSA se o nosso valor cai entre o mínimo e o máximo das referências (alargado 10 %)
  VARIÁVEL       → só informa (é escolha da história, não do estilo)
  contagens que crescem com a duração (n, cartelas, palavras, tomadas) e medidas de palavra que mudam com o
  idioma (palavras/s, palavras por frase) → só informam.

Uso:
  python3 -I aceite.py NOSSO_VIDEO.mp4 PASTA_SAIDA medidas_estilo.json [--transcricao=ARQ.json] [--idioma=pt]
                       [--sem-legenda] [--sem-som] [--faixas=PASTA_DAS_NOSSAS_FAIXAS] [--python-som=python3]
  python3 -I aceite.py - PASTA_SAIDA medidas_estilo.json --so-comparar=OUTRA/dados/medidas.json
      (não mede nada: só compara um medidas.json já pronto; é como se valida a régua nas próprias referências)
"""
import json
import os
import subprocess
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))

# medidas que não julgam o estilo: crescem com a duração ou dependem do idioma da fala
SO_INFORMA_PREFIXO = ("formato.", "montagem.eventos.", "fala.duracao_s", "fala.palavras", "fala.ultima_palavra_fim_s",
                      "fala.pps", "legenda.cartelas", "montagem.tomadas", "montagem.tomada_max_s",
                      "fontes.efeitos_fortes_n")
SO_INFORMA_SUFIXO = (".n",)
SEM_SOM = ("som.", "fala.")
SEM_LEGENDA = ("legenda.",)
SEM_FAIXAS = ("fontes.",)


def py(script, *args):
    subprocess.run([sys.executable, "-I", os.path.join(AQUI, script), *args], check=True)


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


def probe(video):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,r_frame_rate",
                        "-of", "json", video], capture_output=True, text=True)
    s = json.loads(r.stdout)["streams"][0]
    a, b = s["r_frame_rate"].split("/")
    return int(s["width"]), int(s["height"]), float(a) / float(b)


def medir(video, out, args):
    import numpy as np
    d = os.path.join(out, "dados")
    os.makedirs(d, exist_ok=True)
    sem_som, sem_leg = "--sem-som" in args, "--sem-legenda" in args
    w, h, fps = probe(video)
    tr = [a.split("=", 1)[1] for a in args if a.startswith("--transcricao=")]
    idioma = ([a.split("=", 1)[1] for a in args if a.startswith("--idioma=")] or ["pt"])[0]
    tj = os.path.join(d, "transcricao.json")
    if tr:
        import shutil
        shutil.copy(tr[0], tj)
    elif not sem_som:
        py("transcrever.py", video, d, idioma)
    else:
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video],
                                   capture_output=True, text=True).stdout)
        json.dump({"palavras": [], "frases": [], "duracao": dur}, open(tj, "w"))
    py("pericia_quadros.py", video, d)
    if sem_som:
        json.dump({"ataques_fora_da_fala": []}, open(os.path.join(d, "som.json"), "w"))
    else:
        wav = os.path.join(out, "audio_estereo.wav")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-vn", "-ac", "2", "-ar", "48000", wav], check=True)
        py("pericia_som.py", wav, d)
    py("pericia_planos.py", d)
    P = json.load(open(os.path.join(d, "planos.json")))
    meio = os.path.join(out, "meio")
    os.makedirs(meio, exist_ok=True)
    os.makedirs(os.path.join(out, "pranchas"), exist_ok=True)
    for k, t in enumerate(P["tomadas"], 1):
        a, b = t["de_q"], t["ate_q"]
        m = (a + b) // 2
        for q in (m, min(m + 1, b)):
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{q / fps + 0.001:.4f}", "-i", video, "-frames:v", "1",
                            os.path.join(meio, f"T{k:02d}_q{q:04d}.png")])
    py("pericia_imagem.py", meio, out)  # escreve out/dados/imagem.json
    if sem_leg:
        json.dump({"resumo": {}, "cartelas": []}, open(os.path.join(d, "legenda.json"), "w"))
    else:
        py("pericia_legenda.py", video, d)
    if sem_som:  # juntar_medidas precisa destes campos; ficam nulos e o aceite pula som e fala
        json.dump({"ataques_fora_da_fala": [], "loudness": {"lufs_integrado": None, "pico_real_dbtp": None, "lra": None},
                   "estereo": {"correlacao_ED": None}, "fala": {}, "entre_frases_s": {"mediana": None, "p90": None}},
                  open(os.path.join(d, "som.json"), "w"))
    fx = [a.split("=", 1)[1] for a in args if a.startswith("--faixas=")]
    if fx:
        pys = ([a.split("=", 1)[1] for a in args if a.startswith("--python-som=")] or [sys.executable])[0]
        subprocess.run([pys, os.path.join(AQUI, "analisar_fontes.py"), "--uma", fx[0], tj, os.path.join(d, "fontes_resumo.json")], check=True)
    py("juntar_medidas.py", d, str(w), str(h), str(round(fps)))
    return os.path.join(d, "medidas.json"), fps, np


def main():
    args = sys.argv[1:]
    video, out, estilo = args[0], args[1], args[2]
    os.makedirs(out, exist_ok=True)
    E = json.load(open(estilo))
    refs, faixas = E["referencias"], E["medidas"]
    so = [a.split("=", 1)[1] for a in args if a.startswith("--so-comparar=")]
    if so:
        mj, origem = so[0], so[0]
    else:
        mj, _, _ = medir(video, out, args)
        origem = video
    nosso = achatar(json.load(open(mj)))
    pula = (SEM_SOM if "--sem-som" in args else ()) + (SEM_LEGENDA if "--sem-legenda" in args else ())
    if "fontes" not in json.load(open(mj)):  # sem as faixas do nosso mix, os critérios de som separado não se medem
        pula += SEM_FAIXAS
    crit, info = [], []
    for k in sorted(faixas):
        f = faixas[k]
        if k.startswith(pula):
            continue
        v = nosso.get(k)
        so_info = f["classe"] == "VARIÁVEL" or k.startswith(SO_INFORMA_PREFIXO) or k.endswith(SO_INFORMA_SUFIXO)
        txt = "—" if v is None else f"{v:.3f}".rstrip("0").rstrip(".")
        linha = (k, f["classe"], f"{f['mediana']:g}", f"{f['min']:g} a {f['max']:g}", txt)
        if so_info:
            info.append(linha)
        else:
            ok = v is not None and f["min"] <= v <= f["max"]
            obr = f.get("obrigatorio", True)
            crit.append(linha + ("PASSA" if ok else ("FALHA" if obr else "SINAL"), "sim" if obr else "não"))
    falhas = [c for c in crit if c[5] == "FALHA"]
    sinais = [c for c in crit if c[5] == "SINAL"]
    L = ["# Teste de aceite contra o estilo das referências", "",
         f"Medido: `{origem}` · faixas de `{os.path.basename(estilo)}` ({len(refs)} referências: {', '.join(refs)})", "",
         "## Critérios (REGRA e FAIXA)", "",
         "Obrigatório = nunca reprovou uma referência deixada de fora (`validar_aceite.py`): falha nele REPROVA o vídeo.",
         "Não obrigatório: fora da faixa vira SINAL (olhe o caso e anote o motivo; não reprova sozinho).", "",
         "| medida | classe | obrigatório | mediana das refs | faixa aceita | nosso | resultado |", "|---|---|---|---|---|---|---|"]
    L += [f"| {a} | {b} | {o} | {c} | {d} | {e} | **{r}** |" for a, b, c, d, e, r, o in crit]
    ok = len(crit) - len(falhas) - len(sinais)
    veredito = "APROVADO" if not falhas else "REPROVADO"
    L += ["", f"**{veredito}: {ok} de {len(crit)} dentro da faixa, {len(falhas)} falha(s) obrigatória(s), {len(sinais)} sinal(is).**", ""]
    if falhas:
        L += ["Falhas (corrija a causa, não a faixa): " + ", ".join(f"`{c[0]}` ({c[4]} fora de {c[3]})" for c in falhas), ""]
    if sinais:
        L += ["Sinais (olhe o caso): " + ", ".join(f"`{c[0]}` ({c[4]} fora de {c[3]})" for c in sinais), ""]
    L += ["## Só informa (escolha da história, duração ou idioma)", "", "| medida | classe | mediana das refs | faixa das refs | nosso |",
          "|---|---|---|---|---|"]
    L += [f"| {a} | {b} | {c} | {d} | {e} |" for a, b, c, d, e in info]
    open(os.path.join(out, "aceite.md"), "w").write("\n".join(L) + "\n")
    print("\n".join(L[:6]))
    print(f"{veredito}: {ok} de {len(crit)} dentro; falhas {[c[0] for c in falhas]}; sinais {[c[0] for c in sinais]}")
    json.dump({"veredito": veredito, "passam": ok, "criterios": len(crit), "falhas": [c[0] for c in falhas],
               "sinais": [c[0] for c in sinais]},
              open(os.path.join(out, "aceite.json"), "w"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
