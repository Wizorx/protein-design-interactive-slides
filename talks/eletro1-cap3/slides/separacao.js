// 3.3 Separação de variáveis. Each slide: the figure plus numbered steps (qualitative reason + derivation, formulas
// in LaTeX), revealed click by click.
//   sep-cartesianas  (2D) o vão infinito do Exemplo 3.3: 1 a geometria · 2 separação (dedução) · 3 as condições
//                    escolhem senos e exponenciais
//   sep-modos        (2D) 1 os modos e o decaimento · 2 a série (soma com 1 termo) · 3 truque de Fourier (16 termos)
//   ex-3-12          (3D) Problema 3.12, duas tiras a ±V0: 1 o contorno · 2 a integral de Fourier (1 termo) ·
//                    3 quais n sobrevivem (3 termos) · 4 resultado (40 termos, vista de frente)
//   sep-legendre     (2D) esféricas com simetria azimutal: 1 a solução geral · 2 os polinômios P0…P3 ·
//                    3 dentro e fora · 4 ortogonalidade
//   ex-3-20          (3D, campo em todo o espaço) Exemplo 3.8 e Problema 3.20: 1 campo uniforme · 2 esfera neutra
//                    (coeficientes a partir do contorno) · 3 esfera com carga Q
{
const L = -4.2, S = Eletro.steps, DEG = Eletro.DEG;

// ---------------------------------------------------------------------------------------------------------
// The slot, drawn in the upper left: plates at y = 0 and y = a run off to the right, the strip at x = 0.
const SX0 = -7.2, SY0 = 0.15, SA = 2.6, SX1 = -0.8;

Eletro.slide('sep-cartesianas', {
  heading: 'Cartesianas: o vão infinito',
  notes: 'Exemplo 3.3. Duas placas aterradas em y = 0 e y = a, uma faixa em x = 0 a potencial V0(y), e V → 0 '
    + 'quando x → ∞. Tentamos V = X(x)Y(y): a equação se separa em duas que valem uma constante cada. As '
    + 'condições escolhem as exponenciais decrescentes em x e os senos em y com k = nπ/a.',
  html: () => `<div class="el-box el-right el-tiny" style="width:44%">${S([
    [1, '<b>O problema (Exemplo 3.3).</b> Placas aterradas em $y=0$ e $y=a$; em $x=0$ uma faixa a potencial $V_0(y)$; '
      + '$V\\to0$ quando $x\\to\\infty$. Sem carga dentro: resolver $\\frac{\\partial^2V}{\\partial x^2}+\\frac{\\partial^2V}{\\partial y^2}=0$.'],
    [2, '<b>Separação.</b> Com $V=X(x)Y(y)$: $X\'\'Y+XY\'\'=0$. Dividindo por $XY$:'
      + '$$\\underbrace{\\frac{X\'\'}{X}}_{f(x)}+\\underbrace{\\frac{Y\'\'}{Y}}_{g(y)}=0$$'
      + 'O 1º termo só depende de $x$ e o 2º só de $y$; para valer em todo $x$ e $y$, cada termo é constante: $\\frac{X\'\'}{X}=k^2$ e $\\frac{Y\'\'}{Y}=-k^2$.'],
    [3, '<b>As condições escolhem.</b> $X=Ae^{kx}+Be^{-kx}$ e $Y=C\\sin ky+D\\cos ky$. $V\\to0$ em $x\\to\\infty$ $\\Rightarrow A=0$; '
      + '$Y(0)=0\\Rightarrow D=0$; $Y(a)=0\\Rightarrow \\sin ka=0\\Rightarrow k=\\frac{n\\pi}{a}$. Cada $n$ dá uma solução-produto.'],
  ], { 1: 2 })}</div>`,
  build: ({ M, P }) => ({
    plates: [
      new M.Line({ start: [SX0, SY0, 0], end: [SX1, SY0, 0], color: P.fg, strokeWidth: 5 }),
      new M.Line({ start: [SX0, SY0 + SA, 0], end: [SX1, SY0 + SA, 0], color: P.fg, strokeWidth: 5 }),
    ],
    strip: new M.Line({ start: [SX0, SY0, 0], end: [SX0, SY0 + SA, 0], color: P.series[1], strokeWidth: 9 }),
    lab: [
      Eletro.tex(M, 'V=0', [SX0 + 3.2, SY0 + SA + 0.35], P.muted, 30),
      Eletro.tex(M, 'V=0', [SX0 + 3.2, SY0 - 0.35], P.muted, 30),
      Eletro.tex(M, 'V_0(y)', [SX0 + 0.85, SY0 + SA / 2], P.series[1], 32),
      Eletro.tex(M, 'V\\to 0', [SX1 - 0.2, SY0 + SA / 2], P.muted, 30),
      Eletro.tex(M, 'a', [SX0 - 0.35, SY0 + SA / 2], P.muted, 30),
    ],
    eqSep: Eletro.tex(M, 'V=X(x)\\,Y(y)\\;\\Rightarrow\\;\\dfrac{X\'\'}{X}+\\dfrac{Y\'\'}{Y}=0', [L, -1.05], P.fg, 36),
    eqXY: Eletro.tex(M, 'X\'\'=k^2X,\\qquad Y\'\'=-k^2Y', [L, -2.1], P.fg, 34),
    eqSol: Eletro.tex(M, 'e^{-kx}\\,\\sin ky,\\qquad k=\\dfrac{n\\pi}{a}', [L, -3.1], P.accent, 34),
  }),
  steps: [
    (o, { M }) => [...o.plates.map((p) => new M.Create(p)), new M.Create(o.strip), ...o.lab.map((l) => new M.FadeIn(l))],
    (o, { M }) => [new M.Write(o.eqSep), new M.FadeIn(o.eqXY)],
    (o, { M }) => [new M.Write(o.eqSol)],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// The modes and the Fourier series for a constant V0: odd n only, C_n = 4V0/(nπ).
const square = (terms) => (t) => {
  let s = 0;
  for (let k = 0; k < terms; k++) { const n = 2 * k + 1; s += 4 / (n * Math.PI) * Math.sin(n * Math.PI * t); }
  return s;
};

Eletro.slide('sep-modos', {
  heading: 'Os modos e o truque de Fourier',
  notes: 'Nenhum modo sozinho satisfaz V0(y), mas a equação é linear e a soma de soluções é solução. O truque de '
    + 'Fourier usa a ortogonalidade dos senos para isolar cada coeficiente. Para V0 constante, só os n ímpares '
    + 'aparecem, com C_n = 4V0/nπ; a soma converge para o degrau, com a oscilação de Gibbs nas pontas.',
  html: () => `<div class="el-box el-right el-tiny" style="width:42%">${S([
    [1, '<b>Os modos.</b> Cada $n$ dá $\\sin\\frac{n\\pi y}{a}\\,e^{-n\\pi x/a}$. Em cima, o perfil em $y$; embaixo, o decaimento em $x$. '
      + '<span class="el-why">Modos altos oscilam mais em $y$ e morrem mais depressa em $x$.</span>'],
    [2, '<b>A série.</b> A equação é linear: soma de soluções é solução. A solução geral é'
      + '$$V(x,y)=\\sum_{n=1}^{\\infty}C_n\\,e^{-n\\pi x/a}\\sin\\frac{n\\pi y}{a}$$'
      + 'e os $C_n$ devem reproduzir $V(0,y)=V_0(y)$. Exemplo: $V_0$ constante (tracejado); com 1 termo ainda longe.'],
    [3, '<b>Truque de Fourier.</b> Multiplique por $\\sin\\frac{n\'\\pi y}{a}$ e integre de $0$ a $a$; como '
      + '$\\int_0^a\\sin\\frac{n\\pi y}{a}\\sin\\frac{n\'\\pi y}{a}\\,dy=\\frac{a}{2}\\delta_{nn\'}$, só sobra um termo:'
      + '$$C_n=\\frac{2}{a}\\int_0^a V_0(y)\\sin\\frac{n\\pi y}{a}\\,dy$$'
      + 'Para $V_0$ constante: $C_n=\\frac{2V_0}{n\\pi}(1-\\cos n\\pi)=\\frac{4V_0}{n\\pi}$ ($n$ ímpar). Com 16 termos, o degrau aparece.'],
  ], { 1: 2 })}</div>`,
  build: ({ M, P }) => {
    const up = new M.Axes({ xRange: [0, 1, 0.25], yRange: [-1.3, 1.3, 0.5], xLength: 6.6, yLength: 3.4, color: P.muted })
      .moveTo([-3.7, 0.9, 0]);
    const down = new M.Axes({ xRange: [0, 1, 0.25], yRange: [0, 1, 0.5], xLength: 6.6, yLength: 1.4, color: P.muted })
      .moveTo([-3.7, -2.45, 0]);
    const cols = [P.accent, P.series[1], P.series[4]];
    return {
      up, down,
      upL: [Eletro.tex(M, 'y/a', up.c2p(1.06, -0.3), P.muted, 26), Eletro.tex(M, 'x=0', up.c2p(0.08, 1.45), P.muted, 24)],
      downL: [Eletro.tex(M, 'x/a', down.c2p(1.06, 0.15), P.muted, 26), Eletro.tex(M, 'e^{-n\\pi x/a}', down.c2p(0.62, 0.75), P.muted, 26)],
      modes: [1, 2, 3].map((n) => up.plot((t) => Math.sin(n * Math.PI * t), { color: cols[n - 1], strokeWidth: 3.5 })),
      decays: [1, 2, 3].map((n) => down.plot((t) => Math.exp(-n * Math.PI * t), { color: cols[n - 1], strokeWidth: 3.5 })),
      names: ['n=1', 'n=2', 'n=3'].map((t, k) => Eletro.tex(M, t, [-6.6 + 1.2 * k, 3.05], cols[k], 26)),
      level: new M.DashedLine({ start: up.c2p(0, 1), end: up.c2p(1, 1), color: P.fg, strokeWidth: 2 }),
      sum: up.plot(square(1), { color: P.series[3], strokeWidth: 4.5, numSamples: 400 }),
      sum16: up.plot(square(16), { color: P.series[3], strokeWidth: 4.5, numSamples: 400 }),
    };
  },
  steps: [
    async (o, { M, play }) => {
      await play(new M.Create(o.up), new M.Create(o.down), ...o.upL.map((l) => new M.FadeIn(l)), ...o.downL.map((l) => new M.FadeIn(l)));
      await play(...o.modes.map((m) => new M.Create(m)), ...o.decays.map((m) => new M.Create(m)), ...o.names.map((l) => new M.FadeIn(l)));
    },
    (o, { M }) => [...o.modes.map((m) => new M.FadeOut(m)), ...o.names.map((l) => new M.FadeOut(l)), new M.Create(o.level), new M.Create(o.sum)],
    (o, { M }) => [new M.Transform(o.sum, o.sum16, { duration: 1.6 })],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Problem 3.12 in 3D: V(x, y) as a height over the slot. World: u = x (0..4), v = y - a/2 (a = 3), z = 1.3 V/V0.
const A3 = 3, ZS = 1.3, NS = [2, 6, 10, 14, 18, 22, 26, 30, 34, 38, 42, 46];   // the only non-zero n: 2, 6, 10, ...
const partial = (count) => (x, y) => {
  let s = 0;
  for (let k = 0; k < count; k++) { const n = NS[k] || 2 + 4 * k; s += 8 / (n * Math.PI) * Math.exp(-n * Math.PI * x / A3) * Math.sin(n * Math.PI * y / A3); }
  return s;
};
const surfFn = (f) => (u, v) => [u, v, ZS * f(u, v + A3 / 2)];

Eletro.slide('ex-3-12', {
  heading: 'Duas tiras a ±V₀: a série em 3D',
  three: { phi: 60 * DEG, theta: -128 * DEG, distance: 9.5 },
  box: [42, 58],
  notes: 'Problema 3.12. O contorno em x = 0 vale +V0 na metade de baixo e -V0 na de cima. Os coeficientes '
    + 'C_n = (2V0/nπ)[1 - 2cos(nπ/2) + cos nπ] só não se anulam para n = 2, 6, 10, ..., onde valem 8V0/nπ. A '
    + 'superfície é V(x, y): um termo já dá a forma longe da faixa (os modos altos morrem depressa), mas perto de '
    + 'x = 0 são precisos muitos termos para formar o degrau, com a oscilação de Gibbs na quina.',
  html: () => `<div class="el-box el-tiny" style="width:40%">${Eletro.ex('3.12', 3)}
    <p class="el-q">Potencial no vão infinito do Exemplo 3.3 se a faixa em $x=0$ é feita de duas tiras: de $y=0$ a
    $a/2$ a $V_0$, e de $a/2$ a $a$ a $-V_0$.</p>${S([
    [1, 'A solução geral é a do Exemplo 3.3; só muda $V_0(y)$, agora um degrau: $+V_0$ embaixo, $-V_0$ em cima (tubos vermelho e azul).'],
    [2, 'Truque de Fourier, separando a integral nas duas metades:'
      + '$$C_n=\\frac{2}{a}\\left[\\int_0^{a/2}V_0\\sin\\frac{n\\pi y}{a}dy-\\int_{a/2}^{a}V_0\\sin\\frac{n\\pi y}{a}dy\\right]$$'
      + '$$=\\frac{2V_0}{n\\pi}\\left[\\left(1-\\cos\\frac{n\\pi}{2}\\right)+\\left(\\cos n\\pi-\\cos\\frac{n\\pi}{2}\\right)\\right]=\\frac{2V_0}{n\\pi}\\left[1-2\\cos\\frac{n\\pi}{2}+\\cos n\\pi\\right]$$'],
    [3, 'Quais $n$ sobrevivem? $n$ ímpar: $\\cos\\frac{n\\pi}{2}=0$, $\\cos n\\pi=-1$, colchete $=0$. $n=4,8,\\dots$: $1-2+1=0$. '
      + '$n=2,6,10,\\dots$: $1+2+1=4$, logo $C_n=\\frac{8V_0}{n\\pi}$.'],
    [4, 'Resultado: $$V=\\frac{8V_0}{\\pi}\\sum_{n=2,6,10,\\dots}\\frac{1}{n}\\,e^{-n\\pi x/a}\\sin\\frac{n\\pi y}{a}$$'
      + '<span class="el-why">Longe da faixa basta o 1º termo; junto a $x=0$ são precisos muitos (oscilação de Gibbs na quina).</span>'],
  ], { 1: 2, 2: 3 })}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(60 * DEG, -128 * DEG, 9.5);
    scene.setLookAt([2, 0, 0]);
    const surf = new M.Surface3D({ func: surfFn(partial(1)), uRange: [0, 4], vRange: [-A3 / 2, A3 / 2],
      uResolution: 60, vResolution: 48, color: P.accent, opacity: 0.9, doubleSided: true });
    const mesh = new M.Surface3D({ func: surfFn(partial(1)), uRange: [0, 4], vRange: [-A3 / 2, A3 / 2],
      uResolution: 16, vResolution: 12, color: P.fg, opacity: 0.4, wireframe: true });
    const tube = (pts, color) => new M.TubeFromPoints({ points: pts, radius: 0.05, color });
    return {
      surf, mesh,
      axes: new M.ThreeDAxes({ xRange: [0, 4.5, 1], yRange: [-2, 2, 1], zRange: [-1.6, 1.6, 1], xLength: 4.5, yLength: 4,
        zLength: 3.2, axisColor: P.muted }),
      plates: [new M.Box3D({ width: 4.4, height: 0.04, depth: 0.5, center: [2.2, -A3 / 2, 0], color: P.fg }),
               new M.Box3D({ width: 4.4, height: 0.04, depth: 0.5, center: [2.2, A3 / 2, 0], color: P.fg })],
      strips: [tube([[0, -A3 / 2, ZS], [0, 0, ZS]], P.series[4]), tube([[0, 0, -ZS], [0, A3 / 2, -ZS]], P.series[2])],
      // the surface and its mesh, blended from one partial sum to another
      morph: (from, to) => new M.AnimationGroup([surf, mesh].map((s) => new M.UpdateFromAlphaFunc(s, (m, a) => {
        const f0 = partial(from), f1 = partial(to);
        m.setFunc(surfFn((x, y) => (1 - a) * f0(x, y) + a * f1(x, y)));
      }, { duration: 1.6 }))),
      n1: Eletro.tex(M, '1\\ \\text{termo}', [3.2, -3.4], P.muted, 30),
      n3: Eletro.tex(M, '3\\ \\text{termos}', [3.2, -3.4], P.muted, 30),
      n40: Eletro.tex(M, '40\\ \\text{termos}', [3.2, -3.4], P.muted, 30),
      lbl: [Eletro.tex(M, '+V_0', [-3.4, -2.6], P.series[4], 32), Eletro.tex(M, '-V_0', [-3.4, -3.3], P.series[2], 32)],
    };
  },
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.lbl);
      return [new M.FadeIn(o.axes), ...o.plates.map((p) => new M.FadeIn(p)), ...o.strips.map((s) => new M.FadeIn(s)),
        ...o.lbl.map((l) => new M.FadeIn(l))]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.n1); return [new M.FadeIn(o.surf), new M.FadeIn(o.mesh), new M.FadeIn(o.n1)]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.n3); return [o.morph(1, 3), new M.FadeOut(o.n1), new M.FadeIn(o.n3)]; },
    async (o, { M, scene, play, fast }) => {
      Eletro.hud(scene, o.n40);
      await play(o.morph(3, 40), new M.FadeOut(o.n3), new M.FadeIn(o.n40));
      await Eletro.cam(scene, fast, 68, -150, 9.5);
    },
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Legendre polynomials, plotted against x = cos θ.
const PL = [(x) => 1, (x) => x, (x) => (3 * x * x - 1) / 2, (x) => (5 * x ** 3 - 3 * x) / 2];

Eletro.slide('sep-legendre', {
  heading: 'Esféricas: polinômios de Legendre',
  notes: 'Com simetria azimutal, V = R(r)Θ(θ). A parte radial dá r^l e 1/r^(l+1); a angular é a equação de '
    + 'Legendre, cujas soluções regulares são os polinômios P_l(cos θ). Eles são ortogonais, o que permite '
    + 'obter os coeficientes a partir de V na superfície. Dentro de uma esfera ficam só os r^l; fora, só os 1/r^(l+1).',
  html: () => `<div class="el-box el-right el-tiny" style="width:43%">${S([
    [1, 'Com simetria azimutal ($V$ não depende de $\\phi$), tentamos $V=R(r)\\Theta(\\theta)$. Laplace se separa em'
      + '$$\\frac{1}{R}\\frac{d}{dr}\\left(r^2\\frac{dR}{dr}\\right)=l(l+1),\\qquad \\frac{1}{\\Theta\\sin\\theta}\\frac{d}{d\\theta}\\left(\\sin\\theta\\frac{d\\Theta}{d\\theta}\\right)=-l(l+1)$$'
      + 'A radial tem soluções $r^l$ e $r^{-(l+1)}$ (substitua e confira), então'
      + '$$V(r,\\theta)=\\sum_{l=0}^{\\infty}\\left(A_l\\,r^l+\\frac{B_l}{r^{l+1}}\\right)P_l(\\cos\\theta)$$'],
    [2, 'A angular é a <b>equação de Legendre</b>. As soluções finitas em $\\theta=0$ e $\\pi$ são os polinômios (gráfico, $x=\\cos\\theta$): '
      + '$P_0=1$, $P_1=x$, $P_2=\\frac12(3x^2-1)$, $P_3=\\frac12(5x^3-3x)$.'],
    [3, 'Escolhendo termos: <b>dentro</b> de uma esfera, $B_l=0$ ($r^{-(l+1)}$ explode na origem); <b>fora</b>, $A_l=0$ se $V\\to0$ no infinito.'],
    [4, 'Ortogonalidade: $\\int_{-1}^{1}P_l\\,P_{l\'}\\,dx=\\frac{2}{2l+1}\\,\\delta_{ll\'}$. Multiplicando a série por $P_{l\'}$ e integrando, '
      + 'cada coeficiente sai de $V$ na superfície (truque de Fourier com Legendre).'],
  ])}</div>`,
  build: ({ M, P }) => {
    const axes = new M.Axes({ xRange: [-1, 1, 0.5], yRange: [-1.2, 1.2, 0.5], xLength: 6.6, yLength: 5, color: P.muted })
      .moveTo([-3.8, -0.3, 0]);
    const cols = [P.muted, P.accent, P.series[1], P.series[4]];
    const at = [[-0.6, 1.15], [0.62, 0.42], [0.08, -0.72], [-0.45, 0.72]];
    return {
      axes,
      xl: Eletro.tex(M, 'x=\\cos\\theta', axes.c2p(0.78, -0.3), P.muted, 26),
      curves: PL.map((f, l) => axes.plot(f, { color: cols[l], strokeWidth: 4.5 })),
      names: at.map(([x, y], l) => Eletro.tex(M, `P_${l}`, axes.c2p(x, y), cols[l], 30)),
    };
  },
  steps: [
    (o, { M }) => [new M.Create(o.axes), new M.FadeIn(o.xl)],
    async (o, { M, play }) => {
      for (let l = 0; l < 4; l++) await play(new M.Create(o.curves[l], { duration: 0.8 }), new M.FadeIn(o.names[l]));
    },
    () => [],
    (o, { M }) => [new M.Indicate(o.curves[2])],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// A metal sphere (radius R) in a uniform field E0 ẑ, neutral (Example 3.8) and with charge Q (Problem 3.20).
// V = -E0 z (1 - R³/r³) + k/r,  E = -∇V (numerical gradient), drawn in all of space around the sphere.
const RS = 1.0, E0 = 1, KQ = 1.6;
const potential = (k) => (x, y, z) => { const r = Math.hypot(x, y, z); return -E0 * z * (1 - RS ** 3 / r ** 3) + k / r; };
const fieldOf = (k) => {
  const V = potential(k), h = 1e-4;
  return (x, y, z) => [-(V(x + h, y, z) - V(x - h, y, z)) / (2 * h), -(V(x, y + h, z) - V(x, y - h, z)) / (2 * h),
    -(V(x, y, z + h) - V(x, y, z - h)) / (2 * h)];
};

Eletro.slide('ex-3-20', {
  heading: 'Esfera metálica num campo uniforme',
  three: { phi: 72 * DEG, theta: -60 * DEG, distance: 11.5 },
  box: [42, 58],
  spin: 0.1,
  notes: 'Exemplo 3.8: esfera neutra no campo E0. Condições: V = 0 na esfera (por simetria, a esfera fica no '
    + 'potencial do plano equatorial) e V → -E0 r cos θ longe. Só o termo l = 1 sobrevive: V = -E0(r - R³/r²)cos θ. '
    + 'O campo chega perpendicular à esfera, e a carga induzida é σ = 3ε0E0 cos θ. Problema 3.20: com carga '
    + 'Q, some Q/(4πε0 r), que é o termo l = 0; o campo agora sai da esfera em toda a volta.',
  html: () => `<div class="el-box el-tiny" style="width:40%">${Eletro.ex('3.20', 3)}
    <p class="el-q">Potencial fora de uma esfera de metal com carga $Q$ e raio $R$, num campo elétrico uniforme
    $\\mathbf E_0$. (Com $Q=0$ é o Exemplo 3.8.)</p>${S([
    [1, 'Sem a esfera, o campo é uniforme: $V=-E_0z=-E_0r\\cos\\theta$. É esse o comportamento de $V$ <b>longe</b> da esfera.'],
    [2, '<b>Esfera neutra.</b> Partindo de $V=\\sum\\left(A_lr^l+\\frac{B_l}{r^{l+1}}\\right)P_l(\\cos\\theta)$: longe, $V\\to-E_0r\\,P_1$ '
      + '$\\Rightarrow A_1=-E_0$ e os outros $A_l=0$. Na esfera, $V(R,\\theta)=0$ para todo $\\theta$ $\\Rightarrow -E_0R+\\frac{B_1}{R^2}=0$, '
      + '$B_1=E_0R^3$, os outros $B_l=0$:'
      + '$$V=-E_0\\left(r-\\frac{R^3}{r^2}\\right)\\cos\\theta,\\qquad \\sigma=-\\epsilon_0\\frac{\\partial V}{\\partial r}\\Big|_R=3\\epsilon_0E_0\\cos\\theta$$'],
    [3, '<b>Com carga $Q$.</b> A esfera ainda é equipotencial, agora num $V_0\\neq0$; o termo $l=0$, $B_0/r$, dá conta da carga sem mudar o '
      + 'comportamento longe. Pela lei de Gauss, $B_0=\\frac{Q}{4\\pi\\epsilon_0}$:'
      + '$$V=-E_0\\left(r-\\frac{R^3}{r^2}\\right)\\cos\\theta+\\frac{Q}{4\\pi\\epsilon_0 r}$$'
      + '<span class="el-why">O campo agora aponta para fora em toda a volta da esfera.</span>'],
  ], { 1: 1, 2: 2 })}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(72 * DEG, -60 * DEG, 11.5);
    const out = (x, y, z) => Math.hypot(x, y, z) < RS + 0.25;
    const box = [-2.4, 2.4, -2.4, 2.4, -2.4, 2.4];
    return {
      sphere: new M.Sphere({ radius: RS, color: P.series[0] }),
      uniform: Eletro.field3D(M, P, () => [0, 0, E0], { box, step: 0.8, color: P.series[1], ref: E0 }),
      neutral: Eletro.field3D(M, P, fieldOf(0), { box, step: 0.8, color: P.series[1], stop: out, ref: E0 }),
      charged: Eletro.field3D(M, P, fieldOf(KQ), { box, step: 0.8, color: P.series[4], stop: out, ref: E0 }),
      e0: Eletro.tex(M, '\\mathbf E_0', [3.4, 2.7], P.series[1], 36),
      eArrow: new M.Arrow({ start: [3.4, 1.0, 0], end: [3.4, 2.3, 0], color: P.series[1], strokeWidth: 5 }),
      qL: Eletro.tex(M, 'Q>0', [3.4, -2.8], P.series[4], 32),
    };
  },
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.e0, o.eArrow); return [new M.FadeIn(o.uniform, { duration: 1.2 }), new M.FadeIn(o.e0), new M.GrowArrow(o.eArrow)]; },
    (o, { M }) => [new M.FadeIn(o.sphere), new M.FadeOut(o.uniform), new M.FadeIn(o.neutral)],
    (o, { M, scene }) => { Eletro.hud(scene, o.qL); return [new M.FadeOut(o.neutral), new M.FadeIn(o.charged), new M.FadeIn(o.qL)]; },
  ],
});
}
