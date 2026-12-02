// 5.4 O potencial vetor. A is always drawn as a vector field (field3D) next to B.
//   potencial-vetor    (3D) 1 ∇·B = 0 ⇒ B = ∇×A (B uniforme) · 2 exemplo: A = ½ B × r, o rotacional ·
//                      3 A não é único: A + ∇λ (outro A com o mesmo B); calibre de Coulomb
//   potencial-poisson  (3D) uma espira: 1 Ampère em termos de A · 2 ∇²A = −μ0J · 3 a integral: A segue a
//                      corrente · 4 B = ∇×A atravessa a espira
//   ex-5-25            (3D) Problema 5.25 e extra da Lista 5, a montagem: 1 A = A(s) ẑ · 2 o rotacional em
//                      cilíndricas · 3 a EDO para A(s)
//   ex-5-25b           (3D) a resolução: 1 A(s) fora · 2 A(s) dentro · 3 o perfil: continuidade em s = R
{
const DEG = Eletro.DEG;

// ---------------------------------------------------------------------------------------------------------
// Uniform B = B0 ẑ: A = ½ B × r = (B0/2)(−y, x, 0); another choice with the same B, A' = A + ∇λ with
// λ = B0xy/2: A' = (0, B0 x, 0). Both have curl B0 ẑ and zero divergence.
Eletro.slide('potencial-vetor', {
  heading: 'O potencial vetor magnético',
  three: { phi: 64 * DEG, theta: -50 * DEG, distance: 11.5 },
  box: [46, 54],
  legend: [{ key: 'B', tex: '\\mathbf B', color: (P) => P.accent, from: 1, label: 'campo magnético' },
           { key: 'A', tex: '\\mathbf A', color: (P) => P.series[4], from: 2, label: 'potencial vetor' },
           { key: 'A2', tex: "\\mathbf A'", color: (P) => P.series[3], from: 3, label: 'outro potencial' }],
  legendAt: { right: 4.2, top: 65 },
  notes: 'Como ∇·B = 0, B é o rotacional de algum campo A (assim como ∇×E = 0 permite E = −∇V). Exemplo: para B '
    + 'uniforme, A = ½ B × r circula em torno de B (as setas vermelhas), assim como B circula em torno de uma '
    + 'corrente. A não é único: somar um gradiente não muda B; A\' = (0, B0x, 0) (verde) dá o mesmo campo. Essa '
    + 'liberdade permite escolher ∇·A = 0, o calibre de Coulomb. Use a legenda para comparar os campos.',
  html: () => `<div class="el-box el-small" style="width:40%">
    ${Eletro.steps([
      [1, 'A divergência de um rotacional é sempre nula, e $\\nabla\\cdot\\mathbf B=0$: $$\\nabla\\cdot(\\nabla\\times\\mathbf A)=0\\;\\Rightarrow\\;\\mathbf B=\\nabla\\times\\mathbf A$$'
        + '<span class="el-why">assim como $\\nabla\\times\\mathbf E=0$ permite $\\mathbf E=-\\nabla V$.</span>', 2],
      [2, 'Exemplo: $\\mathbf B=B_0\\,\\hat{\\mathbf z}$ uniforme e $\\mathbf A=\\tfrac12\\,\\mathbf B\\times\\mathbf r=\\tfrac{B_0}{2}(-y,\\,x,\\,0)$: '
        + '$$(\\nabla\\times\\mathbf A)_z=\\frac{\\partial A_y}{\\partial x}-\\frac{\\partial A_x}{\\partial y}=\\frac{B_0}{2}+\\frac{B_0}{2}=B_0$$'
        + '<span class="el-why">$\\mathbf A$ circula em torno de $\\mathbf B$, como $\\mathbf B$ circula em torno de $\\mathbf J$.</span>'],
      [3, '$\\mathbf A$ não é único: como $\\nabla\\times\\nabla\\lambda=0$, $\\mathbf A\'=\\mathbf A+\\nabla\\lambda$ dá o mesmo $\\mathbf B$. '
        + 'Com $\\lambda=\\tfrac{B_0}{2}xy$: $\\mathbf A\'=(0,\\,B_0x,\\,0)$. '
        + '<span class="el-why">Usamos essa liberdade para impor $\\nabla\\cdot\\mathbf A=0$ (calibre de Coulomb); os dois exemplos já a satisfazem.</span>'],
    ])}
  </div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(64 * DEG, -50 * DEG, 11.5);
    return {
      B: Eletro.field3D(M, P, () => [0, 0, 1], { box: [-2.4, 2.4, -2.4, 2.4, -1.8, 1.8], step: 1.2, color: P.accent, ref: 0.1, len: 0.45 }),
      A: Eletro.field3D(M, P, (x, y) => [-y / 2, x / 2, 0], { box: [-2.4, 2.4, -2.4, 2.4, -1.2, 1.2], step: 0.8, color: P.series[4], len: 0.4 }),
      A2: Eletro.field3D(M, P, (x) => [0, x, 0], { box: [-2.0, 2.0, -2.0, 2.0, -0.8, 0.8], step: 0.8, color: P.series[3], len: 0.4 }),
    };
  },
  steps: [
    (o, { M }) => [new M.FadeIn(o.B, { duration: 1.2 })],
    (o, { M }) => [new M.FadeIn(o.A, { duration: 1.2 })],
    (o, { M }) => [new M.FadeIn(o.A2, { duration: 1.2 })],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// A circular loop of radius RL in the plane z = 0, current counterclockwise seen from +z. A = (μ0I/4π)∮dl'/r
// and B from Biot–Savart, both summed over a 48-gon (units μ0I/4π).
const RL = 1.3, NL = 48;
const LOOP = E5.ring(RL, 0, NL);

Eletro.slide('potencial-poisson', {
  heading: 'A equação de A e a analogia com V',
  three: { phi: 64 * DEG, theta: -50 * DEG, distance: 11.5 },
  box: [46, 54],
  legend: [{ key: 'A', tex: '\\mathbf A', color: (P) => P.series[4], from: 3, label: 'potencial vetor' },
           { key: 'B', tex: '\\mathbf B', color: (P) => P.series[1], from: 4, label: 'campo magnético' }],
  notes: 'Substituindo B = ∇×A na lei de Ampère e usando a identidade do rotacional do rotacional, aparece '
    + '∇(∇·A) − ∇²A. No calibre de Coulomb o primeiro termo some e ficam três equações de Poisson, uma por '
    + 'componente: a mesma equação de V, com ρ/ε0 trocado por μ0J. A solução é portanto a mesma integral. Para uma '
    + 'espira, cada elemento contribui com A na direção da sua corrente: A circula junto com a espira (vermelho), '
    + 'enquanto B = ∇×A atravessa a espira (dourado).',
  html: () => `<div class="el-box el-small" style="width:40%">
    ${Eletro.steps([
      [1, 'Ampère em termos de $\\mathbf A$, com a identidade do rotacional do rotacional: '
        + '$$\\nabla\\times\\mathbf B=\\nabla(\\nabla\\cdot\\mathbf A)-\\nabla^2\\mathbf A=\\mu_0\\mathbf J$$', 2],
      [2, 'No calibre de Coulomb, $\\nabla\\cdot\\mathbf A=0$: $$\\nabla^2\\mathbf A=-\\mu_0\\mathbf J$$'
        + '<span class="el-why">Três equações de Poisson, uma por componente, como $\\nabla^2V=-\\rho/\\epsilon_0$.</span>'],
      [3, 'Mesma solução que $V$ (com $\\mathbf A\\to0$ no infinito): $$\\mathbf A(\\mathbf r)=\\frac{\\mu_0}{4\\pi}\\int\\frac{\\mathbf J(\\mathbf r\')}{r}\\,d\\tau\'=\\frac{\\mu_0 I}{4\\pi}\\oint\\frac{d\\mathbf l\'}{r}$$'
        + '<span class="el-why">Cada elemento contribui na direção da sua corrente: $\\mathbf A$ circula junto com a espira.</span>'],
      [4, 'E $\\mathbf B=\\nabla\\times\\mathbf A$ atravessa a espira. <span class="el-why">$\\mathbf A$ acompanha $\\mathbf J$; $\\mathbf B$ circula em torno de $\\mathbf J$.</span>'],
    ])}
  </div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(64 * DEG, -50 * DEG, 11.5);
    const near = (x, y, z) => Math.abs(z) < 0.35 && Math.abs(Math.hypot(x, y) - RL) < 0.35;
    const Aloop = (x, y, z) => {
      const A = [0, 0, 0];
      for (let k = 0; k < NL; k++) {
        const a = LOOP[k], b = LOOP[k + 1], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0];
        const r = Math.hypot(x - m[0], y - m[1], z);
        A[0] += (b[0] - a[0]) / r; A[1] += (b[1] - a[1]) / r;
      }
      return A;
    };
    const box = [-2.4, 2.4, -2.4, 2.4, -1.6, 1.6];
    return {
      loop: new M.Torus({ radius: RL, tubeRadius: 0.05, color: P.fg }),
      I: E5.arrow(M, [RL, -0.5, 0], [0, 1.0, 0], P.fg, 0.08),
      A: Eletro.field3D(M, P, Aloop, { box, step: 0.8, color: P.series[4], len: 0.4, stop: near }),
      B: Eletro.field3D(M, P, E5.polyB(LOOP), { box: [-2.0, 2.0, -2.0, 2.0, -2.0, 2.0], step: 0.8, color: P.series[1], len: 0.4, stop: near }),
      leg: [E5.lab(M, 'I', [-3.7, 2.9], P.fg, 34)],
    };
  },
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.leg); return [new M.FadeIn(o.loop), new M.FadeIn(o.I), new M.FadeIn(o.leg[0])]; },
    (o, { M }) => [new M.Indicate(o.loop)],
    (o, { M }) => [new M.FadeIn(o.A, { duration: 1.2 })],
    (o, { M }) => [new M.FadeIn(o.B, { duration: 1.2 })],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// A long wire of radius RW along z with uniform current I. A = A(s) ẑ; in units of μ0I/(2π):
