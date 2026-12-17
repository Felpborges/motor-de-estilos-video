# Som: trilha, efeitos, voz e mixagem

*Referência da skill `short-animado`. Os números vêm da perícia dos 5 shorts de referência (`analise/v1…v5/`:
`audio_resumo.json`, `som.json`, `som.md`, `linha_do_tempo.json`, `lateral_sem_voz.wav`). A 30 fps, 1 quadro (q) = 33 ms.*

O som tem três camadas, e cada uma tem um dono:

| Camada | Quem faz | Regra central |
|---|---|---|
| Voz | o usuário (gravada ou TTS); `tempo.py` só apara as pontas | nunca reeditar o miolo |
| Cama (trilha) | `som.py`, sintetizada do zero com numpy | contínua do quadro 0 ao fim, tom menor, ~20 dB sob a voz |
| Efeitos | `som.py`, a partir das deixas do `planos.json` | presos ao quadro da ação, de 0 a +4 q |

`mixar.py` junta as três só com ganho linear e grava `som/mix.wav` já no loudness final. Não use áudio de
terceiros: tudo o que não é a voz sai do código, para o vídeo poder ser publicado sem risco de direito autoral.

## 1. O que se repete nas 5 referências

Como foi medido: o canal lateral (E − D) cancela a voz, que está no centro, e deixa só a parte estéreo da cama e
dos efeitos. Efeito centrado some desse canal, então as contagens de efeitos abaixo são piso, não teto.

| O que | Medido nas 5 | Para que serve saber |
|---|---|---|
| Loudness integrado | −17,0 a −17,1 LUFS em 4; −18,7 em 1 | alvo de volume |
| Pico de amostra / LRA | −2,1 a −3,1 dBFS / 1,8 a 3,5 LU | volume quase constante do começo ao fim |
| Primeira palavra | 0,00 s nas 5 | nada toca antes da voz |
| Depois da última palavra | 0,04 a 0,41 s (mediana 0,20 s) | sem fade, sem cartão final |
| Maior pausa da fala | 0,30 a 0,50 s | a cama sozinha nunca aparece por mais que isso |
| Tom da cama | menor nas 5 (Ré m em 3, Mi m, Lá m) | clima de mistério/curiosidade |
| Cama presente | 96 a 98 % dos quadros em 4; 77 % em 1 | ela não para |
| Ataques de nota da cama | 4,1 a 7,0 por segundo em qualquer décimo de qualquer vídeo | densidade da trilha |
| Intervalo entre ataques | 0,15 a 0,19 s (mediana por vídeo) | passo de nota |
| Brilho da cama | centroide 0,9 a 1,6 kHz; 61 a 73 % da energia entre 250 Hz e 2 kHz | região média, quente |
| Estéreo | correlação E/D 0,992 a 0,998; lateral 24 a 30 dB sob o centro | mistura quase mono |
| Piso da mistura (2º percentil dos quadros) | 18 a 20 dB sob a voz | nível da cama |
| Eventos no lateral (efeitos) | 0,11 a 0,85 por s (mediana 0,26) | densidade de efeitos |
| Golpes de sub-grave (< 90 Hz) | 0,20 a 0,74 por s | impactos |
| Trocas de plano com pico de som | 26 a 79 % (mediana 39 %) | nem toda troca leva sopro |
| Primeiro golpe ou acento | entre 0,13 e 0,83 s nas 5 | o som "abre" o vídeo junto com a ação |
| Sub-grave do último oitavo | o mais forte do vídeo nas 5 (+4 a +9 dB sobre os outros) | o payoff bate grave |

Em uma frase: voz no quadro 0, cama menor e densa por baixo sem nunca parar, efeitos curtos presos às ações,
um golpe no primeiro segundo, o grave mais forte no fim, e o arquivo acaba na última palavra.

## 2. A trilha (cama)

