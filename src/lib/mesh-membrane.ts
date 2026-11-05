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

export type MeshBokeh = {
  x: number;
  y: number;
  r: number;
  phase: number;
  hue: number;
};

export type MeshGraph = {
  nodes: MeshNode[];
  edges: [number, number][];
  triangles: [number, number, number][];
  bokeh: MeshBokeh[];
  cols: number;
  rows: number;
};

/** Aristas únicas de triángulos cerrados [a,b] [b,c] [c,a]. */
export function edgesFromTriangles(
  triangles: Array<[number, number, number]>,
  nodeCount: number,
): [number, number][] {
  const seen = new Set<string>();
  const edges: [number, number][] = [];
  const add = (a: number, b: number) => {
    if (a === b || a < 0 || b < 0 || a >= nodeCount || b >= nodeCount) return;
    const i = Math.min(a, b);
    const j = Math.max(a, b);
    const key = `${i}-${j}`;
    if (seen.has(key)) return;
    seen.add(key);
    edges.push([i, j]);
  };
  for (const [a, b, c] of triangles) {
    add(a, b);
    add(b, c);
    add(c, a);
  }
  return edges;
}

function constellation(
  spots: Array<{ x: number; y: number; hue?: number }>,
  triangles: Array<[number, number, number]>,
  bokehSpots: Array<{ x: number; y: number; r: number; hue?: number }>,
  cols: number,
  rows: number,
): MeshGraph {
  const nodes: MeshNode[] = spots.map((s, i) => ({
    x: s.x,
    y: s.y,
    phase: ((i * 19) % 100) / 100,
    hue: s.hue ?? i % 5,
  }));
  return {
    nodes,
    edges: edgesFromTriangles(triangles, nodes.length),
    triangles,
    bokeh: bokehSpots.map((b, i) => ({
      x: b.x,
      y: b.y,
      r: b.r,
      phase: ((i * 23) % 100) / 100,
      hue: b.hue ?? i % 2,
    })),
    cols,
    rows,
  };
}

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
  return { nodes, edges, triangles: [], bokeh: [], cols, rows };
}

/**
 * Ola triangulada tipo `ref_malla_liviana`: 22 nodos, triángulos
 * cerrados (nunca cajas a 90°) y bokeh suelto. Aire a la izquierda
 * para el titular; la constelación vive a la derecha y abajo.
 */
export function buildSparseMesh(): MeshGraph {
  return constellation(
    [
      { x: 0.40, y: 0.30, hue: 0 },
      { x: 0.52, y: 0.18, hue: 1 },
      { x: 0.64, y: 0.28, hue: 0 },
      { x: 0.76, y: 0.16, hue: 2 },
      { x: 0.87, y: 0.26, hue: 1 },
      { x: 0.97, y: 0.20, hue: 0 },
      { x: 0.34, y: 0.48, hue: 2 },
      { x: 0.47, y: 0.40, hue: 1 },
      { x: 0.59, y: 0.52, hue: 0 },
      { x: 0.71, y: 0.38, hue: 3 },
      { x: 0.83, y: 0.48, hue: 1 },
      { x: 0.95, y: 0.42, hue: 2 },
      { x: 0.30, y: 0.70, hue: 1 },
      { x: 0.43, y: 0.62, hue: 0 },
      { x: 0.55, y: 0.76, hue: 2 },
      { x: 0.68, y: 0.64, hue: 1 },
      { x: 0.80, y: 0.78, hue: 0 },
      { x: 0.92, y: 0.66, hue: 3 },
      { x: 0.38, y: 0.88, hue: 0 },
      { x: 0.62, y: 0.90, hue: 2 },
      { x: 0.86, y: 0.92, hue: 1 },
      { x: 0.98, y: 0.82, hue: 0 },
    ],
    [
      [0, 1, 7],
      [1, 2, 7],
      [2, 7, 8],
      [2, 3, 9],
      [2, 8, 9],
      [3, 4, 9],
      [4, 9, 10],
      [4, 5, 10],
      [5, 10, 11],
      [0, 6, 7],
      [6, 7, 13],
      [7, 8, 13],
      [8, 13, 14],
      [8, 9, 15],
      [8, 14, 15],
      [9, 10, 15],
      [10, 15, 16],
      [10, 11, 17],
      [11, 16, 17],
      [6, 12, 13],
      [12, 13, 18],
      [13, 14, 18],
      [14, 18, 19],
      [14, 15, 19],
      [15, 16, 19],
      [16, 19, 20],
      [16, 17, 21],
      [17, 20, 21],
    ],
    [
      { x: 0.49, y: 0.30, r: 6.2, hue: 0 },
      { x: 0.70, y: 0.26, r: 5.1, hue: 1 },
      { x: 0.88, y: 0.36, r: 7.4, hue: 0 },
      { x: 0.41, y: 0.54, r: 4.8, hue: 1 },
      { x: 0.63, y: 0.46, r: 6.8, hue: 0 },
      { x: 0.78, y: 0.58, r: 5.6, hue: 1 },
      { x: 0.36, y: 0.78, r: 7.8, hue: 0 },
      { x: 0.58, y: 0.68, r: 5.0, hue: 1 },
      { x: 0.74, y: 0.84, r: 6.4, hue: 0 },
      { x: 0.91, y: 0.78, r: 4.6, hue: 1 },
    ],
    6,
    4,
  );
}

