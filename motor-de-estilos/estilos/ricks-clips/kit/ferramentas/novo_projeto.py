#!/usr/bin/env python3
"""Cria um projeto de short animado a partir do modelo do kit.

    python3 novo_projeto.py PASTA_DO_PROJETO [--nome meu-video]

Copia kit/modelo para a pasta, o acervo (kit/acervo) para src/acervo/, grava o nome em motion.json e package.json e cria as pastas som/ e out/.
Depois: cd PASTA && npm install   (uma vez; baixa three, puppeteer-core e a fonte da legenda)
"""
import argparse, json, os, re, shutil, sys

ap = argparse.ArgumentParser(); ap.add_argument('pasta'); ap.add_argument('--nome')
a = ap.parse_args()
modelo = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'modelo')
if os.path.exists(a.pasta) and os.listdir(a.pasta):
    sys.exit(f'A pasta {a.pasta} já existe e não está vazia. Escolha outra.')
shutil.copytree(modelo, a.pasta, dirs_exist_ok=True, ignore=shutil.ignore_patterns('node_modules', 'out', 'cards'))
nome = re.sub(r'[^a-z0-9-]+', '-', (a.nome or os.path.basename(os.path.abspath(a.pasta))).lower()).strip('-') or 'short'
for arq in ('motion.json', 'package.json'):
    p = os.path.join(a.pasta, arq); d = json.load(open(p, encoding='utf-8'))
    d['nome' if arq == 'motion.json' else 'name'] = nome
    json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
acervo = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'acervo')
if os.path.isdir(acervo):                                   # personagens, cenários e objetos já prontos (kit/acervo/ACERVO.md)
    shutil.copytree(acervo, os.path.join(a.pasta, 'src', 'acervo'), dirs_exist_ok=True)
for sub in ('som', 'out'):
    os.makedirs(os.path.join(a.pasta, sub), exist_ok=True)
print(f'projeto "{nome}" criado em {a.pasta}\npróximo passo: cd "{a.pasta}" && npm install')