**O que ela é.** Notas curtas e afinadas (o harmônico supera o percussivo em 4 das 5), na região média, sem
bateria marcada, em tom menor, com um ataque a cada 0,15 a 0,19 s. A instrumentação exata não foi identificada
de ouvido; o `som.py` sintetiza o que é compatível com o medido: pizzicato alternando esquerda/direita
(pan ±0,35), baixo a cada 4 notas, colchão de acorde (um por compasso de 8 notas, filtrado em 1,4 kHz) e a
progressão i–VI–iv–v. Use tom menor sempre: as 5 são menores, e o menor sustenta a pergunta que o roteiro abre.

**Tom.** `--tom` aceita nome com sustenido (`Dm`, `C#m`; bemol não existe na tabela) e sempre gera escala menor,
mesmo sem o `m`. Fique em `Dm`, `Em` ou `Am`, que foram os medidos: nesses três o arpejo fixo do `brilho`
(dó–mi–sol) e o `tinido` (sol 6) cabem na escala; em outros tons eles podem soar fora.

**Andamento.** O passo de nota do `som.py` é `60/bpm/2` segundos. O padrão do kit é `--bpm 140` (passo de
0,21 s), escolhido pela densidade medida nas referências (mediana ≈ 5,3 ataques/s); a faixa útil é de 120 a 170.
Com 100 (o padrão antigo) a cama fica em ≈ 3,7 ataques/s, mais calma que todas as referências. Não leia esse número
como o andamento "musical": os detectores de batida deram de 70 a 172 BPM nas mesmas faixas, sinal de que
contam semicolcheias ou dobram. O que importa reproduzir é o passo entre notas.

**Como entra e sai.** Entra no quadro 0, junto com a primeira palavra, sem fade de entrada (o colchão tem 0,6 s
de ataque, as notas não). Sai no último quadro do vídeo: o `som.py` só aplica uma rampa de 0,12 s (4 q) para não
estalar. Não faça fade-out longo: o short repete em loop e as referências recomeçam sem tempo morto.

**O que muda ao longo do vídeo.** Medido: nenhuma das 5 para a cama; a densidade de notas fica entre 4 e 7 por
segundo em todos os décimos, inclusive no último segundo (só uma cai para 3/s). Do primeiro para o último terço,
o nível sobe de 4 a 6 dB em 3 vídeos e fica plano nos outros 2. O `som.py` faz isso em três estados, a partir
dos marcos do `planos.json`:

1. Até `virada_f`: leve e curioso.
2. De `virada_f` a `payoff_f`: notas +15 %, colchão +3,5 dB, pulso grave (70 Hz) a cada 2 notas, e o todo
   sobe em rampa até +4,1 dB. É a urgência da segunda metade.
3. Depois de `payoff_f`: as notas, o baixo e o pulso param e fica só o acorde suspenso até o fim.

O estado 3 é uma escolha do código, não uma medida: nas referências as notas seguem até o fim. Por isso marque
`payoff_f` no quadro da primeira palavra da frase final (≈ 92 % do vídeo, ver `ROTEIROS.md`) só se ela cair a
menos de ~2 s do fim; se cair antes, ponha `payoff_f` igual a `frames`, e as notas tocam até o último quadro.
Marque `virada_f` na primeira palavra do bloco da virada (≈ 55 %: "Mas…", "Até que, numa noite…"). Com 0 nos
dois, o código usa 58 % e 92 % da duração.

**Nível.** A cama fica 20 dB abaixo da voz (RMS com porta, só nos trechos de fala): `mixar.py --cama -20`. Por
quê: o piso da mistura nas referências, quando a voz some, fica 18 a 20 dB sob ela; é o bastante para os
buracos de 0,2 a 0,5 s nunca ficarem mudos e pouco demais para disputar com as consoantes. Se a voz for
muito limpa (TTS) e a cama parecer alta, desça até −22 ou −24; não suba acima de −16.

**Sem ducking, sem compressor.** O LRA de 1,8 a 3,5 LU mostra que a relação voz/cama é fixa. Abaixar a cama
quando a voz entra faria ela "respirar" a cada pausa curta, o que as referências não fazem.

