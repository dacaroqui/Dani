import { useEffect, useRef } from "react";
import {
  buildConvergeMesh,
  buildRadiateMesh,
  buildTriMesh,
  contrastForSurface,
  cursorPush,
  followActivity,
  isMeshSurface,
  nearestNodeIndices,
  nodeDrift,
  surfaceAtPoint,
  toneToSurface,
  type MeshBlob,
  type MeshGraph,
  type MeshSurface,
  type MeshZone,
} from "@/lib/mesh-membrane";
import { cn } from "@/lib/utils";

export type MeshVariant =
  | "hero"
  | "thread"
  | "band"
  | "strategy"
  | "radiate"
  | "converge"
  | "page";

export type MeshTone = MeshSurface | "gradient" | "hero";

type Cfg = {
  cols: number;
  rows: number;
  amp: number;
  radius: number;
  strength: number;
  lineW: number;
  nodeR: number;
  spokes: number;
  spokeDist: number;
  triangles: boolean;
  boost: number;
};

function variantConfig(variant: MeshVariant): Cfg {
  switch (variant) {
    case "hero":
      return {
        cols: 16,
        rows: 10,
        amp: 0.012,
        radius: 0.18,
        strength: 0.044,
        lineW: 0.9,
        nodeR: 1.3,
        spokes: 7,
        spokeDist: 0.24,
        triangles: true,
        boost: 1,
      };
    case "strategy":
      return {
        cols: 18,
        rows: 12,
        amp: 0.016,
        radius: 0.24,
        strength: 0.058,
        lineW: 1.05,
        nodeR: 1.45,
        spokes: 8,
        spokeDist: 0.3,
        triangles: true,
        boost: 1.15,
      };
    case "radiate":
      return {
        cols: 16,
        rows: 8,
        amp: 0.01,
        radius: 0.22,
        strength: 0.05,
        lineW: 0.95,
        nodeR: 1.35,
        spokes: 8,
        spokeDist: 0.28,
        triangles: true,
        boost: 2.1,
      };
    case "converge":
      return {
        cols: 14,
        rows: 9,
        amp: 0.012,
        radius: 0.2,
        strength: 0.05,
        lineW: 0.95,
        nodeR: 1.3,
        spokes: 7,
        spokeDist: 0.26,
        triangles: true,
        boost: 1.05,
      };
    case "page":
      return {
        cols: 13,
        rows: 9,
        amp: 0.011,
        radius: 0.17,
        strength: 0.038,
        lineW: 0.8,
        nodeR: 1.1,
        spokes: 6,
        spokeDist: 0.2,
        triangles: true,
        boost: 1,
      };
    case "band":
      return {
        cols: 12,
        rows: 6,
        amp: 0.01,
        radius: 0.22,
        strength: 0.042,
        lineW: 0.85,
        nodeR: 1.15,
        spokes: 6,
        spokeDist: 0.26,
        triangles: true,
        boost: 1,
      };
    case "thread":
      return {
        cols: 11,
        rows: 8,
        amp: 0.01,
        radius: 0.15,
        strength: 0.03,
        lineW: 0.7,
        nodeR: 0.95,
        spokes: 5,
        spokeDist: 0.18,
        triangles: false,
        boost: 1,
      };
    default: {
      const _n: never = variant;
      return _n;
    }
  }
}

function defaultTone(variant: MeshVariant): MeshTone {
  switch (variant) {
    case "hero":
      return "hero";
    case "strategy":
      return "green";
    case "radiate":
      return "paper";
    case "converge":
      return "gradient";
    case "page":
    case "band":
    case "thread":
      return "paper";
    default: {
      const _n: never = variant;
      return _n;
    }
  }
}

/**
 * Malla de puntos, aristas y triángulos. El color se adapta a la
 * superficie debajo (franjas, círculos o tono de sección). El cursor
 * empuja nodos cercanos y abre radios geométricos.
 */
