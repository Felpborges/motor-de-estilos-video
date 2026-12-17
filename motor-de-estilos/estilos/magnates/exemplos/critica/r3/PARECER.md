# Parecer do crítico: réplica MagnatesMedia, 15 s (rodada 3)

*Réplica avaliada: `out/teste-15s-v4-com-som.mp4` (mix `som/mix.wav`). Referência: `51fWzJ-A5w4`, 0–16 s.*

*Critério do dono: aprender a edição, não copiar o vídeo. Ordem e conteúdo diferentes não contam. Para cada plano e transição pergunto se ele está no repertório (`CATALOGO-DE-PLANOS.md`) e se está executado como o editor executa (gradação, textura, movimento, tipografia, duração e som). Imagem mole ou ampliada demais é defeito.*

*Medidas a 1080p e 25 fps; "q" = quadro. Os quadros dos dois vídeos foram lidos inteiros (memmap) pelos scripts de `aux/`. Até o glitch os tempos são iguais. Depois dele a réplica fica adiantada: o Google começa nos dois em q198, a digitação vai de q249 → q225, os resultados de q291 → q264, a lente de q324 → q305 e o plexo de q327 → q306.*

---

## 1. Veredito

**REPROVADO para virar o padrão do vídeo longo. Semelhança de estilo: 6,5/10** (r1: 5, r2: 6).

**O que subiu de nível na v4 (medido):**
- **Sobreposições com a cor certa:**
  - legenda no núcleo #e8e5e5 (ref #f3edee), antes #9d758b;
  - selo com branco #f0f1f3 e anel #2372ca (ref #eeeeee / #0b7ae5), sem branco por fora;
  - tarja com núcleo #c84448 e saturação 0,62 (ref #bf2b2f–#c63e41, 0,53–0,68), altura de 102–112 px (ref 94–110).
- **O crédito em texto saiu da tela.**
- **Contragiro da lente:** −4,3 / −6,8 / −5,1 / −4,5 / −2,8 / −2,9 / −2,2 / −1,6 / −1,1 / −0,95 / −0,78 / … / −0,04 °/q, total ≈ −52° (ref −53°).
- **Rajadas dos resultados idênticas** (fração da altura por quadro): −0,019 / −0,058 / −0,143 / −0,155 / −0,118 / −0,069 / −0,029, com pausa de 6 q. A ref tem −0,019 / −0,056 / … / −0,149 / −0,159 / −0,119 / −0,070 / −0,028.
- **Textura de monitor do Google:** 4,75–4,92 níveis (ref 5,05–5,66), antes 1,2–2,0. Cantos #020202, iguais à ref.
- **Peso da fonte digitada igual:** traço/altura 0,171 contra 0,171.
- **Voz da narração:** o excesso em 2–4 kHz caiu de +8,5…+10,5 dB para +0,7…+5,5 dB. A queima ficou em −16,1 LUFS (ref −15,9). O plexo ficou em −11,1 LUFS (ref −12,0), antes −9,2.
- **Nitidez de fonte:**
  - fotos com largura de borda de 2,49 px (ref 2,53);
  - plano médio do arquivo com 2,67 px (ref 2,79);
  - logos oficiais nítidos a 1:1.

**Por que reprova.** Seis coisas que quem conhece o canal vê de primeira, e o editor nunca faria:
1. **Notas de dinheiro de desenho animado:** um retângulo verde chapado com "100" e um círculo (`notaDinheiro`). Ocupam 5–8 % do quadro (ref 1,7–3,1 %), somam até 13 visíveis (ref 4–8) e chegam a 0,25–0,33 da largura. A ref usa cédula fotográfica, quase sempre fora de foco.
2. **O plexo virou malha de arame:**
   - linhas finas em 7,5–8,0 % dos pixels (ref 1,9 %), cerca de 4× a densidade;
   - cada linha separada em RGB (franja ciano e laranja);
   - nós de 4,7 px com brilho 147 (ref 8,3 px, brilho 227).
   - A ref é uma constelação de pontos grandes ligados por poucos fios; a réplica é o contrário.
3. **Fogo de computação gráfica:**
   - zonas lisas em degradê com linhas de contorno de mapa;
   - poça amarela no pé (16 % da faixa y > 0,85 na foto 1; ref 1–3 %);
   - fagulhas em círculos perfeitos;
   - a chama não sobe: 0,1–0,3 % de pixels claros na faixa y 0,78–0,86, contra 6–18 % na ref.
4. **Glitch em barras chapadas:** faixas de 14 px (ref 3 px), cor uniforme ao longo de x, 71 bordas horizontais por quadro (ref 226). O q197 sai limpo (luma 0,076); na ref é o borrão cinza de macrobloco (0,227).
5. **Tarjas em formato de pílula:** pontas redondas perfeitas e brilho rosado em volta do texto. Revelam em 2–3 q (ref 7–8 q), e "Samsung" vai a x 0,973 (fica cortado na borda por 10 q).
6. **Defeitos criados pela própria v4 (ver §5):**
   - scanlines riscando a legenda e os selos, que na ref ficam limpos;
   - pretos esmagados na digitação e nos resultados;
   - chiado das barras em blocos retangulares digitais;
   - notas que nunca passam na frente dos logos;
   - nascimento do logo com "degraus" de mipmap e corte reto na borda do quad.

O som ainda tem a assinatura de outro editor:
- o áudio de TV continua claro demais: 2–6 kHz em −11,9 dB contra −23,3 dB. O filtro de 4,5 kHz está errado e a prova está em §6;
- falta o grave de 100–126 Hz sob a narração (−8 a −10 dB) e de 80–100 Hz no plexo (−17 dB);
- a cama das fotos regrediu para −21,4 LUFS (ref −15,7).

