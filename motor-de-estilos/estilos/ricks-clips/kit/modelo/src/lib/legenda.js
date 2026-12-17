// A legenda queimada. Medida por pixel nas cinco referências (quadro de 1080 × 1920):
//   posição   : centralizada; linha de base em y = 1376 (centro óptico em 70,3 % da altura). Nunca muda de lugar.
//   fonte     : sem serifa geométrica, peso Black ("a" de dois andares). Altura da maiúscula = 54 px → corpo ≈ 77 px.
//   cor       : branco puro. Nenhuma palavra colorida, nenhum emoji, nenhuma caixa de fundo.
//   contorno  : preto, ~6 px, mais sombra preta macia deslocada para baixo e para a direita.
//   caixa     : como na frase (minúsculas; maiúscula só em início de frase e nome próprio); a pontuação aparece.
//   troca     : SECA, em 1 quadro. Sem pop, sem escala, sem fade. Não treme, não some na fusão.
//   conteúdo  : 1 palavra (70 a 79 % das cartelas), 2 quando uma é palavra-função, 3 no máximo; sempre uma linha.
export const LEGENDA = { familia: 'Montserrat', peso: 900, corpo: 77, base: 1376, contorno: 12, largMax: 0.86 };

export function desenharLegenda(ctx, W, H, texto, o = LEGENDA) {
  if (!texto) return;
  const s = W / 1080;
  let corpo = o.corpo * s;
  ctx.save();
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  ctx.font = `${o.peso} ${corpo}px "${o.familia}", "Arial Black", sans-serif`;
  const larg = ctx.measureText(texto).width;
  if (larg > W * o.largMax) { corpo *= W * o.largMax / larg; ctx.font = `${o.peso} ${corpo}px "${o.familia}", "Arial Black", sans-serif`; }
  const x = W / 2, y = o.base * (H / 1920);
  // sombra macia para baixo e para a direita
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 7 * s; ctx.shadowOffsetX = 3 * s; ctx.shadowOffsetY = 4 * s;
  ctx.strokeStyle = '#000'; ctx.lineWidth = o.contorno * s; ctx.strokeText(texto, x, y);
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#fff'; ctx.fillText(texto, x, y);
  ctx.restore();
}
