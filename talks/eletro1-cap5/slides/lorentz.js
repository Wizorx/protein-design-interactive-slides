// 5.1 A força de Lorentz. Every slide explains each click in its text column, numbered like the steps.
//   lorentz   (3D) 1 F = q(E + v × B): B uniforme em todo o espaço; v, F e B desenhados na carga ·
//             2 órbita circular (cíclotron): R = mv/qB, ω = qB/m · 3 v ao longo de B: hélice ·
//             4 F ⊥ v em todo ponto: a força magnética não realiza trabalho
//   cicloide  (3D) Exemplo 5.2, E ⊥ B: 1 os campos (E e B com legenda) · 2 as equações de movimento e a
//             trajetória · 3 a roda que rola · 4 no topo do arco: v, qE e qv×B na carga, vista de lado
//   ex-5-3    (2D) Problema 5.3 (a), Thomson: 1 os campos cruzados · 2 o feixe passa reto: forças na carga ·
//             3 v = E/B
//   ex-5-3b   (2D) Problema 5.3 (b): 1 só B: o feixe faz um arco · 2 a força centrípeta · 3 q/m = E/(B²R)
{
const DEG = Eletro.DEG;

// ---------------------------------------------------------------------------------------------------------
// Uniform B along z. A positive charge with v ⊥ B goes round clockwise seen from above (F = q v × B points to
// the centre); with a component along B it climbs a helix.
const RC = 1.3, Z0 = -1.2, RISE = 2.6;
const helixAt = (t) => [RC * Math.cos(t), -RC * Math.sin(t), Z0 + RISE * t / (4 * Math.PI)];

Eletro.slide('lorentz', {
  heading: 'A força de Lorentz',
  three: { phi: 66 * DEG, theta: -55 * DEG, distance: 12.5 },
  box: [46, 54],
  notes: 'F = q(E + v × B). A parte magnética é sempre perpendicular à velocidade: muda a direção, nunca o '
    + 'módulo. As setas finas mostram B em todo o espaço; na carga estão v, a força e o próprio B, todos no ponto '
    + 'de aplicação. Com v perpendicular a B, a força faz o papel de força centrípeta: qvB = mv²/R, raio R = mv/qB '
    + 'e frequência angular ω = qB/m, que não depende da velocidade (o princípio do cíclotron). A carga dá uma volta '
    + 'levando os seus três vetores.',
  html: () => `<div class="el-box el-small" style="width:40%">
    <p class="el-q">$$\\mathbf F=q\\left(\\mathbf E+\\mathbf v\\times\\mathbf B\\right)$$</p>
    ${Eletro.steps([
      [1, 'Num campo uniforme $\\mathbf B=B\\,\\hat{\\mathbf z}$ (setas em todo o espaço), uma carga $q>0$ com $\\mathbf v$ perpendicular a $\\mathbf B$ sente '
        + '$\\mathbf F=q\\,\\mathbf v\\times\\mathbf B$, perpendicular a $\\mathbf v$ e a $\\mathbf B$. <span class="el-why">Os três vetores estão desenhados na carga.</span>'],
      [2, 'A força tem módulo $qvB$ e aponta para o centro: é centrípeta. $$qvB=\\frac{mv^2}{R}\\;\\Rightarrow\\;R=\\frac{mv}{qB}$$'
        + '$$\\omega=\\frac{v}{R}=\\frac{qB}{m},\\qquad T=\\frac{2\\pi m}{qB}$$<span class="el-why">O período não depende de $v$: é o princípio do cíclotron.</span>'],
    ])}
  </div>`,
  build: (ctx) => orbit(ctx),
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.lab);
      return [new M.FadeIn(o.B, { duration: 1.2 }), new M.FadeIn(o.ball), new M.FadeIn(o.v), new M.FadeIn(o.F), new M.FadeIn(o.Bq),
        ...o.lab.map((l) => new M.FadeIn(l))]; },
    async (o, { M, play }) => {
      await play(new M.FadeIn(o.circle));
      // the charge goes once round, carrying its three vectors (rotation about the orbit's axis)
      let last = 0;
      await play(new M.UpdateFromAlphaFunc(o.carried, (m, a) => {
        m.rotate(-(a - last) * 2 * Math.PI, { axis: [0, 0, 1], aboutPoint: [0, 0, Z0] }); last = a;
      }, { duration: 3, rateFunc: (t) => t }));
    },
  ],
});

