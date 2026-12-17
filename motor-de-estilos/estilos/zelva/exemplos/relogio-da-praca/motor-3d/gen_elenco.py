"""Gera os .sculta dos 4 personagens de "O relógio da praça" (versão Sculta, sem Blender).

Convenção (Sculta, Z para cima, metros, personagem olhando para -Y):
cada peça tem a articulação na origem e o nome diz o osso: pel_ (quadril), tor_ (tronco, pivô na cintura),
cab_ (cabeça, pivô na base do pescoço), bs_ (braço, pivô no ombro), ab_ (antebraço, pivô no cotovelo),
mao_ / maop_ (mão aberta / mão apontando, pivô no pulso), cx_ (coxa, pivô no quadril), cn_ (canela, pivô no
joelho), pe_ (pé, pivô no tornozelo). Braço e perna são modelados só do lado direito; o three.js espelha.
Formas exageradas, como na referência: nariz grande, orelha grande, mão grande, silhueta de bloco.
"""
from pathlib import Path

AQUI = Path(__file__).parent / "sculta"
PELE = (0.93, 0.56, 0.58)
NARIZ = (0.90, 0.44, 0.49)


def m(nome, cor):
    return f'mat("{nome}", color=({cor[0]:.3f}, {cor[1]:.3f}, {cor[2]:.3f}))'


def seg(nome, mat, cor, r_top, r_bot, L, bola=True, segs=28):
    """Segmento de membro da origem até -L (cone afinando) com bola na articulação."""
    s = f"{nome} = cone({r_bot}, {r_top}, {L}, segs={segs}) | move(0, 0, {-L / 2:.4f})"
    if bola:
        s += f"\n  | add(sphere({r_top * 1.02:.4f}, segs={segs}, rings=16))"
    return s + f"\n  | {m(mat, cor)}"


def mao(prefixo, cor, w, d, h, polegar=True):
    """Mão em luva (bloco arredondado) pendurada do pulso, polegar para a frente e para dentro."""
    s = (f"{prefixo}_pele = box({w}, {d}, {h}) | subsurf(levels=2) | scale(1.12, 1.15, 1.12) | move(0, 0, {-h * 0.52:.4f})")
    if polegar:
        s += (f"\n  | add(sphere({w * 0.28:.4f}, segs=16, rings=10) | scale(1, 1, 1.9) | rot(-25, 0, 0),"
              f" at=({w * 0.32:.4f}, {-d * 0.62:.4f}, {-h * 0.42:.4f}))")
    return s + f"\n  | {m('pele', cor)}"


def mao_aponta(cor, w, d, h):
    """Punho fechado com o indicador esticado para baixo (com o braço erguido, aponta para cima)."""
    return (f"maop_pele = box({w}, {d * 1.2}, {h * 0.62}) | subsurf(levels=2) | scale(1.12, 1.12, 1.15) | move(0, 0, {-h * 0.34:.4f})\n"
            f"  | add(cyl({w * 0.17:.4f}, {h * 0.75:.4f}, segs=14) | move(0, 0, {-h * 0.62 - h * 0.37:.4f})"
            f" | add(sphere({w * 0.17:.4f}, segs=12, rings=8), at=(0, 0, {-h * 1.36:.4f})), at=({-w * 0.25:.4f}, {-d * 0.2:.4f}, 0))\n"
            f"  | add(sphere({w * 0.27:.4f}, segs=14, rings=10) | scale(1, 1, 1.6), at=({w * 0.3:.4f}, {-d * 0.6:.4f}, {-h * 0.32:.4f}))\n"
            f"  | {m('pele', cor)}")


