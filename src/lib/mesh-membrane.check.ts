import {
  assignCluster,
  buildConvergeMesh,
  buildRadiateMesh,
  buildTriMesh,
  contrastForSurface,
  cursorPush,
  followActivity,
  gauss,
  nearestNodeIndices,
  nodeDrift,
  smoothstep,
  surfaceAtPoint,
  toneToSurface,
} from "./mesh-membrane.ts";

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(msg);
}

assert(Math.abs(gauss(0, 0.1) - 1) < 1e-9, "gauss peak");
assert(gauss(0.1, 0.1) > 0.5 && gauss(0.1, 0.1) < 0.7, "gauss at sigma");
assert(gauss(0.4, 0.1) < 0.02, "gauss far falloff");
assert(smoothstep(0, 1, -1) === 0 && smoothstep(0, 1, 2) === 1, "smoothstep clamp");
assert(smoothstep(0, 1, 0.5) === 0.5, "smoothstep mid");

let a = 0;
for (let i = 0; i < 30; i++) a = followActivity(a, 0.08, 0.016);
assert(a > 0.7, "activity attacks on motion");
const peak = a;
for (let i = 0; i < 90; i++) a = followActivity(a, 0, 0.016);
assert(a < peak * 0.6, "activity lingers then decays");
for (let i = 0; i < 200; i++) a = followActivity(a, 0, 0.016);
assert(a < 0.12, "activity releases after rest");

const c = assignCluster(16, 12, 11, 4, false);
assert(c.length === 6, "hero cluster size");
assert(new Set(c).size === c.length, "cluster unique");
const half = assignCluster(16, 12, 4, 9, true);
assert(half.length === 4, "incomplete cluster");

const mesh = buildTriMesh(8, 6);
assert(mesh.nodes.length === 48, "tri mesh node count");
assert(mesh.edges.length > 80, "tri mesh has triangle edges");
assert(
  mesh.edges.every(([i, j]) => i !== j && i >= 0 && j >= 0 && i < 48 && j < 48),
  "edges in range",
);
assert(
  mesh.nodes.every((n) => n.x >= 0 && n.x <= 1 && n.y >= 0 && n.y <= 1),
  "nodes in unit square",
);

const d0 = nodeDrift(0, 0.2, 0.04);
const d1 = nodeDrift(2.4, 0.2, 0.04);
assert(d0.dx !== d1.dx || d0.dy !== d1.dy, "drift moves over time");
assert(Math.hypot(d0.dx, d0.dy) <= 0.04 + 1e-9, "drift stays in amplitude");

const far = cursorPush(0.9, 0.9, 0.1, 0.1, 0.12, 0.05);
assert(far.w < 0.01, "cursor push falls off far away");
const near = cursorPush(0.12, 0.1, 0.1, 0.1, 0.12, 0.05);
assert(near.w > 0.5 && Math.hypot(near.dx, near.dy) > 0, "cursor push near");

assert(mesh.faces.length > 40, "tri mesh has faces");

const paper = contrastForSurface("paper");
assert(paper.lines.includes("#60568B") && paper.lineAlpha < 0.08, "paper stays quiet");
const lavender = contrastForSurface("lavender");
assert(lavender.lines.includes("#60568B") && lavender.lines.includes("#F2F2F2"), "lavender contrast");
assert(lavender.lineAlpha > paper.lineAlpha * 4, "lavender louder than paper");
const mint = contrastForSurface("mint");
assert(mint.lines[0] === "#347356", "mint uses dark green");
const green = contrastForSurface("green");
assert(green.lines.includes("#D1F1AE"), "green uses mint lines");
const violet = contrastForSurface("violet");
assert(violet.lines.includes("#9084DA") && violet.lines.includes("#D1F1AE"), "violet uses lavender+mint");

assert(toneToSurface("gradient", 0.2) === "violet", "gradient left");
assert(toneToSurface("gradient", 0.8) === "green", "gradient right");
assert(toneToSurface("hero", 0.9) === "paper", "hero fallback paper");

const sampled = surfaceAtPoint(
  0.7,
  0.4,
  [{ surface: "green", x: 0.15, y: 0.2, rx: 0.1, ry: 0.1 }],
  [
    { surface: "lavender", left: 0.56, right: 0.73, top: 0, bottom: 1 },
    { surface: "mint", left: 0.73, right: 0.84, top: 0, bottom: 1 },
    { surface: "green", left: 0.84, right: 1, top: 0, bottom: 1 },
  ],
  "paper",
);
assert(sampled === "lavender", "hero stripe sample");
assert(
  surfaceAtPoint(0.15, 0.2, [{ surface: "green", x: 0.15, y: 0.2, rx: 0.12, ry: 0.12 }], [], "paper") ===
    "green",
  "circle blob wins",
);
assert(surfaceAtPoint(0.2, 0.5, [], [], "paper") === "paper", "fallback paper");

const rays = buildRadiateMesh(0.3, 0.4, 12, 6);
assert(rays.nodes.length === 1 + 12 * 6, "radiate node count");
assert(rays.edges.length > 80, "radiate has rays and rings");
assert(
  Math.hypot(rays.nodes[0]!.x - 0.3, rays.nodes[0]!.y - 0.4) < 1e-9,
  "radiate center is origin",
);

const conv = buildConvergeMesh(0.2, 0.7, 8, 6);
assert(conv.nodes.length === 8 * 6 + 1, "converge adds target");
assert(
  conv.edges.some(([i, j]) => i === conv.nodes.length - 1 || j === conv.nodes.length - 1),
  "converge edges reach target",
);

const spoke = nearestNodeIndices(
  [
    { x: 0.5, y: 0.5 },
    { x: 0.52, y: 0.51 },
    { x: 0.9, y: 0.9 },
  ],
  0.5,
  0.5,
  2,
  0.2,
);
assert(spoke.length === 2 && spoke[0] === 0, "nearest spokes");

console.log("mesh-membrane ok");
