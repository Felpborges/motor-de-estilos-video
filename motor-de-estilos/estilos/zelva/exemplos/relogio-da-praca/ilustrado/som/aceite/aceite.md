# Teste de aceite contra o estilo das referências

Medido: `/private/tmp/claude-501/s/984110479370/scratchpad/som/work/relogio-da-praca-narrado.mp4` · faixas de `medidas_estilo.json` (5 referências: z0-TeyquR714aM, z1-J7AQB3W_VWY, z2-RJj3416ss34, z3-4dQZZ1sYVwY, z4-4pz5ogZprEo)

## Critérios (REGRA e FAIXA)

Obrigatório = nunca reprovou uma referência deixada de fora (`validar_aceite.py`): falha nele REPROVA o vídeo.
Não obrigatório: fora da faixa vira SINAL (olhe o caso e anote o motivo; não reprova sozinho).

| medida | classe | obrigatório | mediana das refs | faixa aceita | nosso | resultado |
|---|---|---|---|---|---|---|
| cadencia.quadros_repetidos_frac | REGRA | sim | 0.0117 | 0 a 0.06 | 0.015 | **PASSA** |
| camera.fases.deriva.frac_tempo | FAIXA | não | 0.316 | 0.2085 a 0.3745 | 0.299 | **PASSA** |
| camera.fases.deriva.p25 | FAIXA | não | 3.75 | 2.875 a 5.375 | 4 | **PASSA** |
| camera.fases.deriva.p75 | FAIXA | sim | 14.5 | 7 a 19 | 14.5 | **PASSA** |
| camera.fases.deriva.quadros_mediana | FAIXA | sim | 7 | 4.25 a 9.25 | 8 | **PASSA** |
| camera.fases.move.frac_tempo | REGRA | não | 0.459 | 0.3995 a 0.5135 | 0.501 | **PASSA** |
| camera.fases.move.p25 | REGRA | sim | 4 | 3.5 a 5.5 | 4 | **PASSA** |
| camera.fases.move.p75 | FAIXA | não | 16 | 11.875 a 20.375 | 12 | **PASSA** |
| camera.fases.move.quadros_mediana | FAIXA | não | 7 | 4 a 12 | 4 | **PASSA** |
| camera.fases.segura.p25 | REGRA | não | 4 | 2.5 a 4.5 | 5 | **SINAL** |
| camera.fases.segura.quadros_mediana | FAIXA | não | 5 | 3.75 a 8.75 | 6 | **PASSA** |
| camera.frac_tempo_deriva_1a4px | FAIXA | não | 0.368 | 0.248 a 0.444 | 0.383 | **PASSA** |
| camera.frac_tempo_movendo_>4px | REGRA | sim | 0.434 | 0.385 a 0.477 | 0.474 | **PASSA** |
| camera.frac_tempo_parada_<1px | FAIXA | não | 0.198 | 0.1265 a 0.3325 | 0.143 | **PASSA** |
| camera.move_pico_em_mediana | FAIXA | não | 0.435 | 0.2525 a 0.5825 | 0.11 | **SINAL** |
| camera.move_pico_vel_mediana | FAIXA | sim | 74.4 | 32.8 a 104.4 | 82.6 | **PASSA** |
| camera.residuo_local_mediana_px | FAIXA | sim | 6.71 | 3.36 a 9.48 | 2.98 | **FALHA** |
| camera.vel_px_q_1080.p50 | REGRA | não | 3.028 | 2.464 a 3.412 | 3.583 | **SINAL** |
| camera.vel_px_q_1080.p99 | FAIXA | não | 147.923 | 80.643 a 194.239 | 90.713 | **PASSA** |
| fala.entre_frases_mediana_s | REGRA | não | 0.36 | 0.305 a 0.445 | 0.32 | **PASSA** |
| fala.entre_frases_p90_s | FAIXA | não | 0.584 | 0.275 a 0.935 | 0.5 | **PASSA** |
| fala.primeira_palavra_s | REGRA | sim | 0 | 0 a 0 | 0 | **PASSA** |
| fontes.bateria_na_grade_frac | FAIXA | sim | 0.236 | 0 a 0.4 | 0.241 | **PASSA** |
| fontes.centroide_musica_hz | FAIXA | sim | 1406 | 720.5 a 2142.5 | 815 | **PASSA** |
| fontes.efeitos_fortes_sob_fala_frac | REGRA | não | 0.8 | 0.635 a 0.951 | 0.762 | **PASSA** |
| fontes.musica_p90_menos_p10_db | FAIXA | não | 8.1 | 5.25 a 11.45 | 6.6 | **PASSA** |
| fontes.voz_menos_musica_sob_fala_db | FAIXA | sim | 19.6 | 12.45 a 23.05 | 17.7 | **PASSA** |
| grade.contraste.p10 | REGRA | sim | 0.143 | 0.121 a 0.165 | 0.162 | **PASSA** |
| grade.contraste.p50 | REGRA | não | 0.194 | 0.142 a 0.234 | 0.191 | **PASSA** |
| grade.contraste.p90 | REGRA | não | 0.246 | 0.1835 a 0.2735 | 0.229 | **PASSA** |
| grade.luz.p10 | FAIXA | não | 0.307 | 0.159 a 0.483 | 0.355 | **PASSA** |
| grade.luz.p50 | FAIXA | sim | 0.447 | 0.334 a 0.586 | 0.46 | **PASSA** |
| grade.luz.p90 | REGRA | sim | 0.591 | 0.451 a 0.687 | 0.536 | **PASSA** |
| grade.p5.p10 | REGRA | sim | 0.043 | -0.031 a 0.109 | 0.094 | **PASSA** |
| grade.p5.p90 | FAIXA | sim | 0.259 | 0.1375 a 0.3715 | 0.169 | **PASSA** |
| grade.p95.p10 | FAIXA | não | 0.561 | 0.412 a 0.804 | 0.651 | **PASSA** |
| grade.p95.p50 | REGRA | sim | 0.737 | 0.637 a 0.833 | 0.733 | **PASSA** |
| grade.p95.p90 | REGRA | sim | 0.839 | 0.774 a 0.92 | 0.816 | **PASSA** |
| grade.sat.p10 | REGRA | sim | 0.386 | 0.3245 a 0.4385 | 0.386 | **PASSA** |
| grade.sat.p50 | FAIXA | não | 0.466 | 0.3235 a 0.6455 | 0.449 | **PASSA** |
| grade.sat.p90 | FAIXA | não | 0.571 | 0.3665 a 0.8125 | 0.517 | **PASSA** |
| grao.espacial_dp_niveis | REGRA | sim | 0.04 | 0 a 0.6 | 0.445 | **PASSA** |
| legenda.altura_px_mediana | FAIXA | sim | 60 | 48.25 a 79.25 | 58 | **PASSA** |
| legenda.buraco_entre_cartelas_mediana_s | REGRA | sim | 0.125 | 0.062 a 0.146 | 0.083 | **PASSA** |
| legenda.buracos_zero_frac | REGRA | sim | 0.011 | -0.022 a 0.066 | 0 | **PASSA** |
| legenda.centro_x_mediana | REGRA | sim | 0.4991 | 0.4741 a 0.5241 | 0.499 | **PASSA** |
| legenda.centro_y_mediana | REGRA | sim | 0.8029 | 0.7474 a 0.868 | 0.796 | **PASSA** |
| legenda.chars_max | REGRA | sim | 21 | 17 a 25 | 21 | **PASSA** |
| legenda.chars_mediana | REGRA | sim | 12 | 8.5 a 14.5 | 13 | **PASSA** |
| legenda.contorno_mediana[0] | REGRA | sim | 0 | 0 a 0 | 0 | **PASSA** |
| legenda.contorno_mediana[1] | REGRA | sim | 0 | 0 a 0 | 0 | **PASSA** |
| legenda.contorno_mediana[2] | REGRA | sim | 0 | 0 a 0 | 0 | **PASSA** |
| legenda.cor_mediana[0] | REGRA | sim | 218 | 203.1 a 232.9 | 216 | **PASSA** |
| legenda.cor_mediana[1] | REGRA | sim | 174 | 157.3 a 189.7 | 165 | **PASSA** |
| legenda.dur_mediana_s | FAIXA | não | 0.792 | 0.4995 a 1.0015 | 1 | **PASSA** |
| legenda.quadros_com_legenda_frac | REGRA | não | 0.854 | 0.7843 a 0.9447 | 0.898 | **PASSA** |
| montagem.tomada_mediana_s | FAIXA | não | 1.814 | 0.6987 a 2.4078 | 1.001 | **PASSA** |
| som.correlacao_ED | REGRA | sim | 0.988 | 0.9346 a 1.0434 | 1 | **PASSA** |
| som.lra | FAIXA | sim | 3.9 | 2.8 a 4.8 | 3.9 | **PASSA** |
| som.lufs | REGRA | sim | -16.66 | -18.135 a -14.675 | -16.69 | **PASSA** |
| som.meio_nas_pausas_db | REGRA | sim | -24.3 | -26.85 a -19.45 | -24.5 | **PASSA** |
| som.voz_db | REGRA | sim | -18.7 | -20.335 a -16.765 | -19 | **PASSA** |
| traco.largura_mediana_px1080 | FAIXA | sim | 4 | 2 a 6 | 6 | **PASSA** |
| traco.por_tomada_p25_p75[0] | FAIXA | sim | 3.1 | 1.3 a 4.9 | 4.995 | **FALHA** |
| traco.por_tomada_p25_p75[1] | FAIXA | sim | 5 | 2.4 a 7.2 | 7.19 | **PASSA** |
| vinheta_cantos_sobre_centro_media | REGRA | sim | 0.94 | 0.808 a 1.128 | 0.846 | **PASSA** |

