# Tomadas, cortes e movimentos — medido quadro a quadro (24 q/s)

Resumo: `{"tomadas": 42, "tomada_mediana_s": 1.9805000000000001, "tomada_p90_s": 5.670899999999999, "tomadas_acima_4s_frac_tempo": 0.53, "fases": {"segura": {"n": 49, "quadros_mediana": 5.0, "p25": 4.0, "p75": 8.0, "frac_tempo": 0.154}, "deriva": {"n": 75, "quadros_mediana": 7.0, "p25": 3.5, "p75": 14.5, "frac_tempo": 0.289}, "move": {"n": 98, "quadros_mediana": 7.0, "p25": 4.0, "p75": 16.0, "frac_tempo": 0.481}}, "move_pico_em_mediana": 0.5, "move_pico_vel_mediana": 54.15, "cortes_na_frase_frac": 0.341, "corte_menos_frase_mediana_s": 0.331, "corte_menos_palavra_mediana_s": -0.043}`

## Eventos de imagem

| t (s) | quadro | tipo | dif | hist |
|---|---|---|---|---|
| 2.79 | 67 | clarao | 72.2 | 0.646 |
| 17.05 | 409 | corte | 76.7 | 0.795 |
| 20.85 | 500 | montagem | 25.6 | 0.257 |
| 21.10 | 506 | montagem | 46.1 | 0.464 |
| 21.27 | 510 | montagem | 45.9 | 0.864 |
| 25.81 | 619 | montagem | 36.4 | 0.815 |
| 26.15 | 627 | montagem | 103.4 | 0.974 |
| 26.61 | 638 | montagem | 100.9 | 0.905 |
| 26.94 | 646 | montagem | 111.1 | 0.964 |
| 27.27 | 654 | montagem | 105.6 | 0.928 |
| 27.61 | 662 | montagem | 34.8 | 0.814 |
| 33.40 | 801 | montagem | 30.6 | 0.204 |
| 33.57 | 805 | montagem | 38.2 | 0.131 |
| 33.73 | 809 | montagem | 30.0 | 0.074 |
| 36.11 | 866 | corte | 58.3 | 0.699 |
| 40.07 | 961 | montagem | 26.7 | 0.442 |
| 40.24 | 965 | montagem | 29.8 | 0.432 |
| 42.83 | 1027 | corte | 25.4 | 0.268 |
| 53.04 | 1272 | corte | 44.9 | 0.664 |
| 54.96 | 1318 | corte | 83.5 | 0.66 |
| 57.38 | 1376 | montagem | 23.6 | 0.271 |
| 57.63 | 1382 | montagem | 70.8 | 0.908 |
| 57.84 | 1387 | montagem | 43.7 | 0.351 |
| 60.67 | 1455 | montagem | 50.3 | 0.252 |
| 61.01 | 1463 | montagem | 61.8 | 0.492 |
| 63.30 | 1518 | corte | 44.3 | 0.301 |
| 67.43 | 1617 | montagem | 22.5 | 0.129 |
| 67.60 | 1621 | montagem | 21.5 | 0.12 |
| 68.72 | 1648 | corte | 38.2 | 0.346 |
| 69.97 | 1678 | montagem | 29.8 | 0.156 |
| 70.14 | 1682 | montagem | 18.3 | 0.128 |
| 71.60 | 1717 | corte | 30.3 | 0.258 |
| 74.02 | 1775 | corte | 79.2 | 0.935 |
| 76.64 | 1838 | corte | 17.4 | 0.709 |
| 84.90 | 2036 | corte | 40.5 | 0.273 |
| 87.40 | 2096 | corte | 26.4 | 0.27 |
| 91.07 | 2184 | corte | 85.7 | 0.81 |
| 94.99 | 2278 | montagem | 33.8 | 0.286 |
| 95.16 | 2282 | montagem | 55.4 | 0.554 |
| 97.37 | 2335 | corte | 42.0 | 0.389 |
| 99.41 | 2384 | montagem | 30.3 | 0.256 |
| 99.62 | 2389 | montagem | 33.5 | 0.326 |

## Tomadas e fases de câmera

