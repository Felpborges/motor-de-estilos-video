# Estilo Magnates: tema → roteiro → narração → documentário em MP4

Documentário de negócios narrado (16:9, 25 q/s). Escreve o roteiro (se faltar), decupa a narração em planos, busca
imagens com licença e renderiza o vídeo a partir de um `roteiro.json`.

**O visual:** arquivo de TV com legenda e selos, fotos P&B sobre brasa, busca no Google digitada, resultados em
degraus, plexo com logos e tarja de pincel. Transições de queima, glitch, lente, flash, estouro e fade. Cada plano
tem textura própria (grão, linhas de varredura, vinheta, aberração) e a câmera anda nas curvas medidas. Plano de 2 a
3 s, ≈ 1 por oração. Som a −11,5 LUFS. Saída 1920×1080 a 25 q/s.

**Provado em:** a calibração 1:1 da abertura da referência (16,32 s, 408 quadros): SSIM 0,737, praticamente
idêntica de 0 a 6,4 s, mais três rodadas de crítico independente (os pareceres estão em `exemplos/critica/`). O molde
de todo projeto novo (`kit/modelo/roteiro.json`) é essa abertura. O estudo da referência está em `estudo/`
(catálogo de planos, roteiro e ganchos, medidas).

**Guias:** `references/GRAMATICA.md` (sempre, antes de decupar), `MOTOR.md` (parâmetros de cada tipo de plano),
`CATALOGO-DE-PLANOS.md` (vídeo longo), `ROTEIRO-E-GANCHOS.md` (roteiro), `CRITICO.md`, `GUIA-COMPLETO.md`.

## Regras

- Copia-se a edição, nunca o vídeo: estrutura, ritmo, curvas e transições vêm da referência; tema, imagens, texto,
  narração e marca são seus. Nada da marca do canal original.
- Imagem com licença e crédito: Wikimedia Commons (domínio público, CC0, CC BY, CC BY-SA), imagem própria ou banco
  licenciado, anotada em `assets/creditos.json`. Logos em uso editorial. **Baixar qualquer arquivo precisa do OK do
  usuário** (nome, fonte e tamanho).
- Nada fabricado: todo número do roteiro com fonte.
- Fogo, queima, barras e notas procedurais são rascunho: no vídeo final, camada filmada licenciada
  (`camada_de_luz.py`) e foto de cédula (`notaImg`). Sem elas, avise que fica abaixo do calibrado.
- Projeto em `~/documentarios/<slug>`, fora de pasta sincronizada. Um processo pesado por vez.
- **Prévia de 15 s antes do vídeo completo** (Etapa 4.5).

## Etapa 1: Entrada

Pergunte uma vez, se não estiver claro: **"De onde a gente parte?"**
- **Tema só:** Etapa 2.
- **Roteiro pronto, sem voz:** ajuste o gancho ao molde de 20 s e peça a narração (voz masculina grave; TTS de
  qualidade serve).
- **Narração pronta:** Etapa 4 com o arquivo de voz e o texto.

## Etapa 2: Ideias

Ofereça 10 empresas ou histórias de negócio, numeradas, cada uma com: título, o gancho de 20 s em 1 linha, o
paradoxo ou a pergunta que segura, os 3 momentos visuais (arquivo, busca, plexo) e as fontes. Peça um número.

## Etapa 3: Roteiro

Siga `references/ROTEIRO-E-GANCHOS.md`: molde de 12 min (§6a) ou de 75 min (§6b), o gancho de 20 s ligado à imagem
(§6c) e o checklist de 10 itens (§6d), inclusive a passada anti-cópia. Até o nome da empresa, ≤ 30 palavras e
≤ 11 s de narração. Devolva para aprovação.

## Etapa 4: Construir o vídeo

### 4.0 O kit

`<estilo>` = a pasta deste arquivo (`~/.claude/skills/motor-de-estilos/estilos/magnates`). O kit é só leitura.

```bash
python3 <estilo>/kit/ferramentas/novo_projeto.py ~/documentarios/<slug> --nome <slug>
cd ~/documentarios/<slug> && npm install
```

Requisitos: Node 22+, Chrome ou Edge, ffmpeg, Python 3. O exemplo preenchido está em `kit/exemplos/abertura-asml/`.

### 4.1 Decupagem (narração → planos)

1. Tempo por palavra em `som/palavras.json` (Whisper com tempo por palavra). **Confira os nomes pela energia do
   áudio:** em palavra isolada o Whisper adianta até 0,47 s, e o logo entraria depois do nome.
2. Quebre a fala em orações; para cada uma, o tipo de plano pela tabela de `GRAMATICA.md` §2.
3. Marque as trocas de mundo (transições), as rajadas e os nomes que ganham logo ou grifo.
4. Entregue a tabela (t, oração, tipo de plano, imagem, transição), separe o que o motor faz do que falta, e peça
   aprovação.

