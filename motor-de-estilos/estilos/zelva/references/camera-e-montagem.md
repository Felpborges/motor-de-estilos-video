# Câmera e montagem: as regras medidas nas 5 referências

**Fontes:**
- As 5 decupagens quadro a quadro: `a decupagem quadro a quadro de cada referência (não acompanha o pacote: refaça com o prompt Raio X)`, com seções 0, 1 e 5 e o quadro de prova em cada número.
- O cruzamento: `estudo/ESTUDO-ZELVA.md` §2.2–2.4.
- As medidas automáticas: `pericia_quadros.py` e `pericia_planos.py`.

**Unidade de velocidade:** px por quadro a 1080 de largura, a 24 q/s. 1 % de escala conta como 5,4 px, o que a borda do quadro anda.

**Limite do medidor:**
- Em borrão, cena escura ou chapada, e em voo com escala mudando rápido, o medidor marca 0–2 px/q com a câmera andando.
- Os números de "parada" abaixo são um teto. O que vale é a leitura quadro a quadro, que está nos números de regra.

## 1. O princípio

O vídeo é uma **viagem de câmera**:
- Uma tomada contínua passa por 2 a 7 composições, uma por frase. A câmera vai de uma à outra sozinha: empurra, recua, orbita, sobe, chicoteia, atravessa uma janela.
- O corte seco é raro e, quando existe, vem escondido.
- O personagem quase não se mexe. Quem dá vida é a câmera.

| Medida (5 vídeos) | Faixa | Fonte |
|---|---|---|
| Composições | 58 a 83, uma nova a cada **1,1–1,4 s** (mediana) | decupagens |
| Chegam por câmera (sem corte seco) | **z1 59/63 · z2 69/77 · z4 46/58 · z3 32/57 + 13 cortes escondidos · z0 ~2/3** | decupagens |
| Cortes secos | 4 (z1, z2) a ~26 (z0, quase todos em montagens) | decupagens |
| Câmera < 1 px/q (medidor, fluxo + ORB) | 18–28 % dos quadros; é um TETO: a parada real é menor | `comparacao.md` + agentes |
| Câmera > 4 px/q | **41–45 %** do tempo (REGRA nos 5) | `comparacao.md` |
| Fase "segura" | mediana **5–5,5 q**; parada longa só com ação no quadro | `planos.json` + agentes |
| Velocidade p50 / p99 | **2,7–3,2 px/q** (REGRA nos 5) / 109–166 px/q | `comparacao.md` |
| Pico do movimento | a **0,34–0,50** da duração (acelera mais depressa do que freia); velocidade de pico mediana 51–87 px/q | `planos.json` |

## 2. As 10 regras da câmera

1. **Nunca para de verdade.**
   - Depois de pousar, continua derivando 1–6 px/q por 20–45 q, no mesmo sentido do movimento que chegou.
   - Parada total (0 px/q) só quando um personagem carrega a ação: grito, fala, gesto, objeto que muda na mão.
   - **Câmera e personagem nunca param juntos.**
2. **Troca a composição por movimento.** Planeje tomadas, não planos. Nos vídeos com menos cortes, 9 em cada 10 trocas são movimento.
3. **O chicote é o corte padrão.**
   - Ataque em 0–6 q, muitas vezes instantâneo: de 5 para 110 px/q em 1 quadro.
   - Pico de 100–280 px/q; duração total de 4–16 q; borrão visível em 2–6 q.
   - **O corte (quando há troca de lugar) fica no quadro mais borrado:** o quadro novo já chega borrado e assenta em 3–6 q.
   - Freia exponencialmente em 4–10 q: cada quadro tem 0,5–0,8 da velocidade do anterior.
   - **O personagem que a câmera segue fica nítido; só o fundo borra.**
4. **Nunca passa do ponto e volta.** Escolha uma de duas formas de pouso:
   - **parada seca** (acento): de mais de 40 para 2 ou menos em 1 quadro, cravada no início da palavra tônica;
   - **ease-out exponencial** que segue derivando.
   - Medido: overshoot 0 em z0, z1 e z3; 1 leve em z4; 10 de 67 em z2.