### T01 · 0.00 s · 17.05 s · luz 0.349 · sat 0.419 · nitidez centro/borda 5.2
[fala original] [fala original] [fala original] [fala original] [fala original]
- q1–5 (4 q) **move** tilt: pico 25.3 px/q em 0.0, Σx -2.0 Σy -24.0 Σescala -4.2 % Σrot -0.3°, resíduo 8.1
- q6–9 (3 q) **move** tilt+paralaxe: pico 11.0 px/q em 0.5, Σx -1.0 Σy -9.0 Σescala -1.1 % Σrot 0.0°, resíduo 10.0
- q10–14 (4 q) **move** recua: pico 20.4 px/q em 0.33, Σx -2.0 Σy 2.0 Σescala -5.3 % Σrot -0.5°, resíduo 9.1
- q17–24 (7 q) **move** recua: pico 27.3 px/q em 0.33, Σx 7.0 Σy -16.0 Σescala -12.9 % Σrot -0.3°, resíduo 10.9
- q24–27 (3 q) **segura** pan: pico 0.9 px/q em 0.0, Σx -1.0 Σy -1.0 Σescala -0.1 % Σrot 0.0°, resíduo 9.4
- q27–30 (3 q) **deriva** tilt+paralaxe: pico 3.0 px/q em 0.5, Σx -1.0 Σy -2.0 Σescala -0.2 % Σrot 0.0°, resíduo 11.6
- q31–35 (4 q) **deriva** tilt+paralaxe: pico 2.8 px/q em 0.33, Σx 1.0 Σy -3.0 Σescala -0.4 % Σrot -0.1°, resíduo 13.2
- q35–39 (4 q) **move** pan: pico 22.2 px/q em 0.33, Σx 31.0 Σy -20.0 Σescala -0.7 % Σrot 0.5°, resíduo 10.3
- q39–43 (4 q) **segura** tilt: pico 1.1 px/q em 0.0, Σx 1.0 Σy -2.0 Σescala 0.1 % Σrot 0.0°, resíduo 6.1
- q43–47 (4 q) **move** empurra: pico 73.2 px/q em 0.67, Σx 32.0 Σy 32.0 Σescala 11.9 % Σrot 0.3°, resíduo 16.0
- q47–74 (27 q) **segura** empurra: pico 1.2 px/q em 0.12, Σx -3.0 Σy 1.0 Σescala 0.7 % Σrot 0.0°, resíduo 33.3
- q74–82 (8 q) **move** empurra: pico 69.6 px/q em 0.14, Σx -1.0 Σy -76.0 Σescala 19.4 % Σrot -0.3°, resíduo 9.4
- q82–86 (4 q) **segura** tilt: pico 0.9 px/q em 1.0, Σx -0.0 Σy -1.0 Σescala 0.2 % Σrot 0.0°, resíduo 20.0
- q86–95 (9 q) **move** empurra: pico 148.0 px/q em 0.88, Σx 38.0 Σy 60.0 Σescala 28.1 % Σrot -3.4°, resíduo 17.2
- q95–100 (5 q) **segura** tilt: pico 1.3 px/q em 0.5, Σx 1.0 Σy 1.0 Σescala -0.0 % Σrot -0.0°, resíduo 28.0
- q100–106 (6 q) **deriva** tilt+paralaxe: pico 2.9 px/q em 0.6, Σx -1.0 Σy 4.0 Σescala 0.5 % Σrot 0.1°, resíduo 13.8
- q106–120 (14 q) **move** empurra: pico 48.7 px/q em 0.08, Σx -2.0 Σy 57.0 Σescala 68.7 % Σrot 0.0°, resíduo 9.7
- q120–133 (13 q) **deriva** empurra+paralaxe: pico 4.4 px/q em 0.08, Σx -4.0 Σy 6.0 Σescala 2.2 % Σrot 0.1°, resíduo 6.3
- q133–137 (4 q) **move** empurra: pico 13.9 px/q em 0.33, Σx -0.0 Σy 11.0 Σescala 2.7 % Σrot 0.1°, resíduo 5.6
- q137–143 (6 q) **deriva** empurra: pico 5.8 px/q em 1.0, Σx 1.0 Σy 1.0 Σescala 1.0 % Σrot 0.3°, resíduo 3.9
- q144–155 (11 q) **deriva** recua: pico 4.6 px/q em 0.2, Σx 3.0 Σy -4.0 Σescala -1.5 % Σrot 0.3°, resíduo 4.9
- q155–168 (13 q) **move** recua: pico 68.9 px/q em 0.58, Σx -197.0 Σy -108.0 Σescala -40.4 % Σrot -1.0°, resíduo 17.2
- q170–183 (13 q) **move** pan: pico 33.9 px/q em 0.08, Σx -78.0 Σy -47.0 Σescala -10.2 % Σrot 1.3°, resíduo 14.1
- q183–191 (8 q) **deriva** tilt: pico 4.3 px/q em 0.86, Σx 0.0 Σy -10.0 Σescala -0.1 % Σrot -0.0°, resíduo 3.2
- q191–210 (19 q) **move** empurra: pico 71.4 px/q em 0.89, Σx 20.0 Σy -51.0 Σescala 90.9 % Σrot 2.1°, resíduo 8.6
- q213–216 (3 q) **deriva** pan: pico 3.9 px/q em 1.0, Σx 3.0 Σy -2.0 Σescala 0.4 % Σrot -0.2°, resíduo 7.9
- q216–220 (4 q) **move** pan: pico 6.4 px/q em 1.0, Σx 10.0 Σy -7.0 Σescala -0.1 % Σrot -0.7°, resíduo 8.6
- q221–224 (3 q) **segura** tilt: pico 0.7 px/q em 0.5, Σx 1.0 Σy -1.0 Σescala -0.0 % Σrot 0.0°, resíduo 10.9
- q224–229 (5 q) **move** tilt: pico 35.8 px/q em 0.25, Σx 33.0 Σy -56.0 Σescala 2.4 % Σrot 0.7°, resíduo 11.0
- q229–237 (8 q) **segura** tilt: pico 0.7 px/q em 0.43, Σx -1.0 Σy 2.0 Σescala -0.2 % Σrot -0.0°, resíduo 40.6
- q237–249 (12 q) **move** tilt: pico 151.1 px/q em 0.09, Σx -172.0 Σy 423.0 Σescala -26.9 % Σrot -2.2°, resíduo 28.2
- q249–253 (4 q) **deriva** empurra+paralaxe: pico 2.8 px/q em 0.0, Σx 2.0 Σy 1.0 Σescala 0.8 % Σrot -0.1°, resíduo 7.4
- q253–277 (24 q) **move** empurra: pico 10.3 px/q em 0.39, Σx 25.0 Σy 37.0 Σescala 22.0 % Σrot 0.1°, resíduo 5.7
- q277–285 (8 q) **deriva** empurra: pico 3.9 px/q em 1.0, Σx 8.0 Σy 3.0 Σescala 1.9 % Σrot -0.2°, resíduo 4.1
- q285–289 (4 q) **move** tilt: pico 4.1 px/q em 0.33, Σx 3.0 Σy 8.0 Σescala 1.3 % Σrot -0.1°, resíduo 3.4
- q289–300 (11 q) **deriva** empurra: pico 4.3 px/q em 0.0, Σx 12.0 Σy 12.0 Σescala 3.2 % Σrot -0.3°, resíduo 3.3
- q300–307 (7 q) **move** pan: pico 9.1 px/q em 0.83, Σx 14.0 Σy 13.0 Σescala 2.4 % Σrot -0.5°, resíduo 2.8
- q309–312 (3 q) **move** pan+paralaxe: pico 53.0 px/q em 0.5, Σx -29.0 Σy -10.0 Σescala -2.2 % Σrot 1.5°, resíduo 37.7
- q312–319 (7 q) **segura** pan: pico 1.0 px/q em 0.0, Σx -0.0 Σy -0.0 Σescala -0.0 % Σrot 0.0°, resíduo 36.3
- q319–325 (6 q) **move** pan: pico 49.5 px/q em 0.2, Σx -111.0 Σy -65.0 Σescala -2.2 % Σrot -1.4°, resíduo 13.8
- q326–330 (4 q) **move** pan: pico 56.3 px/q em 0.67, Σx 76.0 Σy -14.0 Σescala 1.2 % Σrot 1.5°, resíduo 11.9
- q330–335 (5 q) **segura** pan: pico 0.9 px/q em 0.5, Σx 2.0 Σy -0.0 Σescala -0.1 % Σrot -0.1°, resíduo 49.1
- q336–352 (16 q) **segura** pan: pico 1.5 px/q em 0.0, Σx 3.0 Σy -2.0 Σescala -0.0 % Σrot -0.0°, resíduo 13.5
- q352–356 (4 q) **deriva** empurra: pico 7.4 px/q em 1.0, Σx 0.0 Σy 5.0 Σescala 1.2 % Σrot -0.1°, resíduo 5.2
- q356–366 (10 q) **move** empurra: pico 12.9 px/q em 0.11, Σx 1.0 Σy 33.0 Σescala 7.0 % Σrot 0.1°, resíduo 5.0
- q366–370 (4 q) **deriva** tilt: pico 3.3 px/q em 1.0, Σx -1.0 Σy 9.0 Σescala 0.4 % Σrot 0.1°, resíduo 2.8
- q370–380 (10 q) **move** recua: pico 11.7 px/q em 0.44, Σx -1.0 Σy 26.0 Σescala -10.8 % Σrot 0.4°, resíduo 6.4
- q381–384 (3 q) **segura** recua: pico 1.0 px/q em 0.0, Σx 0.0 Σy 1.0 Σescala -0.2 % Σrot -0.0°, resíduo 8.3
- q384–389 (5 q) **deriva** tilt: pico 2.4 px/q em 0.5, Σx -1.0 Σy 7.0 Σescala 0.0 % Σrot 0.1°, resíduo 4.7
- q389–409 (20 q) **move** empurra: pico 25.2 px/q em 1.0, Σx -2.0 Σy 74.0 Σescala 61.9 % Σrot 0.5°, resíduo 8.0