## 3. Efeitos sonoros

### Catálogo (os 12 geradores do `som.py`)

| Efeito | Dura | Pico depois de `f` | Use em | Ganho base |
|---|---|---|---|---|
| `sopro` | 0,33 s | +5 q | troca de plano (automático); viagem de câmera média | 0,5 |
| `sopro_grave` | 0,40 s | +6 q | chicote de câmera (viagem ≤ 14 q); troca casada (automático) | 0,6 |
| `baque` | 0,45 s | 0 q | queda ou batida de algo pesado, pessoa caindo, porta | 0,9 |
| `estrondo` | 1,6 s | 0 q | desabamento, explosão, onda, o impacto do payoff | 1,0 |
| `metal` | 0,7 s | 0 q | metal contra metal (bola no prato, gancho, trilho) | 0,6 |
| `tinido` | 0,9 s | 0 q | sino, moeda, vidro, revelação "limpa" | 0,45 |
| `brilho` | 0,7 s | arpejo de 5 notas em 7 q | brilho-estrela 2D, ideia, objeto valioso aparecendo | 0,35 |
| `estalo` | 0,12 s | 0 q | pop, olho arregalando, expressão que troca de golpe | 0,4 |
| `tique` | 0,06 s | 0 q | clique, piscada, rótulo ou letreiro que entra | 0,3 |
| `agua` | 0,7 s | +1 q | splash, líquido derramado | 0,55 |
| `subida` | 1,2 s | +36 q (cresce até o fim) | antes do clímax, terminando no impacto (no máximo 1 por vídeo) | 0,5 |
| `ferida` | 0,35 s | 0 q | sting grave na primeira palavra da virada (no máximo 1) | 0,9 |

Nas referências, os maiores picos caem em ações físicas que a narração diz ou que a imagem mostra (queda,
batida, esmagar, desabar, o estrondo final). Estalos curtos e agudos (1 a 2 q, 6 a 13 kHz) aparecem de 2 a 10
vezes por vídeo em pequenos acontecimentos visuais. Eventos do lateral: duração 2/5/9 q (p25/mediana/p75),
centroide 1,7/2,8/4,2 kHz.

### O que o `som.py` não cobre

- **Sopro nas viagens de câmera.** Ele só põe sopro na `entrada` dos planos (fusão e casada; corte não leva).
  As viagens entre `estacoes`, que são de 39 a 73 % das "trocas" medidas, não ganham som sozinhas: escreva a
  deixa à mão (seção 5).
- **Ambiência contínua** (chuva, mar, vento, multidão), passos, risada, relógio, trem, papel, lápis: não há
  gerador. Ou escreva um novo em `som.py` (ruído filtrado, no molde de `agua`), ou deixe a cama cobrir.
- **Golpe de grave puro**, sem clique: o `baque` traz um clique agudo de 0,35; o `estrondo` dura 1,6 s.
  Cuidado ao comparar: parte dos golpes de sub-grave medidos é o baixo da cama ou plosiva da voz.

### Sincronismo com a imagem

Pares ação → pico de som medidos (quadros): bolas tocam o prato f77 → f78 (+1); bolas batem f1017 → f1017 (0);
bola no prato f482 → f486 (+4); bola no sapo f567 → f570 (+3); susto f1083 → f1083 (0); splash f45 → f46 (+1);
gancho na amurada f582 → f580 (−2); marretada f35 → sub-grave f40 (+5; o grave mede atrasado pela janela de
93 ms). Regra: **o pico cai no quadro do contato ou até 4 quadros depois; nunca mais de 2 antes.** Por quê: som
antes da imagem parece erro de sincronia; até ~130 ms depois, o cérebro cola os dois. E como a ação física
fecha de 0 a 5 q antes da palavra que a nomeia, a ordem natural é imagem → som → palavra.

