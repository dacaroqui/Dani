import { useEffect, useRef } from "react";
import { BRAND } from "@/lib/brand";
import {
  buildEdgeMesh,
  buildFieldMesh,
  buildSparseMesh,
  cursorPush,
  followActivity,
  nodeDrift,
} from "@/lib/mesh-membrane";
import { cn } from "@/lib/utils";

type Variant = "hero" | "thread" | "band" | "edge";
type Tone = "paper" | "green" | "gradient";
type Surface = "paper" | "lavender" | "mint" | "green" | "field";

const HALO_PX = 160;

/**
 * Constelación whisper: 12–16 punticos y líneas de pelo. Nunca rellena
 * polígonos. El color se lee de la superficie bajo cada nodo.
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

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const graph =
      variant === "edge"
        ? buildEdgeMesh()
        : tone === "green"
          ? buildFieldMesh()
          : buildSparseMesh();
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, activity: 0, last: 0 };
    let raf = 0;
    let running = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return;
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = (e.clientY - r.top) / r.height;
    };

    const paint = (now: number) => {
      if (!running) return;
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      const t = now / 1000;
      const dt = mouse.last ? Math.min(0.05, (now - mouse.last) / 1000) : 0.016;
      mouse.last = now;
      const speed = Math.hypot(mouse.tx - mouse.x, mouse.ty - mouse.y);
      mouse.activity = followActivity(mouse.activity, speed, dt);
      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;
      ctx.clearRect(0, 0, w, h);

      const surfaces = readSurfaces(wrap);
      const pts = graph.nodes.map((n) => {
        const drift = reduced ? { dx: 0, dy: 0 } : nodeDrift(t, n.phase, 0.008);
        const push = reduced
          ? { dx: 0, dy: 0, w: 0 }
          : cursorPush(n.x, n.y, mouse.x, mouse.y, 0.12, 0.02 + mouse.activity * 0.012);
        const x = (n.x + drift.dx + push.dx) * w;
        const y = (n.y + drift.dy + push.dy) * h;
        const distPx = Math.hypot(x - mouse.x * w, y - mouse.y * h);
        const surface = hitSurface(surfaces, wrap, x, y, tone, x / w);
        return { x, y, hue: n.hue, near: distPx < HALO_PX, surface };
      });

      ctx.lineCap = "round";
      for (const [ia, ib] of graph.edges) {
        const a = pts[ia];
        const b = pts[ib];
        if (!a || !b) continue;
        const mid = hitSurface(surfaces, wrap, (a.x + b.x) / 2, (a.y + b.y) / 2, tone, (a.x + b.x) / (2 * w));
        const ink = surfaceInk(mid, a.near || b.near);
        ctx.lineWidth = ink.lineW;
        ctx.strokeStyle = hexAlpha(ink.stroke, ink.lineA);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      for (const p of pts) {
        const ink = surfaceInk(p.surface, p.near);
        if (ink.glow && p.hue % 3 === 0) {
          ctx.save();
          ctx.fillStyle = hexAlpha(ink.fill, 0.14);
          ctx.shadowColor = hexAlpha(ink.fill, 0.4);
          ctx.shadowBlur = 16;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 7.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = hexAlpha(p.near && ink.hi ? ink.hi : ink.fill, ink.nodeA);
        ctx.beginPath();
        ctx.arc(p.x, p.y, ink.nodeR, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced) raf = requestAnimationFrame(paint);
    };

    resize();
    paint(performance.now());
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [variant, tone]);

  return (
    <div
      ref={wrapRef}
      className={cn("pointer-events-none absolute inset-0", className)}
      aria-hidden
      data-mesh={variant}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}

function surfaceInk(surface: Surface, near: boolean) {
  switch (surface) {
    case "paper":
      return {
        stroke: BRAND.violet,
        fill: BRAND.violet,
        hi: near ? BRAND.green : null,
        lineA: near ? 0.55 : 0.25,
        nodeA: near ? 0.58 : 0.44,
        lineW: 0.85,
        nodeR: near ? 2.6 : 2.2,
        glow: false,
      };
    case "lavender":
      return {
        stroke: near ? "#4A3F78" : BRAND.violet,
        fill: near ? "#4A3F78" : BRAND.violet,
        hi: near ? BRAND.mint : BRAND.paper,
        lineA: near ? 0.52 : 0.42,
        nodeA: near ? 0.55 : 0.46,
        lineW: 0.9,
        nodeR: near ? 2.8 : 2.3,
        glow: false,
      };
    case "mint":
      return {
        stroke: BRAND.green,
        fill: BRAND.green,
        hi: null,
        lineA: near ? 0.52 : 0.4,
        nodeA: near ? 0.55 : 0.45,
        lineW: 0.9,
        nodeR: near ? 2.8 : 2.3,
        glow: false,
      };
    case "green":
      return {
        stroke: BRAND.mint,
        fill: BRAND.mint,
        hi: BRAND.paper,
        lineA: near ? 0.58 : 0.48,
        nodeA: near ? 0.6 : 0.5,
        lineW: 0.95,
        nodeR: near ? 2.9 : 2.4,
        glow: false,
      };
    case "field":
      return {
        stroke: near ? "#B5ACE8" : BRAND.lavender,
        fill: near ? "#B5ACE8" : BRAND.lavender,
        hi: BRAND.paper,
        lineA: near ? 0.74 : 0.48,
        nodeA: near ? 0.78 : 0.5,
        lineW: 1,
        nodeR: near ? 3.4 : 2.6,
        glow: true,
      };
    default: {
      const _n: never = surface;
      return _n;
    }
  }
}

type SurfaceHit = { r: DOMRect; name: Surface };

function readSurfaces(wrap: HTMLElement): SurfaceHit[] {
  const host = wrap.parentElement ?? wrap;
  const hits: SurfaceHit[] = [];
  for (const el of host.querySelectorAll("[data-mesh-surface]")) {
    const raw = el.getAttribute("data-mesh-surface");
    const name = asSurface(raw);
    if (!name) continue;
    hits.push({ r: el.getBoundingClientRect(), name });
  }
  return hits;
}

function asSurface(raw: string | null): Surface | null {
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
  wrap: HTMLElement,
  x: number,
  y: number,
  tone: Tone,
  nx: number,
): Surface {
  const wr = wrap.getBoundingClientRect();
  const px = wr.left + x;
  const py = wr.top + y;
  for (const hit of hits) {
    if (px < hit.r.left || px > hit.r.right || py < hit.r.top || py > hit.r.bottom) continue;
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

function hexAlpha(hex: string, alpha: number) {
  const n = hex.replace("#", "");
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`;
}
