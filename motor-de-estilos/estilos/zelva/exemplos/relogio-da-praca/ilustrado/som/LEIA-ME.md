# O relógio da praça: som refeito e narração (15/12/2026)

A imagem é a mesma do vídeo entregue (`../relogio-da-praca-ilustrado.mp4`). O som saiu todo e entrou de novo:

- **Narração:** voz sintética, não a do autor.
- **Efeitos:** gravados de verdade, no lugar dos que eram sintetizados.
- **Trilha:** nova.
- **Legendas:** realinhadas com a fala.

Arquivo final: **`relogio-da-praca-narrado.mp4`** (1080×1920, 24 fps, 45,2 s).

## Vozes (ElevenLabs v4, presets do Higgsfield)

| papel | voz | observação |
|---|---|---|
| narrador | **Orion** | F0 mediano 131 Hz em português (a regra é 100–137 Hz), grave e calmo; andamento 1,08× (a voz fala ~2,2 palavras/s, as referências ~2,6) |
| prefeito ("Conserta isso hoje!") | **John** | tag `[shouting]` |
| o velho ("Sem barulho.") | **Gideon** | tag `[whispers]`, 7 dB abaixo da narração |
| a neta ("Vai!") | **Luna** | tag `[excited]` |

A voz clonada do autor, que aparece na lista de vozes, **não foi usada**.

### Pronúncia: três falas precisaram de outra grafia

A voz é um preset em inglês lendo português. Cada fala foi conferida transcrevendo com o faster-whisper.

| texto | o que a voz dizia | o que resolveu |
|---|---|---|
| "Ele cai" | "Elezai" / "Ele sai" | escrever **"Ele kai"** |
| "Bate as asas" | "assas" (s surdo) | escrever **"azas"** |
| "Entre as engrenagens" | "Ontre", no começo da frase | gerar **"Ali, entre as engrenagens…"** e cortar no silêncio depois de "Ali" |

O que ficou valendo está em `voz/`. A legenda continua com a grafia certa, porque o texto das cartelas é o original.

### Sotaque: revisão de 15/12 (pedido do autor)

O autor ouviu sotaque de Portugal, principalmente na contagem dos dias. A medida confirma: em todo "dia"/"dias" o d saía seco (0 ms de chiado). O brasileiro é africado, o [dʒ] de "djia".

Sete falas foram regeradas com a tag `[Brazilian Portuguese accent]` e a grafia que força o africado:

| fala | grafia mandada para a voz | chiado no "di"/"ti" (antes → depois) |
|---|---|---|
| Dia cinco | "Djia cinco." | 0 → 50 ms |
| Dia doze | "Djia dôzi." | 0 → 60 ms |
| Dia dezenove | "Djia dezenóvi." | 5 → 40 ms |
| No dia vinte e um… | "No djia vintchi e um, …" | "dia" 35 → 80 ms acima da vogal; "vinte" 75 → 110 ms |
| Vinte e um dias parado | "Vintchi e um djias parado." | "vinte" 55 → 115 ms; "dias" 60 → 110 ms |
| Há três dias… dezessete | "Há três djias, … dezessétchi." | "dias" 15 → 50 ms |
| Todo dia… | "Todo jia, …" | 30 → 40 ms (melhora pequena) |

**O que funcionou:**
- A tag sozinha não muda nada.
- "Djia" sem a tag embola ("Já doje").
- As duas juntas funcionam.

As versões antigas ficaram guardadas como `*_ptpt.mp3` (pasta de trabalho). As medidas vêm de `scripts/sotaque_dia.py` e `scripts/chiado_janela.py`.

## Como foi montado (scripts em `scripts/`)

1. **`montar_voz.py`** — põe cada fala no início do seu trecho de cartelas, que é o beat de imagem:
   - se a fala não cabe no trecho, acelera até 1,22×;
   - a pausa entre falas é de 0,34 s e encolhe até 0,18 s quando a fala está atrasada;
   - o volume de cada fala é igualado e depois recebe o ganho do papel: sussurro −7 dB, grito +2 dB, ninho/armário −2 dB, fecho −1,5 a −2 dB.

   Resultado: atraso máximo de 0,25 s em relação à imagem, e a voz ocupa 85 % do tempo.
