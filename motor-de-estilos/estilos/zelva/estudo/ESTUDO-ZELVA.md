# Engenharia reversa do canal Zelva: 5 shorts, quadro a quadro

*15/12/2026. Este é o índice e o cruzamento dos 5 estudos. Cada número tem a fonte ao lado: um arquivo desta pasta, ou o
quadro (`q123`) do vídeo citado.*

## 0 · O que foi feito, e onde está

| | vídeo | título | duração | views | quadros |
|---|---|---|---|---|---|
| z0 | TeyquR714aM | Why Millions Cheer A Real Killer 🤔 | 105,6 s | 3,36 mi | 2533 |
| z1 | J7AQB3W_VWY | [fala original] 🤔 | 90,6 s | 2,46 mi | 2173 |
| z2 | RJj3416ss34 | [fala original] 💰 | 100,2 s | 1,91 mi | 2404 |
| z3 | 4dQZZ1sYVwY | [fala original] 🎖️ | 85,4 s | 1,23 mi | 2047 |
| z4 | 4pz5ogZprEo | [fala original] 😮 | 87,1 s | 0,99 mi | 2091 |

**Fonte:**
- Vídeo na maior resolução que existe: 2160×3840 a 24 q/s em z0, z1, z2 e z4; 1080×1920 a 23,976 q/s em z3.
- Áudio na **faixa original em inglês**. Cada vídeo tem outras 20 faixas dubladas automaticamente, que foram ignoradas.
- O áudio original de cada vídeo está em `zN-…/fonte/audio_original_en.flac`.

**Os 11.248 quadros foram lidos, sem pular nenhum:**
- As pranchas de 60 quadros consecutivos estão em `zN-…/pranchas60/`: 43 + 37 + 41 + 35 + 35 = 191 pranchas.
- Cada célula da prancha mostra o número do quadro, o tempo, a barra de velocidade da câmera e a marca de corte.
- Um agente por vídeo leu as pranchas uma a uma, conferiu os trechos duvidosos em recortes da fonte e escreveu `zN-…/dados/analise_visual.md`. Esse arquivo tem a decupagem composição por composição, a câmera prancha a prancha, luz, cenários, personagens, ritmo e as regras, com o quadro de prova em cada afirmação.

**Medidas automáticas, uma linha por quadro:**
- `dados/quadros.csv`: luz, cor, contraste, nitidez, câmera (dx, dy, escala, rotação, resíduo).
- `dados/planos.json`: cortes, tomadas e fases da câmera.
- `dados/imagem.json`: traço, paleta, luz e sombra por tomada, grão, foco e vinheta.
- `dados/legenda.json`: cada cartela de legenda.
- `dados/som.json`: loudness e voz. `fontes.md` / `fontes.json`: cama, efeitos, tonalidade e batida, medidos nas faixas separadas pelo Demucs (`zN-…/fonte/faixas/`).
- `dados/medidas.json`: o resumo de cada vídeo.

**Cruzamento:**
- `comparacao.md`: cada medida nos 5 vídeos, classificada em REGRA, FAIXA ou VARIÁVEL.
- `medidas_estilo.json`: a faixa que o teste de aceite usa.

**Roteiros:**
- `ESTUDO-ROTEIROS.md`: as regras de roteiro e o esqueleto de cada vídeo.
- `roteiros.md`: a transcrição literal com tempo.
- `zN-…/dados/roteiro_literal_legenda.md`: o texto exato das legendas que o próprio criador escreveu.

**Ferramentas:** são as do kit da skill (`skill/conto-em-tinta/kit/ferramentas/`). Cada uma diz no cabeçalho o que mede.

## 1 · O que é o estilo, em uma frase

