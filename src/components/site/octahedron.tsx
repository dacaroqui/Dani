import { useEffect, useRef } from "react";
import { EDGES, FACES, faceNormal, project, rotate, VERTS, type Vec3 } from "@/lib/octahedron-math";

/**
 * Octaedro: fuera geométrico, dentro orgánico.
 * Arrastrar / tocar para girar. Sin motor 3D — proyección 2D a propósito.
 */
export function Octahedron({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const yaw = { v: 0.55 };
    const pitch = { v: 0.35 };
    const drag = { on: false, x: 0, y: 0, yaw: 0, pitch: 0 };
    let raf = 0;
    let t = 0;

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

    const drawOrganic = (cx: number, cy: number, scale: number, time: number) => {
      const petals = 7;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const wobble =
          0.72 +
          0.12 * Math.sin(a * petals + time * 0.8) +
          0.06 * Math.sin(a * 3 - time * 1.1);
        const r = scale * 0.42 * wobble;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r * 0.86;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      const g = ctx.createRadialGradient(0, 0, scale * 0.04, 0, 0, scale * 0.48);
      g.addColorStop(0, "oklch(0.92 0.22 140 / 0.85)");
      g.addColorStop(0.45, "oklch(0.78 0.18 145 / 0.35)");
      g.addColorStop(1, "oklch(0.7 0.1 150 / 0)");
      ctx.fillStyle = g;
      ctx.fill();
      ctx.restore();
    };

    const paint = () => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) * 0.32;
      const pts = VERTS.map((v) => project(rotate(v, yaw.v, pitch.v), scale, cx, cy));

      drawOrganic(cx, cy, scale, t);

      const faces = FACES.map((f, i) => {
        const rv: Vec3[] = f.map((idx) => rotate(VERTS[idx] ?? [0, 0, 0], yaw.v, pitch.v));
        const a = rv[0] ?? [0, 0, 0];
        const b = rv[1] ?? [0, 0, 0];
        const c = rv[2] ?? [0, 0, 0];
        const n = faceNormal(a, b, c);
        const depth = (a[2] + b[2] + c[2]) / 3;
        return { f, i, n, depth };
      }).sort((x, y) => x.depth - y.depth);

      for (const face of faces) {
        if (face.n[2] <= 0.02) continue;
        const p0 = pts[face.f[0]];
        const p1 = pts[face.f[1]];
        const p2 = pts[face.f[2]];
        if (!p0 || !p1 || !p2) continue;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.closePath();
        ctx.fillStyle = `oklch(0.84 0.21 142 / ${0.04 + face.n[2] * 0.07})`;
        ctx.fill();
      }

      ctx.lineCap = "round";
      for (const [ia, ib] of EDGES) {
        const a = pts[ia];
        const b = pts[ib];
        if (!a || !b) continue;
        const midz = (a.z + b.z) / 2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = midz > 0 ? "oklch(0.88 0.22 142 / 0.95)" : "oklch(0.8 0.12 142 / 0.28)";
        ctx.lineWidth = midz > 0 ? 1.6 : 1;
        ctx.stroke();
      }

      for (const p of pts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z > 0 ? 3.2 : 2, 0, Math.PI * 2);
        ctx.fillStyle = p.z > 0 ? "oklch(0.9 0.24 140)" : "oklch(0.7 0.08 142 / 0.45)";
        ctx.fill();
      }
    };

    const tick = () => {
      if (!reduced && !drag.on) {
        yaw.v += 0.004;
        pitch.v = 0.32 + Math.sin(t * 0.35) * 0.08;
      }
      t += 0.016;
      paint();
      raf = requestAnimationFrame(tick);
    };

    const down = (x: number, y: number) => {
      drag.on = true;
      drag.x = x;
      drag.y = y;
      drag.yaw = yaw.v;
      drag.pitch = pitch.v;
    };
    const move = (x: number, y: number) => {
      if (!drag.on) return;
      yaw.v = drag.yaw + (x - drag.x) * 0.008;
      pitch.v = Math.max(-1.1, Math.min(1.1, drag.pitch + (y - drag.y) * 0.008));
    };
    const up = () => {
      drag.on = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      canvas.setPointerCapture(e.pointerId);
      down(e.clientX, e.clientY);
    };
    const onPointerMove = (e: PointerEvent) => move(e.clientX, e.clientY);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") yaw.v -= 0.12;
      if (e.key === "ArrowRight") yaw.v += 0.12;
      if (e.key === "ArrowUp") pitch.v = Math.min(1.1, pitch.v + 0.08);
      if (e.key === "ArrowDown") pitch.v = Math.max(-1.1, pitch.v - 0.08);
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("keydown", onKey);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      canvas.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="img"
        aria-label="Octaedro interactivo: arrastra o usa las flechas para girarlo. Fuera geométrico, dentro orgánico."
        className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
      />
      <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
        Arrastra para girar
      </p>
    </div>
  );
}
