// 5.2 A lei de Biot–Savart.
//   biot-savart  (3D) 1 o fio com corrente I · 2 um elemento I dl, o vetor r e dB desenhado em P ·
//                3 B do fio em todo o espaço · 4 outro elemento: dB na mesma direção, em P
//   biot-fio     (3D) a dedução para um trecho reto: 1 geometria (θ1, θ2, |dl × r̂| = dl cos θ) · 2 troca de
//                variável l = s tan θ · 3 a integral: μ0I/(4πs)(sen θ2 − sen θ1), B do trecho em todo o espaço ·
//                4 fio infinito: μ0I/(2πs)
//   ex-5-8       (3D) Problema 5.8 (a), a espira quadrada: 1 a espira · 2 um lado: um trecho reto, seu B ·
//                3 os quatro lados somam: B da espira em todo o espaço
//   ex-5-8b      (2D) Problema 5.8 (b, c): 1 o polígono de n lados · 2 n cresce, B(n) no gráfico ·
//                3 o limite: a espira circular
{
const DEG = Eletro.DEG;

// ---------------------------------------------------------------------------------------------------------
// A straight wire along z carrying I upwards; P at distance S from it. For I along +z the field at +x points
// along +y (φ̂).
const S = 1.9, PZ = 0.4, ZE = -0.9, ZE2 = 1.3;

Eletro.slide('biot-savart', {
  heading: 'A lei de Biot–Savart',
  three: { phi: 68 * DEG, theta: -42 * DEG, distance: 11 },
  box: [46, 54],
  notes: 'A lei de Biot–Savart dá o campo de uma corrente estacionária: cada elemento I dl contribui com dB, '
    + 'perpendicular a dl e ao vetor r que vai do elemento ao ponto, e caindo com o quadrado da distância, como '
    + 'em Coulomb. dB está desenhado no próprio ponto P. Para um fio retilíneo, todos os dB apontam na mesma '
    + 'direção φ̂: o campo circula o fio, como mostram as setas em todo o espaço. Um segundo elemento contribui '
    + 'em P na mesma direção: as setas se sobrepõem em P. O próximo slide faz a integral.',
  html: () => `<div class="el-box el-small" style="width:40%">
    <p class="el-q">$$\\mathbf B(\\mathbf r)=\\frac{\\mu_0}{4\\pi}\\int\\frac{I\\,d\\mathbf l\\times\\hat{\\mathbf r}}{r^2}$$</p>
    ${Eletro.steps([
      [1, 'Uma corrente estacionária $I$ no fio. Somamos a contribuição de cada elemento $I\\,d\\mathbf l$; $\\mathbf r$ vai do elemento ao ponto $P$ '
        + 'e $\\mu_0=4\\pi\\times10^{-7}\\,\\mathrm{N/A^2}$.', 2],
      [2, 'Um elemento dá $$d\\mathbf B=\\frac{\\mu_0}{4\\pi}\\,\\frac{I\\,d\\mathbf l\\times\\hat{\\mathbf r}}{r^2},\\qquad |d\\mathbf B|=\\frac{\\mu_0 I}{4\\pi}\\,\\frac{dl\\,\\sin\\alpha}{r^2}$$'
        + '<span class="el-why">($\\alpha$ = ângulo entre $d\\mathbf l$ e $\\mathbf r$): perpendicular a $d\\mathbf l$ e a $\\mathbf r$, caindo com $1/r^2$ como em Coulomb.</span>', 3],
      [3, 'Num fio reto, $d\\mathbf l\\times\\hat{\\mathbf r}$ aponta na direção $\\hat\\phi$ para qualquer elemento: '
        + '<span class="el-why">as contribuições se somam e $\\mathbf B$ circula o fio (regra da mão direita), em todo o espaço.</span>'],
      [4, 'Outro elemento, acima de $P$, contribui na mesma direção (as setas se sobrepõem em $P$). '
        + '<span class="el-why">O campo do fio é a soma dessas contribuições: o próximo slide faz a integral.</span>'],
    ])}
  </div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(68 * DEG, -42 * DEG, 11);
    const gold = P.series[1], red = P.series[4];
    const Pp = [S, 0, PZ];
    // |dB| ∝ sin α / r² for the two elements (lengths in proportion)
    const mag = (ze) => { const r = Math.hypot(S, PZ - ze); return (S / r) / (r * r); };
    const k = 1.0 / mag(ZE);
    return {
      wire: E5.wireZ(M, { radius: 0.06, height: 5.2, color: P.muted }),
      I: E5.arrow(M, [0, 0, 1.5], [0, 0, 1.0], P.fg, 0.07),
      dl: E5.arrow(M, [0, 0, ZE], [0, 0, 0.7], red, 0.09),
      sep: E5.arrow(M, [0, 0, ZE], [S, 0, PZ - ZE], P.muted, 0.025),
      Pdot: new M.Sphere({ radius: 0.09, center: Pp, color: P.fg }),
      dB: E5.arrow(M, Pp, [0, 1.0, 0], P.accent, 0.05),
      B: Eletro.field3D(M, P, E5.wireB(0), { box: [-2.4, 2.4, -2.4, 2.4, -2, 2], step: 0.8, color: gold, len: 0.4,
        stop: (x, y) => Math.hypot(x, y) < 0.35 }),
      dl2: E5.arrow(M, [0, 0, ZE2], [0, 0, 0.7], red, 0.09),
      sep2: E5.arrow(M, [0, 0, ZE2], [S, 0, PZ - ZE2], P.muted, 0.025),
      dB2: E5.arrow(M, Pp, [0, k * mag(ZE2), 0], P.series[3], 0.03),
      leg: [E5.lab(M, 'I', [-3.7, 2.9], P.fg, 34), E5.lab(M, 'I\\,d\\mathbf l', [-3.6, 2.3], red, 32),
            E5.lab(M, '\\mathbf r', [-3.7, 1.7], P.muted, 32), E5.lab(M, 'd\\mathbf B\\ \\text{em } P', [-3.3, 1.1], P.accent, 30),
            E5.lab(M, '\\mathbf B', [-3.7, -2.9], gold, 34)],
    };
  },
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.leg[0]); return [new M.FadeIn(o.wire), new M.FadeIn(o.I), new M.FadeIn(o.leg[0])]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.leg.slice(1, 4));
      return [new M.FadeIn(o.dl), new M.FadeIn(o.sep), new M.FadeIn(o.Pdot), new M.FadeIn(o.dB), ...o.leg.slice(1, 4).map((l) => new M.FadeIn(l))]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.leg[4]); return [new M.FadeIn(o.B, { duration: 1.4 }), new M.FadeIn(o.leg[4])]; },
    (o, { M }) => [new M.FadeIn(o.dl2), new M.FadeIn(o.sep2), new M.FadeIn(o.dB2)],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// The derivation for a straight segment from z = Z1 to Z2 (P at distance SF on the x axis, the foot of the
// perpendicular at the origin), and the limit of the infinite wire.
const SF = 1.8, Z1 = -1.4, Z2 = 2.0, ZL = 1.1;

Eletro.slide('biot-fio', {
  heading: 'Biot–Savart para um trecho reto de fio',
  three: { phi: 72 * DEG, theta: -60 * DEG, distance: 11 },
  box: [46, 54],
  notes: 'A conta de Griffiths (Exemplo 5.5). θ é medido a partir da perpendicular s que vai de P ao fio; o elemento '
    + 'à altura l é visto sob θ, com l = s tan θ. Então dl = s dθ/cos²θ, r = s/cos θ e |dl × r̂| = dl cos θ. Tudo '
    + 'se simplifica e sobra a integral de cos θ: B = μ0I/(4πs)(sen θ2 − sen θ1). As setas mostram o campo do '
    + 'trecho em todo o espaço (mais fraco perto das pontas). Para o fio infinito, θ1 = −π/2 e θ2 = π/2, e '
    + 'B = μ0I/(2πs).',
  html: () => `<div class="el-box el-small" style="width:40%">
    ${Eletro.steps([
      [1, 'O trecho é visto de $P$ entre $\\theta_1$ e $\\theta_2$, medidos a partir da perpendicular $s$. Para o elemento à altura $l$, '
        + '$\\alpha=\\tfrac{\\pi}{2}-\\theta$ e $$|d\\mathbf l\\times\\hat{\\mathbf r}|=dl\\,\\sin\\alpha=dl\\,\\cos\\theta$$<span class="el-why">sempre na direção $\\hat\\phi$.</span>', 2],
      [2, 'Trocamos a variável $l$ por $\\theta$: $$l=s\\tan\\theta\\;\\Rightarrow\\;dl=\\frac{s\\,d\\theta}{\\cos^2\\theta},\\qquad r=\\frac{s}{\\cos\\theta}$$', 3],
      [3, 'Substituindo em Biot–Savart: $$B=\\frac{\\mu_0 I}{4\\pi}\\int_{\\theta_1}^{\\theta_2}\\frac{\\cos^2\\theta}{s^2}\\,\\frac{s\\,d\\theta}{\\cos^2\\theta}\\,\\cos\\theta$$$$=\\frac{\\mu_0 I}{4\\pi s}\\int_{\\theta_1}^{\\theta_2}\\cos\\theta\\,d\\theta$$'
        + '$$B=\\frac{\\mu_0 I}{4\\pi s}\\left(\\sin\\theta_2-\\sin\\theta_1\\right)$$'],
      [4, 'Fio infinito: $\\theta_1=-\\tfrac{\\pi}{2}$ e $\\theta_2=+\\tfrac{\\pi}{2}$, $$\\mathbf B=\\frac{\\mu_0 I}{2\\pi s}\\,\\hat\\phi$$'
        + '<span class="el-why">Circula o fio e cai com $1/s$.</span>'],
    ])}
  </div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(72 * DEG, -60 * DEG, 11);
    const gold = P.series[1], red = P.series[4], green = P.series[3];
    const Pp = [SF, 0, 0];
    const segF = (x, y, z) => E5.segB([0, 0, Z1], [0, 0, Z2], [x, y, z]);
    const near = (x, y) => Math.hypot(x, y) < 0.35;
    return {
      seg: E5.wireZ(M, { radius: 0.07, height: Z2 - Z1, color: P.fg, center: [0, 0, (Z1 + Z2) / 2] }),
      I: E5.arrow(M, [0, 0, -0.9], [0, 0, 0.8], P.fg, 0.085),
      Pdot: new M.Sphere({ radius: 0.09, center: Pp, color: P.fg }),
      sLine: new M.Line3D({ start: [0, 0, 0], end: Pp, color: P.muted, lineWidth: 3 }),
      ends: [new M.Line3D({ start: Pp, end: [0, 0, Z1], color: green, lineWidth: 3 }),
             new M.Line3D({ start: Pp, end: [0, 0, Z2], color: green, lineWidth: 3 })],
      dl: E5.arrow(M, [0, 0, ZL], [0, 0, 0.5], red, 0.1),
      sep: E5.arrow(M, [0, 0, ZL], [SF, 0, -ZL], P.muted, 0.025),
      Bseg: Eletro.field3D(M, P, segF, { box: [-2.4, 2.4, -2.4, 2.4, -2.4, 2.4], step: 0.8, color: gold, len: 0.4, stop: near }),
      long: E5.wireZ(M, { radius: 0.07, height: 6.4, color: P.fg, opacity: 0.35 }),
      Binf: Eletro.field3D(M, P, E5.wireB(0), { box: [-2.4, 2.4, -2.4, 2.4, -2.4, 2.4], step: 0.8, color: gold, len: 0.4, stop: near }),
      leg: [E5.lab(M, 's', [-3.7, 2.9], P.muted, 34), E5.lab(M, '\\theta_1,\\ \\theta_2', [-3.4, 2.3], green, 32),
            E5.lab(M, 'I\\,d\\mathbf l\\ \\text{em } l', [-3.3, 1.7], red, 30), E5.lab(M, '\\mathbf B', [-3.7, -2.9], gold, 34)],
    };
  },
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.leg.slice(0, 3));
      return [new M.FadeIn(o.seg), new M.FadeIn(o.I), new M.FadeIn(o.Pdot), new M.FadeIn(o.sLine), ...o.ends.map((e) => new M.FadeIn(e)),
        new M.FadeIn(o.dl), new M.FadeIn(o.sep), ...o.leg.slice(0, 3).map((l) => new M.FadeIn(l))]; },
    (o, { M }) => [new M.Indicate(o.dl)],
    (o, { M, scene }) => { Eletro.hud(scene, o.leg[3]); return [new M.FadeIn(o.Bseg, { duration: 1.4 }), new M.FadeIn(o.leg[3])]; },
    (o, { M }) => [Eletro.solidIn(M, o.long, 0.35), new M.FadeOut(o.Bseg), new M.FadeIn(o.Binf)],
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Problem 5.8 (a): a square loop of apothem QA in the plane z = 0, current counterclockwise seen from +z.
// Each side is a finite wire seen from the centre at ±π/4: B_side = √2 μ0I/(4πR); B = 4 B_side along +z.
const QA = 1.5;
const SQ = [[QA, -QA, 0], [QA, QA, 0], [-QA, QA, 0], [-QA, -QA, 0], [QA, -QA, 0]];

