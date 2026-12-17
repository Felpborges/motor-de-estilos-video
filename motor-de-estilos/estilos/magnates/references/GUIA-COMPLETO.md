> Guia completo do estilo. Os caminhos citados aqui são relativos à pasta do estilo (`estilos/magnates/`), não a `references/`. O resumo prático é o `ESTILO.md`.


# Documentário de negócios no estilo Magnates: roteiro → roteiro.json → MP4

**O que sai.**
- Imagem: um MP4 1920×1080 a 25 fps, renderizado quadro a quadro por um motor three.js. Cada plano tem textura própria (grão, linhas de varredura, vinheta, aberração), a câmera anda nas curvas medidas e cada troca de mundo tem a transição do editor.
- Som: a narração do usuário mixada com efeitos e trilha a −11,5 LUFS.
- Junto: a lista de créditos das imagens, para a descrição.

**Provado em:**
- **Calibração 1:1 da abertura da referência** (16,32 s, 408 quadros): SSIM total 0,737, diferença de cor 0,057, praticamente idêntica de 0 a 6,4 s.
- **Três rodadas de crítico independente** (o método está em `references/CRITICO.md`).
- Todas as medidas viraram padrão do motor.
- O molde que todo projeto novo recebe (`kit/modelo/roteiro.json`) é essa abertura, com os tempos dela e placas de teste no lugar das imagens.

**O que o motor ainda não faz.**
- Hoje ele cobre o vocabulário da abertura: 8 tipos de plano e 7 transições.
- Um vídeo longo precisa de mais tipos: manchete com marca-texto, tipografia cinética, cartão de capítulo, grifo no ranking, rajada de manchetes, mapa.
- A especificação deles está pronta em `references/CATALOGO-DE-PLANOS.md`, e a ordem de construção em `GRAMATICA.md` §12.
- Se o roteiro pedir um tipo que falta, diga isso ao usuário antes de prometer o vídeo inteiro. Construir um tipo é uma tarefa própria (`MOTOR.md` §8).

## Regras (valem em todas as etapas)

- **Copiamos a edição, nunca o vídeo** (regra 0 do projeto).
  - A estrutura, o ritmo, as curvas, as receitas de transição e as medidas vêm da referência.
  - O tema, as imagens, o texto, a narração e a marca são nossos.
  - Nada das marcas do canal deles: logo "M", pinguins, "A MAGNATESMEDIA MOVIE".
- **Nenhuma imagem da referência vai a público.**
  - As placas e camadas extraídas dela foram só para calibração interna e não acompanham o pacote.
  - `checar.py` recusa caminho com `/cal/` ou `/ref/`.
- **Imagem com licença e crédito.**
  - Fontes aceitas: Wikimedia Commons (domínio público, CC0, CC BY, CC BY-SA), imagem própria ou banco licenciado. Anote em `assets/creditos.json`; o crédito vai na descrição, não na tela.
  - Logos de empresas entram em uso editorial.
  - Camadas de luz (fogo, light leak, estática): banco com licença comercial.
  - **Baixar qualquer arquivo precisa do OK do usuário.** Diga o nome, a fonte e o tamanho. `commons.py` baixa só licença livre e grava o crédito.
- **Fogo, queima, barras e notas procedurais são rascunho.**
  - O crítico reprovou o fogo e as notas desenhadas. A queima e as barras procedurais só chegaram a "próximo".
  - No vídeo final use camada filmada licenciada (`camada_de_luz.py`), clipe licenciado de barras e foto de cédula (`notaImg`).
  - Se o usuário não tiver essas camadas, avise que o resultado fica abaixo do calibrado.
- **O projeto mora fora de pasta sincronizada:** `~/documentarios/<slug>` (Windows: `%USERPROFILE%\documentarios\<slug>`). O iCloud tirou `node_modules` e as imagens do disco na calibração, e o render morreu com `ETIMEDOUT`. `novo_projeto.py` recusa a Mesa e os Documentos no macOS.
- **Um processo pesado por vez:** render, ffmpeg, mixagem, transcrição. Nada de agentes renderizando em paralelo: a máquina tem 16 GB.
- **Tem de rodar no Windows.**
  - Só Python (pathlib), Node, Chrome ou Edge e ffmpeg; nada de comando só de macOS.
  - Diga ao usuário o que não foi testado no Windows: até 15/12/2026, nada foi.
- **Gerações de IA** (Higgsfield etc.) só se o usuário pedir.
- **Mantenha o usuário informado** pela lista de tarefas e **mande a folha de contato antes do render longo**.

## Mapa das referências