**O que se vê e se ouve:**
- História real ou lenda de um herói, contada em 85 a 106 s por um narrador grave no presente, com 2 a 7 falas curtas de personagem em outras vozes.
- Desenho 2D de traço de pincel quase preto, cor chapada e uma sombra colorida no mesmo matiz.
- Os personagens ficam quase parados dentro de cenários com profundidade real, e a câmera nunca para: troca de composição a cada 1,1 a 1,5 s, quase sempre por movimento e não por corte, pousando no início da palavra que nomeia o que aparece.
- Legenda amarela em Futura Bold, de 2 a 3 palavras.
- Cama musical tonal, sem batida e quase sempre em tom menor, 15 a 20 dB abaixo da voz, e uma camada densa de efeitos (quase um por composição) que segue a câmera e a ação, quase toda debaixo da fala.
- Nenhum CTA, nenhuma cartela, nenhuma abertura.

## 2 · REGRAS: o que vale nos 5 vídeos

### 2.1 Formato e tempo
- **Imagem:**
  - 9:16, 24 q/s, publicado em 4K (2160×3840) em 4 dos 5;
  - duração de 85 a 106 s;
  - a fala começa no quadro 1 nos 5;
  - sobram 0,4 a 0,9 s depois da última palavra.
- **Animação em 1s, com trechos em 2s:**
  - 95 a 99 % dos quadros são diferentes do anterior;
  - os trechos em 2s só aparecem com personagem parado (z2), num flashback (z3) ou na escada de zoom (z0).
  - Fonte: `comparacao.md`, `cadencia`; seção 4 de cada `analise_visual`.

### 2.2 Câmera: as 10 regras que se repetem
1. **Ela nunca para de verdade.**
   - Pela medida automática (fluxo óptico + ORB), fica abaixo de 1 px/q em só 18–28 % dos quadros, e acima de 4 px/q em 41–45 % (REGRA); velocidade p50 de 2,7–3,2 px/q (REGRA).
   - Lida quadro a quadro, a parada real é ainda menor, porque o medidor perde o alvo em borrão e cena escura.
   - A fase "segura" dura 5 a 5,5 q de mediana.
   - Depois de pousar, a câmera continua derivando 1–6 px/q por 20–45 q.
   - Parada total só acontece quando um personagem carrega a ação, como um grito, uma fala ou um gesto (z2 R6, z3 padrão 5, z4 R1, z0 R1).
2. **A composição troca por movimento, não por corte.**
   - Os vídeos têm de 58 a 83 composições, uma nova a cada 1,1 a 1,5 s.
   - Quantas chegam por câmera (sem corte seco):

     | vídeo | chegadas por câmera | cortes secos |
     |---|---|---|
     | z1 | 59 de 63 | 4 |
     | z2 | 69 de 77 | 4 |
     | z4 | 46 de 58 | 7, mais 4 de dia/noite |
     | z3 | 32 de 57 contínuas | 11, mais 13 escondidos |
     | z0 | ~2/3 | concentrados em montagens |

   - Uma tomada contínua passa por 2 a 7 composições (z4 T05: 7 composições sem corte).
3. **O chicote é o corte padrão.**
   - Ataque em 0–6 q, muitas vezes já na velocidade máxima (z4: q204→205, de 5 para 110 px/q).
   - Pico de 100 a 280 px/q, duração total de 4 a 16 q.
   - O corte fica escondido no quadro mais borrado.
   - Freia em 4–10 q com queda exponencial: cada quadro tem 0,5 a 0,8 da velocidade do anterior.
   - O personagem fica nítido e só o fundo borra.
   - Fonte: z1 R3, z2 R2, z4 R4, z0 padrão 5.
4. **Nunca passa do ponto e volta.** O pouso tem uma de duas formas:
   - **parada seca:** de mais de 40 para 2 ou menos em 1 quadro, como acento, cravada no início de uma palavra (z3: "principal" q516; z0: "boy's" q209);
   - **ease-out exponencial** que continua derivando no mesmo sentido.
   - Contagem de overshoot: z0 0, z1 0, z3 0 de 9, z4 1 (leve), z2 10 de 67, nenhum deles regra.
