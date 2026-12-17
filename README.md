# Motor de estilos de vídeo

Uma skill para o [Claude Code](https://claude.com/claude-code) com **três estilos de vídeo** tirados de canais
virais por engenharia reversa e medidos quadro a quadro. Cada estilo já vem com o motor de edição, os personagens,
os cenários, o método de roteiro e o som. Ao chamar a skill, você escolhe o estilo.

| Estilo | O que sai |
|---|---|
| **Zelva** | short vertical (9:16, 85 a 105 s): história real ou lenda em desenho 2D de traço de pincel, câmera que nunca para, legenda amarela |
| **Ricks Clips** | short vertical (9:16, 20 a 65 s): bonequinho de cabeça redonda num cenário 3D com lâmpada desenhada |
| **Magnates** | documentário de negócios (16:9): arquivo de TV, busca no Google digitada, plexo com logos, transições de queima e glitch |

## O que vem em cada estilo

Cada pasta `motor-de-estilos/estilos/<estilo>/` traz tudo o que foi feito para chegar naquele estilo:

| Pasta | O que tem |
|---|---|
| `ESTILO.md` | o passo a passo prático: entrada → 10 ideias → roteiro → construção → prévia de 15 s → entrega |
| `references/` | os guias com os números medidos (câmera, ritmo, cor, personagens, legenda, som, roteiro) e o guia completo |
| `kit/` | o motor de edição, as ferramentas em Python, os personagens, cenários e objetos prontos |
| `estudo/` | a engenharia reversa das referências: análise de roteiro e de estilo de roteiro, decupagem quadro a quadro, medidas |
| `exemplos/` | vídeos-teste completos (roteiro, planos, código, prompts) para copiar padrões |

## Instalar

1. Copie a pasta `motor-de-estilos/` para a sua pasta de skills:
   - Mac e Linux: `~/.claude/skills/motor-de-estilos/`
   - Windows: `%USERPROFILE%\.claude\skills\motor-de-estilos\`
2. Instale os requisitos (uma vez):
   - [Node 22+](https://nodejs.org), Chrome ou Edge e [ffmpeg](https://ffmpeg.org);
   - Python 3 e os pacotes: `pip install numpy opencv-python Pillow soundfile pyloudnorm faster-whisper`.
   - **Só para o Zelva:** um gerador de imagem e um de vídeo. A skill pergunta quais você quer usar; os testados
     são GPT Image e Seedance (pelo Higgsfield). Os dois cobram créditos por geração.

## Usar

No Claude Code, peça:

```
/motor-de-estilos quero um short sobre como o café chegou ao Brasil
```

A skill pergunta o estilo, oferece ideias, escreve o roteiro, pede a sua narração e monta o vídeo.

**Antes do vídeo completo, ela sempre entrega uma prévia de 15 segundos.** Você corrige ali, onde é barato, e só
depois ela faz o resto.

## Estudar um estilo novo

A pasta `prompts/` tem os dois prompts de engenharia reversa usados para chegar nestes estilos:

- `raio-x-estilo.md`: analisa 3 a 5 vídeos frame a frame e gera o `Raio X.md` do estilo de edição;
- `raio-x-roteiro.md`: analisa a estrutura de roteiro (gancho, arcos, retenção, fechamento) e gera o
  `Raio X Roteiro.md`, com um motor de roteiro e um gerador de temas para o seu nicho.

## O que está pronto e o que não está

- **Ricks Clips:** estilo aprovado e motor completo.
- **Magnates:** a abertura está calibrada 1:1. Para um vídeo longo faltam alguns tipos de plano, que estão listados
  no `ESTILO.md`.
- **Zelva:** em teste. A rota ilustrada é o caminho, mas ainda não existe um vídeo inteiro aprovado neste estilo.

O detalhe de cada um está no `ESTILO.md` da pasta do estilo.

## Uso responsável

O que se copia das referências é só a linguagem: ritmo, câmera, cor, traço e estrutura. História, imagens, falas e
marca têm de ser suas. Nenhum quadro, áudio ou transcrição dos vídeos originais acompanha este pacote: nos estudos,
a fala original aparece como `[fala original]`. As ferramentas de perícia de cada kit regeneram tudo a partir do
vídeo de referência. Não use a
skill para refazer o vídeo de outro criador plano a plano.