/**
 * Misma ola triangulada sobre el verde de Cómo trabajo: sesgada a la
 * derecha para no tapar el titular, con bokeh lavanda suelto.
 */
export function buildFieldMesh(): MeshGraph {
  return constellation(
    [
      { x: 0.46, y: 0.16, hue: 0 },
      { x: 0.58, y: 0.10, hue: 1 },
      { x: 0.70, y: 0.20, hue: 0 },
      { x: 0.82, y: 0.12, hue: 2 },
      { x: 0.93, y: 0.22, hue: 1 },
      { x: 0.40, y: 0.36, hue: 2 },
      { x: 0.54, y: 0.30, hue: 1 },
      { x: 0.66, y: 0.40, hue: 0 },
      { x: 0.78, y: 0.32, hue: 3 },
      { x: 0.90, y: 0.40, hue: 1 },
      { x: 0.38, y: 0.56, hue: 1 },
      { x: 0.52, y: 0.50, hue: 0 },
      { x: 0.64, y: 0.60, hue: 2 },
      { x: 0.76, y: 0.52, hue: 1 },
      { x: 0.88, y: 0.62, hue: 0 },
      { x: 0.36, y: 0.76, hue: 0 },
      { x: 0.50, y: 0.70, hue: 2 },
      { x: 0.62, y: 0.82, hue: 1 },
      { x: 0.74, y: 0.72, hue: 0 },
      { x: 0.86, y: 0.84, hue: 3 },
      { x: 0.48, y: 0.90, hue: 1 },
      { x: 0.80, y: 0.92, hue: 0 },
    ],
    [
      [0, 1, 6],
      [1, 2, 6],
      [2, 6, 7],
      [2, 3, 8],
      [2, 7, 8],
      [3, 4, 8],
      [4, 8, 9],
      [0, 5, 6],
      [5, 6, 11],
      [6, 7, 11],
      [7, 11, 12],
      [7, 8, 13],
      [7, 12, 13],
      [8, 9, 13],
      [9, 13, 14],
      [5, 10, 11],
      [10, 11, 16],
      [11, 12, 16],
      [12, 16, 17],
      [12, 13, 18],
      [12, 17, 18],
      [13, 14, 18],
      [14, 18, 19],
      [10, 15, 16],
      [15, 16, 20],
      [16, 17, 20],
      [17, 18, 21],
      [18, 19, 21],
    ],
    [
      { x: 0.56, y: 0.20, r: 6.6, hue: 0 },
      { x: 0.78, y: 0.22, r: 5.2, hue: 1 },
      { x: 0.48, y: 0.42, r: 7.2, hue: 0 },
      { x: 0.70, y: 0.36, r: 4.8, hue: 1 },
      { x: 0.86, y: 0.50, r: 6.0, hue: 0 },
      { x: 0.44, y: 0.64, r: 5.4, hue: 1 },
      { x: 0.60, y: 0.58, r: 7.6, hue: 0 },
      { x: 0.76, y: 0.70, r: 5.0, hue: 1 },
      { x: 0.52, y: 0.82, r: 6.8, hue: 0 },
      { x: 0.84, y: 0.88, r: 4.7, hue: 1 },
    ],
    5,
    5,
  );
}

/**
 * Constelación de cabecera (papel bajo el banner modular): ola a la
 * derecha del titular, sin bajar al tablero de juego.
 */