Nas trocas de plano com efeito (74 casos), o pico fica centrado no meio da troca: mediana +0,25 q, metade
dos casos entre −5,5 e +5,5 q.

Como transformar em `f` (o quadro em que o som começa): impacto e `agua`, `f` = quadro do contato (ou +1);
`sopro`, `f` = meio do movimento − 5; `sopro_grave`, meio − 6; `subida`, alvo − 36.

### Densidade

Somando eventos do lateral e golpes de grave (com sobreposição), as referências ficam entre 0,34 e 1,23 por
segundo. O `som.py` imprime a sua taxa, com alvo de 0,4 a 0,9 por segundo, já contando os sopros automáticos.
Para chegar lá num vídeo de 60 s: um golpe no primeiro segundo (as 5 têm), uma deixa por ação física mostrada
ou dita, `sopro_grave` em cada chicote, `sopro` em cerca de metade das viagens restantes, e o impacto final.
Não ponha som em toda viagem: nas referências, de 26 a 79 % das trocas têm pico, e a que respira valoriza a
seguinte.

### Nível

No lateral, o efeito típico fica +10,4 dB sobre a cama (p25 +8,9; p75 +14,0) e o mais forte de cada vídeo de
+14 a +29 dB (o maior chega perto do nível da voz). O `mixar.py` reproduz isso numa escala só: põe o trecho de 100 ms
mais forte de todos os efeitos em voz −6 dB (`--efeitos -6`) e corta, com curva suave, o que passar de 0,7 × o
pico da voz. A hierarquia entre eles vem do ganho base da tabela × o `ganho` de cada deixa.

Atenção: como a escala é global, o efeito mais forte define o nível de todos. Se o vídeo não tem nenhum `baque`
ou `estrondo`, os sopros sobem até voz −6 dB e ficam altos; nesse caso use `--efeitos -10` a `-12`.

## 4. A voz

- **Nunca reeditar.** Nada de cortar pausa, acelerar, mudar tom, tirar respiração ou comprimir. O `tempo.py` só
  converte para mono 44,1 kHz e apara as pontas: começa 0,02 s antes da primeira palavra (fade de 10 ms) e
  termina 0,20 s depois da última (`--cauda`, fade de 50 ms). O `mixar.py` aplica um ganho linear, o mesmo do
  começo ao fim. Por quê: o relógio do vídeo inteiro (cartelas, planos, deixas) é a voz; mexer nela desalinha
  tudo, e a narração é do usuário.
- **Respiro.** Início: a primeira palavra em 0,00 s, como nas 5. Fim: 0,20 s de cauda (referências: 0,04 a
  0,41 s). A cama segue por baixo da cauda até o último quadro.
- **Pausas.** As referências não passam de 0,50 s. O `tempo.py` avisa quando alguma passa; não corte: a cama
  cobre o buraco. As pausas do relatório já vêm medidas pela energia do áudio (o `tempo.py` encaixa as palavras no
  silêncio real), mas antes de pedir outra gravação ouça o trecho ou meça com
  `ffmpeg -i som/voz.wav -af silencedetect=n=-35dB:d=0.15 -f null -`. Se a pausa real quebrar o ritmo, peça outra
  gravação (ou gere de novo o TTS).
- **Nível e tratamento.** Nas referências a voz é o próprio loudness do vídeo: RMS de −16,6 a −16,7 dBFS em 4 das
  5 (mistura de −17,0 a −17,1 LUFS), LRA de 1,8 a 3,5 LU. Se a voz do usuário sozinha tiver LRA bem acima disso (meça com o
  comando da seção 6 em `som/voz.wav`), a mistura vai variar mais que as referências; a saída é pedir uma
  tomada mais regular, nunca comprimir aqui.
- **Na hora de escolher a voz** (porque depois não se mexe): narrador animado, F0 mediana de 177 a 205 Hz com
  variação de 12,8 a 14,6 semitons entre p10 e p90; 3,3 a 3,8 palavras/s em inglês, alvo de 2,9 a 3,2 em PT-BR.

