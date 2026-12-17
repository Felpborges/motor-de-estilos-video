// Gestos do boneco em números. Cada função devolve campos de pose para espalhar em m.ator (ou um 0..1 para mixA) e é
// função pura do quadro, como todo o resto. As medidas nas referências dizem de onde vieram; as duas adaptadas
// (antecipação no gesto e acento na palavra) não aparecem medidas lá e ficam discretas de propósito.
//
//   import { gesto, susto, impacto, afundar, acento } from './lib/gestos.js';
//   m.ator('heroi', { ...HEROI, bracoD: mixA([8, 6], [92, -8], gesto(F, 214, 7)), ...susto(Fi, 80), ...acento(F, [199]) });
import { cl, mix } from './tempo.js';

const suave = u => { u = cl(u); return u * u * (3 - 2 * u); };

// Gesto de membro: 0 → 1 a partir do quadro f0, em `dur` quadros (medido: o braço se estende em 6 a 8, v5 f214–221).
// Adaptação: 3 quadros antes ele recua um pouco (antecipa, o valor fica negativo e o mixA leva o braço para o lado
// oposto), vai, passa do ponto e assenta em `assenta` quadros. Antecipa 0 e passa 0 = o gesto medido, liso.
export function gesto(F, f0, dur = 7, { antecipa = 0.12, passa = 0.1, assenta = 4 } = {}) {
  const pre = 3;
  if (F < f0 - pre) return 0;
  if (F < f0) return -antecipa * Math.sin(Math.PI / 2 * (F - (f0 - pre)) / pre);
  if (F < f0 + dur) return mix(-antecipa, 1 + passa, suave((F - f0) / dur));
  return 1 + passa * (1 - suave((F - f0 - dur) / assenta));
}

// Susto ou acordar (medido, v5 f80, f536, f1017): a cabeça sobe ~99 unidades em 2 quadros e assenta em ~8;
// 60 % vem do tronco (`estica`, só no estilo pintado) e 40 % do corpo inteiro (`pulo`, em metros).
export function susto(Fi, f) {
  const d = Fi - f; if (d < 0 || d > 10) return {};
  const k = d <= 2 ? d / 2 : 1 - suave((d - 2) / 8);
  return { estica: 59 * k, pulo: 0.09 * k };
}

// Impacto (medido, v5 regra 9): o boneco estica um quadro e volta em três. A câmera não treme.
export const impacto = (Fi, f) => { const v = [-0.17, -0.09, -0.03][Fi - f]; return v == null ? {} : { esmaga: v }; };

// Cabeça afundada que salta (medido): de afundada (64) ela volta com um passo além do ponto, 34 → −12 → −5 → 0.
export function afundar(Fi, f, de = 64) {
  if (Fi < f) return { afunda: de };
  const v = [34, -12, -5].map(x => x * de / 64)[Fi - f];
  return { afunda: v ?? 0 };
}

// Acento (adaptado): a cabeça marca uma palavra forte com um aceno curto, desce `unidades` e volta em 6 quadros,
// começando 2 antes da palavra (o quadro da cartela no planos.json). De 1 a 3 palavras por vídeo, as que carregam a
// virada ou o número; em toda frase vira tique.
export function acento(F, quadros, unidades = 12) {
  let a = 0;
  for (const f of [].concat(quadros)) { const d = F - (f - 2); if (d >= 0 && d < 6) a += unidades * Math.sin(Math.PI * d / 6); }
  return a ? { afunda: a } : {};
}
