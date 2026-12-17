#!/usr/bin/env python3
"""Busca e baixa imagens de licença livre do Wikimedia Commons, com crédito e licença gravados.

  python3 commons.py buscar "termo" ["outro termo" ...]          lista títulos de arquivo
  python3 commons.py baixar PASTA "File:Nome.jpg=apelido" ...      baixa (imagem até 2400 px; vídeo .webm no original) e grava PASTA/creditos.json

Só baixa arquivos cuja licença seja livre (CC0, CC BY, CC BY-SA, domínio público). Os outros são recusados e listados.
"""
import json, os, sys, time, urllib.parse, urllib.request

UA = "doc-style-research/1.0 (local script)"
API = "https://commons.wikimedia.org/w/api.php?"


def get(params):
    u = API + urllib.parse.urlencode({**params, "format": "json"})
    for k in range(5):
        try:
            return json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=40))
        except Exception:
            time.sleep(2 + 3 * k)
    return {}


def buscar(termos):
    for q in termos:
        d = get({"action": "query", "list": "search", "srnamespace": 6, "srlimit": 15, "srsearch": q})
        print("==", q)
        for r in d.get("query", {}).get("search", []):
            print("  ", r["title"])
        time.sleep(1.2)


LIVRE = ("cc0", "cc-by", "cc by", "public domain", "pd", "attribution")


def baixar(pasta, pares):
    os.makedirs(pasta, exist_ok=True)
    cred_p = os.path.join(pasta, "creditos.json")
    cred = json.load(open(cred_p)) if os.path.exists(cred_p) else {}
    for par in pares:
        titulo, _, apelido = par.partition("=")
        d = get({"action": "query", "titles": titulo, "prop": "imageinfo", "iiprop": "url|extmetadata|mime|size",
                 "iiurlwidth": 2400})
        pg = next(iter(d.get("query", {}).get("pages", {}).values()), {})
        ii = (pg.get("imageinfo") or [{}])[0]
        md = ii.get("extmetadata", {})
        lic = md.get("LicenseShortName", {}).get("value", "")
        if not any(x in lic.lower() for x in LIVRE):
            print("RECUSADO (licença):", titulo, "→", lic or "?")
            continue
        # vídeo e áudio: o original (a "thumburl" de um vídeo é só o pôster em JPG); imagem: até 2400 px
        midia = (ii.get("mime") or "").split("/")[0] in ("video", "audio", "application")
        url = ii.get("url") if midia else (ii.get("thumburl") or ii.get("url"))
        ext = os.path.splitext(urllib.parse.urlparse(url).path)[1].lower() or ".jpg"
        nome = (apelido or os.path.splitext(titulo[5:])[0]).replace(" ", "_") + ext
        dest = os.path.join(pasta, nome)
        dados = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=90).read()
        open(dest, "wb").write(dados)
        import re
        autor = re.sub("<[^>]+>", "", md.get("Artist", {}).get("value", "")).strip()
        cred[nome] = {"arquivo": titulo, "licenca": lic, "autor": autor,
                      "fonte": "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(titulo.replace(" ", "_"))}
        print("ok", nome, f"{len(dados) // 1024} KB", lic)
        time.sleep(1.0)
    json.dump(cred, open(cred_p, "w"), indent=1, ensure_ascii=False)


if __name__ == "__main__":
    if sys.argv[1] == "buscar":
        buscar(sys.argv[2:])
    else:
        baixar(sys.argv[2], sys.argv[3:])
