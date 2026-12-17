#!/usr/bin/env python3
"""Mede trilha e efeitos nas faixas SEPARADAS pelo separar_fontes.py (voz, bateria, baixo, outros), em todas as
referências de uma pasta. É o que analisar_trilha.py não consegue fazer na mistura:

  voz × música POR BAIXO da fala   nível da cama enquanto alguém fala, e quanto ela abaixa (ducking) contra as pausas
  curva da música                   janelas de 4 s no vídeo inteiro, não só nos buracos
  pulso                             a bateria tem batida regular? (força da autocorrelação do envelope de ataques)
  tonalidade                        perfil de Krumhansl sobre o croma da música (baixo + outros), com a confiança
  efeitos                           ataques que sobem ≥ 8 dB sobre a linha de base da própria faixa (bateria e outros),
                                    inclusive DEBAIXO da fala; cada um com tempo, faixa, nível contra a voz, duração,
                                    ataque (seco ≤ 60 ms × subida ≥ 200 ms) e brilho (centroide). O som de chicote das referências
                                    é curto (ataque seco, 0,2–0,5 s): o tipo diz a forma do ataque, não o que causou o som.

Escreve PASTA/fontes.md e PASTA/fontes.json. Lê zN-…/fonte/faixas/*.flac e zN-…/dados/transcricao.json, e grava o
resumo de cada uma em zN-…/dados/fontes_resumo.json (o juntar_medidas.py leva para o medidas.json, e daí para a régua).

Uso: python3 analisar_fontes.py PASTA_ZELVA
     python3 analisar_fontes.py --uma PASTA_FAIXAS TRANSCRICAO.json SAIDA_RESUMO.json
       (um vídeo só, ex. o NOSSO mix: PASTA_FAIXAS com vocals = voz, drums = efeitos, other = cama, bass opcional;
        .wav ou .flac. É o que o aceite.py --faixas usa.)
Limite: a separação não é perfeita. Efeito tonal (sino, brilho, corda solta) pode ficar na faixa "outros" e ser
contado como música; um ataque forte da própria música (tímpano, prato) pode ser contado como efeito. Por isso a
lista de efeitos se confere nos quadros (folhas_efeitos.py).
"""
import glob
import json
import os
import sys

import numpy as np

SR = 22050
HOP = 441  # 20 ms
NOTAS = "C C# D D# E F F# G G# A A# B".split()
MAIOR = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88])
MENOR = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17])


def db(x):
    return 20 * np.log10(np.maximum(x, 1e-6))


def rms(y):
    import librosa
    return librosa.feature.rms(y=y, frame_length=2 * HOP, hop_length=HOP, center=True)[0]


def tonalidade(y):
    import librosa
    c = librosa.feature.chroma_cqt(y=y, sr=SR, hop_length=2048).mean(1)
    best = (-2, "", "")
    for i in range(12):
        for perfil, modo in ((MAIOR, "maior"), (MENOR, "menor")):
            r = np.corrcoef(c, np.roll(perfil, i))[0, 1]
            if r > best[0]:
                best = (r, NOTAS[i], modo)
    return {"tom": f"{best[1]} {best[2]}", "confianca_r": round(float(best[0]), 2)}


def pulso(y):
    import librosa
    env = librosa.onset.onset_strength(y=y, sr=SR, hop_length=512)
    env = env - env.mean()
    ac = np.correlate(env, env, "full")[len(env) - 1:]
    ac = ac / (ac[0] + 1e-9)
    fps = SR / 512
    lo, hi = int(fps * 60 / 180), int(fps * 60 / 50)  # 50 a 180 BPM
    k = lo + int(np.argmax(ac[lo:hi]))
    return {"bpm": round(60 * fps / k, 1), "forca": round(float(ac[k]), 3)}


def eventos(e_db, base_db, piso, voz_med, fala, cent, faixa):
    acima = (e_db - base_db >= 8) & (e_db >= piso)
    ev, i, n = [], 0, len(e_db)
    while i < n:
        if not acima[i]:
            i += 1
            continue
        j = i
        while j + 1 < n and (acima[j + 1] or (j + 8 < n and acima[j + 1:j + 8].any())):  # junta buracos < 160 ms
            j += 1
        pk = i + int(np.argmax(e_db[i:j + 1]))
        a = pk
        while a > 0 and e_db[a - 1] < e_db[a] and e_db[pk] - e_db[a - 1] < 20:
            a -= 1
        fim = pk
        while fim + 1 < n and e_db[fim + 1] > base_db[fim + 1] + 3:
            fim += 1
        ev.append({"t": round(a * HOP / SR, 2), "pico_t": round(pk * HOP / SR, 2), "faixa": faixa,
                   "pico_menos_voz_db": round(float(e_db[pk] - voz_med), 1), "sobre_a_base_db": round(float(e_db[pk] - base_db[pk]), 1),
                   "dur_s": round((fim - a + 1) * HOP / SR, 2), "ataque_s": round((pk - a) * HOP / SR, 2),
                   "centroide_hz": int(cent[min(pk, len(cent) - 1)]), "sob_fala": bool(fala[pk])})
        i = j + 1
    return ev


