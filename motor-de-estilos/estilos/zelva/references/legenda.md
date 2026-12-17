# Legenda queimada: medida quadro a quadro nas 5 referências

**Como foi medida:**
- `pericia_legenda.py` rodou em todos os quadros dos 5 vídeos.
- O detector separa o amarelo da legenda do amarelo do cenário e alinha as palavras pela largura do texto na fonte.
- Ele foi conferido contra um gabarito quadro a quadro (12 de 12 cartelas certas em z1, 0–9 s).
- Folhas com o recorte de cada cartela: `estudo/zN-…/dados/cartelas/`.
- Texto exato das legendas: `roteiro_literal_legenda.md`.
- O detalhe 1:1 da entrada foi medido na 4K do z0: `estudo/z0-TeyquR714aM/pranchas/legenda_entrada_4k.jpg`.

**Resumo dos 5 vídeos** (`comparacao.md`):

| Medida | z0 | z1 | z2 | z3 | z4 | Regra |
|---|---|---|---|---|---|---|
| Corpo Futura Bold (px a 1080, estimado pela largura) | 72 | 71 | 72 | **63,5** | 72 | ≈ 72 (z3 é menor) |
| Cor do preenchimento (RGB) | 218,166,0 | 214,181,0 | 215,174,17 | 222,179,1 | 219,171,0 | (214–222, 166–181, 0–17) |
| Centro vertical | 0,801 | 0,787 | 0,828 | 0,803 | 0,804 | 0,79–0,83 |
| Cartelas (lidas nos quadros; o detector conta 136, 94, 96, 89, 88) | 126 | 93 | 96 | 89 | 85 | 85–126 |
| Palavras por cartela (mais comum) | 2 | 2 | 2 | 2 | 2 | 2; depois 3; 1 para o que pesa; até 5 |
| Caracteres (mediana / máx.) | 10 / 21 | 12 / 19 | 13 / 23 | 13 / 20 | 11 / 22 | ≤ 23 |
| Duração na tela (mediana) | 0,63 s | 0,79 s | 0,83 s | 0,88 s | 0,79 s | 0,6–0,9 s |
| Quadros com legenda | 85 % | 84 % | 83 % | 90 % | 86 % | 83–90 % |

## 1. Forma

| Propriedade | Medido | Como fazer |
|---|---|---|
| Fonte | sans geométrica pesadíssima, "a" de um andar, "o" redondo, "t" de corte reto (família Futura) | **Futura Bold** do macOS (`/System/Library/Fonts/Supplemental/Futura.ttc`, índice 2). Testada contra a 4K em `pranchas/legenda_fonte_teste.jpg`: largura/altura de "to the farm" 6,88 contra 6,95 da referência (Futura Medium dá 5,75; Condensed ExtraBold 5,95). Fora do Mac: Jost Black (Google Fonts, precisa baixar). Nunca Poppins: o "a" dela tem dois andares. |
| Caixa | frase como falada: maiúscula só no início da frase e em nome próprio; pontuação mantida (". ! ?") | Escreva a cartela exatamente como a frase, com o ponto final na última cartela da frase. |
| Cor do preenchimento | RGB (218, 165, 0) = **#DAA500** no z0; faixa dos 5: (214–222, 166–181, 0–17); chapado, sem degradê | #DAA500 |
| Contorno | preto puro #000000, **~5 px a 1080** (10 px na 4K), por fora da letra | `stroke` 10 px centrado = 5 px por fora. |
| Sombra | dura, preta, deslocada **~5 px para baixo** (somada ao contorno dá ~10 px de preto embaixo), sem desfoque | `drop-shadow(0 5px 0 #000)`. |
| Altura | caixa do preenchimento: 61 a 63 px sem descendente, 77 px com descendente (a 1080) | Futura Bold **73 px** a 1080 de largura (dá 62 px de "h" à linha de base e 430 px para "to the farm", contra 434 na referência). Confira medindo a caixa. |
| Posição | centro horizontal 0,499 (nos 5); **centro vertical 0,799 da altura** no z0 (0,79–0,83 nos 5) | Centrada, uma linha só, centro em y = 1534. |
| Largura | até 712 px (66 % da tela) | Nunca quebra linha; se passar de 700 px, divida a cartela. |

## 2. Corte do texto em cartelas

