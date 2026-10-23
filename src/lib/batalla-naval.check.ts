import {
  FLOTA_CELDAS,
  TABLERO,
  barcosPegados,
  colocarBarcos,
  distanciaMinimaBarcos,
  firmaTablero,
  resolverIteracion,
  textoImpacto,
  zonaProhibida,
} from "./batalla-naval.ts";

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(msg);
}

const plantilla = [
  { id: "portaaviones", celdas: 5 },
  { id: "acorazado", celdas: 4 },
  { id: "fragata", celdas: 3 },
  { id: "submarino", celdas: 3 },
  { id: "lancha", celdas: 2 },
];

assert(FLOTA_CELDAS.join() === "5,4,3,3,2", "flota 5-4-3-3-2");
assert(TABLERO.filas === 10 && TABLERO.columnas === 10, "tablero 10x10");

const zona = zonaProhibida([0], 10, 10);
assert(zona.has(0) && zona.has(1) && zona.has(10) && zona.has(11), "anillo incluye diagonal");
assert(!zona.has(2), "anillo no se pasa de 1 celda");

const firmas = new Set<string>();
const n = 36;
for (let i = 0; i < n; i++) {
  const flota = colocarBarcos(plantilla);
  assert(flota.length === 5, "cinco barcos");
  assert(
    flota.every((b) => b.posiciones.length === b.celdas),
    "cada barco tiene su tamaño",
  );
  const celdas = flota.flatMap((b) => b.posiciones);
  assert(new Set(celdas).size === celdas.length, "sin solapes");
  assert(!barcosPegados(flota, TABLERO.columnas), "barcos no pegados ni en diagonal");
  const { min, promedio } = distanciaMinimaBarcos(flota, TABLERO.columnas);
  assert(min >= 2, `separación mínima ${min}`);
  assert(promedio >= 2, `promedio ${promedio}`);
  firmas.add(firmaTablero(flota));
}

assert(firmas.size === n, `cada reinicio cambia el tablero (${firmas.size}/${n})`);

const parcial = textoImpacto(false, "Acorazado", "US$ 240.000");
assert(parcial === "¡Impacto! 🔥", "impacto parcial no nombra el barco");
assert(!parcial.includes("Acorazado") && !parcial.includes("4"), "impacto parcial no filtra tamaño");
assert(
  textoImpacto(true, "Acorazado", "US$ 240.000") === "¡Acorazado hundido! +US$ 240.000",
  "hundido sí nombra el barco",
);

const flotaMini = [
  { id: "lancha", nombre: "Lancha", celdas: 2, posiciones: [0, 1] },
  { id: "fragata", nombre: "Fragata", celdas: 3, posiciones: [10, 11, 12] },
];
const premio = (n: number) => `US$ ${n}`;
const loteAgua = resolverIteracion({
  cola: [50, 51, 52, 53],
  barcos: flotaMini,
  disparos: new Map(),
  balance: 400_000,
  costo: 10_000,
  recompensas: { 2: 80_000, 3: 150_000 },
  premio,
});
assert(loteAgua.balance === 360_000, "lote de 4 aguas descuenta al cerrar");
assert(loteAgua.historial.length === 4, "el historial suma un punto por disparo al cerrar");
assert(!loteAgua.texto.includes("Lancha") && !loteAgua.texto.includes("Fragata"), "aguas no nombran barcos");

const loteParcial = resolverIteracion({
  cola: [10],
  barcos: flotaMini,
  disparos: new Map(),
  balance: 400_000,
  costo: 10_000,
  recompensas: { 2: 80_000, 3: 150_000 },
  premio,
});
assert(loteParcial.texto === "¡Impacto! 🔥", "un impacto parcial no nombra el barco");
assert(loteParcial.disparos.get(10) === "impacto", "marca impacto");

const loteHunde = resolverIteracion({
  cola: [0, 1],
  barcos: flotaMini,
  disparos: new Map(),
  balance: 400_000,
  costo: 10_000,
  recompensas: { 2: 80_000, 3: 150_000 },
  premio,
});
assert(loteHunde.texto.includes("Lancha") && loteHunde.texto.includes("hundido"), "al hundir sí nombra");
assert(loteHunde.balance === 460_000, "premio de 2 celdas al cerrar el lote");

console.log("batalla-naval ok");
