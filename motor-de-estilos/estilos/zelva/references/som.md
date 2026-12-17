# Som: medido nas faixas separadas das 5 referências

**Como foi medido.** O áudio ORIGINAL em inglês de cada vídeo (`estudo/zN-…/fonte/audio_original_en.flac`) passou por três ferramentas:
- **`separar_fontes.py`** usa o Demucs htdemucs para separar 4 faixas em `fonte/faixas/`: voz, bateria, baixo e outros. As 4 somadas refazem a mistura com resíduo de −30 a −32 dB.
- **`analisar_fontes.py`** mede a cama POR BAIXO da fala, a curva da música, o pulso, a tonalidade e cada efeito, inclusive os que ficam debaixo da voz. O resultado está em `estudo/fontes.md`.
- **`folhas_efeitos.py`** monta a folha que mostra, para os 10 efeitos mais fortes de cada vídeo, os quadros de antes, do pico e de depois (`zN-…/dados/efeitos_zN-….jpg`).

**Loudness e estéreo** vêm de `pericia_som.py`, na mistura.

> A medição anterior, feita na mistura e só nos buracos da fala (`trilha.md`), errou três coisas:
> - pôs a cama a 8–11 dB sob a voz;
> - contou 9–15 efeitos;
> - viu a música "sumir e voltar".
>
> As três vinham do rabo da voz e dos efeitos misturados à cama. Os números abaixo substituem os dela.

## 1. Os números (faixa dos 5)

| Medida | z0 | z1 | z2 | z3 | z4 | Alvo |
|---|---|---|---|---|---|---|
| Loudness integrado (LUFS) | −17,3 | −15,5 | −15,7 | −17,2 | −16,7 | **−16,5 ± 1** |
| Pico real (dBTP) | −0,97 | −0,89 | +0,04 | −0,63 | −1,41 | ≤ −1,0 (z2 clipa: não copie) |
| LRA (LU) | 3,5 | 4,3 | 3,3 | 4,0 | 3,9 | ≤ 5 (narração comprimida, nível plano) |
| Estéreo (correlação E/D) | 0,994 | 0,986 | 0,988 | 0,984 | 0,991 | mono ou quase |
| **Voz − música por baixo da fala** | 20,1 | 19,6 | 16,4 | 15,1 | 20,4 | **15 a 20 dB** |
| Ducking (música nas pausas − música sob a fala) | 1,7 | 2,0 | 1,1 | 2,5 | 3,3 | **1 a 3 dB**: a cama quase não abaixa |
| Variação da música (p90 − p10 das janelas de 4 s) | 6,8 | 8,1 | 6,8 | 8,2 | 9,9 | **7 a 10 dB**: cama quase plana |
| Tonalidade da música | mi menor | dó# menor | mi menor | ré maior | lá menor | **menor** (4 de 5) |
| Batida (ataques na grade do pulso; acaso ≈ 0,24) | 0,23 | 0,32 | 0,26 | 0,21 | 0,24 | **sem batida** |
| Centroide da música | 1,66 kHz | 1,41 | 1,08 | 1,26 | 1,79 | 1,1 a 1,8 kHz |
| Efeitos fortes | 47 | 50 | 90 | 61 | 35 | **35 a 90 por vídeo** |
| … por minuto / por composição | 26 / 0,57 | 33 / 0,78 | 54 / 1,15 | 42 / 1,05 | 24 / 0,60 | **24 a 54 por min; 0,6 a 1,15 por composição** |
| … debaixo da fala | 87 % | 80 % | 78 % | 84 % | 71 % | **~80 %** |
| … pico contra a voz (mediana) | −0,4 | −5,7 | −7,8 | −5,2 | −5,7 | **−8 a 0 dB**: tão alto quanto a voz |

**Efeito forte** = ataque na faixa de bateria ou de outros que sobe ≥ 12 dB sobre a linha de base de 2 s da própria faixa e chega a ≥ −15 dB do nível da voz. O pico é medido em janelas de 20 ms, contra a mediana da voz em 20 ms.

## 2. A cama musical