5. **Arranques têm três formas:**
   - instantâneo (o chicote);
   - rampa linear de ~10 q (de 5 a 15);
   - ease-in longo de 20–80 q para a virada dramática, que **corta no pico** (z3: 83 q até os olhos, corte seco para outra época).
6. **A empurrada lenta é linear.** Velocidade constante por 18–50 q, sem suavização, a 4–44 px/q. É o "motor" da deriva sobre o rosto enquanto a fala corre.
7. **A revelação é um recuo longo**, que freia exponencialmente por 18–50 q e termina em PG ou PGG: o lugar, a multidão, o navio no mar.
8. **A aproximação a um rosto importante vem em degraus:** impulso → deriva → impulso → deriva, até o PPP (z1 q256–298).
9. **A profundidade vem do movimento lateral.**
   - Órbita, grua e travelling em volta de personagem 2D, com paralaxe real no fundo: resíduo de 10–57 contra ≈ 1 na empurrada frontal.
   - A câmera **atravessa a matéria**: janela (nos dois sentidos), porta, escotilha, cano do rifle, corda dentro da água.
   - Mudança grande de escala é um voo 3D pelo cenário (+8 a +80 % de escala por quadro), não um zoom.
10. **O olhar ou o gesto motiva o próximo movimento:**
    - vira os olhos → órbita;
    - olha para cima → tilt;
    - aponta → órbita;
    - olha para o lado → pan.

**Extras:**
- **Rolagem:** ±1,5–3,6° em balanços; forte só na torcida ou no clímax.
- **Tremor de câmera:** só no impacto (grito, tiro, queda), com 3–23 px por 2–17 q.
- **Foco real:**
  - profundidade de campo rasa em todo PP e PM, com 2–17 % do quadro nítido;
  - 1º plano desfocado;
  - puxada de foco de 2–4 q entre dois assuntos.

## 3. Biblioteca de movimentos (números das 5 decupagens)

| Movimento | Duração | Pico | Curva | Uso |
|---|---|---|---|---|
| **Chicote** (pan, tilt ou zoom) | 4–16 q | 100–280 px/q | ataque 0–6 q, cauda exponencial 4–10 q | passar de uma composição a outra; esconder corte; entrar num close |
| **Chicote que bate** (crash zoom) | 5–10 q | 110–180 | acelera 3–8 q, para seco em 1 q | acento numa palavra ("principal", o preço, o grito) |
| **Empurra lenta** | 18–50 q | 4–44 (constante) | linear | segurar o rosto na fala; aproximar no clímax |
| **Empurra em degraus** | 3 impulsos em ~40 q | 20–60 por impulso | impulso → deriva | chegar ao PPP de quem decide |
| **Recua de revelação** | 18–50 q | 30–120 | entra rápido, freia longo | abrir o lugar, a multidão, a consequência |
| **Órbita** | 6–20 q (rápida) a ~40 q | 20–90 | sino | trocar de personagem sem cortar; mostrar a profundidade |
| **Tilt que segue objeto** | 10–15 q | 50–200 | sino simétrico (5–8 q de subida, 4–6 de descida) | o ouro caindo, a bala, a bolha |
| **Grua ou travelling** | 10–60 q | 10–60 | rampa linear | acompanhar quem anda, cavalga ou corre |
| **Voo pelo cenário** | 10–40 q | escala de +8 a +80 % por q | rampa e cauda | entrar pela escotilha, no navio, da água à praia |
| **Ease-in que corta no pico** | 60–83 q | até 67 | exponencial | a virada da história (corta para outra época) |
| **Deriva** | contínua | 1–6 | constante | o estado normal entre movimentos |

## 4. Montagem contra a fala

