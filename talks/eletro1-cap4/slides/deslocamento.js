// 4.3 O deslocamento elétrico. All 3D: see-through solids, fields in all of space.
//   deslocamento  1 carga ligada + livre (fio com isolante, Ex. 4.4) · 2 D = ε₀E + P, ∇·D = ρ_f · 3 gaussiana
//                 cilíndrica e D · 4 fora do isolante E = D/ε₀; o rotacional de D
//   contorno      fronteira entre dois meios: 1 caixinha → salto de D⊥ · 2 laço → salto de D∥ · 3 as condições
//                 para E (a câmera gira)
//   ex-4-15       Problema 4.15 (I), casca com P = (k/r) r̂: 1 σ_b · 2 ρ_b · 3 Gauss na casca: E = −k/(ε₀r) r̂
//   ex-4-15b      Problema 4.15 (II): 1 E = 0 no buraco e fora · 2 por D: D = 0 · 3 E = −P/ε₀
{
const DEG = Eletro.DEG, S = Eletro.steps;
const early = (scene, ...ms) => { Eletro.hud(scene, ...ms); scene.remove(...ms); };   // register later HUD labels at step 1 (a label first fixed in a later step renders faded under its backdrop)

// ---------------------------------------------------------------------------------------------------------
// Example 4.4: a long wire (along y) with free charge λ, inside rubber insulation of radius A4.
const A4 = 0.9;
const CAMW = [68, -35, 11];
const sHat = (x, y, z) => { const s2 = x * x + z * z; return [x / s2, 0, z / s2]; };   // ŝ/s

Eletro.slide('deslocamento', {
  heading: 'O deslocamento elétrico D',
  three: { phi: CAMW[0] * DEG, theta: CAMW[1] * DEG, distance: CAMW[2] },
  box: [44, 56],
  legend: [{ key: 'D', tex: '\\mathbf D', color: (P) => P.accent, from: 3, label: 'deslocamento' },
           { key: 'E', tex: '\\mathbf E', color: (P) => Eletro.gold(P), from: 4, label: 'campo' }],
  notes: 'Dentro de um dielétrico a densidade de carga é a ligada mais a livre. Escrevendo a lei de Gauss e passando '
    + '−∇·P para o outro lado, a combinação ε₀E + P tem divergência igual só à carga livre: é o deslocamento D. '
    + 'Exemplo 4.4: fio com λ livre dentro de um isolante. Pela simetria, Gauss para D num cilindro coaxial dá '
    + 'D = λ/(2πs) ŝ, dentro e fora do isolante, sem saber nada de P. Fora, P = 0 e E = D/ε₀; dentro não sabemos E '
    + 'sem conhecer o material. Cuidado: ∇×D = ∇×P, em geral não nulo: D não tem uma lei de Coulomb.',
  html: () => `<div class="el-box el-tiny" style="width:42%">${S([
    [1, 'Num dielétrico há carga ligada e carga livre (o resto: elétrons de condução, íons colocados...): '
      + '$\\rho=\\rho_b+\\rho_f$. A lei de Gauss vale para a carga total: '
      + '$$\\epsilon_0\\nabla\\cdot\\mathbf E=\\rho_b+\\rho_f=-\\nabla\\cdot\\mathbf P+\\rho_f$$'],
    [2, 'Passando $\\nabla\\cdot\\mathbf P$ para a esquerda: $$\\nabla\\cdot(\\epsilon_0\\mathbf E+\\mathbf P)=\\rho_f\\ \\Rightarrow\\ '
      + '\\mathbf D\\equiv\\epsilon_0\\mathbf E+\\mathbf P,\\quad\\nabla\\cdot\\mathbf D=\\rho_f$$'
      + 'e, pelo teorema da divergência, $\\oint\\mathbf D\\cdot d\\mathbf a=Q_{f,\\text{int}}$.'],
    [3, 'Ex. 4.4: fio com carga livre $\\lambda$ dentro de um isolante de raio $a$. Gaussiana cilíndrica de raio $s$ e comprimento $L$: '
      + '$$D\\,2\\pi sL=\\lambda L\\ \\Rightarrow\\ \\mathbf D=\\frac{\\lambda}{2\\pi s}\\,\\hat{\\mathbf s}$$'
      + '<span class="el-why">dentro e fora do isolante, sem conhecer $\\mathbf P$.</span>'],
    [4, 'Fora ($s>a$) $\\mathbf P=0$: $\\mathbf E=\\mathbf D/\\epsilon_0=\\frac{\\lambda}{2\\pi\\epsilon_0s}\\hat{\\mathbf s}$. '
      + 'Dentro, $\\mathbf E$ depende de $\\mathbf P$; se o isolante for linear (seção 4.4), $\\mathbf E=\\mathbf D/\\epsilon$, menor que fora (desenhado com $\\epsilon_r=2{,}5$). '
      + 'Cuidado: $\\nabla\\times\\mathbf D=\\nabla\\times\\mathbf P\\neq0$ em geral; não há lei de Coulomb para $\\mathbf D$, '
      + 'e Gauss só resolve com simetria.'],
  ], { 1: 3 })}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(CAMW[0] * DEG, CAMW[1] * DEG, CAMW[2]);
    return {
      wire: new M.Cylinder({ radius: 0.07, height: 5.6, color: Eletro.pos(P) }),
      rubber: new M.Cylinder({ radius: A4, height: 4.4, color: P.series[0], opacity: 0.28 }),
      gauss: new M.Cylinder({ radius: 1.7, height: 1.6, color: Eletro.gold(P), opacity: 0.12 }),
      D: Eletro.field3D(M, P, sHat, { box: [-3, 3, -2, 2, -3, 3], step: 1, color: P.accent, ref: 0.5,
        stop: (x, y, z) => Math.hypot(x, z) < 0.35 }),
      // E on a grid shifted by half a step from D's: E = D/ε₀ outside and, taking the rubber as a linear dielectric
      // (section 4.4, ε_r = 2.5 here), E = D/ε inside — weaker, but not zero
      E: Eletro.field3D(M, P, (x, y, z) => sHat(x, y, z).map((c) => (Math.hypot(x, z) < A4 ? c / 2.5 : c)),
        { box: [-2.5, 2.5, -1.5, 1.5, -2.5, 2.5], step: 1, color: Eletro.gold(P), ref: 0.5,
          stop: (x, y, z) => Math.hypot(x, z) < 0.35 }),
      lamL: Eletro.tex(M, '\\lambda', [2.4, 0.95], Eletro.pos(P), 34),
      aL: Eletro.tex(M, '\\text{isolante}', [-2.9, -2.8], P.muted, 28),
    };
  },
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.lamL, o.aL);
      return [new M.FadeIn(o.wire), Eletro.solidIn(M, o.rubber, 0.28), new M.FadeIn(o.lamL), new M.FadeIn(o.aL)]; },
    (o, { M }) => [new M.Indicate(o.wire)],
    (o, { M }) => [Eletro.solidIn(M, o.gauss, 0.12), new M.FadeIn(o.D, { duration: 1.4 })],
    (o, { M }) => [new M.FadeIn(o.E, { duration: 1.2 })],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// The boundary between medium 1 (z > 0) and medium 2 (z < 0), free charge σ_f on it. D1 and D2 chosen so that
// D⊥ jumps by σ_f and D∥ changes (as P∥ would).
const WB = 1.9, HB = 1.5, TB = 1.4;
const CAMB = [74, -62, 10];

Eletro.slide('contorno', {
  heading: 'Condições de contorno para D',
  three: { phi: CAMB[0] * DEG, theta: CAMB[1] * DEG, distance: CAMB[2] },
  box: [44, 56],
  notes: 'Uma caixinha achatada atravessando a fronteira: as laterais têm área desprezível, então só as tampas '
    + 'contam e o fluxo de D é (D1⊥ − D2⊥)A = σ_f A. Um laço retangular fino: como ∇×D = ∇×P, a circulação de D é '
    + 'a de P, e só os lados paralelos à fronteira contam. Para E a fonte é a carga total e o rotacional é zero: '
    + 'salto σ/ε₀ na normal e tangencial contínua. Nas setas, D tem a componente normal maior em cima (σ_f > 0).',
  html: () => `<div class="el-box el-tiny" style="width:42%">${S([
    [1, 'Fronteira entre dois meios, com carga livre $\\sigma_f$. Caixinha achatada de área $A$ atravessando a superfície: '
      + 'só as tampas contam, $$\\oint\\mathbf D\\cdot d\\mathbf a=(D_{1,n}-D_{2,n})A=\\sigma_fA\\ \\Rightarrow\\ D_{1,n}-D_{2,n}=\\sigma_f$$'
      + '<span class="el-why">($n$: componente normal; $t$: tangencial)</span>'],
    [2, 'Laço retangular fino atravessando a fronteira: $\\nabla\\times\\mathbf D=\\nabla\\times\\mathbf P$ dá '
      + '$\\oint\\mathbf D\\cdot d\\mathbf l=\\oint\\mathbf P\\cdot d\\mathbf l$, e só os lados paralelos contam: '
      + '$$\\mathbf D_{1,t}-\\mathbf D_{2,t}=\\mathbf P_{1,t}-\\mathbf P_{2,t}$$'],
    [3, 'Já $\\mathbf E$ tem como fonte a carga total $\\sigma=\\sigma_f+\\sigma_b$ e rotacional nulo: '
      + '$$E_{1,n}-E_{2,n}=\\frac{\\sigma}{\\epsilon_0},\\qquad\\mathbf E_{1,t}=\\mathbf E_{2,t}$$'
      + '<span class="el-why">Use $\\mathbf D$ quando só a carga livre é conhecida.</span>'],
  ])}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(CAMB[0] * DEG, CAMB[1] * DEG, CAMB[2]);
    const loop = Eletro.vertical(new M.Rectangle({ width: 1.1, height: 0.7, color: P.fg, strokeWidth: 4 }).moveTo([0.9, 0, 0]));
    loop.shift([0, -0.9, 0]);
    return {
      m1: new M.Box3D({ width: 2 * WB, height: 2 * HB, depth: TB, center: [0, 0, TB / 2], color: P.series[0], opacity: 0.18 }),
      m2: new M.Box3D({ width: 2 * WB, height: 2 * HB, depth: TB, center: [0, 0, -TB / 2], color: Eletro.green(P), opacity: 0.16 }),
      sig: new M.Box3D({ width: 2 * WB, height: 2 * HB, depth: 0.03, color: Eletro.pos(P), opacity: 0.55 }),
      D1: Eletro.field3D(M, P, () => [0.6, 0, 1.2], { box: [-1.6, 1.6, -1.2, 1.2, 0.4, 1.1], step: 0.8, len: 0.45, ref: 1,
        color: P.accent }),
      D2: Eletro.field3D(M, P, () => [0.3, 0, 0.6], { box: [-1.6, 1.6, -1.2, 1.2, -1.1, -0.4], step: 0.8, len: 0.45, ref: 1,
        color: P.accent }),
      pill: new M.Box3D({ width: 0.8, height: 0.8, depth: 0.6, center: [-0.9, 0.5, 0], color: P.fg, opacity: 0.2 }),
      loop,
      l1: Eletro.tex(M, '\\text{meio 1}', [-3.3, 1.8], P.muted, 28),
      l2: Eletro.tex(M, '\\text{meio 2}', [-3.3, -1.8], P.muted, 28),
      sL: Eletro.tex(M, '\\sigma_f', [3.4, -0.3], Eletro.pos(P), 32),
      dL: Eletro.tex(M, '\\mathbf D', [3.4, 2.4], P.accent, 34),
    };
  },
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.l1, o.l2, o.sL, o.dL);
      return [Eletro.solidIn(M, o.m1, 0.18), Eletro.solidIn(M, o.m2, 0.16), Eletro.solidIn(M, o.sig, 0.55), new M.FadeIn(o.D1),
        new M.FadeIn(o.D2), new M.FadeIn(o.l1), new M.FadeIn(o.l2), new M.FadeIn(o.sL), new M.FadeIn(o.dL),
        Eletro.solidIn(M, o.pill, 0.2)]; },
    (o, { M }) => [new M.Create(o.loop)],
    (o, { scene, fast }) => Eletro.cam(scene, fast, 88, -90, 10),
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Problem 4.15: a thick shell a < r < b with frozen-in P = (k/r) r̂, no free charge (scene units, k = 1).
const A = 1.0, B = 2.2;
const CAM15 = [70, -55, 11.5];
const spiral = (r, n) => Array.from({ length: n }, (_, k) => {
  const z = 1 - 2 * (k + 0.5) / n, ph = k * 2.39996, s = Math.sqrt(1 - z * z);
  return [r * s * Math.cos(ph), r * s * Math.sin(ph), r * z];
});
const frac = (x) => x - Math.floor(x);
// r uniform in [r0, r1] and the direction uniform: the density then falls as 1/r², like ρ_b here
const shellPts = (r0, r1, n) => Array.from({ length: n }, (_, k) => {
  const r = r0 + frac(0.5 + k * 0.618034) * (r1 - r0), z = 1 - 2 * frac(0.3 + k * 0.754878), s = Math.sqrt(1 - z * z);
  const ph = 2 * Math.PI * frac(0.1 + k * 0.569840);
  return [r * s * Math.cos(ph), r * s * Math.sin(ph), r * z];
});
const balls = (M, pts, color, radius) => new M.Group(...pts.map((c) => new M.Sphere({ radius, center: c, color, resolution: 10 })));
const inShell = (x, y, z) => { const r = Math.hypot(x, y, z); return r < A + 0.12 || r > B - 0.12; };
const build15 = (M, P, scene) => {
  scene.setCameraOrientation(CAM15[0] * DEG, CAM15[1] * DEG, CAM15[2]);
  const pos = Eletro.pos(P), neg = Eletro.neg(P), gold = Eletro.gold(P);
  const radial = (s) => (x, y, z) => { const r2 = x * x + y * y + z * z; return [s * x / r2, s * y / r2, s * z / r2]; };
  return {
    outer: new M.Sphere({ radius: B, color: P.series[0], opacity: 0.13 }),
    inner: new M.Sphere({ radius: A, color: P.series[0], opacity: 0.3 }),
    Pv: Eletro.field3D(M, P, radial(1), { box: [-2.1, 2.1, -2.1, 2.1, -2.1, 2.1], step: 0.7, len: 0.35, ref: 0.6,
      color: Eletro.green(P), stop: inShell }),
    sOut: balls(M, spiral(B + 0.04, 80), pos, 0.045),
    sIn: balls(M, spiral(A + 0.04, 34), neg, 0.065),
    rho: balls(M, shellPts(A + 0.15, B - 0.15, 55), neg, 0.035),
    // E = −P/ε₀ in the shell, on a grid shifted by half a step from P's
    E: Eletro.field3D(M, P, radial(-1), { box: [-1.75, 1.75, -1.75, 1.75, -1.75, 1.75], step: 0.7, len: 0.35, ref: 0.6,
      color: gold, stop: inShell }),
    g: new M.Sphere({ radius: 1.6, color: gold, opacity: 0.15 }),
    gHole: new M.Sphere({ radius: 0.6, color: gold, opacity: 0.3 }),
    gOut: new M.Sphere({ radius: 2.75, color: gold, opacity: 0.08 }),
    PL: Eletro.tex(M, '\\mathbf P=\\frac{k}{r}\\,\\hat{\\mathbf r}', [-3.1, 2.6], Eletro.green(P), 30),
    sL: Eletro.tex(M, '\\sigma_b(b)=k/b', [2.7, 2.7], pos, 28),
    s2L: Eletro.tex(M, '\\sigma_b(a)=-k/a', [2.7, 2.15], neg, 28),
    rL: Eletro.tex(M, '\\rho_b=-k/r^2', [2.7, 1.6], neg, 28),
    dL: Eletro.tex(M, '\\mathbf D=0', [-3.1, -2.3], P.accent, 32),
    eL: Eletro.tex(M, '\\mathbf E=-\\mathbf P/\\epsilon_0', [-2.8, -2.95], Eletro.gold(P), 30),
  };
};

