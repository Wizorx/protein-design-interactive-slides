// 3.2 O método das imagens. Each slide: the figure plus numbered steps (qualitative reason + derivation, formulas
// in LaTeX), revealed click by click. 2D fields: ArrowVectorField (Eletro.arrows); 3D fields: Eletro.field3D.
//   imagens-plano  (3D) 1 carga diante do plano aterrado · 2 o campo E em todo o semiespaço · 3 a imagem e V ·
//                  4 carga induzida σ (dedução) e a força
//   ex-3-8         Problema 3.8 (I): 1 montagem · 2 dedução de q' e b · 3 verificação: V = 0 em toda a esfera
//   ex-3-8b        Problema 3.8 (II): 1 esfera a V0 · 2 esfera neutra e seu campo · 3 a força sobre q (dedução)
//   extra-l3       Extra da Lista 3 (esfera com carga Q): 1 as imagens · 2 a força · 3 Q = q: muda de sinal · 4 Q = 3q
{
const S = Eletro.steps, DEG = Eletro.DEG;

// ---------------------------------------------------------------------------------------------------------
// A 3D scene: the grounded plane is z = 0 (a thin translucent slab), the charge sits at height d on the z axis.
const D = 1.5, SIDE = 2.9;

Eletro.slide('imagens-plano', {
  heading: 'Carga diante de um plano condutor aterrado',
  three: { phi: 70 * DEG, theta: -60 * DEG, distance: 11 },
  box: [42, 58],
  spin: 0.1,
  legend: [{ key: 'above', tex: '\\mathbf E', color: (P) => P.series[4], from: 2, label: 'real, z > 0' },
           { key: 'below', tex: '\\mathbf E_{\\text{im}}', color: (P) => P.muted, from: 3, label: 'fictício, z < 0' }],
  legendAt: { right: 3, top: 70 },
  notes: 'Problema clássico (Griffiths, seção 3.2.1). Não sabemos a carga induzida no plano, mas sabemos o '
    + 'contorno: V = 0 no plano e no infinito. Uma carga -q à mesma distância do outro lado produz exatamente '
    + 'essas condições acima do plano; pelo 1º teorema de unicidade, é a solução nessa região. Abaixo do plano, '
    + 'a imagem não existe: o campo real ali é zero (as setas cinza são o campo fictício do par, desligável na '
    + 'legenda). A superfície azul sob o plano tem profundidade proporcional a |σ|.',
  html: () => `<div class="el-box el-tiny" style="width:39%">${S([
    [1, '<b>Problema.</b> Carga $+q$ a uma altura $d$ de um plano condutor infinito e aterrado. Queremos $V$ para $z>0$. '
      + 'Condições de contorno: $V=0$ em $z=0$ e $V\\to0$ longe.'],
    [2, '<b>O campo.</b> As setas mostram a direção de $\\mathbf E$ em todo o semiespaço (cor = intensidade). Junto ao plano, '
      + '$\\mathbf E$ é perpendicular a ele, pois o condutor é uma equipotencial. A carga induzida é desconhecida.'],
    [3, '<b>O truque.</b> Apague o plano e ponha $-q$ em $z=-d$:'
      + '$$V=\\frac{q}{4\\pi\\epsilon_0}\\left[\\frac{1}{\\sqrt{s^2+(z-d)^2}}-\\frac{1}{\\sqrt{s^2+(z+d)^2}}\\right]$$'
      + 'Em $z=0$ os dois termos se cancelam ($V=0$) e longe $V\\to0$: as mesmas condições. Pela unicidade, é a solução para $z>0$.'],
    [4, '<b>Carga induzida.</b> $\\sigma=-\\epsilon_0\\,\\partial V/\\partial z\\,\\big|_{z=0}$. Cada termo dá $\\frac{q}{4\\pi\\epsilon_0}\\frac{d}{(s^2+d^2)^{3/2}}$, logo'
      + '$$\\sigma=-\\frac{qd}{2\\pi(s^2+d^2)^{3/2}},\\qquad Q=\\int_0^\\infty\\sigma\\,2\\pi s\\,ds=-q$$'
      + 'A força em $q$ é a da imagem: $\\mathbf F=-\\frac{1}{4\\pi\\epsilon_0}\\frac{q^2}{(2d)^2}\\,\\hat{\\mathbf z}$.'],
  ], { 1: 2, 2: 3 })}</div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(70 * DEG, -60 * DEG, 11);
    const pos = Eletro.pos(P), neg = Eletro.neg(P);
    const F = Eletro.pointField3D([{ x: 0, y: 0, z: D, q: 1 }, { x: 0, y: 0, z: -D, q: -1 }]);
    const near = (x, y, z, c) => Math.hypot(x, y, z - c) < 0.45;
    const sig = (x, y) => D ** 3 / (x * x + y * y + D * D) ** 1.5;   // |σ| / its peak
    return {
      plane: new M.Box3D({ width: 2 * SIDE, height: 2 * SIDE, depth: 0.04, center: [0, 0, 0], color: P.series[0], opacity: 0.4 }),
      q: new M.Sphere({ radius: 0.2, center: [0, 0, D], color: pos }),
      above: Eletro.field3D(M, P, F, { box: [-2.4, 2.4, -2.4, 2.4, 0.3, 3.0], step: 0.9, color: pos,
        stop: (x, y, z) => near(x, y, z, D) }),
      img: new M.Sphere({ radius: 0.2, center: [0, 0, -D], color: neg, opacity: 0.55 }),
      below: Eletro.field3D(M, P, F, { box: [-2.4, 2.4, -2.4, 2.4, -3.0, -0.3], step: 0.9, color: P.muted,
        stop: (x, y, z) => near(x, y, z, -D) }),
      sigma: new M.Surface3D({ func: (u, v) => [u, v, -0.05 - 1.0 * sig(u, v)], uRange: [-SIDE, SIDE], vRange: [-SIDE, SIDE],
        uResolution: 36, vResolution: 36, color: neg, doubleSided: true }),
      labels: [Eletro.tex(M, '+q', [2.7, 2.6], pos, 34), Eletro.tex(M, '-q\\ \\text{(imagem)}', [2.5, -1.7], neg, 30)],
    };
  },
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.labels[0]); return [Eletro.solidIn(M, o.plane, 0.4), new M.FadeIn(o.q), new M.FadeIn(o.labels[0])]; },
    (o, { M }) => [new M.FadeIn(o.above, { duration: 1.4 })],
    async (o, { M, play, scene }) => {
      Eletro.hud(scene, o.labels[1]);
      await play(Eletro.solidIn(M, o.img, 0.55), new M.FadeIn(o.labels[1]));
      await play(new M.FadeIn(o.below, { duration: 1.2 }));
    },
    (o, { M }) => [new M.FadeIn(o.sigma)],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// A charge q at distance a from the centre of a sphere of radius R; all in scene units.
const SX = 2.6, SY = -0.7, R = 1.3, A = 3.4;      // sphere centre, radius, distance of q
const Bimg = R * R / A, QIMG = -R / A;               // image position (from the centre) and charge (in q)

// the figure both Problem 3.8 slides share
function sphereFigure(M, P) {
  const pos = Eletro.pos(P), neg = Eletro.neg(P);
  return {
    sphere: new M.Circle({ radius: R, color: P.fg, strokeWidth: 4, fillOpacity: 0.12 }).moveTo([SX, SY, 0]),
    centre: new M.Dot({ point: [SX, SY, 0], radius: 0.05, color: P.fg }),
    rLine: new M.Line({ start: [SX, SY, 0], end: [SX - R * 0.6, SY + R * 0.8, 0], color: P.muted, strokeWidth: 2 }),
    rL: Eletro.tex(M, 'R', [SX - 0.55, SY + 0.75], P.muted, 30),
    q: Eletro.charge(M, P, [SX + A, SY], 1),
    qL: Eletro.tex(M, 'q', [SX + A, SY + 0.55], pos),
    aBrace: new M.DashedLine({ start: [SX, SY - 1.75, 0], end: [SX + A, SY - 1.75, 0], color: P.muted, strokeWidth: 2 }),
    aL: Eletro.tex(M, 'a', [SX + A / 2, SY - 2.05], P.muted, 30),
    img: Eletro.charge(M, P, [SX + Bimg, SY], -1, { dashed: true, r: 0.16 }),
    imgL: Eletro.tex(M, "q'", [SX + Bimg + 0.05, SY + 0.45], neg, 30),
  };
}
const setup = (o, M) => [new M.Create(o.sphere), new M.FadeIn(o.centre), new M.Create(o.rLine), new M.FadeIn(o.rL),
  new M.GrowFromCenter(o.q), new M.FadeIn(o.qL), new M.FadeIn(o.aBrace), new M.FadeIn(o.aL)];

Eletro.slide('ex-3-8', {
  heading: 'Problema 3.8 (I): a imagem na esfera aterrada',
  notes: 'Exemplo 3.2 refeito passo a passo. Por simetria, a imagem está na reta que liga q ao centro. Duas '
    + 'condições (V = 0 nos pontos da esfera mais próximo e mais distante de q) fixam as duas incógnitas q\' e b. '
    + 'Depois verificamos que V = 0 em toda a esfera, não só nesses dois pontos.',
  html: () => `<div class="el-box el-tiny" style="width:42%">${Eletro.ex('3.8', 3)}
    <p class="el-q">Carga $q$ a uma distância $a$ do centro de uma esfera condutora de raio $R$. Que imagens usar se a
    esfera está a um potencial $V_0$? Qual a força entre $q$ e a esfera <b>neutra</b>?</p>${S([
    [1, 'Comece pela esfera <b>aterrada</b>: procuramos uma carga fictícia $q\'$ dentro dela que faça $V=0$ na superfície. '
      + 'Por simetria, $q\'$ fica na reta até $q$, a uma distância $b$ do centro.'],
    [2, 'Impondo $V=0$ no ponto da esfera mais próximo de $q$ e no mais distante:'
      + '$$\\frac{q}{a-R}+\\frac{q\'}{R-b}=0,\\qquad \\frac{q}{a+R}+\\frac{q\'}{R+b}=0$$'
      + 'Dividindo uma pela outra: $\\frac{R-b}{a-R}=\\frac{R+b}{a+R}\\Rightarrow aR-ab+R^2-Rb=aR+ab-R^2-Rb\\Rightarrow b=\\frac{R^2}{a}$. '
      + 'Voltando à primeira: $q\'=-q\\,\\frac{R-b}{a-R}=-\\frac{R}{a}\\,q$.'],
    [3, 'Verificação: com esses valores, $V=0$ em <b>toda</b> a esfera (Problema 3.7). As equipotenciais mostram o círculo '
      + '$V=0$ (azul) sobre a superfície, e $\\mathbf E$ chega perpendicular a ela. Pela unicidade, fora da esfera esta é a solução.'],
  ], { 1: 2 })}</div>`,
  build: ({ M, P }) => {
    const qs = [{ x: SX + A, y: SY, q: 1 }, { x: SX + Bimg, y: SY, q: QIMG }];
    const V = (x, y) => qs.reduce((s, c) => s + c.q / Math.hypot(x - c.x, y - c.y), 0);
    const inside = (x, y) => Math.hypot(x - SX, y - SY) < R + 0.05 || Math.hypot(x - SX - A, y - SY) < 0.3;
    return {
      ...sphereFigure(M, P),
      near: new M.Dot({ point: [SX + R, SY, 0], radius: 0.09, color: P.series[1] }),
      far: new M.Dot({ point: [SX - R, SY, 0], radius: 0.09, color: P.series[1] }),
      contours: new M.ContourPlot({ func: V, levels: [-0.5, -0.25, 0.12, 0.25, 0.45, 0.8, 1.5], xRange: [0.3, 7.7], yRange: [-3.4, 2.4],
        resolution: 160, color: P.muted, strokeWidth: 1.4 }),
      field: Eletro.arrows(M, P, Eletro.pointField(qs), { box: [0.5, 7.6, -3.3, 2.3], step: 0.55, color: P.series[1], stop: inside }),
      zero: new M.Circle({ radius: R, color: P.accent, strokeWidth: 6 }).moveTo([SX, SY, 0]),
    };
  },
  steps: [
    (o, { M }) => setup(o, M),
    (o, { M }) => [new M.FadeIn(o.near), new M.FadeIn(o.far), new M.FadeIn(o.img), new M.FadeIn(o.imgL)],
    (o, { M }) => [new M.Create(o.contours, { duration: 1.6 }), new M.FadeIn(o.field), new M.Create(o.zero)],
  ],
});

Eletro.slide('ex-3-8b', {
  heading: 'Problema 3.8 (II): potencial V₀ e esfera neutra',
  notes: 'Uma carga no centro da esfera não estraga a equipotencial, só soma uma constante: é assim que se ajusta '
    + 'o potencial (V0) ou a carga total (neutra). A força sobre q é a soma das forças de Coulomb das duas imagens; '
    + 'para a esfera neutra ela é sempre atrativa.',
  html: () => `<div class="el-box el-tiny" style="width:44%">${S([
    [1, '<b>Esfera a $V_0$.</b> Uma carga $q\'\'$ no centro soma $\\frac{q\'\'}{4\\pi\\epsilon_0 R}$ em toda a superfície. '
      + 'Para a esfera ficar em $V_0$: $$q\'\'=4\\pi\\epsilon_0R\\,V_0$$'],
    [2, '<b>Esfera neutra.</b> A carga induzida total é $q\'+q\'\'$; para ser zero, $q\'\'=-q\'=+\\frac{R}{a}q$. '
      + 'As setas mostram o campo de $q$, $q\'$ e $q\'\'$ juntos fora da esfera.'],
    [3, '<b>Força sobre $q$.</b> Soma das atrações/repulsões das imagens, a distâncias $a-b=\\frac{a^2-R^2}{a}$ e $a$:'
      + '$$F=\\frac{q}{4\\pi\\epsilon_0}\\left[\\frac{q\'}{(a-b)^2}+\\frac{q\'\'}{a^2}\\right]=\\frac{q^2R}{4\\pi\\epsilon_0\\,a}\\left[\\frac{1}{a^2}-\\frac{a^2}{(a^2-R^2)^2}\\right]$$'
      + 'Pondo sobre o denominador comum: $(a^2-R^2)^2-a^4=R^4-2a^2R^2$, logo'
      + '$$F=-\\frac{q^2}{4\\pi\\epsilon_0}\\,\\frac{R^3(2a^2-R^2)}{a^3(a^2-R^2)^2}$$<span class="el-why">Negativa: sempre atrativa (seta em $q$).</span>'],
  ])}</div>`,
  build: ({ M, P }) => {
    const pos = Eletro.pos(P);
    const qs = [{ x: SX + A, y: SY, q: 1 }, { x: SX + Bimg, y: SY, q: QIMG }, { x: SX, y: SY, q: -QIMG }];
    const inside = (x, y) => Math.hypot(x - SX, y - SY) < R + 0.05 || Math.hypot(x - SX - A, y - SY) < 0.3;
    return {
      ...sphereFigure(M, P),
      ctr: Eletro.charge(M, P, [SX, SY], 1, { dashed: true, r: 0.16 }),
      ctrL: Eletro.tex(M, "q''", [SX - 0.1, SY + 0.45], pos, 30),
      field: Eletro.arrows(M, P, Eletro.pointField(qs), { box: [0.5, 7.6, -3.3, 2.3], step: 0.55, color: P.series[1], stop: inside }),
      // the force on q, drawn at q (it points to the sphere)
      force: new M.Arrow({ start: [SX + A, SY, 0], end: [SX + A - 1.3, SY, 0], color: P.series[4], strokeWidth: 7 }),
      fL: Eletro.tex(M, '\\mathbf F', [SX + A - 0.65, SY - 0.45], P.series[4], 32),
    };
  },
  steps: [
    (o, { M }) => [...setup(o, M), new M.FadeIn(o.img), new M.FadeIn(o.imgL), new M.FadeIn(o.ctr), new M.FadeIn(o.ctrL)],
    (o, { M }) => [new M.FadeIn(o.field)],
    (o, { M }) => [new M.GrowArrow(o.force), new M.FadeIn(o.fL)],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// The list's extra problem: the sphere carries a total charge Q of the same sign as q. In units of
// q²/(4πε0 R²), with x = a/R and Q = λq:  F(x) = (λ + 1/x)/x² − x/(x² − 1)²  (positive = repulsive).
const Ft = (lam) => (x) => (lam + 1 / x) / (x * x) - x / (x * x - 1) ** 2;
const from = (f, lo) => { let x = 1.01; while (f(x) < lo) x += 0.002; return x; };
const root = (f) => { let a = 1.01, b = 6; for (let k = 0; k < 60; k++) { const m = (a + b) / 2; if (f(m) < 0) a = m; else b = m; } return a; };

Eletro.slide('extra-l3', {
  heading: 'Extra da Lista 3: esfera com carga Q',
  notes: 'Esfera isolada com carga total Q, do mesmo sinal de q. A imagem q\' = -Rq/a continua em b = R²/a; para '
    + 'a carga total ser Q, ponha Q + Rq/a no centro. A força tem dois termos: a repulsão da carga do centro e a '
    + 'atração da imagem. Longe, ganha a repulsão (≈ Qq/4πε0a²); perto da superfície, a imagem diverge como '
    + '1/(a - R)² e a força vira atrativa, por maior que seja Q. É por isso que um elétron é atraído de volta a '
    + 'um metal mesmo carregado negativamente (a função trabalho).',
  html: () => `<div class="el-box el-tiny" style="width:44%">${Eletro.ex('extra', 3)}
    <p class="el-q">A esfera do Problema 3.8 tem carga total $Q$, de mesmo sinal que $q$. (a) Qual carga imagem vai no
    centro? (b) Qual a força sobre $q$? (c) Há valores de $a$ com força atrativa?</p>${S([
    [1, '(a) $q\'=-\\frac{R}{a}q$ em $b=\\frac{R^2}{a}$ continua tornando a esfera equipotencial, e uma carga no centro também '
      + 'não estraga isso. A carga total deve ser $Q=q\'+q_c$, então $$q_c=Q+\\frac{R}{a}\\,q$$'],
    [2, '(b) Coulomb das duas imagens, a distâncias $a$ e $a-b=\\frac{a^2-R^2}{a}$:'
      + '$$F=\\frac{q}{4\\pi\\epsilon_0}\\left[\\frac{Q+qR/a}{a^2}-\\frac{qR/a}{(a^2-R^2)^2/a^2}\\right]=\\frac{q}{4\\pi\\epsilon_0}\\left[\\frac{Q+qR/a}{a^2}-\\frac{qRa}{(a^2-R^2)^2}\\right]$$'
      + 'Com $Q=0$ (cinza) volta a esfera neutra: sempre atrativa.'],
    [3, '(c) $Q=q$: longe domina a repulsão, $F\\approx\\frac{Qq}{4\\pi\\epsilon_0a^2}$; perto, o termo da imagem cresce como '
      + '$\\frac{1}{(a-R)^2}$ e vence. A força troca de sinal no ponto marcado.'],
    [4, 'Mesmo com $Q=3q$ existe uma faixa junto à superfície com força atrativa: quando $a\\to R$, <b>a imagem sempre vence</b>.'],
  ], { 1: 2 })}</div>`,
  build: ({ M, P }) => {
    const axes = new M.Axes({ xRange: [0, 5, 1], yRange: [-1.5, 1.5, 0.5], xLength: 6.4, yLength: 5.2, color: P.muted })
      .moveTo([4.3, -0.55, 0]);
    const curve = (lam, color) => axes.plot(Ft(lam), { xRange: [from(Ft(lam), -1.5), 5], color, strokeWidth: 4.5 });
    const x1 = root(Ft(1)), x3 = root(Ft(3));
    return {
      axes,
      xl: Eletro.tex(M, 'a/R', axes.c2p(4.8, -0.25), P.muted, 30),
      yl: Eletro.tex(M, 'F', axes.c2p(0.3, 1.45), P.muted, 30),
      rep: Eletro.tex(M, '\\text{repulsiva}', axes.c2p(4.2, 1.15), P.muted, 26),
      att: Eletro.tex(M, '\\text{atrativa}', axes.c2p(4.2, -1.15), P.muted, 26),
      c0: curve(0, P.muted), c0L: Eletro.tex(M, 'Q=0', axes.c2p(2.2, -1.1), P.muted, 28),
      c1: curve(1, P.accent), c1L: Eletro.tex(M, 'Q=q', axes.c2p(3.3, -0.25), P.accent, 28),
      c3: curve(3, P.series[4]), c3L: Eletro.tex(M, 'Q=3q', axes.c2p(2.6, 0.75), P.series[4], 28),
      z1: new M.Dot({ point: axes.c2p(x1, 0), radius: 0.09, color: P.accent }),
      z3: new M.Dot({ point: axes.c2p(x3, 0), radius: 0.09, color: P.series[4] }),
    };
  },
  steps: [
    (o, { M }) => [new M.Create(o.axes), new M.FadeIn(o.xl), new M.FadeIn(o.yl), new M.FadeIn(o.rep), new M.FadeIn(o.att)],
    (o, { M }) => [new M.Create(o.c0), new M.FadeIn(o.c0L)],
    (o, { M }) => [new M.Create(o.c1), new M.FadeIn(o.c1L), new M.GrowFromCenter(o.z1)],
    (o, { M }) => [new M.Create(o.c3), new M.FadeIn(o.c3L), new M.GrowFromCenter(o.z3)],
  ],
});
}