### T02 · 17.05 s · 3.79 s · luz 0.557 · sat 0.317 · nitidez centro/borda 18.3
[fala original] Speaking out against slavery.
- q410–443 (33 q) **move** recua: pico 44.6 px/q em 0.62, Σx 13.0 Σy -162.0 Σescala -52.7 % Σrot 2.2°, resíduo 10.2
- q443–455 (12 q) **deriva** tilt+paralaxe: pico 2.2 px/q em 0.0, Σx 2.0 Σy -8.0 Σescala -0.6 % Σrot -0.3°, resíduo 8.3
- q455–463 (8 q) **segura** pan: pico 1.1 px/q em 0.0, Σx 3.0 Σy 1.0 Σescala 0.2 % Σrot -0.2°, resíduo 8.5
- q463–466 (3 q) **deriva** pan: pico 2.8 px/q em 1.0, Σx -3.0 Σy 1.0 Σescala 0.1 % Σrot 0.1°, resíduo 7.8
- q468–488 (20 q) **deriva** tilt: pico 7.2 px/q em 0.63, Σx -2.0 Σy 16.0 Σescala 1.9 % Σrot -0.2°, resíduo 5.2
- q489–496 (7 q) **deriva** tilt+paralaxe: pico 1.7 px/q em 0.17, Σx -3.0 Σy 3.0 Σescala 0.3 % Σrot 0.2°, resíduo 11.3
- q497–500 (3 q) **move** empurra: pico 45.1 px/q em 1.0, Σx -3.0 Σy 18.0 Σescala 7.8 % Σrot -1.2°, resíduo 16.0

### T03 · 20.85 s · 0.25 s · luz 0.62 · sat 0.334 · nitidez centro/borda 8.2
Fala: —
- q501–504 (3 q) **move** empurra: pico 139.0 px/q em 0.5, Σx 3.0 Σy 46.0 Σescala 36.8 % Σrot -0.0°, resíduo 30.4

### T04 · 21.10 s · 0.17 s · luz 0.581 · sat 0.472 · nitidez centro/borda 6.7
Fala: —

### T05 · 21.27 s · 4.54 s · luz 0.494 · sat 0.428 · nitidez centro/borda 12.1
[fala original]
- q511–525 (14 q) **move** recua: pico 91.0 px/q em 0.23, Σx -9.0 Σy -232.0 Σescala -123.5 % Σrot 0.4°, resíduo 22.1
- q527–532 (5 q) **segura** empurra: pico 1.0 px/q em 0.75, Σx 1.0 Σy 1.0 Σescala 0.4 % Σrot -0.0°, resíduo 1.7
- q532–548 (16 q) **deriva** empurra: pico 2.2 px/q em 1.0, Σx 5.0 Σy 9.0 Σescala 2.0 % Σrot -0.2°, resíduo 2.9
- q548–553 (5 q) **move** tilt: pico 34.4 px/q em 0.75, Σx 1.0 Σy -40.0 Σescala 7.0 % Σrot 0.4°, resíduo 20.0
- q556–572 (16 q) **move** empurra: pico 88.3 px/q em 0.93, Σx -14.0 Σy -42.0 Σescala 8.0 % Σrot -2.6°, resíduo 4.9
- q578–583 (5 q) **move** recua: pico 50.7 px/q em 0.5, Σx 2.0 Σy 0.0 Σescala -21.6 % Σrot 1.4°, resíduo 35.5
- q583–588 (5 q) **segura** tilt: pico 1.4 px/q em 1.0, Σx -0.0 Σy -2.0 Σescala -0.2 % Σrot 0.0°, resíduo 29.0
- q588–599 (11 q) **deriva** tilt+paralaxe: pico 1.8 px/q em 0.5, Σx -5.0 Σy -6.0 Σescala -0.6 % Σrot 0.3°, resíduo 18.6
- q599–605 (6 q) **segura** rola: pico 0.8 px/q em 0.4, Σx -1.0 Σy -1.0 Σescala -0.1 % Σrot 0.1°, resíduo 13.4
- q607–619 (12 q) **segura** pan: pico 1.3 px/q em 0.91, Σx -5.0 Σy -0.0 Σescala -0.1 % Σrot 0.3°, resíduo 14.2

### T06 · 25.81 s · 0.33 s · luz 0.541 · sat 0.243 · nitidez centro/borda 17.6
Fala: —
- q623–627 (4 q) **deriva** rola+paralaxe: pico 3.9 px/q em 0.67, Σx 2.0 Σy 3.0 Σescala -0.2 % Σrot 0.3°, resíduo 34.1

### T07 · 26.15 s · 0.46 s · luz 0.132 · sat 0.763 · nitidez centro/borda 17.7
Fala: day
- q628–638 (10 q) **segura** tilt: pico 1.0 px/q em 0.11, Σx 1.0 Σy 3.0 Σescala 0.1 % Σrot 0.0°, resíduo 6.3

### T08 · 26.61 s · 0.33 s · luz 0.54 · sat 0.259 · nitidez centro/borda 8.3
Fala: for
- q639–642 (3 q) **deriva** tilt+paralaxe: pico 1.9 px/q em 0.0, Σx -1.0 Σy 2.0 Σescala 0.2 % Σrot 0.1°, resíduo 24.1

### T09 · 26.94 s · 0.33 s · luz 0.123 · sat 0.78 · nitidez centro/borda 10.1
Fala: years.
- q647–654 (7 q) **segura** tilt: pico 0.7 px/q em 0.0, Σx 0.0 Σy 2.0 Σescala 0.2 % Σrot 0.0°, resíduo 5.0

### T10 · 27.27 s · 0.33 s · luz 0.567 · sat 0.258 · nitidez centro/borda 7.4
Fala: —

