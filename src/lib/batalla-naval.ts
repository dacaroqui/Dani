/** Colocación aleatoria de la flota de Batalla Naval Ágil. */

export const FLOTA_CELDAS = [5, 4, 3, 3, 2] as const;
export const TABLERO = { filas: 10, columnas: 10 } as const;
const CANDIDATOS = 40;
const INTENTOS_POR_BARCO = 220;
const INTENTOS_SIN_HUECO = 160;

export type BarcoColocado = {
  id: string;
  celdas: number;
  posiciones: number[];
};

export type BarcoPlantilla = {
  id: string;
  celdas: number;
};

function chebyshev(a: number, b: number, columnas: number) {
  const fa = Math.floor(a / columnas);
  const ca = a % columnas;
  const fb = Math.floor(b / columnas);
  const cb = b % columnas;
  return Math.max(Math.abs(fa - fb), Math.abs(ca - cb));
}

/** Celdas del barco más un anillo de 1 (ortogonal y diagonal). */
export function zonaProhibida(posiciones: number[], filas: number, columnas: number) {
  const zona = new Set<number>();
  for (const p of posiciones) {
    const f = Math.floor(p / columnas);
    const c = p % columnas;
    for (let df = -1; df <= 1; df++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nf = f + df;
        const nc = c + dc;
        if (nf < 0 || nc < 0 || nf >= filas || nc >= columnas) continue;
        zona.add(nf * columnas + nc);
      }
    }
  }
  return zona;
}

export function distanciaMinimaBarcos(barcos: { posiciones: number[] }[], columnas: number) {
  let min = Infinity;
  let suma = 0;
  let pares = 0;
  for (let i = 0; i < barcos.length; i++) {
    const a = barcos[i];
    if (!a) continue;
    for (let j = i + 1; j < barcos.length; j++) {
      const b = barcos[j];
      if (!b) continue;
      let d = Infinity;
      for (const pa of a.posiciones) {
        for (const pb of b.posiciones) {
          d = Math.min(d, chebyshev(pa, pb, columnas));
        }
      }
      if (d < min) min = d;
      suma += d;
      pares += 1;
    }
  }
  return {
    min: Number.isFinite(min) ? min : 0,
    promedio: pares ? suma / pares : 0,
  };
}

export function barcosPegados(barcos: { posiciones: number[] }[], columnas: number) {
  return distanciaMinimaBarcos(barcos, columnas).min < 2;
}

function colocarUno(
  size: number,
  ocupadas: Set<number>,
  filas: number,
  columnas: number,
  rng: () => number,
  conHueco: boolean,
): number[] | null {
  for (let intento = 0; intento < (conHueco ? INTENTOS_POR_BARCO : INTENTOS_SIN_HUECO); intento++) {
    const horizontal = rng() < 0.5;
    const maxF = horizontal ? filas : filas - size + 1;
    const maxC = horizontal ? columnas - size + 1 : columnas;
    if (maxF <= 0 || maxC <= 0) return null;
    const f = Math.floor(rng() * maxF);
    const c = Math.floor(rng() * maxC);
    const posiciones = Array.from({ length: size }, (_, i) =>
      horizontal ? f * columnas + c + i : (f + i) * columnas + c,
    );
    if (posiciones.some((p) => ocupadas.has(p))) continue;
    return posiciones;
  }
  return null;
}

function intentarTablero(plantilla: BarcoPlantilla[], rng: () => number): BarcoColocado[] | null {
  const { filas, columnas } = TABLERO;
  const orden = [...plantilla].sort((a, b) => b.celdas - a.celdas);
  const resultado: BarcoColocado[] = [];
  const celdasBarco = new Set<number>();
  const bloqueadas = new Set<number>();

  for (const b of orden) {
    let posiciones = colocarUno(b.celdas, bloqueadas, filas, columnas, rng, true);
    if (!posiciones) {
      posiciones = colocarUno(b.celdas, celdasBarco, filas, columnas, rng, false);
    }
    if (!posiciones) return null;
    resultado.push({ id: b.id, celdas: b.celdas, posiciones });
    posiciones.forEach((p) => celdasBarco.add(p));
    for (const p of zonaProhibida(posiciones, filas, columnas)) bloqueadas.add(p);
  }
  return resultado;
}

