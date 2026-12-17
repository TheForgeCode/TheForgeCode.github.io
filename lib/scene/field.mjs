/**
 * Original parametric line field. All coordinates are CSS-pixel independent.
 * The same function is used by the browser canvas and the static preview test.
 */
export function fieldPoint(u, v, t, pointerX, pointerY, influence, aspect) {
  // A woven surface of parallel trajectories, gently pulled into two ridges.
  const x = u * 1.32 - .13;
  const a = Math.PI * 2;
  const envelope = Math.exp(-Math.pow((x - .76) / .48, 2));
  const shoulder = Math.exp(-Math.pow((x - .98) / .29, 2));
  const phase = t * .16;
  const wave = Math.sin(x * 4.3 + v * 2.7 + phase) * .18
    + Math.sin(x * 8.7 - v * 3.9 - phase * .7) * .058;
  const fold = Math.tanh((v - .55) * 3.4 + Math.sin(x * 4.9 + phase * .65) * .52) * .17;
  let y = .15 + v * .85 + wave * envelope + fold * shoulder - x * .25;
  let xx = x + envelope * Math.sin(v * a * .8 + x * 2.3) * .048;
  // Local physical-like distortion in screen space, not global rotation.
  const dx = (xx - pointerX) * aspect;
  const dy = y - pointerY;
  const d2 = dx * dx + dy * dy;
  const push = Math.exp(-d2 / .055) * influence;
  xx += dx * push * .58 / aspect;
  y += dy * push * .90;
  return [xx, y];
}

export function fieldPaths({ width, height, time = 0, pointerX = .76, pointerY = .5, influence = 0 }) {
  const aspect = width / Math.max(1, height);
  const count = width < 700 ? 42 : 63;
  const steps = Math.max(140, Math.ceil(width / 5));
  return Array.from({ length: count }, (_, i) => {
    const v = i / (count - 1) * 1.38 - .19;
    return {
      accent: i % 11 === 6,
      strong: i % 5 === 0,
      points: Array.from({ length: steps + 1 }, (_, j) => {
        const p = fieldPoint(j / steps, v, time, pointerX, pointerY, influence, aspect);
        return [p[0] * width, p[1] * height];
      }),
    };
  });
}