def main():
    base = sys.argv[1]
    R, L = {}, ["# Trilha e efeitos medidos nas faixas separadas (Demucs htdemucs)", "",
                "Voz = faixa vocals (narrador e personagens). Música = baixo + outros. Efeitos = ataques na bateria e em outros que",
                "sobem ≥ 8 dB sobre a linha de base de 2 s da própria faixa, em qualquer ponto do vídeo, inclusive debaixo da fala.", ""]
    if sys.argv[1] == "--uma":
        P, tj, saida = sys.argv[2], sys.argv[3], sys.argv[4]
        r = medir(P, json.load(open(tj)))
        json.dump(resumo(r), open(saida, "w"), ensure_ascii=False, indent=1)
        print(json.dumps(resumo(r), ensure_ascii=False))
        return
    for P in sorted(glob.glob(os.path.join(base, "z*", "fonte", "faixas"))):
        ref = P.split(os.sep)[-3]
        T = json.load(open(os.path.join(base, ref, "dados", "transcricao.json")))
        r = medir(P, T)
        R[ref] = r
        json.dump(resumo(r), open(os.path.join(base, ref, "dados", "fontes_resumo.json"), "w"), ensure_ascii=False, indent=1)
        juntos = r["efeitos"]
        janelas = r["curva_musica_4s_db"]
        L += [f"## {ref}", "",
              f"voz {r['voz_db']} dB · música sob a fala {r['musica_sob_fala_db']} dB · nas pausas {r['musica_nas_pausas_db']} dB · "
              f"**voz − música sob a fala {r['voz_menos_musica_sob_fala_db']} dB** · ducking {r['ducking_db']} dB · "
              f"tom {r['tonalidade_musica']['tom']} (r {r['tonalidade_musica']['confianca_r']}) · "
              f"ataques da bateria na grade do pulso {r['bateria_na_grade_frac']} (acaso ≈ 0,24: sem batida) · centroide da música {r['centroide_musica_hz']} Hz",
              "", "curva da música (4 s, dB): " + " ".join(f"{v:g}" for v in janelas), "",
              f"**{r['n_efeitos']} ataques** ({r['efeitos_por_min']}/min), {r['n_sob_fala']} debaixo da fala; "
              f"**fortes (≥ 12 dB sobre a base e ≥ −15 dB da voz): {resumo(r)['efeitos_fortes_n']}** "
              f"({resumo(r)['efeitos_fortes_por_min']}/min, {round(100 * resumo(r)['efeitos_fortes_sob_fala_frac'])} % debaixo da fala)", "",
              "| t (s) | faixa | tipo | pico − voz (dB) | sobre a base (dB) | dur (s) | ataque (s) | centroide (Hz) | sob a fala |",
              "|---|---|---|---|---|---|---|---|---|"]
        L += [f"| {e['t']} | {e['faixa']} | {e['tipo']} | {e['pico_menos_voz_db']:+} | {e['sobre_a_base_db']} | {e['dur_s']} | {e['ataque_s']} | "
              f"{e['centroide_hz']} | {'sim' if e['sob_fala'] else '—'} |" for e in juntos]
        L.append("")
    json.dump(R, open(os.path.join(base, "fontes.json"), "w"), ensure_ascii=False, indent=1)
    open(os.path.join(base, "fontes.md"), "w").write("\n".join(L) + "\n")
    for ref, r in R.items():
        print(ref, resumo(r))


def carregar(P, k, n=None):
    import librosa
    for ext in ("flac", "wav"):
        f = os.path.join(P, f"{k}.{ext}")
        if os.path.exists(f):
            return librosa.load(f, sr=SR, mono=True)[0]
    return None


