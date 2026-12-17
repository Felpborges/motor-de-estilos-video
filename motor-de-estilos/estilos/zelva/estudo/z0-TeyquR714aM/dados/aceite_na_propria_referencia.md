# Teste de aceite contra a referência

Vídeo: `ref4k/TeyquR714aM_4k.mkv` · 2533 quadros a 24 q/s · 41 cortes

| critério | referência | faixa aceita | nosso | resultado |
|---|---|---|---|---|
| quadros repetidos (animado em 1s) | 0.0048 | 0 a 0.03 | 0.005 | **PASSA** |
| câmera parada (< 1 px/q), fração do tempo | 0.238 | 0.12 a 0.35 | 0.238 | **PASSA** |
| câmera em deriva (1–4 px/q) | 0.393 | 0.25 a 0.5 | 0.393 | **PASSA** |
| câmera em movimento (> 4 px/q) | 0.369 | 0.25 a 0.5 | 0.369 | **PASSA** |
| velocidade p90 (px/q a 1080) | 25.13 | 12 a 45 | 25.131 | **PASSA** |
| tomada mediana (s) | 2.042 | 1 a 4 | 2.125 | **PASSA** |
| luz média (p50) | 0.412 | 0.24 a 0.549 | 0.412 | **PASSA** |
| saturação (p50) | 0.465 | 0.364 a 0.596 | 0.465 | **PASSA** |
| contraste (p50) | 0.202 | 0.15 a 0.25 | 0.202 | **PASSA** |
| traço, largura mediana (px a 1080) | 3.6 | 2.8 a 5 | 3.6 | **PASSA** |
| grão (dp em áreas lisas, níveis) | 0.04 | 0 a 0.6 | 0.04 | **PASSA** |
| legenda: centro vertical (fração) | 0.7992 | 0.785 a 0.815 | 0.799 | **PASSA** |
| legenda: centro horizontal | 0.4991 | 0.48 a 0.52 | 0.499 | **PASSA** |
| legenda: altura da caixa (px a 1080) | 76.0 | 62 a 90 | 76 | **PASSA** |
| legenda: duração mediana da cartela (s) | 0.396 | 0.3 a 0.7 | 0.396 | **PASSA** |
| legenda: caracteres por cartela (mediana) | 8.0 | 5 a 12 | 8 | **PASSA** |
| legenda: cor R | 218.0 | 200 a 235 | 218 | **PASSA** |
| legenda: cor G | 165.0 | 148 a 182 | 165 | **PASSA** |
| legenda: cor B | 0.0 | 0 a 40 | 0 | **PASSA** |
| loudness integrado (LUFS) | -17.27 | -18.5 a -16 | -17.27 | **PASSA** |
| pico real (dBTP) | -0.97 | -3 a -0.8 | -0.97 | **PASSA** |

**21 de 21 passam.**