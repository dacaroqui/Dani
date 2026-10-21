import { useMemo, type CSSProperties } from "react";
import { polyPts, smoothClosedPath, type Pt } from "@/lib/shape-morph";

/**
 * Una geometría compartida (heptágono), dos comportamientos:
 * - curva: se adapta y conecta; los bordes se suavizan y el volumen se
 *   sugiere con una segunda cara clara desplazada.
 * - pliegue: confronta y cambia de dirección; las caras planas parten de un
 *   punto interior descentrado y el volumen lo completa la mente (2-3 tonos).
 * Los juegos de tonos viven en ./tonos.ts.
 */
export type ModuloBehavior = "curva" | "pliegue";

const SIDES = 7;
const CENTER = 50;
const RADIUS = 44;
// Punto interior descentrado: la luz viene de arriba a la izquierda.
const FOLD: Pt = { x: 41, y: 43 };

export type Tones = { base: string; light: string; dark: string };

function Curva({ tones }: { tones: Tones }) {
  const outer = useMemo(() => polyPts(CENTER, CENTER, RADIUS, SIDES, SIDES), []);
  const inner = useMemo(
    () =>
      outer.map((v) => ({
        x: CENTER + (v.x - CENTER) * 0.58 - 6,
        y: CENTER + (v.y - CENTER) * 0.58 - 7,
      })),
    [outer],
  );
  return (
    <>
      <path d={smoothClosedPath(outer)} fill={tones.base} />
      <path d={smoothClosedPath(inner)} fill={tones.light} opacity={0.9} />
    </>
  );
}

function Pliegue({ tones }: { tones: Tones }) {
  const facets = useMemo(() => {
    const verts = polyPts(CENTER, CENTER, RADIUS, SIDES, SIDES);
    return verts.map((v, i) => {
      const next = verts[(i + 1) % SIDES] as Pt;
      // Tono por orientación de la cara respecto a la luz (arriba-izquierda).
      const mx = (v.x + next.x) / 2 - CENTER;
      const my = (v.y + next.y) / 2 - CENTER;
      const lit = (mx * -0.7 + my * -0.7) / (Math.hypot(mx, my) || 1);
      const fill = lit > 0.35 ? tones.light : lit < -0.35 ? tones.dark : tones.base;
      return { points: `${FOLD.x},${FOLD.y} ${v.x},${v.y} ${next.x},${next.y}`, fill };
    });
  }, [tones]);

  return (
    <>
      {facets.map((f) => (
        <polygon key={f.points} points={f.points} fill={f.fill} />
      ))}
    </>
  );
}

export function Modulo({
  behavior,
  tones,
  className,
  style,
}: {
  behavior: ModuloBehavior;
  tones: Tones;
  className?: string | undefined;
  style?: CSSProperties | undefined;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      {behavior === "curva" ? <Curva tones={tones} /> : <Pliegue tones={tones} />}
    </svg>
  );
}
