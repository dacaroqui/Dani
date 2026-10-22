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

/**
 * Regla de textura del sistema: toda superficie de color lleva un
 * degradado suave de su misma familia (claro arriba, profundo abajo) más
 * la capa de grano. Estos pares alimentan los degradados de teselas,
 * columnas, formas y fondos de sección. Los tonos profundos mantienen el
 * contraste AA del texto que va encima (papel ≥4.5:1, tinta ≥4.5:1).
 */
export const FAMILY = {
  violet: { light: "#6B62A0", base: BRAND.violet, deep: "#544A7B", deepest: "#453C66" },
  lavender: { light: "#9D93E6", base: BRAND.lavender, deep: "#6859AE", deepest: "#584A9C" },
  green: { light: "#3B8060", base: BRAND.green, deep: "#2C624A", deepest: "#24503B" },
  mint: { light: "#DCF7BE", base: BRAND.mint, deep: "#C2E89B", deepest: "#AEDC85" },
  paper: { light: "#F7F7F7", base: BRAND.paper, deep: "#E9E9E9", deepest: "#DBDBDB" },
} as const;

export type FamilyName = keyof typeof FAMILY;
