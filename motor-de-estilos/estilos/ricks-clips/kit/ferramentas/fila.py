#!/usr/bin/env python3
"""Fila de trabalho pesado: roda um comando só quando nenhum outro comando da fila está rodando nesta máquina.

    python3 fila.py -- node render.mjs folha --cada=0.25
    python3 fila.py -- python3 <skill>/kit/ferramentas/tempo.py som/narracao.mp3 . --roteiro roteiro.txt

Para que serve: vários vídeos podem ser CONSTRUÍDOS ao mesmo tempo (escrever código é leve), mas render, transcrição,
mixagem e finalização abrem Chrome, modelo de IA ou ffmpeg, e dois juntos travam uma máquina de 16 GB. Todo comando
pesado de todo projeto passa por aqui; os outros esperam a vez.

A trava é uma pasta (criar pasta é atômico no Mac, no Linux e no Windows) em ~/shorts/.fila, com o PID dono dentro.
Trava de processo que morreu é retirada sozinha. Sai com o código de saída do comando.
"""
import os, subprocess, sys, time

TRAVA = os.path.join(os.path.expanduser('~'), 'shorts', '.fila')


def vivo(pid):
    if os.name == 'nt':
        r = subprocess.run(['tasklist', '/FI', f'PID eq {pid}', '/NH'], capture_output=True, text=True)
        return str(pid) in r.stdout
    try:
        os.kill(pid, 0)
        return True
    except ProcessLookupError:
        return False
    except PermissionError:
        return True


def pegar():
    os.makedirs(os.path.dirname(TRAVA), exist_ok=True)
    avisou, t0 = False, time.time()
    while True:
        try:
            os.mkdir(TRAVA)
            open(os.path.join(TRAVA, 'pid'), 'w').write(f'{os.getpid()}\n{" ".join(sys.argv[2:])}\n{os.getcwd()}\n')
            if avisou:
                print(f'[fila] minha vez (esperei {time.time() - t0:.0f} s)', flush=True)
            return
        except FileExistsError:
            try:
                dono = open(os.path.join(TRAVA, 'pid')).read().split('\n')
                pid = int(dono[0])
            except (OSError, ValueError):
                dono, pid = ['?'], None
                if time.time() - os.path.getmtime(TRAVA) > 30:   # pasta sem pid há 30 s: dono morreu ao criar
                    pid = -1
            if pid is not None and (pid == -1 or not vivo(pid)):
                print('[fila] trava de um processo que já morreu; retirando', flush=True)
                soltar(force=True)
                continue
            if not avisou:
                print(f'[fila] esperando: {" | ".join(dono[1:3])}', flush=True)
                avisou = True
            time.sleep(2)


def soltar(force=False):
    try:
        if not force:
            dono = int(open(os.path.join(TRAVA, 'pid')).read().split('\n')[0])
            if dono != os.getpid():
                return
        os.remove(os.path.join(TRAVA, 'pid'))
    except (OSError, ValueError):
        pass
    try:
        os.rmdir(TRAVA)
    except OSError:
        pass


if __name__ == '__main__':
    if len(sys.argv) < 3 or sys.argv[1] != '--':
        sys.exit(__doc__)
    pegar()
    try:
        cod = subprocess.call(sys.argv[2:])
    except KeyboardInterrupt:
        cod = 130
    finally:
        soltar()
    sys.exit(cod)
