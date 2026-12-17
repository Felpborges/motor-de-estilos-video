# Gramática do estilo: documentário de negócios (referência MagnatesMedia)

*Versão 1 · 15/12/2026. Substitui o "Rascunho 1" de 14/12.*

**De onde vêm os números:**
- o vídeo inteiro "The Secret Chinese Company That Owns Everything" (`51fWzJ-A5w4`), 78:46, 25 fps;
- a calibração 1:1 dos primeiros 16,32 s, em que o motor refez a abertura quadro a quadro e foi medido contra ela. SSIM total 0,737 e diferença de cor 0,057; até 6,4 s fica praticamente idêntico;
- os três pareceres do crítico .

**Como ler:**
- **q** = um quadro (40 ms a 25 fps).
- **Posições:** frações do quadro, com x a partir da esquerda e y a partir do topo. "px" quer dizer pixels em 1920×1080.
- **Medido × estimado:** número sem "≈" foi **medido**; "≈" é estimativa a olho.
- **`código`:** o parâmetro do motor que aplica a regra, com o padrão já calibrado (detalhes em `MOTOR.md`).

**Para que serve:**
- Esta gramática ensina a **edição**. Ela não copia o vídeo.
- A estrutura e as medidas vêm da referência. Tema, imagens, texto e marca são sempre nossos (§13).

---

## 1 · As seis leis

1. **A voz manda, a imagem prova.** Cada oração da narração ganha uma prova na tela: arquivo, foto, print, busca, logo, número. A tela nunca "decora": ela mostra a coisa dita, e um pouco antes.
2. **Nada fica parado.** Cerca de 70 % dos planos andam: 35 % aproximam e 35 % afastam. Toda câmera acelera e freia com curva medida, nunca linear "de software". Até a página "parada" do Google respira.
3. **A internet é a língua.** O espectador pesquisa junto. A gramática usa:
   - a busca digitada com cursor;
   - os resultados rolando em degraus de roda de mouse;
   - a seleção azul que grifa um nome;
   - o marca-texto que cresce;
   - a mãozinha do mouse.

   É a forma de dizer "isto é verificável".
4. **Textura sempre ligada, e por plano.** Todo plano leva grão, linhas de varredura com período próprio, vinheta e aberração cromática nos desfoques. Imagem limpa de computador é defeito. O período das linhas muda com o tipo de plano (§7).
5. **A tela é monocromática; a cor é da marca.** As telas têm saturação de 0,03 a 0,08. Só o logo, a tarja e o destaque têm cor. As fotos ficam em P&B, mas preservam os vermelhos.
6. **Transição é pontuação.** Quase 60 % das trocas são corte seco. Efeito de transição só marca uma **troca de mundo**:
   - arquivo → motion: queima;
   - motion → tela: glitch;
   - tela → rede: lente;
   - ênfase: flash branco.

---

## 2 · Montagem e ritmo

**Unidade-padrão:** ≈ 1 plano por oração, de 2 a 3 s (6 a 9 palavras), com push-in ou pull-out lento.

**Números do vídeo inteiro:**
- planos reais: mediana **2,32 s**, média 3,76 s, p10 0,68 s, p90 7,30 s;
- 625 dos 1.871 segmentos têm 1 a 4 quadros: são flashes e glitches.

**A fala é constante, a montagem não.** A narração anda a ≈ 3,1 palavras/s (≈ 186/min) o vídeo inteiro, enquanto os cortes por minuto variam de **9,5 a 26,6** conforme o capítulo. Quem decide a velocidade do corte é o **tipo de frase**:

| Tipo de frase | Montagem | Medida |
|---|---|---|
| Enumeração ("A, B e C") | 1 corte por item citado | 0,3 a 0,8 s por item (média de 0,34 a 0,63 s) |
| Suspense ou pergunta ("quem é…?") | rajada de buscas no Google | 0,4 a 0,6 s cada |
| Tensão de mercado | estrobo: 6 q de arquivo + 1 q creme ≈#FBF8E6 | ciclo de 7 q por ≈ 3,5 s |
| Explicação de mecanismo | **uma** sequência 2.5D contínua | 15 a 87 s |
| Ênfase de uma frase | cartão de tipografia ou recorte com caixa de citação | 1 a 5 s / 6 a 12 s |
| Abertura dramática | montagem de 0,12 a 0,36 s com queimas | — |
| Respiro (cartão de capítulo, mini break, tela final) | sem narração | 14 a 31 s |