export function buildEdgeMesh(): MeshGraph {
  return constellation(
    [
      { x: 0.42, y: 0.22, hue: 0 },
      { x: 0.54, y: 0.16, hue: 1 },
      { x: 0.66, y: 0.24, hue: 0 },
      { x: 0.78, y: 0.15, hue: 2 },
      { x: 0.88, y: 0.23, hue: 1 },
      { x: 0.97, y: 0.18, hue: 0 },
      { x: 0.38, y: 0.34, hue: 2 },
      { x: 0.50, y: 0.30, hue: 1 },
      { x: 0.62, y: 0.38, hue: 0 },
      { x: 0.74, y: 0.29, hue: 3 },
      { x: 0.85, y: 0.36, hue: 1 },
      { x: 0.935, y: 0.33, hue: 2 },
      { x: 0.44, y: 0.46, hue: 1 },
      { x: 0.58, y: 0.50, hue: 0 },
      { x: 0.70, y: 0.44, hue: 2 },
      { x: 0.82, y: 0.50, hue: 1 },
      { x: 0.905, y: 0.445, hue: 0 },
      { x: 0.64, y: 0.58, hue: 3 },
      { x: 0.86, y: 0.60, hue: 0 },
      { x: 0.98, y: 0.54, hue: 1 },
    ],
    [
      [0, 1, 7],
      [1, 2, 7],
      [2, 7, 8],
      [2, 3, 9],
      [2, 8, 9],
      [3, 4, 9],
      [4, 9, 10],
      [4, 5, 10],
      [5, 10, 11],
      [0, 6, 7],
      [6, 7, 12],
      [7, 8, 12],
      [8, 12, 13],
      [8, 9, 14],
      [8, 13, 14],
      [9, 10, 14],
      [10, 14, 15],
      [10, 11, 16],
      [11, 15, 16],
      [13, 14, 17],
      [14, 15, 17],
      [15, 16, 18],
      [15, 17, 18],
      [16, 18, 19],
    ],
    [
      { x: 0.52, y: 0.24, r: 5.8, hue: 0 },
      { x: 0.72, y: 0.20, r: 6.4, hue: 1 },
      { x: 0.90, y: 0.28, r: 4.9, hue: 0 },
      { x: 0.46, y: 0.38, r: 7.0, hue: 1 },
      { x: 0.68, y: 0.34, r: 5.3, hue: 0 },
      { x: 0.84, y: 0.42, r: 6.1, hue: 1 },
      { x: 0.56, y: 0.48, r: 4.6, hue: 0 },
      { x: 0.76, y: 0.52, r: 7.4, hue: 1 },
      { x: 0.92, y: 0.50, r: 5.5, hue: 0 },
    ],
    6,
    4,
  );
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

export const LINK_DIST = 110;
export const CURSOR_LINK = 185;
export const CURSOR_BOOST = 165;
export const CURSOR_PUSH_R = 130;

export type LiveParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  r: number;
  alpha: number;
  hue: number;
  bokeh: boolean;
  bokehR: number;
};

export type SwarmMouse = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  active: boolean;
  pulse: number;
};

export function swarmCount(width: number) {
  return width < 768 ? { dots: 70, bokeh: 12 } : { dots: 150, bokeh: 18 };
}

export function createSwarm(
  width: number,
  height: number,
  rng: () => number = Math.random,
): LiveParticle[] {
  const { dots, bokeh } = swarmCount(width);
  const w = Math.max(1, width);
  const h = Math.max(1, height);
  const out: LiveParticle[] = [];
  for (let i = 0; i < dots + bokeh; i++) {
    const isBokeh = i >= dots;
    const angle = rng() * Math.PI * 2;
    const speed = 0.35 + rng() * 0.3;
    out.push({
      x: rng() * w,
      y: rng() * h,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      baseVx: Math.cos(angle) * speed,
      baseVy: Math.sin(angle) * speed,
      r: 2 + rng() * 1.2,
      alpha: 0.78 + rng() * 0.17,
      hue: i % 4,
      bokeh: isBokeh,
      bokehR: 8 + rng() * 6,
    });
  }
  return out;
}