### T11 · 27.61 s · 5.80 s · luz 0.454 · sat 0.473 · nitidez centro/borda 7.1
[fala original] [fala original] Go home, kid!
- q664–667 (3 q) **deriva** tilt+paralaxe: pico 1.5 px/q em 0.5, Σx 1.0 Σy 2.0 Σescala 0.2 % Σrot -0.1°, resíduo 11.0
- q668–678 (10 q) **move** empurra: pico 47.5 px/q em 0.67, Σx 74.0 Σy -4.0 Σescala 29.4 % Σrot 1.4°, resíduo 17.7
- q680–684 (4 q) **deriva** tilt+paralaxe: pico 9.2 px/q em 0.33, Σx -1.0 Σy -6.0 Σescala -0.7 % Σrot 0.1°, resíduo 12.8
- q684–688 (4 q) **move** tilt: pico 10.1 px/q em 0.33, Σx 3.0 Σy -10.0 Σescala -1.6 % Σrot -0.0°, resíduo 8.8
- q688–692 (4 q) **deriva** recua: pico 3.3 px/q em 0.0, Σx 2.0 Σy -2.0 Σescala -0.6 % Σrot -0.1°, resíduo 6.6
- q692–708 (16 q) **move** tilt: pico 20.3 px/q em 0.93, Σx -21.0 Σy -25.0 Σescala -3.5 % Σrot 0.8°, resíduo 9.7
- q712–720 (8 q) **deriva** recua+paralaxe: pico 2.0 px/q em 1.0, Σx -1.0 Σy -4.0 Σescala -1.0 % Σrot 0.1°, resíduo 6.4
- q720–742 (22 q) **move** recua: pico 21.3 px/q em 0.62, Σx -13.0 Σy -28.0 Σescala -36.3 % Σrot 0.2°, resíduo 8.9
- q742–749 (7 q) **deriva** pan: pico 3.6 px/q em 1.0, Σx -7.0 Σy 2.0 Σescala 0.4 % Σrot 0.2°, resíduo 1.8
- q749–773 (24 q) **move** empurra: pico 132.1 px/q em 0.96, Σx -189.0 Σy 99.0 Σescala 64.0 % Σrot 1.6°, resíduo 4.5
- q774–777 (3 q) **segura** pan: pico 1.1 px/q em 1.0, Σx -1.0 Σy 1.0 Σescala 0.1 % Σrot 0.0°, resíduo 60.0
- q777–780 (3 q) **deriva** pan+paralaxe: pico 2.9 px/q em 0.5, Σx -2.0 Σy 2.0 Σescala 0.2 % Σrot 0.1°, resíduo 43.5
- q780–784 (4 q) **move** empurra: pico 7.4 px/q em 0.33, Σx 5.0 Σy 6.0 Σescala 1.6 % Σrot 0.3°, resíduo 4.9
- q784–801 (17 q) **deriva** empurra: pico 4.6 px/q em 0.88, Σx 17.0 Σy 10.0 Σescala 3.5 % Σrot 0.6°, resíduo 5.2

### T12 · 33.40 s · 0.17 s · luz 0.406 · sat 0.517 · nitidez centro/borda 1.4
Fala: —
- q802–805 (3 q) **deriva** pan+paralaxe: pico 5.4 px/q em 1.0, Σx 4.0 Σy -3.0 Σescala -0.5 % Σrot -0.1°, resíduo 61.0

### T13 · 33.57 s · 0.17 s · luz 0.464 · sat 0.457 · nitidez centro/borda 3.2
Fala: —
- q806–809 (3 q) **move** pan: pico 111.0 px/q em 0.0, Σx 125.0 Σy -53.0 Σescala -21.7 % Σrot 0.1°, resíduo 25.3

### T14 · 33.73 s · 2.38 s · luz 0.461 · sat 0.449 · nitidez centro/borda 1.6
[fala original]
- q812–818 (6 q) **deriva** tilt: pico 1.8 px/q em 0.2, Σx 1.0 Σy 4.0 Σescala 0.6 % Σrot -0.0°, resíduo 2.2
- q819–837 (18 q) **deriva** tilt: pico 2.4 px/q em 0.82, Σx 2.0 Σy 15.0 Σescala 2.2 % Σrot -0.1°, resíduo 2.8
- q837–851 (14 q) **move** empurra: pico 82.1 px/q em 0.46, Σx 3.0 Σy 120.0 Σescala 51.1 % Σrot -0.3°, resíduo 8.7
- q851–866 (15 q) **deriva** empurra: pico 4.1 px/q em 0.0, Σx 0.0 Σy 11.0 Σescala 5.2 % Σrot -0.1°, resíduo 1.5

### T15 · 36.11 s · 3.96 s · luz 0.496 · sat 0.531 · nitidez centro/borda 2.7
[fala original] [fala original]
- q867–870 (3 q) **segura** empurra: pico 1.1 px/q em 0.5, Σx 0.0 Σy -1.0 Σescala 0.2 % Σrot 0.0°, resíduo 1.3
- q870–873 (3 q) **deriva** empurra+paralaxe: pico 1.6 px/q em 1.0, Σx -0.0 Σy -1.0 Σescala 0.3 % Σrot 0.1°, resíduo 18.7
- q873–877 (4 q) **segura** empurra: pico 1.1 px/q em 1.0, Σx -1.0 Σy 0.0 Σescala 0.3 % Σrot 0.1°, resíduo 5.8
- q879–883 (4 q) **move** empurra: pico 31.0 px/q em 0.67, Σx -6.0 Σy -7.0 Σescala 7.0 % Σrot -0.3°, resíduo 14.1
- q884–888 (4 q) **segura** recua: pico 1.0 px/q em 0.0, Σx -0.0 Σy 1.0 Σescala -0.2 % Σrot -0.0°, resíduo 25.0
- q888–911 (23 q) **move** pan: pico 70.0 px/q em 0.95, Σx 233.0 Σy -4.0 Σescala -8.1 % Σrot 0.3°, resíduo 9.5
- q914–917 (3 q) **segura** tilt: pico 0.9 px/q em 0.0, Σx -0.0 Σy 1.0 Σescala 0.2 % Σrot 0.0°, resíduo 27.2
- q917–939 (22 q) **move** empurra: pico 101.3 px/q em 0.05, Σx 9.0 Σy 95.0 Σescala 71.9 % Σrot 0.0°, resíduo 3.2
- q939–949 (10 q) **deriva** empurra: pico 3.8 px/q em 0.0, Σx -0.0 Σy 5.0 Σescala 2.6 % Σrot 0.1°, resíduo 1.6
- q949–954 (5 q) **segura** tilt: pico 0.8 px/q em 0.0, Σx -1.0 Σy -1.0 Σescala 0.1 % Σrot 0.0°, resíduo 0.4
- q954–957 (3 q) **deriva** recua: pico 3.0 px/q em 1.0, Σx -0.0 Σy -1.0 Σescala -0.8 % Σrot 0.0°, resíduo 1.1
- q957–961 (4 q) **move** recua: pico 31.8 px/q em 1.0, Σx -1.0 Σy -11.0 Σescala -10.6 % Σrot 0.1°, resíduo 5.1

### T16 · 40.07 s · 0.17 s · luz 0.374 · sat 0.595 · nitidez centro/borda 12.3
Fala: —
- q962–965 (3 q) **move** recua: pico 179.5 px/q em 1.0, Σx -2.0 Σy -67.0 Σescala -66.3 % Σrot 0.9°, resíduo 61.9

