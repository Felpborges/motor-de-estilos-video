# Tomadas, cortes e movimentos — medido quadro a quadro (24 q/s)

Resumo: `{"tomadas": 33, "tomada_mediana_s": 1.835, "tomada_p90_s": 6.613800000000001, "tomadas_acima_4s_frac_tempo": 0.617, "fases": {"segura": {"n": 33, "quadros_mediana": 5.0, "p25": 4.0, "p75": 7.0, "frac_tempo": 0.125}, "deriva": {"n": 60, "quadros_mediana": 8.0, "p25": 4.75, "p75": 15.75, "frac_tempo": 0.329}, "move": {"n": 68, "quadros_mediana": 10.0, "p25": 5.0, "p75": 18.25, "frac_tempo": 0.485}}, "move_pico_em_mediana": 0.435, "move_pico_vel_mediana": 76.75, "cortes_na_frase_frac": 0.25, "corte_menos_frase_mediana_s": -0.4305, "corte_menos_palavra_mediana_s": -0.0085}`

## Eventos de imagem

| t (s) | quadro | tipo | dif | hist |
|---|---|---|---|---|
| 5.71 | 137 | montagem | 25.7 | 0.41 |
| 5.88 | 141 | montagem | 28.0 | 0.283 |
| 8.05 | 193 | montagem | 31.4 | 0.253 |
| 8.21 | 197 | montagem | 39.7 | 0.283 |
| 15.05 | 361 | corte | 30.8 | 0.833 |
| 19.52 | 468 | montagem | 18.8 | 0.043 |
| 19.68 | 472 | montagem | 38.8 | 0.706 |
| 19.85 | 476 | montagem | 12.4 | 0.394 |
| 20.27 | 486 | montagem | 48.6 | 0.88 |
| 23.48 | 563 | montagem | 41.8 | 0.806 |
| 23.73 | 569 | montagem | 41.0 | 0.822 |
| 24.02 | 576 | montagem | 42.1 | 0.848 |
| 24.27 | 582 | montagem | 40.7 | 0.857 |
| 24.98 | 599 | corte | 57.5 | 0.695 |
| 26.81 | 643 | corte | 36.3 | 0.212 |
| 27.86 | 668 | corte | 82.5 | 0.879 |
| 30.90 | 741 | montagem | 22.9 | 0.69 |
| 31.07 | 745 | montagem | 20.3 | 0.7 |
| 31.48 | 755 | montagem | 35.0 | 0.831 |
| 34.49 | 827 | corte | 68.4 | 0.876 |
| 37.16 | 891 | corte | 38.0 | 0.437 |
| 41.41 | 993 | corte | 26.7 | 0.359 |
| 51.08 | 1225 | corte | 64.6 | 0.832 |
| 60.72 | 1456 | corte | 31.9 | 0.381 |
| 61.97 | 1486 | corte | 46.1 | 0.274 |
| 63.97 | 1534 | montagem | 20.5 | 0.371 |
| 64.14 | 1538 | montagem | 20.2 | 0.258 |
| 67.51 | 1619 | corte | 49.8 | 0.281 |
| 69.14 | 1658 | corte | 58.9 | 0.632 |
| 73.43 | 1761 | corte | 45.4 | 0.496 |
| 74.94 | 1797 | corte | 40.8 | 0.254 |
| 78.23 | 1876 | corte | 16.9 | 0.258 |

## Tomadas e fases de câmera

### T01 · 0.00 s · 5.71 s · luz 0.528 · sat 0.46 · nitidez centro/borda 1.9
[fala original] [fala original]
- q1–80 (79 q) **move** tilt: pico 115.7 px/q em 0.49, Σx -712.0 Σy -1033.0 Σescala 92.1 % Σrot -0.4°, resíduo 3.0
- q80–89 (9 q) **deriva** empurra: pico 3.2 px/q em 0.25, Σx -1.0 Σy 2.0 Σescala 2.5 % Σrot 0.0°, resíduo 7.8
- q89–92 (3 q) **move** empurra: pico 13.6 px/q em 0.5, Σx 1.0 Σy -0.0 Σescala 2.9 % Σrot 0.0°, resíduo 4.9
- q92–103 (11 q) **deriva** empurra: pico 5.3 px/q em 1.0, Σx -2.0 Σy 4.0 Σescala 2.4 % Σrot 0.0°, resíduo 3.0
- q103–108 (5 q) **move** empurra: pico 5.6 px/q em 0.75, Σx -4.0 Σy 8.0 Σescala 3.1 % Σrot 0.1°, resíduo 3.5
- q108–113 (5 q) **deriva** empurra: pico 5.0 px/q em 0.0, Σx -2.0 Σy 1.0 Σescala 1.2 % Σrot 0.1°, resíduo 3.3
- q115–118 (3 q) **deriva** empurra: pico 7.3 px/q em 0.5, Σx -0.0 Σy -1.0 Σescala 1.4 % Σrot 0.0°, resíduo 4.5
- q118–123 (5 q) **segura** empurra: pico 1.0 px/q em 1.0, Σx -0.0 Σy -1.0 Σescala 0.5 % Σrot 0.0°, resíduo 3.7
- q124–133 (9 q) **segura** empurra: pico 1.0 px/q em 0.0, Σx -1.0 Σy -1.0 Σescala 1.0 % Σrot 0.1°, resíduo 4.0
- q134–137 (3 q) **segura** empurra: pico 1.3 px/q em 0.0, Σx -0.0 Σy -0.0 Σescala 0.3 % Σrot 0.0°, resíduo 4.7