5. **Acelera mais depressa do que freia.**
   - O pico cai em 0,34–0,50 do movimento.
   - Os recuos de revelação freiam por 18–50 q e terminam em PG ou PGG (z1, z3, z4).
6. **A empurrada lenta é linear.** A velocidade fica constante por 18–50 q, sem suavização (z0 q390–408 a ~22 px/q; z4 q1548–1569 a 35–44 px/q). As rampas também são lineares, de ~10 q (z4).
7. **A profundidade vem do movimento lateral.**
   - Órbitas e gruas em volta de personagens 2D, com paralaxe real no fundo: resíduo de 10 a 57 contra ≈ 1 na empurrada frontal (z1 R7, z3 padrão 6).
   - A câmera atravessa a matéria: janela, porta, escotilha, cano do rifle (z2, z3, z4).
8. **O olhar ou o gesto do personagem motiva o movimento seguinte** (z1 R15): vira os olhos → órbita; olha para cima → tilt; aponta → órbita.
9. **Foco de câmera real.**
   - Profundidade rasa em todo PP e PM: só 2 a 17 % do quadro nítido.
   - O 1º plano fica desfocado.
   - Puxadas de foco de 2 a 4 q (z0 q812–816, z1 q235→237, z4 q141–150).
10. **Tremor de câmera só no impacto:** grito, tiro ou queda (z2 q700–717, z0 q1262–1265).

### 2.3 Montagem contra a fala
- **A imagem chega na palavra que a nomeia, ou 1 a 3 q antes dela:**
  - z1: 36 de 63 a ±3 q;
  - z2: 44 de 77 a ±3 q, mediana 0;
  - z3: 64 % a ≤ 3 q e 84 % a ≤ 6 q;
  - z4: 33 de 59 a ≤ 2 q;
  - z0: o corte cai 1–3 q antes da palavra.
- **Ela mostra literalmente o que é dito:** lâmina em "blade", braço em "arm", sultão em "sultan".
- **O corte que existe é escondido.** Os disfarces são:
  - borrão de chicote;
  - cortina de 1º plano de 4–6 q (mão, ombro, cão, capacete);
  - clarão de tiro;
  - fumaça;
  - transição por forma (moeda → ouro → garrafa em z2 q591–597);
  - foco.
- **Passagem de tempo = mesmo quadro com a luz trocada:**
  - cortes de dia ↔ noite a cada 5–11 q, ou fusões de 2–5 q;
  - a empurrada continua por cima;
  - acontece em z0, z1 e z4;
  - a troca de idade fica escondida num clarão (z0 q630→631).
- **Fim:** o vídeo acaba em movimento, ou num close que segura uma piscadela ou piscada até o último quadro (z0, z2, z3). Não há cartela, fade nem tela final.

### 2.4 Enquadramento (decupagens)
| | z0 | z1 | z2 | z3 | z4 | faixa |
|---|---|---|---|---|---|---|
| composições | 81–83 | 64 | 78 | 58 | 58 | 58–83 |
| s por composição (mediana) | 1,12 | 1,38 | 1,08 | 1,27 | 1,40 | **1,1–1,4** |
| assunto centralizado | 80 % do tempo | 84 % (54/64) | 73 % | 69 % | 67 % | **67–84 %** |
| 1º plano ocupado | 36 % | 45 % | 31 % | 48 % | 26 % | **26–48 %** |
| ângulo normal (inclui perfil e 3/4) | maioria | 66 % | 71 % | 64 % (37/58) | 60 % | 60–71 % |
| plongée / contra-plongée | 4 / 12 vezes | 11 / 11 % | 12 / 10 % | 8 / 6 vezes | 24 / 8 % | variável |
| sobre o ombro | sim | 9 % | 4 % | 4 vezes | 6 % | 4–9 % |

