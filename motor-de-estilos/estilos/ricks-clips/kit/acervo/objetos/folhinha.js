// OBJETO DO ACERVO · folhinha — calendário de folhas destacáveis ("folhinha" de parede ou de mesa): bloco grosso de papel
// com a cabeça de papelão vermelho (argola de pendurar), e a folha da frente com o DIA grande e o MÊS embaixo. Origem: caverna.
//
// Contrato: export default function (K, op = {}) → { g, ...peças }; g com a base em y 0, sem traço (quem usa põe num
// cenário antes do contornar). A frente olha para +z.
// op: {
//   datas: ['20 AGO', '14 SET'],   // as folhas que a frente pode mostrar ("DIA MÊS"; o ano é opcional: '14 SET 1962')
//   folhas: 40,                     // espessura do bloco (folhas que ainda restam; 0,9 mm cada)
//   larg: 0.22, alt: 0.3,           // tamanho da folha em metros (padrão de mesa: 22 × 30 cm; de parede: 0.34 × 0.46)
//   cabeca: '#b8322a',              // cor do cartão do topo · tinta: '#2a2a30' (dia e mês) · domingo: false (dia em vermelho)
//   pe: true,                       // cavalete atrás (de mesa); false = de parede (pendurar com pousar/position)
// }
// Peças: frente (a folha da frente), mostrar(i) troca a data por índice de `datas` (estado discreto: chame com Fi),
// folhaSolta(data) → painel de uma folha arrancada (para espalhar na mesa ou voar), bloco (a espessura; mude scale.z).
// Texto sempre de frente para +z: lê certo (nunca espelhado) com a câmera de frente (az entre −70 e 70).
// Medidas: folha de mesa 0,22 × 0,30 m, topo em ~0,36 m; o dia ocupa ~45 % da altura da folha (lê bem num detalhe
// de dist 0,9 a 1,3 com fov 30). Enquadramento que funcionou: detalhe az 0 a 15, el 6 a 10, dist 1,0, alvo no centro da
// folha; e a casada de uma folhinha para outra no mesmo quadro (a fusão casada da caverna, f818).
import { manchar, lapis } from '../../lib/oficina.js';

const FONTE = '"Montserrat", "Arial Black", sans-serif';

export default function folhinha(K, op = {}) {
  const { THREE, mundo, formas } = K;
  const { toon, painel } = mundo;
  const { rb, canvasTex } = formas;
  const L = op.larg ?? 0.22, A = op.alt ?? 0.3, N = op.folhas ?? 40, esp = 0.0009 * N + 0.004;
  const datas = op.datas || ['20 AGO'];
  const tinta = op.tinta || '#2a2a30', vermelho = op.cabeca || '#b8322a';
  const g = new THREE.Group();

  // a folha desenhada: papel creme, dia enorme, mês, risco do picote no topo
  const desenharFolha = (txt, { solta = false } = {}) => (c, w, h) => {
    const [dia, mes, ano] = String(txt).split(' ');
    c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h);
    const d = c.createLinearGradient(0, 0, w, h); d.addColorStop(0, 'rgba(255,255,255,.28)'); d.addColorStop(1, 'rgba(120,80,40,.14)'); c.fillStyle = d; c.fillRect(0, 0, w, h);
    manchar(c, w, h, { n: 30, forca: 0.035, semente: 5 + dia.length, tam: 0.3 });
    c.strokeStyle = 'rgba(90,70,50,.35)'; c.lineWidth = w * 0.006; c.setLineDash([w * 0.02, w * 0.015]); c.beginPath(); c.moveTo(0, h * 0.035); c.lineTo(w, h * 0.035); c.stroke(); c.setLineDash([]);
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    c.fillStyle = op.domingo ? '#b8322a' : tinta; c.font = `900 ${h * 0.5}px ${FONTE}`; c.fillText(dia, w / 2, h * 0.64, w * 0.9);
    c.fillStyle = vermelho; c.font = `900 ${h * 0.16}px ${FONTE}`; c.fillText(mes, w / 2, h * 0.84, w * 0.86);
    if (ano) { c.fillStyle = 'rgba(42,42,48,.7)'; c.font = `800 ${h * 0.065}px ${FONTE}`; c.fillText(ano, w / 2, h * 0.94); }
    c.strokeStyle = 'rgba(58,42,34,.5)'; c.lineWidth = w * 0.014; c.strokeRect(0, 0, w, h);
    if (solta) { c.strokeStyle = 'rgba(58,42,34,.35)'; c.lineWidth = w * 0.006; lapis(c, 0, h * 0.012, w, h * 0.02, 3, dia.length); }
  };
  const tex = datas.map((t, i) => canvasTex(256, Math.round(256 * A / L), desenharFolha(t), { repetir: false }));

  // o bloco de folhas (laterais creme com risquinhos) e a cabeça de papelão
  const lateral = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#e9dfc6'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(120,100,70,.4)'; c.lineWidth = 1; for (let i = 0; i < 24; i++) { c.beginPath(); c.moveTo(0, i * h / 24); c.lineTo(w, i * h / 24); c.stroke(); } });
  const bloco = new THREE.Group();
  bloco.add(rb(L * 0.995, A * 0.97, esp, toon(0xffffff, { mapa: lateral }), 0, A * 0.485, -esp / 2, 0.002));
  g.add(bloco);
  const frente = new THREE.Mesh(new THREE.PlaneGeometry(L, A * 0.94), toon(0xffffff, { mapa: tex[0] }));
  frente.position.set(0, A * 0.47, 0.0012); frente.userData.semTraco = true; frente.receiveShadow = true; g.add(frente);
  const cab = rb(L * 1.04, A * 0.13, esp + 0.012, toon(vermelho), 0, A * 0.97, -esp / 2, 0.006); g.add(cab);
  const argola = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.0025, 6, 16), toon('#c9c4b8')); argola.position.set(0, A * 1.05, -esp / 2); g.add(argola);
  if (op.pe !== false) { const pe = rb(L * 0.8, A * 0.92, 0.008, toon('#7a2620'), 0, A * 0.45, -esp - 0.09, 0.003); pe.rotation.x = -0.32; g.add(pe); }

  const mostrar = i => { const t = tex[Math.max(0, Math.min(tex.length - 1, i))]; if (frente.material.map !== t) { frente.material.map = t; frente.material.needsUpdate = true; } };
  const folhaSolta = txt => { const p = painel(L, A * 0.94, desenharFolha(txt, { solta: true }), { px: 256, emissivo: false }); p.receiveShadow = true; return p; };
  return { g, frente, bloco, mostrar, folhaSolta, larg: L, alt: A, esp };
}
