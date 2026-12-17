# Tomadas, cortes e movimentos — medido quadro a quadro (24 q/s)

Resumo: `{"tomadas": 30, "tomada_mediana_s": 1.814, "tomada_p90_s": 6.463100000000002, "tomadas_acima_4s_frac_tempo": 0.538, "fases": {"segura": {"n": 42, "quadros_mediana": 5.0, "p25": 4.0, "p75": 8.75, "frac_tempo": 0.148}, "deriva": {"n": 60, "quadros_mediana": 6.0, "p25": 3.75, "p75": 10.0, "frac_tempo": 0.316}, "move": {"n": 65, "quadros_mediana": 7.0, "p25": 5.0, "p75": 16.0, "frac_tempo": 0.459}}, "move_pico_em_mediana": 0.41500000000000004, "move_pico_vel_mediana": 50.7, "cortes_na_frase_frac": 0.207, "corte_menos_frase_mediana_s": 0.149, "corte_menos_palavra_mediana_s": 0.006}`

## Eventos de imagem

| t (s) | quadro | tipo | dif | hist |
|---|---|---|---|---|
| 5.30 | 127 | corte | 16.5 | 0.252 |
| 19.39 | 465 | corte | 53.7 | 0.682 |
| 25.73 | 617 | corte | 27.6 | 0.264 |
| 28.44 | 682 | corte | 31.0 | 0.277 |
| 29.57 | 709 | corte | 32.9 | 0.257 |
| 33.61 | 806 | corte | 46.4 | 0.535 |
| 36.20 | 868 | corte | 45.4 | 0.254 |
| 43.78 | 1050 | corte | 53.5 | 0.484 |
| 47.20 | 1132 | corte | 50.5 | 0.367 |
| 50.67 | 1215 | corte | 66.3 | 0.661 |
| 54.13 | 1298 | corte | 71.0 | 0.623 |
| 55.00 | 1319 | corte | 24.2 | 0.117 |
| 56.75 | 1361 | montagem | 37.9 | 0.259 |
| 56.92 | 1365 | montagem | 17.7 | 0.28 |
| 58.17 | 1395 | corte | 36.5 | 0.291 |
| 59.09 | 1417 | montagem | 93.5 | 0.984 |
| 59.26 | 1421 | montagem | 20.6 | 0.466 |
| 60.22 | 1444 | corte | 28.4 | 0.368 |
| 62.09 | 1489 | montagem | 25.8 | 0.251 |
| 62.51 | 1499 | montagem | 69.1 | 0.709 |
| 63.47 | 1522 | corte | 36.4 | 0.297 |
| 66.39 | 1592 | corte | 24.5 | 0.313 |
| 68.14 | 1634 | montagem | 46.1 | 0.827 |
| 68.64 | 1646 | montagem | 44.7 | 0.459 |
| 72.39 | 1736 | montagem | 40.1 | 0.763 |
| 72.56 | 1740 | montagem | 31.6 | 0.281 |
| 72.81 | 1746 | montagem | 19.3 | 0.279 |
| 76.27 | 1829 | corte | 28.0 | 0.26 |
| 76.81 | 1842 | corte | 36.8 | 0.311 |

## Tomadas e fases de câmera

### T01 · 0.00 s · 5.30 s · luz 0.294 · sat 0.514 · nitidez centro/borda 5.6
[fala original] Inside a classroom,
- q1–4 (3 q) **move** recua: pico 13.4 px/q em 0.5, Σx 1.0 Σy -7.0 Σescala -1.5 % Σrot 0.1°, resíduo 6.6
- q6–9 (3 q) **move** recua: pico 10.3 px/q em 0.5, Σx -1.0 Σy -6.0 Σescala -1.2 % Σrot 0.1°, resíduo 5.1
- q11–15 (4 q) **deriva** tilt: pico 5.5 px/q em 0.0, Σx -1.0 Σy 3.0 Σescala -0.6 % Σrot 0.0°, resíduo 3.7
- q15–18 (3 q) **move** tilt: pico 9.9 px/q em 0.5, Σx -1.0 Σy 12.0 Σescala -0.2 % Σrot -0.2°, resíduo 3.8
- q18–21 (3 q) **deriva** recua: pico 4.7 px/q em 0.0, Σx 1.0 Σy 0.0 Σescala -1.0 % Σrot -0.2°, resíduo 3.7
- q21–28 (7 q) **move** recua: pico 7.4 px/q em 0.83, Σx 2.0 Σy 7.0 Σescala -1.7 % Σrot -0.3°, resíduo 3.6
- q30–34 (4 q) **move** tilt: pico 10.4 px/q em 0.67, Σx 4.0 Σy -13.0 Σescala -1.9 % Σrot 0.4°, resíduo 3.7
- q35–56 (21 q) **move** tilt: pico 71.7 px/q em 0.7, Σx 7.0 Σy -341.0 Σescala -49.7 % Σrot 4.6°, resíduo 12.5
- q57–60 (3 q) **deriva** tilt+paralaxe: pico 2.2 px/q em 0.5, Σx -2.0 Σy -2.0 Σescala 0.0 % Σrot -0.1°, resíduo 22.8
- q60–63 (3 q) **move** tilt+paralaxe: pico 9.6 px/q em 0.5, Σx -4.0 Σy -9.0 Σescala 0.8 % Σrot -0.3°, resíduo 19.9
- q65–71 (6 q) **deriva** recua+paralaxe: pico 3.5 px/q em 0.8, Σx -2.0 Σy 2.0 Σescala -0.5 % Σrot 0.0°, resíduo 24.4
- q71–80 (9 q) **segura** pan: pico 1.6 px/q em 0.75, Σx 3.0 Σy -1.0 Σescala -0.1 % Σrot 0.3°, resíduo 34.1
- q80–100 (20 q) **deriva** tilt+paralaxe: pico 4.0 px/q em 0.68, Σx 12.0 Σy 12.0 Σescala -0.5 % Σrot 0.6°, resíduo 43.5
- q100–105 (5 q) **move** tilt: pico 61.0 px/q em 0.25, Σx 62.0 Σy 119.0 Σescala 1.0 % Σrot -0.1°, resíduo 29.9
- q105–110 (5 q) **deriva** tilt+paralaxe: pico 2.6 px/q em 0.25, Σx 0.0 Σy 6.0 Σescala 0.5 % Σrot 0.0°, resíduo 16.8
- q111–127 (16 q) **move** empurra: pico 175.2 px/q em 0.93, Σx -44.0 Σy 82.0 Σescala 169.8 % Σrot 0.2°, resíduo 13.1