//   outside  A = −ln(s/R)          (A(R) = 0, the list's choice)
//   inside   A = (1 − s²/R²)/2     (matching A(R) = 0; dA/ds = −1/R on both sides at s = R)
const RW = 1.0, SMAX = 2.7;
const Aout = (s) => -Math.log(s / RW), Ain = (s) => 0.5 * (1 - (s * s) / (RW * RW));
const Aof = (s) => (s < RW ? Ain(s) : Aout(s));
const Afield = (part) => (x, y) => {
  const s = Math.hypot(x, y);
  if ((part === 'in' && s >= RW) || (part === 'out' && s < RW)) return [0, 0, 0];
  return [0, 0, Aof(s)];
};
const wireScene = (M, P) => ({
  wire: E5.wireZ(M, { radius: RW, height: 4.8, color: P.series[0], opacity: 0.2 }),
  I: E5.arrow(M, [0, 0, 2.4], [0, 0, 0.8], P.fg, 0.08),
  // A on one grid, B on another (no shared points): each arrow sits at its own point
  B: Eletro.field3D(M, P, E5.wireB(RW), { box: [-2.0, 2.0, -2.0, 2.0, -1.6, 1.6], step: 0.8, color: P.series[1], len: 0.38, ref: 1 }),
});

Eletro.slide('ex-5-25', {
  heading: 'Potencial vetor de um fio: a montagem',
  three: { phi: 66 * DEG, theta: -50 * DEG, distance: 12 },
  box: [46, 54],
  legend: [{ key: 'A', tex: '\\mathbf A', color: (P) => P.accent, from: 1, label: 'potencial vetor' },
           { key: 'B', tex: '\\mathbf B', color: (P) => P.series[1], from: 3, label: 'campo magnético' }],
  notes: 'Problema 5.25 e o extra da Lista 5. Por simetria, A = A(s) ẑ: paralelo à corrente e só dependente de s. '
    + 'As setas de A são verticais: para cima dentro do fio (A > 0), para baixo fora (A < 0), com A = 0 em s = R '
    + '(a escolha da lista; as setas ficam pálidas ali). Em cilíndricas, ∇×(A ẑ) = −dA/ds φ̂, e ∇·A = ∂A_z/∂z = 0 '
    + 'automaticamente. Igualando a B, que já conhecemos pela lei de Ampère (dourado), sobra uma equação de '
    + 'primeira ordem para A(s).',
  html: () => `<div class="el-box el-small" style="width:40%">${Eletro.ex('5.25 e extra', 5)}
    <p class="el-q">Um fio reto e longo de raio $R$ conduz uma corrente $I$ uniforme. Encontre o potencial vetor dentro e fora
    do fio a partir de $\\mathbf B$, com $A(R)=0$.</p>
    ${Eletro.steps([
      [1, 'Por simetria, $\\mathbf A$ tem a direção da corrente e só depende de $s$: $\\mathbf A=A(s)\\,\\hat{\\mathbf z}$. '
        + '<span class="el-why">Então $\\nabla\\cdot\\mathbf A=\\partial A_z/\\partial z=0$ automaticamente.</span>', 2],
      [2, 'Em cilíndricas, $$\\nabla\\times(A\\,\\hat{\\mathbf z})=\\frac{1}{s}\\frac{\\partial A}{\\partial\\phi}\\,\\hat{\\mathbf s}-\\frac{\\partial A}{\\partial s}\\,\\hat\\phi=-\\frac{dA}{ds}\\,\\hat\\phi$$', 3],
      [3, 'Igualando ao $\\mathbf B$ da lei de Ampère (dentro, $I_{\\text{env}}=I s^2/R^2$): '
        + '$$-\\frac{dA}{ds}=B(s)=\\begin{cases}\\dfrac{\\mu_0 I s}{2\\pi R^2}, & s<R\\\\[1.2ex] \\dfrac{\\mu_0 I}{2\\pi s}, & s>R\\end{cases}$$'
        + '<span class="el-why">Uma EDO de primeira ordem para $A(s)$.</span>'],
    ])}
  </div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(66 * DEG, -50 * DEG, 12);
    return {
      ...wireScene(M, P),
      A: Eletro.field3D(M, P, (x, y) => [0, 0, Aof(Math.hypot(x, y))], { box: [-2.4, 2.4, -2.4, 2.4, -2, 2], step: 0.8,
        color: P.accent, len: 0.4, ref: 0.5 }),
    };
  },
  steps: [
    (o, { M }) => [Eletro.solidIn(M, o.wire, 0.2), new M.FadeIn(o.I), new M.FadeIn(o.A, { duration: 1.2 })],
    (o, { M }) => [new M.Indicate(o.I)],
    (o, { M }) => [new M.FadeIn(o.B, { duration: 1.2 })],
  ],
});

Eletro.slide('ex-5-25b', {
  heading: 'Potencial vetor de um fio: a resolução',
  three: { phi: 66 * DEG, theta: -50 * DEG, distance: 12 },
  box: [46, 54],
  legend: [{ key: 'Aout', tex: '\\mathbf A', color: (P) => P.accent, from: 1, label: 'fora do fio' },
           { key: 'Ain', tex: '\\mathbf A', color: (P) => P.series[4], from: 2, label: 'dentro do fio' },
           { key: 'B', tex: '\\mathbf B', color: (P) => P.series[1], from: 1, label: 'campo magnético' }],
  legendAt: { right: 4.2, top: 65 },
  notes: 'Fora, −dA/ds = μ0I/(2πs) integra para A = −(μ0I/2π) ln(s/R), já com A(R) = 0. Dentro, −dA/ds = '
    + 'μ0Is/(2πR²) dá A = (μ0I/4π)(1 − s²/R²). A curva no plano vertical mostra A_z(s) como altura: contínua em '
    + 's = R e com a mesma inclinação dos dois lados (B contínuo). Fora, A diverge logaritmicamente: por isso não '
    + 'se pode tomar A = 0 no infinito para um fio infinito, e escolhemos A(R) = 0.',
  html: () => `<div class="el-box el-small" style="width:40%">${Eletro.ex('5.25 e extra', 5)}
    ${Eletro.steps([
      [1, 'Fora ($s>R$), integrando de $R$ a $s$ com $A(R)=0$: $$A(s)=-\\int_R^s\\frac{\\mu_0 I}{2\\pi s\'}\\,ds\'=-\\frac{\\mu_0 I}{2\\pi}\\ln\\frac{s}{R}$$'],
      [2, 'Dentro ($s<R$), integrando de $s$ a $R$: $$A(s)=\\int_s^R\\frac{\\mu_0 I s\'}{2\\pi R^2}\\,ds\'=\\frac{\\mu_0 I}{4\\pi}\\left(1-\\frac{s^2}{R^2}\\right)$$'],
      [3, 'Em $s=R$: $A=0$ dos dois lados e $-dA/ds=\\mu_0 I/(2\\pi R)$ dos dois lados, <span class="el-why">pois $B$ não salta. '
        + 'Fora, $A$ diverge como $\\ln s$: por isso não se pode fixar $A=0$ no infinito para um fio infinito.</span>'],
    ])}
  </div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(66 * DEG, -50 * DEG, 12);
    // A on a grid that avoids the plane y = 0, where the profile curve A_z(s) is drawn
    const grid = { box: [-2.4, 2.4, -2.0, 2.0, -2, 2], step: 0.8, len: 0.4, ref: 0.5 };
    const curve = (x0, x1, color) => new M.TubeFromPoints({ points: Array.from({ length: 41 }, (_, k) => {
      const x = x0 + (x1 - x0) * k / 40; return [x, 0, Aof(Math.max(Math.abs(x), 1e-3))]; }), radius: 0.04, color });
    return {
      ...wireScene(M, P),
      Aout: Eletro.field3D(M, P, Afield('out'), { ...grid, color: P.accent }),
      Ain: Eletro.field3D(M, P, Afield('in'), { ...grid, color: P.series[4] }),
      base: new M.Line3D({ start: [-SMAX, 0, 0], end: [SMAX, 0, 0], color: P.muted, lineWidth: 2 }),
      cOut: new M.Group(curve(RW, SMAX, P.accent), curve(-SMAX, -RW, P.accent)),
      cIn: curve(-RW, RW, P.series[4]),
      marks: new M.Group(new M.Sphere({ radius: 0.07, center: [RW, 0, 0], color: P.fg }), new M.Sphere({ radius: 0.07, center: [-RW, 0, 0], color: P.fg })),
      leg: [E5.lab(M, '\\text{curva: } A_z(s)', [-3.0, 2.9], P.fg, 30), E5.lab(M, 'A(R)=0', [-3.2, 2.3], P.muted, 30)],
    };
  },
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.leg);
      return [Eletro.solidIn(M, o.wire, 0.2), new M.FadeIn(o.I), new M.FadeIn(o.B), new M.FadeIn(o.Aout), new M.FadeIn(o.base),
        new M.FadeIn(o.cOut), new M.FadeIn(o.marks), ...o.leg.map((l) => new M.FadeIn(l))]; },
    (o, { M }) => [new M.FadeIn(o.Ain), new M.FadeIn(o.cIn)],
    (o, { scene, fast }) => Eletro.cam(scene, fast, 84, -90, 12),
  ],
});
}
