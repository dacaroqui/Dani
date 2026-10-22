/** Field + membrane helpers for the site-wide triangular mesh. */

export function gauss(d: number, sigma: number) {
  const s = sigma || 1;
  return Math.exp(-(d * d) / (2 * s * s));
}

export function smoothstep(a: number, b: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a || 1)));
  return t * t * (3 - 2 * t);
}

/** Attack/release envelope from cursor speed. Slow decay = lingering tension. */
export function followActivity(prev: number, speed: number, dt: number) {
  const target = smoothstep(0.0015, 0.045, speed);
  const k = target > prev ? 3.6 : 0.55;
  return prev + (target - prev) * (1 - Math.exp(-k * dt));
}

export function assignCluster(
  cols: number,
  rows: number,
  ci: number,
  ri: number,
  incomplete: boolean,
): number[] {
  const at = (c: number, r: number) => {
    const cc = Math.max(0, Math.min(cols - 1, c));
    const rr = Math.max(0, Math.min(rows - 1, r));
    return rr * cols + cc;
  };
  // Compact local set: poles, equator, front/back — a 2-cell neighborhood.
  const full = [
    at(ci + 1, ri),
    at(ci - 1, ri),
    at(ci, ri - 1),
    at(ci, ri + 1),
    at(ci, ri),
    at(ci + 1, ri + 1),
  ];
  if (incomplete) return [full[0]!, full[1]!, full[2]!, full[3]!];
  const uniq: number[] = [];
  for (const i of full) {
    if (!uniq.includes(i)) uniq.push(i);
  }
  return uniq;
}