Eletro.slide('lorentz-helice', {
  heading: 'Hélices: a força magnética não realiza trabalho',
  three: { phi: 66 * DEG, theta: -55 * DEG, distance: 12.5 },
  box: [46, 54],
  notes: 'Uma componente de v ao longo de B não sente força (ẑ × B = 0): ela fica constante e o círculo vira uma '
    + 'hélice. No fim da hélice desenhamos de novo v e a força na carga: continuam perpendiculares. Como a força '
    + 'magnética é sempre perpendicular ao deslocamento, o trabalho dela é nulo: muda a direção da velocidade, '
    + 'nunca o módulo. Quem acelera partículas num cíclotron é o campo elétrico entre os "dês".',
  html: () => `<div class="el-box el-small" style="width:40%">
    ${Eletro.steps([
      [1, 'Some uma componente ao longo de $\\mathbf B$: $\\mathbf v=\\mathbf v_{xy}+v_z\\,\\hat{\\mathbf z}$. Como $\\hat{\\mathbf z}\\times\\mathbf B=0$, '
        + '$$q\\,\\mathbf v\\times\\mathbf B=q\\,\\mathbf v_{xy}\\times\\mathbf B$$ <span class="el-why">$v_z$ não muda e a órbita vira uma hélice de passo $v_z T=2\\pi m v_z/(qB)$.</span>'],
      [2, 'Em todo ponto $\\mathbf F_{\\text{mag}}$ é perpendicular a $\\mathbf v$ (veja os vetores na carga), logo '
        + '$$dW=\\mathbf F_{\\text{mag}}\\cdot d\\mathbf l=q(\\mathbf v\\times\\mathbf B)\\cdot\\mathbf v\\,dt=0$$'
        + '<span class="el-why">Forças magnéticas não realizam trabalho: $|\\mathbf v|$ e a energia cinética ficam constantes.</span>'],
    ])}
  </div>`,
  build: (ctx) => orbit(ctx),
  steps: [
    async (o, { M, play, scene }) => {
      Eletro.hud(scene, o.lab.slice(0, 1), o.helixL);
      await play(new M.FadeIn(o.B), new M.FadeIn(o.circle), new M.FadeIn(o.ball), new M.FadeIn(o.helix), new M.FadeIn(o.lab[0]), new M.FadeIn(o.helixL));
      await play(new M.UpdateFromAlphaFunc(o.ball, (m, a) => m.moveTo(helixAt(4 * Math.PI * a)), { duration: 3, rateFunc: (t) => t }));
    },
    (o, { M, scene }) => { o.ball.moveTo(helixAt(4 * Math.PI)); Eletro.hud(scene, o.lab.slice(1));
      return [new M.FadeIn(o.v2), new M.FadeIn(o.F2), new M.FadeIn(o.B2), ...o.lab.slice(1).map((l) => new M.FadeIn(l))]; },
  ],
});

