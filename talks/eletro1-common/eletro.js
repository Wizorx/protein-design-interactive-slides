// Shared pieces for the Eletromagnetismo I decks (talks/eletro1-cap3 … cap6): the title slide, the outline
// with its footer sections, and Eletro.slide, a manim-web slide with an HTML heading, optional HTML (a problem
// statement, numbered explanation steps) and one manim step per click. Talk-specific content stays in each
// talk; this file only removes the boilerplate the four chapters share.
//
//   Eletro.slide('nome', {
//     heading: 'Título',                       // HTML heading (escaped)
//     html: (ctx) => '<div class="el-box">…</div>',   // extra HTML over the scene; data-from reveals;
//                                              //   $…$ / $$…$$ inside it become LaTeX (inline / display)
//     build: ({ M, P, scene }) => ({ ... }),   // fresh mobjects (see web/manim.js)
//     steps: [ (o, { M, scene, fast }) => [...], ... ],   // one entry per click
//     three: { phi, theta, distance },         // optional: a 3D scene (M.ThreeDScene)
//     box: [left%, width%],                    // optional: the scene only in that strip of the frame
//     spin: 0.1,                               // optional: the 3D camera turns slowly while on screen
//     legend: [{ key, tex, color, from, label }],   // optional: clickable legend that shows/hides o[key]
//     notes: 'falas',
//   });
//
// Text: every formula, also inside sentences, is LaTeX: write $\mathbf E=-\nabla V$ in the HTML (remember
// the doubled backslashes of JS strings). Eletro.steps([[from, html], …]) makes the numbered step-by-step
// explanation; Eletro.ex(num, list) the "Problema 3.12 · Lista 3" badge. Every slide checks, once its LaTeX is
// drawn, that its text boxes stay inside the frame and above the caption line, and warns otherwise (so
// tools/check_deck.py fails on text that runs off the slide).
//
// Fields: Eletro.arrows (2D, manim-web ArrowVectorField; Eletro.vertical stands it up in 3D) and
// Eletro.field3D (arrows in all of space, Arrow3D on a 3D grid): use field3D in every 3D scene. Solids that
// must be see-through: give them `opacity` and bring them in with Eletro.solidIn (FadeIn resets a 3D solid to
// opacity 1). Camera moves as steps: Eletro.cam.
//
// manim-web 0.39.4 pitfalls met here (also in AGENTS.md): write slide files with an editor, not shell heredocs
// (they collapse the "\\" of LaTeX); no \mathcal, \mathscr, \ell, \boldsymbol (MathJax fonts that can't load
// offline); never a MathTex inside a VGroup; no axes.getAxisLabels; no Dot3D; rotate() composes in the
// mobject's own frame; FadeIn makes 3D solids opaque; Surface3D opacity is not see-through.
{
const esc = (s) => Deck.esc(s);

Deck.css(`
  .el-badge { display: inline-block; font-size: var(--t-caption); font-weight: 700; color: var(--accent);
    border: 1.5px solid var(--accent); border-radius: .4em; padding: .1em .55em; margin-bottom: .55em; }
  .el-box { position: absolute; left: 4.2%; top: 16%; width: 40%; font-size: var(--t-small); line-height: 1.4; }
  .el-box p { margin: 0 0 .6em; }
  .el-box .el-q { color: var(--fg); }
  .el-box .el-step { color: var(--muted); }
  .el-box b { color: var(--fg); }
  .el-right { left: auto; right: 4.2%; }
  .el-box.el-small { font-size: var(--t-caption); }
  .el-box.el-tiny { font-size: calc(1.55 * var(--u)); }
  .el-box .el-lead { color: var(--fg); }
  /* the numbered steps of a solution (or of an explanation), one revealed per click */
  .el-steps { margin: .4em 0 0; padding: 0; list-style: none; counter-reset: el-st; }
  .el-steps > li { counter-increment: el-st; position: relative; padding-left: 1.6em; margin-bottom: .5em;
    color: var(--fg); line-height: 1.36; }
  /* a step takes no room until it is shown (and none after its 'until' step): the box grows click by click */
  .deck-frame .el-steps > li.reveal-in:not(.in) { display: none; }
  .deck-frame .el-steps > li.reveal-in.in { animation: el-in .45s ease-out both; }
  .deck-frame.instant .el-steps > li.reveal-in.in { animation: none; }
  @keyframes el-in { from { opacity: 0; transform: translateX(-.6em); } to { opacity: 1; transform: none; } }
  .el-steps > li::before { content: attr(data-n); position: absolute; left: 0; top: 0; font-weight: 700;
    color: var(--accent); }
  .el-steps .el-why { color: var(--muted); }
  .el-chapter { position: absolute; left: 8%; top: 24%; font-size: var(--t-lead); color: var(--accent); font-weight: 700; }
  .el-o-list { position: absolute; left: 6.5%; top: 20%; }
  .el-o-row { display: flex; align-items: baseline; font-size: var(--t-lead); margin-bottom: .8em; }
  .el-o-num { width: 2.2em; font-weight: 700; color: var(--accent); }
  .el-o-sub { font-size: var(--t-small); color: var(--muted); margin: -.55em 0 .9em 2.2em; }
  .el-tag { font-size: var(--t-caption); color: var(--muted); }
  .el-tex svg { vertical-align: middle; }
  .el-tex.el-display { display: block; text-align: center; margin: .3em 0; }
  .el-tex.el-display svg { display: inline-block; }
  /* the clickable legend of the fields in a scene: each entry shows/hides its field */
  .el-legend { position: absolute; display: flex; flex-direction: column; gap: .35em; font-size: var(--t-small); }
  .deck-frame .el-leg { display: flex; align-items: center; gap: .45em; padding: .15em .5em; border-radius: .4em;
    border: 1.5px solid currentColor; background: color-mix(in srgb, var(--bg) 85%, transparent); cursor: pointer;
    font: 600 var(--t-caption) Lato, "Helvetica Neue", sans-serif; transition: opacity .25s; }
  .deck-frame .el-leg span.el-leg-t { color: var(--muted); font-weight: 400; }
  .deck-frame .el-leg[aria-pressed="false"] { opacity: .35; text-decoration: line-through; }
`);

// $$…$$ -> display LaTeX, $…$ -> inline LaTeX, anywhere in a slide's HTML
const md = (s) => s.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => tx(t, true)).replace(/\$([^$]+?)\$/g, (_, t) => tx(t));