### T02 · 5.30 s · 14.10 s · luz 0.396 · sat 0.47 · nitidez centro/borda 3.7
[fala original] [fala original] [fala original] [fala original] [fala original]
- q133–136 (3 q) **segura** empurra: pico 0.9 px/q em 1.0, Σx 0.0 Σy 0.0 Σescala 0.3 % Σrot -0.0°, resíduo 15.3
- q137–146 (9 q) **move** pan: pico 60.4 px/q em 0.75, Σx 157.0 Σy 38.0 Σescala 26.6 % Σrot 3.9°, resíduo 22.5
- q148–189 (41 q) **move** empurra: pico 98.4 px/q em 0.4, Σx 497.0 Σy 303.0 Σescala 129.1 % Σrot 7.7°, resíduo 21.6
- q189–192 (3 q) **deriva** tilt: pico 2.9 px/q em 0.0, Σx 0.0 Σy 1.0 Σescala 0.3 % Σrot -0.0°, resíduo 2.0
- q192–233 (41 q) **move** tilt: pico 148.8 px/q em 0.23, Σx 247.0 Σy -740.0 Σescala -125.6 % Σrot 9.3°, resíduo 16.2
- q233–239 (6 q) **deriva** tilt+paralaxe: pico 3.2 px/q em 0.0, Σx 2.0 Σy 5.0 Σescala -0.1 % Σrot 0.0°, resíduo 48.6
- q239–242 (3 q) **segura** tilt: pico 1.1 px/q em 0.0, Σx 1.0 Σy 1.0 Σescala 0.1 % Σrot -0.0°, resíduo 31.5
- q242–249 (7 q) **deriva** tilt+paralaxe: pico 1.4 px/q em 0.0, Σx 3.0 Σy 4.0 Σescala 0.4 % Σrot -0.1°, resíduo 17.5
- q254–257 (3 q) **deriva** pan: pico 2.2 px/q em 1.0, Σx 2.0 Σy 2.0 Σescala 0.3 % Σrot -0.1°, resíduo 3.2
- q257–261 (4 q) **move** empurra: pico 12.8 px/q em 0.67, Σx 5.0 Σy 2.0 Σescala 3.1 % Σrot -0.2°, resíduo 7.7
- q262–277 (15 q) **move** empurra: pico 38.4 px/q em 0.5, Σx 11.0 Σy 26.0 Σescala 44.0 % Σrot 0.8°, resíduo 9.7
- q280–303 (23 q) **move** empurra: pico 92.1 px/q em 0.55, Σx -325.0 Σy 114.0 Σescala 90.2 % Σrot -1.4°, resíduo 23.2
- q304–320 (16 q) **move** recua: pico 35.9 px/q em 0.4, Σx 106.0 Σy 67.0 Σescala -41.4 % Σrot -0.6°, resíduo 10.9
- q320–328 (8 q) **deriva** tilt: pico 5.0 px/q em 0.29, Σx 5.0 Σy 8.0 Σescala 0.7 % Σrot 0.2°, resíduo 3.0
- q330–334 (4 q) **deriva** pan: pico 3.7 px/q em 0.33, Σx 6.0 Σy -3.0 Σescala 0.0 % Σrot -0.2°, resíduo 3.0
- q335–351 (16 q) **deriva** tilt: pico 6.2 px/q em 1.0, Σx 2.0 Σy -6.0 Σescala -0.3 % Σrot 0.4°, resíduo 3.9
- q351–357 (6 q) **move** recua: pico 6.4 px/q em 0.4, Σx 3.0 Σy -14.0 Σescala -2.7 % Σrot -0.1°, resíduo 3.6
- q357–396 (39 q) **deriva** recua: pico 4.2 px/q em 0.97, Σx -2.0 Σy 2.0 Σescala -6.6 % Σrot 0.9°, resíduo 4.3
- q396–442 (46 q) **move** empurra: pico 51.1 px/q em 0.8, Σx 53.0 Σy -80.0 Σescala 110.4 % Σrot -1.3°, resíduo 6.1
- q444–465 (21 q) **deriva** empurra: pico 3.5 px/q em 0.1, Σx 4.0 Σy 17.0 Σescala 3.8 % Σrot 0.4°, resíduo 1.7