- **Quase plana e baixa:** fica 15–20 dB abaixo da voz enquanto alguém fala e abaixa só 1–3 dB quando a voz entra.
  - Do começo ao fim, varia 7–10 dB.
  - Não há "silêncio dramático" nem crescendo no clímax.
- **Tonal, sustentada, sem batida:** cordas ou sintetizador.
  - Os ataques da faixa de bateria NÃO caem numa grade de tempo: a fração na grade é igual à do acaso.
  - A percussão que existe é efeito, não ritmo.
- **Tom menor** em 4 de 5 vídeos (o z3, de coragem, está em ré maior).
- **Presente desde o quadro 0.**
- **O fim:**
  - em 4 de 5 a música baixa nos últimos 4 s: de −6 a −18 dB contra a mediana dela;
  - no z4 ela sobe +10 dB no fim (o desfecho "salvou milhões").

## 3. Os efeitos: uma camada densa, debaixo da fala

- **Quantos:** 35 a 90 efeitos fortes por vídeo, um a cada 1,1–2,5 s, ou 0,6 a 1,15 por composição. Quase toda imagem nova tem som.
- **Onde:** ~80 % caem DEBAIXO da narração, não nos buracos.
- **Volume:** o pico fica no nível da própria voz (−8 a 0 dB na mediana; p90 de 0 a +7 dB). O tiro é o mais alto.
- **Forma:**
  - ataque seco (≤ 60 ms) em 66–77 %;
  - duração de 0,15–0,5 s;
  - o som do chicote é um "swish" curto, não uma subida longa.

**O que o som acompanha.** Conferido nos quadros dos 10 efeitos mais fortes de cada vídeo, 50 ao todo; cerca de metade cai em cada camada:
1. **A câmera e a montagem** (whoosh ou impacto na transição):
   - chicote borrado;
   - recuo de revelação;
   - voo pela escotilha ou sobre o mar;
   - empurrada de acento no rosto;
   - transição por forma (moeda → ouro → garrafa);
   - personagem que salta na frente da lente;
   - corte com troca de época.
   - Medido:
     - 32–67 % dos chicotes rápidos (> 80 px/q) têm um efeito forte a ≤ 0,25 s, contra 18–36 % ao acaso;
     - no z1 são 10 de 10 dos mais fortes;
     - no z2 e no z4, ~7 de 10.
2. **A ação na tela** (som diegético):
   - tiro, com o clarão no mesmo quadro (no z0 são 9 dos 10 mais fortes);
   - passos de quem anda para a câmera;
   - porta que fecha;
   - onda que quebra;
   - mergulho;
   - rolha;
   - choro.

**Efeitos que vazam da voz:** não há. A faixa de bateria não acompanha o volume da voz (correlação de 0,06 a 0,10) e os ataques não grudam no início das palavras.

## 4. Como fazer (mistura)

1. **Trave a imagem antes do som.** Se o tempo mudar, refaça o som.
2. **Cama:**
   - tonal, sustentada, em tom menor (salvo história de triunfo), sem bateria e sem melodia que dispute com a voz;
   - presente desde o quadro 0, **15–20 dB abaixo da voz**, quase sem ducking (1–3 dB);
   - nível quase plano: variação de 7–10 dB no vídeo todo;
   - baixa nos últimos 4 s, ou sobe se o fim for de triunfo.
3. **Efeitos, em duas camadas,** planejadas junto com o `TOMADAS.md`:
   - **câmera:** um swish ou impacto curto em cada chicote, revelação, voo e transição por forma, e em parte das empurradas de acento;
   - **ação:** o som de cada coisa que acontece na tela (tiro com clarão, passos, porta, água, objeto).
   - **Densidade:** 0,6 a 1 efeito por composição, ~80 % debaixo da fala.
   - **Volume:** no nível da voz (−8 a 0 dB contra a mediana dela); tiro e impacto de clímax até +7 dB.