### T17 · 40.24 s · 2.58 s · luz 0.191 · sat 0.633 · nitidez centro/borda 3.6
[fala original] The
- q968–971 (3 q) **segura** tilt: pico 1.2 px/q em 1.0, Σx -0.0 Σy -1.0 Σescala -0.1 % Σrot 0.0°, resíduo 13.5
- q972–981 (9 q) **segura** rola: pico 1.6 px/q em 0.0, Σx 2.0 Σy -1.0 Σescala -0.2 % Σrot -0.2°, resíduo 13.4
- q982–991 (9 q) **move** pan: pico 73.8 px/q em 0.88, Σx -177.0 Σy 7.0 Σescala 27.4 % Σrot 0.0°, resíduo 18.8
- q991–995 (4 q) **segura** tilt: pico 1.1 px/q em 1.0, Σx -0.0 Σy -1.0 Σescala 0.2 % Σrot -0.0°, resíduo 22.5
- q995–1006 (11 q) **move** empurra: pico 287.9 px/q em 0.1, Σx -178.0 Σy -74.0 Σescala 121.9 % Σrot -0.0°, resíduo 4.3
- q1009–1023 (14 q) **deriva** empurra: pico 4.1 px/q em 0.23, Σx 2.0 Σy 3.0 Σescala 8.8 % Σrot -0.0°, resíduo 1.7
- q1023–1027 (4 q) **move** recua: pico 114.7 px/q em 1.0, Σx 38.0 Σy -18.0 Σescala -11.4 % Σrot -0.5°, resíduo 1.8

### T18 · 42.83 s · 10.22 s · luz 0.299 · sat 0.502 · nitidez centro/borda 3.2
Fala: kid rides up slowly. [fala original] Too slow. [fala original] [fala original]
- q1029–1034 (5 q) **move** tilt: pico 154.7 px/q em 0.25, Σx 43.0 Σy -167.0 Σescala -18.3 % Σrot 0.1°, resíduo 16.7
- q1034–1052 (18 q) **segura** empurra: pico 1.1 px/q em 0.06, Σx -0.0 Σy 1.0 Σescala 1.9 % Σrot -0.0°, resíduo 1.2
- q1053–1056 (3 q) **segura** empurra: pico 1.1 px/q em 1.0, Σx 0.0 Σy 1.0 Σescala 0.3 % Σrot 0.0°, resíduo 1.2
- q1057–1064 (7 q) **move** tilt: pico 261.5 px/q em 0.83, Σx 9.0 Σy 433.0 Σescala 47.9 % Σrot -0.6°, resíduo 31.6
- q1064–1068 (4 q) **segura** tilt: pico 0.5 px/q em 0.33, Σx -0.0 Σy 1.0 Σescala 0.0 % Σrot -0.0°, resíduo 25.4
- q1068–1071 (3 q) **deriva** tilt+paralaxe: pico 2.0 px/q em 0.5, Σx -0.0 Σy 2.0 Σescala 0.4 % Σrot -0.0°, resíduo 37.9
- q1071–1075 (4 q) **move** empurra: pico 13.0 px/q em 0.33, Σx 2.0 Σy 9.0 Σescala 2.4 % Σrot -0.1°, resíduo 5.8
- q1075–1087 (12 q) **deriva** empurra: pico 3.7 px/q em 0.18, Σx 12.0 Σy 5.0 Σescala 4.6 % Σrot -0.0°, resíduo 7.0
- q1087–1100 (13 q) **move** empurra: pico 48.8 px/q em 0.08, Σx -3.0 Σy -48.0 Σescala 38.8 % Σrot -0.3°, resíduo 9.1
- q1100–1104 (4 q) **deriva** empurra: pico 4.3 px/q em 1.0, Σx 6.0 Σy 2.0 Σescala 1.5 % Σrot -0.0°, resíduo 2.5
- q1104–1122 (18 q) **move** tilt: pico 44.6 px/q em 0.65, Σx 32.0 Σy 106.0 Σescala 15.6 % Σrot -0.8°, resíduo 6.8
- q1124–1127 (3 q) **move** tilt+paralaxe: pico 6.9 px/q em 0.5, Σx -1.0 Σy 5.0 Σescala 0.4 % Σrot 0.1°, resíduo 17.3
- q1127–1130 (3 q) **deriva** pan: pico 3.8 px/q em 1.0, Σx -4.0 Σy -3.0 Σescala -0.5 % Σrot 0.0°, resíduo 2.2
- q1130–1155 (25 q) **move** recua: pico 84.4 px/q em 0.54, Σx -53.0 Σy -61.0 Σescala -102.9 % Σrot -0.6°, resíduo 10.4
- q1158–1161 (3 q) **deriva** empurra: pico 1.4 px/q em 1.0, Σx 0.0 Σy -1.0 Σescala 0.3 % Σrot 0.0°, resíduo 4.9
- q1161–1167 (6 q) **segura** empurra: pico 1.2 px/q em 1.0, Σx -0.0 Σy -1.0 Σescala 0.3 % Σrot 0.1°, resíduo 2.0
- q1167–1173 (6 q) **deriva** empurra: pico 4.5 px/q em 0.6, Σx -0.0 Σy 2.0 Σescala 0.8 % Σrot 0.0°, resíduo 6.9
- q1173–1178 (5 q) **move** empurra: pico 116.3 px/q em 0.75, Σx 10.0 Σy 29.0 Σescala 42.8 % Σrot 0.2°, resíduo 43.0
- q1178–1181 (3 q) **deriva** empurra+paralaxe: pico 2.8 px/q em 0.5, Σx -1.0 Σy 1.0 Σescala 0.4 % Σrot -0.1°, resíduo 47.2
- q1181–1184 (3 q) **segura** tilt: pico 0.8 px/q em 1.0, Σx -0.0 Σy -1.0 Σescala -0.0 % Σrot 0.0°, resíduo 16.2
- q1184–1188 (4 q) **move** tilt: pico 151.4 px/q em 0.67, Σx 4.0 Σy 203.0 Σescala 12.4 % Σrot 0.6°, resíduo 50.0
- q1192–1259 (67 q) **move** recua: pico 106.7 px/q em 0.2, Σx -213.0 Σy 247.0 Σescala -131.5 % Σrot -0.6°, resíduo 2.6
- q1261–1266 (5 q) **move** empurra: pico 18.5 px/q em 0.5, Σx 2.0 Σy -9.0 Σescala 2.4 % Σrot 0.0°, resíduo 14.0
- q1267–1272 (5 q) **segura** tilt: pico 1.0 px/q em 0.75, Σx 0.0 Σy -2.0 Σescala 0.0 % Σrot 0.0°, resíduo 3.2

### T19 · 53.04 s · 1.92 s · luz 0.205 · sat 0.518 · nitidez centro/borda 8.9
[fala original] Two down,
- q1273–1295 (22 q) **segura** empurra: pico 1.1 px/q em 0.81, Σx -2.0 Σy 1.0 Σescala 1.5 % Σrot -0.1°, resíduo 1.6
- q1295–1318 (23 q) **deriva** empurra: pico 1.9 px/q em 0.86, Σx -0.0 Σy 5.0 Σescala 4.9 % Σrot -0.0°, resíduo 1.2

