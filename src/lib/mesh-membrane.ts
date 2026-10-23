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
  faces: [number, number, number][];
  cols: number;
  rows: number;
};

export type MeshSurface = "paper" | "lavender" | "mint" | "green" | "violet";

export type MeshZone = {
  surface: MeshSurface;
  left: number;
  right: number;
  top: number;
  bottom: number;
};

export type MeshBlob = {
  surface: MeshSurface;
  x: number;
  y: number;
  rx: number;
  ry: number;
};

export const MESH_SURFACES: readonly MeshSurface[] = [
  "paper",
  "lavender",
  "mint",
  "green",
  "violet",
];

export function isMeshSurface(value: string): value is MeshSurface {
  return (MESH_SURFACES as readonly string[]).includes(value);
}

export function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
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
  const faces: [number, number, number][] = [];
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const a = idx(c, r);
      const b = idx(c + 1, r);
      const d = idx(c, r + 1);
      const e = idx(c + 1, r + 1);
      if (r % 2 === 0) faces.push([a, b, d], [b, e, d]);
      else faces.push([a, b, e], [a, e, d]);
    }
  }
  return { nodes, edges, faces, cols, rows };
}

export function pointInZone(x: number, y: number, zone: MeshZone) {
  return x >= zone.left && x <= zone.right && y >= zone.top && y <= zone.bottom;
}

export function pointInBlob(x: number, y: number, blob: MeshBlob) {
  const dx = (x - blob.x) / (blob.rx || 1e-6);
  const dy = (y - blob.y) / (blob.ry || 1e-6);
  return dx * dx + dy * dy <= 1;
}

export function surfaceAtPoint(
  x: number,
  y: number,
  blobs: MeshBlob[],
  zones: MeshZone[],
  fallback: MeshSurface,
): MeshSurface {
  for (const blob of blobs) {
    if (pointInBlob(x, y, blob)) return blob.surface;
  }
  for (const zone of zones) {
    if (pointInZone(x, y, zone)) return zone.surface;
  }
  return fallback;
}

export function contrastForSurface(surface: MeshSurface): {
  lines: readonly string[];
  nodes: readonly string[];
  lineAlpha: number;
  nodeAlpha: number;
  nearLine: number;
  nearNode: number;
} {
  switch (surface) {
    case "paper":
      return {
        lines: ["#60568B", "#347356"],
        nodes: ["#60568B", "#9084DA", "#347356"],
        lineAlpha: 0.03,
        nodeAlpha: 0.05,
        nearLine: 0.22,
        nearNode: 0.34,
      };
    case "lavender":
      return {
        lines: ["#60568B", "#F2F2F2", "#D1F1AE"],
        nodes: ["#60568B", "#F2F2F2", "#D1F1AE"],
        lineAlpha: 0.3,
        nodeAlpha: 0.42,
        nearLine: 0.72,
        nearNode: 0.92,
      };
    case "violet":
      return {
        lines: ["#9084DA", "#D1F1AE"],
        nodes: ["#9084DA", "#D1F1AE", "#F2F2F2"],
        lineAlpha: 0.26,
        nodeAlpha: 0.38,
        nearLine: 0.68,
        nearNode: 0.88,
      };
    case "mint":
      return {
        lines: ["#347356", "#60568B"],
        nodes: ["#347356", "#60568B"],
        lineAlpha: 0.32,
        nodeAlpha: 0.46,
        nearLine: 0.74,
        nearNode: 0.92,
      };
    case "green":
      return {
        lines: ["#D1F1AE", "#8FCB9B", "#F2F2F2"],
        nodes: ["#D1F1AE", "#F2F2F2", "#8FCB9B"],
        lineAlpha: 0.36,
        nodeAlpha: 0.5,
        nearLine: 0.82,
        nearNode: 0.96,
      };
    default: {
      const _n: never = surface;
      return _n;
    }
  }
}

export function toneToSurface(tone: MeshSurface | "gradient" | "hero", x: number): MeshSurface {
  switch (tone) {
    case "gradient":
      return x < 0.48 ? "violet" : "green";
    case "hero":
      return "paper";
    case "paper":
    case "lavender":
    case "mint":
    case "green":
    case "violet":
      return tone;
    default: {
      const _n: never = tone;
      return _n;
    }
  }
}

export function buildRadiateMesh(ox = 0.26, oy = 0.4, rays = 16, rings = 8): MeshGraph {
  const nodes: MeshNode[] = [{ x: ox, y: oy, phase: 0.11, hue: 0 }];
  const edges: [number, number][] = [];
  const faces: [number, number, number][] = [];
  const idx = (ring: number, ray: number) => (ring === 0 ? 0 : 1 + (ring - 1) * rays + ray);
  for (let ring = 1; ring <= rings; ring++) {
    const t = ring / rings;
    const dist = t * t * 0.08 + t * 0.56;
    for (let ray = 0; ray < rays; ray++) {
      const a = Math.PI / 4 + (ray * 2 * Math.PI) / rays;
      nodes.push({
        x: clamp01(ox + Math.cos(a) * dist * 1.28),
        y: clamp01(oy + Math.sin(a) * dist),
        phase: ((ring * 17 + ray * 31) % 100) / 100,
        hue: (ring + ray) % 5,
      });
      edges.push([idx(ring - 1, ray), idx(ring, ray)]);
      const next = (ray + 1) % rays;
      edges.push([idx(ring, ray), idx(ring, next)]);
      if (ring > 1) {
        faces.push([idx(ring - 1, ray), idx(ring, ray), idx(ring, next)]);
        faces.push([idx(ring - 1, ray), idx(ring, next), idx(ring - 1, next)]);
      } else {
        faces.push([0, idx(ring, ray), idx(ring, next)]);
      }
    }
  }
  return { nodes, edges, faces, cols: rays, rows: rings + 1 };
}

export function buildConvergeMesh(tx = 0.24, ty = 0.68, cols = 14, rows = 9): MeshGraph {
  const base = buildTriMesh(cols, rows);
  const target = base.nodes.length;
  base.nodes.push({ x: tx, y: ty, phase: 0.5, hue: 1 });
  for (let i = 0; i < target; i++) {
    const n = base.nodes[i];
    if (!n) continue;
    const border = n.x < 0.08 || n.x > 0.92 || n.y < 0.1 || n.y > 0.9;
    if (border || i % 4 === 0) base.edges.push([i, target]);
  }
  return base;
}

export function nearestNodeIndices(
  nodes: { x: number; y: number }[],
  cx: number,
  cy: number,
  count: number,
  maxDist: number,
): number[] {
  return nodes
    .map((n, i) => ({ i, d: Math.hypot(n.x - cx, n.y - cy) }))
    .filter((s) => s.d <= maxDist)
    .sort((a, b) => a.d - b.d)
    .slice(0, count)
    .map((s) => s.i);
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