Eletro.slide('ex-5-8', {
  heading: 'Espira quadrada: o campo no centro',
  three: { phi: 62 * DEG, theta: -60 * DEG, distance: 11 },
  box: [46, 54],
  notes: 'Problema 5.8 (a). Cada lado é um trecho de fio reto, à distância R do centro, visto sob ângulos de '
    + '−45° a +45° medidos da perpendicular. A fórmula do fio finito dá √2 μ0I/(4πR) por lado (a seta azul no '
    + 'centro). Pela regra da mão direita, com a corrente no sentido anti-horário visto de cima, os quatro lados '
    + 'dão campo para cima no centro: as contribuições somam, B = √2 μ0I/(πR). As setas mostram o campo de um lado '
    + 'e, depois, o da espira inteira em todo o espaço.',
  html: () => `<div class="el-box el-small" style="width:40%">${Eletro.ex('5.8 (a)', 5)}
    <p class="el-q">Encontre o campo magnético no centro de uma espira quadrada com corrente estacionária $I$, sendo
    $R$ a distância do centro a cada lado.</p>
    ${Eletro.steps([
      [1, 'Cada lado é um trecho reto à distância $s=R$ do centro: <span class="el-why">usamos o resultado do trecho, $B=\\frac{\\mu_0 I}{4\\pi s}(\\sin\\theta_2-\\sin\\theta_1)$.</span>', 1],
      [2, 'Visto do centro, um lado vai de $\\theta_1=-\\tfrac{\\pi}{4}$ a $\\theta_2=+\\tfrac{\\pi}{4}$: '
        + '$$B_{\\text{lado}}=\\frac{\\mu_0 I}{4\\pi R}\\left[\\sin\\frac{\\pi}{4}-\\sin\\left(-\\frac{\\pi}{4}\\right)\\right]$$$$=\\frac{\\sqrt2\\,\\mu_0 I}{4\\pi R}$$', 2],
      [3, 'Pela regra da mão direita, com $I$ no sentido anti-horário, os quatro lados dão $\\mathbf B$ ao longo de $+\\hat{\\mathbf z}$ no centro: somam. '
        + '$$B=4\\,B_{\\text{lado}}=4\\cdot\\frac{\\sqrt2\\,\\mu_0 I}{4\\pi R}=\\frac{\\sqrt2\\,\\mu_0 I}{\\pi R}$$'],
    ])}
  </div>`,
  build: ({ M, P, scene }) => {
    scene.setCameraOrientation(62 * DEG, -60 * DEG, 11);
    const gold = P.series[1], red = P.series[4];
    const side = (k, color, r) => new M.TubeFromPoints({ points: [SQ[k], SQ[k + 1]], radius: r, color });
    const one = (x, y, z) => E5.segB(SQ[0], SQ[1], [x, y, z]);
    const box = [-2.4, 2.4, -2.4, 2.4, -1.6, 1.6];
    // B at the centre of one side in units μ0I/4πR: √2/R; drawn with length ∝ that
    const unit = 0.42;
    return {
      sides: [0, 1, 2, 3].map((k) => side(k, P.fg, 0.05)),
      I: E5.arrow(M, [QA, -0.6, 0], [0, 1.2, 0], P.fg, 0.08),
      centre: new M.Sphere({ radius: 0.07, center: [0, 0, 0], color: P.fg }),
      apo: new M.Line3D({ start: [0, 0, 0], end: [QA, 0, 0], color: P.muted, lineWidth: 3 }),
      hot: side(0, red, 0.075),
      rays: [new M.Line3D({ start: [0, 0, 0], end: SQ[0], color: red, lineWidth: 2 }),
             new M.Line3D({ start: [0, 0, 0], end: SQ[1], color: red, lineWidth: 2 })],
      Bone: Eletro.field3D(M, P, one, { box, step: 0.8, color: red, len: 0.38, stop: (x, y, z) => E5.segDist(SQ[0], SQ[1], [x, y, z]) < 0.3 }),
      bSide: E5.arrow(M, [0, 0, 0], [0, 0, unit], red, 0.05),
      B: Eletro.field3D(M, P, E5.polyB(SQ), { box, step: 0.8, color: gold, len: 0.38, stop: (x, y, z) => E5.polyDist(SQ)(x, y, z) < 0.3 }),
      bTot: E5.arrow(M, [0, 0, 0], [0, 0, 4 * unit], P.accent, 0.05),
      leg: [E5.lab(M, 'R', [-3.7, 2.9], P.muted, 34), E5.lab(M, 'B_{\\text{lado}}', [-3.5, 2.3], red, 32),
            E5.lab(M, '\\mathbf B\\ \\text{no centro}', [-3.0, 1.7], P.accent, 30), E5.lab(M, '\\mathbf B', [-3.7, -2.9], gold, 34)],
    };
  },
  steps: [
    (o, { M, scene }) => { Eletro.hud(scene, o.leg[0]);
      return [...o.sides.map((s) => new M.FadeIn(s)), new M.FadeIn(o.I), new M.FadeIn(o.centre), new M.FadeIn(o.apo), new M.FadeIn(o.leg[0])]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.leg[1]);
      return [new M.FadeIn(o.hot), ...o.rays.map((r) => new M.FadeIn(r)), new M.FadeIn(o.Bone), new M.FadeIn(o.bSide), new M.FadeIn(o.leg[1])]; },
    (o, { M, scene }) => { Eletro.hud(scene, o.leg.slice(2));
      return [new M.FadeOut(o.Bone), new M.FadeIn(o.B, { duration: 1.4 }), new M.FadeIn(o.bTot), ...o.leg.slice(2).map((l) => new M.FadeIn(l))]; },
  ],
});

