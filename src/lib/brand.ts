/**
 * Colores exactos de las piezas de marca aprobadas, muestreados píxel a
 * píxel de las referencias (composición modular y teselado de ondas):
 * violeta profundo, lavanda, verde oscuro, verde claro y blanco roto.
 */
export const BRAND = {
  violet: "#60568B",
  lavender: "#9084DA",
  green: "#347356",
  mint: "#D1F1AE",
  paper: "#F2F2F2",
  ink: "#2E294E",
} as const;

/**
 * Degradado de verde de las formas de la composición modular (círculos,
 * semicírculos y cápsulas): del verde oscuro al verde claro de la pieza,
 * con los pasos intermedios muestreados de la referencia.
 */
export const GREEN_GRADIENT: readonly { offset: number; color: string }[] = [
  { offset: 0, color: "#347356" },
  { offset: 0.45, color: "#6B9A78" },
  { offset: 0.78, color: "#A9D49C" },
  { offset: 1, color: "#D1F1AE" },
];