**REPROVADO: 61 de 66 dentro da faixa, 2 falha(s) obrigatória(s), 3 sinal(is).**

Falhas (corrija a causa, não a faixa): `camera.residuo_local_mediana_px` (2.98 fora de 3.36 a 9.48), `traco.por_tomada_p25_p75[0]` (4.995 fora de 1.3 a 4.9)

Sinais (olhe o caso): `camera.fases.segura.p25` (5 fora de 2.5 a 4.5), `camera.move_pico_em_mediana` (0.11 fora de 0.2525 a 0.5825), `camera.vel_px_q_1080.p50` (3.583 fora de 2.464 a 3.412)

## Só informa (escolha da história, duração ou idioma)

| medida | classe | mediana das refs | faixa das refs | nosso |
|---|---|---|---|---|
| camera.fases.deriva.n | FAIXA | 60 | 46.5 a 84.5 | 31 |
| camera.fases.move.n | FAIXA | 77 | 48.5 a 114.5 | 50 |
| camera.fases.segura.frac_tempo | VARIÁVEL | 0.148 | 0.077 a 0.269 | 0.102 |
| camera.fases.segura.n | FAIXA | 42 | 25 a 57 | 14 |
| camera.fases.segura.p75 | VARIÁVEL | 8 | 1.125 a 24.625 | 9.5 |
| camera.vel_px_q_1080.p10 | VARIÁVEL | 0.596 | -0.1125 a 0.9095 | 0.83 |
| camera.vel_px_q_1080.p90 | VARIÁVEL | 43.161 | 29.1285 a 83.5385 | 31.321 |
| fala.duracao_s | REGRA | 90.5694 | 75.317 a 115.638 | 45.167 |
| fala.palavras | FAIXA | 239 | 193.5 a 319.5 | 107 |
| fala.palavras_por_frase_mediana | FAIXA | 7 | 4.5 a 10.5 | 3.5 |
| fala.pps_total | REGRA | 2.639 | 2.4501 a 2.872 | 2.369 |
| fala.ultima_palavra_fim_s | REGRA | 90.1 | 74.64 a 115.28 | 44.26 |
| fontes.ducking_db | VARIÁVEL | 2 | 0 a 4.4 | 2.5 |
| fontes.efeitos_fortes_n | VARIÁVEL | 50 | 7.5 a 117.5 | 21 |
| fontes.efeitos_fortes_pico_menos_voz_p50 | VARIÁVEL | -5.7 | -11.5 a 3.3 | -6.7 |
| fontes.efeitos_fortes_por_min | VARIÁVEL | 32.6 | 8.85 a 69.05 | 26.2 |
| grade.calor.p10 | VARIÁVEL | -0.13 | -0.3485 a 0.0335 | 0.071 |
| grade.calor.p50 | VARIÁVEL | 0.046 | -0.1655 a 0.2285 | 0.199 |
| grade.calor.p90 | VARIÁVEL | 0.269 | -0.072 a 0.516 | 0.288 |
| grade.p5.p50 | VARIÁVEL | 0.122 | 0.0165 a 0.2345 | 0.126 |
| legenda.cartelas | FAIXA | 94 | 64 a 160 | 41 |
| legenda.cor_mediana[2] | VARIÁVEL | 0 | -8.5 a 25.5 | 0 |
| legenda.entra_menos_palavra_mediana_s | VARIÁVEL | -0.007 | -0.104 a 0.096 | 0.063 |
| montagem.corte_menos_inicio_de_palavra_mediana_s | VARIÁVEL | 0.006 | -0.0855 a 0.0845 | 0.065 |
| montagem.eventos.corte | FAIXA | 17 | 9 a 29 | 22 |
| montagem.eventos.montagem | VARIÁVEL | 27 | -3 a 53 | 16 |
| montagem.tomada_max_s | VARIÁVEL | 14.095 | 1.8555 a 22.1215 | 3.002 |
| montagem.tomadas | VARIÁVEL | 42 | 13 a 81 | 39 |
| montagem.tomadas_acima_4s_frac_tempo | VARIÁVEL | 0.53 | -0.037 a 0.835 | 0 |
| som.pico_dbtp | VARIÁVEL | -0.89 | -2.135 a 0.765 | -4.35 |
| traco.cobertura_mediana_pct | VARIÁVEL | 2.86 | 1.4775 a 5.7275 | 10.05 |
| traco.cor_mediana_rgb[0] | VARIÁVEL | 19 | -6.5 a 47.5 | 40 |
| traco.cor_mediana_rgb[1] | VARIÁVEL | 24 | -10.5 a 43.5 | 33 |
| traco.cor_mediana_rgb[2] | VARIÁVEL | 18 | 4.5 a 26.5 | 33 |