2. **Transcrição** da faixa de voz com tempo por palavra (`transcrever.py` do kit).
3. **`retimar_cartelas.py`** — cada cartela entra na 1ª palavra que ela mostra:
   - dentro da mesma fala, as cartelas encostam;
   - "No dia 21," e "o menor" viraram uma cartela só, porque a fala diz as duas de uma vez e a segunda ficaria 0,3 s na tela.
4. **`montar_som.py`** — é o `montar.py` lendo as cartelas novas. O empurrão de câmera continua nos pontos de imagem originais: ele é câmera, não legenda, e quando seguiu as cartelas o teste reprovou o movimento.
5. **`mixar.py`** — narração, trilha, efeitos e ambiente:
   - **efeitos de câmera:** swish em cada um dos 21 chicotes, com pico 1 quadro depois do corte, já debaixo da fala, mais 5 whooshes ou brilhos;
   - **efeitos de ação:** 30, entre eles ferramentas, porta, relógio travando, relógio de bolso, pisão do prefeito, escada, armário, piados, pulinhos, queda, asas, corda, o tique que volta e o sino;
   - **ambiente:** praça do lado de fora, sala de madeira do lado de dentro;
   - **trilha:** compressão lenta de 30 % e ducking de 2 dB, 18 dB abaixo da voz;
   - **saída:** −16,5 LUFS.

   A lista de cada efeito, com quadro e nível, está em `efeitos.json`.

## Fontes

- **Efeitos:** Epidemic Sound, via Higgsfield, 20 faixas em `efeitos/`, uma descarga cada **para este vídeo**. A licença não deixa reaproveitar em outro vídeo: um vídeo novo baixa de novo.
- **Trilha:** `trilha/trilhaB.mp3`, gerada no ElevenLabs Music v2.5.
  - Das 4 gerações, é a única sem pulso regular que cresce no final feliz.
  - Ela é **maior** (sol, terminando em ré), não menor como pede o `som.md`. Pedi tom menor explicitamente em 3 das 4 gerações e as 4 saíram em maior.

## Resultado do teste de aceite (`aceite/aceite.md`), versão com sotaque revisado

**61 de 66 dentro da faixa.** Todas as medidas de som e de fala passam:

| medida | valor | faixa das referências |
|---|---|---|
| LUFS | −16,69 | −18,1 a −14,7 |
| LRA | 3,9 | 2,8 a 4,8 |
| voz − trilha sob a fala | 17,7 dB | 12,5 a 23,1 |
| efeitos fortes sob a fala | 76 % | 63,5 a 95 % |
| variação da trilha | 6,6 dB | 5,3 a 11,5 |
| legendas: buraco | 0,083 s | 0,062 a 0,146 |
| legendas: cobertura | 0,90 | 0,78 a 0,94 |
| pausa entre frases | 0,32 s | 0,31 a 0,45 |

Três falhas obrigatórias. As três são de **imagem**, e o desenho não mudou:

- **Resíduo de câmera:** `camera.residuo_local_mediana_px` = 2,98 (faixa 3,36 a 9,48). Já existia.
- **Área lisa:** `area_lisa` = 0,430 (faixa 0,457 a 0,680; `criterio_desenho.md`). Já existia.
- **Traço por tomada:** `traco.por_tomada_p25_p75[0]` = 4,995 (teto 4,9).
  - Na versão anterior, com os mesmos quadros, deu 4,39.
  - A diferença vem da divisão automática em tomadas, que muda de uma rodada para outra. A legenda está presente nos quadros amostrados nas duas versões.
  - A medida fica no limite pela mesma causa da área lisa: linha grossa e hachura demais no desenho.

As três se corrigem refazendo o vídeo com o ajuste já testado nos 3 planos (`../../teste-simplificacao/`).

A versão anterior, com o sotaque de Portugal na contagem, ficou como `relogio-da-praca-narrado-v1-sotaque-pt.mp4`, para comparação.

## Custo

37 créditos do Higgsfield na 1ª versão, mais 7,4 na revisão de sotaque (23 tomadas curtas):

- falas e retomadas: ≈ 10;
- 4 trilhas: ≈ 27.

Os efeitos não custam créditos: saem da franquia do Epidemic Sound.