function puntuar(barcos: BarcoColocado[]) {
  const { min, promedio } = distanciaMinimaBarcos(barcos, TABLERO.columnas);
  return min * 1000 + promedio * 10;
}

export function firmaTablero(barcos: { id: string; posiciones: number[] }[]) {
  return [...barcos]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((b) => `${b.id}:${[...b.posiciones].sort((x, y) => x - y).join(",")}`)
    .join("|");
}

export function colocarBarcos(
  plantilla: BarcoPlantilla[],
  rng: () => number = Math.random,
  candidatos = CANDIDATOS,
): BarcoColocado[] {
  let mejor: BarcoColocado[] | null = null;
  let mejorPuntaje = -1;

  for (let i = 0; i < candidatos; i++) {
    const tablero = intentarTablero(plantilla, rng);
    if (!tablero) continue;
    const score = puntuar(tablero);
    if (score > mejorPuntaje) {
      mejor = tablero;
      mejorPuntaje = score;
    }
  }

  if (mejor) return mejor;

  // Último recurso: sin anillo, solo sin solaparse.
  const { filas, columnas } = TABLERO;
  const ocupadas = new Set<number>();
  return [...plantilla]
    .sort((a, b) => b.celdas - a.celdas)
    .map((b) => {
      const posiciones = colocarUno(b.celdas, ocupadas, filas, columnas, rng, false) ?? [];
      posiciones.forEach((p) => ocupadas.add(p));
      return { id: b.id, celdas: b.celdas, posiciones };
    });
}

/** Feedback de disparo: el nombre del barco solo sale al hundirlo. */
export function textoImpacto(hundido: boolean, nombre: string, premio: string) {
  if (hundido) return `¡${nombre} hundido! +${premio}`;
  return "¡Impacto! 🔥";
}

export type ResultadoDisparo = "agua" | "impacto";

export type BarcoResuelto = {
  id: string;
  nombre: string;
  celdas: number;
  posiciones: number[];
};

/** Resuelve un lote al cerrar la iteración. El nombre solo sale si el barco queda hundido en este lote. */
export function resolverIteracion(args: {
  cola: number[];
  barcos: BarcoResuelto[];
  disparos: Map<number, ResultadoDisparo>;
  balance: number;
  costo: number;
  recompensas: Record<number, number>;
  premio: (n: number) => string;
}) {
  const barcoEn = new Map<number, BarcoResuelto>();
  for (const b of args.barcos) for (const p of b.posiciones) barcoEn.set(p, b);

  const disparos = new Map(args.disparos);
  let balance = args.balance;
  const historial: number[] = [];
  const hundidos: string[] = [];
  let aguas = 0;
  let impactos = 0;

  for (const idx of args.cola) {
    if (disparos.has(idx)) continue;
    const barco = barcoEn.get(idx);
    balance -= args.costo;
    if (!barco) {
      disparos.set(idx, "agua");
      aguas += 1;
    } else {
      disparos.set(idx, "impacto");
      const completo = barco.posiciones.every((p) => disparos.get(p) === "impacto");
      if (completo) {
        const premio = args.recompensas[barco.celdas] ?? 0;
        balance += premio;
        hundidos.push(textoImpacto(true, barco.nombre, args.premio(premio)));
      } else {
        impactos += 1;
      }
    }
    historial.push(balance);
  }

  const partes: string[] = [];
  if (impactos) partes.push(textoImpacto(false, "", ""));
  if (aguas) partes.push(aguas === 1 ? "Agua." : `${aguas} al agua.`);
  partes.push(...hundidos);
  return {
    disparos,
    balance,
    historial,
    texto: partes.join(" ") || "Iteración resuelta.",
  };
}