### T02 · 5.71 s · 0.17 s · luz 0.503 · sat 0.41 · nitidez centro/borda 1.0
Fala: days,
- q138–141 (3 q) **segura** tilt: pico 0.3 px/q em 0.0, Σx 0.0 Σy 0.0 Σescala 0.0 % Σrot -0.0°, resíduo 13.3

### T03 · 5.88 s · 2.17 s · luz 0.535 · sat 0.398 · nitidez centro/borda 7.6
Fala: millions could die.
- q142–147 (5 q) **segura** pan: pico 0.3 px/q em 0.5, Σx -1.0 Σy -0.0 Σescala 0.0 % Σrot 0.0°, resíduo 25.8
- q147–159 (12 q) **move** pan: pico 140.5 px/q em 0.09, Σx -336.0 Σy 258.0 Σescala -14.1 % Σrot 3.3°, resíduo 20.9
- q159–193 (34 q) **deriva** tilt: pico 2.2 px/q em 0.94, Σx 6.0 Σy 36.0 Σescala 2.9 % Σrot 0.4°, resíduo 1.1

### T04 · 8.05 s · 0.17 s · luz 0.544 · sat 0.453 · nitidez centro/borda 9.0
Fala: They're
- q194–197 (3 q) **segura** tilt: pico 0.7 px/q em 1.0, Σx -0.0 Σy -0.0 Σescala -0.1 % Σrot 0.0°, resíduo 49.3

### T05 · 8.21 s · 6.84 s · luz 0.338 · sat 0.423 · nitidez centro/borda 4.0
[fala original] [fala original] It's 1803.
- q199–203 (4 q) **move** pan: pico 38.8 px/q em 0.33, Σx 35.0 Σy -4.0 Σescala -4.0 % Σrot -1.4°, resíduo 41.8
- q204–224 (20 q) **move** recua: pico 109.9 px/q em 0.05, Σx 93.0 Σy -52.0 Σescala -163.4 % Σrot 0.2°, resíduo 25.6
- q226–241 (15 q) **deriva** tilt: pico 2.6 px/q em 0.29, Σx 8.0 Σy -16.0 Σescala -1.5 % Σrot -0.1°, resíduo 1.1
- q241–250 (9 q) **move** empurra: pico 161.4 px/q em 0.88, Σx 85.0 Σy -42.0 Σescala 108.2 % Σrot 1.1°, resíduo 44.4
- q253–256 (3 q) **deriva** empurra+paralaxe: pico 2.2 px/q em 0.5, Σx 0.0 Σy 0.0 Σescala 0.4 % Σrot 0.0°, resíduo 59.8
- q256–262 (6 q) **segura** empurra: pico 0.8 px/q em 0.2, Σx 1.0 Σy -1.0 Σescala 0.2 % Σrot -0.1°, resíduo 46.1
- q265–286 (21 q) **move** empurra: pico 81.5 px/q em 0.7, Σx -14.0 Σy 86.0 Σescala 146.3 % Σrot -5.5°, resíduo 14.6
- q288–298 (10 q) **move** pan: pico 57.5 px/q em 0.89, Σx -180.0 Σy 2.0 Σescala 2.3 % Σrot 0.4°, resíduo 9.4
- q298–301 (3 q) **deriva** pan+paralaxe: pico 1.7 px/q em 0.5, Σx -2.0 Σy 0.0 Σescala 0.0 % Σrot 0.1°, resíduo 63.9
- q302–317 (15 q) **move** pan: pico 92.1 px/q em 0.07, Σx -285.0 Σy -1.0 Σescala -40.2 % Σrot 1.2°, resíduo 13.0
- q317–328 (11 q) **deriva** recua: pico 4.5 px/q em 0.0, Σx 6.0 Σy -3.0 Σescala -1.4 % Σrot -0.1°, resíduo 1.0
- q328–352 (24 q) **move** pan: pico 79.2 px/q em 0.74, Σx 423.0 Σy 12.0 Σescala 55.5 % Σrot -4.7°, resíduo 10.8
- q352–356 (4 q) **deriva** empurra: pico 8.4 px/q em 0.0, Σx -3.0 Σy 0.0 Σescala 1.4 % Σrot -0.1°, resíduo 2.8
- q356–361 (5 q) **segura** empurra: pico 0.6 px/q em 0.25, Σx -0.0 Σy 0.0 Σescala 0.1 % Σrot -0.0°, resíduo 0.1

