import { useEffect, useRef } from "react";
import { EDGES, FACES, faceNormal, project, rotate, VERTS, type Vec3 } from "@/lib/octahedron-math";

/** Radio del huso/diamante (n < 1 → puntas + lados cóncavos). */
function spindleR(y: number) {
  const t = Math.min(1, Math.abs(y));
  const n = 0.58;
  return (1 - t ** n) ** (1 / n);
}

function drawSpindle(
  ctx: CanvasRenderingContext2D,
  yaw: number,
  pitch: number,
  scale: number,
  cx: number,
  cy: number,
) {
  const rings = 16;
  const segs = 18;
  const h = 0.7;
  const maxR = 0.4;
  const tris: { pts: ReturnType<typeof project>[]; depth: number; lit: number }[] = [];

  const at = (ri: number, si: number): Vec3 => {
    const y = (ri / rings) * 2 * h - h;
    const r = maxR * spindleR(y / h);
    const a = (si / segs) * Math.PI * 2;
    return [r * Math.cos(a), y, r * Math.sin(a)];
  };

  for (let i = 0; i < rings; i++) {
    for (let s = 0; s < segs; s++) {
      const p00 = at(i, s);
      const p10 = at(i, s + 1);
      const p01 = at(i + 1, s);
      const p11 = at(i + 1, s + 1);
      const faces: [Vec3, Vec3, Vec3][] = [
        [p00, p10, p11],
        [p00, p11, p01],
      ];
      for (const [a, b, c] of faces) {
        const ra = rotate(a, yaw, pitch);
        const rb = rotate(b, yaw, pitch);
        const rc = rotate(c, yaw, pitch);
        const n = faceNormal(ra, rb, rc);
        if (n[2] <= 0.02) continue;
        tris.push({
          pts: [project(ra, scale, cx, cy), project(rb, scale, cx, cy), project(rc, scale, cx, cy)],
          depth: (ra[2] + rb[2] + rc[2]) / 3,
          lit: n[2],
        });
      }
    }
  }

  tris.sort((a, b) => a.depth - b.depth);
  for (const tri of tris) {
    const [p0, p1, p2] = tri.pts;
    if (!p0 || !p1 || !p2) continue;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.closePath();
    ctx.fillStyle = `oklch(0.86 0.2 142 / ${0.08 + tri.lit * 0.22})`;
    ctx.strokeStyle = `oklch(0.88 0.22 142 / ${0.18 + tri.lit * 0.35})`;
    ctx.lineWidth = 0.6;
    ctx.fill();
    ctx.stroke();
  }

  const top = project(rotate([0, h, 0], yaw, pitch), scale, cx, cy);
  const bot = project(rotate([0, -h, 0], yaw, pitch), scale, cx, cy);
  ctx.beginPath();
  ctx.setLineDash([3, 4]);
  ctx.moveTo(top.x, top.y);
  ctx.lineTo(bot.x, bot.y);
  ctx.strokeStyle = "oklch(0.86 0.16 142 / 0.45)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.setLineDash([]);

  const mark = (y: number) => {
    const p = project(rotate([0, y, 0], yaw, pitch), scale, cx, cy);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = "oklch(0.74 0.14 72)";
    ctx.fill();
  };
  mark(h * 0.78);
  mark(-h * 0.78);
}

/**
 * Octaedro: jaula verde + núcleo en huso/diamante (la forma del logo).
 * Arrastrar o flechas para girar.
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

    const paint = () => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) * 0.32;
      const pts = VERTS.map((v) => project(rotate(v, yaw.v, pitch.v), scale, cx, cy));

      drawSpindle(ctx, yaw.v, pitch.v, scale, cx, cy);

      const faces = FACES.map((f) => {
        const rv: Vec3[] = f.map((idx) => rotate(VERTS[idx] ?? [0, 0, 0], yaw.v, pitch.v));
        const a = rv[0] ?? [0, 0, 0];
        const b = rv[1] ?? [0, 0, 0];
        const c = rv[2] ?? [0, 0, 0];
        return { f, n: faceNormal(a, b, c), depth: (a[2] + b[2] + c[2]) / 3 };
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
        ctx.fillStyle = `oklch(0.84 0.21 142 / ${0.03 + face.n[2] * 0.05})`;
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
        aria-label="Octaedro interactivo: arrastra o usa las flechas para girarlo."
        className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
      />
      <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
        Arrastra para girar
      </p>
    </div>
  );
}
