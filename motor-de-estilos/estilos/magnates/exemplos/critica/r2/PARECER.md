# Parecer do crítico: réplica MagnatesMedia, 15 s (rodada 2)

*Réplica avaliada: `out/teste-15s-v2-com-som.mp4` (mix `som/mix.wav`). Referência: `51fWzJ-A5w4`, 0–16 s.*

*Critério ajustado durante a rodada por decisão do dono do projeto: a réplica não copia o vídeo, aprende a edição. Não penalizo conteúdo nem ordem de planos. Pergunto, para cada plano e transição, se ele pertence ao repertório do editor (`CATALOGO-DE-PLANOS.md`) e se está executado como o editor executa (gradação, textura, movimento, tipografia, duração e som). Uma escolha que o editor nunca faria conta como defeito.*

*Medidas a 1080p e 25 fps; "q" = quadro. As métricas por trecho usam o mesmo script (`pericia_doc.py`, 480×270) nos dois vídeos. Do glitch em diante a réplica está adiantada (Google → digitação: 9,96 → 9,00 s; resultados: 11,64 → 10,56 s; lente: 13,00 → 12,20 s), e os pares comparam o mesmo tipo de plano.*

---

## 1. Veredito

**REPROVADO para virar o padrão do vídeo longo. Semelhança de estilo: 6/10** (rodada 1: 5/10).

**O que subiu de nível:**
- Todos os planos e todas as transições da réplica pertencem ao repertório: preto, barras de TV, T01/T02 arquivo de TV, selos, queima, T25 fotos emolduradas, glitch de fatias com datamosh, T05 Google, T06 resultados inclinados, lente e T10 plexo com logos.
- Os movimentos agora são do editor, medidos quadro a quadro:
  - saída da lente: −1,29 / −2,98 / −7,70 °/q, contra −1,31 / −2,99 / −7,79 na ref;
  - push dos resultados: 1,0176 / 1,0168 / 1,0277 / 1,0468 / 1,0260, contra 1,0166 / 1,0279 / 1,0468 / 1,0256 na ref;
  - recuo do plexo: zoom 0,9925 → 0,9991 por quadro, contra 0,9945 → 0,9988 na ref.
- O esqueleto da queima e do glitch, a gradação média do arquivo e a luz do plexo batem.