**Sincronia:** a narração entra no corte; o logo aparece 0,1 a 0,5 s antes do nome; o grifo ≈ 0,4 s antes; a busca
digitada é a frase dita. A voz de arquivo fecha uma frase inteira e termina 0,2 a 0,5 s antes da queima. Um plano
por oração e uma tomada por plano.

**Transição:** ≈ 60 % corte seco. As outras marcam troca de mundo: arquivo → motion (queima), motion → tela
(glitch), tela → rede (lente), ênfase (flash).

**Abertura-molde:** preto 2 q → barras 9 q → arquivo médio (0,44 s) → arquivo aberto com selos (2,80) → queima e 4
fotos sobre fogo (5,44) → glitch e Google (7,68) → digitação (9,96) → resultados (11,64) → lente e plexo com 3 logos
(13,0).

### 4.2 Imagens

- Commons: `python3 <estilo>/kit/ferramentas/commons.py buscar "termo"`; depois do OK,
  `commons.py baixar assets "File:Nome.jpg=apelido"` (grava o crédito).
- Vídeo de arquivo: `extrair_quadros.py <video> assets/<pasta> --de … --ate …`.
- Camadas de luz (fogo, queima): `camada_de_luz.py <clipe> assets/<pasta>`.
- Logo do plexo = o símbolo, não o nome escrito; PNG de fundo branco vira transparente e é recortado rente.
- Prefira imagens com ≥ 1920 px de largura.

### 4.3 `roteiro.json`

O projeto nasce com o molde da abertura: troque placas, textos, logos e tempos e acrescente os planos seguintes.
Passe só o que muda: os padrões são os calibrados (`MOTOR.md` §4). Tipo de plano que falta (manchete, tipografia
cinética, capítulo, mapa…) está especificado em `CATALOGO-DE-PLANOS.md` §7; avise o usuário antes de prometer.

### 4.4 Portões e folha

```bash
python3 <estilo>/kit/ferramentas/checar.py      # ERRO trava; RASCUNHO e AVISO explicam o que falta
node render.mjs at 1 3.5 6 8.5 10.5 12 14.5
node render.mjs folha --cada=0.25 && python3 <estilo>/kit/ferramentas/folha.py
node render.mjs determinismo
```

Olhe os quadros 1:1: texto cortado, tarja passando da borda, imagem mole, placa de teste esquecida.

### 4.5 Prévia de 15 s (obrigatória)

```bash
python3 <estilo>/kit/ferramentas/som.py
node render.mjs video --de=0 --ate=15
ffmpeg -i out/<nome>-trecho.mp4 -i som/mix.wav -map 0:v -map 1:a -t 15 -c:v copy -c:a aac -b:a 192k out/<nome>-previa.mp4
```

Para um vídeo novo, chame também o crítico (`CRITICO.md`) sobre a prévia. Mande ao usuário e só com o "pode fazer o
resto" siga.

### 4.6 Final e entrega

```bash
python3 <estilo>/kit/ferramentas/checar.py --final
node render.mjs video
python3 <estilo>/kit/ferramentas/som.py
ffmpeg -i out/<nome>.mp4 -i som/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -shortest out/<nome>-com-som.mp4
```

Entregue o MP4, os créditos formatados para a descrição e uma linha com o que ficou abaixo do calibrado.

**Som:** master −11,5 LUFS. Áudio de arquivo com timbre de TV (120 Hz a 1,2 kHz), ≈ 4 dB abaixo da narração;
trilha ≈ −17 dB; efeitos ≈ −13 dB; impacto grave em cada troca de foto e quando a narração entra.

## Armadilhas do motor

- Resultados com menos de 34 q perdem degraus da rolagem.
- 2º plexo no mesmo vídeo: outra `semente` e `macroEspelho`, senão a chegada pela lente repete.
- Dois planos seguidos da mesma tomada viram salto de corte: troque de tomada.
- Plano parado logo antes das fotos rápidas quebra o ritmo: o arquivo que leva à queima tem movimento.
- `checar.py` recusa caminhos com `/cal/` ou `/ref/` (material da referência nunca vai a público).

## Arquitetura

- `kit/modelo/`: `render.mjs` (Chrome sem janela → ffmpeg), `roteiro.json` (o vídeo), `src/main.js`,
  `src/planos/` (`basicos.js`, `telas.js` Google e resultados, `plexo.js`), `src/lib/` (posição, texto, util).
- `kit/ferramentas/`: `novo_projeto.py`, `checar.py`, `commons.py`, `extrair_quadros.py`, `camada_de_luz.py`,
  `folha.py`, `som.py`.
- `exemplos/`: a abertura de teste sobre a ASML com imagens do Commons e créditos, e os pareceres do crítico.
- `estudo/`: a engenharia reversa da referência (catálogo de planos, roteiro e ganchos, medidas).