# ------------------------------------------------------------------ Seu Dirceu: relojoeiro, baixo e largo
def dirceu():
    calca, colete, camisa = (0.21, 0.28, 0.34), (0.80, 0.61, 0.22), (0.96, 0.94, 0.87)
    sapato, cabelo = (0.43, 0.26, 0.16), (0.97, 0.97, 0.95)
    L = [
        "# Seu Dirceu (1,58 m). Medidas em DIRCEU no motor.",
        f"pel_calca = sphere(0.25, segs=36, rings=20) | scale(1.18, 0.86, 0.62) | {m('calca', calca)}",
        f"tor_colete = sphere(0.34, segs=40, rings=24) | scale(1.14, 0.92, 0.98) | move(0, 0, 0.25)\n"
        f"  | add(sphere(0.30, segs=36, rings=20) | scale(1.15, 0.9, 0.6), at=(0, 0, 0.04)) | {m('colete', colete)}",
        f"tor_camisa = sphere(0.24, segs=36, rings=20) | scale(1.62, 0.88, 0.62) | move(0, 0.01, 0.46)\n"
        f"  | add(cyl(0.10, 0.10, segs=24), at=(0, 0, 0.58)) | {m('camisa', camisa)}",
        # cabeça
        f"cab_pele = sphere(0.19, segs=44, rings=28) | scale(1.06, 0.96, 1.08) | move(0, 0, 0.20)\n"
        f"  | add(sphere(0.18, segs=36, rings=20) | scale(1.16, 0.92, 0.72), at=(0, -0.015, 0.09))\n"
        f"  | add(cyl(0.11, 0.12, segs=24), at=(0, 0, 0.0)) | {m('pele', PELE)}",
        f"cab_orelhas = [sphere(0.065, segs=20, rings=12) | scale(0.45, 0.8, 1.15) | rot(0, 0, s*-12) | move(s*0.205, 0.01, 0.19) for s in [-1, 1]] | {m('pele', PELE)}",
        f"cab_nariz = sphere(0.082, segs=28, rings=18) | scale(1.0, 1.05, 0.95) | move(0, -0.20, 0.155) | {m('nariz', NARIZ)}",
        f"cab_cabelo = [sphere(0.075, segs=20, rings=12) | scale(0.75, 1.15, 0.9) | move(s*0.175, 0.04, 0.27) for s in [-1, 1]]"
        f" + [sphere(0.06, segs=18, rings=10) | scale(0.8, 1.1, 0.9) | move(s*0.155, 0.10, 0.20) for s in [-1, 1]]"
        f" | {m('cabelo', cabelo)}",
        f"cab_faixa = torus(0.195, 0.011, segs=48, rings=8) | scale(1.06, 0.97, 1) | rot(-8, 0, 0) | move(0, 0, 0.335) | {m('faixa', (0.33, 0.21, 0.14))}",
        f"cab_lupa = cyl(0.047, 0.05, segs=28, axis=y) | move(0, -0.21, 0.36) | add(torus(0.047, 0.012, segs=28, rings=8) | rot(90, 0, 0), at=(0, -0.236, 0.36)) | {m('lupa', (0.80, 0.61, 0.24))}",
        f"cab_lente = cyl(0.037, 0.01, segs=24, axis=y) | move(0, -0.238, 0.36) | {m('lente', (0.42, 0.58, 0.68))}",
        # braço
        seg("bs_camisa", "camisa", camisa, 0.105, 0.098, 0.26),
        f"bs_punho = torus(0.096, 0.03, segs=28, rings=10) | move(0, 0, -0.235) | {m('camisa', camisa)}",
        seg("ab_pele", "pele", PELE, 0.094, 0.072, 0.24),
        mao("mao", PELE, 0.11, 0.065, 0.15),
        # perna
        seg("cx_calca", "calca", calca, 0.145, 0.128, 0.30),
        seg("cn_calca", "calca", calca, 0.128, 0.118, 0.26),
        f"pe_sapato = box(0.14, 0.30, 0.10) | subsurf(levels=2) | scale(1.15, 1.05, 1.1) | move(0, -0.07, -0.035) | {m('sapato', sapato)}",
    ]
    return L


