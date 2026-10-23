import {
  assignCluster,
  buildEdgeMesh,
  buildFieldMesh,
  buildSparseMesh,
  buildTriMesh,
  cursorPush,
  followActivity,
  gauss,
  nodeDrift,
  smoothstep,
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

const sparse = buildSparseMesh();
assert(sparse.nodes.length >= 12 && sparse.nodes.length <= 18, "sparse node count");
assert(sparse.edges.length < sparse.nodes.length * 2, "sparse stays airy");
assert(
  sparse.nodes.every((n) => n.x >= 0 && n.x <= 1 && n.y >= 0 && n.y <= 1),
  "sparse nodes in unit square",
);
const field = buildFieldMesh();
assert(field.nodes.length >= 12 && field.nodes.length <= 18, "field node count");
assert(field.edges.length < field.nodes.length * 2, "field stays airy");
assert(
  field.nodes.filter((n) => n.x >= 0.5).length >= 8,
  "field leans right so the headline stays clear",
);
const edge = buildEdgeMesh();
assert(edge.nodes.length <= 8 && edge.edges.length >= 4, "edge mesh is a whisper");

const far = cursorPush(0.9, 0.9, 0.1, 0.1, 0.12, 0.05);
assert(far.w < 0.01, "cursor push falls off far away");
const near = cursorPush(0.12, 0.1, 0.1, 0.1, 0.12, 0.05);
assert(near.w > 0.5 && Math.hypot(near.dx, near.dy) > 0, "cursor push near");

console.log("mesh-membrane ok");