// the scene shared by the two slides: uniform B, the charge with v, F and B drawn on it, the orbits
function orbit({ M, P, scene }) {
    scene.setCameraOrientation(66 * DEG, -55 * DEG, 12.5);
    const col = P.accent, red = P.series[4], green = P.series[3];
    const start = [RC, 0, Z0];
    const hpts = Array.from({ length: 241 }, (_, k) => helixAt(4 * Math.PI * k / 240));
    const end = helixAt(4 * Math.PI), tang = [0, -RC, RISE / (4 * Math.PI)], tl = E5.norm(tang);
    const ball = new M.Sphere({ radius: 0.13, center: start, color: red });
    const v = E5.arrow(M, start, [0, -0.95, 0], P.fg);
    const F = E5.arrow(M, start, [-0.95, 0, 0], green);
    const Bq = E5.arrow(M, start, [0, 0, 0.95], col, 0.045);
    return {
      B: Eletro.field3D(M, P, () => [0, 0, 1], { box: [-2.4, 2.4, -2.4, 2.4, -1.92, 2.4], step: 0.96, color: col, ref: 0.1, len: 0.42 }),
      ball, v, F, Bq,
      carried: new M.Group(ball, v, F, Bq),
      circle: new M.TubeFromPoints({ points: E5.ring(RC, Z0, 96), radius: 0.025, color: P.series[1], closed: true }),
      helix: new M.TubeFromPoints({ points: hpts, radius: 0.025, color: red }),
      v2: E5.arrow(M, end, tang.map((c) => c / tl * 0.95), P.fg),
      F2: E5.arrow(M, end, [-0.95, 0, 0], green),
      lab: [E5.lab(M, '\\mathbf B', [-3.7, 2.9], col, 36), E5.lab(M, '\\mathbf v', [-3.7, 2.25], P.fg, 36),
            E5.lab(M, 'q\\,\\mathbf v\\times\\mathbf B', [-3.25, 1.6], green, 32)],
      B2: E5.arrow(M, end, [0, 0, 0.95], col, 0.045),
      helixL: E5.lab(M, 'v_z\\ \\text{constante}', [2.6, -3.4], red, 30),
    };
}

// ---------------------------------------------------------------------------------------------------------
// Example 5.2: B = B x̂, E = E ẑ, the charge starts at rest at the origin. It moves on a cycloid in the yz
// plane: y = R(ωt − sin ωt), z = R(1 − cos ωt), R = E/(ωB), like a point on the rim of a rolling wheel.
const RW = 0.5, Y0 = -3.14, ZB = -0.9, TURNS = 2;
const cyc = (th) => [0, Y0 + RW * (th - Math.sin(th)), ZB + RW * (1 - Math.cos(th))];

