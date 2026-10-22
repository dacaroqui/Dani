/**
 * Siluetas de la coreografía de scroll: círculo → semicírculo → triángulo.
 * Todas se muestrean con el mismo N, empezando a las 12 en punto y en
 * sentido horario, para que interpolar punto a punto no gire ni cruce
 * el polígono. El morph es un lerp por punto, sin librería de morphing.
 */

export type Pt = { x: number; y: number };

const TAU = Math.PI * 2;
const START = -Math.PI / 2;

function onCircle(cx: number, cy: number, r: number, angle: number): Pt {
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
}

export function circlePts(cx: number, cy: number, r: number, n: number): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) pts.push(onCircle(cx, cy, r, START + (i / n) * TAU));
  return pts;
}

/** Semicírculo con el diámetro abajo: arco superior + regreso en línea recta. */
export function semiPts(cx: number, cy: number, r: number, n: number): Pt[] {
  // Con y hacia abajo, el arco superior recorre ángulos con seno <= 0:
  // empieza arriba (-90°), baja por la derecha hasta 0°, vuelve por el
  // diámetro y sube por la izquierda (180° -> 270°) hasta cerrar arriba.
  const pts: Pt[] = [];
  const arcA = Math.ceil(n / 4);
  const diam = Math.ceil(n / 2);
  const arcB = n - arcA - diam;
  for (let i = 0; i < arcA; i++) {
    const a = START + (i / arcA) * (Math.PI / 2);
    pts.push(onCircle(cx, cy, r, a));
  }
  for (let i = 0; i < diam; i++) {
    const t = i / diam;
    pts.push({ x: cx + r * (1 - 2 * t), y: cy });
  }
  for (let i = 0; i < arcB; i++) {
    const a = Math.PI + (i / arcB) * (Math.PI / 2);
    pts.push(onCircle(cx, cy, r, a));
  }
  return pts;
}

/** Polígono regular con un vértice arriba; puntos repartidos por el perímetro. */
export function polyPts(cx: number, cy: number, r: number, sides: number, n: number): Pt[] {
  const verts: Pt[] = [];
  for (let k = 0; k < sides; k++) verts.push(onCircle(cx, cy, r, START + (k / sides) * TAU));
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * sides;
    const edge = Math.floor(t) % sides;
    const f = t - Math.floor(t);
    const a = verts[edge] as Pt;
    const b = verts[(edge + 1) % sides] as Pt;
    pts.push({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f });
  }
  return pts;
}

/**
 * Tesela de onda muestreada como polígono de n puntos: empieza en el punto
 * medio del borde superior y sigue en sentido horario (borde superior,
 * costura en S derecha, borde inferior, costura en S izquierda), para que
 * los morphs punto a punto no giren ni crucen. La tesela queda centrada en
 * (cx,cy): borde superior de x=cx-w/2 a cx+w/2; las costuras derivan
 * `drift` hacia la derecha al bajar, con bulge `amp`.
 */
export function ondaTilePts(
  cx: number,
  cy: number,
  w: number,
  h: number,
  drift: number,
  amp: number,
  n: number,
): Pt[] {
  const top = -h / 2;
  const bez = (p0: Pt, c1: Pt, c2: Pt, p1: Pt, t: number): Pt => {
    const u = 1 - t;
    return {
      x: u * u * u * p0.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * p1.x,
      y: u * u * u * p0.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * p1.y,
    };
  };
  const seam = (x0: number, y0: number): ((t: number) => Pt) => {
    const p0 = { x: x0, y: y0 };
    const c1 = { x: x0 - amp, y: y0 + h * 0.34 };
    const c2 = { x: x0 + drift + amp, y: y0 + h * 0.66 };
    const p1 = { x: x0 + drift, y: y0 + h };
    return (t) => bez(p0, c1, c2, p1, t);
  };
  const per = Math.floor(n / 4);
  const pts: Pt[] = [];
  // Borde superior: de (cx, top) a la esquina derecha.
  for (let i = 0; i < per; i++) {
    const t = i / per;
    pts.push({ x: cx + (w / 2) * t, y: cy + top });
  }
  // Costura derecha: esquina superior derecha hacia abajo.
  const right = seam(cx + w / 2, cy + top);
  for (let i = 0; i < per; i++) pts.push(right(i / per));
  // Borde inferior: de derecha a izquierda (sigue el sentido horario).
  for (let i = 0; i < per; i++) {
    const t = i / per;
    pts.push({ x: cx + w / 2 + drift - w * t, y: cy + top + h });
  }
  // Costura izquierda: de abajo hacia arriba.
  const left = seam(cx - w / 2, cy + top);
  for (let i = 0; i < n - 3 * per; i++) pts.push(left(1 - i / (n - 3 * per)));
  return pts;
}

/**
 * Estrella Dani de gen.py: 4 puntas en las diagonales, lados cúbicos
 * cóncavos (k=0.22). Se muestrea como polígono de n puntos, empezando
 * en la punta NE, para morphs punto a punto. `rt` es la distancia de
 * las puntas al centro; `rs` y `w` se ignoran (la geometría es fija).
 */
export function starPts(
  cx: number,
  cy: number,
  rt: number,
  rs: number,
  w: number,
  n: number,
): Pt[] {
  void rs;
  void w;
  const q = Math.SQRT1_2;
  const k = 0.22;
  const scale = rt / q;
  const P: Pt[] = [
    { x: q, y: -q },
    { x: q, y: q },
    { x: -q, y: q },
    { x: -q, y: -q },
  ];
  const per = Math.floor(n / 4);
  const pts: Pt[] = [];
  for (let s = 0; s < 4; s++) {
    const a = P[s] as Pt;
    const b = P[(s + 1) % 4] as Pt;
    const c1 = { x: a.x * k, y: a.y * k };
    const c2 = { x: b.x * k, y: b.y * k };
    const count = s === 3 ? n - 3 * per : per;
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const u = 1 - t;
      const x = u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x;
      const y = u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y;
      pts.push({ x: cx + x * scale, y: cy + y * scale });
    }
  }
  return pts;
}

export function morphPts(a: Pt[], b: Pt[], t: number): Pt[] {
  const n = Math.min(a.length, b.length);
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const pa = a[i] as Pt;
    const pb = b[i] as Pt;
    pts.push({ x: pa.x + (pb.x - pa.x) * t, y: pa.y + (pb.y - pa.y) * t });
  }
  return pts;
}

export function ptsToPath(pts: Pt[]): string {
  const first = pts[0];
  if (!first) return "";
  let d = `M${first.x.toFixed(1)} ${first.y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i] as Pt;
    d += `L${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }
  return `${d}Z`;
}

/**
 * Curva cerrada suave por los vértices (Catmull-Rom a Bézier). Es lo que
 * convierte la geometría base en módulo curvo: misma figura, otro carácter.
 */
export function smoothClosedPath(pts: Pt[]): string {
  const n = pts.length;
  const first = pts[0];
  if (n < 3 || !first) return "";
  let d = `M${first.x.toFixed(1)} ${first.y.toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n] as Pt;
    const p1 = pts[i] as Pt;
    const p2 = pts[(i + 1) % n] as Pt;
    const p3 = pts[(i + 2) % n] as Pt;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return `${d}Z`;
}
