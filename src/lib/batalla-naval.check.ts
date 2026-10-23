import {
  FLOTA_CELDAS,
  TABLERO,
  barcosPegados,
  colocarBarcos,
  distanciaMinimaBarcos,
  firmaTablero,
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

console.log("batalla-naval ok");
