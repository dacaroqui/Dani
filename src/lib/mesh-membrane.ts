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

export type MeshNode = {
  x: number;
  y: number;
  phase: number;
  hue: number;
};

export type MeshGraph = {
  nodes: MeshNode[];
  edges: [number, number][];
  cols: number;
  rows: number;
};

/** Triangular lattice in 0..1 space. Odd rows are offset to form clean triangles. */
export function buildTriMesh(cols: number, rows: number): MeshGraph {
  const nodes: MeshNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = (c + (r % 2) * 0.5) / Math.max(1, cols - 0.5);
      const y = rows <= 1 ? 0.5 : r / (rows - 1);
      nodes.push({
        x,
        y,
        phase: ((c * 17 + r * 31) % 100) / 100,
        hue: (c + r) % 5,
      });
    }
  }
  const edges: [number, number][] = [];
  const idx = (c: number, r: number) => r * cols + c;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = idx(c, r);
      if (c + 1 < cols) edges.push([i, idx(c + 1, r)]);
      if (r + 1 < rows) {
        edges.push([i, idx(c, r + 1)]);
        const diag = r % 2 === 0 ? c - 1 : c + 1;
        if (diag >= 0 && diag < cols) edges.push([i, idx(diag, r + 1)]);
      }
    }
  }
  return { nodes, edges, cols, rows };
}

export function nodeDrift(t: number, phase: number, amp: number) {
  return {
    dx: Math.sin(t * 0.35 + phase * Math.PI * 2) * amp,
    dy: Math.cos(t * 0.28 + phase * Math.PI * 2 * 1.3) * amp,
  };
}

export function cursorPush(
  nx: number,
  ny: number,
  cx: number,
  cy: number,
  radius: number,
  strength: number,
) {
  const dx = nx - cx;
  const dy = ny - cy;
  const d = Math.hypot(dx, dy);
  const w = gauss(d, radius);
  if (d < 1e-6) return { dx: 0, dy: 0, w };
  return { dx: (dx / d) * w * strength, dy: (dy / d) * w * strength, w };
}
