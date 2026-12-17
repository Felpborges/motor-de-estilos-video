# O motor de tinta (three.js r170) e o que muda nele para bater com a referência

Código: `kit/motor/web/engine.js` (um arquivo), `kit/motor/web/index.html`, `kit/motor/render.mjs`,
`kit/motor/sheet.py`. Dependências: `npm install three@0.170.0 puppeteer-core@23.11.1` numa pasta FORA do iCloud (ver §5). É o motor do
teste aprovado ("Sim, testa") com o elenco riggado; está no meio dos ajustes um a um.

## 1. Como um quadro é feito

`renderFrame(i)`:
1. acha a tomada (`SHOTS`, cada uma com `a`, `b` em segundos, `look`, `light`, `anima(t)`, `cam(t)`);
2. `setLook(nome)` põe a receita de luz e névoa; `anima(t)` posiciona e posa os personagens; `cam(t)` devolve
   `{pos, tgt, fov, focus, ap, blur, lineScale}`;
3. **sombra** própria num mapa de 4096 (`renderShadow(centro, metade)`), com paredes e vigas marcadas NOCAST;
4. **cor**: todos os materiais são o `ink()` (ShaderMaterial com os pedaços de skinning do three), que faz luz em
   dois tons (`litC` / `shC`) e lê a textura chapada do personagem (`uMap`);
5. **normal + id** só do mundo sólido (troca de material por malha) para achar as bordas;
6. **passo de tinta**: linha onde a profundidade ou a normal salta, largura `mix(5.5, 1.5, smoothstep(0.6, 25, dist)) × lineScale`;
7. **passo final**: profundidade de campo (`focus`, `aperture`), desfoque de movimento (`blur`), grão e vinheta;
8. a legenda é desenhada no canvas `#cap` por cima (`drawCaption(t)`).

`render.mjs` sobe um servidor local, abre o chrome-headless-shell (`headless: 'shell'`; fora do iCloud sobe em ~5 s e faz ~0,1 s por
quadro) e chama `window.renderFrame` / `window.renderTest`:
- `node render.mjs test rig_close,rig_elenco,rig_praca` → `out/stills/test_<k>.png`
- `node render.mjs stills 10,50,120` → `out/stills/fNNNN.png`
- `node render.mjs full` → `frames/NNNN.png` (depois o ffmpeg monta o MP4)

## 2. O elenco riggado

- Modelos do Tripo com ossos estilo Mixamo: Hips, Spine02, Spine01, Spine, neck, Head, head_end, headfront,
  Left/Right Shoulder, Arm, ForeArm, Hand, Left/Right UpLeg, Leg, Foot, ToeBase. Rosto pintado na textura.
- Espaço do personagem: +Z é a frente, +Y para cima, mão direita em −X. Pitch de cabeça negativo = olhar para cima.
- `ALTURA = { dirceu: 1.58, bia: 1.08, americo: 1.96, zuleide: 1.6 }` (m): o `loadRig` escala, põe os pés no chão
  e centraliza.
- `poseRig(R, lista)` volta à pose de descanso e aplica a lista: `[osso, [eixo no espaço do personagem], graus]` ou
  `['aim', osso, filho, [direção]]` (o `aimBone` gira o osso para o filho apontar na direção, convertendo para o
  espaço local pelo quaternion do pai). Use `aim` para braço: rotação em eixo do mundo dá pose impossível.
- `bracosBaixo(sx = 0.17, fz = 0.22)` = braços soltos ao lado do corpo.
- As cores dos GLB vêm lineares: converter com `convertLinearToSRGB` (senão sai lavado).

## 3. O que já foi medido e ajustado

| # | Ajuste | Estado | Medida |
|---|---|---|---|
| 1 | Sombra do personagem no mesmo matiz (`litC = base × 1,08; shC = pow(base, 1,4) × 0,8` quando `uSkin`) | entregue, esperando aprovação | pele luz 255 159 160 (ref 252 151 162), sombra 163 81 81 (ref 181 83 91) |

Cópia de antes do ajuste 1: `engine_antes_ajuste1.js` (no projeto de teste).