export function GeometricMesh({
  className,
  variant = "thread",
  tone,
}: {
  className?: string | undefined;
  variant?: MeshVariant;
  tone?: MeshTone | undefined;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const resolvedTone = tone ?? defaultTone(variant);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cfg = variantConfig(variant);
    const host = wrap.parentElement ?? wrap;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, activity: 0, last: 0, inside: false };
    let origin = { x: 0.28, y: 0.42 };
    let graph = makeGraph(variant, cfg, origin);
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
      mouse.inside = mouse.tx >= -0.02 && mouse.tx <= 1.02 && mouse.ty >= -0.02 && mouse.ty <= 1.02;
    };

    const paint = (now: number) => {
      if (!running) return;
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      if (w < 2 || h < 2) {
        if (!reduced) raf = requestAnimationFrame(paint);
        return;
      }
      const t = now / 1000;
      const dt = mouse.last ? Math.min(0.05, (now - mouse.last) / 1000) : 0.016;
      mouse.last = now;

      const nextOrigin = readOrigin(host, wrap, origin);
      if (Math.hypot(nextOrigin.x - origin.x, nextOrigin.y - origin.y) > 0.012) {
        origin = nextOrigin;
        graph = makeGraph(variant, cfg, origin);
      }

      const zones = resolvedTone === "hero" ? readZones(host, wrap) : { zones: [], blobs: [] };
      const speed = Math.hypot(mouse.tx - mouse.x, mouse.ty - mouse.y);
      mouse.activity = followActivity(mouse.activity, mouse.inside ? speed : 0, dt);
      mouse.x += (mouse.tx - mouse.x) * 0.14;
      mouse.y += (mouse.ty - mouse.y) * 0.14;

      ctx.clearRect(0, 0, w, h);

      const pts = graph.nodes.map((n) => {
        const wave =
          variant === "radiate"
            ? Math.sin(t * 1.5 - Math.hypot(n.x - origin.x, n.y - origin.y) * 9) * 0.007
            : 0;
        const pull =
          variant === "converge" && mouse.activity > 0.04
            ? mouse.activity * 0.018
            : 0;
        const drift = reduced ? { dx: 0, dy: 0 } : nodeDrift(t, n.phase, cfg.amp);
        const push = reduced
          ? { dx: 0, dy: 0, w: 0 }
          : cursorPush(
              n.x,
              n.y,
              mouse.x,
              mouse.y,
              cfg.radius,
              cfg.strength + mouse.activity * 0.024,
            );
        const nx = n.x + drift.dx + push.dx;
        const ny = n.y + drift.dy + push.dy + wave;
        const px = nx + (origin.x - nx) * pull * -1;
        const py = ny + (origin.y - ny) * pull * -1;
        const sampleX = clampUnit(n.x);
        const sampleY = clampUnit(n.y);
        const surface =
          resolvedTone === "hero"
            ? surfaceAtPoint(sampleX, sampleY, zones.blobs, zones.zones, "paper")
            : toneToSurface(resolvedTone, sampleX);
        return {
          x: clampUnit(px) * w,
          y: clampUnit(py) * h,
          nx: sampleX,
          ny: sampleY,
          hue: n.hue,
          near: mouse.inside ? push.w : push.w * 0.25,
          surface,
        };
      });

      if (cfg.triangles) {
        for (const [ia, ib, ic] of graph.faces) {
          const a = pts[ia];
          const b = pts[ib];
          const c = pts[ic];
          if (!a || !b || !c) continue;
          const near = Math.max(a.near, b.near, c.near);
          if (near < 0.1) continue;
          const pal = contrastForSurface(a.surface);
          ctx.fillStyle = hexAlpha(pal.lines[0] ?? "#60568B", 0.045 * cfg.boost + near * 0.1);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.lineTo(c.x, c.y);
          ctx.closePath();
          ctx.fill();
        }
      }

      ctx.lineWidth = cfg.lineW;
      ctx.lineCap = "round";
      for (const [ia, ib] of graph.edges) {
        const a = pts[ia];
        const b = pts[ib];
        if (!a || !b) continue;
        const midX = (a.nx + b.nx) / 2;
        const midY = (a.ny + b.ny) / 2;
        const surface =
          resolvedTone === "hero"
            ? surfaceAtPoint(midX, midY, zones.blobs, zones.zones, "paper")
            : toneToSurface(resolvedTone, midX);
        const pal = contrastForSurface(surface);
        const color = pal.lines[(a.hue + b.hue) % pal.lines.length] ?? pal.lines[0]!;
        const extra = Math.min(pal.nearLine, (a.near + b.near) * 0.42);
        ctx.strokeStyle = hexAlpha(color, (pal.lineAlpha + extra) * cfg.boost);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      if (mouse.inside && mouse.activity > 0.02) {
        const mx = mouse.x;
        const my = mouse.y;
        const surface =
          resolvedTone === "hero"
            ? surfaceAtPoint(mx, my, zones.blobs, zones.zones, "paper")
            : toneToSurface(resolvedTone, mx);
        const pal = contrastForSurface(surface);
        const near = nearestNodeIndices(
          pts.map((p) => ({ x: p.nx, y: p.ny })),
          mx,
          my,
          cfg.spokes,
          cfg.spokeDist + mouse.activity * 0.08,
        );
        ctx.lineWidth = cfg.lineW + 0.35;
        for (let i = 0; i < near.length; i++) {
          const p = pts[near[i]!];
          if (!p) continue;
          const color = pal.lines[i % pal.lines.length] ?? pal.nodes[0]!;
          ctx.strokeStyle = hexAlpha(color, (pal.nearLine * 0.85 + mouse.activity * 0.2) * cfg.boost);
          ctx.beginPath();
          ctx.moveTo(mx * w, my * h);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
          if (i > 0) {
            const prev = pts[near[i - 1]!];
            if (prev) {
              ctx.fillStyle = hexAlpha(color, 0.06 * cfg.boost + mouse.activity * 0.05);
              ctx.beginPath();
              ctx.moveTo(mx * w, my * h);
              ctx.lineTo(prev.x, prev.y);
              ctx.lineTo(p.x, p.y);
              ctx.closePath();
              ctx.fill();
            }
          }
        }
        ctx.fillStyle = hexAlpha(pal.nodes[0] ?? "#F2F2F2", 0.55 * cfg.boost);
        ctx.beginPath();
        ctx.arc(mx * w, my * h, 2.2 + mouse.activity * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const p of pts) {
        const pal = contrastForSurface(p.surface);
        const color = pal.nodes[p.hue % pal.nodes.length] ?? pal.nodes[0]!;
        ctx.fillStyle = hexAlpha(color, (pal.nodeAlpha + p.near * pal.nearNode) * cfg.boost);
        ctx.beginPath();
        ctx.arc(p.x, p.y, cfg.nodeR + p.near * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced) raf = requestAnimationFrame(paint);
    };

    resize();
    paint(performance.now());
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const moveHandler = reduced
      ? (e: PointerEvent) => {
          onMove(e);
          paint(performance.now());
        }
      : onMove;
    window.addEventListener("pointermove", moveHandler, { passive: true });

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", moveHandler);
    };
  }, [variant, resolvedTone]);

  return (
    <div
      ref={wrapRef}
      className={cn("pointer-events-none absolute inset-0", className)}
      aria-hidden
      data-mesh={variant}
      data-mesh-tone={resolvedTone}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}

