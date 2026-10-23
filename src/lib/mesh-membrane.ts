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

/**
 * Constelación ultra-escasa: 15 nodos con mucho aire entre ellos y
 * solo aristas a vecinos inmediatos. Sin caras rellenas.
 */
export function buildSparseMesh(): MeshGraph {
  const cols = 5;
  const rows = 3;
  const nodes: MeshNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const jitter = ((c * 13 + r * 29) % 7) / 220;
      nodes.push({
        x: 0.1 + (c / Math.max(1, cols - 1)) * 0.8 + (r % 2 ? 0.03 : -0.02) + jitter,
        y: 0.14 + (r / Math.max(1, rows - 1)) * 0.7 + jitter * 0.6,
        phase: ((c * 17 + r * 31) % 100) / 100,
        hue: (c + r) % 5,
      });
    }
  }
  const edges: [number, number][] = [];
  const idx = (c: number, r: number) => r * cols + c;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (c + 1 < cols && (c + r) % 2 === 0) edges.push([idx(c, r), idx(c + 1, r)]);
      if (r + 1 < rows && (c + r) % 2 === 1) edges.push([idx(c, r), idx(c, r + 1)]);
    }
  }
  return { nodes, edges, cols, rows };
}

/**
 * Constelación para la banda verde de Cómo trabajo: 14 nodos con aire,
 * sesgados a la derecha y abajo para no tapar el titular.
 */
export function buildFieldMesh(): MeshGraph {
  const spots: Array<{ x: number; y: number; hue: number }> = [
    { x: 0.44, y: 0.18, hue: 0 },
    { x: 0.62, y: 0.14, hue: 1 },
    { x: 0.80, y: 0.22, hue: 0 },
    { x: 0.38, y: 0.40, hue: 2 },
    { x: 0.56, y: 0.36, hue: 1 },
    { x: 0.74, y: 0.44, hue: 0 },
    { x: 0.90, y: 0.38, hue: 3 },
    { x: 0.32, y: 0.64, hue: 1 },
    { x: 0.50, y: 0.58, hue: 0 },
    { x: 0.68, y: 0.70, hue: 2 },
    { x: 0.86, y: 0.62, hue: 1 },
    { x: 0.46, y: 0.82, hue: 3 },
    { x: 0.72, y: 0.88, hue: 0 },
    { x: 0.92, y: 0.80, hue: 2 },
  ];
  const nodes: MeshNode[] = spots.map((s, i) => ({
    x: s.x,
    y: s.y,
    phase: ((i * 19) % 100) / 100,
    hue: s.hue,
  }));
  const edges: [number, number][] = [
    [0, 1],
    [1, 2],
    [0, 4],
    [1, 4],
    [2, 5],
    [4, 5],
    [5, 6],
    [3, 4],
    [3, 7],
    [4, 8],
    [5, 9],
    [6, 10],
    [7, 8],
    [8, 9],
    [9, 10],
    [8, 11],
    [9, 12],
    [10, 13],
    [11, 12],
    [12, 13],
  ];
  return { nodes, edges, cols: 5, rows: 3 };
}

/** Pocos nodos arriba, para cabeceras de páginas limpias. */
export function buildEdgeMesh(): MeshGraph {
  const nodes: MeshNode[] = [];
  for (let i = 0; i < 7; i++) {
    nodes.push({
      x: 0.08 + (i / 6) * 0.84,
      y: 0.1 + ((i % 3) * 0.07),
      phase: (i * 19) / 100,
      hue: i % 5,
    });
  }
  const edges: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 4],
    [4, 5],
    [5, 6],
    [1, 3],
    [3, 5],
  ];
  return { nodes, edges, cols: 7, rows: 1 };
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