### T06 · 15.05 s · 4.46 s · luz 0.265 · sat 0.434 · nitidez centro/borda 1.7
[fala original] There's a cure in
- q362–381 (19 q) **deriva** recua: pico 4.8 px/q em 0.17, Σx -8.0 Σy -2.0 Σescala -4.5 % Σrot 0.8°, resíduo 1.3
- q381–400 (19 q) **move** recua: pico 52.6 px/q em 0.89, Σx -91.0 Σy 71.0 Σescala -49.4 % Σrot 3.0°, resíduo 11.1
- q400–406 (6 q) **segura** recua: pico 0.8 px/q em 1.0, Σx -0.0 Σy 1.0 Σescala -0.2 % Σrot -0.0°, resíduo 21.0
- q409–428 (19 q) **move** tilt: pico 41.2 px/q em 0.11, Σx 5.0 Σy 217.0 Σescala -24.8 % Σrot -2.1°, resíduo 15.7
- q428–466 (38 q) **deriva** recua: pico 4.2 px/q em 0.49, Σx -11.0 Σy -2.0 Σescala -12.3 % Σrot 0.1°, resíduo 2.8

### T07 · 19.52 s · 0.17 s · luz 0.276 · sat 0.535 · nitidez centro/borda 9.6
Fala: —
- q469–472 (3 q) **segura** tilt: pico 0.7 px/q em 0.0, Σx -0.0 Σy 1.0 Σescala -0.0 % Σrot 0.0°, resíduo 22.4

### T08 · 19.68 s · 0.17 s · luz 0.471 · sat 0.442 · nitidez centro/borda 1.9
Fala: Spain,
- q473–476 (3 q) **segura** pan: pico 0.5 px/q em 0.0, Σx -0.0 Σy 0.0 Σescala -0.0 % Σrot -0.0°, resíduo 5.7

### T09 · 19.85 s · 0.42 s · luz 0.514 · sat 0.405 · nitidez centro/borda 5.4
Fala: —
- q477–486 (9 q) **segura** empurra: pico 0.9 px/q em 0.38, Σx -1.0 Σy -1.0 Σescala 0.1 % Σrot -0.0°, resíduo 5.0

### T10 · 20.27 s · 3.21 s · luz 0.425 · sat 0.415 · nitidez centro/borda 2.8
[fala original]
- q487–504 (17 q) **move** empurra: pico 83.9 px/q em 0.94, Σx 104.0 Σy -6.0 Σescala 20.2 % Σrot 0.7°, resíduo 4.6
- q505–511 (6 q) **deriva** tilt+paralaxe: pico 4.0 px/q em 0.4, Σx 5.0 Σy -6.0 Σescala -0.4 % Σrot -0.1°, resíduo 90.6
- q511–563 (52 q) **move** pan: pico 156.0 px/q em 0.02, Σx 233.0 Σy -73.0 Σescala 31.6 % Σrot 18.4°, resíduo 2.8

### T11 · 23.48 s · 0.25 s · luz 0.171 · sat 0.627 · nitidez centro/borda 32.0
Fala: So
- q565–568 (3 q) **move** empurra: pico 5.7 px/q em 1.0, Σx 2.0 Σy 2.0 Σescala 1.3 % Σrot 0.7°, resíduo 2.1

### T12 · 23.73 s · 0.29 s · luz 0.319 · sat 0.436 · nitidez centro/borda 9.4
Fala: a
- q570–576 (6 q) **move** rola: pico 7.6 px/q em 0.2, Σx 11.0 Σy 3.0 Σescala 2.9 % Σrot 1.8°, resíduo 2.2

### T13 · 24.02 s · 0.25 s · luz 0.177 · sat 0.6 · nitidez centro/borda 60.6
Fala: doctor

### T14 · 24.27 s · 0.71 s · luz 0.336 · sat 0.443 · nitidez centro/borda 18.8
Fala: has a crazy
- q583–598 (15 q) **move** rola: pico 14.4 px/q em 0.21, Σx 16.0 Σy 11.0 Σescala 7.0 % Σrot 4.5°, resíduo 2.5

### T15 · 24.98 s · 1.83 s · luz 0.612 · sat 0.366 · nitidez centro/borda 1.5
Fala: idea. [fala original]
- q604–613 (9 q) **move** tilt: pico 198.2 px/q em 0.75, Σx 1.0 Σy 841.0 Σescala 2.0 % Σrot -0.1°, resíduo 54.7
- q614–621 (7 q) **segura** tilt: pico 0.8 px/q em 0.83, Σx -0.0 Σy 1.0 Σescala 0.1 % Σrot 0.0°, resíduo 0.2
- q621–624 (3 q) **deriva** empurra: pico 2.1 px/q em 0.5, Σx -0.0 Σy -1.0 Σescala 0.1 % Σrot 0.0°, resíduo 1.6
- q624–640 (16 q) **segura** empurra: pico 1.7 px/q em 0.0, Σx -0.0 Σy -0.0 Σescala 0.6 % Σrot -0.0°, resíduo 0.3
- q640–643 (3 q) **deriva** empurra: pico 2.7 px/q em 0.5, Σx -0.0 Σy 2.0 Σescala 0.5 % Σrot 0.0°, resíduo 1.2

