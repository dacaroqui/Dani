import { useEffect, useRef } from "react";
import { BRAND } from "@/lib/brand";
import {
  buildTriMesh,
  cursorPush,
  followActivity,
  nodeDrift,
} from "@/lib/mesh-membrane";
import { cn } from "@/lib/utils";

const NODE_COLORS = [BRAND.violet, BRAND.lavender, BRAND.green, BRAND.mint, BRAND.paper] as const;
const LINE_COLORS = [BRAND.violet, BRAND.lavender, BRAND.green] as const;

type Variant = "hero" | "thread" | "band";

/**
 * Malla de puntos y aristas en triángulos. Degradé súper tenue de la
 * paleta, deriva orgánica y un empujón suave cerca del cursor.
 */
export function GeometricMesh({
  className,
  variant = "thread",
}: {
  className?: string | undefined;
  variant?: Variant;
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
    const density = variant === "hero" ? { cols: 14, rows: 9 } : { cols: 10, rows: 7 };
    const amp = variant === "hero" ? 0.014 : 0.01;
    const lineAlpha = variant === "hero" ? 0.024 : variant === "band" ? 0.02 : 0.016;
    const nodeAlpha = variant === "hero" ? 0.04 : 0.028;
    const nodeR = variant === "hero" ? 1.1 : 0.9;

    const graph = buildTriMesh(density.cols, density.rows);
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
      const wash = ctx.createLinearGradient(0, 0, w, h);
      wash.addColorStop(0, "rgba(96, 86, 139, 0.006)");
      wash.addColorStop(0.45, "rgba(144, 132, 218, 0.004)");
      wash.addColorStop(0.72, "rgba(52, 115, 86, 0.005)");
      wash.addColorStop(1, "rgba(209, 241, 174, 0.005)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, w, h);

      const pts = graph.nodes.map((n) => {
        const drift = reduced ? { dx: 0, dy: 0 } : nodeDrift(t, n.phase, amp);
        const push = reduced
          ? { dx: 0, dy: 0, w: 0 }
          : cursorPush(n.x, n.y, mouse.x, mouse.y, 0.16, 0.034 + mouse.activity * 0.02);
        return {
          x: (n.x + drift.dx + push.dx) * w,
          y: (n.y + drift.dy + push.dy) * h,
          hue: n.hue,
          near: push.w,
        };
      });

      ctx.lineWidth = 0.7;
      for (const [ia, ib] of graph.edges) {
        const a = pts[ia];
        const b = pts[ib];
        if (!a || !b) continue;
        const color = LINE_COLORS[(a.hue + b.hue) % LINE_COLORS.length] ?? BRAND.violet;
        const extra = Math.min(0.12, (a.near + b.near) * 0.18);
        ctx.strokeStyle = hexAlpha(color, lineAlpha + extra);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      for (const p of pts) {
        const color = NODE_COLORS[p.hue] ?? BRAND.violet;
        ctx.fillStyle = hexAlpha(color, nodeAlpha + p.near * 0.2);
        ctx.beginPath();
        ctx.arc(p.x, p.y, nodeR + p.near * 0.8, 0, Math.PI * 2);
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
  }, [variant]);

  return (
    <div ref={wrapRef} className={cn("pointer-events-none absolute inset-0", className)} aria-hidden>
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}

function hexAlpha(hex: string, alpha: number) {
  const n = hex.replace("#", "");
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`;
}
