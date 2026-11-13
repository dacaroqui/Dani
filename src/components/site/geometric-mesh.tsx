import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  createSwarm,
  CURSOR_BOOST,
  CURSOR_LINK,
  LINK_DIST,
  diskHitsRect,
  nearbyPairs,
  particleHex,
  segmentHitsRect,
  stepSwarm,
  swarmCount,
  type LiveParticle,
  type MeshSurface,
  type SwarmMouse,
} from "@/lib/mesh-membrane";
import { cn } from "@/lib/utils";

type Variant = "hero" | "thread" | "band" | "edge";
type Tone = "paper" | "green" | "gradient";

/**
 * Constelación viva a pantalla completa: partículas que flotan, se
 * conectan por cercanía y reaccionan al cursor. El loop nunca se apaga
 * por prefers-reduced-motion — en Windows 11 eso congelaba el canvas.
 */
export function GeometricMesh({
  className,
  variant = "thread",
  tone = "paper",
}: {
  className?: string | undefined;
  variant?: Variant;
  tone?: Tone | undefined;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles = createSwarm(width, height);
    const mouse: SwarmMouse = { x: width / 2, y: height / 2, vx: 0, vy: 0, active: false, pulse: 0 };
    let raf = 0;
    let running = true;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const want = swarmCount(width);
      const dots = particles.filter((p) => !p.bokeh).length;
      if (dots !== want.dots) particles = createSwarm(width, height);
      else {
        for (const p of particles) {
          p.x = Math.min(width, Math.max(0, p.x));
          p.y = Math.min(height, Math.max(0, p.y));
        }
      }
    };

    const onMove = (e: PointerEvent) => {
      mouse.vx = e.clientX - mouse.x;
      mouse.vy = e.clientY - mouse.y;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onDown = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      mouse.pulse = 1;
    };
    const onLeave = () => {
      mouse.active = false;
      mouse.vx = 0;
      mouse.vy = 0;
    };

    const paint = () => {
      if (!running) return;
      stepSwarm(particles, width, height, mouse);
      ctx.clearRect(0, 0, width, height);
      const surfaces = readSurfaces();

      ctx.lineCap = "round";
      ctx.lineWidth = 1;
      const pairs = nearbyPairs(particles, LINK_DIST);
      for (const [ia, ib, dist] of pairs) {
        const a = particles[ia];
        const b = particles[ib];
        if (!a || !b || segmentBlocked(surfaces, a.x, a.y, b.x, b.y)) continue;
        const mid = hitSurface(surfaces, (a.x + b.x) / 2, (a.y + b.y) / 2, tone, (a.x + b.x) / (2 * width));
        const nearCursor =
          mouse.active &&
          (Math.hypot(a.x - mouse.x, a.y - mouse.y) < CURSOR_LINK ||
            Math.hypot(b.x - mouse.x, b.y - mouse.y) < CURSOR_LINK);
        const base = mid === "field" || mid === "green" ? dropOpacity(0.39) : dropOpacity(0.28);
        const alpha = nearCursor
          ? (1 - dist / CURSOR_BOOST) * dropOpacity(0.38)
          : (1 - dist / LINK_DIST) * base;
        if (alpha <= 0) continue;
        ctx.strokeStyle = hexAlpha(particleHex(a.hue, mid), Math.max(0, alpha) * dimAt(surfaces, (a.x + b.x) / 2, (a.y + b.y) / 2));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      if (mouse.active) {
        for (const p of particles) {
          if (p.bokeh) continue;
          const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (d >= CURSOR_LINK || segmentBlocked(surfaces, p.x, p.y, mouse.x, mouse.y)) continue;
          const surface = hitSurface(surfaces, (p.x + mouse.x) / 2, (p.y + mouse.y) / 2, tone, p.x / width);
          ctx.strokeStyle = hexAlpha(particleHex(p.hue, surface), (1 - d / CURSOR_LINK) * dropOpacity(0.42) * dimAt(surfaces, p.x, p.y));
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      for (const p of particles) {
        drawParticle(ctx, p, surfaces, tone, width, mouse);
      }

      raf = requestAnimationFrame(paint);
    };

    resize();
    raf = requestAnimationFrame(paint);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [mounted, tone]);

  if (!mounted || typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={wrapRef}
      className={cn("pointer-events-none fixed inset-0 z-[15]", className)}
      aria-hidden
      data-mesh={variant}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>,
    document.body,
  );
}

function drawParticle(
  ctx: CanvasRenderingContext2D,
  p: LiveParticle,
  surfaces: SurfaceHit[],
  tone: Tone,
  width: number,
  mouse: SwarmMouse,
) {
  const surface = hitSurface(surfaces, p.x, p.y, tone, p.x / width);
  const hex = particleHex(p.hue, surface);
  const k = dimAt(surfaces, p.x, p.y);
  const near =
    mouse.active && Math.hypot(p.x - mouse.x, p.y - mouse.y) < CURSOR_LINK;
  if (p.bokeh) {
    const r = p.bokehR * (near ? 1.15 : 1);
    if (diskBlocked(surfaces, p.x, p.y, r)) return;
    const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
    grd.addColorStop(0, hexAlpha(hex, dropOpacity(0.29) * k));
    grd.addColorStop(1, hexAlpha(hex, 0));
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  // Vértice nítido: núcleo de color y anillo de contraste para que se lea
  // sobre cualquier bloque (claro u oscuro) aunque no esté marcado.
  const dark = surface === "field" || surface === "green";
  const r = p.r * (near ? 1.25 : 1);
  if (diskBlocked(surfaces, p.x, p.y, r + 1.1)) return;
  ctx.fillStyle = hexAlpha(dark ? "#2E294E" : "#F2F2F2", dropOpacity(0.39) * k);
  ctx.beginPath();
  ctx.arc(p.x, p.y, r + 1.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hexAlpha(hex, dropOpacity(near ? 1 : p.alpha * 0.7) * k);
  ctx.beginPath();
  ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
  ctx.fill();
}

type SurfaceHit = { r: DOMRect; name: MeshSurface; dim: number; off: boolean };

/** Sección con `data-mesh-off`: ni líneas ni puntos, aunque crucen el borde. */
function segmentBlocked(hits: SurfaceHit[], x1: number, y1: number, x2: number, y2: number) {
  for (const hit of hits) {
    if (hit.off && segmentHitsRect(x1, y1, x2, y2, hit.r)) return true;
  }
  return false;
}

function diskBlocked(hits: SurfaceHit[], x: number, y: number, rad: number) {
  for (const hit of hits) {
    if (hit.off && diskHitsRect(x, y, rad, hit.r)) return true;
  }
  return false;
}

/** Atenuación extra por sección: `data-mesh-dim="0.75"` (1 = sin cambio). */
function dimAt(hits: SurfaceHit[], x: number, y: number): number {
  for (const hit of hits) {
    if (x < hit.r.left || x > hit.r.right || y < hit.r.top || y > hit.r.bottom) continue;
    return hit.dim;
  }
  return 1;
}

function readSurfaces(): SurfaceHit[] {
  const hits: SurfaceHit[] = [];
  for (const el of document.querySelectorAll("[data-mesh-surface]")) {
    const name = asSurface(el.getAttribute("data-mesh-surface"));
    if (!name) continue;
    const d = Number(el.getAttribute("data-mesh-dim") ?? 1);
    hits.push({
      r: el.getBoundingClientRect(),
      name,
      dim: Number.isFinite(d) ? d : 1,
      off: el.hasAttribute("data-mesh-off"),
    });
  }
  return hits;
}

function asSurface(raw: string | null): MeshSurface | null {
  switch (raw) {
    case "paper":
    case "lavender":
    case "mint":
    case "green":
    case "field":
      return raw;
    case "violet":
      return "lavender";
    default:
      return null;
  }
}

function hitSurface(
  hits: SurfaceHit[],
  x: number,
  y: number,
  tone: Tone,
  nx: number,
): MeshSurface {
  for (const hit of hits) {
    if (x < hit.r.left || x > hit.r.right || y < hit.r.top || y > hit.r.bottom) continue;
    return hit.name;
  }
  switch (tone) {
    case "green":
      return "field";
    case "gradient":
      return nx < 0.5 ? "field" : "green";
    case "paper":
      return "paper";
    default: {
      const _n: never = tone;
      return _n;
    }
  }
}

/**
 * Resta 0.15 a una opacidad de la malla. Si ya está bajo 0.15, deja la mitad
 * para que siga viéndose. El 0 del borde del bokeh no se toca. Los
 * `data-mesh-dim` de cada sección se multiplican después.
 */
function dropOpacity(value: number): number {
  if (value <= 0) return 0;
  if (value < 0.15) return value / 2;
  return value - 0.15;
}

/** Atenuación global previa de la malla (líneas, puntos, anillo, bokeh): ~15% menos. */
const MESH_DIM = 0.85;

function hexAlpha(hex: string, alpha: number) {
  const n = hex.replace("#", "");
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha * MESH_DIM))})`;
}