def resumo(r):
    f = [e for e in r["efeitos"] if e["sobre_a_base_db"] >= 12 and e["pico_menos_voz_db"] >= -15]
    dur_min = len(r["curva_musica_4s_db"]) * 4 / 60
    c = np.array(r["curva_musica_4s_db"])
    return {"voz_menos_musica_sob_fala_db": r["voz_menos_musica_sob_fala_db"], "ducking_db": r["ducking_db"],
            "centroide_musica_hz": r["centroide_musica_hz"], "musica_p90_menos_p10_db": round(float(np.percentile(c, 90) - np.percentile(c, 10)), 1),
            "bateria_na_grade_frac": r["bateria_na_grade_frac"], "efeitos_fortes_n": len(f),
            "efeitos_fortes_por_min": round(len(f) / dur_min, 1),
            "efeitos_fortes_sob_fala_frac": round(float(np.mean([e["sob_fala"] for e in f])), 3) if f else 0.0,
            "efeitos_fortes_pico_menos_voz_p50": round(float(np.median([e["pico_menos_voz_db"] for e in f])), 1) if f else None,
            "tonalidade": r["tonalidade_musica"]["tom"]}


def medir(P, T):
    import librosa
    from scipy.ndimage import median_filter
    if True:
        st = {k: carregar(P, k) for k in ("vocals", "drums", "bass", "other")}
        n = max(len(v) for v in st.values() if v is not None)
        st = {k: (np.zeros(n, np.float32) if v is None else np.pad(v, (0, max(0, n - len(v))))) for k, v in st.items()}
        st = {k: v[:n] for k, v in st.items()}
        musica = st["bass"] + st["other"]
        E = {k: db(rms(v)) for k, v in st.items()}
        E["musica"] = db(rms(musica))
        m = len(E["vocals"])
        t = np.arange(m) * HOP / SR
        fala = np.zeros(m, bool)
        for w in T["palavras"]:
            fala[(t >= w["ini"]) & (t <= w["fim"] + 0.05)] = True
        pausa = ~fala & (t > 0.3) & (t < t[-1] - 0.3)
        voz_med = float(np.median(E["vocals"][fala]))
        mus_fala, mus_pausa = float(np.median(E["musica"][fala])), float(np.median(E["musica"][pausa])) if pausa.any() else None
        bat_fala = float(np.median(E["drums"][fala]))
        janelas = [round(float(np.median(E["musica"][(t >= a) & (t < a + 4)])), 1) for a in np.arange(0, t[-1] - 1, 4)]
        cent = {k: librosa.feature.spectral_centroid(y=st[k], sr=SR, hop_length=HOP)[0] for k in ("drums", "other")}
        evs = []
        piso = voz_med - 30
        for k in ("drums", "other"):
            bl = median_filter(E[k], size=int(2 * SR / HOP), mode="nearest")
            evs += eventos(E[k], bl, piso, voz_med, fala, cent[k], k)
        evs.sort(key=lambda e: e["t"])
        juntos = []
        for e in evs:  # mesmo evento nas duas faixas (< 120 ms): fica o mais forte, anota as duas
            if juntos and abs(e["t"] - juntos[-1]["t"]) < 0.12:
                if e["pico_menos_voz_db"] > juntos[-1]["pico_menos_voz_db"]:
                    e["faixa"] = f"{e['faixa']}+{juntos[-1]['faixa']}"
                    juntos[-1] = e
                else:
                    juntos[-1]["faixa"] = f"{juntos[-1]['faixa']}+{e['faixa']}"
                continue
            juntos.append(e)
        for e in juntos:
            e["tipo"] = "ataque seco" if e["ataque_s"] <= 0.06 else ("subida" if e["ataque_s"] >= 0.2 else "ataque médio")
        on = librosa.onset.onset_detect(y=st["drums"], sr=SR, hop_length=512, units="time")
        per = 60 / pulso(st["drums"])["bpm"]
        fase = ((on - on[0]) / per) % 1 if len(on) > 1 else np.array([0.5])
        na_grade = round(float((np.minimum(fase, 1 - fase) < 0.12).mean()), 3)
        r = {"voz_db": round(voz_med, 1), "musica_sob_fala_db": round(mus_fala, 1), "bateria_na_grade_frac": na_grade,
             "musica_nas_pausas_db": None if mus_pausa is None else round(mus_pausa, 1),
             "voz_menos_musica_sob_fala_db": round(voz_med - mus_fala, 1),
             "ducking_db": None if mus_pausa is None else round(mus_pausa - mus_fala, 1),
             "bateria_sob_fala_menos_voz_db": round(bat_fala - voz_med, 1),
             "curva_musica_4s_db": janelas, "pulso_bateria": pulso(st["drums"]), "pulso_musica": pulso(musica),
             "tonalidade_musica": tonalidade(musica), "centroide_musica_hz": int(np.median(librosa.feature.spectral_centroid(y=musica, sr=SR)[0])),
             "efeitos": juntos, "n_efeitos": len(juntos), "n_sob_fala": sum(e["sob_fala"] for e in juntos),
             "efeitos_por_min": round(len(juntos) / (t[-1] / 60), 1)}
        return r


if __name__ == "__main__":
    main()