**Regras:**
- Plano < 0,5 s só em rajada (enumeração, suspense, estrobo). Fora dela, o mínimo é ≈ 0,7 s (p10).
- Cada capítulo tem ritmo próprio (C1 26,6 cortes/min; C9 9,9). Escolha o ritmo pelo conteúdo do trecho, não por gosto.

---

## 3 · Sincronia voz × imagem

| Evento | Regra (medida) |
|---|---|
| Entrada da narração | **no corte**: a voz entra 0,02 s depois do corte para a tela do Google |
| Logo de uma marca citada | aparece **0,1 a 0,5 s antes** de o nome ser dito (mediana de 4 q) |
| Grifo (seleção azul) de um nome | ≈ **0,4 s antes** de o nome ser dito |
| Texto digitado | **é** o trecho falado; começa ≈ 0,2 s depois da 1ª palavra dele |
| Glitch depois de um "mas" | ≈ 0,5 s depois do "mas" |
| Silêncio | uma única pausa longa no gancho: **2 s** depois do nome, cobertos por manchetes (uma a cada ≈ 0,3 s) |
| Whoosh | termina no corte e começa 0,9 × a duração antes (`som`: `whoosh`) |
| Impacto grave | no corte que abre a seção e em cada troca de foto |
| Teclado | uma tecla por caractere, a cada ≈ 26 ms |

---

## 4 · O molde da abertura (0 a 16 s): o vocabulário que o motor já faz

É a sequência calibrada 1:1. Cada beat tem uma função dramática, e o molde de voz está em `ROTEIRO-E-GANCHOS.md` §6c.

| t (s) | Beat | Tipo no motor | Duração | Função |
|---|---|---|---|---|
| 0,00 | preto | `preto` | 2 q | silêncio antes do ruído |
| 0,08 | barras de TV com defeito | `barras_tv` ou `arquivo` com sequência | 9 q: 3 de sintonia + 3 de barras + 3 cinzentos | "isto é arquivo, é real" |
| 0,44 | arquivo de TV, plano médio, legenda | `arquivo` | 2,36 s | voz de terceiro: pergunta à plateia |
| 2,80 | arquivo de TV, plano aberto, selos sobre as mãos | `arquivo` + `selos` | 2,64 s | prova social da ignorância |
| 5,44 | **queima** | transição `queima` | 6 q | troca de mundo: arquivo → motion |
| 5,44 | 4 fotos P&B emolduradas sobre brasa | `moldura_fogo` | 0,56 s × 3 + 1,32 s | trailer mudo: lugar, produto, bastidor, conflito |
| 7,68 | **glitch** | transição `glitch` | 13 q | troca de mundo: motion → tela |
| 7,68 | página inicial do Google | `google_home` | 2,28 s | o narrador entra no corte: "o conhecido" |
| 9,96 | close da busca digitada | `busca_digitando` | 1,68 s | a frase dita vira texto |
| 11,64 | resultados em perspectiva | `resultados` | 1,36 s | expectativa do óbvio |
| 13,00 | **lente** | transição `lente` | 2 q + chegada do plexo | troca de mundo: tela → rede |
| 13,00 | plexo com 3 logos e tarjas | `plexo_logos` | 3,32 s | o óbvio em tríade (logo antes do nome) |
| 16,24 | glitch → ranking → nome grifado → manchetes | (ainda não no motor, §12) | — | virada ("mas") e revelação |

---

## 5 · Câmera: as curvas medidas