**Por que reprova:**
1. Há escolhas que o editor nunca faria, e quem conhece o canal vê de primeira:
   - legenda do arquivo cor de malva (#9d758b);
   - selos lilases;
   - crédito em texto no canto;
   - riscos de glitch em mosaico de cor chapada;
   - fogo laranja com linhas de mapa e foto escurecida por dentro;
   - moldura cinza;
   - tarjas rosadas com halo;
   - plexo sem nós;
   - "Samsung" cortado na borda.
2. O som tem timbre de outro editor: voz com +8 a +10 dB em 2–4 kHz e nada acima de 12 kHz; cama sem o grave de 125 Hz (−13 dB); arquivo de TV com o filtro errado.
3. Como padrão de vídeo longo, o motor cobre 8 dos 25 tipos de plano e 3 das 29 transições. Não tem paleta por capítulo, cartão de capítulo nem tipografia condensada (ver §7).

**O que já bate e não deve mudar:**
- Curvas de câmera: lente (saída e recuo de zoom), push e rajadas dos resultados, recuo e deriva do plexo, Ken Burns do arquivo (0,03 e 0,17 %/q).
- Curva de entrada dos selos (46 → 63 → 73 → 84 → 89 %, sem overshoot).
- Quadros-chave da queima: q134 com a rampa #e73542 → #f87a44 → #fee05e → #fef66a e q136 branco puro.
- Pontos fixos do glitch: corte no q192, bloco branco opaco em y 0,55–1,0 no q190, duas faixas no q191, branco no q194.
- Digitação sem cursor, com as letras novas em fade.
- Luz média do plexo: luma 0,20, p95 0,71–0,74, centro 0,40.
- Loudness total: −11,6 LUFS, contra −11,5 na ref.

---

## 2. Repertório: cada plano e transição contra o catálogo

| Peça da réplica | Tipo no catálogo | Pertence? | Executada como o editor? |
|---|---|---|---|
| Preto, 2 q | abertura | sim | sim |
| Barras de TV, 9 q | abertura / família "estática de TV" | sim | em parte: a onda, a base e o grão estão errados (ponto 17) |
| Arquivo de palco, 2,6 s, 0,03 %/q | T01/T02, 1–4 s | sim | em parte: a grade média bate, mas está macia demais, e a legenda sai graduada |
| Crédito "Dev Jadiya · Wikimedia Commons" no canto | — | **não**: o editor usa o logo da emissora (T02) ou nada (T01) | defeito |
| Arquivo de plateia, 2,3 s, 0,17 %/q, com selos | T01 + selos da abertura | sim | em parte: os selos saem lilases, pequenos e com saída curta |
| Queima, 6 q | queima / light leak, 4–6 q | sim | em parte: q135 e q137–q139 (ponto 6) |
| 4 fotos de 0,56 s cada | T25 | sim | não no fogo nem na moldura (ponto 7) |
| Glitch, 12 q | fatias horizontais + datamosh | sim | tempo sim; riscos não (ponto 1) |
| Google, 1,08 s | T05, 0,4–2,2 s em rajada | sim | quase: textura fraca e cantos claros |
| Digitação, 1,56 s | T05 | sim | quase: fonte pesada demais e cinza |
| Resultados, 1,64 s | T06 inclinado com DoF | sim | quase: DoF raso demais |
| Lente, 2 q + chegada | abertura | sim | saída sim; chegada não (ponto 2) |
| Plexo com logos, 2,8 s | T10, 2–10 s | sim | câmera sim; nós, tarja e notas não |
| Narração entrando no corte para o Google | regra §1 do ESTILO | sim | sim: 7,98 s, corte em 7,92 s (ref 7,94 / 7,92) |
| Logo antes da palavra | regra §1 do ESTILO (0,1 a 0,5 s antes) | sim | Nvidia 1 q antes (ref 4 q), Intel 9 q, Samsung 11 q: ok, falta adiantar a Nvidia |

---

## 3. Tabela por beat

O veredito vale para a execução do tipo, não para a sequência.

| # | Beat | Veredito | Por quê (medido) |
|---|---|---|---|
| par_01 | Barras de TV | PRÓXIMO | Tem a sintonia lavada (q2–q4), a fase cinza com rasgo e a faixa invertida. A ondulação é um seno contínuo de ~3,5 ciclos com amplitude de 0,013–0,015 da largura; a ref tem 1 lombada localizada de 0,020. Base de 20 % cinza (luma 0,16, 38 % < 30/255), contra escura (0,12–0,15, 60–76 % < 30) na ref. Grão 2,0 contra 6,3. |
| par_02 | Arquivo, plano médio | PRÓXIMO (legenda DIFERENTE) | Luma 0,136 / p95 0,40, contra 0,151 / 0,37. Nitidez 222 contra 1.222 (5,5× mais macio). Legenda #9d758b contra #fcf5f6. Crédito em texto no lugar do bug. |
| par_03 | Arquivo, plano aberto + selos | PRÓXIMO | Saturação 0,487 contra 0,493 e grão 1,52 contra 1,44. Calor +4,2 contra −2,7 e nitidez 653 contra 1.562. Selo lilás (#a496d2) com anel #1447ee, contra #dce5ec e #5399d9. Diâmetro 0,048/0,055 da largura contra 0,060/0,079. |
| par_04 | Queima | PRÓXIMO | q134 bate cor a cor. No q135 a borda do vazamento está a −10° da vertical (ref +27°) e o lado esquerdo volta ao escuro (#39201b em x 0,5, contra #d15f7b). |
| par_05 | Foto 1 | DIFERENTE | Fogo com matiz de +19° (ref +4°), rachaduras amarelas contínuas em forma de contorno de mapa e poça amarela no pé. Moldura #808080 contra #e4c8c9. Foto escurecida por dentro (base/topo 0,15). |
| par_06 | Foto 2 | DIFERENTE | Os mesmos problemas da foto 1, com fundo lateral #090403 contra #191516. |
| par_07 | Foto 3 (retrato) | PRÓXIMO | A largura de 0,62 (ref 0,61) e o retrato vazando estão certos; o fogo é o mesmo da foto 1. |
| par_08 | Glitch | DIFERENTE | Riscos chapados em mosaico de 40 px cobrindo 26–39 % do quadro, contra 6–12 % de riscos borrados que saem da própria imagem. A página por baixo tem luma 0,17–0,21, contra 0,22–0,27 numa faixa cinza borrada. |
| par_09 | Google, início | PRÓXIMO | Agora começa desfocado. Nitidez no 1º quadro: 497 contra 249. Cantos #070707 contra #020202. |
| par_10 | Google, fim do zoom | PRÓXIMO | Mãozinha certa. Scanlines de 1,2–1,5 níveis contra 5,2 na ref. Ancoragem e barra saindo do quadro: não se aplica mais. |
| par_11 | Digitação, meio | PRÓXIMO | Sem cursor, com fade e ~1,5 caractere por quadro. Fonte pesada: traço/altura 0,30 contra 0,19. Cor #cfcfcf contra #eeeeee. |
| par_12 | Digitação, fim | PRÓXIMO | Contraste dos botões 76–78 contra 118–119; borda do logo 13–14 px contra 8–9 px. |
| par_13 | Resultados | PRÓXIMO | Topo e base a 23–49 % da nitidez do centro, contra 3,5–7 % na ref (a faixa de foco está larga demais). |
| par_14 | Lente, chegada | PRÓXIMO no movimento, DIFERENTE na imagem | A nota chega como um cartão verde chapado: #5b685b com luma 0,388, contra #4d544a e 0,316. Sem franja cromática (\|R−B\| nas bordas: 3, contra 9–24). Tem 10–31 % de pixels pretos (< 20/255); a ref tem 0 %, é névoa leitosa. |
| par_15 | 1º logo | DIFERENTE | Uma nota de 0,21 da largura tapa o nascimento. O logo nasce nítido e parado (nitidez 245 → 64–112); na ref nasce muito borrado (6 → 26) e desce 0,26 da altura em 10 q. |
| par_16 | Dois logos | DIFERENTE | Tarja #cc777a com saturação 0,37, contra #c23c3f e 0,55; halo rosa no texto. A ref tem 121–205 nós redondos claros; a réplica, 20–34. |
| par_17 | Três logos | DIFERENTE | Os mesmos problemas do par_16, e "Samsung" sai pela borda direita. |
| tira | Barras → arquivo | PRÓXIMO | Sintonia, fase cinza e rasgo presentes; falta o moiré diagonal nos q2–q4. |
| tira | Queima | PRÓXIMO | q137 em #cb4d59 (luma 0,43), contra #fde7e8 pastel (0,64). q139 cáqui (#e0cfac), contra amarelo #fef057. |
| tira | Glitch | PRÓXIMO no tempo, DIFERENTE nos riscos | O q197 sai limpo (luma 0,093); na ref é um borrão cinza horizontal (0,227). |
| tira | Rolagem dos resultados | PRÓXIMO | Push idêntico e 2 rajadas (6 e 9 q). Pico de 0,120 da altura por quadro, contra 0,126–0,159. Pausa entre rajadas de 11 q, contra 6. |
| tira | Lente | PRÓXIMO | A saída é idêntica. O contra-giro soma −15° em 5 q e para; na ref soma −53° ao longo de 25 q. |
| tira | Revelação do logo | DIFERENTE | A tarja chega a 85 % da área em 2 q (ref: 8–10 q). Logo nítido desde o nascimento. |

---

## 4. Os 20 pontos da rodada 1

| # | Ponto | Status | Prova |
|---|---|---|---|
| 1 | Glitch | MELHOROU MAS NÃO BATE | **Bate:** corte no q192, bloco branco em y 0,55–1,00 no q190 (ref 0,51–0,99), duas faixas no q191, 98 % branco no q194 e brancos opacos (#ffffff) acima da vinheta. **Não bate:** cobertura de cor nos quadros de risco (q192/193/196) de 27,8 / 39,3 / 25,5 %, contra 6,3 / 9,6 / 11,7 %; riscos chapados com mosaico de 40 px; gy/gx de 19 contra 5–15 (falta o borrão da imagem); q197 limpo (0,093) contra borrão cinza (0,227). A ordem exata dos quadros não se aplica mais; o vocabulário, sim. |
| 2 | Lente | MELHOROU MAS NÃO BATE | **Saída igual:** −1,29 / −2,98 / −7,70 °/q, zoom 0,980 / 0,951 / 0,926 e redemoinho no último quadro. **Recuo de zoom igual:** 0,625 → 0,896 → 0,826 → 0,912 → 0,927 → 0,941 …; foco de 13 para 333 em 7 q (ref: 3 para 255 em 10 q). **Não bate:** contra-giro −3,4 / −6,1 / −1,0 / −4,4 / −0,3 e depois 0 (ref −4,7 / −13,2 / −7,1 / −5,7 / −4,0 / −3,6 / −3,1 / −3,0 / −2,2 / −1,6 / −1,2 / −0,95 / … / −0,04, total −53° até o q351); nota de chegada mais clara, sem franja e com vazios pretos (ver par_14). |
| 3 | Plexo: luz e névoa | MELHOROU MAS NÃO BATE | **Bate:** luma 0,201 / 0,201 (ref 0,201 / 0,195), p95 0,712 / 0,737 (0,716 / 0,722), centro 0,398 / 0,401 (0,379 / 0,393), borda 0,112 / 0,114 (0,101 / 0,094). **Não bate:** nós redondos claros (detector DoG, 10–250 px²): 20 / 29 / 34 / 33 contra 121 / 179 / 205 / 205, com diâmetro mediano de 6 px contra 8–10. O desfoque global de 2,4 px apaga os nós de 5 px, e as linhas saem dobradas (`aux/plexo_crop100_ref380_esq_rep360_dir.jpg`). |
| 4 | Dinheiro caindo | MELHOROU MAS NÃO BATE | **Bate:** 2 a 6 notas visíveis, em 3 profundidades. **Não bate:** a nota de primeiro plano chega a 0,16–0,21 da largura (ref ≤ 0,107–0,13); notas chapadas, sem dobra nem brilho; várias caem de perfil, como faixas verticais (par_17). |
| 5 | Tarjas | MELHOROU MAS NÃO BATE | **Bate:** altura do texto (Intel 80 px, Nvidia 97 com i/d; ref 89–121 com descendentes). **Não bate:** tarja de 88–92 px (ref 99–110); núcleo #cc777a–#d77f81 com saturação 0,37 (ref #bc3336–#c95356, 0,49–0,58); área vermelha de 18–22 mil px contra 30 mil; revelação de 2 q contra 8–10; halo rosa de bloom; "Samsung" cortado em x > 1. Sincronia: Intel e Samsung ok, Nvidia só 1 q antes da palavra. |
| 6 | Queima | MELHOROU MAS NÃO BATE | **Bate:** começa no q134, q134 cor a cor, q136 #ffffff. **Não bate:** q135 com borda a −10° (ref +27°) e o lado esquerdo escuro (x 0,5 #39201b contra #d15f7b); q137 #ee6b79 / #cb4d59 / #eb7280 contra #f8cbcd / #fde7e8 / #fee0e2; q138 saturado demais (#b24d54 contra #f0bbbd); q139 #b7a57f / #e0cfac contra #fcd0a3 / #fef697; imagem borrada por baixo (nitidez 38–64 contra 92–301). |
| 7 | Fogo e molduras | MELHOROU MAS NÃO BATE | **Bate:** larguras 0,69 / 0,71 / 0,62 / 0,75 (ref 0,69 / 0,71 / 0,61 / 0,74), com o retrato vazando; 11–26 % de buracos pretos (ref 15–26 %). **Não bate:** matiz da faixa y > 0,85 de +12 a +19° (ref +4 a +7°); a chama não sobe (faixa y 0,78–0,86 com 0 % de pixels V > 0,8, contra 5–19 %); pé laranja #7a2d09–#8c4b0f contra #72110b–#7c1c0f; rachaduras amarelas em linhas contínuas de mapa (`aux/fogo_q145_ref_cima_rep_baixo.jpg`). |
| 8 | Gradação do arquivo | MELHOROU MAS NÃO BATE | **Bate:** plano médio com luma 0,136 (ref 0,151) e p95 0,40 (0,37); plano aberto com saturação 0,487 (0,493) e grão 1,52 (1,44). **Passou do ponto:** nitidez no centro 222 contra 1.222 no médio e 653 contra 1.562 no aberto (confirmado quadro a quadro: 203–245 contra 1.171–1.303); calor do aberto +4,2 contra −2,7 (era −13,7). **Não bate:** p5 do médio 0,008 contra 0,027; tinta do aberto 4,6 contra 9,5. |
| 9 | Scanlines do arquivo | MELHOROU MAS NÃO BATE | Passo de 4,95 px nos dois planos, igual à ref. Amplitude (mesmo estimador) 3,6–5,4 contra 5,8–8,4, cerca de 0,65×. |
| 10 | Arquivo era foto parada | MELHOROU MAS NÃO BATE | **Vídeo resolvido:** sequências de 72 e 66 quadros, mad 0,007 / 0,016. **Bug não resolvido:** crédito em texto Inter de 2 linhas e 0,17 da largura, que sai #3c2830 depois da gradação, contra emblema de 0,06 da largura a cerca de 40 % de branco (#656465). Uma placa de texto no canto é escolha que o editor nunca faz. |
| 11 | Legendas | MELHOROU MAS NÃO BATE, com regressão | **Bate:** tamanho (22 px de avanço por caractere contra 22,8), peso Regular (traço de 3–4 px), legenda desde o 1º quadro e troca em 1,44 s (ref 1,52). **Regressão:** cor #9d758b contra #fcf5f6 (`aux/legenda_ref_cima_rep_baixo_q30.jpg`); a legenda é desenhada dentro do plano e passa pela gradação (tinta [1,08 0,9 0,97], teto 0,6, gama 1,35). O ajuste da 2ª fala sobre o plano aberto não se aplica mais: o corte em 3,08 s cai 0,03 s depois do fim da pergunta, que é a regra. |
| 12 | Textura de monitor | MELHOROU MAS NÃO BATE | O passo agora cresce com o zoom: 6,52 → 6,92 → 8,91 px, contra 6,38 → 6,82 → 9,28. Amplitude 1,2–2,0 contra 3,5–5,7 níveis, cerca de 0,35×. |
| 13 | Abertura do Google | MELHOROU MAS NÃO BATE | **Bate:** começa desfocado; zoom liso (1,0105 → 1,0125 → 1,0012, sem alternância); fundo da página #16181b–#17181c; mãozinha. **Não bate:** o rack começa em 497 e chega a cerca de 1.000 em 9 q (ref: 249 e 17 q); cantos #070707 contra #020202 (luma da borda 0,048 contra 0,034). Âncora do zoom e barra saindo pela direita: não se aplica mais. |
| 14 | DoF no close da busca | MELHOROU MAS NÃO BATE | Nitidez do logo em relação ao texto: 29–31 % contra 36–45 %. Borda do logo (mesmo estimador): 13–14 px contra 8–9 px. Contraste dos botões 76–78 contra 118–119; botões com metade do tamanho. |
| 15 | Digitação | RESOLVIDO | Sem cursor; os 1–2 últimos caracteres entram em fade com borrão horizontal; cerca de 1,5 caractere por quadro (`aux/digitacao_ref258-261_esq_rep230-233_dir.jpg`). |
| 16 | Câmera e revelação no plexo | MELHOROU MAS NÃO BATE | **Câmera resolvida:** zoom 0,9925 / 0,9940 / 0,9957 / … / 0,9991, contra 0,9945 / 0,9958 / 0,9964 / … / 0,9988; pan −0,0023 → −0,0007, contra −0,0026 → −0,0006. **Logo não resolvido:** nasce nítido e no lugar (ver par_15). Posição exata e inclinação da fileira: não se aplica mais. |
| 17 | Barras de TV | MELHOROU MAS NÃO BATE | **Bate:** fase de sintonia, risco diagonal no q4, fase cinza com rasgo e faixa invertida. **Não bate:** onda, base e grão (ver par_01). O grão regrediu de 3,07 (v1) para 2,0 (ref 6,3); o ruído da v2 é de 1 px, e o da ref é grosso, de 3–4 px, com cor. Falta o moiré diagonal. |
| 18 | Selos | MELHOROU MAS NÃO BATE | **Bate:** entrada ease-out sem halo; atraso relativo ao corte de +4 q e +14 q, igual à ref. **Não bate:** cor e diâmetro (ver par_03); anel branco por fora do azul (no código: branco r 0,40, azul 0,335, branco 0,265); saída nos q129–q132 (4 q, só 2 q antes da queima), contra fade nos q118–q128 (10 q, 6 q limpos antes da queima). Ordem direita/esquerda: não se aplica mais. |
| 19 | Resultados | MELHOROU MAS NÃO BATE | Push igual e 2 rajadas de 6 e 9 q emendando na lente (ver tira da rolagem). **Não bate:** pico das rajadas, DoF (ver par_13) e pausa entre rajadas. **Menor:** a inclinação da página está espelhada (o lado que fica perto é o direito, na ref é o esquerdo; giro na rajada −1,1 a −1,5 °/q contra +1,3 a +1,7). |
| 20 | Grão e pretos | MELHOROU MAS NÃO BATE | **Bate:** grão do Google 0,94 contra 1,57 e pretos neutros. **Não bate:** p1 da digitação 21 contra 7; p1 dos resultados 20 contra 11; cantos do Google #070707 contra #020202; grão do plexo 2,14–2,22 contra 1,26–1,31. |

**Placar:** 1 resolvido, 19 melhoraram mas não batem, 0 sem progresso. Partes que eram só cópia de sequência e não se aplicam mais: a ordem dos quadros do glitch (1), a 2ª fala sobre o plano aberto (11), a âncora do Google (13), a posição do 1º logo e a inclinação da fileira (16) e a ordem dos selos (18).

---

## 5. Defeitos novos ou não apontados na rodada 1

1. **Sobreposições dentro da gradação (regressão da v2).** Legenda, crédito, selos, tarjas e nomes passam pelo acabamento do plano.
   - Resultado: legenda #9d758b, crédito #3c2830, selo #a496d2 / #1447ee e, no plexo (saturação 0,55 e bloom 0,45), tarja rosada com halo.
   - Na ref essas camadas ficam brancas e saturadas, com só as scanlines e o grão por cima.
2. **Arquivo macio demais.** O desfoque de 1,5 px deixou a nitidez 2–5,5× abaixo da ref (ponto 8).
3. **Calor do plano aberto passou do ponto:** de −13,7 foi para +4,2 (ref −2,7).
4. **Foto escurecida por dentro.** A "luz da brasa" (`fogo = smoothstep(.55, 0., vUv.y)`) avermelha e escurece o pé de cada foto: base/topo de 0,15 a 0,69, contra 0,84 a 2,39 na ref. O editor ilumina a foto por igual e põe o fogo na frente.
5. **Moldura cinza e fundo preto:** borda #727272–#808080 contra #e1c5c6–#e4c8c9; concreto #080403 contra #181516–#1a1617. É a vinheta de 0,85 com raio 0,62 aplicada por cima da moldura.
6. **Rachaduras do fogo em linhas contínuas** que parecem contorno de mapa, e poça amarela no pé (termo `smoothstep(.13, 0., y)*.30`).
7. **Mosaico de 40 px nos riscos do glitch** (termo `floor(uv.x*res.x/40.)`).
8. **"Samsung" cortado pela borda direita.** O editor mantém todos os rótulos dentro de x ≤ 0,95.
9. **Nota gigante tapando o 1º logo** (0,21 da largura entre x 0,0 e 0,45 nos q307–q312).
10. **Grão das barras regrediu**, de 3,07 para 2,0 (ref 6,3).
11. **Peso da fonte digitada** (não apontado na r1; já estava na v1): traço/altura 0,30 (Montserrat 900) contra 0,19 (cerca de 700), e cor #cfcfcf contra #eeeeee.
12. **Plexo com dinâmica de voz larga demais:** faixa de loudness p10–p95 de 9,6 dB contra 4,6 (ver §6).

---

## 6. Som (medido)

Ferramentas: pyloudnorm, librosa e numpy, por trecho equivalente. Scripts em `aux/audio_secoes.py`. Bandas = fração da energia do trecho.

| Trecho (ref / réplica) | LUFS ref / rép | O que difere |
|---|---|---|
| Chiado (0,08–0,44) | −32,0 / −31,5 | Nível certo. Falta corpo: 20–500 Hz de −8 a −14 dB relativos (ref −6 a −11; rép −17 a −20). Lateral/meio −17,4 contra −13,2. |
| Fala de arquivo (0,44–2,8 / 3,0) | −13,0 / −13,2 | Nível certo (cerca de 3 dB abaixo da narração, como na ref). **Timbre errado:** em relação ao pico, +15 a +20 dB em 0,8–1,25 kHz e +12 a +18 dB em 2–6,3 kHz; −10 dB em 100 Hz. A ref cai cerca de −12 dB/oitava acima de 630 Hz (rolloff energético de 725 Hz contra 2.727 Hz). O filtro atual é um passa-faixa de 200–4.500 Hz de 8ª ordem. |
| Queima (5,3–5,8) | −15,9 / −12,1 | Continua abafada: centroide 189 Hz contra 866; 2–16 kHz de −5 a −10 dB; estéreo estreito (lateral/meio −16,3 contra −8,2); +3,8 dB alta demais. |
| Fotos (5,8–7,44) | −15,7 / −18,5 | Espectro dentro de ±6 dB por banda e estéreo aberto. Ainda 2,8 dB baixa e mais estreita (correlação L/R 0,82 contra 0,60). |
| Glitch (7,44–7,96) | −19,5 / −19,2 | A ref é uma queda de sub (centroide 136 Hz; 20–60 Hz a −1,7 dB). A réplica é ruído médio (centroide 678 Hz; sub −14,2 dB; 500 Hz–6 kHz de +6 a +10 dB). |
| Narração Google, digitação e resultados | −9,7 / −9,8 e −10,6 / −12,6 | Ataques graves: 20 em 5,1 s contra 16 em 5 s (resolvido). **Timbre:** 125 Hz a −12,9 dB, 2–4 kHz de +8,5 a +10,5 dB, 12,5 kHz a −9,5 dB. Centroide mediano 3.320 Hz contra 1.792. |
| Lente | −11,4 / −12,5 | Já não passa por cima da voz. Whoosh sem ar: 8 kHz a −8,2 dB, 3–4 kHz de +12 a +16 dB, sub +6 dB. |
| Plexo | −12,0 / −9,2 | 2,8 dB quente demais. "NVIDIA" chega a −6,4 LUFS momentâneo; "Apple" na ref, a −10. Faixa de loudness 9,6 dB contra 4,6. 2 kHz a +11,7 dB e 12,5 kHz a −12,8 dB. |

**O que ainda soa como outro editor, em ordem:**
1. **A voz da narração** é brilhante e "de TTS": +8 a +12 dB em 2–4 kHz, nada acima de 12 kHz (no stem da voz, 12,5 kHz fica 42 dB abaixo, porque o TTS sai a 24 kHz) e dinâmica larga. A ref é mais quente, tem ar e fica estável (faixa de 4,6 dB).
2. **A cama não tem o bumbo e o baixo de 100–160 Hz,** que são a banda dominante da ref sob a narração (−13 dB).
3. **O arquivo de TV** soa como telefone (pico de médios), e não como TV abafada.
4. **Queima e glitch** estão com a cor trocada: a queima precisa de agudo, o glitch de sub.

**Resolvido desde a rodada 1:**
- equilíbrio arquivo × narração;
- nível do chiado;
- cama sob as fotos aberta em estéreo;
- contagem de ataques graves;
- lente abaixo da voz.

O "buraco antes da queima" não se aplica mais: era específico da sequência da ref.

---

## 7. O que a réplica ensina sobre o estilo

### 7.1 Regras já capturadas no motor e reutilizáveis em qualquer tema
- **Arquitetura:** `roteiro.json` declara planos, transições, vozes e sons, e o `renderAt(t)` é determinístico. Trocar de tema é trocar os dados. Isso vale para o vídeo longo.
- **Acabamento por plano**, no shader `finalizar`, com os parâmetros grão, linhas + período, vinheta, aberração cromática, saturação, tinta, preto / teto / gama, desfoque e bloom.
  - A regra "scanlines por plano, não globais" já está nos dados: 4,94 px no arquivo, 13,6 nas fotos, 18,9 no plexo.
  - Falta a camada de capítulo (ver 7.3).
- **Profundidade de campo real** (disco de 64 amostras, com aberração cromática), aplicável a qualquer plano 3D: resultados inclinados, plexo e páginas.
- **Movimentos medidos e parametrizados:**
  - Ken Burns por `zoomPorQuadro`;
  - curva de entrada dos selos;
  - rolagem em rajadas (`rajadas: [início, px, quadros]`);
  - zoom do Google (`zoomTotal`);
  - `caracteresPorQuadro` da digitação;
  - recuo com freio exponencial do plexo (tabelas `RECUO` e `GIRO`), reaproveitável como preset de "chegada com recuo".
- **Tipos de plano** com entradas genéricas: `arquivo` (qualquer vídeo, legendas, selos), `moldura_fogo` (qualquer lista de fotos), `google_home` / `busca_digitando` / `resultados` (qualquer texto) e `plexo_logos` (qualquer lista de logos).
- **Som:**
  - master a −11,6 LUFS;
  - trilha em Sol menor a 126 BPM com sidechain;
  - geradores de whoosh, impacto, pop, teclado e glitch;
  - filtro de TV;
  - eventos declarados no roteiro.

### 7.2 Regras que ainda dependem de ajuste à mão, plano a plano
- **Sincronia com a fala.** Todos os instantes (logos, selos, legendas, sons) são digitados à mão, e o motor não lê `som/palavras_bruto.json`. As regras "logo 0,1–0,5 s antes da palavra", "narração entra no corte" e "grifo 0,4 s antes" precisam virar código: evento = palavra − deslocamento.
- **Gradação calibrada por clipe.** Cada clipe tem números diferentes, como saturação 1,45 com teto 0,6, gama 1,35 e tinta [1,08 0,9 0,97] no p03, e outros no p04, para chegar aos alvos da ref. Falta uma normalização automática por tipo de plano: alvos de luma, p5, p95, saturação e calor, e o motor ajusta o clipe.
- **Transições como cópia de uma só instância.** `queima`, `glitch` e `lente` estão roteirizadas quadro a quadro (k = −6 … +5) com cores fixas. Não têm parâmetro de duração nem de paleta, e o vídeo longo pede queima dourada no mini break e túnel vermelho no cap. 1.
- **Sobreposições sem camada própria.** Legenda, selo, tarja, bug e rótulos moram dentro do plano e herdam a gradação. Falta uma regra geral: camada de sobreposição depois do `finalizar`, recebendo só scanlines e grão.
- **Composição à mão:** `logoY`, `tarjaY`, `DESCE`, molduras por foto e foco por foto. Funciona, mas cada vídeo exige ajuste. Faltam regras de layout automáticas, como "rótulos dentro de x 0,05–0,95, largura do texto limitada ao vão".

### 7.3 Regras do editor que a réplica ainda não exercita (e o motor não tem)
- **Paleta por capítulo** (§0 do catálogo), o parâmetro principal do motor segundo o próprio catálogo. Hoje `DOC.acabamento` está vazio e não existe o conceito de capítulo. Presets mínimos:
  - Prólogo: carvão + vermelho #F30100;
  - C1: duotone vermelho #3A0505–#CF0102 + amarelo #FDE600;
  - C4: carvão #151515 + verde #28D74B;
  - C8: duotone #D0201A / #2A3BFF com flash branco de 1 q;
  - C9: lavanda #E9E2EE + estouro branco.
- **Viradas de capítulo:**
  - T22, o cartão de capítulo:
    - preto de 1–5 s;
    - logo desfocado → nítido em ≈25 q, deslizando cerca de 3 px/q com 2–3 ecos a 30–50 %;
    - caixa "CHAPTER N" #EC1426 em x 0,27–0,75 / y 0,344–0,545, com texto de 108 px;
    - faixa de subtítulo crescendo do centro em 10 q;
    - subida com giro de −3° → 0° em 25 q;
    - fade a preto de cerca de 1 s.
  - O fade a preto e a mancha de tinta preta.
  - A cartela musical de 15–20 s sem narração.
- **O card vermelho:**
  - T07: recorte P&B (pretos < 8 %, brancos > 92 %) sobre campo #CF0102–#DC0000 com textura LED;
  - caixa de citação vermelha, girada −3°, com texto amarelo #FFF407 condensado de 96 px, letra a letra;
  - painel de luz branca varrendo a 30° em 6–8 q.
- **Tipografia cinética condensada (T08, Bebas/Anton),** o recurso de ênfase mais frequente: frase-título com 0,106 da altura, número empilhado vermelho #FD0100 com 0,32 da altura, data gigante e palavra trocada pela seleção ciano.
- **T04, matéria com marca-texto crescendo da esquerda para a direita, e o grifo azul do nome cerca de 0,4 s antes de ele ser dito.** É o que vem logo depois deste teste na própria abertura (16–20 s).
- **Outros tipos de plano:** T12 mapas, T14 sequência 2.5D longa (15–87 s, a regra de segurar a montagem na explicação), T11 ícone 3D neon, T13 gráfico, T16 CRT com anotação amarela e T21 montagem de logos.
- **Outras transições:** flash branco isolado de 1 q (53 no vídeo), túnel radial de 2–5 q, zoom-through, estouro branco de 5–8 q, whip, papel rasgado, íris e dissolve.
- **Ritmo por tipo de frase:**
  - 1 corte por item enumerado, de 0,3–0,8 s;
  - rajada de buscas na pergunta;
  - 2 s de silêncio com manchetes depois do gancho;
  - mini break, patrocínio e tela final.

---

## 8. Consertos, por prioridade, com receita

**P1. Camada de sobreposição acima da gradação.**
- O que muda: legenda, bug, selos, tarjas, nomes e logos do plexo saem do plano e são desenhados depois de `finalizar`, recebendo só `linhas` e `grao`.
- Alvos:
  - legenda #f0f0f0–#fcf5f6 (hoje #9d758b);
  - selo com branco #dce5ec e anel #5399d9 (hoje #a496d2 / #1447ee);
  - tarja com núcleo #c23c3f e saturação ≥ 0,5 (hoje #cc777a, 0,37).

**P2. Plexo.**
- Acabamento: `saturacao` 0,55 → 1,0, dessaturando só a rede; `bloom` 0,45 → 0,15; `limiar` 0,5 → 0,85; `desfoque` 2,4 → 0,8.
- Nós: sprites de 8–12 px com núcleo #ffffff e halo de 2× a 35 %, de 150 a 200 visíveis por quadro. Hoje são 20–34; a ref tem 121–205.
- Tarja: altura 98 → 104 px; revelação em 8 q (área 10 / 30 / 50 / 65 / 80 / 90 / 97 / 100 %).
- Rótulos dentro de x ≤ 0,95: limitar a largura ao vão entre logos (centros 0,25 / 0,55 / 0,84).
- Grão do plexo −40 % (2,2 → 1,3).

**P3. Glitch (shader `riscos`).**
- Cor do risco = a própria textura esticada: amostrar `texture2D(t, vec2(x0 + .15, uv.y))` e misturar a paleta a no máximo 35 %.
- Tirar o termo `floor(uv.x*res.x/40.)`.
- Densidade 0,62 / 0,78 → 0,15 / 0,20, para a cobertura de cor ficar entre 6 e 12 %.
- k = 0, +1 e +4: faixa de borrão cinza (#6e6e6e–#9a9a9a, 25–35 % da altura, sobre o logo), levando a luma a 0,22–0,27.
- k = +5: borrão horizontal de 60–120 px, com ganho até luma 0,227 e o logo dobrado 1–2 px.

**P4. Fogo e moldura das fotos.**
- Tirar o escurecimento interno da foto: mistura `fogo*.75` → 0.
- Vinheta da cena 0,85 → 0,45, só no fundo. Alvos: borda da moldura #e2c6c6 e concreto #191516.
- Chama subindo até y 0,76, com 5–19 % de pixels V > 0,8 na faixa 0,78–0,86.
- Base com matiz +4° (#79150b): tirar a poça `smoothstep(.13, 0., y)*.30`.
- Rachaduras viram faíscas pontuais de 3–15 px, cobrindo 1–3 % da faixa.

**P5. Arquivo.**
- `desfoque` 1,5 → 0,6. Alvo de nitidez no centro, a 480×270: cerca de 1.200 no médio e 1.550 no aberto.
- `linhas` 0,24 → 0,36 (amplitude ×1,5).
- Plano aberto: tinta [1,0 0,88 1,12] → [1,0 0,84 1,20]. Alvo: calor −2,7 e tinta +9,5; conferir pela métrica.
- Vinheta aplicada antes do `preto`, para p5 chegar a 0,027 (hoje 0,008).
- Bug: tirar o crédito em texto do quadro, levando-o à descrição se a licença permitir. Se ficar algum bug, que seja um emblema único de 0,06 da largura a cerca de 40 % de branco, em x 0,88–0,94 e y 0,87–0,95.

**P6. Queima.**
- k = −1:
  - borda em `e = mix(.74, .45, uv.y)`, para a borda ficar a +27° da vertical;
  - resíduo da rampa a 35 % em x < 0,6 (alvo #d15f7b em x 0,5).
- k = +1: `mix(B, vec3(1., .91, .91), .75)`, com o vermelho #fe6566 só em x > 0,85.
- k = +2: `mix(B, #f0bbbd, .6)`.
- k = +3: aditivo amarelo `vec3(1., .94, .34)` (alvos #fef057 à direita e #8b1d1f em x 0,1).

**P7. Chegada da lente.**
- Estender `GIRO` para 25 valores: −4,7, −13,2, −7,1, −5,7, −4,0, −3,6, −3,1, −3,0, −2,2, −1,6, −1,2, −0,95, −0,76, −0,61, −0,50, −0,43, −0,35, −0,29, −0,24, −0,18, −0,16, −0,13, −0,10, −0,08, −0,04 °/q.
- Nota de chegada em #4d544a, luma 0,316, com aberração cromática ×4 (ca 0,002 → 0,008) nos q0–q3.
- Fundo de névoa #3a3c39: nenhum pixel abaixo de 20/255 nos 3 primeiros quadros.

**P8. Logos do plexo.**
- Nascem com desfoque de cerca de 20 px, que cai a 0 em 10 q, entrando pela borda de cima e descendo 0,26 da altura.
- A Nvidia nasce 3 q mais cedo (4 q antes da palavra).
- Nenhuma nota maior que 0,10 da largura sobre o logo nos q0–q8 do nascimento.

**P9. Barras de TV.**
- Uma lombada gaussiana (σ = 8 % da altura, centro y 0,30, deslocamento 0,02 da largura) mais jitter de linha de 1–3 px, no lugar do seno de 3,5 ciclos.
- Base de 20 %: preto com 60–76 % abaixo de 30/255 e riscos horizontais esparsos amarelo e azul.
- Ruído gerado a 1/3 da resolução e esticado 3:1, com alvo de grão 6,3 (hoje 2,0).
- Moiré diagonal a 30–35° nos q2–q4.

**P10. Notas.**
- Primeiro plano com no máximo 0,13 da largura (hoje 0,21).
- Giro em y menor que 60° (nada de nota de perfil).
- Dobra e realce #e8efe4 em 10–20 % da superfície.
- Manter de 5 a 7 visíveis.

**P11. Google e busca.**
- Amplitude da textura ×2,8 (alvo 3,5–5,5 níveis).
- Cantos #020202 (borda 0,034).
- Rack inicial: 250 → cerca de 1.000 em 17 q.
- Close: raio fora do plano ×0,6 (borda do logo 8 px) e botões com contraste 118.
- Fonte digitada: peso 900 → 700 (traço/altura 0,19) e cor #eeeeee.
- p1 da digitação 21 → 7 e dos resultados 20 → 11 (`preto` −0,05).

**P12. Resultados.**
- Rajada com perfil de 0,02 / 0,06 / 0,15 / 0,16 / 0,12 / 0,07 / 0,03 da altura por quadro.
- Faixa de foco de ±12 % da altura (topo e base a 4–7 % da nitidez do centro).
- Pausa entre rajadas 11 → 6 q.

**P13. Selos.**
- Diâmetro 0,060 / 0,079 da largura.
- Anel azul ocupando r 0,80–1,0, sem branco por fora, só um halo de 3–4 px.
- Fade de saída de 10 q, terminando 6 q antes da transição.

**S1. Voz da narração.**
- Sino de −8 dB em 3 kHz (Q 0,9) e +3 dB em 150–250 Hz.
- Excitador ou prateleira de +8 dB acima de 10 kHz.
- Compressão até a faixa p10–p95 ficar ≤ 5 dB no plexo, e −2,5 dB nesse trecho (alvo −12 LUFS; "NVIDIA" em −10).

**S2. Cama.** +12 dB em 100–160 Hz (bumbo e baixo) sob a narração, e +8 dB de ar em 12,5 kHz.

**S3. Áudio de TV (`som_de_tv`).** Trocar o passa-faixa de 200–4.500 Hz (8ª ordem) por passa-alta em 120 Hz + passa-baixa em 1,2 kHz (4ª ordem), e somar +5 dB em 100–160 Hz.

**S4. Queima.** Whoosh com +8 a +10 dB em 2–16 kHz, −4 dB no total (alvo −15,9 LUFS) e lateral/meio −8 dB.

**S5. Glitch.** +12 dB em 20–60 Hz e −10 dB em 500 Hz–6 kHz (alvo de centroide cerca de 150 Hz).

**S6. Chiado e fotos.**
- Chiado: camada de 50–800 Hz (+9 a +14 dB relativos), mantendo −32 LUFS.
- Fotos: +2,8 dB e correlação L/R 0,82 → 0,60.

---

*Arquivos auxiliares em `critica/r2/aux/`:*
- *recortes de comparação (`*.jpg`);*
- *métricas por trecho de ref, v1 e v2 (`segmentos_ref_v1_v2.csv`);*
- *leitor de quadros (`quadros.py`);*
- *medidor de scanlines (`scan.py`);*
- *análise de áudio por trecho (`audio_secoes.py`).*