# ------------------------------------------------------------------ Bia: menina, cabeça grande, galochas verdes
def bia():
    macacao, camiseta, galocha, cabelo = (0.45, 0.53, 0.61), (0.96, 0.93, 0.82), (0.32, 0.72, 0.30), (0.29, 0.19, 0.14)
    L = [
        "# Bia (1,08 m).",
        f"pel_macacao = sphere(0.13, segs=32, rings=18) | scale(1.12, 0.84, 0.72) | {m('macacao', macacao)}",
        f"tor_camiseta = sphere(0.135, segs=32, rings=18) | scale(1.12, 0.82, 1.12) | move(0, 0, 0.17) | {m('camiseta', camiseta)}",
        f"tor_macacao = box(0.20, 0.13, 0.17) | subsurf(levels=2) | scale(1.15, 1.18, 1.1) | move(0, -0.012, 0.08)\n"
        f"  | add([box(0.03, 0.02, 0.16) | rot(0, 0, 0) | move(s*0.065, -0.105, 0.20) for s in [-1, 1]]) | {m('macacao', macacao)}",
        f"tor_botoes = [sphere(0.012, segs=10, rings=6) | move(s*0.065, -0.118, 0.14) for s in [-1, 1]] | {m('botao', (0.75, 0.75, 0.72))}",
        f"cab_pele = sphere(0.165, segs=44, rings=28) | scale(1.0, 0.96, 1.02) | move(0, 0, 0.175)\n"
        f"  | add(cyl(0.05, 0.06, segs=20), at=(0, 0, 0.0)) | {m('pele', PELE)}",
        f"cab_orelhas = [sphere(0.045, segs=18, rings=10) | scale(0.5, 0.8, 1.1) | move(s*0.165, 0.0, 0.16) for s in [-1, 1]] | {m('pele', PELE)}",
        f"cab_nariz = sphere(0.03, segs=18, rings=10) | scale(1.1, 1.0, 0.9) | move(0, -0.163, 0.15) | {m('nariz', NARIZ)}",
        f"cab_cabelo = sphere(0.182, segs=44, rings=26) | scale(1.04, 1.0, 1.0) | move(0, 0.018, 0.195)\n"
        f"  | cut(box(0.6, 0.30, 0.20), at=(0, -0.17, 0.09))\n"
        f"  | cut(box(0.24, 0.16, 0.10), at=(0, -0.17, 0.23))\n"
        f"  | add([sphere(0.048, segs=16, rings=10) | scale(1.0, 0.55, 1.25) | rot(0, x*25, 0) | move(x*0.105, -0.14, 0.245) for x in [-0.95, -0.5, 0.0, 0.5, 0.95]])\n"
        f"  | add([cone(0.0, 0.022, 0.05, segs=8) | rot(a, b, 0) | move(c, d, 0.36) for (a, b, c, d) in [(25, 0, 0, -0.04), (-20, 15, 0.04, 0.05), (10, -30, -0.06, 0.0)]])\n"
        f"  | add([sphere(0.062, segs=18, rings=10) | scale(0.9, 1.0, 1.25) | move(s*0.2, 0.06, 0.06) for s in [-1, 1]]) | {m('cabelo', cabelo)}",
        f"cab_lacos = [torus(0.03, 0.01, segs=16, rings=6) | rot(0, 90, 0) | move(s*0.188, 0.05, 0.115) for s in [-1, 1]] | {m('laco', (0.85, 0.33, 0.30))}",
        seg("bs_pele", "pele", PELE, 0.042, 0.036, 0.15),
        f"bs_manga = cone(0.05, 0.055, 0.075, segs=24) | move(0, 0, -0.03) | add(sphere(0.056, segs=20, rings=12)) | {m('camiseta', camiseta)}",
        seg("ab_pele", "pele", PELE, 0.036, 0.030, 0.13),
        mao("mao", PELE, 0.055, 0.035, 0.075),
        seg("cx_macacao", "macacao", macacao, 0.068, 0.060, 0.17),
        f"cx_barra = torus(0.058, 0.016, segs=24, rings=8) | move(0, 0, -0.16) | {m('macacao', macacao)}",
        seg("cn_pele", "pele", PELE, 0.044, 0.04, 0.06, bola=True),
        f"cn_galocha = cone(0.074, 0.08, 0.13, segs=28) | move(0, 0, -0.105) | add(torus(0.078, 0.012, segs=28, rings=8), at=(0, 0, -0.04)) | {m('galocha', galocha)}",
        f"pe_galocha = box(0.10, 0.20, 0.07) | subsurf(levels=2) | scale(1.15, 1.05, 1.1) | move(0, -0.04, -0.03) | {m('galocha', galocha)}",
    ]
    return L