### T03 · 19.39 s · 6.34 s · luz 0.435 · sat 0.444 · nitidez centro/borda 8.2
[fala original] [fala original] Fine, go,
- q467–496 (29 q) **deriva** empurra: pico 4.6 px/q em 0.39, Σx -16.0 Σy 9.0 Σescala 7.6 % Σrot 0.1°, resíduo 0.8
- q496–529 (33 q) **move** empurra: pico 54.7 px/q em 0.56, Σx -420.0 Σy 129.0 Σescala 106.0 % Σrot -2.8°, resíduo 16.9
- q529–567 (38 q) **deriva** empurra: pico 4.1 px/q em 1.0, Σx 0.0 Σy 23.0 Σescala 7.8 % Σrot -0.0°, resíduo 1.6
- q567–575 (8 q) **move** empurra: pico 9.0 px/q em 0.43, Σx -3.0 Σy -19.0 Σescala 5.5 % Σrot -0.0°, resíduo 3.3
- q575–579 (4 q) **deriva** pan: pico 2.8 px/q em 0.0, Σx 3.0 Σy -1.0 Σescala 0.5 % Σrot -0.0°, resíduo 4.2
- q579–583 (4 q) **segura** pan: pico 1.0 px/q em 0.33, Σx 2.0 Σy -1.0 Σescala -0.0 % Σrot -0.1°, resíduo 48.3
- q583–587 (4 q) **move** pan: pico 133.6 px/q em 0.33, Σx 183.0 Σy -14.0 Σescala -9.1 % Σrot 2.3°, resíduo 58.7
- q587–590 (3 q) **deriva** pan+paralaxe: pico 2.3 px/q em 0.5, Σx 4.0 Σy -1.0 Σescala -0.1 % Σrot -0.1°, resíduo 49.5
- q590–595 (5 q) **move** pan: pico 77.9 px/q em 0.25, Σx 123.0 Σy -44.0 Σescala -11.6 % Σrot 2.0°, resíduo 39.3
- q595–610 (15 q) **deriva** pan: pico 5.7 px/q em 0.14, Σx 13.0 Σy -0.0 Σescala -0.4 % Σrot 0.6°, resíduo 5.8
- q610–617 (7 q) **segura** tilt: pico 1.3 px/q em 0.67, Σx -0.0 Σy -1.0 Σescala 0.1 % Σrot 0.0°, resíduo 13.9

### T04 · 25.73 s · 2.71 s · luz 0.327 · sat 0.423 · nitidez centro/borda 2.6
Fala: go! [fala original]
- q619–623 (4 q) **move** empurra: pico 107.4 px/q em 0.33, Σx -22.0 Σy 42.0 Σescala 23.5 % Σrot -0.8°, resíduo 24.4
- q623–626 (3 q) **segura** tilt: pico 0.4 px/q em 1.0, Σx 0.0 Σy 0.0 Σescala -0.0 % Σrot 0.0°, resíduo 23.4
- q628–634 (6 q) **move** empurra: pico 67.6 px/q em 0.4, Σx 64.0 Σy 6.0 Σescala 26.8 % Σrot -0.2°, resíduo 28.2
- q634–640 (6 q) **segura** pan: pico 0.9 px/q em 0.8, Σx -2.0 Σy -1.0 Σescala 0.1 % Σrot 0.0°, resíduo 41.2
- q640–643 (3 q) **deriva** tilt+paralaxe: pico 1.6 px/q em 0.5, Σx 0.0 Σy 1.0 Σescala 0.0 % Σrot -0.0°, resíduo 25.0
- q643–647 (4 q) **segura** rola: pico 1.1 px/q em 1.0, Σx 1.0 Σy 1.0 Σescala 0.0 % Σrot 0.1°, resíduo 33.9
- q648–652 (4 q) **move** recua: pico 79.0 px/q em 0.67, Σx -65.0 Σy 2.0 Σescala -14.4 % Σrot 0.9°, resíduo 30.3
- q653–666 (13 q) **segura** recua: pico 1.1 px/q em 0.75, Σx -3.0 Σy -3.0 Σescala -0.8 % Σrot 0.1°, resíduo 17.4
- q666–674 (8 q) **deriva** recua+paralaxe: pico 2.7 px/q em 0.43, Σx -6.0 Σy 3.0 Σescala -1.3 % Σrot -0.0°, resíduo 31.8
- q674–681 (7 q) **move** pan: pico 73.6 px/q em 0.83, Σx -114.0 Σy -8.0 Σescala -5.7 % Σrot -1.0°, resíduo 7.7

