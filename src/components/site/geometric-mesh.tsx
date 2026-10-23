import { useEffect, useRef } from "react";
import { BRAND } from "@/lib/brand";
import {
  buildEdgeMesh,
  buildSparseMesh,
  cursorPush,
  followActivity,
  nodeDrift,
} from "@/lib/mesh-membrane";
import { cn } from "@/lib/utils";

type Variant = "hero" | "thread" | "band" | "edge";
type Tone = "paper" | "green" | "gradient";

const REST_LINE = 0.12;
const REST_NODE = 0.16;
const NEAR_LINE = 0.26;
const NEAR_NODE = 0.28;
const HALO_PX = 140;

/**
 * Constelación whisper: 7–15 punticos y líneas de pelo. Nunca rellena
 * polígonos. El color se adapta solo en el halo del cursor.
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
    const graph = variant === "edge" ? buildEdgeMesh() : buildSparseMesh();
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

      const halo = readHalo(wrap, mouse.x, mouse.y, tone);
      const pts = graph.nodes.map((n) => {
        const drift = reduced ? { dx: 0, dy: 0 } : nodeDrift(t, n.phase, 0.008);
        const push = reduced
          ? { dx: 0, dy: 0, w: 0 }
          : cursorPush(n.x, n.y, mouse.x, mouse.y, 0.12, 0.02 + mouse.activity * 0.012);
        const x = (n.x + drift.dx + push.dx) * w;
        const y = (n.y + drift.dy + push.dy) * h;
        const distPx = Math.hypot(x - mouse.x * w, y - mouse.y * h);
        return { x, y, hue: n.hue, near: push.w, close: distPx < HALO_PX };
      });

      ctx.lineWidth = 0.7;
      ctx.lineCap = "round";
      for (const [ia, ib] of graph.edges) {
        const a = pts[ia];
        const b = pts[ib];
        if (!a || !b) continue;
        const hot = a.close || b.close;
        const color = hot ? halo : BRAND.violet;
        const alpha = hot ? NEAR_LINE : REST_LINE;
        ctx.strokeStyle = hexAlpha(color, alpha);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      for (const p of pts) {
        const color = p.close ? halo : restNode(p.hue);
        ctx.fillStyle = hexAlpha(color, p.close ? NEAR_NODE : REST_NODE);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.close ? 2.3 : 1.8, 0, Math.PI * 2);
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

function restNode(hue: number) {
  const colors = [BRAND.violet, BRAND.lavender, BRAND.green, BRAND.mint] as const;
  return colors[hue % colors.length] ?? BRAND.violet;
}

function readHalo(wrap: HTMLElement, mx: number, my: number, tone: Tone) {
  const host = wrap.parentElement ?? wrap;
  const wr = wrap.getBoundingClientRect();
  const px = wr.left + mx * wr.width;
  const py = wr.top + my * wr.height;
  for (const el of host.querySelectorAll("[data-mesh-surface]")) {
    const r = el.getBoundingClientRect();
    if (px < r.left || px > r.right || py < r.top || py > r.bottom) continue;
    const surface = el.getAttribute("data-mesh-surface");
    switch (surface) {
      case "lavender":
        return "#60568B";
      case "mint":
        return "#347356";
      case "green":
        return "#D1F1AE";
      case "violet":
        return "#9084DA";
      default:
        return BRAND.violet;
    }
  }
  switch (tone) {
    case "green":
      return "#D1F1AE";
    case "gradient":
      return mx < 0.5 ? "#9084DA" : "#D1F1AE";
    case "paper":
      return BRAND.violet;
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