### T20 · 54.96 s · 2.42 s · luz 0.416 · sat 0.467 · nitidez centro/borda 3.6
[fala original] [fala original]
- q1319–1333 (14 q) **move** pan: pico 8.2 px/q em 0.69, Σx -42.0 Σy 17.0 Σescala 4.0 % Σrot 1.8°, resíduo 2.6
- q1333–1343 (10 q) **deriva** pan: pico 4.7 px/q em 0.78, Σx -16.0 Σy 3.0 Σescala 1.8 % Σrot 0.6°, resíduo 3.1
- q1343–1348 (5 q) **move** pan: pico 6.7 px/q em 0.25, Σx -12.0 Σy 5.0 Σescala 1.1 % Σrot 0.4°, resíduo 3.2
- q1348–1351 (3 q) **deriva** pan+paralaxe: pico 7.7 px/q em 0.0, Σx -7.0 Σy 3.0 Σescala 0.3 % Σrot 0.2°, resíduo 9.9
- q1356–1362 (6 q) **deriva** tilt+paralaxe: pico 8.7 px/q em 0.0, Σx -6.0 Σy 10.0 Σescala 0.8 % Σrot 0.2°, resíduo 8.0
- q1362–1365 (3 q) **segura** tilt: pico 0.9 px/q em 1.0, Σx -1.0 Σy 2.0 Σescala 0.0 % Σrot 0.0°, resíduo 23.6
- q1365–1368 (3 q) **deriva** tilt: pico 2.2 px/q em 0.5, Σx -1.0 Σy 2.0 Σescala 0.1 % Σrot 0.0°, resíduo 1.0
- q1368–1371 (3 q) **segura** pan: pico 1.1 px/q em 0.0, Σx -1.0 Σy 1.0 Σescala 0.0 % Σrot -0.1°, resíduo 31.5
- q1372–1376 (4 q) **segura** pan: pico 1.1 px/q em 0.0, Σx -1.0 Σy 1.0 Σescala 0.1 % Σrot 0.0°, resíduo 23.9

### T21 · 57.38 s · 0.25 s · luz 0.305 · sat 0.493 · nitidez centro/borda 0.8
[fala original]
- q1377–1382 (5 q) **segura** empurra: pico 1.5 px/q em 0.75, Σx -0.0 Σy -1.0 Σescala 0.2 % Σrot 0.0°, resíduo 0.5

### T22 · 57.63 s · 0.21 s · luz 0.421 · sat 0.591 · nitidez centro/borda 1.3
Fala: the

### T23 · 57.84 s · 2.84 s · luz 0.257 · sat 0.663 · nitidez centro/borda 1.8
[fala original]
- q1390–1402 (12 q) **move** recua: pico 207.5 px/q em 0.09, Σx 459.0 Σy -147.0 Σescala -110.1 % Σrot 4.6°, resíduo 26.2
- q1403–1422 (19 q) **segura** empurra: pico 1.1 px/q em 0.22, Σx -0.0 Σy 4.0 Σescala 2.2 % Σrot -0.0°, resíduo 0.8
- q1423–1430 (7 q) **segura** empurra: pico 1.0 px/q em 0.33, Σx -1.0 Σy 2.0 Σescala 0.8 % Σrot -0.0°, resíduo 0.8
- q1430–1439 (9 q) **move** pan: pico 66.0 px/q em 0.5, Σx -310.0 Σy -36.0 Σescala 4.3 % Σrot 0.2°, resíduo 24.1
- q1439–1455 (16 q) **segura** tilt: pico 1.3 px/q em 0.27, Σx -2.0 Σy -4.0 Σescala 0.2 % Σrot 0.1°, resíduo 36.8

### T24 · 60.67 s · 0.33 s · luz 0.407 · sat 0.542 · nitidez centro/borda 6.4
Fala: cheating
- q1458–1463 (5 q) **move** empurra: pico 199.5 px/q em 0.25, Σx 30.0 Σy 38.0 Σescala 90.0 % Σrot 5.3°, resíduo 54.6

### T25 · 61.01 s · 2.29 s · luz 0.429 · sat 0.442 · nitidez centro/borda 3.8
[fala original] [fala original]
- q1464–1489 (25 q) **move** recua: pico 171.7 px/q em 0.12, Σx 252.0 Σy 641.0 Σescala -230.9 % Σrot -0.6°, resíduo 11.8
- q1489–1510 (21 q) **deriva** empurra: pico 2.2 px/q em 0.95, Σx -8.0 Σy 5.0 Σescala 4.0 % Σrot 0.1°, resíduo 1.3
- q1510–1515 (5 q) **move** empurra: pico 77.5 px/q em 0.75, Σx -15.0 Σy -24.0 Σescala 22.0 % Σrot 0.5°, resíduo 17.9
- q1515–1518 (3 q) **deriva** tilt+paralaxe: pico 5.6 px/q em 0.5, Σx -1.0 Σy 5.0 Σescala 0.5 % Σrot 0.0°, resíduo 59.0

### T26 · 63.30 s · 4.13 s · luz 0.576 · sat 0.408 · nitidez centro/borda 1.7
[fala original] Three down. Next are two
- q1519–1528 (9 q) **deriva** empurra: pico 3.9 px/q em 0.38, Σx 0.0 Σy 9.0 Σescala 2.0 % Σrot 0.2°, resíduo 7.7
- q1531–1537 (6 q) **deriva** empurra+paralaxe: pico 6.6 px/q em 0.8, Σx 1.0 Σy 7.0 Σescala 1.3 % Σrot -0.1°, resíduo 7.5
- q1539–1542 (3 q) **move** tilt: pico 9.1 px/q em 0.5, Σx -1.0 Σy -6.0 Σescala -0.4 % Σrot 0.1°, resíduo 8.3
- q1542–1545 (3 q) **deriva** empurra: pico 2.8 px/q em 1.0, Σx 0.0 Σy 1.0 Σescala 0.4 % Σrot -0.0°, resíduo 5.5
- q1545–1564 (19 q) **move** tilt: pico 36.0 px/q em 0.94, Σx -41.0 Σy 233.0 Σescala 17.8 % Σrot -0.2°, resíduo 8.1
- q1566–1572 (6 q) **segura** pan: pico 0.7 px/q em 1.0, Σx -0.0 Σy 0.0 Σescala 0.0 % Σrot 0.0°, resíduo 24.2
- q1572–1577 (5 q) **deriva** pan+paralaxe: pico 3.9 px/q em 0.75, Σx -5.0 Σy -2.0 Σescala -0.3 % Σrot 0.3°, resíduo 32.1
- q1577–1581 (4 q) **segura** pan: pico 1.1 px/q em 0.67, Σx -2.0 Σy -0.0 Σescala -0.0 % Σrot 0.1°, resíduo 39.1
- q1583–1598 (15 q) **move** empurra: pico 193.2 px/q em 0.64, Σx -267.0 Σy 36.0 Σescala 199.1 % Σrot -2.1°, resíduo 29.8
- q1598–1614 (16 q) **deriva** empurra: pico 3.2 px/q em 0.87, Σx 1.0 Σy -6.0 Σescala 6.5 % Σrot -0.1°, resíduo 0.9
- q1614–1617 (3 q) **move** recua: pico 66.9 px/q em 1.0, Σx 32.0 Σy -9.0 Σescala -10.8 % Σrot 0.1°, resíduo 5.3

