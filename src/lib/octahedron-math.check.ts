import { faceNormal, rotate } from "./octahedron-math.ts";

const tip: [number, number, number] = [1, 0, 0];
const r0 = rotate(tip, 0, 0);
if (r0[0] !== 1 || r0[1] !== 0 || r0[2] !== 0) {
  throw new Error("octahedron rotate(identity) failed");
}

const half = rotate([1, 0, 0], Math.PI / 2, 0);
if (Math.abs(half[0]) > 1e-9 || Math.abs(half[2] + 1) > 1e-9) {
  throw new Error("octahedron rotate(π/2 yaw) failed");
}

const n = faceNormal([1, 0, 0], [0, 1, 0], [0, 0, 1]);
if (n[0] <= 0 || n[1] <= 0 || n[2] <= 0) {
  throw new Error("octahedron faceNormal orientation failed");
}

console.log("octahedron-math ok");