### T05 · 28.44 s · 1.13 s · luz 0.381 · sat 0.444 · nitidez centro/borda 2.6
[fala original] For
- q686–691 (5 q) **move** tilt: pico 23.2 px/q em 0.25, Σx -6.0 Σy 27.0 Σescala -1.5 % Σrot -0.2°, resíduo 15.8
- q693–698 (5 q) **move** pan: pico 30.2 px/q em 0.25, Σx -25.0 Σy 11.0 Σescala 1.9 % Σrot -0.4°, resíduo 21.0
- q698–705 (7 q) **deriva** tilt: pico 3.6 px/q em 0.33, Σx -2.0 Σy 8.0 Σescala 1.1 % Σrot 0.8°, resíduo 2.9
- q705–709 (4 q) **move** pan: pico 146.8 px/q em 0.67, Σx -164.0 Σy 19.0 Σescala 3.3 % Σrot 0.7°, resíduo 22.8

### T06 · 29.57 s · 4.04 s · luz 0.407 · sat 0.457 · nitidez centro/borda 6.5
[fala original]
- q711–714 (3 q) **deriva** pan+paralaxe: pico 1.4 px/q em 0.0, Σx -1.0 Σy 0.0 Σescala 0.1 % Σrot -0.1°, resíduo 30.5
- q714–721 (7 q) **move** empurra: pico 89.9 px/q em 0.17, Σx -28.0 Σy 24.0 Σescala 45.2 % Σrot 2.6°, resíduo 28.8
- q722–729 (7 q) **move** empurra: pico 82.5 px/q em 0.17, Σx 13.0 Σy 7.0 Σescala 56.3 % Σrot 0.2°, resíduo 23.0
- q729–733 (4 q) **deriva** empurra: pico 3.6 px/q em 1.0, Σx -0.0 Σy -3.0 Σescala 1.3 % Σrot 0.1°, resíduo 4.4
- q733–737 (4 q) **move** tilt: pico 56.2 px/q em 0.67, Σx -5.0 Σy -65.0 Σescala -2.2 % Σrot -0.1°, resíduo 16.3
- q737–744 (7 q) **segura** pan: pico 1.5 px/q em 0.17, Σx 1.0 Σy -0.0 Σescala -0.1 % Σrot -0.0°, resíduo 23.1
- q744–748 (4 q) **deriva** tilt+paralaxe: pico 2.2 px/q em 0.67, Σx 1.0 Σy -2.0 Σescala -0.3 % Σrot -0.1°, resíduo 17.0
- q754–802 (48 q) **move** recua: pico 31.3 px/q em 0.23, Σx -19.0 Σy -116.0 Σescala -65.9 % Σrot 11.1°, resíduo 8.5
- q802–806 (4 q) **deriva** rola: pico 2.8 px/q em 0.0, Σx -1.0 Σy 0.0 Σescala -0.5 % Σrot 0.3°, resíduo 1.9

### T07 · 33.61 s · 2.58 s · luz 0.327 · sat 0.582 · nitidez centro/borda 2.6
[fala original]
- q807–868 (61 q) **deriva** empurra: pico 3.7 px/q em 0.68, Σx -23.0 Σy 4.0 Σescala 10.4 % Σrot -3.5°, resíduo 2.4

### T08 · 36.20 s · 7.59 s · luz 0.438 · sat 0.518 · nitidez centro/borda 3.4
Fala: I'll tell them. [fala original] [fala original]
- q869–872 (3 q) **segura** tilt: pico 0.8 px/q em 1.0, Σx -0.0 Σy -1.0 Σescala 0.0 % Σrot 0.0°, resíduo 36.1
- q874–916 (42 q) **move** tilt: pico 151.4 px/q em 0.9, Σx 105.0 Σy 308.0 Σescala 29.2 % Σrot 5.9°, resíduo 16.9
- q916–920 (4 q) **segura** recua: pico 0.5 px/q em 1.0, Σx 1.0 Σy 0.0 Σescala -0.2 % Σrot 0.0°, resíduo 29.9
- q922–930 (8 q) **move** recua: pico 34.3 px/q em 0.14, Σx 5.0 Σy 8.0 Σescala -15.6 % Σrot -0.8°, resíduo 11.4
- q931–939 (8 q) **segura** empurra: pico 1.4 px/q em 1.0, Σx -0.0 Σy -0.0 Σescala 0.3 % Σrot 0.0°, resíduo 0.8
- q939–942 (3 q) **deriva** empurra: pico 2.0 px/q em 0.5, Σx 0.0 Σy 1.0 Σescala 0.4 % Σrot 0.0°, resíduo 0.5
- q942–945 (3 q) **segura** empurra: pico 1.2 px/q em 1.0, Σx 0.0 Σy -0.0 Σescala 0.4 % Σrot -0.0°, resíduo 1.8
- q945–953 (8 q) **deriva** empurra: pico 1.4 px/q em 0.43, Σx 1.0 Σy -2.0 Σescala 1.1 % Σrot -0.0°, resíduo 0.8
- q953–960 (7 q) **segura** empurra: pico 1.0 px/q em 0.0, Σx 1.0 Σy 1.0 Σescala 0.9 % Σrot 0.0°, resíduo 0.4
- q960–967 (7 q) **deriva** pan: pico 4.1 px/q em 1.0, Σx 10.0 Σy 1.0 Σescala 1.2 % Σrot -0.1°, resíduo 1.1
- q967–1012 (45 q) **move** empurra: pico 38.5 px/q em 0.61, Σx 203.0 Σy 52.0 Σescala 49.6 % Σrot -1.3°, resíduo 4.4
- q1013–1025 (12 q) **move** empurra: pico 104.9 px/q em 0.36, Σx 21.0 Σy -26.0 Σescala 93.4 % Σrot -0.1°, resíduo 24.0
- q1026–1050 (24 q) **move** tilt: pico 57.9 px/q em 0.96, Σx -30.0 Σy -211.0 Σescala 6.2 % Σrot -1.0°, resíduo 3.7

