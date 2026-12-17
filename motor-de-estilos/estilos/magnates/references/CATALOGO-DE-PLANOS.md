# Catálogo de planos, tratamentos e transições
**Vídeo:** "The Secret Chinese Company That Owns Everything" (MagnatesMedia, `51fWzJ-A5w4`), 78:46, 25 fps
**Objetivo:** servir de especificação para replicar o estilo de edição num motor em código (three.js).
**Base:** as 63 pranchas de `pranchas/` (todas vistas, #1 a #1871), os quadros a/m/z de `planos/`, `cortes.json`, a transcrição e quadros extraídos do vídeo-fonte para medir.

## Convenções
- **Posições:** frações do quadro. x conta da esquerda e y conta do topo. "px" quer dizer pixels a 1920×1080.
- **q** é um quadro (40 ms). Exemplos no formato `#n mm:ss`, com o número do segmento do `cortes.json`.
- **z / x / y** são os valores do rótulo da prancha: zoom acumulado no plano e deslocamento acumulado.
- **Medidas e estimativas:**
  - Cor em hex sem "≈" foi **medida** (mediana dos pixels) num quadro do vídeo.
  - "≈" marca valor **estimado** a olho na prancha.
- **Ressalva do detector:** os 1 871 segmentos incluem 625 trechos de ≤0,16 s, que são quadros de transição. Sobram **1 246 planos reais**.
  - Planos de mais de 10 s quase sempre são **sequências de motion fundidas**, porque o detector não separa dissolve, zoom-through nem câmera contínua em cena 2.5D.
  - Nesses planos, z e pan representam a viagem inteira, não um único movimento.
- **Frequência:** conta as ocorrências anotadas em cada capítulo durante a revisão das pranchas. É um piso, porque um bloco fundido conta 1.
  - Siglas: Pró = prólogo, C1…C9 = capítulos, MB = mini break, Pat = patrocínio.

---

## 0 · Mapa visual por trecho (a "paleta-capítulo")
Cada capítulo troca o tratamento-base. Os tipos de plano se repetem, mas com a cor e o fundo do capítulo. Este é o principal parâmetro do motor.

| Trecho | Planos (#) | Fundo-base | Cores de destaque | Tratamento que define o trecho |
|---|---|---|---|---|
| Prólogo 0:00–10:21 | 1–232 | preto/carvão com textura grunge; vermelho escuro | vermelho #F30100 (mapa), verde WeChat #2DC100, branco | colagem vermelho/preto, motion 2.5D explicativo longo, manchetes com marca-texto **vermelho** |
| Cap 1 10:21–21:12 | 233–596 | vermelho-escuro ≈#3A0505 a #CF0102, duotone vermelho/preto | amarelo #FDE600 (tipografia), vermelho #FD0100, ciano de seleção | duotone vermelho, tipografia cinética amarela, película antiga, Win98/ICQ, buscas Google escuras |
| Cap 2 21:12–24:19 | 597–790 | campo vermelho ≈#C8101A com textura | texto display vermelho fino, **anotações amarelas à mão**, creme ≈#F3E3C0 | imagem dentro de **tela CRT de cantos arredondados**, wipe diagonal creme a cada troca, drama coreano |
| Cap 3 24:19–33:38 | 791–917 | carvão ≈#1A1C1E / ardósia ≈#1E262A com **grade vermelha fina** | vermelho ≈#C0141C (mapa), marca-texto amarelo ≈#FFE23A | mapa da China 2.5D, painéis flutuando, papel rasgado, estrobo creme ≈#FBF8E6 |
| Cap 4 33:38–44:11 | 918–1091 | grunge carvão ≈#151515 com arranhões | **verde neon** ≈#28D74B, ciano ≈#22D3E6 (datas), azul Tencent | ícones 3D com brilho, mockups de celular, ilustração flat de mãos, UI holográfica |
| Cap 5 44:11–53:25 | 1092–1247 | grade fria dessaturada; bandeira vermelha texturizada | amarelo (marca-texto e rótulos), vermelho bandeira | reportagens de TV, reconhecimento facial, tela dividida 2×2, contadores |
| Cap 6 53:25–56:27 | 1248–1317 | pastel rosa/lilás e teal | ciano/magenta do TikTok, branco | *sting* do TikTok piscando, anúncios na metade de cima e multidão na de baixo, cabeça de perfil com texto |
| Cap 7 56:27–65:45 | 1318–1509 | grunge escuro; mapas azul #0176CE e dourado #D0A715 sobre ameixa #2E0D29 | amarelo-limão ≈#E5F23A, ciano #21E6F0, laranja ≈#F28C28 | blueprint "THE PLAN", montagens de logos e key arts, mapas com linhas saindo da China |
| Mini break 65:45–66:11 | 1510–1533 | preto com fumaça/fogo | **dourado** ≈#E1B137 a #F5C518 | sistema de marca do canal (logo "M", sino, busca no YouTube) |
| Cap 8 66:11–73:08 | 1534–1658 | **duotone vermelho ≈#D0201A / azul elétrico ≈#2A3BFF**; P&B de alto contraste | ciano #03CFFF, verde-menta ≈#2EE6A8, magenta | arquivo P&B e duotone, **flash branco de 1 q** entre eles, wipe circular com borda ciano |
| Patrocínio 73:08–74:12 | 1659–1683 | teal escuro #071817 | verde neon menta (núcleo ≈#9AD598 com brilho) | stock de e-commerce, ícones neon, URL |
| Cap 9 74:12–78:46 | 1684–1871 | **lavanda superexposta** ≈#E9E2EE com trama de pontos; espaço azul-noite | azul Tencent #3356AC, amarelo #FBE01E, laranja #F2611D (China) | recapitulação: **estouro branco** entre planos, tipografia 3D rasante, Terra, diagramas com seta |

---

## 1 · Tipos de plano

Os tipos marcados com **[abertura]** já aparecem na abertura (0–20 s) e estão descritos lá. Aqui ficam só a variação e a recorrência.

| # | Tipo | Descrição visual (fundo · cor · tipografia · posição · destaque) | Movimento típico | Duração típica | Frequência (Pró · C1 · C2 · C3 · C4 · C5 · C6 · C7 · C8 · C9) | Exemplos |
|---|---|---|---|---|---|---|
| T01 | **Arquivo/stock em tela cheia** [abertura: arquivo de TV] | Vídeo real ocupando o quadro inteiro. A grade segue a paleta do capítulo: dessaturado, vinheta, grão; no Cap 1 vira duotone vermelho, no Cap 8 P&B de alto contraste. Sem texto, ou com 1 palavra por cima. | Ken Burns. Entre planos de 1–8 s: 35% push-in (mediana +0,225%/q, total +15%), 35% pull-out (mediana −0,33%/q, total −27,5%), 30% estáticos (\|z\| ≤ 3%). Pan lento. | 1–4 s (mediana dos planos reais por capítulo: 1,4–4,4 s) | 16 · 43 · 18 · 10 · 25 · 21 · ≈5 · 21 · 9 · 3 (+≈10 no Pat) | #53 1:17, #241 10:45, #1141 46:54, #1652 72:45 |
| T02 | **Reportagem/entrevista de terceiros** | Quadro original da emissora: tarja inferior (CNBC "CHINA'S SUPER APP…", WION verde-escura com título branco em caixa-alta, CNN "DEVELOPING STORY"), logo da emissora no canto (FRANCE24 inf. dir., WSJ sup. dir., NBC 1989 com carimbo de data sup. esq.). Entrevista remota por webcam. YouTuber/especialista com print colado ao lado. | Push-in leve, de z+20% a +100% em 5–12 s | 3–12 s | 9 · 2 · 1 · 5 · 6 · 8 · 1 · 7 · 0 · 0 | #75 1:26, #165 6:28, #1127 46:02, #1492 64:06 |
| T03 | **Filme ou drama como dramatização** | Trechos de filmes de Hollywood (hacker, escritório, ação) e de drama coreano no Cap 2, com a grade do capítulo. Ilustram a frase em vez de mostrar o fato. | Estático ou com o movimento do próprio filme | 0,6–3 s | ≈3 · ≈15 · ≈10 · 1 · 3 · 2 · 0 · 4 · 0 · 0 | #160–167 6:24, #371–375 14:42, #637 22:13, #1494 64:22 |
| T04 | **Matéria/manchete com marca-texto** [abertura: montagem de manchetes] | Página branca com título serif preto e texto cinza, em close inclinado de −5 a −10° com profundidade de campo rasa. O **marca-texto cresce da esquerda para a direita** atrás da frase-chave. Cor do marca-texto por trecho: **vermelho** (Pró/C1/C4), **amarelo** ≈#FFE23A (C3, C5, C8, C9), **laranja** ≈#F28C28 e **lilás** (C7). Variações: título já em vermelho; título "selecionado" com seleção azul de texto; papel rasgado sobre a grade (C3). | Rolagem vertical (y −40 a −340) ou push-in z+20% a +110% | 1,7–7,5 s | 11 · 3 · 0 · 5 · 3 · 4 · 0 · 5 · 2 · 5 | #55 1:18, #401 15:59, #1143 47:01, #1193 49:46, #1729 75:48 |
| T05 | **Busca no Google em modo escuro / painel de conhecimento** [abertura] | UI escura do Google: digitação com cursor e autocomplete ("pony\|", "who is pony\|"), painel de pessoa, grade de imagens inclinada em perspectiva. Nome **selecionado** (caixa azul de seleção) ou com marca-texto vermelho. | Push-in +21% a +81%; grade de imagens com z−43% e y−356 | 0,4–2,2 s, em rajadas | 0 · ≈8 · 0 · 0 · 0 · 0 · 0 · 1 · 0 · 0 | #246–248 10:51, #269 11:32, #296 12:28, #1436 61:35 |
| T06 | **Print de UI / software** | Tweet (UI clara ou escura), App Store, site antigo, janelas Win98/ICQ/QQ, diálogo de download ("Saving…", barra azul segmentada), formulário com digitação. Muitas vezes é um **monitor filmado**, com moiré RGB de subpixel e vinheta; ou fica inclinado com DoF. Ganha borda vermelha brilhante no C7. | Push-in z+11% a +130%; rolagem y −50 a −200; pan x−175 no diálogo | 0,5–8 s | 5 · 16 · 6 · 6 · 15 · 4 · 5 · 7 · 1 · 0 | #157 6:14, #312–314 12:49, #347–349 13:58, #1468 63:05 |
| T07 | **Recorte P&B de pessoa sobre campo de cor** | Busto recortado, P&B de alto contraste, sobre campo vermelho #CF0102–#DC0000 com textura LED/binária, bandeira ou duotone. Acessórios: **caixa de citação vermelha com texto amarelo** #FFF407, X amarelo rabiscado na boca, chifres vermelhos com contorno de fogo, X preto de pincel, grades azuis, "??" vermelhos gigantes. | Push-in de +15% a +60% (0,2–0,6%/q); painel de luz branca varrendo em diagonal; pan x−189 | 1,8–12 s | ≈4 · 9 · 0 · 3 · 6 · 3 · 5 · 7 · 9 · 1 | #243 10:48, #437 16:59, #1561 68:11, #1614 70:53 (**spec §7.1**) |
| T08 | **Tipografia cinética condensada em caixa-alta** | Sans condensada ultra-bold (tipo Bebas/Anton) centrada sobre fundo escuro ou vermelho-escuro. Formas: **frase-título** (branco, ≈11% da altura); **número empilhado** (linha gigante vermelha entre 2 linhas brancas pequenas); **data gigante** (amarelo, ≈76% da altura); **palavra trocada por seleção** (caixa ciano + texto azul); **datilografia** com cursor. Cor do texto segue o capítulo (amarelo C1, verde C4, ciano C7, dourado MB, branco C9). | Entra letra a letra ou palavra a palavra; push-in de 0,2–0,6%/q; sai com desfoque e afastamento ou com zoom radial | 1–5 s (até 10 s se fundido) | 3 · 16 · 1 · 3 · 8 · 1 · 3 · 8 · 2 · 10 (+3 MB) | #317 13:01, #554 20:24, #1325 57:02, #1685 74:26 (**spec §7.2**) |
| T09 | **Citação** | Três variantes. (a) **Cartão**: logo no topo, citação em itálico branco bold e uma palavra em negrito sobre pincelada vermelha fina, triângulo vermelho no canto inferior direito (#188). (b) **Sobre footage escurecido**: serif itálico amarelo ≈#F2C230, centrado, 2 linhas, aspas “ ” amarelas nos cantos (C4, C7). (c) **Bloco com aspas gigantes em contorno branco** e texto itálico condensado surgindo palavra a palavra (C3). Também aparece como caixa-alta branca pequena entre aspas ao lado de um recorte. | Push-in +38% a +49% | 2,7–19 s | 1 · 2 · 0 · 2 · 2 · 1 · 0 · 1 · 0 · 1 | #188 7:15, #1066 42:38, #1203 50:21, #1453 62:22, #1800 78:07 |
| T10 | **Rede de ícones / diagrama de nós** [abertura: plexo com logos] | Nós circulares com glifo de pessoa (cabeça + ombros), ligados por linhas. **Nó grande** com diâmetro ≈0,48 da altura, verde neon #19FD05, linha de 30 px. **Anel branco** de ≈0,69 da altura sobre #140000. Satélites pequenos a 40–70% de opacidade. Variações: organograma de 5 avatares em losango, árvore (logo → linhas → ícones), diagrama radial (logo central e 8 ícones em círculos laranja), logo → seta → palavra (C9). | Push-in forte até atravessar (z+48% a +481%); satélites entram escalonados | 2–10 s | ≈5 · ≈8 · ≈3 · 2 · ≈15 · 3 · 2 · ≈8 · 1 · 4 | #315 12:56, #354 14:10, #1322 56:46, #1474 63:19, #1809 78:07 |
| T11 | **Logo/ícone 3D neon com brilho sobre grunge** | Ícone de app 3D (WeChat verde #2DC100 com badge vermelho de notificação, TikTok, DiDi), logo "Tencent" azul neon, cadeado de circuito, chip. Brilho externo na cor do objeto e fundo grunge carvão com brasas ou partículas. | Push-in de +20% a +300%; às vezes o objeto vira porta de um zoom-through | 1,5–5 s | 2 · 5 · 0 · 1 · 10 · 2 · 3 · 6 · 1 · 1 (+4 Pat) | #943 35:37, #999 38:47, #1198 50:09, #1490 63:55 |
| T12 | **Mapa** | (a) Mapa-múndi **vermelho chapado** #F30100 sobre vermelho-escuro com olho em dupla exposição. (b) Mapa vermelho #FB0201 com **rota azul** #4A6BDB e cápsulas brancas de marca. (c) **China vermelha 2.5D** sobre carvão (C3, 87 s). (d) **Globo azul** #0176CE com pinos e arcos tracejados brancos. (e) **Mapa de pontos dourado** #D0A715 sobre ameixa #2E0D29, com linhas vermelhas saindo da China. (f) Mapa de papel branco com linhas azuis desenhadas até logos. (g) China laranja #F2611D no espaço (C9). | Pull-out partindo da China (z −40% a −73%) ou pan longo (y−191) | 2–17 s | 3 · 1 · 0 · 1 · ≈4 · 6 · 1 · 7 · 0 · 2 | #99 3:35, #147 5:17, #794 24:52, #1354 58:28, #1376 59:43 (**spec §7.4**) |
| T13 | **Gráfico** | Barras verticais com ícones (verde vs ciano) sobre meio-globo escuro; linha vermelha com rótulos em caixa de borda branca ("YEAR 1 \| …"); área branca tipo planilha com seta vermelha desenhada; pizza com fatia vermelha "40%"; **barra única** verde neon com rótulo em cima; **barras dentro de logos**; barras 3D brancas sobre grade; linha vermelha neon descendo no espaço (queda). | A câmera segue a linha do gráfico (x−84, y+62) ou faz push-in; as barras crescem de baixo | 2–19 s | 3 · 4 · 0 · 4 · 3 · 1 · 1 · 6 · 0 · 1 | #154 6:08, #479 18:22, #1021 39:39, #1425 61:23, #1722 75:35 |
| T14 | **Sequência 2.5D longa** ("mesa de luz") | Cena contínua com várias camadas (cards de print, ícones, silhuetas de papel recortado, maços de dinheiro, mapa) sobre fundo carvão/ardósia com poeira, ou sobre papel milimetrado com grade vermelha fina. A câmera viaja entre as camadas. | Câmera contínua com z de −50% a −87% e y até −734 ao longo de 15–87 s | 15–87 s | planos ≥ 8 s: 18 · 7 · 1 · 17 · 13 · 12 · 8 · 7 · 17 · 10 | #82 1:54 (60 s), #150 5:35, #210 8:16 (57 s), #794 24:52 (87 s), #890 31:43 (37 s) |
| T15 | **Colagem recortada** | Multidão P&B de terno com olhos vermelhos e brasão em fumaça; peças de quebra-cabeça voando; mãos com dinheiro; prédio se desfazendo; ESFERA com logos presa entre as mãos. Fundo vermelho ou grunge. | Pull-out −45% a −73% ou push-in até +132% | 4–30 s | 5 · 2 · 0 · 1 · 4 · 0 · 1 · 1 · 1 · 3 | #129 4:23, #220 9:35, #953 36:17, #1596 69:45 |
| T16 | **Tela CRT arredondada sobre vermelho** | A imagem entra num retângulo de cantos arredondados (moldura preta de ≈2%), centrado e ocupando ≈90% × 88% do quadro sobre campo vermelho ≈#C8101A texturizado. Palavra em display vermelho fino, futurista/estêncil; **anotações amarelas à mão** (círculo, sublinhado, seta curva); ícones pretos chapados; HUD branco. | Push-in ou pull-out de −32% a −89% ou até +301%; troca a cada palavra com wipe creme | 1,3–6 s | 0 · 0 · 12 · 0 · 0 · 1 · 0 · 0 · 3 · 0 | #626–630 22:02, #666 22:34, #725 23:25, #763 23:53 |
| T17 | **Painéis flutuantes / tela dividida** | Retângulos com prints ou vídeos (cantos levemente arredondados, perspectiva leve) ocupando 55–70% da largura sobre ardósia; tela dividida 2×2 de câmeras ou TikTok; 3 vídeos vermelhos com borda azul fina e ícone triste (C8); tela dividida na horizontal (metade vermelha / metade azul). | Push-in +38% a +241% | 1,6–16 s | 0 · 0 · 0 · ≈5 · 1 · 2 · 2 · 0 · 3 · 0 | #846–850 29:13, #1166 48:18, #1293 55:00, #1585 69:27 |
| T18 | **Película antiga / CRT** | P&B ou sépia com moldura de filme (perfuração branca arredondada na borda esquerda), tinta vermelha, teclado e monitor bege, sites dos anos 90; CRT P&B com palavra vermelha na tela; parede de TVs antigas (C8). | Estático ou push-in de +80% a +84% | 0,6–3 s (parede de TVs: 14 s+) | 0 · ≈12 · 1 · 0 · 0 · 1 · 1 · 0 · 3 · 0 | #281–292 12:05, #307 12:40, #1095 44:32, #1570 68:43 |
| T19 | **Duotone** | C1: vermelho/preto em stock (notas, martelo, pessoas) com partículas. C8: vermelho ≈#D0201A / azul ≈#2A3BFF e **magenta/violeta** (#6122AF a ≈#E8134F) com "Tencent" ciano #03CFFF e caixa vermelha "$500 BILLION", alternando com P&B de alto contraste (mármore, grão). | Push-in de +49% a +68%; pan de x−146 a y+235 | 2–18 s | 0 · 10 · 1 · 0 · 1 · 0 · 0 · 1 · 12 · 0 | #385 14:59, #403 16:10, #1605 70:04, #1612 70:43 |
| T20 | **Ilustração flat / mockup de celular / UI holográfica** | Mãos em cartoon (contorno preto, pele bege) segurando celular desenhado; mockup de celular sobre branco ou verde; painel de pagamento translúcido flutuando ao lado da pessoa; ícones de cupom coloridos sobre branco; vetor roxo (C5). | Pull-out −56% a −89% | 0,6–9,8 s | 0 · 0 · 0 · 0 · ≈12 · 1 · 0 · 0 · 0 · 0 | #980–985 37:44, #1001 38:52, #1006 39:01, #1071 42:55 |
| T21 | **Montagem de logos em fachada / key arts** | Uma marca por plano: logo de empresa na fachada, ou arte-chave de jogo em tela cheia. Lista visual de aquisições. | Push-in de +10% a +70% em cada plano | 0,6–2,6 s | 0 · 0 · 0 · 0 · 0 · 0 · 1 · ≈20 · 0 · 0 | #1355–1364 58:35, #1416–1429 61:10 |
| T22 | **Cartão de capítulo** | Template fixo: preto → logo branco com eco sobre azul-noite e estilhaços vermelhos → caixa vermelha "CHAPTER N" e faixa de subtítulo, com 2 pinguins raivosos escurecidos nas laterais → fade a preto. | Logo deslizando para a esquerda; cartão sobe girando | 14–31 s (contando o preto) | 1 por capítulo, mais a sequência-título | #232 10:02, #596 21:09, #1091 44:06, #1535 66:11 (**spec §7.3**) |
| T23 | **Rótulo / legenda / caixa de dado** | Legenda de tempo em amarelo condensado ("1999", "9 MONTHS AFTER…", ≈5% da altura, centrada); rótulo-definição "996" com cantoneiras brancas à esquerda; rótulo amarelo com seta em espiral; **caixa de legenda** (texto preto condensado sobre caixa branca, uma palavra vermelha) ou tarja branca com borda azul; nome em serif bold gigante atrás do recorte (C7). | Estático ou push-in leve | 0,9–4 s | 0 · 3 · 0 · 3 · 0 · 2 · 0 · 3 · 0 · 4 | #393 15:45, #806 27:34, #1318 56:40, #1383 60:07, #1706 75:24 |
| T24 | **Recap 3D (C9)** | "Tencent 腾讯" branco gigante (≈25% da altura) sobre a curvatura da Terra; logo azul sobre espaço com partículas ciano; **tipografia 3D rasante** (texto branco condensado com textura de pedra, câmera a ≈30° do plano recuando até centralizar); logo estilhaçando como vidro; ícones de app em quadrados arredondados. | Recuo z−45% a −84%; logo com z+305% até estourar no branco | 2–18 s | 0 · 0 · 0 · 0 · 0 · 0 · 0 · 0 · 0 · ≈15 | #1711 75:24, #1722 75:35, #1785–1797 77:45 |
| T25 | **Fotos emolduradas inclinadas** [abertura] | Fotos com borda branca de ≈3%, inclinadas e sobrepostas sobre cinza ou vermelho; colagem com caixa de legenda (C9). | Pull-out | 1–6 s | 2 · 0 · 0 · 0 · 0 · 0 · 0 · 0 · 0 · ≈3 | #141–142 5:14, #1710–1712 75:24 |

---

## 2 · Transições

Quase 60% das trocas são **corte seco**. A estimativa vem de 1 246 planos reais, 432 trocas graduais e 53 flashes detectados no `cortes.json`. As trocas graduais detectadas duram, na mediana, **6–7 q** (0,24–0,28 s) em todos os capítulos.

| Transição | Aparência quadro a quadro | Duração | Frequência | Quando é usada | Ex. |
|---|---|---|---|---|---|
| **Corte seco** | Troca direta | 0 q | ≈55–60% das trocas | Padrão; nas montagens de lista, 1 corte por item falado | todo o vídeo |
| **Flash branco** | 1 quadro branco puro entre dois planos | 1 q (às vezes 2) | 53 no total: Pró 18 · C1 9 · C2 2 · C3 9 · MB 2 · C8 11 · C9 2 | Batida de ênfase; no C8, separa P&B de duotone | #33 0:34, #140 5:14, #1604 70:04, #1621 71:12 |
| **Estouro branco (superexposição)** | O plano clareia até branco (lavanda → branco 100% → lavanda) e o próximo surge do branco | 5–8 q | C9: dezenas (143 segmentos curtos no capítulo) | Assinatura do C9 (recapitulação); também #426–430 (C1) | #1801–1808 78:07, #1771–1776 77:17 |
| **Queima / light leak** | Mancha laranja → amarela → branca (às vezes rosa) atravessa ou cobre o quadro | 4–6 q | Alta no Pró e no C1; média no C3 | Troca de assunto dentro do capítulo | #36–43 0:49, #130–134 4:53, #173–178 7:00 |
| **Túnel radial (zoom streak)** | Raios radiais com desfoque saindo do centro, na cor do trecho: vermelho (C1), arco-íris (#338), dourado (MB), branco/cinza | 2–5 q | ≈20 no C1; presente em todos | Entrada em novo bloco; costuma vir antes de tipografia | #274 11:45, #415–416 16:37, #1514 65:51 |
| **Zoom-through** | Push-in acelerado num ícone, pupila, ponto ou rosto até atravessar; o objeto vira a cena seguinte | final do plano, 4–15 q (z de +300% a +3090%) | Pró 5 · C1 2 · C5 1 · C6 2 · C7 1 · C8 1 | Ligar conceito e cena (ícone WeChat → motion; olho → rede) | #81 1:54, #273 11:35, #1113 45:08, #1311–1316 56:13, #1588 69:31 |
| **Estática de TV** | Cinza → azul → escuro, com ruído | 3 q | Pró (≈5) | Saída de arquivo de TV | #45–47 1:13, #72–74 1:26 |
| **Glitch de fatias horizontais** | Faixas horizontais deslocadas na horizontal, com meio-tom | 4 q | Pró (≈6), C3 | Entre arquivo e motion | #88–90 3:15, #189–192 7:35, #904 33:10 |
| **Pixel stretch / datamosh** | Pixels esticados na vertical, ou blocos de compressão | 2–3 q | Pró | Corte agressivo | #56–57 1:20, #151–153 6:08 |
| **Whip horizontal** | Rastros de desfoque de movimento vermelho/branco (dourado no MB) atravessando | 6 q | Pró, MB | Fim de bloco | #225–230 9:57, #1527 66:00 |
| **Wipe diagonal creme** | Forma de papel claro ≈#F3E3C0 entra em diagonal e cobre o quadro | ≈6 q | C2: em quase toda troca (≈30) | Identidade do C2 (tela CRT) | #603–608 21:46, #671–675 22:45 |
| **Wipe circular com borda ciano** | Círculo cresce revelando a cena seguinte, com aro ciano ≈#3FE0D0 de ≈1% da altura | ≈6 q | C8 (≈8) | Identidade do C8 | #1539–1546 66:55, #1581 69:07 |
| **Mancha de tinta preta** | Tinta preta se espalha e revela o cartão | ≈40 q (1,6 s) | 1 | Sequência-título do filme | #232 10:02 |
| **Film burn em buraco** | Buraco preto circular com borda vermelha/laranja que cresce queimando a foto | 2–4 q | C1 (2–3) | Bloco de película antiga | #289–290 12:12, #316 13:00 |
| **Papel rasgado** | Rasgo irregular revela a camada de baixo (laranja, vermelho ou com dinheiro) | ≈4–8 q | C1, C3, C7 | Troca de assunto | #250 11:00, #390 15:39, #1477 63:24 |
| **Painel de luz branca** | Retângulo branco inclinado varre o quadro | 3–5 q | Pró, C1 | Revelar recorte ou ícone | #79 1:35, #244 10:49, #552–553 20:24 |
| **Íris / disco crescente** | Círculo amarelo encolhendo (C1); disco ciano ou íris branca crescendo do centro (C1, C6) | 2–6 q | C1, C6 | Entrar ou sair de motion de rede | #253–254 11:08, #377–380 14:55, #1298–1303 55:18 |
| **Dissolve** | Fusão cruzada | 2–3 q | C3/C4 (prints), C9 | Sequência de prints de sites; matérias no C9 | #907–915 33:23, #1746–1748 76:14 |
| **Estrobo creme** | 6 q de arquivo + **1 q creme ≈#FBF8E6**, repetido | ciclo de 7 q, ≈3,5 s | 1 (C3) | Tensão (bolsa de valores) | #822–844 28:46 |
| **Flicker de logo** | Logo aceso e apagado em segmentos de 1–10 q; depois alterna branco superexposto e logos em fachadas | ≈5 s | 1 (C6) | *Sting* de capítulo | #1249–1275 53:51 |
| **Máscara pelo formato do logo** | Silhueta gigante do logo (cinza texturizada) cobre o quadro | 1–2 q | C7 | Entrada de marca | #1430–1434 61:32 |
| **Bokeh rosa** | Mancha desfocada rosa atravessa | 4 q | C5 | Saída de foto emoldurada | #1146–1149 47:12 |
| **Aberração cromática / eco RGB** | Canais RGB deslocados e cópias fantasmas | 2–4 q | C2, C7, C8 | Entrada de logo ou palavra | #688 22:53, #717–720 23:21, #1401–1403 60:30 |
| **Retângulo verde chapado** | Bloco verde cobre o quadro | 1–2 q | C4 | Troca dentro do bloco WeChat | #1020 39:39 |
| **Desfoque direcional + escurecimento** | O plano borra para o lado e afunda no preto | 4 q | C8 | Saída de matéria | #1591–1594 69:44 |
| **Palavras verticais gigantes** | Texto colorido gigante girado 90° ocupa a tela por 1–2 q | 1–2 q por quadro | C8 (≈6) | Batida no meio de sequência | #1554–1557 67:50, #1572–1578 68:59 |
| **Anéis concêntricos dourados** | Anéis dourados em túnel com texto amarelo | ≈70 q | MB | Saída do mini break | #1532–1533 66:08 |
| **Fade a preto** | Escurece até o preto e segura | 25–40 q de fade + 1–6,5 s de preto | 10 (cartões) | Entrada e saída dos cartões de capítulo | #232 (6,5 s de preto), #596, #790 |
| **Saída de película** | Queima amarela/creme de ponta de rolo → faixas de filme borradas → whip de thumbnails inclinado ≈15° (1 q cada) | ≈60 q | 1 (fim) | Entrada da tela final | #1810–1870 78:12 |

---

## 3 · Títulos de capítulo

**Sequência-título do filme e cap. 1 (#232, 10:02–10:36, 34 s fundidos)**
1. Logo da empresa em branco sobre salão P&B tingido de vermelho.
2. **Mancha de tinta preta** se espalha (≈1,6 s).
3. Painéis verticais vermelhos e pretos com ideogramas vermelhos, mais o título branco condensado em caixa-alta e uma barra vermelha com subtítulo branco pequeno.
4. O título sai com desfoque e entra a assinatura "A MAGNATESMEDIA MOVIE" (condensada; "MOVIE" em peso leve).
5. Fade a preto e **≈6,5 s de preto** (615,8–622,3 s).
6. Começa o cartão do capítulo 1.

**Molde do cartão (igual do C1 ao C9; medido no C2)**

| Etapa | O que aparece | Duração |
|---|---|---|
| 1 | Preto | 1–5 s |
| 2 | Logo "Tencent 腾讯" branco, que entra **desfocado → nítido**, desliza para a esquerda e deixa **eco de 2–3 cópias fantasmas** | 4–5 s |
| 3 | Caixa "CHAPTER N" e faixa de subtítulo; entram subindo com leve giro em ≈1 s, e a faixa cresce na horizontal a partir do centro | 5–6 s |
| 4 | Fade a preto | ≈1–1,5 s |

- **Fundo:** azul-noite #0E071B a #170C1F, com estilhaços vermelhos diagonais #8D2535 e arranhões brancos.
- **Medidas e cores do cartão:** estão no §7.3.
- **Narração:** não há durante o cartão.
- **Marca na transcrição:** a marca de capítulo cai de 0 a 9 s **depois do início** do plano-cartão, durante o preto ou o logo. Medido: C2 +2 s, C3 +6 s, C4 +7 s, C5 +5 s, C6 +9 s, C7 +3 s, C8 e C9 +0 s. Por isso o plano-cartão entra no intervalo do capítulo anterior.

| Cap. | Plano · início | Subtítulo | O que vem logo depois do cartão (abertura própria) |
|---|---|---|---|
| 1 | #232 · 10:02 | "QQ & THE MYSTERIOUS FOUNDER OF TENCENT" | colagem P&B de 3 CEOs sobre vermelho → buscas no Google em modo escuro |
| 2 | #596 · 21:09 | "MICROSOFT VS TENCENT" | data "2004" preta sobre vermelho + etiqueta vermelha → **tela CRT arredondada** |
| 3 | #790 · 24:13 | "OUT OF CONTROL" | cidade em grade teal com ícones em círculos → "ACQUIRING" gigante → mapa 2.5D de 87 s |
| 4 | #917 · 33:31 | "WECHAT: ONE APP TO RULE THEM ALL" | "Tencent" **verde neon** desfocado sobre gráfico de bolsa verde; janela QQ voando em 3D |
| 5 | #1091 · 44:06 | "SURVEILLANCE, CENSORSHIP & CONTROL" | **logo dourado metálico** com reflexo de luz varrendo (≈2 s) → foice e martelo cobre |
| 6 | #1247 · 53:16 | "TENCENT VS TIKTOK" | *sting* TikTok: queima laranja → logo branco com brilho ciano/magenta piscando sobre fumaça e brasas (≈5 s) |
| 7 | #1317 · 56:24 | "EMPIRE" | **nome em serif bold branco gigante** (≈25% da altura) atrás do recorte da pessoa |
| 8 | #1535 · 66:11 | "TENCENT VS CHINA" | duotone vermelho/azul com silhuetas → "<18 / 3 HOURS / WEEK" azul |
| 9 | #1684 · 74:12 | "THE FUTURE OF TENCENT" | "SUMMARIZ[E]" amarelo #FBE01E condensado sobre P&B escuro → recapitulação |

---

## 4 · Mini break e patrocínio

**Mini break (#1510–1533, 65:45,6–66:11,5, ≈26 s; o sistema de marca do canal)**
- **Paleta:** dourado (medido #E1B137 no logo; ≈#F5C518 nos realces) sobre preto, com fumaça branca e fogo dourado.
- **Sequência:**
  1. Preto 1 q.
  2. Queima dourada.
  3. "HEY GUYS!" dourado condensado ultra-bold (≈40% da altura) sobre redemoinho de fogo, z−67% (1,5 s).
  4. Print da página do canal no YouTube: banner "BUSINESS & MONEY MINI MOVIES" e grade de vídeos.
  5. Túnel radial (3 q).
  6. **Sino branco** com cursor de mão clicando, sobre fumaça (2,1 s).
  7. **Logo "M" dourado** sobre anel de fogo, com cursor clicando (1,2 s), e depois sobre fumaça (2,6 s, z+226%).
  8. "I AM WORKING ON SOME EVEN BIGGER…" dourado sobre prints da timeline de edição.
  9. Whip dourado.
  10. **Barra de busca do YouTube em modo escuro** digitando "magnates" com autocomplete (7,7 s, z−82%, y−226).
  11. Menu "Join / Subscribed / sino: All · Personalized · None" com cursor.
  12. Wipe com o "M" dourado.
  13. Grade de thumbnails do canal.
  14. Túnel radial dourado.
  15. **Anéis concêntricos dourados** com "AND NOW LET'S…" amarelo.
  16. Cartão do cap. 8.
- **Narração:** quase não aparece na legenda (0,58 palavras/s, contra ≈3,1 no resto). O trecho funciona como respiro.

**Patrocínio (#1659–1683, 73:08–74:12, ≈64 s)**
- **Paleta:** teal escuro #071817 com verde neon menta de brilho forte (núcleo ≈#9AD598).
- **Sequência:**
  1. "BEFORE WE GET / TO THE NEXT CHAPTER," verde neon bold centrado sobre stock tingido de verde (1,6 s).
  2. Stock de e-commerce: dinheiro em leque sobre verde, carrinhos, caixas, embalagem (1,1–2,3 s cada).
  3. Logo do patrocinador numa caixa preta com texto branco itálico, sobre **engrenagens brancas em relevo** em fundo branco (5,9 s).
  4. **2 ícones neon verdes** ($ e relógio) com rótulos verdes "SHIPPING PRICES / DELIVERY TIMES".
  5. Campo 3D de "%" e "SALE" em verde e vermelho neon.
  6. X laranja-vermelho sobre dinheiro.
  7. "84% OFF" verde neon com logo de transportadora sobre teal (6,2 s).
  8. Print do navegador inclinado com "% OFF".
  9. Logos de marketplaces em branco.
  10. UI do produto num monitor.
  11. **URL de CTA branca bold sobre teal com engrenagens sutis por 17,2 s** (z+45%).
- **Ritmo:** 21,6 cortes/min, mais rápido que os capítulos vizinhos (C8 11,1; C9 9,9).

**Tela final (#1810–1871, 78:12–78:46)**
1. Saída de película: queima amarela e whip de thumbnails.
2. **Cartão arredondado** de outro vídeo (≈85% × 85%, cantos ≈6%) com título branco condensado e sombra sobre mosaico de logos (1,7 s).
3. Passagem vermelha de película.
4. Segundo cartão arredondado com "CHINA" (2,2 s).
5. Bandeira borrada em whip.
6. **Nebulosa roxa, vermelha e azul por 25,4 s**, com push-in de ≈0,07%/q. É o fundo dos elementos de tela final do YouTube, que não estão gravados no vídeo.

---

## 5 · Elementos de marca recorrentes

**Do canal (aparecem em todo vídeo MagnatesMedia)**
- **Tipografia:** sans condensada ultra-bold em caixa-alta para toda frase de ênfase, nas cores do capítulo. Nos cartões de capítulo, sans geométrica bold (tipo Montserrat ExtraBold).
- **Assinatura:** "A MAGNATESMEDIA MOVIE" no fim da sequência-título. Logo **"M" dourado** e paleta dourada no mini break.
- **Pedido de inscrição encenado na UI do YouTube:** busca "magnates", botão Subscribed, menu do sino, cursor de mão clicando.
- **Autorreferência:**
  - Parede de thumbnails do canal em molduras brancas, atravessada pela câmera (#221, 9:39).
  - Grade de vídeos no mini break.
  - Perfil do canal no Twitter (#328).
  - Cartões arredondados de próximos vídeos no fim.
- **Textura permanente:** grão, vinheta, arranhões e poeira (fundo grunge) em quase todo motion. Praticamente não há fundo chapado limpo, exceto no C9, lavanda e superexposto.
- **Recursos de "explicador de internet":**
  - Seleção azul de texto que troca a palavra.
  - Marca-texto crescendo da esquerda para a direita.
  - Busca no Google digitada com cursor.
  - Cursor de mão clicando.
- **Fluxo de patrocínio:** chamada "BEFORE WE GET TO THE NEXT CHAPTER", paleta própria (teal e verde neon) e URL do canal fixa por ≈17 s.

**Do vídeo (marcas do tema, reutilizadas como motivo)**
- **Logo "Tencent 腾讯"** muda de cor por capítulo: branco (cartões), azul neon (C4/C7), verde neon (C4), ciano #03CFFF (C8), azul #3356AC (C9).
- **Mascote pinguim:** 3D com cachecol vermelho no prólogo; **dois pinguins raivosos escurecidos** em todo cartão de capítulo.
- **Ícone WeChat verde #2DC100** com badge vermelho, usado como porta de zoom-through.
- **Bandeira vermelha com estrelas amarelas** como fundo de recortes.

---

## 6 · Ritmo

| Trecho | Cortes reais/min | Mediana do plano real (s) | Planos < 0,5 s | Planos ≥ 8 s | Palavras/s na narração |
|---|---|---|---|---|---|
| Prólogo | 9,5 | 2,38 | 14 | 18 | 2,69 |
| Cap 1 | **26,6** | 1,72 | **26** | 7 | 3,12 |
| Cap 2 | **24,1** | 1,84 | 7 | 1 | 3,16 |
| Cap 3 | 10,0 | 1,88 | 9 | 17 | 3,05 |
| Cap 4 | 16,3 | 2,76 | 1 | 13 | 3,19 |
| Cap 5 | 15,6 | 2,96 | 5 | 12 | 2,89 |
| Cap 6 | 13,2 | 1,36 | 15 | 8 | 3,11 |
| Cap 7 | 19,4 | 2,34 | 2 | 7 | 3,30 |
| Mini break | 23,1 | 1,82 | 1 | 0 | 0,58 |
| Cap 8 | 11,1 | 3,68 | 4 | 17 | 3,09 |
| Patrocínio | 21,6 | 1,64 | 0 | 1 | 3,17 |
| Cap 9 | 9,9 | 4,44 | 4 | 10 | 3,49 |

- **A fala é constante e a montagem não.** A narração fica em ≈3,1 palavras/s (≈186 por minuto) em todos os capítulos, enquanto os cortes variam de 9,5 a 26,6 por minuto. Quem dita a velocidade é o **tipo de frase**, não o ritmo da voz:
  - **Enumeração** → 1 corte por item citado, de 0,3 a 0,8 s:
    - "like facebook and google" → *sting* TikTok, 5 planos com média de 0,34 s (#1262–1273, 53:55);
    - anúncios do TikTok, 7 planos com média de 0,38 s (#1278–1284, 54:05);
    - "Step 3…" → 4 planos com média de 0,63 s (#1332–1335, 57:25);
    - virada para gaming → 4 planos com média de 0,49 s (#1385–1388, 60:12);
    - lista de aquisições → logos em fachada de 0,8 a 2,6 s (#1355–1364);
    - key arts de 0,6 a 2,4 s (#1416–1429).
  - **Frase de suspense ou pergunta** → rajada de buscas no Google de 0,4 a 0,6 s (#265–269, 11:30, "who is…").
  - **Tensão de mercado** → estrobo de 9 planos com média de 0,24 s mais 1 q creme (#824–844, 28:46, enquanto se fala em copiar apps do mercado).
  - **Abertura dramática:** montagem de 0,12 a 0,36 s com queimas no prólogo (#61–70, 1:22).
- **Onde a montagem segura:**
  - **Explicação de mecanismo** (como o WeChat funciona, o mapa de aquisições, mini programs) → uma única sequência 2.5D de 15 a 87 s enquanto a narração explica: #82 1:54 (60 s), #210 8:16 (57 s, resumo e promessa), #794 24:52 (87 s), #890 31:43 (37 s), #1042 40:46 (28 s).
  - **Ênfase de uma frase** → cartão de tipografia de 1 a 5 s, ou recorte com caixa de citação de 6 a 12 s.
- **Respiros sem narração:** cartões de capítulo (14 a 31 s), mini break (26 s) e tela final (25 s). O C9 é o mais lento (mediana de 4,4 s), porque é recapitulação: planos longos ligados por estouros brancos.
- **Unidade-padrão:** fora das rajadas, ≈1 plano por oração (2 a 3 s ≈ 6 a 9 palavras), com push-in ou pull-out lento em quase todos (só ≈30% são estáticos).

---

## 7 · Prioridade para o motor de réplica

**Os 12 tipos mais importantes, em ordem**

| Ordem | Tipo | Situação |
|---|---|---|
| 1 | **T01 Arquivo/stock em tela cheia** com Ken Burns e grade do capítulo | [abertura] Base de tudo: plano de vídeo + LUT por capítulo + push/pull |
| 2 | **T04 Matéria com marca-texto** | [abertura parcial] Presente em 8 dos 9 capítulos |
| 3 | **T07 Recorte P&B sobre campo de cor** | spec §7.1 |
| 4 | **T08 Tipografia cinética condensada** | spec §7.2 |
| 5 | **T22 Cartão de capítulo** | spec §7.3 |
| 6 | **T12 Mapa** | spec §7.4 |
| 7 | T10 Rede de ícones / diagrama de nós | extensão do plexo da abertura |
| 8 | T11 Logo/ícone 3D neon sobre grunge | — |
| 9 | T14 Sequência 2.5D longa | câmera viajando entre camadas sobre carvão ou grade |
| 10 | T16 Tela CRT arredondada com anotação amarela | sistema do C2 |
| 11 | T06 Print de UI inclinado com DoF | [abertura parcial] |
| 12 | T13 Gráfico | — |

Transições mínimas para o motor, em ordem de uso: corte seco, flash branco de 1 q, queima de 4 a 6 q, túnel radial de 2 a 5 q, zoom-through, estouro branco de 5 a 8 q e fade a preto.

### 7.1 · T07 Recorte P&B sobre campo de cor
**Fundo**
- Campo vermelho chapado: medido **#CF0102** em #243 e **#DC0000** em #437.
- Vinheta até ≈#140000 nos cantos (cerca de 35% de escurecimento na borda).
- Por cima, textura de pontos LED / dígitos binários em vermelho mais claro, a 20–40% de opacidade, com profundidade de campo (fundo desfocado de ≈6 px).
- Grão constante.

**Pessoa**
- Recorte P&B com contraste alto: pretos esmagados abaixo de ≈8% e brancos estourados acima de ≈92%.
- Busto ocupa **45–60% da largura**, com a base cortada pela borda inferior e o topo da cabeça em y ≈ 0,05–0,15.
- Centralizado. Quando há caixa de citação, o recorte vai para o terço direito (centro em x ≈ 0,62).
- Sombra/halo escuro de ≈20 px separa o recorte do vermelho.

**Caixa de citação (#437)**
- Retângulo vermelho de **x 0,135–0,59 × y 0,555–0,825** (≈870 × 290 px), girado ≈ −3°.
- Texto **amarelo #FFF407** sans condensada ultra-bold em caixa-alta, 2 linhas, cada uma com **0,089 da altura (≈96 px)**.
- Alinhamento à esquerda a partir de x = 0,185, com entrelinha ≈1,0.
- Escrita letra a letra (≈1 letra a cada 1–2 q). A caixa entra antes do texto.

**Variantes que reaproveitam o mesmo plano**
- X amarelo de marcador sobre a boca (#259).
- Chifres vermelhos brilhantes com contorno de fogo (#1561).
- X preto de pincel na boca (#1614).
- Grades azuis verticais na frente (#1596).
- "??" vermelhos gigantes (≈0,6 da altura) atrás do rosto (#1583).

**Movimento**
- Push-in contínuo de **0,2 a 0,6%/q** (de +15% a +60% num plano de 2 a 5 s).
- Opcional: **painel de luz branca** retangular, girado ≈30°, cobrindo ≈40% do quadro, que cruza em 6–8 q (#243–244).
- Entra por corte seco ou túnel radial e sai por queima ou zoom radial.

### 7.2 · T08 Tipografia cinética condensada
**Fonte**
- Sans condensada ultra-bold em caixa-alta (família tipo Bebas Neue / Anton), tracking 0 a −1%.
- Fundo grunge escuro (#090909 a #151515, com arranhões e poeira) ou vermelho-escuro.

**Variantes medidas**
- **(a) Frase-título (#1325)**
  - Branco **#FDFDFD**, caixa-alta com **0,106 da altura (≈115 px)**.
  - Largura de x 0,094 a 0,905 (≈81% da tela), centrada em y = 0,50.
  - Push-in de ≈0,3 a 0,6%/q.
  - Versão "sussurrada": cinza-claro com ≈5% da altura (#1353).
- **(b) Número empilhado (#554)**
  - Linha central **vermelha #FD0100** com **0,32 da altura (≈345 px)**, de x 0,095 a 0,902, com brilho vermelho de ≈15 px.
  - Linhas brancas acima e abaixo com **0,094–0,096 da altura (≈100 px)**, de x 0,34 a 0,66, nas faixas y 0,23–0,32 e 0,665–0,76.
  - Entrelinha negativa: as linhas quase encostam (gap ≈ 1% da altura).
  - A linha de cima entra **letra a letra** (no quadro "a" aparece "THEY C").
  - Fundo: rede de ícones vermelha (T10).
- **(c) Data gigante (#317 "1998")**
  - Amarelo **#FDE600**, ocupando **0,76 da altura (≈820 px)** e x 0,13–0,87, sobre vermelho-escuro.
  - Sai com desfoque e afastamento (z negativo) em ≈6–10 q.
- **(d) Palavra com seleção (#434–436, #467–469)**
  - A palavra amarela recebe uma caixa de seleção ciano (≈#00E5FF) e o texto fica azul por 3–5 q.
  - Em seguida a palavra é trocada ou completada ("OICQ" → "QQ"; "BRUTAL" → "BRUTAL honesty").
  - Duração total de 0,2 a 1,8 s.
- **(e) Datilografia (#418)**
  - Serif amarela com cursor "|" piscando, cerca de 2 q por letra.

**Cores por capítulo**
- Amarelo #FDE600 (C1), branco (C7, C9), verde neon ≈#28D74B (C4), ciano #21E6F0 com amarelo (C7, "$176 BILLION"), dourado (MB), amarelo #FBE01E (C9).
- Destaques numéricos em vermelho #FD0100.

**Movimento padrão**
- Corte seco ou túnel radial para dentro.
- Escrita letra a letra ou palavra a palavra durante os primeiros 20–40% do plano.
- Push-in de 0,2 a 0,6%/q.
- Saída com desfoque + afastamento, ou zoom radial.

### 7.3 · T22 Cartão de capítulo (medido a 1080p no cap. 2)
**Tempo total de 14 a 31 s**
- Preto de 1 a 5 s.
- Logo com **≈4,5 a 5 s**.
- Cartão com ≈5 a 6 s.
- Fade a preto de ≈1 a 1,5 s.
- Os capítulos 6 e 8 alongam a etapa do logo e o preto.

**Fundo**
- Azul-noite violáceo **#0E071B** (cantos) a **#170C1F** (centro alto), com vinheta.
- **Estilhaços vermelhos** #8D2535: 3 a 5 triângulos grandes, 30–60% do quadro, em diagonais de ≈30–60°, a ≈40% de opacidade.
- Arranhões brancos finos e poeira.

**Logo**
- "Tencent 腾讯" branco, com altura **≈0,16 do quadro** (linhas y 0,45–0,615, ≈176 px).
- Entra desfocado (≈20 px de blur) e fica nítido em ≈25 q.
- Desliza da direita para a esquerda ≈0,2 da largura em 4–5 s (≈3 px/q).
- Deixa **2–3 cópias fantasmas** atrás (opacidade 30–50%, cada uma deslocada ≈0,05 da largura para a direita).
- Sai por corte para o cartão.

**Caixa "CHAPTER N"**
- Vermelha, medida **#F3182A / #EA0319** (usar ≈#EC1426).
- Posição **x 0,27–0,75, y 0,344–0,545** (≈920 × 217 px).
- Texto branco em sans geométrica extra-bold, caixa-alta com **108 px (0,10 da altura)**, de x 0,286 a 0,73, centrado.

**Faixa do subtítulo**
- Vermelha, **x 0,21–0,82, y 0,581–0,656** (≈1 166 × 80 px), 36 px abaixo da caixa.
- Subtítulo branco bold em caixa-alta, ≈24 px, centrado.
- A faixa **cresce na horizontal a partir do centro** em ≈10 q, depois da caixa.

**Entrada do conjunto**
- Sobe ≈0,1 da altura com rotação de ≈ −3° → 0° em ≈25 q, com ease-out.

**Pinguins**
- Dois mascotes escurecidos (≈60% de luminância), com olhos brancos de sobrancelha franzida.
- Ocupam x 0–0,25 e x 0,78–1,0, da metade da altura até a borda inferior.
- Entram junto com o cartão.

**Saída**
- Fade a preto em ≈1 s, com o cartão inteiro escurecendo.

### 7.4 · T12 Mapa
Sempre um único mapa por plano, como **camada plana** (uma textura de silhueta) numa cena 3D. O movimento de câmera parte da China ou chega nela.

**(a) Chapado (#99)**
- Silhueta mundial **vermelha #F30100** cobrindo x 0,12–0,86 e y 0,09–0,74, sem fronteiras internas.
- Fundo vermelho-escuro **#501716**, com um olho em dupla exposição a ≈20%.
- Pan vertical lento (y−191 em 15 s).

**(b) Rota com cápsulas (#147)**
- Mapa **#FB0201** no terço superior, com **rota azul #4A6BDB** de ≈2% da altura em ziguezague.
- Título branco bold em caixa-alta ≈3% da altura, à direita.
- **Cápsulas brancas** (≈0,16 da largura × 0,06 da altura, raio total) com nome em bold e 2 linhas de texto pequeno. O ícone circular da marca (≈0,08 da altura) fica colado à direita.
- As cápsulas entram uma a uma (≈8–12 q entre elas) sobre #060608.
- Chega por zoom-through num mapa branco sobre azul-noite.

**(c) Globo azul (#1354)**
- Mapa **#0176CE** em perspectiva rasante (horizonte curvo em y ≈ 0,4), sobre #000A13.
- Chuva de linhas azuis verticais (1–3 px).
- Pinos vermelhos 3D e **arcos tracejados brancos** (traço de ≈3 px, segmentos de ≈12 px) saindo da China até os pinos, desenhados em sequência.
- Pull-out de **−71% em 7 s (≈−0,4%/q)**; o logo da empresa aparece translúcido no topo.

**(d) Mapa de pontos (#1376, #1413)**
- Mapa em matriz de pontos (≈6 px, a cada ≈10 px) **dourado #D0A715**, com a China em pontos mais densos e brilhantes.
- **Anel vermelho pulsando** sobre a China.
- Linhas vermelhas **#AF2D07** de 2 px radiando da China.
- Fundo ameixa **#2E0D29** com vinheta.
- Pull-out de **−73% em 6,7 s (≈−0,43%/q)**, terminando no mapa-múndi inteiro, que vira vermelho.

**(e) 2.5D do cap. 3 (#794)**
- China vermelha ≈#C0141C com bordas de província claras e textura, sobre carvão ≈#1A1C1E com grão.
- Logos ligados ao mapa por **linhas tracejadas vermelhas**.
- Câmera viajando ao longo de 87 s.

**(f) Mapa de papel (#1496)**
- Fundo branco/creme **#F4E7E3**, com a empresa em vermelho no topo.
- Linhas azul-violeta **#3D1BC1** desenhadas à mão até logos espalhados.
- Pull-out de −66%.
