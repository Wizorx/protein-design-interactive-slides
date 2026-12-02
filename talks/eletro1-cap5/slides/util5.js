// Helpers shared by the chapter 5 slides (loaded before them): real-surface wires and arrows, and the
// magnetic fields of straight segments and polygons from Biot–Savart (in units of μ0 I / 4π).
{
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => Math.hypot(a[0], a[1], a[2]);

// B at p of a straight segment a→b carrying I (units μ0I/4π): (sin θ2 − sin θ1)/s along û × ŝ, with θ measured
// from the perpendicular s dropped from p onto the line (Griffiths eq. 5.37). Checked: a = (0,0,−1),
// b = (0,0,1), p = (1,0,0) gives √2 ŷ.
function segB(a, b, p) {
  const L = norm(sub(b, a)), u = sub(b, a).map((c) => c / L), w = sub(p, a), t = dot(w, u);
  const d = [w[0] - t * u[0], w[1] - t * u[1], w[2] - t * u[2]], s = norm(d);
  if (s < 1e-6) return [0, 0, 0];
  const l1 = -t, l2 = L - t;
  const m = (l2 / Math.hypot(s, l2) - l1 / Math.hypot(s, l1)) / s;
  const dir = cross(u, d.map((c) => c / s));
  return dir.map((c) => c * m);
}
// distance from p to the segment a→b
function segDist(a, b, p) {
  const ab = sub(b, a), t = Math.max(0, Math.min(1, dot(sub(p, a), ab) / dot(ab, ab)));
  return norm(sub(p, [a[0] + t * ab[0], a[1] + t * ab[1], a[2] + t * ab[2]]));
}
// a closed polygon of points [p0, p1, …, p0]: its B and the distance to it
const polyB = (pts) => (x, y, z) => {
  const B = [0, 0, 0];
  for (let k = 0; k + 1 < pts.length; k++) { const b = segB(pts[k], pts[k + 1], [x, y, z]); B[0] += b[0]; B[1] += b[1]; B[2] += b[2]; }
  return B;
};
const polyDist = (pts) => (x, y, z) => {
  let d = Infinity;
  for (let k = 0; k + 1 < pts.length; k++) d = Math.min(d, segDist(pts[k], pts[k + 1], [x, y, z]));
  return d;
};

window.E5 = {
  segB, segDist, polyB, polyDist, cross, norm,
  // A wire (or a thick conductor) along z: an M.Cylinder (built along y by three.js, so turned upright).
  wireZ(M, { radius = 0.06, height = 5, color, opacity = 1, center = [0, 0, 0] }) {
    const c = new M.Cylinder({ radius, height, color, opacity, radialSegments: 40 });
    c.rotate(Math.PI / 2, { axis: [1, 0, 0] });
    c.moveTo(center);
    return c;
  },
  // A key label fixed on screen (Eletro.hud) in empty space beside a 3D figure: no backdrop. (In 3D scenes the
  // backdrop of a label shown in a later step was drawn over it, leaving the label faint.)
  lab(M, latex, at, color, size = 32) { return Eletro.tex(M, latex, at, color, size, { bg: false }); },
  // an arrow from `at` along `vec` (a vector drawn at its point of application)
  arrow(M, at, vec, color, r = 0.035) {
    return new M.Arrow3D({ start: at, end: [at[0] + vec[0], at[1] + vec[1], at[2] + vec[2]], color,
      shaftRadius: r, tipRadius: r * 2.8, tipLength: Math.min(0.28, 0.35 * norm(vec)) });
  },
  // points of a circle of radius r about the z axis at height z (closed: first = last)
  ring(r, z = 0, n = 64, cx = 0, cy = 0) {
    return Array.from({ length: n + 1 }, (_, k) => [cx + r * Math.cos(2 * Math.PI * k / n), cy + r * Math.sin(2 * Math.PI * k / n), z]);
  },
  // azimuthal field of a long straight wire along z, ∝ 1/s outside radius R and ∝ s inside (R = 0: thin wire)
  wireB(R = 0) {
    return (x, y) => {
      const s = Math.hypot(x, y); if (s < 1e-6) return [0, 0, 0];
      const m = s < R ? s / (R * R) : 1 / s;
      return [-y / s * m, x / s * m, 0];
    };
  },
};
}