### T09 · 43.78 s · 3.42 s · luz 0.325 · sat 0.61 · nitidez centro/borda 4.5
[fala original] [fala original]
- q1052–1061 (9 q) **deriva** pan+paralaxe: pico 3.0 px/q em 0.88, Σx -6.0 Σy -1.0 Σescala -0.9 % Σrot -0.1°, resíduo 13.9
- q1061–1064 (3 q) **move** pan: pico 7.8 px/q em 0.5, Σx 8.0 Σy 6.0 Σescala -0.4 % Σrot 0.2°, resíduo 7.7
- q1065–1085 (20 q) **move** pan: pico 35.0 px/q em 0.63, Σx 77.0 Σy 51.0 Σescala 3.6 % Σrot -0.1°, resíduo 5.8
- q1085–1088 (3 q) **deriva** pan+paralaxe: pico 1.4 px/q em 0.0, Σx 2.0 Σy 2.0 Σescala 0.0 % Σrot -0.0°, resíduo 52.1
- q1088–1091 (3 q) **move** tilt+paralaxe: pico 38.8 px/q em 0.5, Σx -6.0 Σy -15.0 Σescala -1.9 % Σrot 1.2°, resíduo 33.0
- q1093–1127 (34 q) **move** tilt: pico 87.9 px/q em 0.03, Σx -84.0 Σy 228.0 Σescala 8.2 % Σrot 2.2°, resíduo 14.6

### T10 · 47.20 s · 3.46 s · luz 0.386 · sat 0.535 · nitidez centro/borda 2.5
[fala original] All 15 kids are safe.
- q1136–1152 (16 q) **move** pan: pico 113.9 px/q em 0.07, Σx -178.0 Σy -31.0 Σescala 20.8 % Σrot 0.2°, resíduo 13.4
- q1152–1160 (8 q) **deriva** tilt+paralaxe: pico 2.8 px/q em 0.0, Σx -0.0 Σy -6.0 Σescala 1.1 % Σrot 0.1°, resíduo 9.5
- q1160–1169 (9 q) **move** empurra: pico 13.3 px/q em 0.12, Σx -2.0 Σy 23.0 Σescala 8.0 % Σrot -0.1°, resíduo 4.9
- q1169–1215 (46 q) **deriva** empurra: pico 2.7 px/q em 0.8, Σx 5.0 Σy 39.0 Σescala 10.0 % Σrot -0.2°, resíduo 1.0

### T11 · 50.67 s · 3.46 s · luz 0.502 · sat 0.493 · nitidez centro/borda 2.1
[fala original]
- q1216–1220 (4 q) **segura** empurra: pico 0.9 px/q em 1.0, Σx 0.0 Σy 1.0 Σescala 0.4 % Σrot 0.0°, resíduo 0.6
- q1220–1262 (42 q) **deriva** empurra: pico 4.1 px/q em 0.95, Σx 12.0 Σy 27.0 Σescala 14.1 % Σrot -0.1°, resíduo 1.5
- q1262–1298 (36 q) **move** empurra: pico 49.2 px/q em 1.0, Σx 27.0 Σy -6.0 Σescala 114.7 % Σrot 0.2°, resíduo 5.0

### T12 · 54.13 s · 0.88 s · luz 0.57 · sat 0.386 · nitidez centro/borda 13.6
Fala: 28 years
- q1301–1319 (18 q) **segura** tilt: pico 0.7 px/q em 0.53, Σx -2.0 Σy -3.0 Σescala -0.1 % Σrot 0.1°, resíduo 7.2

### T13 · 55.00 s · 1.75 s · luz 0.508 · sat 0.441 · nitidez centro/borda 1.9
[fala original]
- q1320–1324 (4 q) **segura** tilt: pico 1.2 px/q em 0.33, Σx -0.0 Σy -1.0 Σescala -0.1 % Σrot -0.0°, resíduo 10.8
- q1324–1329 (5 q) **deriva** tilt: pico 6.7 px/q em 0.25, Σx -3.0 Σy -6.0 Σescala -0.7 % Σrot 0.1°, resíduo 1.3
- q1329–1332 (3 q) **segura** pan: pico 1.5 px/q em 1.0, Σx 1.0 Σy 1.0 Σescala 0.2 % Σrot -0.0°, resíduo 2.0
- q1332–1342 (10 q) **deriva** tilt: pico 4.7 px/q em 1.0, Σx 8.0 Σy 8.0 Σescala 1.0 % Σrot -0.2°, resíduo 2.0
- q1345–1352 (7 q) **segura** pan: pico 0.7 px/q em 1.0, Σx 1.0 Σy 1.0 Σescala 0.1 % Σrot -0.1°, resíduo 27.8
- q1352–1355 (3 q) **deriva** tilt+paralaxe: pico 2.1 px/q em 0.5, Σx 0.0 Σy 2.0 Σescala 0.3 % Σrot -0.0°, resíduo 10.7
- q1355–1361 (6 q) **segura** tilt: pico 1.2 px/q em 0.4, Σx 1.0 Σy -1.0 Σescala -0.1 % Σrot -0.0°, resíduo 26.1