// Static equations inside HTML: <span class="el-tex" data-tex="…"> drawn with manim-web's own LaTeX renderer
// (renderLatexToSVG, bundled MathJax, works offline) as an inline SVG in the text colour. Returns a promise that
// settles when all are drawn. Equations that move belong in the scene as M.MathTex instead.
function texify(root) {
  return Promise.all([...root.querySelectorAll('[data-tex]')].map((el) =>
    window.ManimWeb.renderLatexToSVG(el.dataset.tex, { displayMode: el.classList.contains('el-display') })
      .then(({ svgString }) => { el.innerHTML = svgString; })
      .catch((e) => { el.textContent = el.dataset.tex; console.warn('el-tex:', e.message, el.dataset.tex); })));
}
const tx = (latex, display = false) => `<span class="el-tex${display ? ' el-display' : ''}" data-tex="${esc(latex)}"></span>`;

// Warn (once) when a slide's text runs outside the frame or below the caption line (87% of the height).
function guard(name, frame) {
  const fr = frame.getBoundingClientRect();
  if (!fr.height) return false;
  for (const el of frame.querySelectorAll('.el-box, .deck-col, .el-legend')) {
    const r = el.getBoundingClientRect();
    const below = r.bottom - (fr.top + 0.87 * fr.height), right = r.right - fr.right, left = fr.left - r.left;
    if (below > 2 || right > 2 || left > 12) {
      console.warn(`[eletro] texto fora da área no slide "${name}": ${Math.round(below)}px abaixo, ${Math.round(right)}px à direita`);
      return 'over';
    }
  }
  return 'ok';
}

