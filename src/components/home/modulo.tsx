import { useMemo, type CSSProperties } from "react";
import { polyPts, smoothClosedPath, type Pt } from "@/lib/shape-morph";

// La luz viene de arriba a la izquierda; el punto de pliegue orbita en Pliegue.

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

export type Tones = { base: string; light: string; dark: string };

function Curva({ tones, open = 0.5 }: { tones: Tones; open?: number | undefined }) {
  const outer = useMemo(() => polyPts(CENTER, CENTER, RADIUS, SIDES, SIDES), []);
  const inner = useMemo(
    () =>
      // Apertura del anillo: 0 = grueso y cerrado, 1 = fino y abierto.
      outer.map((v) => {
        const k = 0.38 + open * 0.44;
        return {
          x: CENTER + (v.x - CENTER) * k - 6,
          y: CENTER + (v.y - CENTER) * k - 7,
        };
      }),
    [outer, open],
  );
  return (
    <>
      <path d={smoothClosedPath(outer)} fill={tones.base} />
      <path d={smoothClosedPath(inner)} fill={tones.light} opacity={0.9} />
    </>
  );
}

function Pliegue({ tones, giro = 0.5 }: { tones: Tones; giro?: number | undefined }) {
  const facets = useMemo(() => {
    const verts = polyPts(CENTER, CENTER, RADIUS, SIDES, SIDES);
    // Orientación de las caras: el punto de pliegue orbita alrededor de su
    // posición base; 0.5 es la orientación neutra.
    const ang = ((giro - 0.5) * 90 * Math.PI) / 180;
    const cos = Math.cos(ang);
    const sin = Math.sin(ang);
    const fold = {
      x: CENTER + (-9 * cos - -7 * sin),
      y: CENTER + (-9 * sin + -7 * cos),
    };
    return verts.map((v, i) => {
      const next = verts[(i + 1) % SIDES] as Pt;
      // Tono por orientación de la cara respecto a la luz (arriba-izquierda).
      const mx = (v.x + next.x) / 2 - CENTER;
      const my = (v.y + next.y) / 2 - CENTER;
      const lit = (mx * -0.7 + my * -0.7) / (Math.hypot(mx, my) || 1);
      const fill = lit > 0.35 ? tones.light : lit < -0.35 ? tones.dark : tones.base;
      return { points: `${fold.x},${fold.y} ${v.x},${v.y} ${next.x},${next.y}`, fill };
    });
  }, [tones, giro]);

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
  open,
  giro,
}: {
  behavior: ModuloBehavior;
  tones: Tones;
  className?: string | undefined;
  style?: CSSProperties | undefined;
  /** Solo curva: apertura del anillo (0 cerrado, 1 abierto). */
  open?: number | undefined;
  /** Solo pliegue: orientación de las caras (0.5 neutra). */
  giro?: number | undefined;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      {behavior === "curva" ? (
        <Curva tones={tones} open={open} />
      ) : (
        <Pliegue tones={tones} giro={giro} />
      )}
    </svg>
  );
}