## 5. `som.py` e `mixar.py` na prática

### Ordem

1. `tempo.py VOZ PROJ --roteiro roteiro.txt` grava `som/voz.wav`, `tempo.json` e o esqueleto do `planos.json`.
2. Preencha planos, `marcos` e as deixas de efeito no `planos.json`.
3. `som.py` grava a cama e os efeitos.
4. `mixar.py` junta tudo em `som/mix.wav`.
5. `render.mjs video` gera o vídeo mudo; o `ffmpeg` junta imagem e som (seção 6).

### O que o `som.py` lê do `planos.json`

- `frames`: a duração (fps fixo em 30 no código).
- `marcos.virada_f` e `marcos.payoff_f`: quadros inteiros. O `tempo.py` cria os dois como `null`; o `som.py` aceita
  (corrigido no kit) e cai no padrão de 58 % e 92 % da duração. Preencha com o quadro real da virada e do payoff.
- `planos[i].f0` e `planos[i].entrada` (`tipo`, `quadros`): os sopros automáticos.
- `planos[i].efeitos`: as deixas escritas à mão.

**Sopros automáticos.** Pula o primeiro plano e todo `corte`. Fusão e viagem levam `sopro`; qualquer outro tipo
(na prática, `casada`) leva `sopro_grave`; ganho 0,7 (1,0 se o tipo fosse `chicote`, que o `planos.js` não usa).
Pula a fusão quando o índice do plano dá resto 4 na divisão por 5 (uma em cinco respira). Pan alterna −0,5/+0,5.
O som começa em `f0 + quadros/2 − 8`, com pico em `f0 + quadros/2 − 3` (− 2 no `sopro_grave`). Como o `planos.js` centra a fusão em
`f0`, para fusões de 6 a 8 q isso cai a 0 ou 1 quadro do meio real, dentro do medido.

### Formato das deixas

Dentro de cada plano, uma lista `efeitos`. O `f` é o quadro **absoluto** do vídeo (o código não soma o `f0` do
plano), ao contrário do `f` das `estacoes`, que é relativo ao plano. Pode ser fracionário.

```json
"marcos": { "virada_f": 641, "payoff_f": 1105 },
"planos": [ { "id": "p05", "f0": 512, "entrada": { "tipo": "fusao", "quadros": 7 },
    "efeitos": [
      { "f": 538, "efeito": "baque" },
      { "f": 571, "efeito": "sopro_grave", "pan": -0.3, "ganho": 0.8 },
      { "f": 590, "efeito": "brilho", "ganho": 0.7 }
    ], "estacoes": [ ... ] } ]
```

- `efeito`: um dos 12 nomes da tabela; nome desconhecido para o script com a lista dos válidos.
- `pan`: de −1 (esquerda) a +1 (direita), padrão 0. Fique dentro de ±0,5: a mistura das referências é quase mono.
- `ganho`: multiplica o ganho base, padrão 1,0.
- Sopro manual numa viagem de câmera: a viagem que chega à estação de `f` relativo com `viagem` V vai de
  `f0 + f − V` a `f0 + f`; o meio é `f0 + f − V/2`; a deixa é esse meio − 5 (`sopro`) ou − 6 (`sopro_grave`).

### Comandos

Rode de dentro da pasta do projeto; `KIT` é a pasta `kit` da skill.

```bash
python3 KIT/ferramentas/som.py . --tom Dm --bpm 140 --semente 7
python3 KIT/ferramentas/mixar.py som/voz.wav . --cama -20 --efeitos -6 --lufs -16
```

- `som.py PROJETO [--tom Dm] [--bpm 140] [--semente 7]`: os padrões do código estão entre colchetes. A
  `--semente` fixa o ruído dos efeitos: mesma semente, mesmo arquivo.