Eletro.slide('cicloide', {
  heading: 'Campos E e B cruzados: a cicloide',
  three: { phi: 70 * DEG, theta: -25 * DEG, distance: 11.5 },
  box: [42, 58],
  legend: [{ key: 'E', tex: '\\mathbf E', color: (P) => P.series[1], from: 1, label: 'campo elétrico' },
           { key: 'B', tex: '\\mathbf B', color: (P) => P.accent, from: 1, label: 'campo magnético' }],
  notes: 'Exemplo 5.2. B ao longo de x, E ao longo de z, carga em repouso na origem. O campo elétrico a acelera '
    + 'para cima; ganhando velocidade, a força magnética a curva para y e depois para baixo, até parar de novo no '
    + 'eixo y. Escrevendo v × B por componentes saem as duas equações de Newton; a solução é uma cicloide com '
    + 'ω = qB/m e R = E/(ωB), o caminho de um ponto da borda de uma roda que rola com velocidade E/B. No topo do '
    + 'arco a velocidade é 2E/B e a força magnética, 2qE para baixo, vence a elétrica: a força total é −qE ẑ. '
    + 'Os botões da legenda mostram ou escondem cada campo.',
  html: () => `<div class="el-box el-small" style="width:38%"><span class="el-badge">Exemplo 5.2</span>
    ${Eletro.steps([
      [1, '$\\mathbf B=B\\,\\hat{\\mathbf x}$, $\\mathbf E=E\\,\\hat{\\mathbf z}$ e a carga parte do repouso na origem: <span class="el-why">no início só $q\\mathbf E$ age, e ela sobe.</span>', 2],
      [2, 'Com $\\mathbf v=(0,\\dot y,\\dot z)$: $\\mathbf v\\times\\mathbf B=(0,\\;B\\dot z,\\;-B\\dot y)$, e Newton por componente dá '
        + '$$m\\ddot y=qB\\dot z,\\qquad m\\ddot z=qE-qB\\dot y$$'
        + 'Com $\\omega=qB/m$ e as condições iniciais, a solução é $$y=R(\\omega t-\\sin\\omega t),\\quad z=R(1-\\cos\\omega t)$$', 3],
      [3, 'Confira: $\\dot y=\\tfrac{E}{B}(1-\\cos\\omega t)$, $\\dot z=\\tfrac{E}{B}\\sin\\omega t$ satisfazem as duas equações se $R=\\dfrac{E}{\\omega B}$. '
        + '<span class="el-why">É um ponto da borda de uma roda de raio $R$ que rola com $u=E/B$.</span>'],
      [4, 'No topo ($\\omega t=\\pi$): $\\mathbf v=2u\\,\\hat{\\mathbf y}$ e $q\\mathbf v\\times\\mathbf B=-2qE\\,\\hat{\\mathbf z}$, logo $\\mathbf F=-qE\\,\\hat{\\mathbf z}$. '
        + '<span class="el-why">A carga freia, para no chão e recomeça: deriva com velocidade média $E/B$, perpendicular a $\\mathbf E$ e a $\\mathbf B$.</span>'],
    ])}
  </div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(70 * DEG, -25 * DEG, 11.5);
    const red = P.series[4], gold = P.series[1], green = P.series[3];
    const pts = Array.from({ length: 301 }, (_, k) => cyc(2 * Math.PI * TURNS * k / 300));
    const top = cyc(3 * Math.PI);
    return {
      E: Eletro.field3D(M, P, () => [0, 0, 1], { box: [-1.6, 1.6, -3.2, 3.2, -0.5, 1.9], step: 0.8, color: gold, ref: 0.1, len: 0.4 }),
      B: Eletro.field3D(M, P, () => [1, 0, 0], { box: [-1.2, 1.2, -2.8, 2.8, -0.1, 1.5], step: 0.8, color: P.accent, ref: 0.1, len: 0.4 }),
      ground: new M.Line3D({ start: [0, -3.8, ZB], end: [0, 3.8, ZB], color: P.muted, lineWidth: 2 }),
      path: new M.TubeFromPoints({ points: pts, radius: 0.025, color: red }),
      wheel: new M.TubeFromPoints({ points: Array.from({ length: 65 }, (_, k) => [0, Y0 + RW * Math.cos(2 * Math.PI * k / 64),
        ZB + RW + RW * Math.sin(2 * Math.PI * k / 64)]), radius: 0.02, color: P.muted, closed: true }),
      ball: new M.Sphere({ radius: 0.12, center: cyc(0), color: red }),
      top,
      vT: E5.arrow(M, top, [0, 1.0, 0], P.fg),
      qE: E5.arrow(M, top, [0, 0, 0.6], gold, 0.065),
      qvB: E5.arrow(M, top, [0, 0, -1.2], green, 0.04),
      lab: [E5.lab(M, '\\mathbf v', [-3.9, 2.9], P.fg, 34), E5.lab(M, 'q\\mathbf E', [-3.9, 2.3], gold, 32),
            E5.lab(M, 'q\\,\\mathbf v\\times\\mathbf B', [-3.5, 1.7], green, 30)],
    };
  },
  steps: [
    (o, { M }) => [new M.FadeIn(o.E), new M.FadeIn(o.B), new M.FadeIn(o.ground), new M.FadeIn(o.ball)],
    (o, { M }) => [new M.FadeIn(o.path, { duration: 1.5 })],
    (o, { M }) => {
      const th = (a) => 2 * Math.PI * TURNS * a;
      return [new M.FadeIn(o.wheel, { duration: 0.3 }),
        new M.UpdateFromAlphaFunc(o.wheel, (m, a) => m.moveTo([0, Y0 + RW * th(a), ZB + RW]), { duration: 4, rateFunc: (t) => t }),
        new M.UpdateFromAlphaFunc(o.ball, (m, a) => m.moveTo(cyc(th(a))), { duration: 4, rateFunc: (t) => t })];
    },
    async (o, { M, play, scene, fast }) => {
      Eletro.hud(scene, o.lab);
      o.ball.moveTo(o.top);
      o.wheel.moveTo([0, Y0 + RW * 3 * Math.PI, ZB + RW]);
      await play(new M.FadeIn(o.vT), new M.FadeIn(o.qE), new M.FadeIn(o.qvB), ...o.lab.map((l) => new M.FadeIn(l)));
      await Eletro.cam(scene, fast, 82, -8, 11.5);
    },
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Problem 5.3: the beam (charges q > 0 moving along +x) between plates (E pointing down) in B into the page.
const BY = 0.2, PX0 = 1.2, PX1 = 5.6, RB = 2.4;
const crossesOf = (M, color, x0, y0, nx, ny, dx, dy) => {
  const g = new M.VGroup(), s = 0.09;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const x = x0 + i * dx, y = y0 + j * dy;
    g.add(new M.Line({ start: [x - s, y - s, 0], end: [x + s, y + s, 0], color, strokeWidth: 2.5 }),
          new M.Line({ start: [x - s, y + s, 0], end: [x + s, y - s, 0], color, strokeWidth: 2.5 }));
  }
  return g;
};

Eletro.slide('ex-5-3', {
  heading: 'Thomson e a razão q/m: campos cruzados',
  legend: [{ key: 'E', tex: '\\mathbf E', color: (P) => P.series[1], from: 1, label: 'campo elétrico' },
           { key: 'B', tex: '\\mathbf B', color: (P) => P.accent, from: 1, label: 'campo magnético (para dentro)' }],
  notes: 'Problema 5.3 (a). Thomson ajustava E até o feixe passar reto entre as placas. A força elétrica qE aponta '
    + 'para baixo (E aponta da placa + para a −); a magnética, q v × B com v para a direita e B entrando na página, '
    + 'aponta para cima. As duas estão desenhadas na carga, no mesmo ponto. Sem deflexão, a força total é nula e '
    + 'v = E/B: o aparelho é um seletor de velocidades.',
  html: () => `<div class="el-box el-small" style="width:42%">${Eletro.ex('5.3 (a)', 5)}
    <p class="el-q">Um feixe de partículas atravessa campos $\\mathbf E$ e $\\mathbf B$ cruzados, ambos perpendiculares ao feixe, e
    não se deflete. Qual é a velocidade das partículas?</p>
    ${Eletro.steps([
      [1, 'Montagem: $\\mathbf v=v\\,\\hat{\\mathbf x}$, $\\mathbf E=-E\\,\\hat{\\mathbf y}$ entre as placas e $\\mathbf B=-B\\,\\hat{\\mathbf z}$ (para dentro da página).', 2],
      [2, 'As duas forças agem na mesma carga: $q\\mathbf E=-qE\\,\\hat{\\mathbf y}$ e '
        + '$$q\\mathbf v\\times\\mathbf B=qvB\\,\\hat{\\mathbf x}\\times(-\\hat{\\mathbf z})=+qvB\\,\\hat{\\mathbf y}$$'
        + '<span class="el-why">Sentidos opostos: podem se cancelar.</span>'],
      [3, 'Sem deflexão, a força total é nula: $$q\\left(\\mathbf E+\\mathbf v\\times\\mathbf B\\right)=0\\;\\Rightarrow\\;qE=qvB\\;\\Rightarrow\\;v=\\frac{E}{B}$$'
        + '<span class="el-why">Só passam reto as partículas com essa velocidade: um seletor de velocidades.</span>'],
    ])}
  </div>`,
  build: ({ M, P }) => {
    const red = P.series[4], gold = P.series[1], green = P.series[3];
    const mid = [(PX0 + PX1) / 2, BY, 0];
    return {
      plates: [new M.Line({ start: [PX0, BY + 1.35, 0], end: [PX1, BY + 1.35, 0], color: P.fg, strokeWidth: 6 }),
               new M.Line({ start: [PX0, BY - 1.35, 0], end: [PX1, BY - 1.35, 0], color: P.fg, strokeWidth: 6 })],
      signs: [Eletro.tex(M, '+', [PX1 + 0.3, BY + 1.35], P.fg, 34), Eletro.tex(M, '-', [PX1 + 0.3, BY - 1.35], P.fg, 34)],
      B: crossesOf(M, P.accent, PX0 + 0.3, BY - 1.75, 8, 6, 0.62, 0.7),
      // E (downwards) as an ArrowVectorField between the plates, clear of the beam's row
      E: new M.Group(...[BY + 0.75, BY - 0.75].map((y) => Eletro.arrows(M, P, () => [0, -1],
        { box: [PX0 + 0.6, PX1 - 0.4, y, y], step: 0.62, color: gold, len: 0.45 }))),
      beam: new M.Line({ start: [0.2, BY, 0], end: [7.6, BY, 0], color: red, strokeWidth: 3 }),
      ball: new M.Dot({ point: [0.2, BY, 0], radius: 0.12, color: red }),
      mid,
      v: new M.Arrow({ start: mid, end: [mid[0] + 1.1, BY, 0], color: P.fg, buff: 0, strokeWidth: 5, tipLength: 0.2 }),
      fE: new M.Arrow({ start: mid, end: [mid[0], BY - 1.0, 0], color: gold, buff: 0, strokeWidth: 6, tipLength: 0.2 }),
      fB: new M.Arrow({ start: mid, end: [mid[0], BY + 1.0, 0], color: green, buff: 0, strokeWidth: 6, tipLength: 0.2 }),
      lv: Eletro.tex(M, '\\mathbf v', [mid[0] + 1.3, BY + 0.3], P.fg, 30),
      lE: Eletro.tex(M, 'q\\mathbf E', [mid[0] - 0.45, BY - 0.85], gold, 28),
      lB: Eletro.tex(M, 'q\\,\\mathbf v\\times\\mathbf B', [mid[0] - 0.8, BY + 0.85], green, 28),
    };
  },
  steps: [
    (o, { M }) => [...o.plates.map((p) => new M.Create(p)), ...o.signs.map((s) => new M.FadeIn(s)), new M.FadeIn(o.B), new M.FadeIn(o.E)],
    async (o, { M, play }) => {
      await play(new M.Create(o.beam, { duration: 1.2 }), new M.UpdateFromAlphaFunc(o.ball,
        (m, a) => m.moveTo([0.2 + (o.mid[0] - 0.2) * a, BY, 0]), { duration: 1.2 }));
      await play(new M.GrowArrow(o.v), new M.GrowArrow(o.fE), new M.GrowArrow(o.fB), new M.FadeIn(o.lv), new M.FadeIn(o.lE), new M.FadeIn(o.lB));
    },
    (o, { M }) => [new M.Indicate(o.fE), new M.Indicate(o.fB)],
  ],
});

Eletro.slide('ex-5-3b', {
  heading: 'Thomson e a razão q/m: só o campo B',
  notes: 'Problema 5.3 (b). Desligando E, só a força magnética atua. Ela é perpendicular a v (desenhada na carga, '
    + 'apontando para o centro do arco): o feixe descreve um arco de círculo de raio R, com qvB = mv²/R. Logo '
    + 'q/m = v/(BR), e usando v = E/B do item (a), q/m = E/(B²R): três grandezas medidas no laboratório.',
  html: () => `<div class="el-box el-small" style="width:42%">${Eletro.ex('5.3 (b)', 5)}
    <p class="el-q">Desligando $\\mathbf E$, o feixe descreve um arco de círculo de raio $R$ no campo $\\mathbf B$. Encontre
    $q/m$ em termos de $E$, $B$ e $R$.</p>
    ${Eletro.steps([
      [1, 'Sem $\\mathbf E$ sobra $\\mathbf F=q\\,\\mathbf v\\times\\mathbf B$, sempre perpendicular a $\\mathbf v$: <span class="el-why">não muda $|\\mathbf v|$, só a direção. O feixe curva.</span>', 2],
      [2, 'Com $\\mathbf v$ perpendicular a $\\mathbf B$, $|\\mathbf F|=qvB$ constante e apontando para o centro: é a força centrípeta de um círculo, '
        + '$$qvB=\\frac{mv^2}{R}\\;\\Rightarrow\\;\\frac{q}{m}=\\frac{v}{BR}$$'],
      [3, 'Do item (a), $v=E/B$. Substituindo: $$\\frac{q}{m}=\\frac{E/B}{BR}=\\frac{E}{B^2R}$$'
        + '<span class="el-why">Só grandezas medidas no laboratório: foi assim que Thomson mediu $q/m$ do elétron (1897).</span>'],
    ])}
  </div>`,
  build: ({ M, P }) => {
    const red = P.series[4], green = P.series[3];
    const T0 = 0.75, at = [PX0 + RB * Math.sin(T0), BY + RB - RB * Math.cos(T0), 0];
    const c = [PX0, BY + RB, 0];
    const tdir = [Math.cos(T0), Math.sin(T0)], ndir = [-Math.sin(T0), Math.cos(T0)];
    // a straight run up to the field, then an arc of radius RB curving up (F = q v × B, B into page)
    const arc = new M.ParametricFunction({ func: (t) => (t < 0 ? [PX0 + t, BY, 0]
      : [PX0 + RB * Math.sin(t), BY + RB - RB * Math.cos(t), 0]), tRange: [-1.1, 1.1], numSamples: 200, color: red, strokeWidth: 3 });
    return {
      B: crossesOf(M, P.accent, PX0 + 0.3, BY - 1.9, 8, 7, 0.62, 0.7),
      Blab: Eletro.tex(M, '\\mathbf B\\ (\\otimes)', [PX1 + 1.3, BY - 1.9], P.accent, 30),
      arc,
      ball: new M.Dot({ point: [PX0 - 1.1, BY, 0], radius: 0.12, color: red }),
      at, centre: new M.Dot({ point: c, radius: 0.06, color: P.muted }),
      rad: new M.DashedLine({ start: c, end: at, color: P.muted, strokeWidth: 2 }),
      Rlab: Eletro.tex(M, 'R', [at[0] + 1.9 * ndir[0] + 0.3 * tdir[0], at[1] + 1.9 * ndir[1] + 0.3 * tdir[1]], P.muted, 32),
      v: new M.Arrow({ start: at, end: [at[0] + 1.1 * tdir[0], at[1] + 1.1 * tdir[1], 0], color: P.fg, buff: 0, strokeWidth: 5, tipLength: 0.2 }),
      F: new M.Arrow({ start: at, end: [at[0] + 1.0 * ndir[0], at[1] + 1.0 * ndir[1], 0], color: green, buff: 0, strokeWidth: 6, tipLength: 0.2 }),
      lv: Eletro.tex(M, '\\mathbf v', [at[0] + 1.25 * tdir[0] + 0.15, at[1] + 1.25 * tdir[1] - 0.15], P.fg, 30),
      lF: Eletro.tex(M, 'q\\,\\mathbf v\\times\\mathbf B', [at[0] + 0.6 * ndir[0] - 0.95, at[1] + 0.6 * ndir[1]], green, 28),
    };
  },
  steps: [
    async (o, { M, play }) => {
      await play(new M.FadeIn(o.B), new M.FadeIn(o.Blab));
      await play(new M.Create(o.arc, { duration: 1.6 }), new M.MoveAlongPath(o.ball, { path: o.arc, duration: 1.6 }));
    },
    (o, { M }) => { o.ball.moveTo(o.at);
      return [new M.GrowArrow(o.v), new M.GrowArrow(o.F), new M.FadeIn(o.lv), new M.FadeIn(o.lF), new M.FadeIn(o.centre),
        new M.Create(o.rad), new M.FadeIn(o.Rlab)]; },
    (o, { M }) => [new M.Indicate(o.Rlab, { scaleFactor: 1.6 })],
  ],
});
}