### T16 · 26.81 s · 1.04 s · luz 0.642 · sat 0.388 · nitidez centro/borda 0.5
Fala: alive inside
- q644–649 (5 q) **move** empurra: pico 158.3 px/q em 0.0, Σx 1.0 Σy 151.0 Σescala 32.9 % Σrot -0.2°, resíduo 21.3
- q649–664 (15 q) **deriva** empurra: pico 4.2 px/q em 0.64, Σx -1.0 Σy 4.0 Σescala 3.9 % Σrot -0.0°, resíduo 1.0
- q664–668 (4 q) **move** tilt: pico 30.6 px/q em 0.67, Σx 14.0 Σy 37.0 Σescala -0.3 % Σrot -0.4°, resíduo 5.6

### T17 · 27.86 s · 3.04 s · luz 0.536 · sat 0.392 · nitidez centro/borda 3.0
[fala original] [fala original]
- q669–675 (6 q) **segura** tilt: pico 0.7 px/q em 0.2, Σx -0.0 Σy 1.0 Σescala 0.0 % Σrot -0.0°, resíduo 49.9
- q677–704 (27 q) **move** pan: pico 75.8 px/q em 0.92, Σx -164.0 Σy 24.0 Σescala 2.2 % Σrot -7.9°, resíduo 6.0
- q704–709 (5 q) **segura** tilt: pico 0.7 px/q em 0.75, Σx -0.0 Σy -2.0 Σescala 0.1 % Σrot -0.0°, resíduo 51.4
- q711–715 (4 q) **move** empurra: pico 93.0 px/q em 0.33, Σx -10.0 Σy -62.0 Σescala 11.8 % Σrot -1.3°, resíduo 28.5
- q715–741 (26 q) **deriva** empurra: pico 4.2 px/q em 0.68, Σx 17.0 Σy -1.0 Σescala 6.9 % Σrot 0.8°, resíduo 2.4

### T18 · 30.90 s · 0.17 s · luz 0.414 · sat 0.325 · nitidez centro/borda 1.7
Fala: for
- q742–745 (3 q) **deriva** empurra: pico 2.3 px/q em 0.5, Σx 1.0 Σy 0.0 Σescala 0.6 % Σrot 0.1°, resíduo 2.0

### T19 · 31.07 s · 0.42 s · luz 0.266 · sat 0.482 · nitidez centro/borda 2.4
[fala original],
- q746–754 (8 q) **deriva** empurra: pico 1.7 px/q em 0.57, Σx 2.0 Σy -1.0 Σescala 1.3 % Σrot 0.4°, resíduo 1.6

### T20 · 31.48 s · 3.00 s · luz 0.569 · sat 0.395 · nitidez centro/borda 1.4
[fala original] [fala original]
- q756–780 (24 q) **deriva** empurra: pico 2.7 px/q em 0.35, Σx 9.0 Σy 2.0 Σescala 4.1 % Σrot 1.1°, resíduo 2.0
- q780–784 (4 q) **segura** recua: pico 0.8 px/q em 1.0, Σx 1.0 Σy 0.0 Σescala -0.1 % Σrot -0.0°, resíduo 32.5
- q786–789 (3 q) **move** pan+paralaxe: pico 129.3 px/q em 0.5, Σx 105.0 Σy -3.0 Σescala -4.2 % Σrot -0.3°, resíduo 59.8
- q794–801 (7 q) **move** pan: pico 101.2 px/q em 0.17, Σx 256.0 Σy -66.0 Σescala 14.4 % Σrot 1.2°, resíduo 29.3
- q801–827 (26 q) **deriva** empurra: pico 2.7 px/q em 0.84, Σx -7.0 Σy 3.0 Σescala 5.9 % Σrot 0.3°, resíduo 1.9

### T21 · 34.49 s · 2.67 s · luz 0.545 · sat 0.35 · nitidez centro/borda 3.0
[fala original]
- q828–871 (43 q) **move** recua: pico 67.1 px/q em 0.57, Σx -411.0 Σy -217.0 Σescala -126.7 % Σrot 3.9°, resíduo 5.7
- q871–884 (13 q) **deriva** rola: pico 4.1 px/q em 1.0, Σx -8.0 Σy -3.0 Σescala -2.3 % Σrot 1.9°, resíduo 2.2
- q884–889 (5 q) **move** recua: pico 60.3 px/q em 0.75, Σx -7.0 Σy 20.0 Σescala -7.5 % Σrot 0.7°, resíduo 3.7

### T22 · 37.16 s · 4.25 s · luz 0.562 · sat 0.389 · nitidez centro/borda 1.8
Fala: 22 boys, a 70 -day trip. [fala original]
- q892–896 (4 q) **segura** tilt: pico 0.4 px/q em 0.33, Σx -0.0 Σy 1.0 Σescala -0.1 % Σrot -0.0°, resíduo 23.3
- q896–906 (10 q) **move** recua: pico 135.9 px/q em 0.11, Σx 11.0 Σy 244.0 Σescala -81.6 % Σrot 0.9°, resíduo 19.8
- q907–912 (5 q) **deriva** recua: pico 1.6 px/q em 0.25, Σx -1.0 Σy -1.0 Σescala -0.6 % Σrot 0.1°, resíduo 4.3
- q912–916 (4 q) **segura** recua: pico 1.4 px/q em 0.0, Σx -0.0 Σy -1.0 Σescala -0.4 % Σrot -0.0°, resíduo 0.9
- q917–983 (66 q) **segura** recua: pico 1.3 px/q em 0.97, Σx 1.0 Σy -16.0 Σescala -4.3 % Σrot -0.3°, resíduo 0.6
- q983–989 (6 q) **move** empurra: pico 188.1 px/q em 0.2, Σx -32.0 Σy -200.0 Σescala 66.7 % Σrot -0.8°, resíduo 27.0
- q989–993 (4 q) **segura** tilt: pico 0.4 px/q em 0.0, Σx -0.0 Σy -0.0 Σescala -0.0 % Σrot 0.0°, resíduo 19.2

