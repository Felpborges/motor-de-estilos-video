# Estudo da referência v0 — "conto em tinta" (YouTube TeyquR714aM)

*Perícia de 15/12/2026. Fonte 4K (2160×3840, 24 q/s, VP9) + áudio original opus 48 kHz estéreo.*

**O vídeo:** 105,5 s, 2533 quadros, 288 palavras narradas, 3,36 mi de views e 210 mil curtidas num canal de 43 mil
inscritos (78× a base). História real de vingança no Velho Oeste com reviravolta final sobre a origem de um mascote.

**O que este estudo é:** cada camada do vídeo medida em número, quadro a quadro, com as ferramentas que estão em
`ferramentas/`. Nada aqui é impressão: o que não deu para medir está marcado como limite. A tradução disso em
método de produção é a skill `skill/conto-em-tinta/`.

## O que já tínhamos × o que este estudo fez agora

| Camada | Antes (estudos anteriores e pacote `ink-story-shorts`) | Agora |
|---|---|---|
| Fonte | quadros soltos em HQ | a 4K inteira, os 2533 quadros lidos, nenhum pulado |
| Fala | contagem aproximada | transcrição palavra por palavra com tempo, ritmo por frase, pausas, altura da voz por frase (narrador × personagens) |
| Cortes | "uma tomada até 17 s" | 41 eventos classificados (corte, clarão, montagem), 41 tomadas, sincronia corte × palavra |
| Câmera | descrição dos movimentos | velocidade, escala e rotação por quadro (fluxo óptico); fases segura/deriva/movimento; biblioteca com duração, pico e curva de cada tipo |
| Cadência | suposta "em 2s" no nosso motor | medida: todo quadro é novo (animado em 1s) |
| Cor | 3 paletas gerais | paleta de 8 cores por tomada, luz/saturação/calor/contraste por quadro, receita de cor por cena |
| Sombra | pele medida em 2 quadros | razão sombra/luz por matiz em todas as tomadas (a sombra fica no matiz) |
| Traço | "5 px" | largura por tomada (mediana 3,6 px; 2 a 6,4 conforme o plano), cor do traço, cobertura |
| Grão, vinheta | "grão fino de risografia" (pacote) | medido: **não há grão** (0,04 nível) nem vinheta de pós — o pacote estava errado |
| Foco | "raso no close" | contraste de nitidez por tomada, recortes 1:1 da 4K |
| Legenda | "Poppins Bold 80 px, y = 0,80" (pacote) | fonte identificada por medida (**Futura Bold 73 px**, não Poppins), cor exata, contorno, sombra, corte em cartelas, tempo de entrada e saída, animação de entrada quadro a quadro |
| Som | não medido | loudness, estéreo, voz × trilha, curva da trilha, efeitos fora da fala |
| Composição | contagem aproximada a 2 q/s | decupagem composição por composição a 4 q/s (`dados/decupagem.md`) |
| Régua | nenhuma | **teste de aceite** que mede o nosso vídeo com as mesmas ferramentas: passa 21/21 na própria referência |

## Os achados que mais mudam a nossa produção

1. **Não tem grão, não tem vinheta, não tem hachura de máquina.** O nosso motor tem os três. Saem.
2. **Animado em 1s.** O nosso motor anima personagem "em 2s" (12 poses/s). A referência renova todo quadro.
3. **A largura da linha acompanha o tamanho do objeto** (aberto 2–3 px, close 5–6,4 px), não é fixa.
4. **A sombra própria fica no mesmo matiz** (pele × ~0,5, puxando um fio para o ameixa); o índigo é só da sombra
   projetada no cenário.
5. **A câmera quase nunca para, e quando para o personagem age** (só 3 % dos quadros de câmera parada são estáticos): 24 % do tempo parada, e cada "segura" dura 5 quadros na mediana. O normal é a
   deriva lenta de push-in. Movimentos de 7 quadros com entrada e saída suaves; 22 chicotes com zoom em 105 s.