// ---------------------------------------------------------------------------------------------------------
// Problem 5.8 (b, c): a regular n-gon with apothem R. Each side is seen from the centre at ±π/n:
// B_side = μ0I/(4πR)·2 sin(π/n), so B = nμ0I sin(π/n)/(2πR). In units of the circle's μ0I/(2R):
// b(n) = (n/π) sin(π/n) → 1. (With R' = distance to a vertex, R = R' cos(π/n): B = nμ0I tan(π/n)/(2πR').)
const verts = (n, cx, cy, ap) => {
  const rc = ap / Math.cos(Math.PI / n), out = [];
  for (let k = 0; k <= n; k++) {
    const a = -Math.PI / 2 + Math.PI / n + 2 * Math.PI * k / n;
    out.push([cx + rc * Math.cos(a), cy + rc * Math.sin(a), 0]);
  }
  return out;
};
const b = (n) => (n / Math.PI) * Math.sin(Math.PI / n);
const SEQ = [4, 5, 6, 7, 8, 10, 12, 16, 20, 24];
const loop = (M, color, pts) => { const m = new M.VMobject({ color, strokeWidth: 5, fillOpacity: 0 }); m.setPointsAsCorners(pts); m.setFillOpacity(0); return m; };
const NX = 4.1, NY = -2.25, NA = 0.85;

