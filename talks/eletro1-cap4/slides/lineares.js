// 4.4 Dielétricos lineares. All 3D: plates and slabs are Box3D solids, fields are arrows in all of the gap.
//   dieletrico-linear  capacitor: 1 placas e E₀ · 2 entra o dielétrico (P = ε₀χₑE) · 3 D = εE: E cai, P e as
//                      cargas ligadas nas faces · 4 D é o mesmo dentro e fora · 5 C = ε_r C₀ (a câmera gira)
//   ex-4-18            Problema 4.18 (I), duas chapas ε_r = 2 e 1,5: 1 a montagem · 2 D = σ · 3 E₁ e E₂
//   ex-4-18b           Problema 4.18 (II): 1 P₁ e P₂ · 2 cargas ligadas e a checagem · 3 a diferença de potencial
// Fields in units of σ/ε₀ (E) and σ (D, P); arrows all one length, colour = strength. Fields that would sit on
// the same points (D, E, P are parallel) use grids shifted sideways by a fraction of the spacing.
{
const DEG = Eletro.DEG, S = Eletro.steps;
const early = (scene, ...ms) => { Eletro.hud(scene, ...ms); scene.remove(...ms); };   // register later HUD labels at step 1 (a label first fixed in a later step renders faded under its backdrop)

const HW = 1.7;                                      // plates and slabs: |x|, |y| < HW
const plate = (M, z, color) => new M.Box3D({ width: 2 * HW, height: 2 * HW, depth: 0.1, center: [0, 0, z], color, opacity: 0.85 });
const layer = (M, z, color, radius, n = 6) => {
  const g = new M.Group();
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    g.add(new M.Sphere({ radius, resolution: 10, color, center: [-HW + (i + 0.5) * 2 * HW / n, -HW + (j + 0.5) * 2 * HW / n, z] }));
  }
  return g;
};
const grid = (dx, dy, z0, z1, dz) => [-1.2 + dx, 1.2 + dx, -1.2 + dy, 1.2 + dy, z0, z1];

// ---------------------------------------------------------------------------------------------------------
// Plates at z = ±ZP, the slab |z| < ZS, ε_r = ER.
const ZP = 1.5, ZS = 0.75, ER = 2.5;
const CAML = [72, -58, 10.5];

