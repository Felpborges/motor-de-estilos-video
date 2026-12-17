# Validação do teste de aceite nas 5 referências

66 critérios (REGRA e FAIXA de `medidas_estilo.json`).

## 1. Autoconsistência (cada referência contra as faixas dos 5, via `aceite.py --so-comparar`)

| referência | passam |
|---|---|
| z0-TeyquR714aM | APROVADO: 66 de 66 |
| z1-J7AQB3W_VWY | APROVADO: 66 de 66 |
| z2-RJj3416ss34 | APROVADO: 66 de 66 |
| z3-4dQZZ1sYVwY | APROVADO: 66 de 66 |
| z4-4pz5ogZprEo | APROVADO: 66 de 66 |

## 2. Deixa-um-fora (faixa feita com 4, julga o 5º)

| referência julgada | passam | falham |
|---|---|---|
| z0-TeyquR714aM | 64 de 66 | fala.entre_frases_p90_s = 0.44 (faixa 0.458–0.874); legenda.dur_mediana_s = 0.625 (faixa 0.75–0.918) |
| z1-J7AQB3W_VWY | 57 de 66 | camera.fases.move.frac_tempo = 0.428 (faixa 0.428–0.508); camera.fases.move.p75 = 14 (faixa 14.9–19.4); camera.move_pico_em_mediana = 0.335 (faixa 0.373–0.542); camera.vel_px_q_1080.p50 = 2.7 (faixa 2.78–3.33); grade.contraste.p50 = 0.165 (faixa 0.182–0.221); grade.contraste.p90 = 0.206 (faixa 0.223–0.263); grade.sat.p50 = 0.565 (faixa 0.369–0.51); grade.sat.p90 = 0.701 (faixa 0.418–0.656); montagem.tomada_mediana_s = 1.13 (faixa 1.61–2.11) |
| z2-RJj3416ss34 | 58 de 66 | camera.fases.deriva.frac_tempo = 0.25 (faixa 0.267–0.355); camera.fases.segura.p25 = 3 (faixa 3.55–4.2); camera.fases.segura.quadros_mediana = 7.5 (faixa 4.75–5.75); camera.frac_tempo_deriva_1a4px = 0.297 (faixa 0.32–0.42); camera.frac_tempo_parada_<1px = 0.281 (faixa 0.162–0.226); fala.entre_frases_mediana_s = 0.41 (faixa 0.32–0.4); grade.luz.p10 = 0.402 (faixa 0.188–0.396); grade.p95.p10 = 0.706 (faixa 0.469–0.633) |
| z3-4dQZZ1sYVwY | 64 de 66 | camera.vel_px_q_1080.p99 = 109 (faixa 132–177); legenda.quadros_com_legenda_frac = 0.902 (faixa 0.785–0.898) |
| z4-4pz5ogZprEo | 59 de 66 | camera.fases.deriva.p25 = 4.75 (faixa 3.31–3.94); camera.fases.move.p75 = 18.2 (faixa 13–17); camera.fases.move.quadros_mediana = 10 (faixa 5.5–7.5); fontes.efeitos_fortes_sob_fala_frac = 0.714 (faixa 0.731–0.919); fontes.musica_p90_menos_p10_db = 9.9 (faixa 6.1–8.9); grade.sat.p50 = 0.404 (faixa 0.406–0.618); grade.sat.p90 = 0.478 (faixa 0.479–0.775) |

## 3. Critérios que reprovaram uma referência que não viram

Um critério que reprova um vídeo do próprio estilo está apertado demais para julgar sozinho: no `aceite.md` uma
falha nele pede olhar o caso, não refazer o vídeo.

| critério | reprovou | classe |
|---|---|---|
| `camera.fases.move.p75` | z1-J7AQB3W_VWY, z4-4pz5ogZprEo | FAIXA |
| `grade.sat.p50` | z1-J7AQB3W_VWY, z4-4pz5ogZprEo | FAIXA |
| `grade.sat.p90` | z1-J7AQB3W_VWY, z4-4pz5ogZprEo | FAIXA |
| `camera.fases.deriva.frac_tempo` | z2-RJj3416ss34 | FAIXA |
| `camera.fases.deriva.p25` | z4-4pz5ogZprEo | FAIXA |
| `camera.fases.move.frac_tempo` | z1-J7AQB3W_VWY | REGRA |
| `camera.fases.move.quadros_mediana` | z4-4pz5ogZprEo | FAIXA |
| `camera.fases.segura.p25` | z2-RJj3416ss34 | REGRA |
| `camera.fases.segura.quadros_mediana` | z2-RJj3416ss34 | FAIXA |
| `camera.frac_tempo_deriva_1a4px` | z2-RJj3416ss34 | FAIXA |
| `camera.frac_tempo_parada_<1px` | z2-RJj3416ss34 | FAIXA |
| `camera.move_pico_em_mediana` | z1-J7AQB3W_VWY | FAIXA |
| `camera.vel_px_q_1080.p50` | z1-J7AQB3W_VWY | REGRA |
| `camera.vel_px_q_1080.p99` | z3-4dQZZ1sYVwY | FAIXA |
| `fala.entre_frases_mediana_s` | z2-RJj3416ss34 | REGRA |
| `fala.entre_frases_p90_s` | z0-TeyquR714aM | FAIXA |
| `fontes.efeitos_fortes_sob_fala_frac` | z4-4pz5ogZprEo | REGRA |
| `fontes.musica_p90_menos_p10_db` | z4-4pz5ogZprEo | FAIXA |
| `grade.contraste.p50` | z1-J7AQB3W_VWY | REGRA |
| `grade.contraste.p90` | z1-J7AQB3W_VWY | REGRA |
| `grade.luz.p10` | z2-RJj3416ss34 | FAIXA |
| `grade.p95.p10` | z2-RJj3416ss34 | FAIXA |
| `legenda.dur_mediana_s` | z0-TeyquR714aM | FAIXA |
| `legenda.quadros_com_legenda_frac` | z3-4dQZZ1sYVwY | REGRA |
| `montagem.tomada_mediana_s` | z1-J7AQB3W_VWY | FAIXA |

**41 de 66 critérios nunca reprovaram uma referência deixada de fora (são os OBRIGATÓRIOS do aceite); 28 reprovações em 330 julgamentos (91.5 % passam).**
