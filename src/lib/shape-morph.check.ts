import {
  circlePts,
  morphPts,
  polyPts,
  ptsToPath,
  semiPts,
  smoothClosedPath,
} from "./shape-morph.ts";

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(msg);
}

const N = 60;

// Todas las siluetas devuelven exactamente N puntos (requisito del morph).
assert(circlePts(50, 50, 20, N).length === N, "círculo: N puntos");
assert(semiPts(50, 50, 20, N).length === N, "semicírculo: N puntos");
assert(polyPts(50, 50, 20, 3, N).length === N, "triángulo: N puntos");
assert(polyPts(50, 50, 20, 7, N).length === N, "heptágono: N puntos");

// Toda silueta arranca a las 12 en punto para que el morph no gire.
for (const pts of [circlePts(50, 50, 20, N), polyPts(50, 50, 20, 3, N)]) {
  const p = pts[0];
  assert(!!p && Math.abs(p.x - 50) < 1e-6 && p.y < 31, "inicio arriba");
}

// El semicírculo cierra con el diámetro a la altura del centro.
const semi = semiPts(50, 50, 20, N);
assert(
  semi.every((p) => p.y <= 50.5),
  "semicírculo: ningún punto baja del diámetro",
);
assert(
  semi.some((p) => Math.abs(p.y - 50) < 1e-6),
  "semicírculo: hay diámetro",
);

// morph en los extremos devuelve cada silueta; en medio, el punto medio.
const a = circlePts(50, 50, 20, N);
const b = polyPts(50, 50, 20, 3, N);
assert(ptsToPath(morphPts(a, b, 0)) === ptsToPath(a), "morph t=0 = origen");
assert(ptsToPath(morphPts(a, b, 1)) === ptsToPath(b), "morph t=1 = destino");
const mid = morphPts(a, b, 0.5)[0];
const a0 = a[0];
const b0 = b[0];
assert(
  !!mid && !!a0 && !!b0 && Math.abs(mid.x - (a0.x + b0.x) / 2) < 1e-6,
  "morph t=0.5 = punto medio",
);

// El path es un polígono cerrado.
const d = ptsToPath(a);
assert(d.startsWith("M") && d.endsWith("Z") && d.includes("L"), "path cerrado");

// La curva suave pasa por todos los vértices y cierra.
const hepta = polyPts(50, 50, 44, 7, 7);
const smooth = smoothClosedPath(hepta);
assert(smooth.startsWith("M") && smooth.endsWith("Z") && smooth.includes("C"), "curva con Bézier");
for (const v of hepta) {
  assert(smooth.includes(`${v.x.toFixed(1)} ${v.y.toFixed(1)}`), "la curva pasa por cada vértice");
}
assert(smoothClosedPath([]) === "" && smoothClosedPath(hepta.slice(0, 2)) === "", "curva vacía");

console.log("shape-morph ok");