**O que já bate e não deve mudar:**
- **Curvas de câmera:**
  - saída da lente (−1,30 / −3,00 / −7,74 °/q, zoom 0,981 / 0,951 / 0,927);
  - contragiro da chegada;
  - push e rajadas dos resultados;
  - recuo e deriva do plexo;
  - Ken Burns do arquivo e das fotos.
- **Queda do logo no nascimento:** y mediano 0,063 → 0,344 em 15 q (ref 0,069 → 0,355). A queda está certa; o desfoque, não.
- **Pontos fixos:** queima no q134 e branco no q136; glitch com branco no q190 e q194.
- **Ritmo e sons:** digitação sem cursor, narração entrando no corte (7,95 s), loudness total de −11,6 LUFS (ref −11,5).
- **Cores das sobreposições** (legenda, selo, tarja) e corpo do chiado (20–500 Hz dentro de ±1,4 dB da ref).

---

## 2. Status dos consertos da rodada 2

| # | Conserto | Status | Prova (réplica v4 × referência) |
|---|---|---|---|
| P1 | Camada de sobreposição | MELHOROU MAS NÃO BATE | **Cor resolvida:** legenda #e8e5e5 × #f3edee; selo #f0f1f3 / #2372ca × #eeeeee / #0b7ae5; tarja #c84448 (sat 0,62) × #c42d30 (0,53–0,68). **Defeito novo:** a camada recebe as scanlines do arquivo. Na ref, legenda e selos ficam **sem linhas**: o perfil vertical do branco do selo varia 28 níveis pico a pico (só a borda), contra **89** na réplica (164 ↔ 253); a legenda da ref tem máximo por linha de 249–255, a réplica oscila 158–243 (`aux/selo_zoom2x_ref100_rep100.jpg`, `aux/legenda_zoom3x_ref30_rep30.jpg`). No plexo a ref leva linhas no texto da tarja (10–37 níveis) e a réplica também (13–42): ali está certo. Errei na receita da r2 ao dizer "recebe só scanlines e grão" para todas as camadas. **Outro efeito colateral:** como a camada fica acima de tudo, nenhuma nota passa na frente de um logo; na ref passam (par_17, nota sobre "Google"). |
| P2 | Plexo | MELHOROU MAS NÃO BATE | **Bate:** saturação 1 (a cor dos logos e da tarja voltou) e tarja com 102–112 px de altura. **Nós:** 137–181 detectados por quadro (v2: 20–34; ref 217–228 no mesmo detector), mas com diâmetro mediano de **4,7 px** e brilho **147**, contra 8,3 px e 227. **Linhas:** 7,5–8,0 % dos pixels são fio fino (ref 1,9 %), com separação RGB visível (`aux/plexo_zoom3x_ref390_rep365.jpg`). A largura de borda é de 1,81 px (ref 3,22): o plexo está mais "digital" e cheio que o da ref. **Revelação da tarja:** área 0 → 7.633 → 38.400 px em **2 q** na Nvidia e cerca de 3 q na Intel; a ref leva 3.511 → 12.738 → … → 24.398 em **8 q** (`aux/revelacao_logo_ref331-342_rep309-320.jpg`). **Rótulos:** "Samsung" chega a x 0,999 nos q338–q347 e termina em 0,973 (ref ≤ 0,949). |
| P3 | Glitch | MELHOROU MAS NÃO BATE | **Bate:** os riscos agora saem dos pixels das imagens. **Não bate:** faixas com altura mediana de 14 px (ref 3 px), 71 bordas horizontais por quadro no q193 (ref 226), cor constante ao longo de x (cada risco amostra um único pixel em `arrasto` e `riscos`). Cobertura de cor no q192/193/196 de 9,0 / 11,5 / 10,3 %, contra 15,9 / 22,3 / 17,7 % no mesmo estimador: agora falta cor. Luma de 0,165 / 0,191 / 0,140, contra 0,222 / 0,221 / 0,272. **q197 limpo:** 0,076, contra 0,227 da faixa cinza de macrobloco (y 0,42–0,64, luma 0,47–0,70) da ref (`aux/glitch_1a1_ref197_rep197.jpg`). |
| P4 | Fogo e moldura | MELHOROU MAS NÃO BATE | **Bate:** foto sem escurecimento interno (o termo saiu do shader) e moldura rosada. **Não bate:** **moldura escura**, #c1a5a4–#c9acac (ref #e5c2c4–#f7d1d2), porque a vinheta de 0,45 com raio 0,62 ainda passa por cima. **Concreto** #0e0c0d (ref #181516). **Chama que não sobe:** V > 0,8 em y 0,78–0,86 de 0,1–0,3 % (ref 6–18 %). **Poça amarela:** 16,0 % e 9,4 % na faixa y > 0,85 das fotos 1 e 4 (ref 0,9–2,9 %). **Pé:** #ab2204 / #930e03 / #7a0d05 / #a90a04 (ref #5f0e0b–#670d0b). Pretos (V < 0,12) de 6–13 % (ref 13–23 %). **Aparência:** contornos de mapa e fagulhas redondas (`aux/fogo_1a1_ref145_rep145.jpg`). |
| P5 | Arquivo | MELHOROU MAS NÃO BATE | **Nitidez real** (largura de borda, imune a scanline): médio 2,67 px × 2,79 (resolvido); aberto **3,69 × 2,85**, porque a própria fonte `assets/arquivo_video` já tem 3,73 px (é vídeo ampliado). A "nitidez_centro" baixa do médio (199 × 1.237) vem do **telão apagado**: o retângulo claro e liso cobre 31 % do quadro (ref 2 %), com 4× menos bordas (5.550 × 21.580). **Scanlines** (amplitude/luma): médio 21 % (ref 12,8 %), passou do ponto; aberto 22,6 % (ref 19 %), ok. **Grade:** calor do aberto +2,35 (ref −2,7) e tinta 4,8 (ref 9,5); médio com calor −1,16 (ref +3,46). p5 do médio em 0,016 (ref 0,027). Bug de texto: resolvido (saiu). |
| P6 | Queima | NÃO RESOLVIDO | O código de k = −1, +1 e +3 não mudou. **q135:** borda a **−9,6°** da vertical (ref +22,0°) e x 0,5 em **#230f09** (ref #e94977). **q137:** luma 0,46, vermelho escuro #aa2e39 (ref 0,65, rosa pastel #fe8b8e). **q139:** cáqui #d9b154 à direita (ref amarelo #ffe945). |
| P7 | Chegada da lente | MELHOROU MAS NÃO BATE | **Contragiro resolvido** (ver §1). **Não bate:** nota de chegada #577055 com luma 0,381 (ref #464a42, 0,316), ainda um cartão verde chapado (par_14). Vazios pretos (< 20/255) de 20 / 16 / 23 / 30 % nos q306–q309, contra 0 / 0,1 / 2,6 / 8,8 %. Franja \|R−B\| nas bordas de 6–7, contra 30–42. Foco rápido demais: nitidez 13 → 1.128 em 7 q, contra 5 → 255 em 10 q e cerca de 1.000 só no q349 (22 q). |
| P8 | Logos do plexo | MELHOROU MAS NÃO BATE | **Bate:** o logo nasce no alto e desce 0,28 da altura em 15 q. **Não bate:** **não nasce desfocado de lente**. O `mole` (bias de mipmap) amplia um nível de 16 px e gera degraus, o quad corta o borrão numa reta e as falhas saem nítidas: Laplaciano 3.909 → 1.095 → 712, ficando mais mole depois de nascer, enquanto a ref vai de 7 a 22 e fica mais nítida (`aux/logo_nascendo_1a1_ref333_rep313.jpg`). **Sincronia:** a Nvidia aparece no q311 (12,44 s) e "NVIDIA" começa em 12,47 s (envelope da `voz_b`, silêncio de 12,33 a 12,45): **1 q antes**, ref 4 q. Intel e Samsung ficam 0,36 e cerca de 0,55 s antes (ok). |
| P9 | Barras de TV | MELHOROU MAS NÃO BATE | **Bate:** uma lombada gaussiana só. **Não bate:** a fase de sintonia vai até o q6 (`step(4.5, fq)`), e sobra **1 quadro de barras limpas** (ref 3: q5–q7, saturação 0,71–0,78; réplica 0,50 nos q5–q6). **Chiado em blocos retangulares** duros de 9×3 px (`h1(floor(...))`), com cara de ruído digital (`aux/barras_1a1_ref9_rep9.jpg`). Fase cinza: base com 23–24 % < 30/255 (ref 71–74 %) e ruído σ 14 (ref 3–5). Scanlines das barras com período de **5 px** (ref 9 px; amplitude igual, cerca de 7,5 % da luma). |
| P10 | Notas | NÃO RESOLVIDO | Continua o desenho vetorial (`notaDinheiro`). Área de 5,1–7,9 % (ref 1,7–3,1 %), até 13 notas visíveis (ref 4–8), maior nota com 0,22–0,33 da largura nos q312–q336 (ref ≤ 0,18). Só "nada de perfil" foi resolvido. |
| P11 | Google e busca | MELHOROU MAS NÃO BATE | **Bate:** textura ×2,8 (4,75–4,92 × 5,05–5,66 níveis), cantos #020202, rack relativo (25 % → 63 % do valor final em 9 q; ref 25 % → 50 % em 8 q) e peso da fonte (0,171 × 0,171). **Não bate:** **cor da fonte** #bababa no núcleo (ref #f5f6fa); a linha de monitor de 0,34 é pintada por cima do texto. **Pretos esmagados**, passando do ponto: p1 da digitação 0 (ref 7) e p50 20 (ref 28,7); a luma da digitação ficou em 0,099 (ref 0,160). |
| P12 | Resultados | MELHOROU MAS NÃO BATE | **Bate:** perfil da rajada e pausa de 6 q (ver §1). **Não bate:** a faixa de foco continua larga; Laplaciano do topo/pico de 0,29–0,70 (ref 0,09–0,24). Fundo #0d1518 (ref #1a2022) e p50 20 (ref 30,7), pelo `preto: −.04`. |
| P13 | Selos | MELHOROU MAS NÃO BATE | **Bate:** anel sem branco por fora (fora do anel #120a08) e saída terminando no q126 (ref q127), com 8 q limpos antes da queima. **Passou do ponto:** diâmetro de **0,091 / 0,115** da largura (ref 0,062 / 0,083), cerca de 45 % maior. **Novo:** listras de scanline no selo (ver P1). |
| S1 | Voz da narração | MELHOROU MAS NÃO BATE | **Bate:** 2–4 kHz com rep − ref de +0,7…+5,5 dB (era +8,5…+10,5); plexo −11,1 LUFS (ref −12,0); faixa p10–p95 do plexo 6,7 dB (ref 5,6; era 9,6); "NVIDIA" −8,7 LUFS momentâneo (Apple −9,3). **Não bate:** ar de 10–13 kHz em −10,3 / −6,9 dB na narração e −15,8 dB em 12,8 kHz no plexo. **Timbre da própria voz:** F0 mediano de 173 Hz no TTS, contra 110 Hz do narrador. Daí vem o +9,6 dB em 159 Hz e o buraco em 100–126 Hz. |
| S2 | Cama | NÃO RESOLVIDO | Sob a narração, de 100 a 126 Hz: −10,1 / −8,1 dB. No plexo, de 79 a 100 Hz: **−17,2 / −17,1 dB** (o "grave recua −8 dB" da linha 332 tira justamente o que a ref tem). A energia foi para 159–200 Hz (+6,0 a +9,6). Ar de 12,5 kHz em −6,9 dB. Na tabela por janela, a banda de 60–150 Hz fica 10–15 dB abaixo da ref de 8,8 a 11,2 s. |
| S3 | Áudio de TV | NÃO RESOLVIDO (provado) | Medido no mix: centroide **805 Hz** (ref 480), rolloff 95 % em **2.586 Hz** (ref 725), 2–6 kHz em **−11,9 dB** da energia (ref −23,3). Simulei a mesma voz pelo `som_de_tv` (`aux/filtro_tv_prova.py`): o filtro atual (120–4.500 Hz, 24 dB/oit) dá 810 / 2.713 / −11,4, reproduz o mix e erra por 12 dB. O de 120–1.200 Hz a 12 dB/oit (receita r2) dá **578 / 1.091 / −24,7**, a 1,4 dB da ref. Um 2ª ordem em 4,5 kHz atenua só 0,8 dB em 3 kHz. **4,5 kHz não bate com a banda de 2–6 kHz da referência.** Os +5 dB em 100–160 Hz da r2 saem da receita: a banda de 60–150 já está 3 dB acima. |
| S4 | Queima | MELHOROU MAS NÃO BATE | **Bate:** −16,1 LUFS (ref −15,9). **Não bate:** centroide 293 Hz (ref 866); em nível absoluto, 500 Hz–2 kHz +8,5 dB e sub +3,2 dB; correlação L/R 0,94 (ref 0,74) e lateral/meio −15,1 dB (ref −8,2). |
| S5 | Glitch | MELHOROU MAS NÃO BATE (passou do ponto) | Virou só sub: centroide 81 Hz (ref 136), 20–60 Hz em −0,1 dB (ref −1,7). Falta 150 Hz–2 kHz (−6 a −8 dB absolutos). +2 dB alto (−17,5 × −19,5 LUFS) e mono (lateral/meio −17,8 × −7,7). |
| S6 | Chiado e fotos | Chiado RESOLVIDO no corpo; fotos REGREDIRAM | **Chiado:** −31,8 LUFS (ref −32,0); 20–60 / 60–150 / 150–500 Hz em −10,0 / −7,9 / −5,6 dB (ref −11,4 / −8,6 / −6,3). Ficou mono (lateral/meio −23,9 × −13,2) e sem agudo (6–16 kHz −12,4 × −5,6). **Fotos:** −21,4 LUFS (ref −15,7; r2 −18,5), 150 Hz–2 kHz de −11 a −14 dB absolutos, correlação 0,89 (ref 0,58; r2 0,82). |

**Placar:** 0 resolvidos por inteiro, 15 melhoraram mas não batem, 4 não resolvidos (P6, P10, S2 e S3), 1 regressão (fotos no S6). O que já bate dentro de cada item está listado acima e não deve ser mexido.

---

## 3. Qualidade de imagem, 1:1 em 1080p

Medida de nitidez imune às scanlines: largura de borda **vertical**, de 10 a 90 % (contraste local / gradiente máximo, só na direção x, em 1080p). Mediana por trecho, em px (`aux/nitidez.py`, `aux/nitidez_largura_borda.txt`). Menor é mais nítido.

| Trecho | Ref | Rép v4 | Leitura |
|---|---|---|---|
| Arquivo, plano médio | 2,79 | 2,67 | Nítido como a ref. Mas há 4× menos bordas: o telão apagado é um retângulo claro e liso em 31 % do quadro (ref 2 %) (`aux/arquivo_medio_1a1_ref40_rep40.jpg`) |
| Arquivo, plano aberto | 2,85 | **3,69** | **Mole.** A fonte `assets/arquivo_video` mede 3,73 px por si só: é vídeo ampliado, e nenhum acabamento resolve |
| Fotos emolduradas | 2,53 | 2,49 | Ok. A máscara de nitidez não gera halo visível a 1:1 |
| Google | 3,22 | 2,22 | Mais nítido que a ref (aceitável pelo pedido do dono) |
| Digitação | 6,15 | 5,33 | Ok |
| Resultados | 4,37 | 3,08 | Ok |
| Plexo | 3,22 | **1,81** | Nítido demais e cheio: fios de 1,7 px com separação RGB de cerca de 1–2 px (`aux/plexo_zoom3x_ref390_rep365.jpg`) |

**Artefatos encontrados a 1:1:**
- **Nascimento do logo (q311–q314):** o desfoque é um nível de mipmap de 16 px ampliado, então sai em degraus, com o topo do quadrado verde cortado numa reta (a borda do quad) e as falhas da máscara nítidas (`aux/logo_nascendo_1a1_ref333_rep313.jpg`). Na ref o logo nasce num desfoque de lente redondo, com franja azul e laranja.
- **Chiado das barras:** blocos retangulares de 9×3 px de bordas duras (`aux/barras_1a1_ref6_rep6.jpg`, `aux/barras_1a1_ref9_rep9.jpg`). A ref tem neve analógica macia e colorida.
- **Fogo:** degradês lisos com contornos de 1 px e círculos perfeitos, sem grão (`aux/fogo_1a1_ref145_rep145.jpg`). A ref é brasa granulada e desfocada.
- **Notas:** textura de 512×220 desenhada com formas chapadas, que vira ilustração em qualquer tamanho (`aux/notas_1a1_ref390_rep365.jpg`).
- **Tarja:** pílula de bordas borradas e brilho branco de 22 px em volta das letras (`aux/tarja_texto_zoom3x_ref395_rep370.jpg`, `aux/tarjas_1a1_ref395_rep370.jpg`).
- **Logos oficiais** (Nvidia, Intel, Samsung) e o ASML do selo: nítidos, sem ampliação. Resolvido.

---

## 4. Tabela por beat (veredito da execução do tipo)

| Par | Beat | Veredito | Por quê (medido) |
|---|---|---|---|
| par_01 | Barras | PRÓXIMO | Só 1 q de barras limpas (ref 3); chiado em blocos; scanline de 5 px (ref 9) |
| par_02 | Arquivo médio | PRÓXIMO | Legenda e grade ok; legenda riscada por scanline; telão chapado em 31 % do quadro (ref 2 %); linhas 1,7× fortes |
| par_03 | Arquivo aberto + selos | PRÓXIMO | Cor do selo certa; selo 45 % maior e listrado; fonte mole (3,69 px); grade quente (+2,35 × −2,7) |
| par_04 | Queima | DIFERENTE no q135 | Borda a −9,6° e lado esquerdo escuro |
| par_05–07 | Fotos | DIFERENTE no fogo | Fogo de CG, poça amarela, concreto escuro; moldura rosada já certa no tom |
| par_08 | Glitch | DIFERENTE | Barras chapadas de 14 px |
| par_09–10 | Google | IGUAL na textura | Mais nítido que a ref |
| par_11–12 | Digitação | PRÓXIMO | Peso certo; texto cinza #bababa; pretos esmagados |
| par_13 | Resultados | PRÓXIMO | Movimento idêntico; foco largo; fundo #0d1518 azulado e escuro |
| par_14 | Lente, chegada | DIFERENTE na imagem | Cartão verde chapado e vazios pretos |
| par_15 | 1º logo | DIFERENTE | Nota gigante de desenho; logo nasce em degraus |
| par_16–17 | Dois e três logos | DIFERENTE | Malha de arame, notas de desenho, tarja pílula, "Samsung" na borda |
| tira | Barras → arquivo | PRÓXIMO | Fases fora de proporção (5 q de sintonia, ref 3) |
| tira | Queima | PRÓXIMO | q134 e q136 certos; q135, q137 e q139 não |
| tira | Glitch | PRÓXIMO no tempo, DIFERENTE nos riscos | q197 limpo |
| tira | Rolagem | IGUAL | Perfil e pausa batem |
| tira | Lente | PRÓXIMO | Saída e contragiro iguais; chegada chapada |
| tira | Revelação do logo | DIFERENTE | Tarja em 2–3 q; logo em degraus |

---

## 5. Defeitos novos (criados pela v4) e não apontados antes

**Criados pela v4:**
1. **Scanlines em cima da legenda e dos selos do arquivo** (`pos.js` l.130–131: a sobreposição entra antes das linhas). A ref deixa esses elementos limpos: selo com 28 contra 89 níveis pico a pico.
2. **Notas presas atrás dos logos.** `cenaSobre` é desenhada por cima de toda a cena do plexo, e nenhuma nota da camada da frente passa sobre logo ou tarja.
3. **Logo nascendo com degraus de mipmap e corte reto na borda do quad** (`plexo.js` l.33, `texture2D(t, vUv, mole)`).
4. **Chiado em blocos 9×3** (`basicos.js` l.68, `h1(floor(...))`). A receita da r2 pedia ruído gerado em 1/3 e esticado, mas com interpolação, não em blocos.
5. **Pretos esmagados na digitação e nos resultados** (`telas.js` l.131 e l.189, `preto: −.04`). p50 em 20 (ref 29–31) e fundo dos resultados #0d1518 (ref #1a2022).
6. **Plexo de 380 nós com o raio de ligação de antes:** o número de fios cresceu (7,8 % × 1,9 %), e a aberração cromática de 0,002 mais a do DoF (`ca: .08 + …`) separa cada fio em RGB.
7. **Cama das fotos 3 dB mais baixa que na v2** (−21,4 × −18,5 LUFS; ref −15,7) e mais estreita (correlação 0,89).

**Já existiam e não tinham sido apontados:**
8. **Bandeiras em PNG sobre preto puro dentro da moldura** (q179–q191). O shader da foto ignora o alfa e o transparente vira #000. No T25 a ref enche a moldura com uma foto.
9. **Tarja em pílula:** `lineCap = 'round'` em 7 passadas de bezier, mais o brilho branco de 22 px (`texto.js` l.123 e l.141). A ref tem pincel seco com bordas esfarrapadas e o texto sem brilho.
10. **Telão do palco apagado** deixa 31 % do plano de abertura sem informação (área clara e lisa; ref 2 %). O editor não abre com um quadro morto.
11. **A voz de TTS** tem F0 de 173 Hz (narrador da ref: 110 Hz). Isso é escolha de voz, mas a cama inteira da ref é afinada em torno do grave de 100–130 Hz.

---

## 6. Som (medido)

Ferramentas: pyloudnorm, numpy e librosa. Scripts e saídas em `aux/audio_secoes.py`, `aux/audio_secoes.txt`, `aux/audio_voz.py`, `aux/audio_voz.txt` e `aux/filtro_tv_prova.py`. Bandas em dB da energia do trecho, com janela de Hann.

| Trecho (ref / réplica) | LUFS ref / rép | O que difere |
|---|---|---|
| Chiado | −32,0 / −31,8 | Corpo certo. Mono (lateral/meio −23,9 × −13,2) e sem 6–16 kHz (−12,4 × −5,6) |
| Fala de arquivo | −13,0 / −13,3 | **Filtro errado** (S3, provado): centroide 805 × 480, rolloff 2.586 × 725, 2–6 kHz −11,9 × −23,3 |
| Plateia | −9,8 / −15,6 | 5,8 dB baixa (ver nota abaixo) |
| Queima | −15,9 / −16,1 | Nível certo; abafada (centroide 293 × 866) e estreita (correlação 0,94 × 0,74) |
| Fotos | −15,7 / −21,4 | **Regressão:** 5,7 dB baixa, sem os médios de 150 Hz–2 kHz, estreita (0,89 × 0,58) |
| Glitch | −19,5 / −17,5 | Só sub (centroide 81 × 136), sem corpo, mono, 2 dB alto |
| Narração (Google → resultados) | −9,7 e −10,6 / −8,9 e −10,0 | 2–4 kHz quase certo; 100–126 Hz −8 a −10 dB; 159–200 Hz +6 a +9,6; 10–13 kHz −7 a −10 |
| Lente | −11,4 / −12,8 | Sem ar: centroide 690 × 1.287, 6–16 kHz −17,2 × −10,1 |
| Plexo | −12,0 / −11,1 | Nível perto. 79–100 Hz **−17 dB**, 2 kHz +8,5, 12,8 kHz −15,8 |

Nota sobre a plateia: a reação da plateia da ref tem 60–150 Hz em −9,1 dB e −9,8 LUFS. A réplica fica em −17,6 dB e −15,6 LUFS. É um trecho de 2,3 s de arquivo e não muda a leitura de "mesmo editor" tanto quanto os outros, mas registro.

**O que ainda soa como outro editor, em ordem:**
1. Áudio de TV claro e "de telefone".
2. Ausência do grave de 100–130 Hz sob a narração e no plexo (agravada pela voz aguda).
3. Fotos sem a cama larga e alta.
4. Glitch de sub puro.
5. Falta de ar (10–13 kHz) na voz e no whoosh da lente.

---

## 7. Consertos priorizados, com receita

Ordem = o quanto cada um muda a leitura de "mesmo editor". Todos os alvos são medidos pelos scripts de `aux/`. **Não mexer** no que está na lista "já bate" do §1.

### Imagem

**C1. Notas de dinheiro** (`src/lib/texto.js` l.84–95; `src/planos/plexo.js` l.108–117)
- Trocar o desenho chapado por uma cédula gravada:
  - campo #c9d3bf com guilhoché de 300 a 400 linhas finas (1 px, alfa 0,10–0,25) em 3 rosetas;
  - retrato oval com hachura de 120 linhas;
  - selo verde #4f6b4a à direita e numeração em Roboto 500 de 22 px;
  - nada de "100" gigante: números de 34 px nos 4 cantos;
  - dobra com realce #e8efe4 em 10–20 % da superfície.
- Quantidade: `CAMADAS` de `[10, 9, 5]` para `[4, 3, 2]`.
- Tamanho da camada da frente: z de 4–14 para −2–6. Alvos: maior nota ≤ 0,13 da largura, área total de 1,7–3 %, de 4 a 8 visíveis.
- As notas da frente nascem com `notaBorrada` (borrão de 6–10 px): a ref quase só mostra notas fora de foco.
- Mover as 2 notas da camada da frente para `cenaSobre`, com `renderOrder = 7`, para passarem na frente dos logos.

**C2. Plexo: constelação, não malha** (`src/planos/plexo.js`)
- l.97: `LIG = 12*12` → `8.5*8.5`. Alvo de pixels de fio: 1,6–2,2 % (hoje 7,8 %).
- l.89: `opacity: .5` → `.30`; `linewidth: 1.7` → `1.3`.
- l.86–88, nós:
  - `size: 18` → `26` e `26` → `36`;
  - paradas do gradiente: 0 → 1, 0,28 → 1, 0,42 → 0,45, 0,75 → 0,10, 1 → 0;
  - alvos: diâmetro mediano de 8 px e brilho ≥ 220.
- l.139: `ca: .002` → `.0005`.
- l.184: `ca: .08 + .5*Math.exp(-q/4)` → `ca: 1.5*Math.exp(-q/4)` (franja só na chegada; fio em foco sem separação RGB).

**C3. Fogo das fotos** (`src/planos/basicos.js` l.217–246)
- l.230: apagar `c = mix(c, vec3(1.,.62,.20), smoothstep(.95, 1., f));` (a poça).
- l.231–232: apagar `rach` (os contornos de mapa).
- l.224, a chama sobe em línguas: `float topo = .30 + .12*fbm(vec2(uv.x*3.2, t*.35)) + .14*pow(fbm(vec2(uv.x*11., t*1.4)), 3.);`.
- Depois de l.234, grão de brasa: `c *= .70 + .60*h1(floor(vUv*vec2(960.,540.)) + floor(tq));`.
- Fumaça (l.233): limiar `smoothstep(.52, .70, …)` → `smoothstep(.46, .62, …)`. Alvo: V < 0,12 em 13–23 % da faixa y > 0,90.
- l.239–240, fagulhas finas e esticadas: `rf = .04 + .10*h1(id + 7.3)` e `length(fr*vec2(1., .35))`.
- Alvos:
  - pé y > 0,90 com mediana #650b07 e V > 0,8 em 15–23 %;
  - faixa y 0,78–0,86 com V > 0,8 em 6–18 %;
  - amarelo < 3 %.
- l.182, concreto: `.035 + n*.075` → `.062 + n*.075`. Alvo #181516.
- l.187, moldura: `.93` → `1.0`.
- l.246: `vinheta: .45` → `.25`. Alvo: borda #e5c2c4.
- l.205–212, bandeiras: `gl_FragColor = vec4(mix(vec3(.10), g, texture2D(t, u).a), 1.)`, ou trocar por foto que encha a moldura.

**C4. Glitch** (`src/lib/pos.js` l.178–186 e l.235–236)
- Em `arrasto`:
  - faixas de 2–6 px: `float g = h1(vec2(floor(ypx/6.), s)) > .5 ? 6. : 3.;`;
  - em vez de 1 pixel, amostrar a imagem esticada 12× a partir da âncora, com segmentos de 96–256 px: `float sg = floor(uv.x*res.x/(96. + 160.*h1(vec2(b, s+7.))));` e `vec3 a = texture2D(tA, vec2(xs + (uv.x - xs)*.08 + h1(vec2(b, sg))*.06, …)).rgb;`;
  - densidade `.70` → `.85`;
  - fazer o mesmo em `riscos` (l.165, alturas `30/16/9` → `6/4/2`).
- Alvos nos q192–q193: 180–260 bordas horizontais, altura mediana de 3 px, cor em 15–22 %, luma 0,22.
- k = +5 (l.235–236), faixa de macrobloco:

```glsl
vec2 ub = floor(uv*res/8.)*8./res;
float fx = smoothstep(.34, .38, uv.y)*smoothstep(.60, .56, uv.y);
vec3 g = vec3(dot(borraH(tB, ub, 140.), vec3(.33)))*2.6 + .14;
c = mix(B(uv + vec2(.02*step(.80, uv.y)*step(uv.y, .86), 0.)), g, fx*.85);
```

- Alvos no q197: luma 0,20–0,23, linhas y 0,44–0,64 com luma 0,45–0,70.

**C5. Camada de sobreposição sem scanline no arquivo** (`src/lib/pos.js` l.109 e l.130–131)
- Novo uniforme `linhasNaSobre: { value: 1 }`, e trocar as linhas 130–131 por:

```glsl
float ln = 1. - linhas*(.5 + .5*cos(6.2831853*gl_FragCoord.y/periodo));
c *= ln;
if (sobre > .5) { vec4 s = texture2D(tSobre, uv); c = c*(1. - s.a) + s.rgb*mix(1., ln, linhasNaSobre); }
```

- `basicos.js` l.144: no acabamento do arquivo, `linhasNaSobre: 0`; o plexo fica em 1.
- Alvos: branco do selo com ≤ 30 níveis pico a pico; legenda com máximo por linha estável (±5).
- Selos (`roteiro.json`, p04): `tam` .19 → .13 e .24 → .17. Alvo: diâmetro 0,062 / 0,083.

**C6. Tarja** (`src/lib/texto.js` l.117–145; `src/planos/plexo.js` l.28–41 e l.179)
- Pincel seco no lugar da pílula:
  - l.123: `lineCap = 'butt'`;
  - trocar as 7 passadas por 60 fios de 2–6 px de largura, alfa 0,45–0,9, com início e fim sorteados em ±0,06·MW;
  - ponta esquerda irregular e direita com 10–15 respingos (já existem).
- l.141: `shadowBlur = 22` → `0` (tira o halo rosa).
- Revelação por área real: passar `x0 = (pad + MH*.42)/w` e `x1 = (pad + MW - MH*.40)/w` para o `matRevela` da tarja e usar `frente = (vUv.x - x0)/(x1 - x0)` e `m = step(frente + ruido*.15, k)`. Assim `AREA_TARJA` (10 / 30 / 50 / 65 / 80 / 90 / 97 / 100 %) vira a área de fato. Alvo: 8 q.
- Rótulos dentro do quadro (`roteiro.json`, p09): `"espacoLogos": 0.25` e `"deriva": 6`. Alvo: "Samsung" com x ≤ 0,95 desde o nascimento.

**C7. Chegada da lente** (`src/planos/plexo.js` l.117, l.149 e l.183; `src/lib/pos.js` l.247)
- Nota macro: cor `(.62,.72,.62)` → `(.50,.53,.48)` e fundo do `notaBorrada` `#8fa088` → `#5e625b`. Alvo: #464a42, luma 0,316.
- Névoa leitosa nos 4 primeiros quadros: `nevoa.material.opacity = (p.nevoa ?? .17) + .45*Math.exp(-q/2.5)`. Alvo: 0 % de pixels < 20/255 nos q0–q2.
- `pos.js` l.247: `d*.012` → `d*.035`. Alvo: \|R−B\| nas bordas ≥ 25.
- l.183: `22*Math.exp(-q/2.6)` → `22*Math.exp(-q/7)`. Alvo de nitidez relativa: 25 % no q9 e 80 % no q22.

**C8. Queima** (`src/lib/pos.js` l.197–206)
- k = −1, borda medida: `float e = mix(.80, .58, uv.y) + (n - .5)*.05;`. Logo depois: `c = mix(A(uv), vec3(.91,.29,.47), smoothstep(-.35, -.05, d)*.85);`. Alvos: +22° e #e94977 em x 0,5.
- k = +1: `c = mix(b, vec3(1.,.55,.56), .62); c = mix(c, vec3(1.,.41,.42), smoothstep(.84,.95,uv.x)*.8);`. Alvo: luma 0,65 e rosa #fe8b8e.
- k = +3: `c = tela(B(uv), vec3(1.,.90,.25)*smoothstep(.45, 1., uv.x + (n-.5)*.2)); c = mix(c, c*vec3(1.,.3,.3), smoothstep(.25, 0., uv.x)*.6);`. Alvos: #ffe945 à direita e #8f1f20 à esquerda.

**C9. Telas escuras e texto digitado** (`src/planos/telas.js`)
- l.131: `preto: -.04` → `-.01` e acrescentar `gama: .88`. Alvo: p1 7 e p50 29.
- l.189: `preto: -.04` → `0` e acrescentar `gama: .9`. Alvos: fundo #1a2022 e p50 31.
- Texto (l.107 e l.120): mover `linhasMonitor(...)` para antes do `fillText` do texto, pintar o texto com `#ffffff` e repassar `linhasMonitor(g, CW, CH, 9.3, .10)` por cima. Alvo: núcleo ≥ #eeeeee (ref #f5f6fa).
- Foco dos resultados (`roteiro.json`, p08): `"faixaFoco": 18`. Alvo: topo/pico ≤ 0,25.

**C10. Nascimento do logo** (`src/planos/plexo.js` l.28–41 e l.126–128)
- Trocar o bias de mipmap por desfoque de disco: 16 amostras, raio `mole*2.5` px, com R e B deslocados ±0,3·raio (franja).
- Ampliar o `PlaneGeometry` do logo em 1,3× com UV compensado (`(vUv - .5)*1.3 + .5` e alfa 0 fora de [0,1]), para o borrão não ser cortado na borda do quad.
- Alvo: Laplaciano no nascimento ≤ 10 % do final, subindo até o q10.
- Sincronia (`roteiro.json`, p09): `logos[0].t` .16 → .04, para a Nvidia aparecer 4 q antes de "NVIDIA" (12,47 s).

**C11. Barras de TV** (`src/planos/basicos.js` l.53–69)
- l.53: `step(4.5, fq)` → `step(2.5, fq)` (3 quadros limpos, como a ref).
- l.68: `h1(floor(gl_FragCoord.xy/vec2(9.,3.)) + fq*31.)` → `vnoise(gl_FragCoord.xy/vec2(9.,3.) + fq*31.)`, e somar neve colorida macia `vec3(vnoise(p), vnoise(p+5.), vnoise(p+9.))*.12`.
- l.69: período `/5.` → `/9.` (ref 9,0 px).
- l.62–66, fase cinza:
  - ruído `.35` → `.12`;
  - `if (uv.y > .78) c *= .25;`.
- Alvos: base < 30/255 em 70 %; ruído σ 3–5.

**C12. Arquivo**
- **Plano aberto:** fonte nativa em 1080p, com largura de borda ≤ 2,9 px (a atual tem 3,73). Se não houver, nitidez no `matFoto` (`basicos.js` l.93), no mesmo esquema das fotos: `c + (c - bl)*.8` com 1,5 px.
- **Grade do aberto** (`roteiro.json`, p04): `tinta` [1.0, .84, 1.2] → [.94, .84, 1.24]. Alvo: calor −2,7.
- **Linhas do médio** (`roteiro.json`, p03): acabamento `"linhas": 0.22`. Alvo: 12–13 % da luma.
- **Telão:** usar quadros com conteúdo no telão (há `arquivo_video_b`, a 2,20 px) ou enquadrar para tirar o telão chapado.

### Som (`som.py`)

**S-A. Áudio de TV** (l.236): `passa(x, lo=120, hi=4500, ordem=8)` → `passa(x, lo=120, hi=1200, ordem=4)`. A prova está em §2, S3. Alvo: centroide cerca de 500 Hz, rolloff ≤ 1.100 Hz e 2–6 kHz em −23 dB.

**S-B. Grave sob a narração e no plexo**
- l.332: `[0, -8]` → `[0, -2]`.
- l.333: `nivel(baixo, ln - 12)` → `nivel(eq(baixo, 100, 8, .5), ln - 8)`.
- Antes da l.315: `narr = eq(narr, 175, -5, .5)`.
- Alvos: rep − ref em 100–126 Hz e 79–100 Hz dentro de ±3 dB.
- Melhor ainda: voz com F0 de 105–120 Hz.

**S-C. Fotos** (l.101, l.112 e l.167)
- Pad e cordas ×3 entre o impacto e `voz_ini`.
- `alargar(m[i:], 5.0)` → `alargar(m[i:], 8.0, lo=120)`.
- Alvos: −15,7 LUFS, correlação 0,6, 150 Hz–2 kHz dentro de ±4 dB.

**S-D. Glitch** (l.263–265)
- Sub `0.9` → `0.5`.
- Buzz `0.10` → `0.18`, com `passa(out, lo=150, hi=2000)` e sementes diferentes em L e R.
- Alvos: centroide 130–150 Hz, −19,5 LUFS, lateral/meio −8 dB.

**S-E. Queima** (l.196 e l.270)
- No impacto da queima, `ruid * 0.7` → `0.3`.
- `brilho` `0.12` → `0.30`.
- Whoosh descorrelacionado em L e R.
- Alvos: centroide 850 Hz e correlação 0,74.

**S-F. Ar** (l.314): `ar_v * .25` → `.6`, mais `narr = narr + passa(narr, lo=9000)*1.0`. Alvo: 10–13 kHz dentro de ±3 dB da ref. No chiado, ruído independente em L e R (lateral/meio −13 dB).

---

*Arquivos auxiliares em `critica/r3/aux/`.*

**Scripts:**
- `quadros.py`: leitor memmap dos dois vídeos;
- `segmentos.py`;
- `nitidez.py`;
- `p1_leg.py`;
- `p13_selos.py`;
- `linhas_sobre.py`;
- `linhas_tarja.py`;
- `plexo_nos.py`;
- `revela.py`;
- `glitch.py`;
- `fogo.py`;
- `queima.py`;
- `google.py`;
- `audio_secoes.py`;
- `audio_voz.py`;
- `filtro_tv_prova.py`;
- `recorte.py`.

**Saídas:** `segmentos_ref_v4.txt`, `nitidez_largura_borda.txt`, `audio_secoes.txt`, `audio_voz.txt` e `filtro_tv_prova.txt`.

**Recortes 1:1 ou ampliados:**
- `arquivo_*`;
- `selo_*`;
- `legenda_*`;
- `tarja*`;
- `plexo_*`;
- `notas_*`;
- `logo_nascendo_*`;
- `logos_*`;
- `revelacao_logo_*`;
- `glitch_*`;
- `fogo_*`;
- `foto2_*`;
- `barras_*`;
- `fontes_arquivo_*`.