| Medida | Valor |
|---|---|
| Cartelas | 85 a 126 por vídeo, contadas lendo os quadros (≈ 1,0 a 1,2 por segundo). O detector conta até 10 a mais, porque divide cartelas |
| Palavras por cartela | 2 é a moda nos 5 (z0: 1 = 19 %, 2 = 50 %, 3 = 25 %, 4 = 4 %; z4: 1 = 10 %, 2 = 43 %, 3 = 32 %, 4 = 11 %, 5 = 3 %) |
| Caracteres por cartela | mediana 10 a 13; máximo 19 a 23 |
| Duração na tela | mediana 0,6 a 0,9 s |

**Regra de corte:**
- 2 palavras é o padrão; 1 palavra para o que pesa (número, nome, verbo de clímax); 3 a 4 em frase narrativa corrida; no máximo 5.
- O corte segue o ritmo da FALA, não a gramática.
  - Nas referências, 7 a 10 cartelas por vídeo terminam em artigo, preposição ou outra palavra de ligação ("in the / boy's hands", "The dog / keeper").
  - No nosso: corte na pausa natural da voz e, quando ela permitir, não deixe artigo sozinho no fim da cartela.
- Palavra com hífen fica inteira. O z0 chega a partir "eight-year-old" em três cartelas, seguindo os tokens do transcritor: é defeito, não copie.

**Regra de escrita** (lida cartela a cartela nos 5 vídeos, em `estudo/zN-…/dados/roteiro_literal_legenda.md`):
1. **Números:**
   - 1 a 10 por extenso ("ten days");
   - de 11 em diante em algarismo, assim como anos e valores ("1848", "$15", "70 day trip");
   - a transcrição automática faz o contrário com os pequenos ("10").
2. **Idade e prazo sem hífen:** "eight year old". Em PT-BR isso não muda nada ("oito anos").
3. **Maiúscula** só no início da frase e em nome próprio ou título. A cartela que continua a frase começa em minúscula.
4. **Pontuação:**
   - o ponto fecha quase toda frase;
   - "?" e "!" são raros: 4 vezes nos 5 vídeos (3 "?" e 1 "!"), só em z1 e z2; nos outros viram ponto;
   - a fala direta não leva aspas.
5. **A pontuação da legenda acompanha a leitura,** não a gramática. Ela pode dividir uma frase em pedaços com ponto ("Vai. Vai agora.") ou juntar duas.
6. **Uma linha por cartela.** A exceção são 3 cartelas de duas linhas em z2, com ~20 caracteres.

## 3. Tempo

| Medida | Valor |
|---|---|
| Entrada | no início da 1ª palavra da cartela: o 1º quadro de cor cheia cai a −0,05 a +0,05 s da palavra nos 5 vídeos; o fade começa 1–2 q antes |
| Emenda | dentro da frase, as cartelas emendam (buraco de 2–3 q = o quadro vazio + o fade) |
| Saída | no fim da última palavra da cartela (mediana −0,05 s) |
| Nas pausas entre frases | **não há legenda** (91,6 % dos quadros têm legenda; os 8,4 % sem ela somam ≈ as pausas) |

## 4. Animação de entrada (contada quadro a quadro na 4K)

1. A cartela anterior **some de uma vez** (sem fade de saída).
2. **1 quadro vazio.**
3. A nova entra em **3 quadros**: opacidade 30 % → 60 % → 100 %, escala 0,83 → 0,95 → **1,05** (passa do ponto).
4. Assenta em **1,00** nos 2 quadros seguintes (1,02 → 1,00).
5. Fica parada até sair. Sem balanço, sem cor por palavra, sem destaque.

Em quadros (24 q/s): `[vazio] 0,30/0,83 · 0,60/0,95 · 1,00/1,05 · 1,00/1,02 · 1,00/1,00 …` (opacidade/escala),
com o 1º quadro visível no início da palavra.

## 5. Onde a legenda não pode ficar

A faixa de 0,76 a 0,84 da altura é dela. O enquadramento põe rosto e olhos no terço de cima (ver
`camera-e-montagem.md` §5): a legenda cruza peito, barriga, mesa ou chão. Confira no quadro de cada plano.

## 6. Legenda em PT-BR (o que muda)

As palavras são mais longas: mantenha o limite de **21 caracteres** e de **700 px**, e aceite mais cartelas de
1 palavra. Números: pequenos por extenso ("dez dias"), ano e dinheiro em algarismo ("1848", "R$ 15"), como a
legenda do criador faz (ver `roteiro_literal_legenda.md`). Na variante sem narração, a cartela fica o tempo de leitura (≥ 0,4 s; 2 palavras ≈ 0,8 s) e entra no
mesmo ponto em que a imagem muda de batida.
