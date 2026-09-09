import { assignCluster, followActivity, gauss, smoothstep } from "./mesh-membrane.ts";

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

console.log("mesh-membrane ok");