// Labels made by Eletro.tex carry a BackgroundRectangle in `.bg`: whenever the scene adds, fixes in frame or
// removes such a label (play() and the instant path both go through these), the backdrop goes in first, beneath it.
// A label fixed in frame (3D) gets its backdrop fixed once, beneath it; adding it to the scene again (play does)
// must not re-add the backdrop, or the backdrop would end up drawn over the label.
function withBackdrops(sc) {
  const bgs = (ms) => ms.flat().filter((m) => m && m.bg && !m.elFixed).map((m) => m.bg);
  const add = sc.add.bind(sc), remove = sc.remove.bind(sc);
  sc.add = (...ms) => { const b = bgs(ms); if (b.length) add(...b); return add(...ms); };
  sc.remove = (...ms) => { const b = ms.flat().filter((m) => m && m.bg).map((m) => m.bg); if (b.length) remove(...b); return remove(...ms); };
  if (sc.addFixedInFrameMobjects) {
    const fix = sc.addFixedInFrameMobjects.bind(sc);
    sc.addFixedInFrameMobjects = (...ms) => {
      const list = ms.flat(), b = bgs(list);
      for (const m of list) if (m) m.elFixed = true;
      if (b.length) fix(...b);
      // the HUD draws everything at renderOrder 0 with depth testing, so a backdrop and its label at the same depth
      // tie and either may win: draw backdrops first and let them never occlude
      for (const r of b) {
        r.getThreeObject().traverse((o) => {
          o.renderOrder = -1;
          for (const mat of [].concat(o.material || [])) mat.depthWrite = false;
        });
      }
      return fix(...list);
    };
  }
}

// `three: { phi, theta, distance }` makes the stage a 3D scene (web/manim.js); `spin` (radians per second)
// keeps the camera slowly turning round while the slide is on screen, so the 3D reads as 3D.
// `box: [left, width]` (percent of the frame) confines the scene to a strip of the frame, e.g. [0, 58] for a
// 3D figure beside a column of points: the camera then looks at the middle of that strip, and world units
// stay the same size (frameWidth is cut to match), so x runs over ±16·width/200.
// `legend: [{ key, tex, color(P), from, label }]` puts a clickable entry per field at `legendAt` ({ left|right,
// top } in %): clicking hides/shows the mobject build() returned under `key`. The choice survives steps.
function slide(name, { heading, html, build, steps, notes = '', three = null, spin = 0, box = null, legend = null,
  legendAt = { right: 4.2, top: 72 } }) {
  Deck.slide(name, {
    steps: steps.length,
    notes,
    mount(frame, ctx) {
      const where = box ? ` style="left:${box[0]}%;width:${box[1]}%;right:auto"` : '';
      const P = ctx.palette;
      const pos = Object.entries(legendAt).map(([k, v]) => `${k}:${v}%`).join(';');
      const leg = legend ? `<div class="el-legend" style="${pos}">${legend.map((l) => `
        <button class="el-leg reveal-in" data-from="${l.from || 1}" data-key="${l.key}" aria-pressed="true"
          style="color:${l.color(P)}">${tx(l.tex)}${l.label ? `<span class="el-leg-t">${esc(l.label)}</span>` : ''}</button>`).join('')}</div>` : '';
      frame.innerHTML = `<div class="deck-stage"${where}></div>
        <h2 class="deck-heading reveal-in in">${esc(heading)}</h2>
        ${html ? md(html(ctx)) : ''}${leg}`;
      const drawn = texify(frame);
      const scene = box ? { frameWidth: 16 * box[1] / 100, frameHeight: 9 } : {};
      const stage = Deck.manim(frame.querySelector('.deck-stage'), { build, steps, three, scene });
      withBackdrops(stage.scene);
      let spinning = false, warned = false;
      const hidden = new Set();
      const from = (key) => (legend.find((l) => l.key === key).from || 1);
      // hide what the legend switched off (after every step: a rebuild brings everything back)
      const apply = () => {
        if (!legend || !stage.objects) return;
        for (const key of hidden) { const m = stage.objects[key]; if (m) stage.scene.remove(m); }
        stage.scene.render();
      };
      for (const b of frame.querySelectorAll('.el-leg')) {
        b.addEventListener('click', () => {
          const key = b.dataset.key, m = stage.objects && stage.objects[key];
          const on = b.getAttribute('aria-pressed') !== 'true';
          b.setAttribute('aria-pressed', String(on));
          if (on) { hidden.delete(key); if (m && stage.step >= from(key)) stage.scene.add(m); } else hidden.add(key);
          apply();
          b.blur();
        });
      }
      return {
        enter(step, animate) {
          Deck.show(frame, step, animate);
          if (spin && !spinning) { stage.scene.beginAmbientCameraRotation(spin); spinning = true; }
          // the text grows with the steps: check it fits after every step (warn once)
          if (!warned) drawn.then(() => requestAnimationFrame(() => { if (!warned) warned = guard(name, frame) === 'over'; }));
          return Promise.resolve(stage.go(step, animate)).then(apply);
        },
        leave() { if (spinning) { stage.scene.stopAmbientCameraRotation(); spinning = false; } },
        freeze: stage.freeze,
        destroy: stage.dispose,
      };
    },
  });
}