Eletro.slide('dieletrico-linear', {
  heading: 'Dielétricos lineares',
  three: { phi: CAML[0] * DEG, theta: CAML[1] * DEG, distance: CAML[2] },
  box: [44, 56],
  legendAt: { right: 4.2, top: 62 },
  legend: [{ key: 'E', tex: '\\mathbf E', color: (P) => Eletro.gold(P), from: 3, label: 'campo' },
           { key: 'P', tex: '\\mathbf P', color: (P) => Eletro.green(P), from: 3, label: 'polarização' },
           { key: 'D', tex: '\\mathbf D', color: (P) => P.accent, from: 4, label: 'deslocamento' }],
  notes: 'Num meio linear, P é proporcional ao campo total: P = ε₀χₑE. Então D = ε₀E + P = ε₀(1+χₑ)E = εE, com '
    + 'ε_r = 1 + χₑ. Num capacitor isolado a carga livre é fixa; Gauss para D dá D = σ_f com ou sem dielétrico. '
    + 'Logo E = D/ε cai por ε_r dentro do dielétrico (no vácuo que sobra continua E₀), e P = (1 − 1/ε_r)σ_f. As '
    + 'cargas ligadas σ_b = P·n̂ nas faces têm sinal oposto ao da placa vizinha: são elas que enfraquecem o campo. '
    + 'Com o espaço todo preenchido, V = σ_f d/ε e C = εA/d = ε_r C₀. Aqui ε_r = 2,5.',
  html: () => `<div class="el-box el-tiny" style="width:42%">${S([
    [1, 'Capacitor isolado: a carga livre $\\pm\\sigma_f$ das placas fica fixa. Sem dielétrico, $E_0=\\sigma_f/\\epsilon_0$.', 3],
    [2, 'Entra um dielétrico <b>linear</b>: a polarização é proporcional ao campo total, $\\mathbf P=\\epsilon_0\\chi_e\\mathbf E$ '
      + '($\\chi_e$: susceptibilidade elétrica).', 4],
    [3, 'Então $$\\mathbf D=\\epsilon_0\\mathbf E+\\epsilon_0\\chi_e\\mathbf E=\\epsilon_0(1+\\chi_e)\\mathbf E\\equiv\\epsilon\\mathbf E,\\qquad\\epsilon_r=\\frac{\\epsilon}{\\epsilon_0}=1+\\chi_e$$'
      + 'As cargas ligadas $\\sigma_b=\\mathbf P\\cdot\\hat{\\mathbf n}=\\mp P$ nas faces, de sinal oposto ao da placa vizinha, enfraquecem o campo.'],
    [4, 'Gauss para $\\mathbf D$ (caixinha com uma tampa na placa): $D=\\sigma_f$ no vácuo e no dielétrico. Logo, no dielétrico, '
      + '$$E=\\frac{D}{\\epsilon}=\\frac{\\sigma_f}{\\epsilon_0\\epsilon_r}=\\frac{E_0}{\\epsilon_r},\\qquad P=\\epsilon_0\\chi_eE=\\left(1-\\frac{1}{\\epsilon_r}\\right)\\sigma_f$$'],
    [5, 'Com o dielétrico enchendo todo o espaço (área $A$, distância $d$): $V=Ed=\\frac{\\sigma_fd}{\\epsilon}$ e '
      + '$$C=\\frac{Q}{V}=\\frac{\\sigma_fA}{\\sigma_fd/\\epsilon}=\\frac{\\epsilon A}{d}=\\epsilon_r\\,C_0$$'],
  ])}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(CAML[0] * DEG, CAML[1] * DEG, CAML[2]);
    const pos = Eletro.pos(P), neg = Eletro.neg(P), gold = Eletro.gold(P);
    const Ez = (x, y, z) => [0, 0, Math.abs(z) < ZS ? -1 / ER : -1];
    const slab = new M.Box3D({ width: 2 * HW * 0.96, height: 2 * HW * 0.96, depth: 2 * ZS, color: P.series[0], opacity: 0.3 });
    slab.shift([4.5, 0, 0]);
    return {
      top: plate(M, ZP, pos), bot: plate(M, -ZP, neg),
      E0: Eletro.field3D(M, P, () => [0, 0, -1], { box: grid(0, 0, -1.2, 1.2), step: 0.8, len: 0.4, ref: 1, color: gold }),
      slab,
      E: Eletro.field3D(M, P, Ez, { box: grid(0, 0, -1.2, 1.2), step: 0.8, len: 0.4, ref: 1, color: gold }),
      P: Eletro.field3D(M, P, () => [0, 0, -(1 - 1 / ER)], { box: grid(-0.27, 0, -0.4, 0.4), step: 0.8, len: 0.4, ref: 0.6,
        color: Eletro.green(P) }),
      D: Eletro.field3D(M, P, () => [0, 0, -1], { box: grid(0.27, 0, -1.2, 1.2), step: 0.8, len: 0.4, ref: 1, color: P.accent }),
      bTop: layer(M, ZS + 0.04, neg, 0.045), bBot: layer(M, -ZS - 0.04, pos, 0.045),
      fT: Eletro.tex(M, '+\\sigma_f', [-3.3, 1.6], pos, 32),
      fB: Eletro.tex(M, '-\\sigma_f', [-3.3, -1.7], neg, 32),
      eL: Eletro.tex(M, '\\epsilon_r', [3.4, 0.2], P.muted, 32),
      CL: Eletro.tex(M, 'C=\\epsilon_r\\,C_0', [0, -3.1], P.accent, 38),
    };
  },
  steps: [
    (o, { M, scene }) => { early(scene, o.eL, o.CL); Eletro.hud(scene, o.fT, o.fB);
      return [Eletro.solidIn(M, o.top, 0.85), Eletro.solidIn(M, o.bot, 0.85), new M.FadeIn(o.E0), new M.FadeIn(o.fT), new M.FadeIn(o.fB)]; },
    async (o, { M, play, scene }) => {
      Eletro.hud(scene, o.eL);
      await play(Eletro.solidIn(M, o.slab, 0.3, 0.6));
      await play(new M.Shift(o.slab, { direction: [-4.5, 0, 0], duration: 1.6 }), new M.FadeIn(o.eL));
    },
    (o, { M }) => [new M.FadeOut(o.E0), new M.FadeIn(o.E), new M.FadeIn(o.P), new M.FadeIn(o.bTop), new M.FadeIn(o.bBot)],
    (o, { M }) => [new M.FadeIn(o.D)],
    async (o, { M, scene, play, fast }) => {
      Eletro.hud(scene, o.CL);
      await play(new M.Write(o.CL));
      await Eletro.cam(scene, fast, 84, -80, 10.5);
    },
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Problem 4.18: plates at z = ±(2a), slab 1 (ε_r = 2) on top (0 < z < a), slab 2 (ε_r = 1.5) below; a = AA.
const AA = 1.4, ZT = AA + 0.05;
const CAM18 = [74, -60, 10.5];
const build18 = (M, P, scene) => {
  scene.setCameraOrientation(CAM18[0] * DEG, CAM18[1] * DEG, CAM18[2]);
  const pos = Eletro.pos(P), neg = Eletro.neg(P), gold = Eletro.gold(P);
  const up = (z) => z > 0;
  const zs = [-1.05, 1.05];                            // field rows: two in each slab
  return {
    top: plate(M, ZT, pos), bot: plate(M, -ZT, neg),
    s1: new M.Box3D({ width: 2 * HW * 0.96, height: 2 * HW * 0.96, depth: AA, center: [0, 0, AA / 2], color: P.series[0], opacity: 0.3 }),
    s2: new M.Box3D({ width: 2 * HW * 0.96, height: 2 * HW * 0.96, depth: AA, center: [0, 0, -AA / 2], color: Eletro.green(P), opacity: 0.18 }),
    D: Eletro.field3D(M, P, () => [0, 0, -1], { box: grid(0, 0, zs[0], zs[1]), step: 0.7, len: 0.4, ref: 1, color: P.accent }),
    E: Eletro.field3D(M, P, (x, y, z) => [0, 0, up(z) ? -1 / 2 : -2 / 3], { box: grid(0.27, 0, zs[0], zs[1]), step: 0.7, len: 0.4,
      ref: 0.55, color: gold }),
    P: Eletro.field3D(M, P, (x, y, z) => [0, 0, up(z) ? -1 / 2 : -1 / 3], { box: grid(-0.27, 0, zs[0], zs[1]), step: 0.7, len: 0.4,
      ref: 0.45, color: Eletro.green(P) }),
    // bound charge: −σ/2 on top of slab 1, +σ/2 under it; −σ/3 on top of slab 2, +σ/3 under it (sizes ∝ |σ_b|)
    b1t: layer(M, AA - 0.04, neg, 0.06, 5), b1b: layer(M, 0.05, pos, 0.06, 5),
    b2t: layer(M, -0.05, neg, 0.045, 5), b2b: layer(M, -AA + 0.04, pos, 0.045, 5),
    vLine: new M.Line3D({ start: [HW + 0.3, -HW, -ZT], end: [HW + 0.3, -HW, ZT], color: P.fg, lineWidth: 3 }),
    fT: Eletro.tex(M, '+\\sigma', [-3.4, 1.95], pos, 32),
    fB: Eletro.tex(M, '-\\sigma', [-3.4, -1.95], neg, 32),
    l1: Eletro.tex(M, '\\epsilon_r=2', [3.4, 0.9], P.muted, 30),
    l2: Eletro.tex(M, '\\epsilon_r=1{,}5', [3.4, -0.9], P.muted, 30),
    vL: Eletro.tex(M, 'V=\\tfrac76\\,\\sigma a/\\epsilon_0', [0.3, -3.2], P.fg, 34),
  };
};
const base18 = (o, scene) => {
  Eletro.hud(scene, o.fT, o.fB, o.l1, o.l2);
  o.s1.opacity = 0.3; o.s2.opacity = 0.18;
  scene.add(o.top, o.bot, o.s1, o.s2, o.fT, o.fB, o.l1, o.l2);
};

Eletro.slide('ex-4-18', {
  heading: 'Capacitor com duas chapas dielétricas (I)',
  three: { phi: CAM18[0] * DEG, theta: CAM18[1] * DEG, distance: CAM18[2] },
  box: [44, 56],
  legend: [{ key: 'D', tex: '\\mathbf D', color: (P) => P.accent, from: 2, label: 'deslocamento' },
           { key: 'E', tex: '\\mathbf E', color: (P) => Eletro.gold(P), from: 3, label: 'campo' }],
  notes: 'Problema 4.18, partes (a) e (b). Só a carga livre é dada, então começamos por D: uma caixinha com a tampa de '
    + 'cima dentro da placa (onde tudo é zero) e a de baixo numa das chapas dá D = σ, para baixo, nas duas chapas. '
    + 'Depois E = D/ε: σ/2ε₀ na chapa 1 e σ/1,5ε₀ = 2σ/3ε₀ na chapa 2. As setas de E são um pouco mais fortes '
    + '(cor) na chapa de baixo.',
  html: () => `<div class="el-box el-tiny" style="width:42%">${Eletro.ex('4.18', 4)}
    <p class="el-q">O espaço entre as placas de um capacitor é preenchido por duas chapas dielétricas lineares de espessura $a$:
    $\\epsilon_r=2$ (chapa 1, em cima) e $\\epsilon_r=1{,}5$ (chapa 2). A placa de cima tem carga livre $\\sigma$, a de baixo
    $-\\sigma$. Ache $\\mathbf D$, $\\mathbf E$, $\\mathbf P$, $V$ e as cargas ligadas.</p>${S([
    [1, 'Placas grandes: tudo é uniforme e vertical. <span class="el-why">Só a carga livre é dada: começamos por $\\mathbf D$.</span>'],
    [2, '(a) Gauss para $\\mathbf D$ numa caixinha com a tampa de cima dentro da placa ($\\mathbf D=0$ no metal) e a de baixo numa chapa: '
      + '$$D\\,A=\\sigma A\\ \\Rightarrow\\ \\mathbf D=-\\sigma\\,\\hat{\\mathbf z}$$ nas duas chapas.'],
    [3, '(b) Em cada meio linear, $\\mathbf E=\\mathbf D/\\epsilon=\\mathbf D/(\\epsilon_0\\epsilon_r)$: '
      + '$$E_1=\\frac{\\sigma}{2\\epsilon_0},\\qquad E_2=\\frac{\\sigma}{1{,}5\\,\\epsilon_0}=\\frac{2\\sigma}{3\\epsilon_0}$$'],
  ])}</div>`,
  build: ({ M, P, scene }) => build18(M, P, scene),
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.fT, o.fB, o.l1, o.l2);
      return [Eletro.solidIn(M, o.top, 0.85), Eletro.solidIn(M, o.bot, 0.85), Eletro.solidIn(M, o.s1, 0.3), Eletro.solidIn(M, o.s2, 0.18),
        new M.FadeIn(o.fT), new M.FadeIn(o.fB), new M.FadeIn(o.l1), new M.FadeIn(o.l2)]; },
    (o, { M }) => [new M.FadeIn(o.D)],
    (o, { M }) => [new M.FadeIn(o.E)],
  ],
});

Eletro.slide('ex-4-18b', {
  heading: 'Capacitor com duas chapas dielétricas (II)',
  three: { phi: CAM18[0] * DEG, theta: CAM18[1] * DEG, distance: CAM18[2] },
  box: [44, 56],
  legendAt: { right: 4.2, top: 66 },
  legend: [{ key: 'D', tex: '\\mathbf D', color: (P) => P.accent, from: 1, label: 'deslocamento' },
           { key: 'E', tex: '\\mathbf E', color: (P) => Eletro.gold(P), from: 1, label: 'campo' },
           { key: 'P', tex: '\\mathbf P', color: (P) => Eletro.green(P), from: 1, label: 'polarização' }],
  notes: 'Problema 4.18, partes (c) a (e). P = D − ε₀E: σ/2 na chapa 1 e σ/3 na chapa 2, para baixo. σ_b = P·n̂: na '
    + 'face de cima de cada chapa n̂ = +ẑ e P aponta para baixo, logo σ_b = −P; na de baixo, +P. P uniforme: ρ_b = 0. '
    + 'Checagem: o campo numa chapa é a carga total acima dela sobre ε₀ (a carga total do sistema é zero). '
    + 'V = E₁a + E₂a = 7σa/6ε₀.',
  html: () => `<div class="el-box el-tiny" style="width:42%">${Eletro.ex('4.18', 4)}${S([
    [1, '(c) $\\mathbf P=\\mathbf D-\\epsilon_0\\mathbf E$ (ou $\\epsilon_0\\chi_e\\mathbf E$), para baixo: '
      + '$$P_1=\\sigma-\\frac{\\sigma}{2}=\\frac{\\sigma}{2},\\qquad P_2=\\sigma-\\frac{2\\sigma}{3}=\\frac{\\sigma}{3}$$'],
    [2, '(e) $\\sigma_b=\\mathbf P\\cdot\\hat{\\mathbf n}$, com $\\hat{\\mathbf n}=\\pm\\hat{\\mathbf z}$ nas faces de cima/baixo: chapa 1, '
      + '$-\\frac{\\sigma}{2}$ e $+\\frac{\\sigma}{2}$; chapa 2, $-\\frac{\\sigma}{3}$ e $+\\frac{\\sigma}{3}$; $\\rho_b=0$. Checagem na chapa 2 '
      + '(carga total acima, sobre $\\epsilon_0$): $$E_2=\\frac{1}{\\epsilon_0}\\left(\\sigma-\\frac{\\sigma}{2}+\\frac{\\sigma}{2}-\\frac{\\sigma}{3}\\right)=\\frac{2\\sigma}{3\\epsilon_0}$$'],
    [3, '(d) $$V=\\int_{-a}^{a}E\\,dz=E_1a+E_2a=\\left(\\frac12+\\frac23\\right)\\frac{\\sigma a}{\\epsilon_0}=\\frac{7\\,\\sigma a}{6\\,\\epsilon_0}$$'],
  ])}</div>`,
  build: ({ M, P, scene }) => build18(M, P, scene),
  steps: [
    (o, { M, scene }) => { base18(o, scene); early(scene, o.vL); scene.add(o.D, o.E); return [new M.FadeIn(o.P)]; },
    (o, { M }) => [new M.FadeIn(o.b1t), new M.FadeIn(o.b1b), new M.FadeIn(o.b2t), new M.FadeIn(o.b2b)],
    (o, { M, scene }) => { Eletro.hud(scene, o.vL); return [new M.Create(o.vLine), new M.Write(o.vL)]; },
  ],
});
}