| Arquivo | Quando ler |
|---|---|
| `references/GRAMATICA.md` | **sempre, antes de decupar**: as 6 leis, ritmo, sincronia, molde da abertura, curvas de câmera, transições quadro a quadro, acabamento, tipografia, cor, som e o que o motor faz ou não |
| `references/MOTOR.md` | ao escrever o `roteiro.json` (parâmetros de cada tipo), ao renderizar e ao criar um tipo novo |
| `references/CATALOGO-DE-PLANOS.md` | ao decupar um vídeo longo (25 tipos, 28 transições, paleta por capítulo, ritmo por capítulo) e ao especificar um tipo novo (§7 tem as specs medidas) |
| `references/ROTEIRO-E-GANCHOS.md` | quando o usuário não tem roteiro: macroestrutura, molde de 12 min e de 75 min, o gancho de 20 s ligado à imagem (§6c) e o checklist de 10 itens (§6d) |
| `references/CRITICO.md` | antes do render final de um vídeo novo e depois de criar um tipo de plano |

## Cola rápida

- **Plano:** ≈ 1 por oração, de 2 a 3 s (mediana 2,32 s). Abaixo de 0,5 s, só em rajada: enumeração (1 corte por item, 0,3 a 0,8 s) ou suspense (buscas de 0,4 a 0,6 s).
- **Sincronia:**
  - a narração entra **no corte**;
  - o logo aparece **0,1 a 0,5 s antes** do nome;
  - o grifo, ≈ 0,4 s antes;
  - a busca digitada **é a frase dita**.
  - a voz de arquivo **fecha uma frase inteira** e termina 0,2 a 0,5 s antes da queima. Cortada no meio ("…para operações isoladas" + queima), ela soa como erro;
  - o arquivo que leva à queima **tem movimento** (câmera andando, gente, avião decolando). Plano parado logo antes das fotos rápidas quebra o ritmo. As duas regras vieram do teste da Embraer, em 15/12/2026, apontadas pelo usuário.
  - **um plano por oração e uma tomada por plano.** Dois planos seguidos da mesma tomada viram salto de corte (no teste da Embraer o corte tinha mad 0,046, menor que todos os 1.870 cortes da ref). Para cortar, troque de tomada.
  - **plano de prova fora de rajada fica ≥ 0,5 s limpo**, sem contar a transição que entra e a que sai.
  - **resultados com 34 a 35 q.** Mais curto, o motor prende os 7 últimos quadros na saída (giro e borrão), mas perde degraus da rolagem.
  - **2º plexo no mesmo vídeo:** outra `semente` e `macroEspelho`, senão a chegada pela lente repete a 1ª.
- **Transição:** ≈ 60 % corte seco. As outras marcam troca de mundo: arquivo → motion (queima), motion → tela (glitch), tela → rede (lente), ênfase (flash).
- **Abertura molde:**

  | Início (s) | Beat |
  |---|---|
  | 0 | preto 2 q |
  | 0,08 | barras 9 q |
  | 0,44 | arquivo médio |
  | 2,80 | arquivo aberto com selos |
  | 5,44 | queima, depois 4 fotos sobre fogo |
  | 7,68 | glitch, depois Google |
  | 9,96 | digitação |
  | 11,64 | resultados |
  | 13,0 | lente, depois plexo com 3 logos |

  Até o nome, ≤ 30 palavras e ≤ 11 s de narração; depois, 2 s de silêncio.
- **Som:** master −11,5 LUFS. O áudio de arquivo soa como TV (120 Hz a 1,2 kHz) e fica ≈ 4 dB abaixo da narração; trilha ≈ −17 dB; efeitos ≈ −13 dB. Impacto grave em cada troca de foto e quando a narração entra.

## Etapa 1 · Entrada

Pergunte uma vez, se não estiver claro: **"De onde a gente parte?"**
- **Tema só:** escreva o roteiro pela `ROTEIRO-E-GANCHOS.md`.
  - Use o §6a (12 min) ou o §6b (75 min) e o gancho do §6c.
  - Passe o checklist do §6d, inclusive a passada anti-cópia.
  - Nada fabricado: todo número com fonte.
  - Devolva para aprovação.
- **Roteiro pronto, sem voz:** ajuste o gancho ao molde de 20 s se precisar e peça a narração (voz masculina grave soa como a referência; TTS de qualidade é aceito).
- **Narração pronta:** siga para a etapa 2 com o arquivo de voz e o texto.

## Etapa 2 · Decupagem (narração → planos)

