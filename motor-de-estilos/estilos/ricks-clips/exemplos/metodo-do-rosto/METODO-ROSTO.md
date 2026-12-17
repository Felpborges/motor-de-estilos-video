# Método do rosto: como copiar cabeça, cabelo, feições e dentes 1 para 1

*Destilado da rodada de rosto da réplica de `PL-Yro2meY4` (dez/2026). Vai para a skill `short-animado` depois da aprovação.*

A regra-mãe: **rosto não se acerta no olho, se acerta na medida.** Todo número abaixo saiu de quadros do
original medidos contra a réplica no mesmo quadro, normalizados pela **largura da pele** (o oval claro do
rosto), que é a única régua que não muda com câmera, zoom ou resolução.

---

## 1 · A cartilha do rosto do original

| Peça | Como é no original | Onde está no código |
|---|---|---|
| Cor das feições | **forma cheia** marrom médio `#5c3d2c` (nunca traço preto de largura fixa) | `FE` em `boneco.js` |
| Sobrancelha | arco grosso de pontas cortadas, comprimento **0,19** da largura da pele, espessura que afina nas pontas | `feicoesPT`, `fo/de = xs ± 24` |
| Olho fechado | barra de pontas redondas, comprimento **0,196** da pele | `tipo === 'linha'`, `L = 23` |
| Olho aberto | elipse cheia 15,4 × 21 (sem branco) | `tipo === 'ponto'` |
| Olho meio fechado | a mesma elipse cortada por uma pálpebra reta (faixa 8,5) | `tipo === 'tampa'` |
| Boca pequena | "lente" (duas curvas que se fecham em ponta) | `lente()` |
| Sorriso aberto | crescente de cantos redondos, faixa escura, e **4 dentes no meio da faixa**: 2 retângulos no centro + 2 cunhas nas pontas, cor `#fbeadc` | `bocaAberta()` |
| Cabeça | elipse **um pouco mais larga que alta** (rx 155, ry 152,5) | `rx/ry` no ramo `PT` |
| Cabelo | é a própria elipse da cabeça; base `#5c3b27`, mechas claras finas `#6f4b33`, borda escura suave; risca à direita de quem vê | `cabelo.tipo = 'capacete'` |
| Linha do cabelo | curva medida (`LC`) espelhada; **do lado da risca o cabelo desce mais** (0,03 a 0,08 da pele nas colunas 0,8–0,9) | `LC`, `LADO_RISCA` |
| Costeletas | afinam até a altura da boca | fim de `LC` |
| Contorno | 13 na pele; **9 no cabelo, na cor do cabelo** (preto engrossa o topo) | `traco` / `tonal(hc, .76)` |
| Desfoque de movimento | **nenhum**: a cabeça anda 26 px num quadro e sai nítida | `obturador: 0` em `main.js` |

**Escurecer cor:** use `tonal(hex, m)` (multiplica a luminosidade). O antigo `sombrear(hex, k)` *soma* `k`,
então um marrom escuro com `-0,3` vira preto: foi isso que criou a faixa preta grossa no topo do cabelo.

## 2 · O fluxo de medida (na ordem)

1. **Câmera.** `casar_camera.py` (pelo tronco) ou, nos closes, `casar_rosto.py` (pela pele do rosto).
   Escreve `camera-medida.json`.
2. **Cabeça, quadro a quadro.** `casar_cabeca.py` compara a caixa da pele nos dois vídeos e escreve, por
   quadro, `[zoom, afunda, deslocamento x, achatamento]` em `cabeca-medida.json`; a história aplica com
   `...cabeca('B', Fi, base)`. Rodar **2 a 3 passadas** (ele compõe sobre o valor anterior):
   ```bash
   K=../../skill/short-animado/kit/ferramentas/casar_cabeca.py
   T=$(python3 $K REF out/teste planos.json cabeca-medida.json --faixas B:124-316 --listar)
   node render.mjs at ${=T} --p="semlegenda=1"
   python3 $K REF out/teste planos.json cabeca-medida.json --faixas B:124-316
   ```
   O achatamento (squash) é o que fecha os sorrisos: no q200 a cabeça do original achata para 0,85.
3. **Feições.** `medir-rosto/fmed.py 90 180 1130` lista cada mancha escura dentro da pele (centro,
   largura, altura, área, tudo em larguras de pele) nos dois vídeos. Ajustar as expressões em `EXPR_PT`
   até as duas listas baterem em ±0,01.
4. **Linha do cabelo.** `medir-rosto/franja.py 96 180 1130`: altura do topo da pele em 9 colunas. Uma
   coluna que **afunda** na réplica é sobrancelha encostando no cabelo (ela está alta demais).
5. **Silhueta.** `medir-rosto/silh.py` (largura por linha da cabeça e da pele) e `medir-rosto/base.py`
   (queixo, centro e largura em pixels).
6. **Olho humano por último.** `medir-rosto/par.py saida.jpg 90 180 1130` monta original | réplica | 50/50 no
   mesmo recorte. A sobreposição 50/50 mostra fantasma onde a medida ainda erra.

Os scripts de `medir-rosto/` leem a referência de `REF` (variável de ambiente) ou do caminho padrão
`../../referencias/videos/PL-Yro2meY4.mp4`, e os quadros da réplica de `out/teste/`.

## 3 · Números de chegada desta rodada

| Quadro | Peça | Original | Réplica |
|---|---|---|---|
| q165/q180 (6 s) | sobrancelha esq. / dir. (altura) | 0,058 / 0,106 | 0,059 / 0,108 |
| q90 (3 s) | boca aberta (centro x, y, largura) | 0,493 · 0,546 · 0,364 | 0,496 · 0,547 · 0,367 |
| q90 | olhos fechados (largura) | 0,196 | 0,197 |
| q1130 (final) | sobrancelhas (altura) | 0,090 / 0,099 | 0,088 / 0,088 |
| q30 (sono) | sobrancelhas (altura) | 0,139 / 0,201 | 0,141 / 0,203 |
| plano B inteiro | queixo, centro e largura da pele | — | ±2 px em todos os quadros |

## 4 · Armadilhas que custaram tempo

- **Comentário `//` no meio de uma linha** de objeto engole o resto da linha (aconteceu duas vezes: a cena
  não carrega ou a cabeça sai cortada). Comentário só no fim da linha.
- **zsh não separa `$T`**: passar a lista de tempos como `${=T}`.
- **A detecção de pele falha** em planos azulados (mar, elevador com luz azul), na passagem do raio-x
  (q561–565) e no Edison (outro personagem). Nesses planos, não aplicar a tabela da cabeça: conferir à mão.
- **Referência no Desktop sincronizado**: o OpenCV às vezes estoura tempo lendo o arquivo. Copiar a
  referência para um disco local antes de medir.
- **O Chrome sem cabeça pode travar na abertura** quando outro render roda ao mesmo tempo. Um render por vez.

## 5 · O que ainda não fecha 1 para 1

- O original é 3D; a réplica é um cartão 2D. A perspectiva vem do zoom, do achatamento e da inclinação da
  cabeça, não de giro real. Quando o original vira a cabeça, a réplica não acompanha o giro.
- Edison (E) e elevador (H) não têm a tabela da cabeça; no elevador o enquadramento ainda difere.
- No sono, os olhos ficam ~0,02 da pele mais altos; no q96 a sobrancelha esquerda fica um pouco curta.