Eletro.slide('ex-4-15', {
  heading: 'Casca com polarização congelada (I)',
  three: { phi: CAM15[0] * DEG, theta: CAM15[1] * DEG, distance: CAM15[2] },
  box: [44, 56],
  legend: [{ key: 'Pv', tex: '\\mathbf P', color: (P) => Eletro.green(P), from: 1, label: 'polarização' },
           { key: 'E', tex: '\\mathbf E', color: (P) => Eletro.gold(P), from: 3, label: 'campo' }],
  notes: 'Problema 4.15, método (a), pelas cargas ligadas. Na face de fora n̂ = r̂: σ_b = k/b. Na de dentro n̂ = −r̂: '
    + 'σ_b = −k/a. No volume, ρ_b = −(1/r²) d(r²·k/r)/dr = −(1/r²) d(kr)/dr = −k/r². A carga dentro de uma esfera de '
    + 'raio r na casca: −4πka da face interna mais −4πk(r − a) do volume = −4πkr; Gauss dá E = −k/(ε₀r) r̂, para '
    + 'dentro. As bolinhas de ρ_b estão mais densas perto de a, como 1/r².',
  html: () => `<div class="el-box el-tiny" style="width:42%">${Eletro.ex('4.15', 4)}
    <p class="el-q">Uma casca esférica grossa ($a<r<b$) tem polarização congelada $\\mathbf P=\\frac{k}{r}\\,\\hat{\\mathbf r}$,
    sem carga livre. Encontre $\\mathbf E$ nas três regiões (a) pelas cargas ligadas; (b) por $\\mathbf D$.</p>${S([
    [1, 'Faces: $\\hat{\\mathbf n}=+\\hat{\\mathbf r}$ em $r=b$ e $\\hat{\\mathbf n}=-\\hat{\\mathbf r}$ em $r=a$: '
      + '$$\\sigma_b(b)=+\\frac kb,\\qquad\\sigma_b(a)=-\\frac ka$$'],
    [2, 'Volume: $$\\rho_b=-\\frac{1}{r^2}\\frac{d}{dr}\\left(r^2\\,\\frac kr\\right)=-\\frac{1}{r^2}\\frac{d(kr)}{dr}=-\\frac{k}{r^2}$$'],
    [3, '(a) Gauss para $a<r<b$: $$Q_{\\text{int}}=-\\frac ka\\,4\\pi a^2+\\int_a^r\\left(-\\frac{k}{r\'^2}\\right)4\\pi r\'^2\\,dr\'=-4\\pi kr$$'
      + '$$\\Rightarrow\\ \\mathbf E=\\frac{Q_{\\text{int}}}{4\\pi\\epsilon_0r^2}\\,\\hat{\\mathbf r}=-\\frac{k}{\\epsilon_0r}\\,\\hat{\\mathbf r}$$'],
  ])}</div>`,
  build: ({ M, P, scene }) => build15(M, P, scene),
  steps: [
    (o, { M, scene }) => { early(scene, o.rL); Eletro.hud(scene, o.PL, o.sL, o.s2L);
      return [Eletro.solidIn(M, o.outer, 0.13), Eletro.solidIn(M, o.inner, 0.3), new M.FadeIn(o.Pv), new M.FadeIn(o.sOut),
        new M.FadeIn(o.sIn), new M.FadeIn(o.PL), new M.FadeIn(o.sL), new M.FadeIn(o.s2L)]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.rL); return [new M.FadeIn(o.rho), new M.FadeIn(o.rL)]; },
    (o, { M }) => [Eletro.solidIn(M, o.g, 0.15), new M.FadeIn(o.E, { duration: 1.4 })],
  ],
});