| Plano | Movimento (medido) | `código` |
|---|---|---|
| Arquivo, plano médio | quase parado: zoom 1,0003/q | `arquivo.zoomPorQuadro` |
| Arquivo, plano aberto | aproximação linear de 1,0017/q (4,3 %/s) | idem |
| Arquivo/stock em geral (vídeo inteiro) | push-in em 35 % (mediana +0,225 %/q, total ≈ +15 %), pull-out em 35 % (mediana −0,33 %/q, total ≈ −27,5 %), parado em 30 % (\|z\| ≤ 3 %) | idem |
| Fotos emolduradas | cada foto aproxima 1,0025/q; troca por corte seco | `moldura_fogo.zoomPorQuadro` = 1,0025 |
| Página do Google | zoom com aceleração e freio: a velocidade sobe de 0,82 a 1 até 1/3 do plano e cai em reta até 0. Total ×1,375 em 2,04 s, puxando para a âncora (0,498; 0,437). Entra desfocada e foca em 17 q. A mãozinha entra em 0,70 s e chega à caixa em 1,0 s | `google_home.zoomTotal`, `ancora`, `dur`, `maoEntra`, `maoChega` |
| Close da digitação | a câmera corre para a direita a **2,17 % da largura/q** enquanto digita e por mais 6,6 q; depois cai para 0,17 %/q. A parada é **seca**: o freio suave piorou o erro | `panDigitando`, `panDepois`, `panFreio` = 0 |
| Resultados | página plana em perspectiva fixa. Entra ainda rolando (≈ 100 px/q) e roda em **degraus de roda de mouse**, em fração da altura por quadro: −0,019 / −0,058 / −0,143 / −0,155 / −0,118 / −0,069 / −0,029, com pausa de 6 q. Sai girando e recuando: −1,30 / −3,00 / −7,74 °/q, zoom 0,981 / 0,951 / 0,927 | trilha medida em `presets/resultados.json` |
| Plexo (chegada pela lente) | recuo muito rápido com freio exponencial: zoom/q 0,63 → 0,95 (q7) → 0,990 (q20) → 0,996 (q35) → 0,9989 (q70). Nunca para. Contragiro de −13, −7, −5,7, −4… até 0 °/q (total ≈ −52°). Deriva para a esquerda de −0,004 a −0,0006 da largura/q. Foco de 3 → 255 em 10 q | tabelas `RECUO` e `GIRO` em `plexo.js` |
| Rede de ícones (catálogo T10) | push-in forte até atravessar (z +48 % a +481 %) | (a construir) |
| Tipografia cinética (T08) | push-in de 0,2 a 0,6 %/q | (a construir) |

**Regras:**
- O movimento nunca é linear "de keyframe" quando a referência acelera ou freia. Use a curva medida.
- Desfoque de chegada (foco "procurando") nos planos de tela e de rede: entra mole e foca em 8 a 17 q.
- A **profundidade de campo** só desfoca o que está fora da faixa de foco. Pixel em foco fica nítido; isso foi corrigido no motor e mediu 264 contra 265 de nitidez na referência.

---

## 6 · Transições

Todas são definidas por **k = quadro − quadro do corte**. No `roteiro.json`, `antes` e `depois` são os segundos da janela em volta de `t`.

### 6.1 As que o motor já faz (calibradas quadro a quadro)

