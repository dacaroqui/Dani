import {
  assignCluster,
  buildEdgeMesh,
  buildFieldMesh,
  buildSparseMesh,
  buildTriMesh,
  createSwarm,
  cursorPush,
  CURSOR_LINK,
  CURSOR_PUSH_R,
  edgesFromTriangles,
  followActivity,
  gauss,
  LINK_DIST,
  diskHitsRect,
  nearbyPairs,
  nodeDrift,
  particleHex,
  segmentHitsRect,
  smoothstep,
  stepSwarm,
  swarmCount,
  type MeshGraph,
  type SwarmMouse,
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

function assertPlexus(graph: MeshGraph, name: string, minNodes: number, maxNodes: number) {
  assert(
    graph.nodes.length >= minNodes && graph.nodes.length <= maxNodes,
    `${name} node count`,
  );
  assert(graph.triangles.length >= 10, `${name} has closed triangles`);
  assert(graph.bokeh.length >= 8 && graph.bokeh.length <= 12, `${name} bokeh count`);
  assert(
    graph.nodes.every((n) => n.x >= 0 && n.x <= 1 && n.y >= 0 && n.y <= 1),
    `${name} nodes in unit square`,
  );
  const fromTris = edgesFromTriangles(graph.triangles, graph.nodes.length);
  assert(fromTris.length === graph.edges.length, `${name} edges come from triangles`);
  const axis = graph.edges.filter(([i, j]) => {
    const a = graph.nodes[i];
    const b = graph.nodes[j];
    if (!a || !b) return true;
    return Math.abs(a.x - b.x) < 0.012 || Math.abs(a.y - b.y) < 0.012;
  });
  assert(axis.length === 0, `${name} has no 90-degree staircase edges`);
}

const sparse = buildSparseMesh();
assertPlexus(sparse, "sparse", 18, 26);
const field = buildFieldMesh();
assertPlexus(field, "field", 18, 26);
assert(
  field.nodes.filter((n) => n.x >= 0.5).length >= 8,
  "field leans right so the headline stays clear",
);
const edge = buildEdgeMesh();
assertPlexus(edge, "edge", 18, 26);
assert(
  edge.nodes.every((n) => n.y <= 0.66),
  "edge constellation stays in the header, off the board",
);

const far = cursorPush(0.9, 0.9, 0.1, 0.1, 0.12, 0.05);
assert(far.w < 0.01, "cursor push falls off far away");
const near = cursorPush(0.12, 0.1, 0.1, 0.1, 0.12, 0.05);
assert(near.w > 0.5 && Math.hypot(near.dx, near.dy) > 0, "cursor push near");

const desktop = swarmCount(1440);
assert(desktop.dots === 150 && desktop.bokeh === 18, "desktop swarm count");
const mobile = swarmCount(390);
assert(mobile.dots === 70 && mobile.bokeh === 12, "mobile swarm count");

let seed = 11;
const rng = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 0x100000000;
};

const swarm = createSwarm(1200, 800, rng);
assert(swarm.length === 168, "desktop swarm length includes bokeh");
assert(swarm.filter((p) => p.bokeh).length === 18, "desktop bokeh count");
assert(swarm.filter((p) => !p.bokeh).length === 150, "desktop crisp dots");
assert(
  swarm.every((p) => p.x >= 0 && p.x <= 1200 && p.y >= 0 && p.y <= 800),
  "swarm spans the full viewport",
);
assert(
  swarm.every((p) => p.hue >= 0 && p.hue <= 3),
  "swarm uses Dani palette indices",
);
assert(
  swarm.every((p) => {
    const speed = Math.hypot(p.baseVx, p.baseVy);
    return speed >= 0.35 && speed <= 0.65 + 1e-9;
  }),
  "base speed stays in the live range",
);
assert(
  swarm.filter((p) => !p.bokeh).every((p) => p.r >= 2 && p.r <= 3.2 + 1e-9),
  "crisp radius",
);
assert(
  swarm.filter((p) => p.bokeh).every((p) => p.bokehR >= 8 && p.bokehR <= 14 + 1e-9),
  "bokeh radius",
);

const mobileSwarm = createSwarm(390, 800, rng);
assert(mobileSwarm.filter((p) => !p.bokeh).length === 70, "mobile crisp dots");
assert(mobileSwarm.filter((p) => p.bokeh).length === 12, "mobile bokeh count");

const mouse: SwarmMouse = { x: 600, y: 400, vx: 0, vy: 0, active: false, pulse: 0 };
const pinned = swarm[0];
if (!pinned) throw new Error("missing particle");
pinned.x = -12;
pinned.y = 900;
pinned.vx = -0.4;
pinned.vy = 0.4;
pinned.baseVx = -0.4;
pinned.baseVy = 0.4;
stepSwarm(swarm, 1200, 800, mouse);
assert(pinned.x >= 0 && pinned.x <= 1200, "bounce clamps x");
assert(pinned.y >= 0 && pinned.y <= 800, "bounce clamps y");
assert(pinned.baseVx > 0, "left edge reverses baseVx");
assert(pinned.baseVy < 0, "bottom edge reverses baseVy");

const after = swarm.map((p) => ({ x: p.x, y: p.y }));
stepSwarm(swarm, 1200, 800, mouse);
assert(
  swarm.some((p, i) => {
    const prev = after[i];
    return !!prev && (p.x !== prev.x || p.y !== prev.y);
  }),
  "swarm keeps moving without reduced-motion gating",
);

const closeA = swarm[1];
const closeB = swarm[2];
if (!closeA || !closeB) throw new Error("missing pair");
closeA.x = 100;
closeA.y = 100;
closeA.bokeh = false;
closeB.x = 140;
closeB.y = 100;
closeB.bokeh = false;
const pairs = nearbyPairs(swarm, LINK_DIST);
assert(
  pairs.some(([i, j, d]) => (i === 1 && j === 2) || (i === 2 && j === 1) && d < 150),
  "nearby pair within 150px",
);
assert(CURSOR_LINK === 185 && CURSOR_PUSH_R === 130, "cursor radii");

assert(particleHex(0, "paper") === "#60568B", "paper violet");
assert(particleHex(1, "paper") === "#9084DA", "paper lavender");
assert(particleHex(2, "paper") === "#347356", "paper green");
assert(particleHex(3, "paper") === "#74B464", "paper mint contrast");
assert(particleHex(0, "field") === "#9084DA", "field lavender");
assert(particleHex(1, "green") === "#B8AEE8", "green lilac");
assert(particleHex(2, "field") === "#D1F1AE", "field mint");
assert(particleHex(3, "green") === "#9084DA", "green fallback lavender");

const band = { left: 0, top: 400, right: 800, bottom: 900 };
assert(!segmentHitsRect(10, 10, 40, 20, band), "segment above the band misses");
assert(segmentHitsRect(20, 100, 20, 700, band), "segment that enters the band hits");
assert(segmentHitsRect(100, 500, 120, 520, band), "segment inside the band hits");
assert(!segmentHitsRect(0, 0, 100, 100, { left: 0, top: 80, right: 20, bottom: 100 }), "bbox overlap is not a hit");
assert(diskHitsRect(10, 10, 4, band) === false, "disk far from the band misses");
assert(diskHitsRect(10, 398, 4, band), "disk that bleeds into the band hits");
assert(diskHitsRect(40, 500, 1, band), "disk centered inside hits");

console.log("mesh-membrane ok");