function makeGraph(variant: MeshVariant, cfg: Cfg, origin: { x: number; y: number }): MeshGraph {
  switch (variant) {
    case "radiate":
      return buildRadiateMesh(origin.x, origin.y, 16, 8);
    case "converge":
      return buildConvergeMesh(origin.x, origin.y, cfg.cols, cfg.rows);
    case "hero":
    case "strategy":
    case "page":
    case "band":
    case "thread":
      return buildTriMesh(cfg.cols, cfg.rows);
    default: {
      const _n: never = variant;
      return _n;
    }
  }
}

function readOrigin(host: HTMLElement, wrap: HTMLElement, fallback: { x: number; y: number }) {
  const el = host.querySelector("[data-mesh-origin]");
  if (!el) return fallback;
  const wr = wrap.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  if (wr.width < 1 || wr.height < 1) return fallback;
  return {
    x: clampUnit((r.left + r.width / 2 - wr.left) / wr.width),
    y: clampUnit((r.top + r.height / 2 - wr.top) / wr.height),
  };
}

function readZones(host: HTMLElement, wrap: HTMLElement): { zones: MeshZone[]; blobs: MeshBlob[] } {
  const wr = wrap.getBoundingClientRect();
  const zones: MeshZone[] = [];
  const blobs: MeshBlob[] = [];
  if (wr.width < 1 || wr.height < 1) return { zones, blobs };
  for (const el of host.querySelectorAll("[data-mesh-circle]")) {
    const surface = surfaceFromEl(el);
    if (!surface) continue;
    const r = el.getBoundingClientRect();
    blobs.push({
      surface,
      x: (r.left + r.width / 2 - wr.left) / wr.width,
      y: (r.top + r.height / 2 - wr.top) / wr.height,
      rx: r.width / 2 / wr.width,
      ry: r.height / 2 / wr.height,
    });
  }
  for (const el of host.querySelectorAll("[data-mesh-surface]")) {
    if (el.hasAttribute("data-mesh-circle")) continue;
    const surface = surfaceFromEl(el);
    if (!surface) continue;
    const r = el.getBoundingClientRect();
    zones.push({
      surface,
      left: (r.left - wr.left) / wr.width,
      right: (r.right - wr.left) / wr.width,
      top: (r.top - wr.top) / wr.height,
      bottom: (r.bottom - wr.top) / wr.height,
    });
  }
  return { zones, blobs };
}

function surfaceFromEl(el: Element): MeshSurface | null {
  const raw = el.getAttribute("data-mesh-surface") ?? el.getAttribute("data-mesh-circle");
  if (!raw || !isMeshSurface(raw)) return null;
  return raw;
}

function clampUnit(n: number) {
  return Math.max(-0.04, Math.min(1.04, n));
}

function hexAlpha(hex: string, alpha: number) {
  const n = hex.replace("#", "");
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`;
}