export function stepSwarm(
  particles: LiveParticle[],
  width: number,
  height: number,
  mouse: SwarmMouse,
) {
  const w = Math.max(1, width);
  const h = Math.max(1, height);
  for (const p of particles) {
    if (mouse.active) {
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const d = Math.hypot(dx, dy);
      if (d < CURSOR_PUSH_R && d > 1e-3) {
        const force = (1 - d / CURSOR_PUSH_R) * 0.18;
        p.vx += (-dy / d) * force * 0.35 + (dx / d) * force + mouse.vx * 0.06;
        p.vy += (dx / d) * force * 0.35 + (dy / d) * force + mouse.vy * 0.06;
      }
      if (mouse.pulse > 0 && d < 220 && d > 1e-3) {
        p.vx += (dx / d) * mouse.pulse * 1.8;
        p.vy += (dy / d) * mouse.pulse * 1.8;
      }
    }
    p.vx += (p.baseVx - p.vx) * 0.04;
    p.vy += (p.baseVy - p.vy) * 0.04;
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) {
      p.x = 0;
      p.vx = Math.abs(p.vx);
      p.baseVx = Math.abs(p.baseVx);
    } else if (p.x > w) {
      p.x = w;
      p.vx = -Math.abs(p.vx);
      p.baseVx = -Math.abs(p.baseVx);
    }
    if (p.y < 0) {
      p.y = 0;
      p.vy = Math.abs(p.vy);
      p.baseVy = Math.abs(p.baseVy);
    } else if (p.y > h) {
      p.y = h;
      p.vy = -Math.abs(p.vy);
      p.baseVy = -Math.abs(p.baseVy);
    }
  }
  if (mouse.pulse > 0) mouse.pulse *= 0.88;
}

export function nearbyPairs(
  particles: LiveParticle[],
  maxDist: number,
): Array<[number, number, number]> {
  const pairs: Array<[number, number, number]> = [];
  for (let i = 0; i < particles.length; i++) {
    const a = particles[i];
    if (!a || a.bokeh) continue;
    for (let j = i + 1; j < particles.length; j++) {
      const b = particles[j];
      if (!b || b.bokeh) continue;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < maxDist) pairs.push([i, j, d]);
    }
  }
  return pairs;
}

export type MeshSurface = "paper" | "lavender" | "mint" | "green" | "field";

export type MeshRect = { left: number; right: number; top: number; bottom: number };

/** True when the segment touches the rectangle, including a corner clip. */
export function segmentHitsRect(x1: number, y1: number, x2: number, y2: number, rect: MeshRect): boolean {
  const inside = (x: number, y: number) =>
    x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  if (inside(x1, y1) || inside(x2, y2)) return true;
  if (
    Math.max(x1, x2) < rect.left ||
    Math.min(x1, x2) > rect.right ||
    Math.max(y1, y2) < rect.top ||
    Math.min(y1, y2) > rect.bottom
  ) {
    return false;
  }
  return (
    segmentsCross(x1, y1, x2, y2, rect.left, rect.top, rect.right, rect.top) ||
    segmentsCross(x1, y1, x2, y2, rect.right, rect.top, rect.right, rect.bottom) ||
    segmentsCross(x1, y1, x2, y2, rect.left, rect.bottom, rect.right, rect.bottom) ||
    segmentsCross(x1, y1, x2, y2, rect.left, rect.top, rect.left, rect.bottom)
  );
}

/** True when a disk overlaps the rectangle. A center inside the rect counts. */
export function diskHitsRect(x: number, y: number, rad: number, rect: MeshRect): boolean {
  const cx = Math.max(rect.left, Math.min(x, rect.right));
  const cy = Math.max(rect.top, Math.min(y, rect.bottom));
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= rad * rad;
}

function segmentsCross(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
): boolean {
  const d1 = cross(cx, cy, dx, dy, ax, ay);
  const d2 = cross(cx, cy, dx, dy, bx, by);
  const d3 = cross(ax, ay, bx, by, cx, cy);
  const d4 = cross(ax, ay, bx, by, dx, dy);
  return d1 * d2 < 0 && d3 * d4 < 0;
}

function cross(ax: number, ay: number, bx: number, by: number, cx: number, cy: number) {
  return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
}

export function particleHex(hue: number, surface: MeshSurface): string {
  if (surface === "field" || surface === "green") {
    switch (hue % 4) {
      case 0:
        return "#9084DA";
      case 1:
        return "#B8AEE8";
      case 2:
        return "#D1F1AE";
      default:
        return "#9084DA";
    }
  }
  switch (hue % 4) {
    case 0:
      return "#60568B";
    case 1:
      return "#9084DA";
    case 2:
      return "#347356";
    default:
      return surface === "paper" || surface === "lavender" || surface === "mint"
        ? "#74B464"
        : "#D1F1AE";
  }
}