- `mixar.py VOZ PROJETO [--cama -20] [--efeitos -6] [--lufs -16]`: a VOZ é sempre `som/voz.wav`, a aparada pelo
  `tempo.py`; a gravação bruta desloca tudo pelo silêncio do começo. Aceita qualquer formato que o `ffmpeg`
  leia. A duração da mistura é a da voz: cama e efeitos são cortados ou completados com silêncio.

### O que cada um grava e como conferir

`som.py` grava em `som/`: `cama.wav` e `efeitos.wav` (estéreo, 44,1 kHz, float, pico da cama em 0,7) e
`deixas.json` (todas as deixas, automáticas e manuais, em ordem de quadro, com `f`, `efeito`, `pan`, `ganho`).
Imprime uma linha como `cama Dm 140 bpm · 41 efeitos (0.68 por segundo; alvo 0,4 a 0,9) · 60.13 s`.

`mixar.py` grava `som/mix.wav` (estéreo, 44,1 kHz, float) e `som/mix.json`, e imprime o mesmo JSON:

| Campo | O que é | Esperado |
|---|---|---|
| `voz_rms_db` | RMS da voz com porta, depois do ganho final | perto do alvo de LUFS (±2 dB) |
| `cama_menos_voz_db` | cama − voz | igual a `--cama` (sai igual por construção) |
| `efeitos_trecho_forte_menos_voz_db` | 100 ms mais fortes − voz | igual a `--efeitos` (por construção) |
| `efeitos_pico_sobre_pico_da_voz` | pico dos efeitos ÷ pico da voz | ≤ 0,70 |
| `lufs` | loudness integrado da mistura (BS.1770) | alvo ± 0,5 |
| `pico_dbfs` | pico de amostra | ≤ −1,5 |
| `limitador_atuou` | se o limitador suave mexeu | `false` de preferência |
| `duracao_s` | duração | a de `som/voz.wav` |

A última linha diz `MIX OK` ou `MIX FORA DA FAIXA`. O teste só olha cama, pico dos efeitos e pico final; o
`lufs` você confere à mão. Se `limitador_atuou` vier `true` e o `lufs` ficar abaixo do alvo, os efeitos são os
picos: baixe `--efeitos` 2 a 3 dB e rode de novo.

Duas conferências que o script não faz (leves, rode à vontade):

```bash
python3 -c "import soundfile as sf,numpy as np; x,_=sf.read('som/mix.wav'); print(round(np.corrcoef(x[:,0],x[:,1])[0,1],3))"
ffplay -autoexit -nodisp som/mix.wav
```

A correlação das referências é de 0,992 a 0,998; abaixo de 0,98, reduza o `pan` das deixas manuais. E ouça a
mistura inteira uma vez, de preferência no alto-falante do celular, que é onde o short vai tocar.

## 6. Masterização, montagem e codificação

O `mixar.py` já é a masterização: um ganho único até `--lufs` (padrão −16 LUFS, medido com `pyloudnorm`) e, só
se algo passar de −1,5 dBFS, um limitador suave por amostra com joelho em −3,4 dBFS. Não há equalizador,
compressor nem medição de pico verdadeiro. Por que −16 e não os −17 das referências: o YouTube toca a cerca de
−14 LUFS e só abaixa o que vem mais alto; −16 fica perto das referências sem obrigar o limitador a apertar a voz.
Não passe `loudnorm` do `ffmpeg` por cima: no modo dinâmico ele vira compressor e desfaz a relação voz/cama.

O `render.mjs video` grava `out/<nome>.mp4` sem áudio (H.264). Junte a mistura com o `ffmpeg`, de dentro do
projeto:

```bash
ffmpeg -v error -y -i out/NOME.mp4 -i som/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -ar 44100 -af apad -shortest -movflags +faststart out/NOME-final.mp4
```

- `-c:v copy` não reencoda a imagem. `-af apad -shortest` completa o áudio com silêncio até o último quadro: o
  vídeo tem `ceil(duração da voz × 30)` quadros, até 1 quadro a mais que a voz.