### T14 · 56.75 s · 0.17 s · luz 0.416 · sat 0.363 · nitidez centro/borda 1.3
Fala: sees
- q1362–1365 (3 q) **segura** pan: pico 0.9 px/q em 1.0, Σx 1.0 Σy -0.0 Σescala -0.0 % Σrot -0.0°, resíduo 7.8

### T15 · 56.92 s · 1.25 s · luz 0.413 · sat 0.455 · nitidez centro/borda 4.7
Fala: a wave drag a man
- q1366–1376 (10 q) **move** pan: pico 77.5 px/q em 0.89, Σx -170.0 Σy 104.0 Σescala 30.1 % Σrot 1.4°, resíduo 22.8
- q1376–1381 (5 q) **segura** rola: pico 0.6 px/q em 0.5, Σx 0.0 Σy 0.0 Σescala 0.1 % Σrot -0.1°, resíduo 36.1
- q1381–1385 (4 q) **deriva** tilt+paralaxe: pico 3.0 px/q em 0.33, Σx -0.0 Σy 3.0 Σescala 0.5 % Σrot -0.1°, resíduo 23.6
- q1388–1394 (6 q) **move** tilt: pico 10.4 px/q em 0.2, Σx -2.0 Σy 10.0 Σescala 1.7 % Σrot -1.0°, resíduo 15.3

### T16 · 58.17 s · 0.92 s · luz 0.558 · sat 0.308 · nitidez centro/borda 0.8
[fala original]
- q1396–1404 (8 q) **deriva** pan+paralaxe: pico 4.3 px/q em 1.0, Σx -6.0 Σy 2.0 Σescala -0.1 % Σrot -0.0°, resíduo 14.8
- q1404–1414 (10 q) **move** tilt: pico 37.2 px/q em 0.89, Σx 16.0 Σy -65.0 Σescala 4.7 % Σrot 0.2°, resíduo 13.2

### T17 · 59.09 s · 0.17 s · luz 0.213 · sat 0.615 · nitidez centro/borda 0.6
Fala: Another
- q1418–1421 (3 q) **segura** tilt: pico 0.4 px/q em 1.0, Σx 0.0 Σy 0.0 Σescala -0.0 % Σrot 0.0°, resíduo 2.4

### T18 · 59.26 s · 0.96 s · luz 0.294 · sat 0.52 · nitidez centro/borda 5.3
Fala: student tries
- q1423–1429 (6 q) **move** tilt: pico 39.9 px/q em 0.2, Σx -7.0 Σy 51.0 Σescala -5.1 % Σrot -0.5°, resíduo 5.2
- q1429–1432 (3 q) **deriva** tilt: pico 4.2 px/q em 0.0, Σx -2.0 Σy 8.0 Σescala -0.1 % Σrot 0.1°, resíduo 2.6
- q1432–1443 (11 q) **move** tilt: pico 31.6 px/q em 0.9, Σx -9.0 Σy 65.0 Σescala 6.2 % Σrot 0.5°, resíduo 4.7

### T19 · 60.22 s · 1.88 s · luz 0.418 · sat 0.441 · nitidez centro/borda 1.0
[fala original]
- q1445–1450 (5 q) **segura** tilt: pico 0.9 px/q em 1.0, Σx -0.0 Σy 1.0 Σescala 0.0 % Σrot 0.0°, resíduo 12.3
- q1450–1454 (4 q) **deriva** pan+paralaxe: pico 2.5 px/q em 0.33, Σx 3.0 Σy 1.0 Σescala 0.1 % Σrot -0.2°, resíduo 18.7
- q1454–1458 (4 q) **segura** tilt: pico 0.6 px/q em 0.0, Σx -0.0 Σy 1.0 Σescala 0.0 % Σrot 0.0°, resíduo 21.6
- q1458–1461 (3 q) **deriva** pan+paralaxe: pico 2.4 px/q em 0.5, Σx -3.0 Σy -1.0 Σescala -0.1 % Σrot 0.2°, resíduo 15.4
- q1461–1484 (23 q) **move** pan: pico 75.5 px/q em 0.27, Σx -399.0 Σy -135.0 Σescala 3.2 % Σrot -18.3°, resíduo 16.2
- q1484–1489 (5 q) **deriva** pan: pico 4.6 px/q em 0.0, Σx -9.0 Σy -4.0 Σescala 0.1 % Σrot -0.5°, resíduo 1.5

### T20 · 62.09 s · 0.42 s · luz 0.562 · sat 0.29 · nitidez centro/borda 0.8
Fala: too.
- q1490–1497 (7 q) **deriva** tilt: pico 3.5 px/q em 0.0, Σx -4.0 Σy -11.0 Σescala 0.5 % Σrot -0.2°, resíduo 1.2

