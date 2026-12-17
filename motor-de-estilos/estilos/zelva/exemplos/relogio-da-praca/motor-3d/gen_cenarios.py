"""Gera os .sculta do cenário: a praça (torre do relógio + casario), a sala do mecanismo (x = 100) e o filhote.
Z para cima, metros. A câmera da praça olha para +Y (a torre fica em y = 6)."""
import math
import random
from pathlib import Path

AQUI = Path(__file__).parent / "sculta"
random.seed(7)


def m(nome, cor, **kw):
    extra = "".join(f", {k}={v}" for k, v in kw.items())
    return f'mat("{nome}", color=({cor[0]:.3f}, {cor[1]:.3f}, {cor[2]:.3f}){extra})'


def lista(itens):
    return "[" + ", ".join(itens) + "]"


def praca():
    L = ["# A praça. Torre do relógio em (0, 6). Casario em volta."]
    L.append(f"chao_praca = box(90, 90, 0.2) | move(0, 0, -0.1) | {m('chao_praca', (0.90, 0.74, 0.60))}")
    L.append(f"calcada = [box(40, 0.35, 0.16) | move(0, y, 0.08) for y in [-7.5, 15.5]] | {m('calcada', (0.82, 0.66, 0.55))}")
    # torre
    L.append(f"torre = box(2.8, 2.8, 8.0) | move(0, 6, 4.0)\n  | add(box(3.2, 3.2, 0.35), at=(0, 6, 8.1))\n  | add(box(3.0, 3.0, 2.8), at=(0, 6, 9.65))\n"
             f"  | add(box(3.3, 3.3, 0.3), at=(0, 6, 11.2))\n  | add(box(3.1, 3.1, 0.6), at=(0, 6, 0.3)) | {m('torre', (0.94, 0.71, 0.49))}")
    L.append(f"torre_teto = cone(2.5, 0.05, 2.6, segs=4) | rot(0, 0, 45) | move(0, 6, 12.65) | {m('telhado', (0.80, 0.36, 0.27))}")
    L.append(f"torre_janelas = [box(0.55, 0.2, 1.1) | move(0, 4.55, z) for z in [3.4, 6.3]] + [box(0.2, 0.55, 1.1) | move(x, 6, 6.3) for x in [-1.45, 1.45]] | {m('janela', (0.17, 0.24, 0.42))}")
    L.append(f"torre_porta = box(1.2, 0.2, 2.2) | bevel(top_rim, 0.5, segs=4) | move(0, 4.55, 1.1) | {m('porta', (0.36, 0.22, 0.17))}")
    L.append(f"relogio_aro = torus(1.02, 0.085, segs=64, rings=12) | rot(90, 0, 0) | move(0, 4.46, 9.65) | {m('aro', (0.15, 0.17, 0.25))}")
    L.append(f"relogio_mostrador = cyl(1.0, 0.06, segs=64, axis=y) | move(0, 4.49, 9.65) | {m('mostrador', (0.97, 0.95, 0.88))}")
    L.append(f"ponteiro_h = box(0.1, 0.03, 0.56) | move(0, 0, 0.22) | add(sphere(0.07, segs=16, rings=8)) | {m('ponteiro', (0.10, 0.10, 0.14))}")
    L.append(f"ponteiro_m = box(0.07, 0.03, 0.86) | move(0, 0, 0.36) | {m('ponteiro', (0.10, 0.10, 0.14))}")
    # casario: (x, y, largura, fundo, altura, cor, giro)
    casas = [(-5.2, 6.5, 4.4, 4, 6.5, "creme"), (-9.6, 7.5, 4.2, 4, 8.2, "azul"), (5.2, 6.8, 4.2, 4, 7.4, "azul"),
             (9.6, 7.8, 4.6, 4, 5.8, "creme"), (-14.0, 4.0, 4, 4.5, 7.0, "creme"), (14.0, 4.5, 4, 4.5, 8.0, "creme"),
             (-1.8, 14.0, 5, 4, 9.5, "azul"), (3.5, 13.0, 4.5, 4, 8.5, "creme"), (-12.5, -1.0, 4, 5, 6.0, "azul"),
             (12.5, -0.5, 4, 5, 6.6, "azul"), (-13.0, -8.0, 4, 5, 7.5, "creme"), (13.0, -7.5, 4, 5, 6.2, "creme"),
             (-6.0, -13.0, 5, 4, 7.0, "azul"), (2.0, -13.0, 5, 4, 8.0, "creme"), (8.5, 17.0, 5, 4, 10, "creme"), (-9.0, 16.5, 5, 4, 9, "azul")]
    paredes = {"creme": [], "azul": []}
    telhados, janelas, portas, faixas = [], [], [], []
    for (x, y, w, d, h, cor) in casas:
        paredes[cor].append(f"box({w}, {d}, {h}) | move({x}, {y}, {h / 2})")
        faixas.append(f"box({w + 0.25}, {d + 0.25}, 0.28) | move({x}, {y}, {h + 0.14})")
        if random.random() < 0.55:
            telhados.append(f"extrude2d([({-w / 2 - 0.2}, 0), ({w / 2 + 0.2}, 0), (0, {1.4 + random.random()})], {-d / 2 - 0.2}, {d / 2 + 0.2}) | rot(90, 0, 0) | move({x}, {y}, {h + 0.28})")
        # janelas na face voltada para a praça (a que mira a origem)
        fy = -1 if y > 0 else 1
        fx = -1 if x > 0 else 1
        cols = max(2, int(w // 1.4))
        for r in range(int((h - 1.6) // 1.8)):
            z = 2.4 + r * 1.8
            for c in range(cols):
                xx = x - w / 2 + (c + 0.5) * w / cols
                janelas.append(f"box(0.55, 0.12, 0.85) | move({xx:.2f}, {y + fy * d / 2:.2f}, {z:.2f})")
        if abs(x) > 11:
            for r in range(int((h - 1.6) // 1.8)):
                z = 2.4 + r * 1.8
                for c in range(2):
                    yy = y - d / 2 + (c + 0.5) * d / 2
                    janelas.append(f"box(0.12, 0.55, 0.85) | move({x + fx * w / 2:.2f}, {yy:.2f}, {z:.2f})")
        portas.append(f"box(0.9, 0.14, 1.9) | move({x + w * 0.2:.2f}, {y + fy * d / 2:.2f}, 0.95)")
    L.append(f"casas_creme = {lista(paredes['creme'])} | {m('casa_creme', (0.96, 0.88, 0.76))}")
    L.append(f"casas_azul = {lista(paredes['azul'])} | {m('casa_azul', (0.45, 0.58, 0.80))}")
    L.append(f"casas_faixa = {lista(faixas)} | {m('cornija', (0.92, 0.80, 0.68))}")
    L.append(f"casas_telhado = {lista(telhados)} | {m('telhado', (0.80, 0.36, 0.27))}")
    L.append(f"casas_janela = {lista(janelas)} | {m('janela', (0.17, 0.24, 0.42))}")
    L.append(f"casas_porta = {lista(portas)} | {m('porta', (0.36, 0.22, 0.17))}")
    # mobiliário
    L.append(f"postes = [cyl(0.06, 3.4, segs=12) | move(x, y, 1.7) | add(cyl(0.14, 0.3, segs=12), at=(x, y, 0.15)) for (x, y) in [(-3.2, 2.5), (3.4, 2.2), (-3.0, -4.5)]] | {m('ferro', (0.15, 0.17, 0.25))}")
    L.append(f"lampioes = [sphere(0.22, segs=16, rings=10) | scale(1, 1, 1.2) | move(x, y, 3.55) for (x, y) in [(-3.2, 2.5), (3.4, 2.2), (-3.0, -4.5)]] | {m('lampiao', (0.98, 0.93, 0.78))}")
    L.append(f"banco = box(1.8, 0.5, 0.08) | move(-2.4, 3.6, 0.5) | add(box(1.8, 0.08, 0.45), at=(-2.4, 3.84, 0.78))"
             f" | add([box(0.08, 0.45, 0.5) | move(-2.4 + s*0.8, 3.6, 0.25) for s in [-1, 1]]) | {m('madeira', (0.55, 0.36, 0.25))}")
    L.append(f"arvores_copa = [icosphere(1.5, subdiv=2) | scale(1, 1, 1.15) | move(x, y, 4.2) for (x, y) in [(-6.5, 2.0), (6.8, 1.5), (-7.5, -5.0)]]"
             f" + [icosphere(1.05, subdiv=2) | move(x + 0.9, y + 0.3, 3.4) for (x, y) in [(-6.5, 2.0), (6.8, 1.5), (-7.5, -5.0)]] | {m('copa', (0.36, 0.55, 0.42))}")
    L.append(f"arvores_tronco = [cone(0.22, 0.14, 3.0, segs=10) | move(x, y, 1.5) for (x, y) in [(-6.5, 2.0), (6.8, 1.5), (-7.5, -5.0)]] | {m('tronco', (0.45, 0.30, 0.22))}")
    L.append(f"canteiros = [box(2.2, 2.2, 0.4) | move(x, y, 0.2) for (x, y) in [(-6.5, 2.0), (6.8, 1.5), (-7.5, -5.0)]] | {m('canteiro', (0.80, 0.62, 0.52))}")
    L.append(f"fios = [tube([(-12, y, 7.0), (0, y + 0.3, 6.2), (12, y, 7.2)], r=0.015) for y in [9.5, -3.5]] | {m('ferro', (0.15, 0.17, 0.25))}")
    return L


def sala():
    X = 100
    L = ["# A sala do mecanismo, dentro da torre (x = 100). O mostrador fica na parede do fundo (y = 2)."]
    L.append(f"piso_madeira = box(5, 5, 0.12) | move({X}, 0, -0.06) | {m('piso_madeira', (0.62, 0.42, 0.30))}")
    L.append(f"paredes = box(5, 0.2, 3.6) | move({X}, 2.1, 1.8) | add(box(0.2, 5, 3.6), at=({X - 2.4}, 0, 1.8)) | add(box(0.2, 5, 3.6), at=({X + 2.4}, 0, 1.8))"
             f" | cut(cyl(1.0, 1.0, segs=64, axis=y), at=({X}, 2.1, 2.05)) | cut(box(0.6, 1.3, 1.5), at=({X - 2.4}, 0.35, 1.85)) | {m('parede_sala', (0.20, 0.27, 0.48))}")
    L.append(f"teto_vigas = [box(5, 0.18, 0.22) | move({X}, y, 3.3) for y in [-1.5, -0.3, 0.9]] + [box(0.22, 5, 0.25) | move({X}, 0, 3.55)] | {m('viga', (0.30, 0.22, 0.20))}")
    L.append(f"vitral = cyl(1.0, 0.04, segs=64, axis=y) | move({X}, 2.12, 2.05) | {m('vitral', (0.99, 0.90, 0.70))}")
    L.append(f"vitral_aro = torus(1.0, 0.07, segs=64, rings=10) | rot(90, 0, 0) | move({X}, 2.0, 2.05) | {m('ferro', (0.15, 0.17, 0.25))}")
    L.append(f"vitral_ponteiros = box(0.09, 0.05, 0.55) | rot(0, 62, 0) | move({X + 0.24}, 2.0, 2.18) | add(box(0.07, 0.05, 0.85) | rot(0, -15, 0), at=({X - 0.1}, 2.0, 2.45)) | {m('ferro', (0.15, 0.17, 0.25))}")
    L.append(f"janela_luz = box(0.06, 1.3, 1.5) | move({X - 2.62}, 0.35, 1.85) | add([box(0.08, 0.06, 1.5) | move({X - 2.45}, 0.35 + d, 1.85) for d in [-0.22, 0.22]] + [box(0.08, 1.3, 0.06) | move({X - 2.45}, 0.35, 1.85)]) | {m('janela_luz', (1.0, 0.92, 0.72))}")
    # o eixo que vai do mostrador ao mecanismo
    L.append(f"eixo = cyl(0.03, 1.4, segs=12, axis=y) | move({X}, 1.35, 1.25) | {m('latao', (0.84, 0.65, 0.28))}")
    # armário do mecanismo: caixa de madeira de frente aberta (y = 0.15), sobre pés
    L.append(f"armario = box(1.1, 0.7, 1.0) | move({X}, 0.6, 1.25) | cut(box(1.0, 0.7, 0.9), at=({X}, 0.45, 1.25))"
             f" | add([box(0.08, 0.08, 0.75) | move({X} + sx*0.5, 0.6 + sy*0.3, 0.375) for (sx, sy) in [(-1, -1), (1, -1), (-1, 1), (1, 1)]])"
             f" | add(box(1.0, 0.62, 0.04), at=({X}, 0.6, 1.02)) | {m('armario', (0.50, 0.31, 0.22))}")
    L.append(f"porta_armario = box(0.5, 0.04, 0.88) | move(0.25, 0, 0) | add(sphere(0.025, segs=10, rings=6), at=(0.44, -0.035, 0)) | {m('armario_porta', (0.56, 0.36, 0.25))}")
    L.append(f"engrenagens = gear(28, m=0.02, h=0.03, bore=0.03) | rot(90, 0, 0) | move({X - 0.22}, 0.75, 1.45)"
             f" | add(gear(16, m=0.02, h=0.03, bore=0.02) | rot(90, 0, 0), at=({X + 0.14}, 0.78, 1.55))"
             f" | add(gear(22, m=0.018, h=0.03, bore=0.02) | rot(90, 0, 0), at=({X + 0.30}, 0.72, 1.33))"
             f" | add(cyl(0.012, 0.5, segs=8, axis=y), at=({X - 0.22}, 0.7, 1.45)) | {m('latao', (0.84, 0.65, 0.28))}")
    L.append(f"engrenagens_esc = gear(20, m=0.022, h=0.03, bore=0.03) | rot(90, 0, 0) | move({X + 0.02}, 0.85, 1.34) | add(cyl(0.08, 0.5, segs=16), at=({X - 0.38}, 0.8, 1.25)) | {m('ferro_esc', (0.24, 0.26, 0.34))}")
    L.append(f"pendulo = cyl(0.012, 0.9, segs=8) | move({X + 0.75}, 1.6, 1.4) | add(cyl(0.12, 0.03, segs=24, axis=y), at=({X + 0.75}, 1.6, 0.95)) | {m('latao', (0.84, 0.65, 0.28))}")
    # ninho: anel de gravetos no fundo do armário, entre as engrenagens
    gravetos = [f"tube([({X + 0.17 * math.cos(a) - 0.0:.3f}, {0.62 + 0.13 * math.sin(a):.3f}, {1.07 + 0.02 * math.sin(3 * a):.3f}), "
                f"({X + 0.17 * math.cos(a + 1.1):.3f}, {0.62 + 0.13 * math.sin(a + 1.1):.3f}, {1.10 + 0.02 * math.cos(2 * a):.3f})], r=0.008)"
                for a in [i * 0.55 + random.random() * 0.3 for i in range(14)]]
    L.append(f"ninho = torus(0.15, 0.045, segs=40, rings=12) | scale(1, 0.8, 0.8) | move({X}, 0.62, 1.08) | add({lista(gravetos)}) | {m('ninho', (0.62, 0.44, 0.26))}")
    L.append(f"caixotes = box(0.6, 0.5, 0.45) | move({X + 1.5}, 1.3, 0.225) | add(box(0.45, 0.4, 0.35), at=({X + 1.55}, 1.3, 0.62)) | add(box(0.5, 0.5, 0.4), at=({X - 1.6}, 1.4, 0.2)) | {m('caixote', (0.58, 0.40, 0.28))}")
    L.append(f"escada = [box(0.9, 0.28, 0.06) | move({X - 1.75}, -1.2 + i*0.3, 0.2 + i*0.22) for i in range(3)] | {m('madeira', (0.55, 0.36, 0.25))}")
    return L


def filhote():
    amarelo, laranja = (0.99, 0.80, 0.22), (0.96, 0.45, 0.10)
    return ["# Filhote (pivô na base). Olha para -Y.",
            f"filhote_corpo = sphere(0.05, segs=24, rings=14) | scale(1, 1.05, 0.9) | move(0, 0, 0.045)"
            f" | add(sphere(0.041, segs=22, rings=12), at=(0, -0.012, 0.105))"
            f" | add([sphere(0.022, segs=12, rings=8) | scale(0.4, 1, 1.3) | move(s*0.048, 0.005, 0.05) for s in [-1, 1]])"
            f" | add([sphere(0.012, segs=8, rings=6) | scale(0.6, 1, 1.6) | rot(r, 0, 0) | move(0, 0.005*r/20, 0.148) for r in [-25, 0, 25]]) | {m('penugem', amarelo)}",
            f"filhote_bico_s = cone(0.017, 0.0, 0.034, segs=12) | rot(90, 0, 0) | move(0, -0.012, 0) | {m('bico', laranja)}",
            f"filhote_bico_i = cone(0.014, 0.0, 0.026, segs=12) | rot(90, 0, 0) | move(0, -0.01, 0) | {m('bico', laranja)}",
            f"filhote_olhos = [sphere(0.0072, segs=12, rings=8) | move(s*0.019, -0.044, 0.118) for s in [-1, 1]] | {m('olho', (0.04, 0.04, 0.06))}"]


if __name__ == "__main__":
    for nome, f in [("praca", praca), ("sala", sala), ("filhote", filhote)]:
        (AQUI / f"{nome}.sculta").write_text("\n".join(f()) + "\n")
        print("ok", nome)