**Teste do relógio (15/12/2026, a pedido do autor: "aplicar a fila 2–11 antes"):** os ajustes 2 a 11 abaixo estão
aplicados juntos no motor do vídeo-teste do relógio (não incluído no pacote), mais três que o aceite pediu: textura desenhada no
cenário depois da luz, teto suave nos brancos (acima de 0,8 → ×0,4) e saturação +8 % na grade. O vídeo passou no aceite
(52 de 53, 0 falhas obrigatórias). Falta o autor aprovar o visual para esse motor virar o `engine.js` do kit.

## 4. O que a perícia manda mudar (a fila de ajustes, um por vez)

Cada item vira um ajuste: uma mudança, uma prancha antes × depois × referência com os números, aprovação.

| # | Mudança | Por quê (medida) | Onde no código |
|---|---|---|---|
| 2 | Tirar a hachura dos personagens e do cenário | a referência não tem hachura de máquina; rugas e pelos são traço desenhado | `uHatch` → 0; `hatchP` sem uso |
| 3 | Largura da linha pelo tamanho na tela, não pela distância | close 5–6,4 px, médio 3–4,2, aberto 2–3 (a 1080) | passo de tinta: `w` a partir da altura projetada do objeto/rosto |
| 4 | Cor da linha #120B0A | mediana medida (18, 11, 10) | passo de tinta |
| 5 | Desligar grão e vinheta | grão 0,04 nível; vinheta não existe | passo final |
| 6 | Personagem animado em 1s (todo quadro novo) | só 0,5 % de quadros repetidos na referência | `twos()` sai das animações do personagem |
| 7 | Pescoço/cabeça ao olhar para cima | dobra estranha no teste | distribuir o pitch em Spine/neck/Head |
| 8 | Close quase chapado | pele varia ~10 % no rosto inteiro no close | reduzir o degrau `shC` quando o rosto ocupa > 30 % da tela |
| 9 | Sombra projetada índigo no cenário | chão 99 89 68 → sombra 36 40 53 | `shadowTint` só no cenário, nunca no `uSkin` |
| 10 | Cenário com a receita de cor da cena | tabela de `imagem-e-traco.md` §4 | `setLook` e materiais do cenário |
| 11 | Desfoque de movimento de câmera fraco | mesmo nos chicotes a nitidez cai só ~4 % | `blur` em `cam(t)` só acima de ~40 px/q, curto |

Mais tarde, fora da fila de estilo: expressões (boca nas falas, piscar), texturas redesenhadas em alta para as
linhas internas ficarem nítidas, e as tomadas do roteiro com o rig (o código antigo de personagens de
primitivas — `ACT`, `buildChar`, `drawFace`, os 8 `SHOTS` de 0 a 15 s — foi reprovado e sai).

## 5. Armadilhas conhecidas

- **O render "parece travado" (nem imprime `goto`):** os arquivos estão no iCloud. O Desktop é sincronizado e, com o disco cheio, o macOS deixa só o marcador (`stat -f %Sf arquivo` mostra `dataless`). Importar o puppeteer lê centenas de arquivos e cada um espera o download. Renderize numa pasta local com o `npm install` lá dentro.
- **O medidor de câmera não vê movimento em área lisa:** céu chapado e parede na sombra sem textura medem ~0 px/q mesmo num tilt de 8 m. A textura desenhada (aplicada DEPOIS da luz, para aparecer na sombra) e as nuvens em faixas resolveram.
- **Câmera "parada" para a régua:** a deriva tem de ser contínua (~3 px/q no centro do quadro, velocidade oscilando ±50 % sem inverter) e cada cartela ganha um impulso curto de 9 q (empurra em degraus). Deriva constante emenda tudo numa fase longa só e reprova a duração das fases.
- **Filhotes oliva, noite que não muda:** a fórmula de pele (`uSkin`) ignora a cor da luz. Por cena há `pele` em `LOOKS` (tarde pêssego, noite laranja de lamparina sobre fundo marinho, a receita de `imagem-e-traco.md` §4).
- **Personagem no escuro:** a sombra da torre ou a luz de costas. A direção do sol é por tomada (`shot.light`).
- **Pele azulada:** a sombra do cenário vazou para o personagem. `uSkin` liga a fórmula do ajuste 1.
- **Pele salmão apagada na luz:** `litTint` multiplicando o personagem. Na pele, `litC = base × 1,08`.
- **Pose quebrada:** rotação em eixo do mundo. Use `aim`.
- **16 GB:** um render por vez; nada de perícia em 4K em paralelo.