### T21 · 62.51 s · 0.96 s · luz 0.405 · sat 0.458 · nitidez centro/borda 4.8
[fala original]
- q1503–1508 (5 q) **segura** tilt: pico 1.2 px/q em 0.75, Σx -1.0 Σy 2.0 Σescala 0.2 % Σrot 0.1°, resíduo 37.7
- q1508–1514 (6 q) **move** empurra: pico 50.7 px/q em 0.8, Σx 8.0 Σy 13.0 Σescala 19.9 % Σrot -0.4°, resíduo 10.5
- q1514–1522 (8 q) **segura** pan: pico 0.8 px/q em 0.0, Σx 1.0 Σy 0.0 Σescala 0.1 % Σrot -0.1°, resíduo 27.6

### T22 · 63.47 s · 2.92 s · luz 0.489 · sat 0.48 · nitidez centro/borda 1.9
[fala original] [fala original]
- q1523–1534 (11 q) **segura** pan: pico 1.8 px/q em 0.7, Σx 2.0 Σy -0.0 Σescala -0.2 % Σrot -0.1°, resíduo 16.5
- q1534–1553 (19 q) **deriva** tilt: pico 2.1 px/q em 0.56, Σx 10.0 Σy 13.0 Σescala 2.2 % Σrot -0.2°, resíduo 1.5
- q1553–1556 (3 q) **move** tilt+paralaxe: pico 27.8 px/q em 0.5, Σx -19.0 Σy -21.0 Σescala 0.0 % Σrot 0.2°, resíduo 13.0
- q1556–1569 (13 q) **segura** tilt: pico 1.1 px/q em 0.42, Σx -1.0 Σy -2.0 Σescala 0.0 % Σrot -0.1°, resíduo 51.1
- q1571–1575 (4 q) **segura** empurra: pico 1.4 px/q em 1.0, Σx 0.0 Σy 0.0 Σescala 0.0 % Σrot -0.0°, resíduo 13.0
- q1576–1581 (5 q) **segura** empurra: pico 1.0 px/q em 1.0, Σx -0.0 Σy 0.0 Σescala 0.3 % Σrot -0.0°, resíduo 16.0
- q1581–1587 (6 q) **deriva** empurra+paralaxe: pico 1.8 px/q em 0.2, Σx -0.0 Σy 3.0 Σescala 0.8 % Σrot 0.0°, resíduo 8.8
- q1587–1592 (5 q) **segura** tilt: pico 1.1 px/q em 0.5, Σx -0.0 Σy 1.0 Σescala 0.2 % Σrot -0.0°, resíduo 3.5

### T23 · 66.39 s · 1.75 s · luz 0.43 · sat 0.436 · nitidez centro/borda 5.2
[fala original] He
- q1595–1606 (11 q) **segura** pan: pico 0.9 px/q em 0.2, Σx -2.0 Σy -0.0 Σescala -0.1 % Σrot 0.2°, resíduo 9.5
- q1606–1609 (3 q) **deriva** pan+paralaxe: pico 2.0 px/q em 0.5, Σx -2.0 Σy -1.0 Σescala -0.1 % Σrot 0.1°, resíduo 10.3
- q1618–1634 (16 q) **segura** tilt: pico 1.2 px/q em 0.8, Σx -1.0 Σy -2.0 Σescala 0.0 % Σrot 0.0°, resíduo 13.0

### T24 · 68.14 s · 0.50 s · luz 0.337 · sat 0.444 · nitidez centro/borda 3.1
[fala original]
- q1635–1642 (7 q) **move** tilt: pico 52.1 px/q em 0.17, Σx -4.0 Σy -85.0 Σescala -10.9 % Σrot -0.2°, resíduo 5.1
- q1642–1646 (4 q) **segura** tilt: pico 1.0 px/q em 1.0, Σx -0.0 Σy -2.0 Σescala -0.2 % Σrot 0.0°, resíduo 8.9

### T25 · 68.64 s · 3.75 s · luz 0.335 · sat 0.421 · nitidez centro/borda 1.9
[fala original] The man
- q1647–1662 (15 q) **move** tilt: pico 17.1 px/q em 0.21, Σx -98.0 Σy 123.0 Σescala 4.6 % Σrot 0.3°, resíduo 6.4
- q1662–1670 (8 q) **deriva** recua: pico 4.1 px/q em 1.0, Σx 0.0 Σy -2.0 Σescala -1.2 % Σrot 0.0°, resíduo 1.8
- q1670–1676 (6 q) **move** tilt: pico 5.1 px/q em 0.4, Σx 3.0 Σy -21.0 Σescala -1.3 % Σrot -0.0°, resíduo 2.2
- q1676–1682 (6 q) **deriva** tilt: pico 3.8 px/q em 0.0, Σx -3.0 Σy -11.0 Σescala -0.4 % Σrot 0.1°, resíduo 2.1
- q1682–1686 (4 q) **segura** pan: pico 1.1 px/q em 0.0, Σx -2.0 Σy 1.0 Σescala -0.1 % Σrot 0.0°, resíduo 1.8
- q1686–1698 (12 q) **deriva** tilt: pico 3.7 px/q em 1.0, Σx 5.0 Σy 24.0 Σescala -0.2 % Σrot 0.1°, resíduo 2.4
- q1698–1704 (6 q) **move** tilt: pico 5.5 px/q em 0.4, Σx 5.0 Σy 23.0 Σescala -0.4 % Σrot 0.1°, resíduo 2.8
- q1704–1727 (23 q) **deriva** tilt: pico 4.9 px/q em 1.0, Σx -11.0 Σy 33.0 Σescala -1.8 % Σrot 0.1°, resíduo 1.7
- q1727–1736 (9 q) **move** tilt: pico 14.4 px/q em 0.88, Σx 16.0 Σy 63.0 Σescala -1.8 % Σrot -0.3°, resíduo 2.8