### T27 · 67.43 s · 0.17 s · luz 0.613 · sat 0.332 · nitidez centro/borda 4.9
Fala: —
- q1618–1621 (3 q) **move** recua: pico 123.0 px/q em 1.0, Σx 78.0 Σy -16.0 Σescala -28.9 % Σrot -0.3°, resíduo 40.9

### T28 · 67.60 s · 1.13 s · luz 0.504 · sat 0.481 · nitidez centro/borda 1.1
Fala: brothers. He calls
- q1628–1646 (18 q) **deriva** empurra: pico 1.8 px/q em 0.94, Σx -8.0 Σy 8.0 Σescala 2.1 % Σrot -0.1°, resíduo 1.3

### T29 · 68.72 s · 1.25 s · luz 0.505 · sat 0.446 · nitidez centro/borda 0.7
Fala: them outside. Both
- q1649–1659 (10 q) **move** empurra: pico 138.6 px/q em 0.22, Σx -282.0 Σy 64.0 Σescala 107.1 % Σrot 0.6°, resíduo 35.4
- q1659–1676 (17 q) **deriva** empurra: pico 2.0 px/q em 0.62, Σx 1.0 Σy -1.0 Σescala 4.3 % Σrot -0.1°, resíduo 0.8

### T30 · 69.97 s · 0.17 s · luz 0.584 · sat 0.378 · nitidez centro/borda 7.2
Fala: —
- q1679–1682 (3 q) **move** recua: pico 163.9 px/q em 0.5, Σx -11.0 Σy -31.0 Σescala -42.8 % Σrot -0.0°, resíduo 59.4

### T31 · 70.14 s · 1.46 s · luz 0.617 · sat 0.376 · nitidez centro/borda 2.3
[fala original] Both
- q1685–1712 (27 q) **deriva** tilt: pico 3.1 px/q em 1.0, Σx -13.0 Σy -31.0 Σescala -4.1 % Σrot 0.5°, resíduo 1.4
- q1712–1716 (4 q) **move** pan: pico 81.5 px/q em 0.67, Σx 92.0 Σy -39.0 Σescala -0.2 % Σrot 0.6°, resíduo 24.2

### T32 · 71.60 s · 2.42 s · luz 0.482 · sat 0.49 · nitidez centro/borda 3.9
Fala: drop. [fala original]
- q1718–1733 (15 q) **segura** tilt: pico 1.2 px/q em 0.07, Σx 1.0 Σy 6.0 Σescala 0.0 % Σrot -0.1°, resíduo 20.6
- q1733–1763 (30 q) **deriva** empurra: pico 7.6 px/q em 0.55, Σx 0.0 Σy 26.0 Σescala 6.3 % Σrot -0.1°, resíduo 4.8
- q1765–1775 (10 q) **deriva** empurra: pico 3.7 px/q em 0.0, Σx -1.0 Σy 13.0 Σescala 3.1 % Σrot 0.1°, resíduo 1.7

### T33 · 74.02 s · 2.63 s · luz 0.484 · sat 0.362 · nitidez centro/borda 3.6
[fala original]
- q1776–1788 (12 q) **move** recua: pico 145.4 px/q em 0.91, Σx -57.0 Σy -87.0 Σescala -71.9 % Σrot 0.3°, resíduo 32.0
- q1788–1832 (44 q) **segura** recua: pico 1.1 px/q em 0.51, Σx 2.0 Σy -3.0 Σescala -0.5 % Σrot -0.1°, resíduo 18.2
- q1832–1837 (5 q) **move** empurra: pico 55.3 px/q em 0.75, Σx -46.0 Σy 4.0 Σescala 15.0 % Σrot 0.5°, resíduo 15.4

### T34 · 76.64 s · 8.26 s · luz 0.308 · sat 0.522 · nitidez centro/borda 2.5
[fala original] [fala original] [fala original] Five
- q1841–1863 (22 q) **move** empurra: pico 80.6 px/q em 0.05, Σx -42.0 Σy 63.0 Σescala 99.4 % Σrot -0.3°, resíduo 11.0
- q1863–1866 (3 q) **deriva** empurra+paralaxe: pico 1.3 px/q em 1.0, Σx -0.0 Σy -0.0 Σescala 0.4 % Σrot -0.0°, resíduo 7.7
- q1866–1878 (12 q) **move** empurra: pico 21.6 px/q em 0.18, Σx 3.0 Σy -8.0 Σescala 14.0 % Σrot -1.2°, resíduo 8.8
- q1880–1885 (5 q) **move** tilt: pico 8.2 px/q em 0.5, Σx -7.0 Σy 12.0 Σescala -0.5 % Σrot -1.1°, resíduo 9.0
- q1885–1900 (15 q) **deriva** pan: pico 4.5 px/q em 0.71, Σx -13.0 Σy 13.0 Σescala 0.3 % Σrot -0.2°, resíduo 6.8
- q1900–1916 (16 q) **move** empurra: pico 60.3 px/q em 0.53, Σx 43.0 Σy 41.0 Σescala 79.5 % Σrot 1.2°, resíduo 17.0
- q1916–1935 (19 q) **deriva** empurra: pico 2.1 px/q em 0.28, Σx -2.0 Σy 5.0 Σescala 4.5 % Σrot 0.1°, resíduo 1.6
- q1935–1951 (16 q) **move** recua: pico 33.9 px/q em 0.53, Σx -31.0 Σy -39.0 Σescala -48.4 % Σrot -1.7°, resíduo 9.4
- q1952–1957 (5 q) **segura** pan: pico 0.8 px/q em 0.75, Σx 2.0 Σy 1.0 Σescala 0.3 % Σrot -0.1°, resíduo 2.3
- q1957–1966 (9 q) **deriva** empurra: pico 1.4 px/q em 0.25, Σx 3.0 Σy 3.0 Σescala 0.7 % Σrot -0.2°, resíduo 1.9
- q1967–1978 (11 q) **deriva** empurra: pico 2.4 px/q em 1.0, Σx 5.0 Σy 1.0 Σescala 1.4 % Σrot -0.2°, resíduo 0.6
- q1978–1996 (18 q) **move** empurra: pico 78.3 px/q em 0.59, Σx -4.0 Σy 1.0 Σescala 116.2 % Σrot -1.8°, resíduo 15.1
- q1996–2005 (9 q) **deriva** empurra: pico 2.5 px/q em 0.0, Σx -1.0 Σy 3.0 Σescala 1.4 % Σrot -0.0°, resíduo 1.0
- q2005–2009 (4 q) **move** pan: pico 47.4 px/q em 0.67, Σx 43.0 Σy -11.0 Σescala 0.8 % Σrot 3.9°, resíduo 11.5
- q2009–2032 (23 q) **deriva** empurra: pico 2.7 px/q em 0.64, Σx 1.0 Σy 15.0 Σescala 3.0 % Σrot -0.2°, resíduo 6.6
- q2032–2036 (4 q) **move** recua: pico 107.6 px/q em 0.67, Σx -9.0 Σy -140.0 Σescala -31.4 % Σrot -0.6°, resíduo 40.8