- **Nenhum tamanho de plano domina.** O médio (PM + PC) ocupa 30 a 61 % do tempo, os fechados (PP, PPP, detalhe, inserto) 16 a 38 % e os abertos (PG, PGG) 14 a 34 %.
- **O vídeo alterna os tamanhos em sequência:** chegada aberta → close de reação → inserto do objeto → contraplano.

### 2.5 Luz, cor e acabamento
- **A sombra nunca é preta.** Ela é azul-marinho, lilás, vinho ou azul-acinzentada; o preto existe só no traço. Exemplos: (32,52,87) em z3, (43,56,103) em z2.
- **A sombra da pele fica no mesmo matiz.** O desvio de matiz entre luz e sombra vai de −8 a +3°, e a sombra tem 0,38 a 0,65 da luz (medido em `imagem.json` nos 5).
- **A luz quente fica atrás do assunto.** Há contraluz de sol baixo, porta, janela, lanterna ou holofote em 50 a 70 % do tempo (z2, z3, z4, z0). A exceção é z1, que é noturno em 65 % do tempo, com luz de tocha e lua.
- **Toda fonte de luz tem halo.** Aparecem bloom, cone e feixes volumétricos, contorno de luz (rim) e brilho em estrela no metal e no ouro.
- **Um acento saturado sobre uma base de duas cores:**
  - z2: rosa-salmão contra azul, com o ouro como acento;
  - z3: azul com um acento quente por quadro;
  - z1: azul saturado contra coral.
- **Grade medida nos 5 (`comparacao.md`):**
  - luz p50 de 0,40 a 0,52;
  - p95 p50 de 0,69 a 0,78, uma REGRA;
  - contraste p50 de 0,17 a 0,21, uma REGRA;
  - saturação p50 de 0,40 a 0,57.
- **Sem grão, sem vinheta, sem textura de papel na pós.** Grão medido de 0,04; vinheta de 0,91 a 1,02.
- **Efeitos desenhados, nunca de pós:**
  - estrela de clarão no cano;
  - fumaça em fita com contorno, ou em nuvem fofa sem contorno;
  - poeira;
  - estilhaços;
  - brilho na bolha, no ouro e na lâmina;
  - gotas de suor.

### 2.6 Cenários
- **São 3D de verdade nos movimentos laterais.** A perspectiva muda na órbita e na grua, e o 1º plano cruza a lente.
- **A empurrada frontal se comporta como zoom chapado,** com resíduo ≈ 1 (z1).
- **Profundidade:** 3 a 5 camadas, com névoa ou poeira entre elas (perspectiva aérea).
- **Superfícies:** cor chapada com textura DESENHADA (hachura de tábua, pontilhado, pinceladas de capim, flecos); o fundo desfocado vira mancha de pincel.
- **Céu:** chapado ou em degradê liso, com nuvens desenhadas em faixas.

### 2.7 Personagens
- **Traço:**
  - pincel com ponta afinada, quase preto, tingido pela cena (azul-escuro nas cenas azuis, marrom nas quentes);
  - largura acompanha o tamanho na tela: ~2 px a 1080 no plano aberto e 5–7 px no fechado;
  - mediana de 3 a 5 px nos 5 vídeos.
- **Desenho:**
  - cor chapada, uma sombra colorida, hachura ou pontilhado em rugas, barba por fazer e bochechas;
  - olhos de esclera branca com pupila-ponto, ou íris azul;
  - nariz de um traço, ou bulboso nos cômicos.
- **Proporções:** criança 1:3,6 a 1:4; adulto 1:5 a 1:7; o mascote ou personagem cômico pode ter cabeça gigante, até 1:2,5.
- **O personagem fica quase parado e a câmera anda.**
  - Um gesto por plano, curto: virar a cabeça em 4–10 q, gesto em 3–7 q.
  - A ação narrada pode nem ser animada (z1: em "shrugs" ele não mexe os ombros).