Eletro.slide('ex-4-15b', {
  heading: 'Casca com polarização congelada (II)',
  three: { phi: CAM15[0] * DEG, theta: CAM15[1] * DEG, distance: CAM15[2] },
  box: [44, 56],
  legend: [{ key: 'Pv', tex: '\\mathbf P', color: (P) => Eletro.green(P), from: 1, label: 'polarização' },
           { key: 'E', tex: '\\mathbf E', color: (P) => Eletro.gold(P), from: 1, label: 'campo' }],
  notes: 'Problema 4.15, regiões vazias e método (b). No buraco não há carga nenhuma; fora, a carga ligada total é '
    + '4πkb − 4πka − 4πk(b − a) = 0. Logo E = 0 nas duas. Método (b): sem carga livre, o fluxo de D por qualquer '
    + 'esfera é zero e, pela simetria, D = 0 em toda parte; E = −P/ε₀ dá tudo de uma vez. Isso só funciona porque a '
    + 'simetria garante D radial (aqui ∇×P = 0).',
  html: () => `<div class="el-box el-tiny" style="width:42%">${Eletro.ex('4.15', 4)}${S([
    [1, '$r<a$: a gaussiana não envolve carga, $Q_{\\text{int}}=0$. $r>b$: envolve tudo, '
      + '$$Q_{\\text{int}}=\\underbrace{-4\\pi kb}_{\\text{faces + volume}}+\\frac kb\\,4\\pi b^2=0$$ Logo $\\mathbf E=0$ no buraco e fora.'],
    [2, '(b) Por $\\mathbf D$: não há carga livre, então $\\oint\\mathbf D\\cdot d\\mathbf a=Q_{f,\\text{int}}=0$ em qualquer esfera. '
      + 'Pela simetria $\\mathbf D=D(r)\\,\\hat{\\mathbf r}$, logo $\\mathbf D=0$ em toda parte.'],
    [3, '$\\mathbf D=\\epsilon_0\\mathbf E+\\mathbf P=0\\ \\Rightarrow\\ \\mathbf E=-\\mathbf P/\\epsilon_0$: '
      + '$$\\mathbf E=-\\frac{k}{\\epsilon_0r}\\,\\hat{\\mathbf r}\\ \\ (a<r<b),\\qquad\\mathbf E=0\\ \\ (r<a,\\ r>b)$$'
      + '<span class="el-why">O mesmo resultado em uma linha (vale porque a simetria força $\\mathbf D$ radial).</span>'],
  ])}</div>`,
  build: ({ M, P, scene }) => build15(M, P, scene),
  steps: [
    (o, { M, scene }) => {
      early(scene, o.dL, o.eL); Eletro.hud(scene, o.PL, o.sL, o.s2L, o.rL);
      o.outer.opacity = 0.13; o.inner.opacity = 0.3;
      scene.add(o.outer, o.inner, o.Pv, o.sOut, o.sIn, o.rho, o.E, o.PL, o.sL, o.s2L, o.rL);
      return [Eletro.solidIn(M, o.gHole, 0.3), Eletro.solidIn(M, o.gOut, 0.08)];
    },
    (o, { M, scene }) => { Eletro.hud(scene, o.dL); return [new M.FadeIn(o.dL)]; },
    async (o, { M, scene, play, fast }) => {
      Eletro.hud(scene, o.eL);
      await play(new M.FadeIn(o.eL));
      await Eletro.cam(scene, fast, 60, -30, 11.5);
    },
  ],
});
}
