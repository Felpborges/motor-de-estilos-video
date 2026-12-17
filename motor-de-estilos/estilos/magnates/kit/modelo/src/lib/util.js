// Ferramentas sem estado. Tudo que é "aleatório" sai de uma semente: o mesmo quadro sai sempre igual.
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const inv = (a, b, x) => clamp((x - a) / (b - a));
export const suave = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export const entraSai = t => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const saiCubica = t => 1 - Math.pow(1 - clamp(t), 3);
export const saiExpo = t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(t)));
export const voltaPassando = (t, s = 1.70158) => { t = clamp(t) - 1; return t * t * ((s + 1) * t + s) + 1; };

export function hash(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123; return x - Math.floor(x); }
export function rng(seed) {
  let s = (Math.floor(seed) >>> 0) || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

// Integra um movimento medido "por quadro" (ex.: zoom 1,0023 por quadro) até o quadro q, com perfil de velocidade.
// perfil(u) devolve a velocidade relativa em u ∈ [0,1]; a área sob o perfil é normalizada para dar o total pedido.
// Integração contínua (trapézios com o último passo parcial): sem degraus, então o movimento não trepida.
export function acumulado(total, q, n, perfil = () => 1, passos = 400) {
  const area = x => { const k = Math.max(1, Math.ceil(passos * x)); const h = x / k; let s = 0;
    for (let i = 0; i < k; i++) s += (perfil(i * h) + perfil((i + 1) * h)) * h / 2; return s; };
  const x = clamp(q / n); return total * area(x) / area(1);
}

// Curva medida por quadro → valor acumulado no quadro q (interpolação linear entre pontos [quadro, valor/quadro]).
export function porQuadro(pontos, q) {
  if (q <= pontos[0][0]) return pontos[0][1];
  for (let i = 1; i < pontos.length; i++) { const [a, va] = pontos[i - 1], [b, vb] = pontos[i]; if (q <= b) return va + (vb - va) * (q - a) / (b - a); }
  return pontos[pontos.length - 1][1];
}
// soma de uma taxa por quadro de 0 até q (q pode ser fracionário)
export function somaPorQuadro(pontos, q) { let s = 0; const k = Math.floor(q); for (let i = 0; i < k; i++) s += porQuadro(pontos, i); return s + porQuadro(pontos, k) * (q - k); }
