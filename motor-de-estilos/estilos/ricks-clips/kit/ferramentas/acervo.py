#!/usr/bin/env python3
"""O acervo de personagens, cenários e objetos (kit/acervo). Veja kit/acervo/ACERVO.md.

    python3 acervo.py listar
    python3 acervo.py registrar PROJETO [--atualizar]

registrar: compara PROJETO/src/acervo com o acervo do kit e copia para o kit o que é novo (cenarios/, objetos/, fotos/)
e os personagens novos de elenco.js. Sem --atualizar nunca sobrescreve uma peça que já existe e mudou: só avisa.
"""
import argparse, filecmp, os, re, shutil, sys

KIT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'acervo')
PASTAS = ('cenarios', 'objetos', 'fotos')


def cabecalho(caminho):
    linhas = []
    for l in open(caminho, encoding='utf-8'):
        if not l.startswith('//'):
            break
        linhas.append(l[2:].strip())
    return ' '.join(linhas)[:220]


def personagens(caminho):
    """nome → texto da entrada, lendo o objeto PERSONAGENS de elenco.js (uma entrada por bloco 'nome: {')."""
    t = open(caminho, encoding='utf-8').read()
    corpo = t[t.index('PERSONAGENS'):]
    out, i = {}, corpo.index('{') + 1
    for m in re.finditer(r'\n  (\w+): \{', corpo):
        ini, prof, j = m.start() + 1, 0, m.end() - 1
        while True:
            c = corpo[j]
            prof += c == '{'; prof -= c == '}'
            j += 1
            if prof == 0:
                break
        out[m.group(1)] = corpo[ini:j].rstrip() + ','
    return out


def listar():
    print('personagens:')
    for nome, txt in personagens(os.path.join(KIT, 'elenco.js')).items():
        m = re.search(r"_sobre: '([^']*)'", txt)
        print(f'  {nome:18s} {m.group(1) if m else ""}')
    for pasta in ('cenarios', 'objetos'):
        print(f'{pasta}:')
        for f in sorted(os.listdir(os.path.join(KIT, pasta))):
            if f.endswith('.js'):
                print(f'  {f[:-3]:18s} {cabecalho(os.path.join(KIT, pasta, f))}')


def registrar(projeto, atualizar):
    src = os.path.join(projeto, 'src', 'acervo')
    if not os.path.isdir(src):
        sys.exit(f'{src} não existe: o projeto não tem acervo (crie as peças em src/acervo/, no formato do ACERVO.md).')
    novos, mudados = [], []
    for pasta in PASTAS:
        os.makedirs(os.path.join(KIT, pasta), exist_ok=True)
        dp = os.path.join(src, pasta)
        if not os.path.isdir(dp):
            continue
        for f in sorted(os.listdir(dp)):
            a, b = os.path.join(dp, f), os.path.join(KIT, pasta, f)
            if not os.path.isfile(a) or f.startswith('.'):
                continue
            if not os.path.exists(b):
                shutil.copy2(a, b); novos.append(f'{pasta}/{f}')
            elif not filecmp.cmp(a, b, shallow=False):
                if atualizar:
                    shutil.copy2(a, b); mudados.append(f'{pasta}/{f} (atualizado)')
                else:
                    mudados.append(f'{pasta}/{f} (mudou no projeto; use --atualizar para levar)')
    ep, ek = os.path.join(src, 'elenco.js'), os.path.join(KIT, 'elenco.js')
    if os.path.exists(ep):
        P, Kp = personagens(ep), personagens(ek)
        faltam = [n for n in P if n not in Kp]
        if faltam:
            t = open(ek, encoding='utf-8').read()
            fim = t.rindex('};')
            t = t[:fim] + ''.join('  ' + P[n].strip() + '\n' for n in faltam) + t[fim:]
            open(ek, 'w', encoding='utf-8').write(t)
            novos += [f'personagem {n}' for n in faltam]
        for n in P:
            if n in Kp and P[n].strip() != Kp[n].strip():
                mudados.append(f'personagem {n} (diferente do acervo; edite elenco.js do kit à mão se a mudança vale para todos)')
    print('novos no acervo:', ', '.join(novos) or 'nenhum')
    if mudados:
        print('diferentes:', '\n  ' + '\n  '.join(mudados))
    if novos:
        print('lembre: acrescente as linhas no catálogo de kit/acervo/ACERVO.md')


ap = argparse.ArgumentParser()
sub = ap.add_subparsers(dest='cmd', required=True)
sub.add_parser('listar')
r = sub.add_parser('registrar'); r.add_argument('projeto'); r.add_argument('--atualizar', action='store_true')
a = ap.parse_args()
listar() if a.cmd == 'listar' else registrar(a.projeto, a.atualizar)