### T23 · 41.41 s · 9.67 s · luz 0.491 · sat 0.367 · nitidez centro/borda 4.0
[fala original] [fala original] [fala original] [fala original] [fala original]
- q994–998 (4 q) **move** empurra: pico 416.4 px/q em 0.33, Σx -32.0 Σy -182.0 Σescala 68.2 % Σrot -1.0°, resíduo 22.8
- q998–1029 (31 q) **deriva** empurra: pico 3.5 px/q em 0.33, Σx -1.0 Σy 18.0 Σescala 4.5 % Σrot 0.0°, resíduo 0.8
- q1031–1055 (24 q) **deriva** empurra: pico 2.4 px/q em 0.04, Σx 1.0 Σy 2.0 Σescala 3.0 % Σrot -0.0°, resíduo 0.7
- q1055–1058 (3 q) **move** tilt: pico 19.2 px/q em 0.5, Σx 2.0 Σy -15.0 Σescala 1.7 % Σrot 0.0°, resíduo 3.1
- q1058–1078 (20 q) **deriva** empurra: pico 3.0 px/q em 0.95, Σx 7.0 Σy -6.0 Σescala 3.6 % Σrot -0.3°, resíduo 2.0
- q1079–1082 (3 q) **move** empurra: pico 11.2 px/q em 0.5, Σx 2.0 Σy 6.0 Σescala 1.4 % Σrot -0.0°, resíduo 2.2
- q1083–1106 (23 q) **move** tilt: pico 103.0 px/q em 0.73, Σx -1.0 Σy 350.0 Σescala 46.2 % Σrot 0.0°, resíduo 9.3
- q1106–1116 (10 q) **deriva** empurra: pico 6.0 px/q em 0.0, Σx -11.0 Σy 3.0 Σescala 2.2 % Σrot 0.5°, resíduo 5.1
- q1116–1129 (13 q) **segura** tilt: pico 1.5 px/q em 0.83, Σx -1.0 Σy -4.0 Σescala -0.3 % Σrot 0.1°, resíduo 32.8
- q1129–1132 (3 q) **deriva** tilt+paralaxe: pico 2.3 px/q em 0.5, Σx -1.0 Σy -2.0 Σescala -0.1 % Σrot 0.0°, resíduo 9.0
- q1133–1144 (11 q) **deriva** empurra: pico 2.1 px/q em 0.8, Σx 4.0 Σy 3.0 Σescala 1.8 % Σrot -0.1°, resíduo 4.8
- q1146–1153 (7 q) **segura** empurra: pico 1.2 px/q em 0.0, Σx 0.0 Σy 0.0 Σescala 0.6 % Σrot -0.0°, resíduo 8.1
- q1153–1168 (15 q) **move** tilt: pico 127.3 px/q em 0.64, Σx -333.0 Σy -766.0 Σescala 71.9 % Σrot -13.8°, resíduo 28.7
- q1168–1199 (31 q) **deriva** empurra: pico 6.2 px/q em 0.27, Σx 1.0 Σy -3.0 Σescala 11.9 % Σrot 0.3°, resíduo 2.6
- q1199–1202 (3 q) **move** empurra: pico 8.4 px/q em 0.5, Σx 0.0 Σy 0.0 Σescala 2.3 % Σrot 0.0°, resíduo 2.3
- q1202–1220 (18 q) **deriva** empurra: pico 4.3 px/q em 1.0, Σx -0.0 Σy 2.0 Σescala 7.7 % Σrot 0.1°, resíduo 2.4

