// 4.1 Polarização. Every slide: the figure plus numbered steps (qualitative reason + derivation, LaTeX).
//   pol-atomo   (3D) 1 átomo neutro no campo E (setas em todo o espaço) · 2 a nuvem se desloca de d (campo da
//               nuvem por Gauss) · 3 equilíbrio: p = αE, α = 4πε₀a³ · 4 a câmera gira
//   pol-torque  (2D) molécula polar: 1 o dipolo inclinado em E uniforme · 2 as forças ±qE e o torque N = p×E ·
//               3 o dipolo gira até alinhar · 4 campo não uniforme: força líquida (p·∇)E
//   ex-4-4      (3D) Problema 4.4 (I): 1 montagem e o campo de q · 2 o campo de q no átomo · 3 o dipolo induzido
//   ex-4-4b     (3D) Problema 4.4 (II): 1 o campo do dipolo · 2 o campo do dipolo em q · 3 a força, ∝ 1/r⁵
{
const DEG = Eletro.DEG, S = Eletro.steps;
const early = (scene, ...ms) => { Eletro.hud(scene, ...ms); scene.remove(...ms); };   // register later HUD labels at step 1 (a label first fixed in a later step renders faded under its backdrop)

// ---------------------------------------------------------------------------------------------------------
// The atom: nucleus at the origin, the electron cloud a see-through sphere, E along +x. The camera looks
// along +y at first (x to the right, z up), then turns so the 3D grid of field arrows reads as 3D.
const SHIFT = 0.45, RA = 1.3;

Eletro.slide('pol-atomo', {
  heading: 'Dipolos induzidos',
  three: { phi: 78 * DEG, theta: -90 * DEG, distance: 11 },
  box: [42, 58],
  notes: 'Um átomo neutro num campo E: o núcleo é empurrado no sentido de E e a nuvem eletrônica no sentido '
    + 'oposto. O equilíbrio vem quando a atração entre núcleo e nuvem compensa o campo externo. No modelo da '
    + 'nuvem esférica uniforme de raio a (Exemplo 4.1), o campo da nuvem a uma distância d do seu centro vem só '
    + 'da carga interna q d³/a³ (Gauss): qd/(4πε₀a³). Igualando a E: p = qd = 4πε₀a³ E, ou seja α = 4πε₀a³ = 3ε₀v. '
    + 'Para o hidrogênio, α/4πε₀ ≈ 0,67 × 10⁻³⁰ m³, da ordem de a³: o modelo tosco acerta a ordem de grandeza.',
  html: () => `<div class="el-box el-tiny" style="width:39%">${S([
    [1, 'Átomo neutro num campo $\\mathbf E$ externo: o núcleo ($+q$) é empurrado no sentido de $\\mathbf E$; a nuvem '
      + 'eletrônica ($-q$, raio $a$), no sentido oposto.'],
    [2, 'A nuvem desloca-se de $d$. Pela lei de Gauss, o campo da nuvem uniforme a uma distância $d$ do seu centro vem só '
      + 'da carga interna $q\\,d^3/a^3$: $$E_e=\\frac{1}{4\\pi\\epsilon_0}\\frac{q\\,d^3/a^3}{d^2}=\\frac{1}{4\\pi\\epsilon_0}\\frac{qd}{a^3}$$'],
    [3, 'No equilíbrio $E_e=E$, logo $qd=4\\pi\\epsilon_0a^3E$. O momento de dipolo $p=qd$ é proporcional ao campo: '
      + '$$\\mathbf p=\\alpha\\mathbf E,\\qquad \\alpha=4\\pi\\epsilon_0a^3=3\\epsilon_0v$$'],
    [4, '<span class="el-why">$\\alpha$ é a polarizabilidade ($v$: volume do átomo). Para o H, '
      + '$\\alpha/4\\pi\\epsilon_0\\approx0{,}67\\times10^{-30}\\,\\text{m}^3$: a ordem de grandeza de $a^3$.</span>'],
  ])}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(78 * DEG, -90 * DEG, 11);
    const pos = Eletro.pos(P), neg = Eletro.neg(P), gold = Eletro.gold(P);
    return {
      nucleus: new M.Sphere({ radius: 0.16, color: pos }),
      cloud: new M.Sphere({ radius: RA, color: neg, opacity: 0.3 }),
      cc: new M.Sphere({ radius: 0.07, color: neg }),
      // the uniform external field in all of space, left out inside the atom
      E: Eletro.field3D(M, P, () => [1, 0, 0], { box: [-3.15, 3.15, -2.25, 2.25, -1.8, 1.8], step: 0.9, color: gold, ref: 1,
        stop: (x, y, z) => Math.hypot(x, y, z) < RA + 0.2 }),
      // p points from the centre of the negative charge to the positive one, drawn from the cloud's centre
      p: new M.Arrow3D({ start: [-SHIFT, 0, 0], end: [1.0, 0, 0], color: P.accent, shaftRadius: 0.05, tipRadius: 0.12 }),
      dL: Eletro.tex(M, 'd', [-0.25, -0.45], P.fg, 30),
      eL: Eletro.tex(M, '\\mathbf E', [3.6, 2.9], gold, 38),
      pL: Eletro.tex(M, '\\mathbf p=\\alpha\\mathbf E', [0, -3.0], P.accent, 38),
    };
  },
  steps: [
    (o, { M, scene }) => { early(scene, o.dL, o.pL); Eletro.hud(scene, o.eL);
      return [new M.FadeIn(o.nucleus), Eletro.solidIn(M, o.cloud, 0.3), new M.FadeIn(o.E), new M.FadeIn(o.eL)]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.dL);
      return [new M.Shift(o.cloud, { direction: [-SHIFT, 0, 0], duration: 1.5 }), new M.FadeIn(o.cc),
        new M.Shift(o.cc, { direction: [-SHIFT, 0, 0], duration: 1.5 }), new M.FadeIn(o.dL)]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.pL); return [new M.FadeOut(o.dL), new M.FadeIn(o.p), new M.Write(o.pL)]; },
    (o, { scene, fast }) => Eletro.cam(scene, fast, 64, -60, 11),
  ],
});

// ---------------------------------------------------------------------------------------------------------
// A polar molecule (rigid dipole) in a uniform field E = E x̂: forces ±qE (drawn at the charges) give a torque
// that turns p onto E. Step 4: a field growing to the right leaves a net force.
const C = [3.9, -0.3, 0], HALF = 1.1, TILT = 55 * DEG;
const ends = (ang) => [[C[0] + HALF * Math.cos(ang), C[1] + HALF * Math.sin(ang), 0],
                       [C[0] - HALF * Math.cos(ang), C[1] - HALF * Math.sin(ang), 0]];
const Eg = (x) => 0.2 + 0.3 * x;                      // the non-uniform field of step 4

Eletro.slide('pol-torque', {
  heading: 'Moléculas polares: torque e força',
  notes: 'Moléculas como a água têm dipolo permanente. Num campo uniforme as forças +qE e −qE se cancelam, mas '
    + 'formam um binário. Torque em relação ao centro: (d/2)×qE + (−d/2)×(−qE) = qd×E = p×E, que gira p até '
    + 'alinhar com E (energia U = −p·E mínima). Se o campo não é uniforme, F = q[E(r+d) − E(r)] ≈ q(d·∇)E = (p·∇)E: '
    + 'no exemplo o campo cresce para a direita e a força na ponta + vence.',
  html: () => `<div class="el-box el-tiny" style="width:42%">${S([
    [1, 'Uma molécula polar (água, por exemplo) tem dipolo permanente $\\mathbf p=q\\mathbf d$. Aqui ela está inclinada num '
      + 'campo $\\mathbf E$ uniforme.'],
    [2, 'As forças $\\pm q\\mathbf E$ se cancelam, mas formam um binário. Torque em relação ao centro: '
      + '$$\\mathbf N=\\frac{\\mathbf d}{2}\\times q\\mathbf E+\\left(-\\frac{\\mathbf d}{2}\\right)\\times(-q\\mathbf E)=q\\mathbf d\\times\\mathbf E$$'
      + '$$\\Rightarrow\\ \\mathbf N=\\mathbf p\\times\\mathbf E,\\qquad N=pE\\sin\\theta$$'],
    [3, '$\\mathbf N$ gira $\\mathbf p$ até alinhá-lo com $\\mathbf E$ ($\\theta=0$, $N=0$), onde a energia '
      + '$U=-\\mathbf p\\cdot\\mathbf E$ é mínima.'],
    [4, 'Campo não uniforme: as forças nas pontas não se cancelam. '
      + '$$\\mathbf F=q\\left[\\mathbf E(\\mathbf r+\\mathbf d)-\\mathbf E(\\mathbf r)\\right]\\approx q(\\mathbf d\\cdot\\nabla)\\mathbf E=(\\mathbf p\\cdot\\nabla)\\mathbf E$$'
      + '<span class="el-why">Aqui $E$ cresce para a direita: a ponta $+$ é puxada com mais força.</span>'],
  ])}</div>`,
  build: ({ M, P }) => {
    const [plus, minus] = ends(TILT);
    const rod = new M.Line({ start: minus, end: plus, color: P.muted, strokeWidth: 4 });
    const dip = new M.VGroup(rod, Eletro.charge(M, P, plus, 1), Eletro.charge(M, P, minus, -1));
    const p1 = [C[0] + HALF, C[1], 0], m1 = [C[0] - HALF, C[1], 0];     // the ends once aligned
    const k = 0.8;
    return {
      field: Eletro.arrows(M, P, () => [1, 0], { box: [0.3, 6.9, -3.1, 2.6], step: 1.1, color: P.series[1], ref: 1, len: 0.55 }),
      eL: Eletro.tex(M, '\\mathbf E', [7.3, 2.9], P.series[1], 36),
      dip,
      pL: Eletro.tex(M, '\\mathbf p', [C[0] - 0.55, C[1] + 0.6], P.accent, 36),
      fPlus: new M.Arrow({ start: plus, end: [plus[0] + 1.4, plus[1], 0], color: P.series[4], strokeWidth: 5, buff: 0 }),
      fMinus: new M.Arrow({ start: minus, end: [minus[0] - 1.4, minus[1], 0], color: P.series[2], strokeWidth: 5, buff: 0 }),
      fpL: Eletro.tex(M, 'q\\mathbf E', [plus[0] + 1.0, plus[1] + 0.4], P.series[4], 32),
      fmL: Eletro.tex(M, '-q\\mathbf E', [minus[0] - 1.0, minus[1] - 0.45], P.series[2], 32),
      grad: Eletro.arrows(M, P, (x) => [Eg(x), 0], { box: [0.3, 6.9, -3.1, 2.6], step: 1.1, color: P.series[1], ref: 2.3, len: 0.55 }),
      // forces at the two (aligned) charges, as long as the field there
      g1: new M.Arrow({ start: p1, end: [p1[0] + k * Eg(p1[0]), p1[1], 0], color: P.series[4], strokeWidth: 5, buff: 0 }),
      g2: new M.Arrow({ start: m1, end: [m1[0] - k * Eg(m1[0]), m1[1], 0], color: P.series[2], strokeWidth: 5, buff: 0 }),
      fL: Eletro.tex(M, '\\mathbf F=(\\mathbf p\\cdot\\nabla)\\mathbf E\\ \\rightarrow', [C[0], C[1] - 1.0], P.fg, 32),
    };
  },
  steps: [
    (o, { M }) => [new M.FadeIn(o.field), new M.FadeIn(o.eL), new M.FadeIn(o.dip), new M.FadeIn(o.pL)],
    (o, { M }) => [new M.GrowArrow(o.fPlus), new M.GrowArrow(o.fMinus), new M.FadeIn(o.fpL), new M.FadeIn(o.fmL)],
    async (o, { M, play }) => {
      await play(new M.FadeOut(o.fPlus), new M.FadeOut(o.fMinus), new M.FadeOut(o.fpL), new M.FadeOut(o.fmL), new M.FadeOut(o.pL));
      await play(new M.Rotate(o.dip, { angle: -TILT, aboutPoint: C, duration: 1.6 }));
    },
    (o, { M }) => [new M.FadeOut(o.field), new M.FadeIn(o.grad), new M.GrowArrow(o.g1), new M.GrowArrow(o.g2), new M.FadeIn(o.fL)],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Problem 4.4 (two slides, one figure): q on the x axis at QX, the atom at AX, r = AX − QX. The camera looks
// along +y, a little from above. `shifted` builds the cloud already pulled towards q (the second slide).
const QX = -2.8, AX = 1.6, RC = 0.7, DS = 0.25;
const CAM44 = [72, -90, 10.5];
const dipField = (x, y, z) => {                       // the field of a point dipole p x̂ at the atom
  const X = x - AX, r2 = X * X + y * y + z * z, r = Math.sqrt(r2), c = X / r;
  return [(3 * c * X / r - 1) / r ** 3, 3 * c * y / r / r ** 3, 3 * c * z / r / r ** 3];
};
const near = (x, y, z) => Math.hypot(x - QX, y, z) < 0.45 || Math.hypot(x - AX, y, z) < RC + 0.35;
const build44 = (M, P, scene, shifted) => {
  scene.setCameraOrientation(CAM44[0] * DEG, CAM44[1] * DEG, CAM44[2]);
  const pos = Eletro.pos(P), neg = Eletro.neg(P), gold = Eletro.gold(P);
  const box = [-3.6, 3.6, -1.8, 1.8, -1.8, 1.8];
  const cx = AX - (shifted ? DS : 0);
  return {
    q: new M.Sphere({ radius: 0.2, center: [QX, 0, 0], color: pos }),
    nuc: new M.Sphere({ radius: 0.1, center: [AX, 0, 0], color: pos }),
    cloud: new M.Sphere({ radius: RC, center: [cx, 0, 0], color: neg, opacity: 0.3 }),
    rLine: new M.Line3D({ start: [QX, 0, -1.2], end: [AX, 0, -1.2], color: P.muted, lineWidth: 2 }),
    Eq: Eletro.field3D(M, P, Eletro.pointField3D([{ x: QX, y: 0, z: 0, q: 1 }]), { box, step: 0.9, color: pos, stop: near }),
    p: new M.Arrow3D({ start: [AX - DS, 0, 0], end: [AX + 1.2, 0, 0], color: P.accent, shaftRadius: 0.045, tipRadius: 0.11 }),
    // the dipole's field on a grid shifted by half a step (so it does not sit on top of E_q's arrows)
    Ed: Eletro.field3D(M, P, dipField, { box: [-3.15, 3.15, -1.35, 1.35, -1.35, 1.35], step: 0.9, color: gold, stop: near }),
    // the field of the dipole at q and the force on q, both drawn at q
    Eat: new M.Arrow3D({ start: [QX, 0, 0], end: [QX + 1.5, 0, 0], color: gold, shaftRadius: 0.04, tipRadius: 0.1 }),
    F: new M.Arrow3D({ start: [QX, 0, 0], end: [QX + 2.2, 0, 0], color: P.fg, shaftRadius: 0.06, tipRadius: 0.14 }),
    qL: Eletro.tex(M, 'q', [QX - 0.1, 0.75], pos, 34),
    rL: Eletro.tex(M, 'r', [(QX + AX) / 2, -1.55], P.muted, 32),
    pL: Eletro.tex(M, '\\mathbf p', [AX + 1.0, 0.6], P.accent, 34),
    EatL: Eletro.tex(M, '\\mathbf E_{\\text{dip}}', [QX + 0.8, 0.75], gold, 30),
    FL: Eletro.tex(M, '\\mathbf F', [QX + 1.9, -0.55], P.fg, 34),
  };
};

Eletro.slide('ex-4-4', {
  heading: 'Carga pontual e átomo neutro (I)',
  three: { phi: CAM44[0] * DEG, theta: CAM44[1] * DEG, distance: CAM44[2] },
  box: [44, 56],
  notes: 'Problema 4.4, primeira parte. O campo de q no átomo é o de uma carga pontual, q/(4πε₀r²), apontando de q '
    + 'para o átomo (q > 0 na figura). Ele polariza o átomo: a nuvem é puxada para q e surge p = αE, apontando para '
    + 'longe de q. Na figura, as setas vermelhas são o campo de q em todo o espaço (cor = intensidade).',
  html: () => `<div class="el-box el-tiny" style="width:41%">${Eletro.ex('4.4', 4)}
    <p class="el-q">Uma carga pontual $q$ está a uma grande distância $r$ de um átomo neutro de polarizabilidade $\\alpha$.
    Encontre a força de atração entre eles.</p>${S([
    [1, 'Ideia: $q$ polariza o átomo, e o dipolo induzido age de volta sobre $q$. <span class="el-why">Como $r$ é grande, '
      + 'o átomo é um dipolo pontual.</span>'],
    [2, 'No átomo, com $\\hat{\\mathbf x}$ de $q$ para o átomo, o campo de $q$ é $$\\mathbf E_q=\\frac{1}{4\\pi\\epsilon_0}\\frac{q}{r^2}\\,\\hat{\\mathbf x}$$'],
    [3, 'A nuvem é puxada para $q$ e surge o dipolo induzido, para longe de $q$: '
      + '$$\\mathbf p=\\alpha\\mathbf E_q=\\frac{\\alpha q}{4\\pi\\epsilon_0r^2}\\,\\hat{\\mathbf x}$$'],
  ])}</div>`,
  build: ({ M, P, scene }) => build44(M, P, scene, false),
  steps: [
    (o, { M, scene }) => { early(scene, o.pL); Eletro.hud(scene, o.qL, o.rL);
      return [new M.FadeIn(o.q), new M.FadeIn(o.nuc), Eletro.solidIn(M, o.cloud, 0.3), new M.FadeIn(o.rLine), new M.FadeIn(o.qL),
        new M.FadeIn(o.rL)]; },
    (o, { M }) => [new M.FadeIn(o.Eq, { duration: 1.4 })],
    async (o, { M, play, scene }) => {
      Eletro.hud(scene, o.pL);
      await play(new M.Shift(o.cloud, { direction: [-DS, 0, 0], duration: 1.2 }));
      await play(new M.FadeIn(o.p), new M.FadeIn(o.pL));
    },
  ],
});

Eletro.slide('ex-4-4b', {
  heading: 'Carga pontual e átomo neutro (II)',
  three: { phi: CAM44[0] * DEG, theta: CAM44[1] * DEG, distance: CAM44[2] },
  box: [44, 56],
  legend: [{ key: 'Eq', tex: '\\mathbf E_q', color: (P) => Eletro.pos(P), from: 1, label: 'de q' },
           { key: 'Ed', tex: '\\mathbf E_{\\text{dip}}', color: (P) => Eletro.gold(P), from: 1, label: 'do dipolo' }],
  notes: 'Problema 4.4, segunda parte. O campo do dipolo, 1/(4πε₀R³)[3(p·R̂)R̂ − p], avaliado em q: R aponta do átomo '
    + 'para q, R̂ = −x̂, p·R̂ = −p, e o colchete dá 3p x̂ − p x̂ = 2p x̂. O campo do dipolo em q aponta para o átomo, '
    + 'logo a força em q também: atração, F = 2αq²/((4πε₀)²r⁵), qualquer que seja o sinal de q (ele aparece ao '
    + 'quadrado). A dependência 1/r⁵ explica por que a força some tão depressa. A legenda liga e desliga os campos.',
  html: () => `<div class="el-box el-tiny" style="width:43%">${Eletro.ex('4.4', 4)}${S([
    [1, 'O dipolo induzido cria o seu campo (dourado). Num ponto $\\mathbf R$ medido a partir do átomo: '
      + '$$\\mathbf E_{\\text{dip}}=\\frac{1}{4\\pi\\epsilon_0R^3}\\left[3(\\mathbf p\\cdot\\hat{\\mathbf R})\\hat{\\mathbf R}-\\mathbf p\\right]$$'],
    [2, 'Em $q$: $\\hat{\\mathbf R}=-\\hat{\\mathbf x}$, $R=r$ e $\\mathbf p\\cdot\\hat{\\mathbf R}=-p$, então '
      + '$$\\mathbf E_{\\text{dip}}(q)=\\frac{3p\\,\\hat{\\mathbf x}-p\\,\\hat{\\mathbf x}}{4\\pi\\epsilon_0r^3}=\\frac{2p}{4\\pi\\epsilon_0r^3}\\,\\hat{\\mathbf x}$$'
      + '<span class="el-why">aponta de $q$ para o átomo.</span>'],
    [3, 'Com o $p$ da parte I: $$\\mathbf F=q\\mathbf E_{\\text{dip}}=\\frac{2q}{4\\pi\\epsilon_0r^3}\\,\\frac{\\alpha q}{4\\pi\\epsilon_0r^2}\\,\\hat{\\mathbf x}=\\frac{2\\alpha q^2}{(4\\pi\\epsilon_0)^2r^5}\\,\\hat{\\mathbf x}$$'
      + 'Atrativa para qualquer sinal de $q$ ($q^2>0$); com $\\hat{\\mathbf r}$ do átomo para $q$, '
      + '$\\mathbf F=-2\\alpha\\frac{q^2}{(4\\pi\\epsilon_0)^2r^5}\\hat{\\mathbf r}$.'],
  ])}</div>`,
  build: ({ M, P, scene }) => build44(M, P, scene, true),
  steps: [
    (o, { M, scene }) => {
      early(scene, o.EatL, o.FL); Eletro.hud(scene, o.qL, o.rL, o.pL);
      o.cloud.opacity = 0.3;
      scene.add(o.q, o.nuc, o.cloud, o.rLine, o.Eq, o.p, o.qL, o.rL, o.pL);
      return [new M.FadeIn(o.Ed, { duration: 1.4 })];
    },
    (o, { M, scene }) => { Eletro.hud(scene, o.EatL); return [new M.FadeIn(o.Eat), new M.FadeIn(o.EatL)]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.FL); return [new M.FadeIn(o.F), new M.FadeIn(o.FL)]; },
  ],
});
}