- **A imagem chega na palavra que a nomeia,** no quadro do início dela ou 1–3 q antes:
  - z1: 36/63 a ±3 q; z2: 44/77 a ±3 q; z3: 64 % a ≤ 3 q e 84 % a ≤ 6 q; z4: 33/59 a ≤ 2 q.
  - Quando diverge, a imagem ANTECIPA: o grito aparece 1–3 q antes do som.
  - Quadro de uma palavra = `round(início × 24)`.
- **A imagem mostra literalmente o que a palavra diz:** lâmina em "lâmina", braço em "braço", o sultão em "sultão". Planeje uma imagem por substantivo forte.
- **O pouso seco e o pico do movimento caem no quadro da palavra tônica.**
- **Corte, quando existe, vem escondido.** Disfarces medidos:
  - borrão de chicote (o mais comum);
  - cortina de 1º plano de 4–6 q: mão, ombro, cão, capacete, tecido, vela;
  - clarão de tiro de 1–2 q (branco quente);
  - fumaça;
  - transição por forma (moeda → pó de ouro → garrafa; monte de ouro → esfera → rio; rosto → rosto);
  - puxada de foco;
  - entrar num objeto escuro (boca, cano) e sair em outro.
- **Corte seco à vista, só por motivo:**
  - salto de tempo ("anos depois", "28 anos antes");
  - montagem de tempo;
  - tiro;
  - flashback (z3 troca de linguagem: plano-sequência na escola, cortes secos de 1,08 s no flashback);
  - a 1ª imagem depois do gancho.
- **Passagem de tempo = mesmo enquadramento, luz trocada:**
  - cortes de dia ↔ noite a cada 5–11 q, ou fusões de 2–5 q;
  - a empurrada continua por cima;
  - pode haver um ciclo completo dentro de um plano (~66 q);
  - troca de idade escondida num clarão ou numa nuvem de poeira.
- **Montagem rápida:**
  - escada de zoom em cortes de 2–8 q no mesmo rosto (médio → close → olhos);
  - contraplano rápido de 4–6 q num duelo;
  - um corte por palavra tônica na montagem de tempo.
- **Fim:**
  - termina em movimento (deriva até o último quadro), ou num close que segura uma piscadela ou piscada lenta até o último quadro;
  - pode espelhar a abertura (mesmo cenário, mesmo close);
  - sem cartela, fade ou tela final.

## 5. Enquadramento

| Medida | Faixa (5 vídeos) | Regra |
|---|---|---|
| Assunto centralizado | 67–84 % do tempo | simetria vertical é a regra; fora do centro só com 2 personagens, perfil ou travelling |
| 1º plano ocupado | 26–48 % das composições | mão, ombro, nuca, cano, chapéu, cabeça de cão, vela. Nítido com fundo desfocado quando é a arma ou a mão do herói; desfocado quando é o ombro de quem observa |
| Ângulo normal (inclui perfil e 3/4) | 60–71 % | — |
| Plongée / contra-plongée | 10–24 % / 8–12 % | câmera baixa para poder e deboche; alta para o pequeno, a multidão, a vítima |
| Sobre o ombro | 4–9 % | conversa e ameaça |
| POV | ≤ 2 % | — |
| Tamanhos | nenhum domina: médio (PM+PC) 30–61 %, fechados (PP, PPP, detalhe, inserto) 16–38 %, abertos (PG, PGG) 14–34 % | alterne em sequência: chegada aberta → close de reação → inserto do objeto → contraplano |
| Rosto | terço de cima | a faixa de 0,76 a 0,86 da altura é da legenda; ali passam peito, mesa ou chão |

## 6. Texto na imagem

- **Só a legenda** (ver `legenda.md`).
- **Texto de mundo:** placa, preço escrito num objeto, data composta dentro de uma vista aérea.
- **Uma cartela de dados sobre imagem parada,** no máximo uma vez por vídeo (z4).
- Nunca caixa de texto de pós.
- No nosso, o texto de mundo tem de estar **certo** e legível: as referências têm pseudo-texto ("SALCON"), que é defeito de geração e não se copia.