### T35 · 84.90 s · 2.50 s · luz 0.318 · sat 0.459 · nitidez centro/borda 2.4
Fala: shots. [fala original]
- q2037–2042 (5 q) **move** recua: pico 152.8 px/q em 0.0, Σx -10.0 Σy -43.0 Σescala -62.3 % Σrot -0.7°, resíduo 32.1
- q2042–2090 (48 q) **deriva** tilt: pico 5.4 px/q em 0.23, Σx 1.0 Σy -78.0 Σescala -2.7 % Σrot 0.0°, resíduo 3.0
- q2090–2096 (6 q) **move** pan: pico 60.5 px/q em 0.8, Σx 104.0 Σy -46.0 Σescala -0.6 % Σrot 1.2°, resíduo 14.7

### T36 · 87.40 s · 3.67 s · luz 0.259 · sat 0.473 · nitidez centro/borda 5.2
Fala: floor. [fala original]
- q2097–2113 (16 q) **segura** pan: pico 1.4 px/q em 1.0, Σx 2.0 Σy 0.0 Σescala -0.0 % Σrot 0.1°, resíduo 14.9
- q2114–2118 (4 q) **segura** pan: pico 1.2 px/q em 0.0, Σx 2.0 Σy -1.0 Σescala -0.1 % Σrot -0.1°, resíduo 9.3
- q2118–2121 (3 q) **deriva** empurra+paralaxe: pico 2.2 px/q em 0.5, Σx -1.0 Σy -0.0 Σescala 0.2 % Σrot 0.1°, resíduo 10.7
- q2121–2124 (3 q) **segura** empurra: pico 0.9 px/q em 1.0, Σx 1.0 Σy 0.0 Σescala 0.2 % Σrot 0.0°, resíduo 11.2
- q2124–2178 (54 q) **move** tilt: pico 38.4 px/q em 0.02, Σx -30.0 Σy 218.0 Σescala 39.7 % Σrot 0.7°, resíduo 3.1
- q2179–2184 (5 q) **move** empurra: pico 14.6 px/q em 0.5, Σx 1.0 Σy 15.0 Σescala 7.9 % Σrot 0.1°, resíduo 6.0

### T37 · 91.07 s · 3.92 s · luz 0.543 · sat 0.376 · nitidez centro/borda 2.7
Fala: All six are dead. [fala original]
- q2185–2221 (36 q) **move** pan: pico 34.8 px/q em 0.46, Σx 429.0 Σy -85.0 Σescala -15.9 % Σrot -0.3°, resíduo 11.2
- q2221–2239 (18 q) **deriva** recua: pico 3.6 px/q em 1.0, Σx 1.0 Σy 7.0 Σescala -1.3 % Σrot 0.6°, resíduo 3.4
- q2239–2278 (39 q) **move** empurra: pico 83.4 px/q em 0.71, Σx -568.0 Σy 544.0 Σescala 117.7 % Σrot -2.1°, resíduo 15.3

### T38 · 94.99 s · 0.17 s · luz 0.587 · sat 0.437 · nitidez centro/borda 0.1
Fala: —
- q2279–2282 (3 q) **move** pan: pico 55.4 px/q em 0.5, Σx -75.0 Σy 25.0 Σescala 3.5 % Σrot 0.0°, resíduo 32.5

### T39 · 95.16 s · 2.21 s · luz 0.473 · sat 0.543 · nitidez centro/borda 13.1
Fala: gunfighter its mascot. Today,
- q2283–2335 (52 q) **move** pan: pico 96.8 px/q em 0.27, Σx -276.0 Σy -143.0 Σescala -49.4 % Σrot 0.6°, resíduo 13.3

### T40 · 97.37 s · 2.04 s · luz 0.324 · sat 0.593 · nitidez centro/borda 3.2
[fala original]
- q2338–2384 (46 q) **move** empurra: pico 113.2 px/q em 0.04, Σx -87.0 Σy 117.0 Σescala 32.8 % Σrot -6.0°, resíduo 19.6

### T41 · 99.41 s · 0.21 s · luz 0.481 · sat 0.462 · nitidez centro/borda 3.0
Fala: Oklahoma

### T42 · 99.62 s · 6.00 s · luz 0.42 · sat 0.549 · nitidez centro/borda 12.9
Fala: State Games. [fala original]
- q2390–2431 (41 q) **move** recua: pico 191.1 px/q em 0.03, Σx -28.0 Σy 49.0 Σescala -12.6 % Σrot 3.2°, resíduo 6.5
- q2431–2448 (17 q) **deriva** empurra: pico 4.2 px/q em 0.94, Σx 24.0 Σy 7.0 Σescala 5.2 % Σrot 0.6°, resíduo 2.4
- q2448–2451 (3 q) **move** empurra: pico 8.4 px/q em 0.5, Σx 2.0 Σy -0.0 Σescala 2.2 % Σrot 0.0°, resíduo 2.5
- q2451–2456 (5 q) **deriva** empurra: pico 3.6 px/q em 1.0, Σx 6.0 Σy 6.0 Σescala 1.4 % Σrot -0.0°, resíduo 2.5
- q2456–2487 (31 q) **move** tilt: pico 23.4 px/q em 0.73, Σx 1.0 Σy 248.0 Σescala -6.4 % Σrot -0.3°, resíduo 5.3
- q2488–2492 (4 q) **deriva** recua: pico 2.6 px/q em 1.0, Σx 1.0 Σy -2.0 Σescala -0.6 % Σrot -0.1°, resíduo 4.3
- q2492–2495 (3 q) **move** tilt: pico 6.3 px/q em 0.5, Σx 0.0 Σy -7.0 Σescala -1.1 % Σrot -0.0°, resíduo 3.8
- q2496–2514 (18 q) **move** tilt: pico 14.0 px/q em 0.06, Σx -7.0 Σy -72.0 Σescala -9.3 % Σrot 0.0°, resíduo 3.2
- q2514–2533 (19 q) **deriva** tilt: pico 3.3 px/q em 0.39, Σx -2.0 Σy -31.0 Σescala -4.4 % Σrot -0.1°, resíduo 1.5