6. **Corte seco só com motivo** (salto de tempo, tiro, montagem) e sempre no quadro do início de uma palavra.
7. **Legenda sai nas pausas** e entra com passada de escala (0,83 → 1,05 → 1,0 em 3 a 5 quadros).
8. **A trilha fica ~11 dB abaixo da voz**, some na pergunta do porquê e sobe quase ao nível da voz no final.
9. **Borrão de câmera é leve:** a nitidez do quadro cai só 4 % no chicote mais rápido (> 80 px/q); o borrão forte
   é de objeto que passa rápido, não da câmera.
10. **O roteiro tem placar:** o número da abertura vira contador ("dois a menos, faltam quatro"), e a última frase
   relê o título.

## Arquivos

### `dados/`
| Arquivo | O que tem |
|---|---|
| `transcricao.json` | 288 palavras com início, fim e confiança; 42 frases |
| `quadros.csv` | 2533 linhas: luz (média, p5, p50, p95), saturação, calor, contraste, nitidez centro/borda, grão, diferença, histograma, dx, dy, escala, rotação, resíduo, fração parada, legenda |
| `cortes.json`, `planos.json`, `planos.md` | eventos de imagem, tomadas, fases de câmera, sincronia corte × fala |
| `imagem.json` | por tomada: traço (largura, cor, cobertura), paleta de 8 cores, luz × sombra por matiz, grão, foco, vinheta |
| `legenda.json` | 158 cartelas detectadas (142 limpas): tempo, palavras, caracteres, caixa, posição, cor |
| `som.json` | loudness, estéreo, voz × trilha, pausas, ritmo por frase, altura da voz por frase, curva da trilha |
| `medidas.json` | o resumo que o teste de aceite usa (cópia em `skill/conto-em-tinta/kit/referencia/`) |
| `decupagem.md` | uma linha por composição: tamanho, ângulo, o que se vê, luz, como a câmera chega; padrões contados |
| `aceite_na_propria_referencia.md` | a régua rodada na referência: 21 de 21 |

### `pranchas/`
`contato_4qps_1..6.jpg` (um quadro a cada 6, rotulado por tomada) · `cortes_1..2.jpg` (3 quadros antes e 3 depois
de cada corte) · `recortes_1para1_4k.jpg` (rosto, plano aberto, noite e céu a 1:1) · `paletas.jpg` ·
`legenda_entrada_4k.jpg` (a entrada da cartela quadro a quadro) · `legenda_fonte_1para1_4k.png` ·
`legenda_fonte_teste.jpg` (a referência contra as Futuras instaladas).

### `ferramentas/`
`transcrever.py` · `pericia_quadros.py` · `pericia_som.py` · `pericia_planos.py` · `pericia_imagem.py` ·
`pericia_legenda.py` · `juntar_medidas.py` · `aceite.py` (o cabeçalho de cada um diz o que mede e como usar).

## Limites (o que não deu para medir)

- **Efeitos dentro da fala:** sem separar a voz da mistura (Demucs + torch, não instalados) só os efeitos fora da
  fala foram listados. Os tiros dentro da fala aparecem pela imagem (clarão), não pelo som.
- **Tom e andamento da trilha:** o croma nas pausas é quase plano e o andamento estimado (110 bpm) não é confiável;
  descrevi a trilha pelo caráter (tonal, sustentada, sem batida forte) e pelo nível.
- **Órbita e grua:** o fluxo óptico mede bem empurra, recua, pan, tilt, rolagem e chicote; órbita e grua aparecem
  como "paralaxe" (resíduo alto). Estão descritas pela decupagem, olhando os quadros.
- **Como foi feito:** pelas evidências (todo quadro novo, paralaxe real em tomadas longas, 4K de bordas macias de
  ampliação), é vídeo gerado por IA a partir de quadros-chave desenhados. É inferência, não fato.
