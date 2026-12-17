# Bíblia de estilo — documentário de negócios (referência: MagnatesMedia, "[fala original]")

*Rascunho 1 · 14/12/2026 · tudo aqui é MEDIDO (quadro a quadro, 25 fps, 1080p) salvo onde está escrito "a confirmar".*
*Fonte: `analise/v6-51fWzJ-A5w4/` (métricas dos 118.138 quadros, pranchas densas dos 3 primeiros minutos, quadros em HD).*

## 0 · Números do vídeo inteiro
- 78:46 · 25 fps · 12 capítulos (prólogo de 10 min + 9 capítulos + "mini break" de inscrição + patrocínio).
- 1.871 segmentos detectados; **1.246 planos reais** (≥ 0,2 s) e **625 "planos" de 1–4 quadros**, que são flashes e glitches de transição.
- Duração dos planos reais: mediana **2,32 s**, média 3,76 s, p10 0,68 s, p90 7,30 s. O detector perde cortes entre telas escuras parecidas, então o ritmo real é um pouco mais rápido.
- Cortes por minuto por capítulo: 9,5 (prólogo) · 26,6 (cap. 1) · 24,1 · 10,0 · 16,3 · 15,6 · 13,2 · 19,4 · 23,1 (break) · 11,1 · 21,6 (patrocínio) · 9,9.
- Narração: **169 palavras/min** (2,8 palavras/s), quase sem pausas longas (só 4 pausas > 0,5 s em 3 min).
- Som: master **−11,6 LUFS**, pico 0 dBFS, estéreo largo (correlação L/R 0,93), trilha em Sol menor ~126 BPM.

## 1 · A abertura, beat a beat (0:00–0:20)
| t (s) | Plano | Câmera (medida) | Som |
|---|---|---|---|
| 0,00–0,08 | preto (2 quadros) | — | silêncio |
| 0,08–0,44 | barras de TV com defeito: 6 quadros coloridos ondulando/rasgando + 3 cinzentos | — | chiado de TV |
| 0,44–2,80 | arquivo de TV (plano médio do palco), legenda branca pequena no pé, logo do canal de TV no canto | parada (1,0003/quadro) | áudio do arquivo: pergunta à plateia |
| 2,80–5,36 | arquivo de TV (plano aberto da plateia); selos azuis com o logo da empresa pulam sobre as mãos | aproximação linear 1,0017/quadro (4,3 %/s) | plateia; trilha discreta, sem sub-grave |
| 5,36–5,60 | transição **queima**: luz laranja→amarela entra pela direita (2 q), **quadro branco puro** (1 q), sai em vermelho (3 q) | — | whoosh agudo |
| 5,60–7,44 | 4 fotos P&B em moldura cinza-clara sobre concreto escuro, **fogo desfocado na frente**; troca por corte seco a cada ~0,5 s | cada foto aproxima 1,0023/quadro (5,9 %/s) | **sub-grave enorme** (+28 dB) e um impacto em cada troca |
| 7,44–7,92 | **glitch**: fatias deslocadas, RGB separado, barras brancas, 2 quadros quase brancos | — | ruído digital |
| 7,92–9,96 | página do Google em tema escuro, vinheta pesada; o ponteiro vai até a caixa | zoom com aceleração e freio: 1,0086 → 1,0105 → 1,0000/quadro (≈ ×1,33 no total) | **narração começa em 7,94 s** + golpe de grave |
| 9,96–11,64 | close gigante da caixa de busca; texto em caixa-alta grossa digitado a ~1,5 caractere/quadro | a câmera corre para a direita 2,17 % da largura/quadro enquanto digita; 0,17 %/quadro depois | teclado |
| 11,64–12,96 | resultados em página escura **girada em 3D**, desfoque fora da faixa central | rolagem em **3 degraus** (como roda do mouse) com pausas de 4–6 quadros entre eles | whoosh 0,28 s antes do corte |
| 12,96–13,08 | transição **lente**: ondulação radial (2 q), e o plano seguinte entra muito desfocado e com aberração cromática, focando em ~8 q | — | whoosh |
| 13,08–16,24 | **plexo** (pontos + linhas) sobre polígonos cinza, notas de dinheiro desfocadas caindo; logos revelados por máscara de tinta corroída + tarja vermelha de pincel com o nome | recuo com freio exponencial (0,68 → 0,9997/quadro) e deriva lateral que também freia | golpe de grave ~0,36 s após a entrada; estalo em cada logo |
| 16,24 | glitch → ranking de empresas (tema claro, vinheta) rolando | — | — |
| 17,72 | close no nome da empresa sendo **grifado** (seleção azul de mouse) | — | — |
| 19,32 → | montagem de manchetes (uma a cada ~0,3 s), nome da empresa em vermelho | — | — |