Eletro.slide('ex-5-8b', {
  heading: 'Polígono de n lados e o limite circular',
  notes: 'Problema 5.8 (b) e (c). Para n lados, cada um é visto do centro sob ±π/n, ainda à distância R: '
    + 'B = n μ0I sen(π/n)/(2πR); para n = 4 volta o resultado do quadrado. (Se R fosse a distância a um vértice, '
    + 'a mesma conta daria tan(π/n) no lugar de sen(π/n).) O gráfico mostra B em unidades do campo de uma espira '
    + 'circular, μ0I/(2R): b(n) = (n/π) sen(π/n), que vale 0,90 para o quadrado e já 0,99 para n = 12. Quando '
    + 'n → ∞, sen(π/n) ≈ π/n e B → μ0I/(2R), exatamente o campo no centro de uma espira circular de raio R.',
  html: () => `<div class="el-box el-small" style="width:44%">${Eletro.ex('5.8 (b, c)', 5)}
    <p class="el-q">(b) Campo no centro de um polígono regular de $n$ lados ($R$ = distância do centro a cada lado).
    (c) Verifique o limite $n\\to\\infty$.</p>
    ${Eletro.steps([
      [1, 'Cada lado é visto sob $\\theta=\\pm\\pi/n$, ainda à distância $R$, e os $n$ lados somam: '
        + '$$B_n=n\\,\\frac{\\mu_0 I}{4\\pi R}\\,2\\sin\\frac{\\pi}{n}=\\frac{n\\,\\mu_0 I}{2\\pi R}\\sin\\frac{\\pi}{n}$$'
        + '<span class="el-why">Para $n=4$ volta $\\sqrt2\\,\\mu_0 I/(\\pi R)$.</span>'],
      [2, 'Em unidades do campo da espira circular: $b(n)=\\frac{n}{\\pi}\\sin\\frac{\\pi}{n}$, <span class="el-why">$0{,}90$ para o quadrado, $0{,}99$ para $n=12$. '
        + '(Com $R\'$ = distância a um vértice, $R=R\'\\cos\\frac{\\pi}{n}$ e $B_n=\\frac{n\\mu_0 I}{2\\pi R\'}\\tan\\frac{\\pi}{n}$.)</span>', 2],
      [3, 'Para $n$ grande, $\\sin\\frac{\\pi}{n}\\approx\\frac{\\pi}{n}$: $$B_n\\to\\frac{n\\,\\mu_0 I}{2\\pi R}\\cdot\\frac{\\pi}{n}=\\frac{\\mu_0 I}{2R}$$'
        + '<span class="el-why">o campo no centro de uma espira circular de raio $R$.</span>'],
    ])}
  </div>`,
  build: ({ M, P }) => {
    const axes = new M.Axes({ xRange: [0, 24, 4], yRange: [0, 1.2, 0.2], xLength: 6.0, yLength: 3.0, color: P.muted })
      .moveTo([4.3, 1.05, 0]);
    const dots = [];
    for (let n = 3; n <= 24; n++) dots.push(new M.Dot({ point: axes.c2p(n, b(n)), radius: 0.055, color: n === 4 ? P.series[4] : P.accent }));
    return {
      poly: loop(M, P.fg, verts(4, NX, NY, NA)), axes, dots,
      centre: new M.Circle({ radius: 0.13, color: P.accent, strokeWidth: 3, fillOpacity: 0 }).moveTo([NX, NY, 0]),
      cdot: new M.Dot({ point: [NX, NY, 0], radius: 0.045, color: P.accent }),
      Bl: Eletro.tex(M, '\\mathbf B\\ \\odot', [NX + 1.6, NY + 0.6], P.accent, 28),
      one: new M.DashedLine({ start: axes.c2p(0, 1), end: axes.c2p(24, 1), color: P.series[3], strokeWidth: 2 }),
      oneL: Eletro.tex(M, '\\dfrac{\\mu_0 I}{2R}', axes.c2p(26.6, 1), P.series[3], 26),
      xl: Eletro.tex(M, 'n', axes.c2p(23.5, 0.15), P.muted, 30),
      yl: Eletro.tex(M, 'B_n\\big/\\tfrac{\\mu_0 I}{2R}', axes.c2p(4.5, 1.32), P.muted, 26),
      ring: new M.Circle({ radius: NA, color: P.series[3], strokeWidth: 5, fillOpacity: 0 }).moveTo([NX, NY, 0]),
      nL: Eletro.tex(M, 'n=4,\\,5,\\,6,\\dots,\\,24', [NX - 2.5, NY], P.muted, 26),
    };
  },
  steps: [
    (o, { M }) => [new M.Create(o.poly), new M.FadeIn(o.centre), new M.FadeIn(o.cdot), new M.FadeIn(o.Bl), new M.Create(o.axes),
      new M.FadeIn(o.xl), new M.FadeIn(o.yl), new M.Create(o.one), new M.FadeIn(o.oneL), new M.GrowFromCenter(o.dots[1])],
    (o, { M }) => [new M.FadeIn(o.nL),
      new M.UpdateFromAlphaFunc(o.poly, (m, a) => m.setPointsAsCorners(verts(SEQ[Math.min(SEQ.length - 1, Math.floor(a * SEQ.length))], NX, NY, NA)).setFillOpacity(0),
        { duration: 3.5, rateFunc: (t) => t }),
      new M.LaggedStart(o.dots.filter((_, k) => k !== 1).map((d) => new M.FadeIn(d)), { lagRatio: 0.15, duration: 3.5 })],
    (o, { M }) => [new M.Create(o.ring), new M.Indicate(o.one)],
  ],
});
}
