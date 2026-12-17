#!/usr/bin/env python3
"""Cria um projeto de vídeo novo a partir do motor da skill (kit/modelo).

  python3 novo_projeto.py ~/documentarios/<slug> --nome <slug>
      projeto com o MOLDE DA ABERTURA (16,32 s, os tempos calibrados) e placas de teste no lugar das imagens;
      já renderiza: troque as placas pelas imagens do tema e o texto pelo do roteiro.
  python3 novo_projeto.py <destino> --nome <slug> --exemplo abertura-asml --assets-de <pasta com as imagens>
      projeto a partir de um exemplo de kit/exemplos/, copiando só as imagens que o roteiro usa.

Opções:
  --modulos-de <pasta>/node_modules   copia os módulos de outro projeto (sem internet) em vez de rodar npm install
  --sem-npm                           não instala nada (rode "npm install" depois, dentro do projeto)
  --forcar                            aceita destino dentro de pasta sincronizada (iCloud, OneDrive, Dropbox)

Roda em macOS, Windows e Linux (Python 3.9+, Pillow; Node 18+ e ffmpeg no PATH para renderizar).
"""
import argparse, json, os, shutil, subprocess, sys
from pathlib import Path

KIT = Path(__file__).resolve().parent.parent
MODELO = KIT / 'modelo'
PROIBIDO = ('/cal/', '\\cal\\', '/ref/', '\\ref\\')          # camadas e placas extraídas da referência: nunca entram num projeto


def sincronizada(p: Path) -> bool:
    s = str(p).lower()
    if any(k in s for k in ('mobile documents', 'icloud', 'onedrive', 'dropbox', 'google drive')): return True
    casa = Path.home()
    # no macOS, Mesa e Documentos costumam estar no iCloud ("otimizar armazenamento" tira arquivos do disco e o render trava)
    return sys.platform == 'darwin' and any(str(p).startswith(str(casa / d)) for d in ('Desktop', 'Documents'))


def placas(destino: Path):
    """Imagens de teste do molde (cinza, com o que cada uma deve virar). Não são da referência."""
    from PIL import Image, ImageDraw, ImageFont
    d = destino / 'assets' / 'molde'; d.mkdir(parents=True, exist_ok=True)
    def fonte(s):
        try: return ImageFont.truetype('DejaVuSans-Bold.ttf', s)
        except OSError:
            try: return ImageFont.truetype('arialbd.ttf', s)
            except OSError: return ImageFont.load_default(size=s) if hasattr(ImageFont, 'load_default') else None
    def quadro(nome, rot, w=1920, h=1080, base=(46, 44, 50), luz=(120, 112, 118)):
        im = Image.new('RGB', (w, h), base); g = ImageDraw.Draw(im)
        for y in range(h):                                     # céu claro em cima, chão escuro: dá o que medir no acabamento
            k = 1 - y / h; g.line([(0, y), (w, y)], fill=tuple(int(b + (l - b) * k * k) for b, l in zip(base, luz)))
        for x in range(0, w, 160): g.line([(x, 0), (x, h)], fill=(70, 70, 76), width=2)
        for y in range(0, h, 160): g.line([(0, y), (w, y)], fill=(70, 70, 76), width=2)
        g.text((80, h - 220), rot, fill=(235, 232, 228), font=fonte(72))
        g.text((80, h - 120), 'placa de teste: troque pela imagem do tema', fill=(200, 196, 190), font=fonte(40))
        im.save(d / nome, quality=92)
    quadro('arquivo_medio.jpg', 'ARQUIVO - plano medio')
    quadro('arquivo_aberto.jpg', 'ARQUIVO - plano aberto')
    for i, r in enumerate(('lugar', 'produto', 'bastidor', 'conflito'), 1): quadro(f'foto{i}.jpg', f'FOTO {i} - {r}', 1600, 1100)   # sem acento: a fonte reserva pode não ter
    for i, nome in enumerate(('MARCA A', 'MARCA B', 'MARCA C'), 1):     # logos: texto branco sobre transparente
        f = fonte(150); im = Image.new('RGBA', (900, 260), (0, 0, 0, 0)); g = ImageDraw.Draw(im)
        g.rounded_rectangle([10, 10, 890, 250], 40, outline=(255, 255, 255, 255), width=14); g.text((70, 40), nome, fill=(255, 255, 255, 255), font=f)
        im.save(d / f'logo{i}.png')
    im = Image.new('RGBA', (400, 400), (0, 0, 0, 0)); g = ImageDraw.Draw(im)   # ícone do selo (vira a cor do anel)
    g.ellipse([60, 60, 340, 340], fill=(255, 255, 255, 255)); g.ellipse([140, 140, 260, 260], fill=(0, 0, 0, 0)); im.save(d / 'selo.png')