// The title slide of a chapter deck.
function title({ chapter, title: t, subtitle, course = 'Eletromagnetismo I', ref = 'Griffiths, Eletrodinâmica, 3ª ed., cap.' }) {
  Deck.slide('title', {
    steps: 1,
    notes: `${course}: capítulo ${chapter}. Teclas: → avança, ← volta, S notas, O visão geral, T tema claro/escuro.`,
    mount(frame) {
      frame.innerHTML = `
        <div class="el-chapter reveal-in" data-from="1">Capítulo ${esc(chapter)}</div>
        <h1 class="deck-title reveal-in" data-from="1">${esc(t)}</h1>
        <p class="deck-subtitle reveal-in" data-from="1" style="--i:1">${esc(subtitle)}</p>
        <div class="deck-byline reveal-in" data-from="1" style="--i:2">${esc(course)}<span>${esc(ref)} ${esc(chapter)} · exercícios das listas da disciplina</span></div>`;
      return { enter: (step, animate) => Deck.show(frame, step, animate) };
    },
  });
}

// The outline: sections in the footer (with their topics) and a slide listing them one per click.
//   Eletro.outline([['3.1', 'A equação de Laplace', 'linha de baixo', [[topic, [slides], blurb], ...]], ...])
function outline(list) {
  Deck.sections(list.map(([num, name]) => [num, name]));
  Deck.topics(Object.fromEntries(list.map(([num, , , topics]) => [num, topics || []])));
  Deck.slide('outline', {
    steps: 1 + list.length,
    notes: 'Roteiro do capítulo: uma seção por clique.',
    mount(frame) {
      frame.innerHTML = `<h2 class="deck-heading reveal-in" data-from="1">Roteiro</h2>
        <div class="el-o-list">${list.map(([num, name, sub], i) => `
          <div class="el-o-row reveal-in" data-from="${i + 2}"><span class="el-o-num">${esc(num)}</span>${esc(name)}</div>
          ${sub ? `<div class="el-o-sub reveal-in" data-from="${i + 2}" style="--i:1">${esc(sub)}</div>` : ''}`).join('')}
        </div>`;
      return { enter: (step, animate) => Deck.show(frame, step, animate) };
    },
  });
}

const ex = (num, list) => `<span class="el-badge">Problema ${esc(num)}${list ? ` · Lista ${esc(list)}` : ''}</span>`;

// Numbered explanation / solution steps: [[from, html, until?], ...] -> <ol class="el-steps"> whose items appear
// on click `from` and, when `until` is given, leave after click `until` (to make room for the rest of a long
// derivation). A step takes no room before it appears. Write the qualitative reason and the derivation,
// formulas in $…$ (LaTeX).
// The second argument does the same per item number: Eletro.steps(list, { 1: 2 }) retires item 1 after click 2.
const steps = (list, retire = {}) => `<ol class="el-steps">${list.map(([from, html, until = retire[list.indexOf(list.find((s) => s[1] === html)) + 1]], i) => {
  const when = until ? `data-show="${Array.from({ length: until - from + 1 }, (_, k) => from + k).join(' ')}"` : `data-from="${from}"`;
  return `<li class="reveal-in" ${when} data-n="${i + 1}">${html}</li>`;
}).join('')}</ol>`;