**Sincronia voz × imagem:** a narração entra exatamente no corte para o Google; o texto digitado acontece DURANTE a frase que ele repete; cada logo aparece **0,1 a 0,5 s antes** de o nome ser dito; a palavra-chave ("Tencent") é grifada ~0,4 s antes de ser dita.

## 2 · Textura (sempre ligada)
- Grão leve em tudo; linhas horizontais de varredura **por plano** (não globais): arquivo de TV a cada 4,9 px (forte), plexo e resultados a cada ~19 px (médio), Google a cada 7,9 px (fraco), fotos emolduradas ~13,6 px (fraco).
- Vinheta pesada nas telas escuras (Google, digitação); média no plexo e nos resultados.
- Aberração cromática nos desfoques (franjas azul/laranja nos bokehs e nas notas).
- Cor: telas quase monocromáticas (saturação 0,03–0,08) onde só o logo/marca tem cor; fotos em P&B com a cor do fogo esquentando o pé.

## 3 · Tipografia
- Busca digitada: sans geométrica muito grossa em caixa-alta (≈ Montserrat 800), branca, ~95 px de corpo a 1080p.
- Rótulos dos logos: sans geométrica média (≈ Montserrat 600) branca, levemente "gasta", sobre tarja vermelha de pincel (#c8102e aprox., 90 % de opacidade, ponta direita esfarrapada com pingos).
- Legenda do arquivo: sans humanista média (~33 px), branca com sombra.
- Páginas: Roboto/Arial como na interface real.

## 4 · A confirmar (próximas rodadas)
- Catálogo de todos os tipos de plano do vídeo inteiro (mapas, gráficos, recortes de pessoas com paralaxe, títulos de capítulo, manchetes etc.) e a frequência de cada um.
- Gramática dos capítulos (como cada capítulo abre visualmente) e do patrocínio/mini break.

## 5 · Roteiro e ganchos
O estudo completo do roteiro (macroestrutura, prólogo frase a frase, loops, catálogo de recursos de frase, ritmo, mini break/patrocínio, moldes de 12 min e 75 min, molde dos primeiros 20 s ligado à imagem e checklist de 10 itens) está em `analise/v6-51fWzJ-A5w4/ROTEIRO-E-GANCHOS.md`. Resumo do que manda:
- Gancho de ≤ 30 palavras / ≤ 11 s de narração: conhecido → "mas" → o nome desconhecido, seguido de **2 s de silêncio** com manchetes.
- Paradoxo antes de 0:35, tese de ≤ 5 palavras, uma metáfora-mestra que volta no fim.
- Prólogo = trailer narrado (~13 % do vídeo) com 8 movimentos, um por capítulo; abre o loop-mestre que só fecha perto do fim.
- Capítulo abre com âncora (ano / contraste / regra × exceção) e fecha com cliffhanger que dá nome ao próximo; cartela com música de 15–20 s entre capítulos.
- Antagonistas em escada; o último é o aliado. "Mas" a cada ~40 s, "então" a cada ~30 s; frases longas e fluidas (~24 palavras).
- Mini break de inscrição colado no maior cliffhanger (~83 %); patrocínio antes do capítulo final (~93 %), com recapitulação na volta.
