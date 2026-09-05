import { useEffect, useRef, useState } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { useKeepInView } from "@/hooks/use-keep-in-view";
import { rotate, type Vec3 } from "@/lib/octahedron-math";
import { scenarios } from "@/content";

/** Cámara más cerca que el octaedro: el frente sale del plano. */
function projectNear(v: Vec3, scale: number, cx: number, cy: number) {
  const persp = 1.45 / (1.85 + v[2]);
  return { x: cx + v[0] * scale * persp, y: cy - v[1] * scale * persp, z: v[2], persp };
}

function ringPts(yaw: number, pitch: number, scale: number, cx: number, cy: number, segs = 64) {
  return Array.from({ length: segs }, (_, i) => {
    const a = (i / segs) * Math.PI * 2;
    return projectNear(rotate([Math.cos(a), 0, Math.sin(a)], yaw, pitch), scale, cx, cy);
  });
}

export function Crisis() {
  const { ref, visible } = useReveal<HTMLElement>(0.15);
  const [active, setActive] = useState(scenarios[0]?.id ?? "");
  const [hover, setHover] = useState<string | null>(null);
  const panelRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const activeRef = useRef(active);
  const hoverRef = useRef(hover);
  activeRef.current = active;
  hoverRef.current = hover;
  useKeepInView(panelRef, active);

  const current = scenarios.find((n) => n.id === (hover ?? active)) ?? scenarios[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const yaw = { v: 0.4 };
    const pitch = { v: 0.92 };
    const drag = { on: false, x: 0, y: 0, yaw: 0, pitch: 0, moved: false };
    const hits: { id: string; x: number; y: number; r: number }[] = [];
    let raf = 0;

    const fit = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const paint = () => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h * 0.52;
      const scale = Math.min(w, h) * 0.38;
      hits.length = 0;

      const floor = ringPts(yaw.v, pitch.v, scale, cx, cy);
      ctx.beginPath();
      floor.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.closePath();
      ctx.fillStyle = "oklch(0.84 0.21 142 / 0.06)";
      ctx.fill();
      ctx.setLineDash([5, 6]);
      ctx.strokeStyle = "oklch(1 0 0 / 0.22)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      const nodes = scenarios.map((s, i) => {
        const a = (i / scenarios.length) * Math.PI * 2 - Math.PI / 2;
        const world: Vec3 = [Math.cos(a), 0.02, Math.sin(a)];
        const r = rotate(world, yaw.v, pitch.v);
        return { s, r, p: projectNear(r, scale, cx, cy) };
      });
      nodes.sort((a, b) => a.r[2] - b.r[2]);

      const origin = projectNear(rotate([0, 0.08, 0], yaw.v, pitch.v), scale, cx, cy);

      for (const n of nodes) {
        ctx.beginPath();
        ctx.moveTo(origin.x, origin.y);
        ctx.lineTo(n.p.x, n.p.y);
        ctx.strokeStyle = n.s.id === (hoverRef.current ?? activeRef.current)
          ? `oklch(0.84 0.21 142 / ${0.35 + n.p.persp * 0.4})`
          : `oklch(1 0 0 / ${0.08 + n.p.persp * 0.12})`;
        ctx.lineWidth = (n.s.id === (hoverRef.current ?? activeRef.current) ? 1.8 : 1) * n.p.persp;
        ctx.stroke();
      }

      const coreR = 22 * origin.persp;
      const core = ctx.createRadialGradient(origin.x - 6, origin.y - 8, 2, origin.x, origin.y, coreR);
      core.addColorStop(0, "oklch(0.9 0.22 142)");
      core.addColorStop(0.45, "oklch(0.55 0.12 142)");
      core.addColorStop(1, "oklch(0.2 0.04 142 / 0.9)");
      ctx.beginPath();
      ctx.arc(origin.x, origin.y + coreR * 0.55, coreR * 1.15, 0, Math.PI * 2);
      ctx.fillStyle = "oklch(0 0 0 / 0.28)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(origin.x, origin.y, coreR, 0, Math.PI * 2);
      ctx.fillStyle = core;
      ctx.fill();
      ctx.strokeStyle = "oklch(0.88 0.22 142 / 0.85)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = "oklch(0.95 0.02 142)";
      ctx.font = `${Math.max(8, 9 * origin.persp)}px "Space Grotesk", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("INTERACCIÓN", origin.x, origin.y);

      for (const n of nodes) {
        const lit = n.s.id === (hoverRef.current ?? activeRef.current);
        const r = (lit ? 11 : 7.5) * n.p.persp * n.p.persp;
        hits.push({ id: n.s.id, x: n.p.x, y: n.p.y, r: Math.max(14, r + 10) });

        ctx.beginPath();
        ctx.ellipse(n.p.x, n.p.y + r * 1.6, r * 1.5, r * 0.4, 0, 0, Math.PI * 2);
        ctx.fillStyle = `oklch(0 0 0 / ${0.18 + n.p.persp * 0.2})`;
        ctx.fill();

        const ball = ctx.createRadialGradient(n.p.x - r * 0.35, n.p.y - r * 0.4, 1, n.p.x, n.p.y, r);
        if (lit) {
          ball.addColorStop(0, "oklch(0.95 0.2 142)");
          ball.addColorStop(1, "oklch(0.55 0.18 142)");
        } else {
          ball.addColorStop(0, `oklch(0.75 0.04 142 / ${0.35 + n.p.persp * 0.5})`);
          ball.addColorStop(1, `oklch(0.28 0.03 142 / ${0.4 + n.p.persp * 0.35})`);
        }
        ctx.beginPath();
        ctx.arc(n.p.x, n.p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = ball;
        ctx.fill();

        ctx.fillStyle = lit ? "oklch(0.96 0.01 142)" : `oklch(0.78 0.01 142 / ${0.35 + n.p.persp * 0.55})`;
        ctx.font = `${Math.max(9, 11 * n.p.persp)}px "Space Grotesk", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(n.s.short, n.p.x, n.p.y + r + 4);
      }
    };

    const tick = () => {
      if (!reduced && !drag.on) yaw.v += 0.006;
      paint();
      raf = requestAnimationFrame(tick);
    };

    const hitAt = (x: number, y: number) => {
      const rect = canvas.getBoundingClientRect();
      const px = x - rect.left;
      const py = y - rect.top;
      let best: (typeof hits)[number] | null = null;
      let bestD = 999;
      for (const h of hits) {
        const d = Math.hypot(h.x - px, h.y - py);
        if (d < h.r && d < bestD) {
          best = h;
          bestD = d;
        }
      }
      return best;
    };

    const onPointerDown = (e: PointerEvent) => {
      canvas.setPointerCapture(e.pointerId);
      drag.on = true;
      drag.moved = false;
      drag.x = e.clientX;
      drag.y = e.clientY;
      drag.yaw = yaw.v;
      drag.pitch = pitch.v;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (drag.on) {
        if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) drag.moved = true;
        yaw.v = drag.yaw + (e.clientX - drag.x) * 0.01;
        pitch.v = Math.max(0.45, Math.min(1.15, drag.pitch + (e.clientY - drag.y) * 0.008));
        return;
      }
      const h = hitAt(e.clientX, e.clientY);
      setHover(h?.id ?? null);
      canvas.style.cursor = h ? "pointer" : "grab";
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!drag.moved) {
        const h = hitAt(e.clientX, e.clientY);
        if (h) setActive(h.id);
      }
      drag.on = false;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") yaw.v -= 0.14;
      if (e.key === "ArrowRight") yaw.v += 0.14;
      if (e.key === "ArrowUp") pitch.v = Math.min(1.15, pitch.v + 0.08);
      if (e.key === "ArrowDown") pitch.v = Math.max(0.45, pitch.v - 0.08);
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("keydown", onKey);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <section id="crisis" ref={ref} className="border-t border-border">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="reveal" data-visible={visible}>
          <p className="eyebrow">06 — Crisis</p>
          <h2 className="font-display mt-6 max-w-[16ch] text-4xl leading-[1.05] md:text-6xl">
            La sala se sale del plan.
          </h2>
          <p className="mt-6 max-w-xl text-muted-foreground">
            En el centro, la interacción. Gira la figura y toca un nodo: cada escenario pide una
            decisión, no otra dinámica.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div ref={wrapRef} className="relative mx-auto h-[min(72vw,540px)] w-full max-w-[560px]">
            <canvas
              ref={canvasRef}
              tabIndex={0}
              role="img"
              aria-label="Sala en 3D: arrastra para girar, pulsa un nodo para leer el escenario."
              className="h-full w-full touch-none"
            />
          </div>

          <article
            ref={panelRef}
            className="rounded-2xl border border-border bg-card p-8 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] lg:sticky lg:top-28 md:p-10"
          >
            <p className="eyebrow">Escenario</p>
            <h3 className="font-display mt-4 text-3xl md:text-4xl">{current?.label}</h3>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{current?.text}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