window.Eletro = {
  slide, title, outline, ex, tx, texify, steps, md,
  pos: (P) => P.series[4],     // positive charge: red
  neg: (P) => P.series[2],     // negative charge: the accent blue
  gold: (P) => P.series[1],
  green: (P) => P.series[3],
  // Field lines with manim-web's StreamLines, from given start points. `stop(x, y)` marks where lines must
  // end (inside a conductor, at a negative charge): the field is zero there, so the line halts on arrival.
  streams(M, F, starts, { color, strokeWidth = 2.5, maxLen = 14, stop = null, box = [-8, 8, -4.5, 4.5],
    opacity = 1, step = 0.02, arrows = true } = {}) {
    const func = stop ? (x, y) => (stop(x, y) ? [0, 0] : F(x, y)) : F;
    return new M.StreamLines({ func, startPoints: starts, xRange: [box[0], box[1], 0.5], yRange: [box[2], box[3], 0.5],
      color, strokeWidth, stepSize: step, maxLineLength: maxLen, showArrows: arrows, opacity, minMagnitude: 0, noiseFactor: 0 });
  },
  // A 2D vector field: manim-web's ArrowVectorField on a grid over `box` ([x0, x1, y0, y1], spacing `step`).
  // Arrows have one length (normalized: they show direction) and their colour goes from faint to `color` with
  // the field's strength on a log scale, `ref` being the magnitude drawn at full colour (default: the median over
  // the grid). `stop(x, y)` hides arrows there (inside conductors, at charges): ArrowVectorField skips zero vectors.
  arrows(M, P, F, { box = [-7, 7, -3.2, 3.2], step = 0.6, color = P.accent, len = 0.42, stop = null, ref = null,
    strokeWidth = 3 } = {}) {
    const func = stop ? (x, y) => (stop(x, y) ? [0, 0] : F(x, y)) : F;
    let r = ref;
    if (!r) {                                      // median magnitude over the grid
      const m = [];
      for (let x = box[0]; x <= box[1] + 1e-9; x += step) for (let y = box[2]; y <= box[3] + 1e-9; y += step) {
        const [fx, fy] = func(x, y), v = Math.hypot(fx, fy); if (v > 0 && isFinite(v)) m.push(v);
      }
      m.sort((a, b) => a - b); r = m[Math.floor(m.length / 2)] || 1;
    }
    const faint = Eletro.mix(P.bg, color, 0.22);
    const shade = (mag) => Eletro.mix(faint, color, Math.max(0, Math.min(1, 0.55 + 0.45 * Math.log10(mag / r))));
    return new M.ArrowVectorField({ func, xRange: [box[0], box[1], step], yRange: [box[2], box[3], step],
      normalizeArrows: true, lengthScale: len, color: shade, strokeWidth, tipLength: 0.13 });
  },
  // A vector field in all of space, for 3D scenes: an Arrow3D at every point of a grid over `box`
  // ([x0, x1, y0, y1, z0, z1], spacing `step`), each arrow centred on its point, all of length `len` (they show
  // direction), coloured faint → `color` by the strength on a log scale (`ref` = magnitude at full colour,
  // default the median). F(x, y, z) -> [Fx, Fy, Fz]; `stop(x, y, z)` leaves points out (inside matter, at
  // sources). Keep it to a few hundred arrows (step ≈ 0.7–1 over a box of ±3).
  field3D(M, P, F, { box = [-3, 3, -3, 3, -3, 3], step = 0.8, color = P.accent, len = 0.45, stop = null, ref = null,
    radius = 0.02 } = {}) {
    const pts = [];
    for (let x = box[0]; x <= box[1] + 1e-9; x += step) for (let y = box[2]; y <= box[3] + 1e-9; y += step) {
      for (let z = box[4]; z <= box[5] + 1e-9; z += step) {
        if (stop && stop(x, y, z)) continue;
        const v = F(x, y, z), m = Math.hypot(v[0], v[1], v[2]);
        if (m > 1e-12 && isFinite(m)) pts.push([x, y, z, v, m]);
      }
    }
    let r = ref;
    if (!r) { const s = pts.map((p) => p[4]).sort((a, b) => a - b); r = s[Math.floor(s.length / 2)] || 1; }
    const faint = Eletro.mix(P.bg, color, 0.25);
    const group = new M.Group();
    for (const [x, y, z, v, m] of pts) {
      const d = v.map((c) => c / m * len / 2);
      group.add(new M.Arrow3D({ start: [x - d[0], y - d[1], z - d[2]], end: [x + d[0], y + d[1], z + d[2]],
        color: Eletro.mix(faint, color, Math.max(0, Math.min(1, 0.55 + 0.45 * Math.log10(m / r)))),
        shaftRadius: radius, tipRadius: radius * 2.8, tipLength: len * 0.32, radialSegments: 8 }));
    }
    return group;
  },
  // Bring a 3D solid in (or out) at its own opacity: FadeIn would leave it opaque.
  solidIn(M, m, opacity = 1, duration = 1) {
    return new M.UpdateFromAlphaFunc(m, (o, a) => { o.opacity = opacity * a; }, { duration });
  },
  // Turn a figure drawn in the xy plane into the vertical plane through the z axis at azimuth `az`
  // (its y becomes z). (x, y) -> (x cos az, x sin az, y). A second rotate() composes in the mobject's own
  // frame, so the turn about z comes first and the tilt about x second (checked: (1, 2) at 90° -> (0, 1, 2)).
  vertical(m, az = 0) {
    if (az) m.rotate(az, { axis: [0, 0, 1], aboutPoint: [0, 0, 0] });
    m.rotate(Math.PI / 2, { axis: [1, 0, 0], aboutPoint: [0, 0, 0] });
    return m;
  },
  // labels and equations that stay put on screen while a 3D camera turns
  hud(scene, ...mobjects) { scene.addFixedInFrameMobjects(...mobjects.flat()); },
  // A camera move as a step: animated going forward, set at once on the instant path (jump-safe). Angles in
  // degrees. Set the starting camera in build() too, since going back rebuilds without resetting it.
  cam(scene, fast, phi, theta, distance, duration = 2) {
    const d = Math.PI / 180;
    if (fast) { scene.setCameraOrientation(phi * d, theta * d, distance); return Promise.resolve(); }
    return scene.moveCamera({ phi: phi * d, theta: theta * d, distance, duration });
  },
  DEG: Math.PI / 180,
  // field of point charges [{x, y, q}] in 2D (1/r^2, as for a cut through 3D)
  pointField(charges) {
    return (x, y) => {
      let fx = 0, fy = 0;
      for (const c of charges) {
        const dx = x - c.x, dy = y - c.y, r2 = dx * dx + dy * dy + 1e-9, r3 = r2 * Math.sqrt(r2);
        fx += c.q * dx / r3; fy += c.q * dy / r3;
      }
      return [fx, fy];
    };
  },
  // field of point charges [{x, y, z, q}] in 3D
  pointField3D(charges) {
    return (x, y, z) => {
      let fx = 0, fy = 0, fz = 0;
      for (const c of charges) {
        const dx = x - c.x, dy = y - c.y, dz = z - c.z, r2 = dx * dx + dy * dy + dz * dz + 1e-9, r3 = r2 * Math.sqrt(r2);
        fx += c.q * dx / r3; fy += c.q * dy / r3; fz += c.q * dz / r3;
      }
      return [fx, fy, fz];
    };
  },
  // start points on a small circle around (x, y)
  ring(x, y, r, n, phase = 0) {
    return Array.from({ length: n }, (_, k) => [x + r * Math.cos(phase + 2 * Math.PI * k / n), y + r * Math.sin(phase + 2 * Math.PI * k / n)]);
  },
  // linear colour blend between two #rrggbb colours
  mix(a, b, t) {
    const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
    const [A, B] = [h(a), h(b)];
    return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, t))).toString(16).padStart(2, '0')).join('');
  },
  // A point charge: a filled disc with its sign drawn as lines, one VGroup. (A MathTex inside a VGroup loses
  // its position, because it renders asynchronously; put labels in the scene as their own mobjects.)
  // `dashed: true` draws an image charge: an outline only.
  charge(M, P, at, sign = 1, { r = 0.2, dashed = false } = {}) {
    // built at the origin and moved as a whole: DashedVMobject dashes its source's untransformed points
    const c = sign > 0 ? P.series[4] : P.series[2];
    const s = r * 0.55, ink = dashed ? c : P.bg;
    const disc = dashed
      ? new M.DashedVMobject({ vmobject: new M.Circle({ radius: r, color: c, strokeWidth: 3 }), numDashes: 10, color: c, strokeWidth: 3 })
      : new M.Circle({ radius: r, color: c, strokeWidth: 0 }).setFill(c, 1);
    const g = new M.VGroup(disc, new M.Line({ start: [-s, 0, 0], end: [s, 0, 0], color: ink, strokeWidth: 3 }));
    if (sign > 0) g.add(new M.Line({ start: [0, -s, 0], end: [0, s, 0], color: ink, strokeWidth: 3 }));
    return g.moveTo([at[0], at[1], 0]);
  },
  // A label in maths at a point (its own mobject, see charge()). It carries a BackgroundRectangle in the slide's
  // background colour (`.bg`), which follows the label's size as it renders; Eletro.slide's scene adds/removes it
  // together with the label (also as a fixed-in-frame label in 3D), so a label never sits unreadable on top of
  // curves, arrows or surfaces. `bg: false` for a bare label.
  tex(M, latex, at, color, fontSize = 34, { bg = true } = {}) {
    const m = new M.MathTex({ latex, color, fontSize }).moveTo([at[0], at[1], 0]);
    if (bg) m.bg = new M.BackgroundRectangle(m, { color: window.Deck.palette.bg, fillOpacity: 1, buff: 0.08, strokeWidth: 0 });
    return m;
  },
};
}