- **A expressão troca num estalo de 1 quadro,** às vezes com 2 q de antecipação. Não há passagem do ponto nem assentamento no rosto.
- **Ação de corpo forte tem uma sequência própria:**
  - antecipação de 10–23 q;
  - troca de pose seca ou queda em 3–4 q;
  - rebote ou tremor (z0 q72–93, z2 q646–718).
- **Boca:**
  - Só mexe em fala citada de personagem: lip sync por visemas com 2 a 4 formas ("o", aberta com dente, dentes cerrados, lábios fechados no "m"), trocando a cada 2–4 q.
  - Abre 0–3 q antes do som.
  - Na narração, as bocas ficam fechadas (5 de 5).
- **Piscada quase não existe:** 0 a 3 por vídeo, nenhuma nos PP longos. Três dos 5 fecham com uma piscadela ou piscada lenta segurada.
- **Movimento secundário:** roupa e crina no vento, poeira, fumaça, cauda, suor. Cabelo quase nunca.

### 2.8 Legenda (os 5 medidos com o mesmo detector, conferido contra gabarito quadro a quadro)
- **Fonte:** Futura Bold, corpo ≈ 72 px a 1080 em 4 dos 5. A largura prevista pela fonte erra só 2 a 3,5 % na mediana. z3 usa ≈ 63,5 px.
- **Cor do preenchimento:** (214–222, 166–181, 0–17), uma REGRA. Contorno preto mais sombra dura.
- **Posição:** centro x 0,50 e centro y 0,79–0,83, ambos REGRA.
- **Tamanho da cartela:** 2 a 3 palavras (1 a 5); mediana de 10–13 caracteres e no máximo 19–23. Cartelas de 2 palavras são as mais comuns nos 5.
- **Tempo:**
  - 85 a 126 cartelas por vídeo (lidas nos quadros), de 0,63–0,88 s na mediana;
  - legenda em 83–90 % dos quadros;
  - as cartelas emendam uma na outra dentro da frase;
  - a cartela entra no início da 1ª palavra (−0,05 a +0,05 s) com um fade de 1–2 q.
- **Escrita** (lida cartela a cartela nos 5 vídeos, `zN-…/dados/roteiro_literal_legenda.md`):
  - de 1 a 10 por extenso ("ten days"), de 11 em diante em algarismo, assim como anos e valores ("1848", "$15");
  - idade sem hífen ("eight year old");
  - maiúscula só no início da frase e em nome;
  - ponto em quase toda frase; "?" e "!" só 4 vezes nos 5 vídeos; fala direta sem aspas;
  - o corte segue a fala, e 7 a 10 cartelas por vídeo terminam em palavra de ligação.
  - Contadas lendo os quadros, as cartelas são 85 a 126 por vídeo: o detector divide algumas e conta até 10 a mais.

### 2.9 Som (faixas separadas com o Demucs; detalhe em `fontes.md`)
- **Volume e imagem estéreo** (na mistura):
  - loudness integrado de −15,5 a −17,3 LUFS;
  - LRA de 3,3 a 4,3;
  - quase mono (correlação E/D de 0,984 a 0,994).