| Tipo | Janela | Quadro a quadro |
|---|---|---|
| `corte` | 0 | troca direta (≈ 60 % das trocas) |
| `queima` | k −2 … +3 (`antes` 0,08 · `depois` 0,16) | **−2**: rampa de luz da esquerda (vinho → vermelho → laranja → amarelo → creme) somada a A · **−1**: frente de luz amarela e creme entrando pela direita, inclinada ≈ +22° da vertical · **0**: branco puro · **+1, +2**: B tingido de vermelho-rosado, com a luz saindo pela direita · **+3**: B em "tela" com luz amarela à direita · **+4**: B limpo |
| `glitch` | k −6 … +6 (`antes` 0,24 · `depois` 0,28) | **−6 a −4**: fatias horizontais deslocadas em x (2 a 2,5 % da largura) e fios tracejados · **−3**: duas dobras verticais e um vão escuro, datamosh de macrobloco · **−2**: branco da metade para baixo · **−1**: dobra de +0,44 e faixas brancas · **0, +1**: B dobrado e borrado + datamosh (sub-linhas de 4 a 18 px; a imagem que sai esticada, só roxo e magenta nos canais cruzados) · **+2**: branco · **+3**: branco em cima e página arrastada clara · **+4**: datamosh · **+5**: logo em fatias de 10 px e faixa clara · **+6**: fatias leves só no logo e nos botões |
| `lente` | k −1 … 0 (`antes` 0,04 · `depois` 0,04) | **−1**: redemoinho com anéis concêntricos e aberração cromática sobre A · **0**: B entra com franja cromática. O resto (recuo, contragiro, foco) é a chegada do plano seguinte |
| `flash` | 1 q (`antes` 0 · `depois` 0,04; 0,08 para 2 q) | um quadro branco puro entre A e B |
| `estouro` | 5 a 8 q (ex.: `antes` 0,12 · `depois` 0,16) | A superexpõe até o branco, 1 q de branco puro, B nasce do branco |
| `fade` | 25 a 40 q de cada lado | A escurece até o preto e B clareia do preto. Segure o preto com um plano `preto` entre os dois (1 a 6,5 s nos cartões de capítulo) |

**Camada de luz filmada:**
- Queima e fogo saem muito melhores com uma **camada filmada**: luz sobre preto, de banco de imagens **licenciado**.
- O conversor `scripts/camada_de_luz.py` transforma a camada no formato do motor (`seq` na transição, `fogoSeq` nas fotos), aplicado como "tela".
- O procedural serve para rascunho. O crítico reprovou o fogo procedural ("fogo de computação gráfica") e a queima procedural ficou só "próxima".

### 6.2 As que faltam no motor (especificação do catálogo)

| Transição | Aparência | Duração | Quando |
|---|---|---|---|
| Túnel radial (zoom streak) | raios radiais desfocados na cor do trecho | 2 a 5 q | entrada de bloco, antes de tipografia |
| Zoom-through | push-in acelerado num ícone, pupila ou ponto até atravessar | 4 a 15 q (z de +300 % a +3090 %) | ligar conceito e cena |
| Estática de TV | cinza → azul → escuro com ruído | 3 q | saída de arquivo de TV |
| Whip horizontal | rastros de desfoque de movimento | 6 q | fim de bloco |
| Wipe diagonal creme | papel ≈#F3E3C0 cobre em diagonal | ≈ 6 q | identidade de um capítulo |
| Wipe circular com aro ciano | círculo cresce com aro ≈#3FE0D0 de 1 % da altura | ≈ 6 q | identidade de um capítulo |
| Papel rasgado | rasgo irregular revela a camada de baixo | 4 a 8 q | troca de assunto |
| Painel de luz branca | retângulo branco girado ≈ 30° varre ≈ 40 % do quadro | 3 a 8 q | revelar recorte ou ícone |
| Dissolve | fusão | 2 a 3 q | sequência de prints |

---

## 7 · Acabamento (a textura de cada plano)

O motor finaliza cada plano com o seu próprio acabamento e depois mistura os dois planos já acabados na transição. Os valores abaixo são os padrões do motor, já calibrados.

| Plano | Grão | Linhas de varredura | Vinheta | Outros |
|---|---|---|---|---|
| Arquivo de TV | 0,014 | período **4,94 px** · amplitude/luma medida de 12,8 % (médio) a 19 % (aberto) | 0,35 | preto levantado (+0,025), teto 0,80, gama 1,45, mole ≈ 1,5 px |
| Fotos emolduradas | 0,006 | 13,6 px, fracas (0,02) | 0 com camada filmada | foto crocante (máscara de nitidez), P&B que mantém os vermelhos, moldura acesa pela brasa (perfil medido de 11 pontos) |
| Página do Google | 0,006 | **5,6 px, na própria página** (crescem com o zoom), 0,34 | 1,0 (raio 0,5) | foco procurando em 17 q, piso de desfoque 1,8 px |
| Busca digitada | 0,006 | **9,3 px na página**, 0,2 | 0,35 deslocada para cima (`vinhetaCentro` [0; 0,25]) | profundidade de campo: máx. 3,5 px, mais forte perto (×1,3) |
| Resultados | 0,006 | 18,7 px, 0,055 | 0,5 | teto 0,7, pretos tingidos ([.01, .04, .03]), DoF por distância real no plano |
| Plexo | 0,0036 | 18,9 px, 0,05 | **0,65 deslocada** (`vinhetaCentro` [0,05; 0,16]) | névoa clara fora do centro (`nevoaCentro` [0,25; 0,25]), bloom leve, aberração na chegada |
| Barras de TV | 0,02 | 9 px | 0,2 | 3 q de sintonia, 3 de barras limpas, 3 cinzentos; o chiado procedural ainda sai em blocos (a ref. tem neve analógica macia) |