### T24 · 51.08 s · 9.63 s · luz 0.263 · sat 0.444 · nitidez centro/borda 8.8
Fala: Storms hit. [fala original] [fala original] [fala original] Then
- q1226–1236 (10 q) **move** tilt: pico 43.8 px/q em 0.11, Σx -8.0 Σy -195.0 Σescala -10.1 % Σrot 0.7°, resíduo 8.0
- q1237–1278 (41 q) **move** recua: pico 112.8 px/q em 0.38, Σx 45.0 Σy 312.0 Σescala -120.3 % Σrot -1.0°, resíduo 7.0
- q1278–1284 (6 q) **deriva** tilt: pico 3.0 px/q em 0.0, Σx 2.0 Σy -7.0 Σescala 0.1 % Σrot -0.2°, resíduo 5.5
- q1286–1298 (12 q) **deriva** tilt: pico 2.6 px/q em 1.0, Σx 3.0 Σy 14.0 Σescala -1.1 % Σrot -0.2°, resíduo 6.1
- q1298–1301 (3 q) **move** tilt: pico 19.7 px/q em 0.5, Σx 2.0 Σy 13.0 Σescala 0.8 % Σrot -0.5°, resíduo 6.5
- q1302–1311 (9 q) **move** tilt: pico 20.4 px/q em 0.62, Σx -39.0 Σy 65.0 Σescala 7.0 % Σrot 0.7°, resíduo 8.6
- q1312–1333 (21 q) **deriva** empurra: pico 3.7 px/q em 1.0, Σx 5.0 Σy 4.0 Σescala 2.9 % Σrot -0.1°, resíduo 3.7
- q1333–1349 (16 q) **move** tilt: pico 6.1 px/q em 0.33, Σx -30.0 Σy 42.0 Σescala 4.2 % Σrot 0.7°, resíduo 2.8
- q1349–1355 (6 q) **deriva** empurra: pico 4.4 px/q em 0.4, Σx -5.0 Σy 2.0 Σescala 2.7 % Σrot 0.1°, resíduo 2.6
- q1356–1361 (5 q) **deriva** empurra: pico 4.8 px/q em 0.0, Σx -2.0 Σy 1.0 Σescala 2.2 % Σrot -0.3°, resíduo 3.3
- q1361–1377 (16 q) **move** pan: pico 116.6 px/q em 0.93, Σx -203.0 Σy 121.0 Σescala 7.8 % Σrot -2.7°, resíduo 4.1
- q1377–1392 (15 q) **deriva** pan+paralaxe: pico 2.8 px/q em 0.36, Σx -13.0 Σy 6.0 Σescala -0.5 % Σrot 0.0°, resíduo 37.2
- q1392–1403 (11 q) **move** pan: pico 54.9 px/q em 0.9, Σx -241.0 Σy 9.0 Σescala 2.1 % Σrot 2.8°, resíduo 13.9
- q1403–1414 (11 q) **deriva** pan+paralaxe: pico 1.5 px/q em 0.3, Σx -9.0 Σy -3.0 Σescala 0.4 % Σrot -0.1°, resíduo 46.4
- q1414–1426 (12 q) **move** pan: pico 97.4 px/q em 0.91, Σx -477.0 Σy 18.0 Σescala 13.5 % Σrot 4.1°, resíduo 20.9
- q1426–1431 (5 q) **deriva** pan+paralaxe: pico 1.9 px/q em 0.75, Σx -6.0 Σy 1.0 Σescala 0.2 % Σrot 0.1°, resíduo 30.8
- q1431–1437 (6 q) **move** pan: pico 149.3 px/q em 0.2, Σx -307.0 Σy 58.0 Σescala 21.0 % Σrot -1.7°, resíduo 28.4
- q1437–1443 (6 q) **deriva** tilt: pico 2.5 px/q em 0.4, Σx -2.0 Σy 6.0 Σescala 0.9 % Σrot -0.0°, resíduo 1.8
- q1443–1456 (13 q) **segura** tilt: pico 0.9 px/q em 0.0, Σx -2.0 Σy 4.0 Σescala 0.1 % Σrot -0.0°, resíduo 17.8

### T25 · 60.72 s · 1.25 s · luz 0.699 · sat 0.351 · nitidez centro/borda 3.3
Fala: land.
- q1457–1465 (8 q) **segura** empurra: pico 0.3 px/q em 0.29, Σx -0.0 Σy 1.0 Σescala 0.1 % Σrot 0.0°, resíduo 7.5
- q1465–1486 (21 q) **move** empurra: pico 201.8 px/q em 0.25, Σx 134.0 Σy 2.0 Σescala 268.8 % Σrot -2.4°, resíduo 26.2

### T26 · 61.97 s · 2.00 s · luz 0.548 · sat 0.444 · nitidez centro/borda 5.7
[fala original]
- q1487–1494 (7 q) **segura** pan: pico 1.0 px/q em 0.83, Σx -2.0 Σy -0.0 Σescala 0.1 % Σrot -0.0°, resíduo 36.1
- q1494–1497 (3 q) **deriva** pan+paralaxe: pico 4.0 px/q em 0.5, Σx -3.0 Σy -1.0 Σescala 0.2 % Σrot 0.1°, resíduo 27.7
- q1497–1503 (6 q) **segura** pan: pico 0.8 px/q em 0.8, Σx -2.0 Σy 1.0 Σescala 0.1 % Σrot 0.0°, resíduo 25.9
- q1503–1513 (10 q) **move** tilt: pico 22.6 px/q em 0.67, Σx -4.0 Σy 66.0 Σescala 2.6 % Σrot -0.0°, resíduo 13.3
- q1513–1534 (21 q) **deriva** pan: pico 4.9 px/q em 0.95, Σx 14.0 Σy 0.0 Σescala -0.8 % Σrot -1.1°, resíduo 1.3

### T27 · 63.97 s · 0.17 s · luz 0.509 · sat 0.335 · nitidez centro/borda 1.3
Fala: —
- q1535–1538 (3 q) **segura** pan: pico 0.2 px/q em 0.0, Σx -0.0 Σy -0.0 Σescala -0.0 % Σrot -0.0°, resíduo 11.0