Leia `GRAMATICA.md` §2 a §4.
1. **Tempo por palavra.** Gere `som/palavras.json` (`[{ "w", "a", "b" }]`, segundos absolutos) com Whisper com tempo por palavra (whisper.cpp `whisper-cli` ou openai-whisper), ou marque à mão os nomes que importam. **Confira os nomes pela energia do áudio:** em palavra isolada entre pausas, o Whisper erra. No teste da Embraer ele adiantou "Airbus" e "Embraer" em 0,35 a 0,47 s, o que deixaria o logo depois do nome.
2. **Quebre a fala em orações.** Para cada uma, escolha o tipo de plano pela tabela "tipo de frase → montagem" da §2 e a prova visual que ela pede.
3. **Marque as trocas de mundo** (transições), as rajadas e os nomes que ganham logo ou grifo, com os tempos da sincronia (§3).
4. **Entregue a decupagem como tabela:** t, oração, tipo de plano, imagem necessária, transição. Separe o que o motor já faz do que falta construir (§12). **Peça aprovação.**

## Etapa 3 · Imagens

Para cada plano, a imagem e a licença.
- **Busca no Commons:** `python3 <skill>/kit/ferramentas/commons.py buscar "termo"`. Para baixar, depois do OK do usuário: `commons.py baixar assets "File:Nome.jpg=apelido"`.
- **Vídeo de arquivo:** `extrair_quadros.py <video> assets/<pasta> --de … --ate …`, que gera a `seq` do plano.
- **Camadas de luz** (fogo, queima): `camada_de_luz.py <clipe> assets/<pasta>`, que gera `fogoSeq` ou `seq`.
- **Foto de cédula** para o plexo, em `notaImg`.
- **Logo do plexo = o símbolo, não o nome escrito.** A tarja já diz o nome; o logotipo com a palavra repete o texto (crítico do teste da Embraer, D7). Busque "<marca> emblem/symbol" no Commons. Empresa sem símbolo (Airbus) fica com o logotipo. PNG de fundo branco precisa virar transparente antes (alfa = 255 − menor canal) e ser recortado rente; o símbolo fica com `altura` ≈ 7, mais ou menos 0,17 da altura do quadro.
- **Imagem pequena demais** fica mole (defeito). Prefira ≥ 1920 px de largura.

## Etapa 4 · Projeto e roteiro.json

```bash
python3 <skill>/kit/ferramentas/novo_projeto.py ~/documentarios/<slug> --nome <slug>
cd ~/documentarios/<slug>
```

`<skill>` é a pasta deste ESTILO.md: `~/.claude/skills/motor-de-estilos/estilos/magnates`, ou `%USERPROFILE%\.claude\skills\motor-de-estilos\estilos\magnates` no Windows. O kit é somente leitura.
- O projeto nasce com o **molde da abertura**. Troque placas, textos, logos e tempos pelos da decupagem e acrescente os planos seguintes.
- O exemplo preenchido está em `kit/exemplos/abertura-asml/`, uma abertura de 15 s sobre a ASML com imagens do Commons.
- Os parâmetros de cada tipo estão em `MOTOR.md` §4. Passe só o que muda: os padrões já são os calibrados.

## Etapa 5 · Portões, quadros e folha

```bash
python3 <skill>/kit/ferramentas/checar.py            # ERRO trava; RASCUNHO e AVISO explicam o que falta
node render.mjs at 1 3.5 6 8.5 10.5 12 14.5          # quadros-chave em 1080p, em out/teste/
node render.mjs folha --cada=0.25 && python3 <skill>/kit/ferramentas/folha.py
node render.mjs determinismo
```

**Olhe os quadros 1:1 antes de seguir.** Procure:
- texto cortado na borda;
- tarja passando da borda;
- imagem mole;
- placa de teste esquecida.

Mande a folha ao usuário.

## Etapa 6 · Rascunho e crítico

```bash
node render.mjs video --w=960
```

Para um vídeo novo, ou depois de mexer em código, chame o crítico (`CRITICO.md`) sobre o rascunho e alguns quadros em 1080p. Conserte na ordem de gravidade e não mexa no que ele marcou como "já bate".

## Etapa 7 · Final e entrega

**Prévia de 15 s (obrigatória, antes do render completo).** Renderize só os primeiros 15 s no nível final
(`node render.mjs video --de=0 --ate=15`), junte o som do trecho e mande ao usuário com uma linha por plano. Corrija o que ele pedir. O vídeo
completo só começa com o "pode fazer o resto" dele.

```bash
python3 <skill>/kit/ferramentas/checar.py --final    # rascunho vira erro: placas, fogo e notas procedurais
node render.mjs video
python3 <skill>/kit/ferramentas/som.py
ffmpeg -i out/<nome>.mp4 -i som/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -shortest out/<nome>-com-som.mp4
```

**Entregue:**
- `out/<nome>-com-som.mp4`;
- os créditos de `assets/creditos.json`, já formatados para a descrição;
- uma linha com o que ficou abaixo do calibrado, se ficou (camada procedural, voz aguda).

O vídeo fica fora de pasta sincronizada. Copie só o MP4 final para onde o usuário quiser.