**Regras de textura:**
- As linhas de tela gravada (Google, busca) ficam **desenhadas na página** e crescem com o zoom, como numa gravação de monitor.
- Legenda e selos sobre arquivo **não** levam linhas de varredura: a camada de sobreposição fica limpa. O texto da tarja no plexo leva.
- Sobreposições (legenda, selos, logos, tarjas) entram **acima** da gradação, com a cor cheia.
- Aberração cromática só nos desfoques: bokeh, notas, chegada da lente.

---

## 8 · Tipografia e sobreposições

| Elemento | Especificação (medida) |
|---|---|
| Busca digitada | Montserrat **600** em caixa-alta, corpo 0,089 da altura (≈ 96 px), branco #ffffff, espaçamento 0, traço/altura 0,171. Digita **1,9 caractere/q** desde o 1º quadro; as 1 ou 2 letras novas entram a 38–58 % com leve arrasto. O **cursor pisca** depois de digitar: 8 q aceso, 8 q apagado |
| Legenda de arquivo | Inter 400, 44 px, espaçamento 1,07 px, branca #f6f1f2, **sem sombra**, linha de base em y = 963 px, desde o 1º quadro |
| Tarja do logo (plexo) | traço de **pincel seco** vermelho (núcleo #c6393d, saturação 0,53–0,68), altura de 94 a 110 px; pontas irregulares, nunca pílula. O nome em Montserrat 600 branco "gasto" ocupa ≈ 95 % da largura. Revela da esquerda em **8 q**, com a área crescendo 10 / 30 / 50 / 65 / 80 / 90 / 97 / 100 %, 3 q depois do logo |
| Logo no plexo | nasce **desfocado de lente**, redondo, e foca em ≈ 6 a 10 q. Os logos entram a cada ≈ 13 q (0,52 s), em x ≈ 0,25 / 0,55 / 0,85 (espaço de 0,29 da largura), logo em y 0,405 e tarja em y 0,545, com a fileira descendo ≈ 2° |
| Selo sobre arquivo | disco branco #f0f1f3, anel azul #2372ca (núcleo #3f93f0), ícone na cor do anel com 1,21 raio de altura e halo branco em "tela" (g₀ ≈ 0,12, σ ≈ 0,72). **Diâmetro de 0,062 a 0,083 da largura.** Entrada "pop": escala 0,62 → 1,04 → 1,2 → 1,2 → 1,12 → 1,04 → 0,99 → 0,98 → 1, em 9 q. Sai só esmaecendo, em linha reta |
| Página do Google | tema escuro #1d1e20, logo branco-acinzentado #d4d6da (brilho 1,16), botões #26282b com texto #d6d8dc |
| Resultados | o CSS real do Google ×3,125: perguntas a 50 px a cada 150; URL 14, título 20 e trecho 14 (×3,125); títulos azul-claro #b8ceff (o #8ab4f8 sai escuro pela gradação) |
| Tipografia cinética (catálogo T08) | sans **condensada** ultra-bold em caixa-alta (tipo Bebas/Anton), tracking 0 a −1 %. Frase-título com 0,106 da altura em ≈ 81 % da largura; número empilhado com linha central vermelha #FD0100 de 0,32 da altura; data gigante amarela #FDE600 de 0,76 da altura |
| Manchete com marca-texto (T04) | página branca, título serif preto, close inclinado −5 a −10° com profundidade de campo rasa; **o marca-texto cresce da esquerda para a direita** atrás da frase-chave. Cor por trecho: vermelho, amarelo ≈#FFE23A, laranja ≈#F28C28 ou lilás |
| Seleção que troca a palavra | caixa ciano ≈#00E5FF e texto azul por 3 a 5 q; depois a palavra é trocada ou completada |

---

## 9 · Cor

- **A paleta muda por capítulo.** Cada trecho troca o fundo-base e a cor de destaque, e os tipos de plano se repetem com a cor do trecho. A tabela completa está em `CATALOGO-DE-PLANOS.md` §0. Exemplos: duotone vermelho/preto; campo vermelho com anotação amarela; carvão com grade vermelha fina; grunge com verde neon; lavanda superexposta no fecho.
- **Telas:** quase monocromáticas (saturação 0,03 a 0,08), com cor só no logo e na marca.
- **Fotos:** P&B de contraste alto que **mantém os vermelhos**; o fogo esquenta o pé (média #651414, ≈ 20 % quase preto na faixa de baixo).
- **Fundo grunge** em quase todo motion: grão, arranhões e poeira. Fundo chapado e limpo só no capítulo final (lavanda superexposta).
- **Destaques:** vermelho #FD0100 para número; amarelo #FDE600 ou #FFE23A para texto e marca-texto; ciano #00E5FF para seleção.

---

## 10 · Som

**Medido na referência.** O mixer `som.py` aplica o que já bate.

| Camada | Regra |
|---|---|
| Master | **−11,5 LUFS** integrado, pico ≤ −1 dBFS, estéreo largo (correlação L/R 0,93) |
| Narração | é a régua (−8 a −11 LUFS momentâneo). Voz masculina grave (F0 ≈ 110 Hz). Uma voz sintética aguda (F0 173 Hz) deixa um buraco em 100–126 Hz que a mixagem não conserta: prefira a gravação do apresentador |
| Áudio de arquivo | ≈ 4 dB abaixo da narração e **soando como TV**: banda de 120 Hz a 1,2 kHz a 12 dB/oitava, com centroide ≈ 480 Hz e 2–6 kHz em −23 dB. Morre no corte da queima (fade de 30 ms) |
| Trilha | ≈ 17 dB abaixo da narração. Discreta sob o arquivo; tensão aberta em estéreo depois da queima; grave de 100–126 Hz contínuo sob a narração |
| Efeitos | ≈ 13 dB abaixo da narração e nunca por cima da voz |
| Chiado das barras | −32 LUFS, sem agudo acima de ≈ 8 kHz |
| Queima | whoosh agudo (−15,9 LUFS, centroide ≈ 866 Hz, largo: correlação 0,74), com um **sub-grave enorme** logo depois (+28 dB de sub sobre os médios) |
| Fotos | cama aberta (−15,7 LUFS, correlação 0,58) e um impacto grave em cada troca de foto |
| Glitch | ruído digital (−19,5 LUFS, centroide ≈ 136 Hz) com 150 Hz a 2 kHz presentes, não só sub |
| Narração entra | golpe de grave no mesmo corte |
| Digitação | uma tecla por caractere |
| Plexo | um estalo em cada logo; golpe de grave ≈ 0,36 s depois da entrada; grave de 80–100 Hz presente |

**Ainda não batem no `som.py`** (parecer r3 do crítico; o valor de referência está na linha correspondente da tabela acima):
- **S2, cama grave:** 100–126 Hz sob a narração e 80–100 Hz no plexo estão de 8 a 17 dB abaixo.
- **S4, queima:** grave demais e estreita (centroide de 293 Hz, correlação 0,94).
- **S5, glitch:** virou só sub (centroide de 81 Hz).
- **S6, cama das fotos:** −21,4 LUFS (ref. −15,7).

---

## 11 · Roteiro ↔ imagem

O estudo completo está em `ROTEIRO-E-GANCHOS.md`. Para a edição, o que manda é:
- **Gancho** de até ≈ 30 palavras e ≈ 11 s de narração: o conhecido → "mas" → o nome desconhecido. Depois, **2 s de silêncio** com manchetes.
- As **4 fotos sobre fogo** são os 4 pilares da história: lugar, produto, bastidor e conflito.
- A **busca digitada é a frase dita**. Os **3 logos** são as 3 marcas óbvias, cada uma antes do nome.
- Paradoxo antes de 0:35, tese de até 5 palavras e uma metáfora-mestra que volta no fim.
- **Capítulos:**
  - cada um abre com âncora visual (ano gigante, contraste ou regra × exceção) e fecha com cliffhanger;
  - entre eles, cartão de capítulo com trilha de 15 a 20 s;
  - a paleta muda a cada capítulo.

---

## 12 · O que o motor faz hoje e o que falta

**Faz, calibrado:**
- **Planos:** `preto`, `barras_tv`, `arquivo` (com legenda e selos), `moldura_fogo`, `google_home`, `busca_digitando`, `resultados` e `plexo_logos`.
- **Transições:** `corte`, `queima`, `glitch`, `lente`, `flash`, `estouro` e `fade`.
- **Camadas filmadas:** em transições (`seq`) e nas fotos (`fogoSeq`).
- **Som:** mixer com a narração.

**Pontos fracos conhecidos** (use a alternativa no vídeo final):

| Ponto | Situação | Alternativa |
|---|---|---|
| Fogo procedural | reprovado pelo crítico | camada filmada licenciada (`fogoSeq`) |
| Queima procedural | "próxima" | camada filmada (`seq`) |
| Barras procedurais | "próximas" | sequência de um clipe licenciado em `arquivo` |
| Notas do plexo | desenhadas, reprovadas | `notaImg` com a foto de uma cédula |
| Plexo | procedural; a geometria nunca casa ponto a ponto | — |
| Glitch | aleatório por natureza | — (o que se iguala é a estrutura e a estatística) |

**Falta construir** (especificação pronta no catálogo, em ordem de prioridade):

| Ordem | Tipo | Onde está a spec |
|---|---|---|
| 1 | T04 matéria/manchete com marca-texto | §1 do catálogo |
| 2 | T08 tipografia cinética condensada | §7.2 |
| 3 | T22 cartão de capítulo | §7.3 |
| 4 | T07 recorte P&B sobre campo de cor | §7.1 |
| 5 | T12 mapa | §7.4 |
| 6 | T10 rede de ícones | — |
| 7 | T11 logo 3D neon | — |
| 8 | T14 sequência 2.5D longa | — |
| 9 | T05 grifo/seleção sobre o ranking | — |
| 10 | manchetes em rajada | — |

As transições da §6.2 também faltam. Um vídeo longo completo precisa de pelo menos T04, T08, T22, a rajada de manchetes e o grifo.

**Como acrescentar um tipo** (contrato em `MOTOR.md`):
1. Função `async tipo(ctx, p)` → `{ acabamento, desenhar(tl, alvo), sobre? }`.
2. Determinística: nada de relógio nem estado acumulado; `render.mjs determinismo` precisa passar.
3. Padrões medidos no código.
4. Quando houver a referência, calibrar contra ela como na abertura (SSIM por plano e diferença de cor).

---

## 13 · O que copiar e o que nunca copiar

**Copiar (é a gramática):** estrutura, ritmo, curvas de câmera, receitas de transição, regras de textura, tipografia como especificação e relações de sincronia e de nível de som.

**Nunca copiar (é o vídeo deles):**
- as imagens da referência: arquivo, fotos e as camadas de fogo, queima e barras extraídas dela (em `assets/cal/`, uso interno de calibração);
- o texto e as frases deles;
- as marcas do canal: logo "M", pinguins, "A MAGNATESMEDIA MOVIE" e a paleta dourada do mini break;
- o tema deles.

**Imagens nossas:**
- Use licença livre (Wikimedia Commons: domínio público, CC0, CC BY, CC BY-SA) com `creditos.json` e crédito na descrição, imagem própria, ou banco licenciado.
- Logos de empresas entram em uso editorial, citando a marca.
- Camadas de luz (fogo, light leak, estática): banco de imagens com licença comercial.