- **Cama musical** (faixas baixo + outros):
  - fica **15 a 20 dB abaixo da voz enquanto ela fala** e abaixa só 1–3 dB (ducking) quando a voz entra;
  - quase plana: variação de 7–10 dB no vídeo todo, sem silêncio dramático nem crescendo;
  - tonal e **sem batida**: os ataques da percussão não caem numa grade de tempo (fração igual ao acaso);
  - **tom menor em 4 de 5** (mi menor ×2, dó# menor, lá menor; o z3 está em ré maior);
  - centroide de 1,1 a 1,8 kHz;
  - no fim, baixa nos últimos 4 s em 4 de 5; no z4 sobe +10 dB.
- **Efeitos: uma camada densa, debaixo da fala:**
  - 35 a 90 efeitos fortes por vídeo, 0,6 a 1,15 por composição; ~80 % (71–87 %) debaixo da narração;
  - o pico fica no nível da voz (mediana de −8 a 0 dB contra ela; p90 até +7 dB);
  - ataque seco (≤ 60 ms) em 66–77 %, duração de 0,15–0,5 s.
  - **Metade segue a câmera:** swish ou impacto no chicote, na revelação, no voo, na transição por forma, na empurrada de acento, no personagem que salta na frente da lente. 32–67 % dos chicotes rápidos têm um efeito a ≤ 0,25 s, contra 18–36 % ao acaso.
  - **Metade segue a ação na tela:** tiro (9 dos 10 mais fortes do z0), passos, porta, onda, mergulho, rolha, choro.
  - Conferido nos quadros dos 10 efeitos mais fortes de cada vídeo (`zN-…/dados/efeitos_zN-….jpg`).
- **Vozes:**
  - narrador grave, com F0 de 111 a 137 Hz;
  - cada personagem com voz própria (F0 de 158 a 349 Hz) e fala curta.
- `trilha.md` é a medição anterior, na mistura e só nos buracos. Ela pôs a cama a 8–11 dB e contou 9–15 efeitos, inflada pelo rabo da voz e pelos efeitos: foi substituída por `fontes.md`.

### 2.10 Roteiro
O roteiro está em `ESTUDO-ROTEIROS.md`, com 16 regras. Em resumo:
1. **Gancho:** a 1ª frase é a imagem mais forte, no meio da ação, no presente, com 10–13 palavras.
2. **Aposta com número** na 2ª frase.
3. **Herói sem nome:** é identificado pelo papel e só nomeado tarde ou nunca.
4. **O protagonista faz um movimento inesperado** entre 15 e 30 % do vídeo.
5. **O loop é pago perto da metade.**
6. **Processo em montagem,** com marcadores de tempo.
7. **Frases curtas na ação.**
8. **2 a 7 falas curtas de personagem.**
9. **O título só se paga nos últimos 3 a 12 %,** com uma frase de virada.
10. **Ritmo da fala:**
    - 2,6–2,7 palavras/s;
    - 3,8–4,1 sílabas/s enquanto fala;
    - voz em 85–87 % do tempo;
    - pausa de 0,34–0,41 s entre frases.

## 3 · VARIÁVEL: o que cada história escolhe

| o quê | como varia | exemplos |
|---|---|---|
| hora e luz dominantes | dia de sol baixo (z2, z3, z4, z0) × noite (z1, 65 %) | sombra fica colorida nos dois |
| quantidade de cortes secos | 4 (z1, z2) a ~26 em montagens (z0) | z0 tem tiros e montagem de tempo |
| bloco em ritmo diferente | z3 tem a escola em plano-sequência (1,64 s por composição) e o flashback em montagem seca (1,08 s) | o flashback muda a linguagem de propósito |
| tamanho de plano dominante | PM (z0, z2) × PP (z1) × PC (z3) × nenhum (z4) | |
| contador explícito | só z0 conta alvos | os outros contam dias, pessoas ou dinheiro |
| texto de mundo | placas, preços e data dentro da imagem (z2); uma cartela de dados sobre imagem parada (z4) | nunca caixa de texto de pós |
| fim | em movimento (z0, z4) × close com piscadela segurada (z0, z2, z3) | |
| humor | só z2 | |
| corpo da legenda | 72 px × 63,5 px (z3) | |

## 4 · Defeitos de geração por IA que aparecem nas referências (NÃO copiar)

Os 5 vídeos mostram marcas típicas de vídeo gerado. São defeitos, não estilo:
- deformações de até 11 q no meio de um gesto: o rifle vira em 1 q, crianças se fundem, mãos se fundem;
- deriva de identidade e de figurino: sobretudo que muda de cor, pinta que migra, sem cartola numa cena;
- pseudo-texto: "SALCON" no lugar de "SALOON", letras falsas;
- rostos repetidos na multidão;
- a fala diz "two gunmen" e a imagem mostra 6;
- quadros repetidos a cada ~23 q por conversão de cadência (z4).

O nosso motor desenha cada quadro e não tem nenhum desses defeitos, e não deve imitar nenhum deles.

## 5 · Limites honestos

- **Medidor de câmera:**
  - Ele perde o alvo em borrão, em cena escura ou chapada e em voo 3D com mudança grande de escala. Nesses trechos marca 0–2 px/q com a câmera andando.
  - Ganhou um 2º estimador (ORB) que recupera parte dos casos, mas as frações de câmera "parada" continuam sendo um TETO.
  - Com o ORB, a re-medição dos 5 subiu a câmera "em movimento" de 36–38 % para 41–45 % do tempo e a velocidade p50 de 2,3–2,4 para 2,7–3,2 px/q. A medição anterior ficou em `zN-…/dados/*_pre_orb.json`.
  - As regras de câmera desta página vêm da leitura quadro a quadro dos agentes, que corrigiram esses trechos à mão.
- **Detector de cortes:**
  - Ele confunde chicote e órbita rápida com corte: marcou 41 eventos no z0, onde os cortes reais são ~26.
  - A contagem de cortes desta página é a das decupagens. O `verificar_cortes.py` separa os casos, mas ainda erra ~25 % contra a leitura humana do z0.
- **Som:**
  - A separação do Demucs é limpa (resíduo de −30 a −32 dB), mas não perfeita: efeito tonal (sino, brilho) pode cair na faixa de música, e um ataque forte da música pode ser contado como efeito.
  - Por isso, os efeitos mais fortes foram conferidos nos quadros.
  - A tonalidade tem confiança de 0,62 a 0,91 (correlação com o perfil de Krumhansl); a do z1 (0,62) é a mais fraca.
- **3D, 2,5D ou vídeo gerado?** Os sinais apontam para vídeo gerado por IA a partir de desenho (seção 4), mas isso é inferência, não fato.

## 6 · O teste de aceite (a régua que julga um vídeo novo)

- `comparar_referencias.py` transforma as medidas dos 5 em faixas (`medidas_estilo.json`). A faixa aceita é o mín–máx dos 5 alargado, de cada lado, em max(metade da amplitude, 5 % da mediana).
- Grão e quadros repetidos têm só teto (0,6 e 6 %): menos grão ou menos repetição não é defeito.
- **Validação** (`validar_aceite.py`, resultado em `validacao_aceite.md`):
  - **autoconsistência:** cada referência medida passa em 66 de 66 critérios (61 de imagem, fala e legenda + 5 de som nas faixas separadas);
  - **deixa-um-fora:** com a faixa feita de 4 vídeos, o 5º, que a régua nunca viu, passa em 91,5 % dos julgamentos (o mesmo número com os critérios de som). Com a margem antiga (10 %), passava em 73 %: a faixa mín–máx de poucas amostras é estreita demais por natureza.
- **Obrigatórios:** os 41 critérios que nunca reprovaram uma referência deixada de fora. Falha neles REPROVA o vídeo.
- **Sinais:** os outros 25 (fases de câmera, contraste, saturação, pausa entre frases, duração da cartela…). Fora da faixa, eles pedem olhar o caso.
- Duração, contagens e medidas de palavra (que mudam com o idioma) só informam.
- **Ponta a ponta:** o `aceite.py` completo rodou no z4 a partir do arquivo (1080 + áudio original), medindo tudo do zero. O veredito foi **APROVADO, 61 de 61**.
  - 77 das 85 medidas ficaram a menos de 1 % da perícia original e 80 a menos de 5 %.
  - A diferença maior é do arquivo, não da régua: no 1080 comprimido o traço lê 12 % mais grosso (5,6 contra 5,0 px) e o grão sobe de 0,04 para 0,06, ainda bem abaixo do teto de 0,6.