- AAC-LC 256 kbps, 44,1 kHz, estéreo. As referências baixadas estão em AAC 128 kbps, mas isso é a recompressão da
  plataforma; entregue acima para a segunda compressão perder menos.

Confira o arquivo final:

```bash
ffmpeg -hide_banner -nostats -i out/NOME-final.mp4 -map 0:a:0 -af ebur128=peak=true -f null -
ffprobe -v error -show_entries stream=codec_type,duration -of csv=p=0 out/NOME-final.mp4
```

No bloco `Summary` do primeiro: `I` no alvo ± 0,5 LUFS; `LRA` perto de 1,8 a 3,5 LU; `True peak` ≤ −1,0 dBFS
(o AAC pode subir o pico uns décimos; se passar, rode o `mixar.py` com `--lufs -16.5`). No segundo, as durações de
vídeo e áudio diferem no máximo 0,034 s.

## 7. Windows e macOS

- `som.py` e `mixar.py` precisam de `numpy`, `soundfile` e `pyloudnorm` (`pip install numpy soundfile
  pyloudnorm`) e do `ffmpeg` no PATH (Windows: `winget install Gyan.FFmpeg`, que traz o `ffplay`). Nenhuma
  dependência é só de macOS; as rodas do `soundfile` para Windows já trazem a `libsndfile`.
- No Windows, troque `python3` por `py` (ou `python`) e use aspas em caminhos com espaço ou acento. Se uma saída
  redirecionada der erro de codificação (o `tempo.py` imprime "→"), defina `PYTHONUTF8=1`.
- Para ouvir, use `ffplay`, não `afplay` (só existe no macOS). `-f null -` funciona igual nos dois sistemas.
- As ferramentas de perícia (`pericia_audio.py`, `pericia_som.py`, `linha_do_tempo.py`) usam `librosa` e
  `faster-whisper` e são pesadas: só para medir referência nova, nunca junto com um render (máquina de 16 GB).
  Ordem: `pericia_audio.py VIDEO DIR [idioma] [modelo]`, `pericia_frames.py VIDEO DIR`,
  `linha_do_tempo.py VIDEO DIR`, `pericia_som.py VIDEO DIR`.

## 8. Checklist do som antes de entregar

- [ ] A voz é a do usuário, sem corte no miolo; `som/voz.wav` começa na primeira palavra e tem 0,2 s de cauda.
- [ ] `marcos.virada_f` (≈ 55 %) e `marcos.payoff_f` (frase final, ou `frames` se ela estiver longe do fim)
      preenchidos com o quadro real (com `null` o `som.py` usa 58 % e 92 %, que raramente é onde a história vira).
- [ ] Toda deixa manual usa quadro absoluto; impactos com pico de 0 a +4 q do contato, conferidos em quadros
      renderizados (`node render.mjs at <segundos>`).
- [ ] Há um golpe ou acento no primeiro segundo e um impacto grave (`baque`/`estrondo`) no último oitavo.
- [ ] Chicotes de câmera têm `sopro_grave`; nem toda viagem tem som.
- [ ] `som.py` informou entre 0,4 e 0,9 efeitos por segundo; `--tom` menor (Dm, Em ou Am).
- [ ] `mixar.py` rodou com `som/voz.wav` e disse `MIX OK`; `lufs` no alvo ± 0,5; `pico_dbfs` ≤ −1,5.
- [ ] Correlação E/D ≥ 0,98; ouvido inteiro uma vez no alto-falante do celular: a voz entende-se em todas as
      palavras, a cama nunca some, nenhum efeito cobre uma sílaba importante.
- [ ] Arquivo final com AAC 256 kbps, `True peak` ≤ −1,0 dBFS, áudio e vídeo com a mesma duração (±1 quadro),
      sem fade e sem silêncio no fim além da cauda.
- [ ] Nenhum áudio de terceiros no projeto: só a voz do usuário e o que o `som.py` gerou.