### T28 · 64.14 s · 3.38 s · luz 0.539 · sat 0.422 · nitidez centro/borda 1.1
[fala original] [fala original]
- q1539–1598 (59 q) **move** empurra: pico 211.9 px/q em 0.1, Σx -623.0 Σy -321.0 Σescala 146.1 % Σrot -0.4°, resíduo 14.2
- q1598–1601 (3 q) **deriva** empurra: pico 4.4 px/q em 0.0, Σx 1.0 Σy 1.0 Σescala 1.7 % Σrot -0.1°, resíduo 2.5
- q1601–1605 (4 q) **move** empurra: pico 4.7 px/q em 1.0, Σx 1.0 Σy 1.0 Σescala 2.7 % Σrot -0.1°, resíduo 2.6
- q1605–1614 (9 q) **deriva** empurra: pico 4.9 px/q em 0.0, Σx 3.0 Σy 3.0 Σescala 2.8 % Σrot -0.2°, resíduo 3.2
- q1614–1619 (5 q) **move** pan: pico 103.7 px/q em 1.0, Σx 86.0 Σy 56.0 Σescala 5.9 % Σrot 1.0°, resíduo 4.2

### T29 · 67.51 s · 1.63 s · luz 0.534 · sat 0.437 · nitidez centro/borda 6.0
[fala original]
- q1622–1638 (16 q) **move** tilt: pico 124.7 px/q em 0.07, Σx 145.0 Σy 378.0 Σescala -54.6 % Σrot 0.9°, resíduo 27.6
- q1638–1658 (20 q) **deriva** tilt: pico 4.7 px/q em 1.0, Σx -2.0 Σy -26.0 Σescala -4.5 % Σrot 0.1°, resíduo 3.0

### T30 · 69.14 s · 4.29 s · luz 0.523 · sat 0.374 · nitidez centro/borda 4.6
[fala original] [fala original]
- q1659–1672 (13 q) **deriva** tilt: pico 3.5 px/q em 1.0, Σx -10.0 Σy -14.0 Σescala -0.5 % Σrot 0.8°, resíduo 1.5
- q1676–1681 (5 q) **segura** pan: pico 1.2 px/q em 1.0, Σx 3.0 Σy -1.0 Σescala -0.1 % Σrot -0.1°, resíduo 17.3
- q1682–1703 (21 q) **move** tilt: pico 85.0 px/q em 0.15, Σx -439.0 Σy -498.0 Σescala -67.4 % Σrot 1.3°, resíduo 25.4
- q1703–1709 (6 q) **deriva** pan+paralaxe: pico 3.6 px/q em 0.8, Σx -7.0 Σy 0.0 Σescala -0.2 % Σrot 0.3°, resíduo 46.0
- q1709–1722 (13 q) **move** recua: pico 71.3 px/q em 0.08, Σx -148.0 Σy -15.0 Σescala -40.4 % Σrot -1.4°, resíduo 17.6
- q1722–1725 (3 q) **deriva** recua: pico 2.5 px/q em 0.0, Σx -1.0 Σy -2.0 Σescala -0.6 % Σrot 0.0°, resíduo 1.1
- q1725–1728 (3 q) **segura** rola: pico 0.8 px/q em 0.0, Σx 0.0 Σy -0.0 Σescala -0.1 % Σrot 0.1°, resíduo 0.9
- q1728–1733 (5 q) **deriva** rola: pico 2.3 px/q em 1.0, Σx -0.0 Σy 2.0 Σescala 0.5 % Σrot 0.4°, resíduo 2.1
- q1733–1748 (15 q) **move** rola: pico 12.4 px/q em 0.93, Σx -1.0 Σy 10.0 Σescala 3.2 % Σrot 3.2°, resíduo 5.0
- q1751–1756 (5 q) **deriva** tilt+paralaxe: pico 5.6 px/q em 0.75, Σx 0.0 Σy 2.0 Σescala 0.2 % Σrot -0.0°, resíduo 35.4

### T31 · 73.43 s · 1.50 s · luz 0.57 · sat 0.384 · nitidez centro/borda 2.6
Fala: 26 Mexican orphans,
- q1763–1767 (4 q) **move** pan: pico 79.8 px/q em 0.33, Σx -58.0 Σy 23.0 Σescala 6.1 % Σrot -0.2°, resíduo 26.5
- q1767–1792 (25 q) **deriva** tilt: pico 7.1 px/q em 0.75, Σx 2.0 Σy -35.0 Σescala -4.0 % Σrot 0.3°, resíduo 7.2
- q1792–1797 (5 q) **move** recua: pico 60.3 px/q em 1.0, Σx -41.0 Σy 34.0 Σescala -11.7 % Σrot 1.2°, resíduo 16.2