def caminhos(obj):
    if isinstance(obj, dict):
        for v in obj.values(): yield from caminhos(v)
    elif isinstance(obj, list):
        for v in obj: yield from caminhos(v)
    elif isinstance(obj, str) and obj.startswith('/assets/'): yield obj


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('destino'); ap.add_argument('--nome', required=True)
    ap.add_argument('--exemplo'); ap.add_argument('--assets-de'); ap.add_argument('--modulos-de')
    ap.add_argument('--sem-npm', action='store_true'); ap.add_argument('--forcar', action='store_true')
    a = ap.parse_args()
    dest = Path(a.destino).expanduser().resolve()
    if sincronizada(dest) and not a.forcar:
        sys.exit(f'O destino {dest} parece estar numa pasta sincronizada (iCloud/OneDrive/Dropbox). O sistema tira arquivos do disco\n'
                 f'e o render trava esperando o download. Use, por exemplo, {Path.home() / "documentarios" / a.nome}\n(ou --forcar, se tiver certeza).')
    if dest.exists() and any(dest.iterdir()): sys.exit(f'{dest} já existe e não está vazio.')
    dest.mkdir(parents=True, exist_ok=True)
    shutil.copytree(MODELO, dest, dirs_exist_ok=True, ignore=shutil.ignore_patterns('node_modules', 'out', '.DS_Store'))
    (dest / 'motion.json').write_text(json.dumps({'nome': a.nome, 'largura': 1920, 'altura': 1080, 'fps': 25}, ensure_ascii=False), encoding='utf-8')
    pk = json.loads((dest / 'package.json').read_text(encoding='utf-8')); pk['name'] = a.nome
    (dest / 'package.json').write_text(json.dumps(pk, ensure_ascii=False, indent=2), encoding='utf-8')
    for sub in ('assets', 'som', 'out'): (dest / sub).mkdir(exist_ok=True)

    if a.exemplo:
        ex = KIT / 'exemplos' / a.exemplo
        if not ex.is_dir(): sys.exit(f'exemplo {a.exemplo} não existe em {KIT / "exemplos"}')
        shutil.copy(ex / 'roteiro.json', dest / 'roteiro.json')
        if (ex / 'creditos.json').exists(): shutil.copy(ex / 'creditos.json', dest / 'assets' / 'creditos.json')
        rot = json.loads((dest / 'roteiro.json').read_text(encoding='utf-8'))
        usados = sorted(set(caminhos(rot)))
        if a.assets_de:
            org = Path(a.assets_de).expanduser().resolve(); faltam = []
            for c in usados:
                if any(x in c for x in PROIBIDO): sys.exit(f'recusado: {c} vem de pasta de calibração (imagem da referência)')
                rel = c[len('/assets/'):]; s = org / rel
                if s.is_dir(): shutil.copytree(s, dest / 'assets' / rel, dirs_exist_ok=True)
                elif s.exists(): (dest / 'assets' / rel).parent.mkdir(parents=True, exist_ok=True); shutil.copy(s, dest / 'assets' / rel)
                else: faltam.append(c)
            if faltam: print('AVISO: não achei em', org, '→', ', '.join(faltam))
        else: print('Imagens que o roteiro espera em assets/:', ', '.join(usados) or 'nenhuma')
    else:
        placas(dest)
        print('Molde da abertura com placas de teste em assets/molde/ (troque pelas imagens do tema).')

    if a.modulos_de:
        org = Path(a.modulos_de).expanduser().resolve()
        if not (org / 'three').is_dir(): sys.exit(f'{org} não parece um node_modules com o three')
        shutil.copytree(org, dest / 'node_modules', symlinks=True)
    elif not a.sem_npm:
        npm = shutil.which('npm') or shutil.which('npm.cmd')
        if not npm: print('npm não encontrado: instale o Node 18+ e rode "npm install" dentro do projeto.')
        else: subprocess.run([npm, 'install', '--no-audit', '--no-fund'], cwd=dest, check=True)
    print(f'\nProjeto pronto em {dest}\n  cd "{dest}"\n  python3 "{KIT / "ferramentas" / "checar.py"}"\n'
          f'  node render.mjs at 1 6 9 12 14            (quadros avulsos em out/teste/)\n  node render.mjs video --w=960             (rascunho)')


if __name__ == '__main__':
    main()