# ------------------------------------------------------------------ Américo: prefeito alto e magro, nariz enorme
def americo():
    terno, camisa, gravata, cabelo = (0.13, 0.28, 0.28), (0.96, 0.95, 0.92), (0.80, 0.15, 0.16), (0.62, 0.62, 0.62)
    L = [
        "# Prefeito Américo (1,96 m).",
        f"pel_terno = sphere(0.15, segs=32, rings=18) | scale(1.12, 0.82, 0.65) | {m('terno', terno)}",
        f"tor_terno = box(0.36, 0.21, 0.62) | subsurf(levels=2) | scale(1.12, 1.12, 1.08) | move(0, 0, 0.31)\n"
        f"  | add(sphere(0.12, segs=24, rings=14) | scale(1.9, 1.0, 0.55), at=(0, 0, 0.56)) | {m('terno', terno)}",
        f"tor_lapela = [box(0.055, 0.02, 0.30) | rot(0, s*-14, 0) | move(s*0.075, -0.122, 0.43) for s in [-1, 1]] | {m('lapela', (0.09, 0.20, 0.20))}",
        f"tor_camisa = extrude2d([(-0.06, 0.0), (0.06, 0.0), (0.0, -0.19)], -0.005, 0.005) | rot(90, 0, 0) | move(0, -0.118, 0.62)\n"
        f"  | add(cyl(0.062, 0.09, segs=24), at=(0, 0, 0.64)) | {m('camisa', camisa)}",
        f"tor_gravata = [cone(0.0, 0.032, 0.055, segs=4) | rot(0, s*90, 0) | move(s*0.028, -0.132, 0.595) for s in [-1, 1]] + [sphere(0.014, segs=10, rings=6) | move(0, -0.134, 0.595)] | {m('gravata', gravata)}",
        f"tor_corrente = torus(0.05, 0.004, segs=24, rings=6) | scale(1, 1, 0.4) | rot(90, 0, 0) | move(0.07, -0.118, 0.27) | {m('lupa', (0.84, 0.66, 0.26))}",
        f"cab_pele = sphere(0.125, segs=44, rings=28) | scale(0.9, 0.95, 1.5) | move(0, 0, 0.19)\n"
        f"  | add(cyl(0.055, 0.08, segs=20), at=(0, 0, 0.0)) | {m('pele', PELE)}",
        f"cab_orelhas = [sphere(0.055, segs=18, rings=10) | scale(0.45, 0.75, 1.3) | move(s*0.118, 0.01, 0.2) for s in [-1, 1]] | {m('pele', PELE)}",
        f"cab_nariz = sphere(0.05, segs=28, rings=18) | scale(0.62, 2.1, 1.0) | rot(28, 0, 0) | move(0, -0.175, 0.17) | {m('nariz', NARIZ)}",
        f"cab_cabelo = sphere(0.13, segs=40, rings=24) | scale(0.98, 1.05, 0.75) | move(0, 0.025, 0.31)\n"
        f"  | cut(box(0.4, 0.2, 0.18), at=(0, -0.13, 0.22))\n"
        f"  | add(sphere(0.07, segs=20, rings=12) | scale(0.8, 1.3, 1.0), at=(0, -0.05, 0.37)) | {m('cabelo', cabelo)}",
        seg("bs_terno", "terno", terno, 0.06, 0.052, 0.33),
        seg("ab_terno", "terno", terno, 0.052, 0.046, 0.29),
        f"ab_punho = cyl(0.043, 0.035, segs=20) | move(0, 0, -0.30) | {m('camisa', camisa)}",
        mao("mao", PELE, 0.07, 0.04, 0.13),
        mao_aponta(PELE, 0.07, 0.04, 0.13),
        seg("cx_terno", "terno", terno, 0.078, 0.068, 0.45),
        seg("cn_terno", "terno", terno, 0.068, 0.062, 0.42),
        f"pe_sapato = box(0.10, 0.31, 0.07) | subsurf(levels=2) | scale(1.15, 1.05, 1.1) | move(0, -0.085, -0.035) | {m('sapato_preto', (0.10, 0.10, 0.12))}",
    ]
    return L