### T32 · 74.94 s · 3.29 s · luz 0.494 · sat 0.382 · nitidez centro/borda 2.6
[fala original] [fala original]
- q1798–1817 (19 q) **move** recua: pico 81.4 px/q em 0.17, Σx -102.0 Σy 67.0 Σescala -74.3 % Σrot 1.9°, resíduo 25.4
- q1819–1857 (38 q) **move** recua: pico 186.4 px/q em 0.73, Σx -653.0 Σy 374.0 Σescala -124.8 % Σrot 9.2°, resíduo 2.7
- q1857–1867 (10 q) **deriva** recua: pico 3.9 px/q em 0.22, Σx -7.0 Σy -7.0 Σescala -2.0 % Σrot 0.5°, resíduo 1.3
- q1867–1870 (3 q) **move** empurra+paralaxe: pico 224.3 px/q em 0.5, Σx -95.0 Σy 62.0 Σescala 20.7 % Σrot -0.4°, resíduo 31.8
- q1871–1876 (5 q) **segura** tilt: pico 1.2 px/q em 0.0, Σx -0.0 Σy -2.0 Σescala -0.0 % Σrot -0.1°, resíduo 9.6

### T33 · 78.23 s · 8.97 s · luz 0.593 · sat 0.407 · nitidez centro/borda 2.9
[fala original] [fala original]
- q1877–1882 (5 q) **segura** tilt: pico 0.6 px/q em 0.5, Σx -0.0 Σy 0.0 Σescala 0.0 % Σrot 0.0°, resíduo 30.3
- q1882–1892 (10 q) **move** pan: pico 24.4 px/q em 0.11, Σx -48.0 Σy 7.0 Σescala 0.2 % Σrot 0.6°, resíduo 18.2
- q1892–1896 (4 q) **deriva** pan+paralaxe: pico 2.4 px/q em 0.0, Σx -7.0 Σy 1.0 Σescala -0.1 % Σrot -0.0°, resíduo 13.7
- q1896–1903 (7 q) **move** pan: pico 12.4 px/q em 0.83, Σx -16.0 Σy -7.0 Σescala -1.8 % Σrot -0.8°, resíduo 13.6
- q1903–1911 (8 q) **deriva** pan+paralaxe: pico 2.9 px/q em 0.57, Σx -17.0 Σy -1.0 Σescala -0.5 % Σrot 0.1°, resíduo 12.4
- q1911–1928 (17 q) **move** pan: pico 24.7 px/q em 0.12, Σx -103.0 Σy -5.0 Σescala -1.5 % Σrot 4.3°, resíduo 5.0
- q1928–1931 (3 q) **deriva** pan+paralaxe: pico 3.2 px/q em 1.0, Σx -6.0 Σy 2.0 Σescala 0.2 % Σrot 0.0°, resíduo 18.0
- q1933–1941 (8 q) **deriva** pan+paralaxe: pico 3.2 px/q em 0.0, Σx -17.0 Σy -1.0 Σescala -0.5 % Σrot 0.0°, resíduo 13.6
- q1941–1959 (18 q) **move** pan: pico 32.1 px/q em 0.76, Σx -109.0 Σy -11.0 Σescala -4.4 % Σrot 4.1°, resíduo 12.5
- q1959–1962 (3 q) **deriva** pan: pico 3.9 px/q em 0.0, Σx -6.0 Σy -2.0 Σescala -0.4 % Σrot 0.3°, resíduo 2.5
- q1962–1968 (6 q) **move** pan: pico 14.4 px/q em 0.8, Σx -22.0 Σy -5.0 Σescala -1.1 % Σrot 1.2°, resíduo 5.1
- q1969–1973 (4 q) **move** pan: pico 26.5 px/q em 0.67, Σx -31.0 Σy -8.0 Σescala -1.9 % Σrot 0.5°, resíduo 19.5
- q1973–1979 (6 q) **deriva** pan+paralaxe: pico 2.7 px/q em 0.4, Σx -11.0 Σy 0.0 Σescala -0.4 % Σrot -0.1°, resíduo 11.9
- q1979–1987 (8 q) **move** pan: pico 28.4 px/q em 0.29, Σx -69.0 Σy -11.0 Σescala -3.8 % Σrot 2.8°, resíduo 6.1
- q1988–2001 (13 q) **move** empurra: pico 77.7 px/q em 0.92, Σx -30.0 Σy -126.0 Σescala 79.0 % Σrot -1.5°, resíduo 13.8
- q2002–2010 (8 q) **move** pan: pico 113.8 px/q em 0.29, Σx -158.0 Σy 2.0 Σescala 24.5 % Σrot -0.5°, resíduo 27.8
- q2010–2017 (7 q) **deriva** recua: pico 3.6 px/q em 0.17, Σx -6.0 Σy -4.0 Σescala -1.5 % Σrot 0.1°, resíduo 3.0
- q2017–2077 (60 q) **move** recua: pico 34.2 px/q em 0.51, Σx -11.0 Σy 318.0 Σescala -133.7 % Σrot -1.0°, resíduo 7.4
- q2077–2080 (3 q) **deriva** recua: pico 3.2 px/q em 0.0, Σx -0.0 Σy 1.0 Σescala -0.8 % Σrot -0.0°, resíduo 2.3
- q2080–2091 (11 q) **segura** recua: pico 0.9 px/q em 0.2, Σx -1.0 Σy -1.0 Σescala -0.7 % Σrot -0.0°, resíduo 1.1