### T26 · 72.39 s · 0.17 s · luz 0.4 · sat 0.616 · nitidez centro/borda 0.2
Fala: lives.

### T27 · 72.56 s · 0.25 s · luz 0.527 · sat 0.381 · nitidez centro/borda 4.2
Fala: —
- q1741–1746 (5 q) **move** tilt: pico 63.4 px/q em 0.0, Σx 17.0 Σy 118.0 Σescala 0.8 % Σrot 0.4°, resíduo 20.4

### T28 · 72.81 s · 3.46 s · luz 0.481 · sat 0.423 · nitidez centro/borda 3.5
[fala original] [fala original]
- q1748–1753 (5 q) **deriva** pan+paralaxe: pico 2.5 px/q em 0.25, Σx -4.0 Σy 1.0 Σescala 0.0 % Σrot 0.3°, resíduo 49.6
- q1753–1763 (10 q) **move** pan: pico 102.8 px/q em 0.11, Σx -364.0 Σy 4.0 Σescala 0.3 % Σrot 0.5°, resíduo 15.9
- q1764–1776 (12 q) **segura** empurra: pico 1.4 px/q em 1.0, Σx 0.0 Σy 3.0 Σescala 0.8 % Σrot 0.0°, resíduo 1.9
- q1779–1804 (25 q) **segura** empurra: pico 1.3 px/q em 0.0, Σx 0.0 Σy 8.0 Σescala 1.9 % Σrot 0.1°, resíduo 0.7
- q1805–1826 (21 q) **segura** tilt: pico 1.3 px/q em 0.0, Σx 1.0 Σy 8.0 Σescala 1.3 % Σrot 0.1°, resíduo 0.4
- q1826–1829 (3 q) **move** pan: pico 138.1 px/q em 1.0, Σx -164.0 Σy 1.0 Σescala -0.1 % Σrot 0.0°, resíduo 10.6

### T29 · 76.27 s · 0.54 s · luz 0.349 · sat 0.407 · nitidez centro/borda 2.4
[fala original]
- q1830–1834 (4 q) **segura** pan: pico 1.2 px/q em 1.0, Σx -1.0 Σy 1.0 Σescala -0.0 % Σrot 0.1°, resíduo 40.8
- q1834–1841 (7 q) **deriva** pan+paralaxe: pico 3.4 px/q em 0.17, Σx -4.0 Σy 3.0 Σescala 0.0 % Σrot 0.0°, resíduo 49.1

### T30 · 76.81 s · 8.55 s · luz 0.387 · sat 0.48 · nitidez centro/borda 3.6
Fala: heroes. [fala original] [fala original] [fala original]
- q1843–1869 (26 q) **deriva** empurra: pico 4.4 px/q em 0.16, Σx -17.0 Σy 1.0 Σescala 10.0 % Σrot 1.5°, resíduo 8.7
- q1870–1880 (10 q) **deriva** empurra: pico 4.4 px/q em 0.0, Σx 4.0 Σy 4.0 Σescala 4.6 % Σrot 0.7°, resíduo 9.8
- q1880–1890 (10 q) **move** empurra: pico 4.6 px/q em 0.11, Σx 10.0 Σy 7.0 Σescala 4.6 % Σrot 0.6°, resíduo 11.0
- q1890–1893 (3 q) **deriva** empurra: pico 4.2 px/q em 0.0, Σx 3.0 Σy 1.0 Σescala 1.2 % Σrot 0.2°, resíduo 6.3
- q1895–1898 (3 q) **deriva** empurra: pico 4.3 px/q em 1.0, Σx 2.0 Σy 2.0 Σescala 1.2 % Σrot 0.3°, resíduo 5.1
- q1898–1901 (3 q) **move** empurra: pico 4.7 px/q em 0.5, Σx 3.0 Σy 2.0 Σescala 1.3 % Σrot 0.2°, resíduo 4.1
- q1902–1994 (92 q) **move** empurra: pico 52.1 px/q em 0.67, Σx -43.0 Σy -122.0 Σescala 218.3 % Σrot -6.2°, resíduo 6.7
- q1999–2029 (30 q) **move** tilt: pico 117.3 px/q em 0.45, Σx 3.0 Σy 1706.0 Σescala -11.3 % Σrot -0.3°, resíduo 12.5
- q2030–2039 (9 q) **segura** empurra: pico 0.9 px/q em 1.0, Σx 0.0 Σy 0.0 Σescala 0.5 % Σrot -0.0°, resíduo 0.3
- q2039–2046 (7 q) **deriva** empurra: pico 1.5 px/q em 0.5, Σx 1.0 Σy -1.0 Σescala 1.0 % Σrot -0.0°, resíduo 0.9
