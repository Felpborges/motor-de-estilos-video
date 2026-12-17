---
name: motor-de-estilos
description: Motor de edição de vídeo com três estilos extraídos por engenharia reversa e medidos quadro a quadro, cada um com personagens, cenários, motor de render, roteiro e som prontos para usar. ZELVA (short vertical de história animada em desenho 2D de traço de pincel, câmera que nunca para, legenda amarela), RICKS CLIPS (short vertical cartoon de bonequinho de cabeça redonda em cenário 3D com lâmpada desenhada) e MAGNATES (documentário de negócios 16:9 com arquivo de TV, busca no Google digitada, plexo com logos e transições de queima e glitch). A pessoa escolhe o estilo ao chamar a skill. Use quando pedirem um vídeo "no estilo Zelva", "no estilo Ricks Clips", "no estilo Magnates", "short animado", "história animada", "documentário de empresa", ou chamarem /motor-de-estilos, mesmo sem citar o estilo (aí pergunte qual).
---

# Motor de estilos

Três estilos de vídeo, cada um com o seu motor completo. Cada estilo mora numa pasta própria em `estilos/`, com:

- `ESTILO.md`: o passo a passo prático, da ideia ao MP4 (entrada → 10 ideias → roteiro → construção);
- `references/`: os guias com os números medidos (câmera, ritmo, cor, personagens, legenda, som, roteiro) e o
  `GUIA-COMPLETO.md`, a versão longa do passo a passo;
- `kit/`: o motor de render, as ferramentas em Python e os personagens, cenários e objetos prontos;
- `estudo/`: a engenharia reversa das referências (análise de roteiro e de estilo de roteiro, decupagens quadro a
  quadro, medidas);
- `exemplos/`: vídeos-teste completos, para copiar padrões.

| Estilo | O que sai | Pasta |
|---|---|---|
| **Zelva** | short vertical 9:16, 85 a 105 s: história real ou lenda em desenho 2D de traço de pincel, câmera que nunca para, legenda amarela, narrador grave | `estilos/zelva/` |
| **Ricks Clips** | short vertical 9:16, 20 a 65 s: bonequinho 2D de cabeça redonda num cenário 3D de cômodo escuro com lâmpada desenhada, curiosidade com reviravolta | `estilos/ricks-clips/` |
| **Magnates** | documentário de negócios 16:9: arquivo de TV, fotos sobre fogo, busca no Google digitada, plexo com logos | `estilos/magnates/` |

## Passo 1: escolher o estilo (sempre primeiro)

Se o pedido já diz o estilo, siga com ele. Senão, pergunte uma vez (AskUserQuestion, ou texto se a ferramenta não
existir): **"Qual estilo você quer?"**, com as três opções da tabela acima, cada uma com a linha "O que sai".

Depois, leia o `ESTILO.md` da pasta escolhida **inteiro** e siga o que ele manda. Os caminhos que ele cita
(`references/…`, `kit/…`) são relativos à pasta do estilo. Onde ele escreve `<skill>`, use a pasta do estilo:
`<esta skill>/estilos/<estilo>`.

Nunca misture dois estilos no mesmo vídeo.

## Regra da prévia de 15 segundos (vale para os três estilos)

**Antes do vídeo completo, faça uma prévia de 15 segundos e espere o OK.**

1. Com a narração e o planejamento prontos, renderize **só os primeiros 15 s** do vídeo: o gancho, com imagem, câmera,
   legenda e som no nível final. Nada de rascunho: a prévia é uma amostra do vídeo de verdade.
2. Entregue a prévia ao usuário com uma linha por plano ("o que cada um mostra") e pergunte o que corrigir.
3. Aplique as correções e, se forem grandes, refaça a prévia.
4. **Só com o "pode fazer o resto" do usuário** renderize o vídeo completo.

Por quê: um vídeo inteiro custa tempo de máquina e, no Zelva, créditos de geração. Erro de estilo, de personagem ou de
ritmo aparece já nos primeiros 15 s. Corrigir ali é barato; corrigir depois do vídeo inteiro é refazer tudo.

Como cortar em cada estilo:
- **Zelva:** gere quadros e clipes só das composições até 15 s e monte com `montar.py out/previa.mp4 --ate 360`
  (a 24 q/s, o quadro 360 é o segundo 15).
- **Ricks Clips:** `node render.mjs video --de=0 --ate=15` (sai em `out/<nome>-trecho.mp4`).
- **Magnates:** `node render.mjs video --de=0 --ate=15`. A abertura-molde tem 16 s, então a prévia é a abertura.
- **Som da prévia** (Ricks e Magnates): mixe o som do vídeo inteiro como o `ESTILO.md` manda e junte só o trecho:
  `ffmpeg -i out/<nome>-trecho.mp4 -i som/mix.wav -map 0:v -map 1:a -t 15 -c:v copy -c:a aac -b:a 192k out/<nome>-previa.mp4`.

## Combinados dos três estilos

- **Da referência vem só a linguagem.** Planta do roteiro, câmera, ritmo, luz, traço, legenda e som vêm das medidas.
  Tema, história, falas, imagens e marca são seus. Nunca refaça um vídeo de outro criador plano a plano.
- **Pessoas e marcas:** pessoa viva real não vira personagem nem alvo de piada. Logos só em uso editorial (Magnates).
- **Fatos com fonte:** o que for apresentado como verdade é conferido em 2 fontes. Lenda vira "dizem que…".
- **A voz é a régua:** a narração não se corta nem se estica; a imagem se encaixa nela.
- **Medida, não impressão:** "ficou igual" vem com o número do nosso vídeo e o da referência.
- **Projeto fora de pasta sincronizada** (iCloud, OneDrive, Dropbox): o sistema tira arquivos do disco e o render
  trava. Use uma pasta local, como `~/videos/<slug>`.
- **Um processo pesado por vez** (render, transcrição, mixagem): dois juntos podem travar uma máquina de 16 GB.

## Requisitos (instale uma vez)

- **Node 22+** e **Chrome ou Edge** instalados;
- **ffmpeg** no PATH;
- **Python 3** com `numpy`, `opencv-python`, `Pillow`, `soundfile`, `pyloudnorm`, `faster-whisper`
  (`pip install numpy opencv-python Pillow soundfile pyloudnorm faster-whisper`);
- **Zelva, além disso:** um gerador de imagem e um de vídeo. Na hora de construir, a skill pergunta quais o
  usuário quer (os testados são GPT Image e Seedance, pelo Higgsfield). Quadros e clipes custam créditos: ~1.300 a
  1.500 créditos do Higgsfield por vídeo de 90 s. Por isso a prévia de 15 s é obrigatória.

O que funciona no Windows e o que não foi testado está no `references/motor.md` de cada estilo.

## Para estudar um estilo novo

Os prompts de engenharia reversa (`Raio X.md` do estilo e `Raio X Roteiro.md` do roteiro) estão na pasta `prompts/`
do repositório. As ferramentas de perícia de cada kit medem um vídeo novo com os mesmos números usados aqui.