4. **Mixe em mono** e normalize para −16,5 LUFS com limitador em −1 dBTP.
5. **Confira** com o teste de aceite, passando as NOSSAS faixas (são elas que provam a cama e os efeitos):
   `aceite.py … --faixas=PASTA` (com `vocals.wav` = voz, `drums.wav` = efeitos, `other.wav` = cama), ou só `analisar_fontes.py --uma PASTA transcricao.json saida.json`.
   O aceite julga:
   - voz − música sob a fala;
   - variação da música;
   - a fração de efeitos debaixo da fala;
   - o teto de batida;
   - loudness, LRA e estéreo.

## 5. Para separar outra referência

`separar_fontes.py` precisa de torch e demucs, ~700 MB num ambiente isolado. A instrução de instalação está no cabeçalho do script.
- Roda em macOS (GPU MPS: ~6 s por vídeo de 90 s, 1,1 GB de memória), Windows ou Linux (CUDA) ou só CPU, mais lento.
- Testado só no macOS.
- O modelo htdemucs (84 MB) fica em `~/.cache/torch/hub/checkpoints/`.

## 6. Feito com som real e voz sintética (relógio ilustrado, 15/12/2026)

O 1º som do relógio era todo sintetizado em Python (cliques, ruído filtrado, acordes) e o autor achou "péssimo". O
refeito passou em todas as medidas de som do aceite. Material, scripts e números estão em
o exemplo do vídeo-teste do relógio (não incluído no pacote; os scripts de lá tinham os caminhos e a lista de
eventos daquele vídeo; não são genéricos).

**Efeitos: biblioteca real, nunca síntese.**
- Epidemic Sound pelo Higgsfield: `search_sound_effects` → `download_sound_effect`.
  - **Uma descarga por faixa por vídeo.** Num vídeo novo, baixe de novo; nunca reaproveite o arquivo.
  - Prévia não ajuda quem não escuta: escolha pelo título e confira o arquivo baixado com a lista de ataques (tempo, pico, duração de cada um).
- Mapeie os ataques de cada arquivo e use só o trecho útil:
  - o pisão no segundo 6,61 de um arquivo de 23 s;
  - a porta fechando no 9,21.
- Cada evento é posto com o **pico no quadro da ação** e o nível dado **contra a mediana da voz**.
- **Swish de chicote: pico 1 quadro DEPOIS do corte.** A narração de cada tomada começa no corte. Com o pico 1 quadro antes, o swish caía na pausa e a fração de efeitos fortes sob a fala foi a 0,62 (faixa 0,635 a 0,951). Com o pico no pouso, foi a 0,67.
- **Ambiente contínuo** (praça lá fora, sala de madeira dentro):
  - troca por cena, com cruzamento de 0,25 s;
  - −24 dB (fora) e −27 dB (dentro) da voz;
  - vai na faixa de efeitos (`drums`), não na da cama.

**Cama gerada (ElevenLabs Music v2.5, 46 s, ≈ 6,7 créditos).**
- Meça antes de usar: pulso (autocorrelação dos ataques), notas dominantes do croma, envelope em blocos de 2 s.
- Uma candidata tinha pulso de 0,84 a 60 bpm (caixinha de música regular) e foi descartada.
- **O gerador ignora "tom menor":** 4 de 4 saíram em maior, mesmo com o tom escrito no prompt. Escolha a sem batida, presente desde o 0 e com subida no fim feliz, e anote o desvio.
- Compressão lenta de 30 % da variação (janela 1,5 s). Com 50 %, a cama ficou plana demais: p90 − p10 = 5,0 dB, contra a faixa de 5,25 a 11,45.

**A voz não pode ficar toda no mesmo volume.**
- Igualar todas as falas deu LRA 2,6 (faixa 2,8 a 4,8).
- Com o ganho do papel deu 3,9:
  - sussurro −7 dB;
  - grito +2 dB;
  - momentos de cuidado −2 dB;
  - fecho −1,5 a −2 dB.

**Entrega.** `ffmpeg -ac 2` a partir do mono põe cada canal a −3 dB. O LUFS medido no estéreo fica certo (−16,6), e o pico real lido no MP4 fica em ~−4 dBTP. É esperado.