# ------------------------------------------------------------------ Dona Zuleide: carteira, larga, bolsa coral
def zuleide():
    camisa, azul, cabelo, bolsa, preto = (0.55, 0.72, 0.92), (0.14, 0.19, 0.37), (0.66, 0.66, 0.69), (0.91, 0.43, 0.33), (0.10, 0.10, 0.12)
    L = [
        "# Dona Zuleide (1,60 m).",
        f"pel_calca = sphere(0.27, segs=36, rings=20) | scale(1.16, 0.9, 0.66) | {m('azul', azul)}",
        f"tor_camisa = sphere(0.32, segs=40, rings=24) | scale(1.12, 0.86, 1.04) | move(0, 0, 0.27) | {m('camisa_azul', camisa)}",
        f"tor_cinto = cyl(0.30, 0.06, segs=40) | scale(1.14, 0.88, 1) | move(0, 0, 0.03) | {m('preto', preto)}",
        f"tor_bolsos = [box(0.11, 0.02, 0.09) | subsurf(levels=1) | move(s*0.13, -0.265, 0.36) for s in [-1, 1]] | {m('bolso', (0.47, 0.64, 0.86))}",
        f"tor_alca = tube([(-0.27, -0.16, 0.5), (-0.12, -0.27, 0.34), (0.12, -0.26, 0.12), (0.30, -0.16, -0.06)], r=0.022) | {m('bolsa', bolsa)}",
        f"tor_bolsa = box(0.26, 0.09, 0.20) | subsurf(levels=2) | scale(1.15, 1.2, 1.12) | move(0.34, -0.06, -0.13)\n"
        f"  | add(box(0.24, 0.02, 0.10) | move(0, -0.06, 0.04), at=(0.34, -0.06, -0.10)) | {m('bolsa', bolsa)}",
        f"tor_dragonas = [box(0.13, 0.13, 0.03) | subsurf(levels=1) | move(s*0.30, 0.0, 0.54) for s in [-1, 1]] | {m('azul', azul)}",
        f"cab_pele = sphere(0.17, segs=44, rings=28) | scale(1.06, 0.96, 1.04) | move(0, 0, 0.18)\n"
        f"  | add(sphere(0.15, segs=32, rings=18) | scale(1.15, 0.9, 0.6), at=(0, -0.02, 0.06))\n"
        f"  | add(cyl(0.11, 0.1, segs=24), at=(0, 0, 0.0)) | {m('pele', PELE)}",
        f"cab_nariz = sphere(0.048, segs=22, rings=14) | scale(1.1, 1.0, 0.9) | move(0, -0.17, 0.155) | {m('nariz', NARIZ)}",
        f"cab_cabelo = sphere(0.19, segs=44, rings=26) | scale(1.08, 1.0, 0.98) | move(0, 0.03, 0.19)\n"
        f"  | cut(box(0.6, 0.3, 0.26), at=(0, -0.18, 0.13))\n"
        f"  | add([sphere(0.07, segs=18, rings=10) | scale(0.8, 1.0, 1.3) | move(s*0.17, 0.02, 0.08) for s in [-1, 1]]) | {m('cabelo', cabelo)}",
        f"cab_quepe = cyl(0.172, 0.07, segs=40) | move(0, 0.0, 0.33) | add(sphere(0.2, segs=40, rings=20) | scale(1.05, 1.08, 0.32), at=(0, 0.015, 0.385))\n"
        f"  | add(box(0.26, 0.11, 0.015) | subsurf(levels=1) | rot(-12, 0, 0), at=(0, -0.20, 0.3)) | {m('azul', azul)}",
        f"cab_insignia = box(0.05, 0.012, 0.025) | move(0, -0.175, 0.355) | {m('lupa', (0.84, 0.66, 0.26))}",
        f"bs_manga = cone(0.105, 0.112, 0.13, segs=28) | move(0, 0, -0.065) | add(sphere(0.114, segs=24, rings=14)) | {m('camisa_azul', camisa)}",
        seg("bs_pele", "pele", PELE, 0.098, 0.088, 0.25),
        seg("ab_pele", "pele", PELE, 0.088, 0.07, 0.24),
        mao("mao", PELE, 0.10, 0.06, 0.13),
        seg("cx_calca", "azul", azul, 0.15, 0.13, 0.28),
        seg("cn_bota", "preto", preto, 0.122, 0.112, 0.25),
        f"pe_bota = box(0.14, 0.27, 0.10) | subsurf(levels=2) | scale(1.15, 1.05, 1.1) | move(0, -0.06, -0.035) | {m('preto', preto)}",
    ]
    return L


if __name__ == "__main__":
    AQUI.mkdir(exist_ok=True)
    for nome, f in [("dirceu", dirceu), ("bia", bia), ("americo", americo), ("zuleide", zuleide)]:
        (AQUI / f"{nome}.sculta").write_text("\n".join(f()) + "\n")
        print("ok", nome)
