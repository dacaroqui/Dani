import { useEffect, useRef } from "react";

const COLS = 11;
const ROWS = 13;

type Vert = { u: number; v: number; ph: number };

function verts(): Vert[] {
  const list: Vert[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      list.push({
        u: c / (COLS - 1),
        v: r / (ROWS - 1),
        ph: (c * 0.7 + r * 1.1) % Math.PI * 2,
      });
    }
  }
  return list;
}

export function HeroMesh() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mesh = verts();
    const mouse = { x: 0.5, y: 0.5, on: false };
    let t = 0;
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

      const pts = mesh.map((v) => {
        const wave = reduced
          ? 0
          : Math.sin(t * 1.05 + v.u * 4.2 + v.v * 3.1 + v.ph) * 0.032 +
            Math.sin(t * 0.48 - v.u * 2.4 + v.v * 1.7) * 0.018;
        const dx = mouse.x - v.u;
        const dy = mouse.y - v.v;
        const near = mouse.on ? Math.max(0, 1 - Math.hypot(dx, dy) / 0.3) : 0;
        const z = wave + near * 0.08;
        const px = (v.u - 0.5) * (1 + z * 0.5) + 0.5 - near * dx * 0.045;
        const py = (v.v - 0.5) * (1 + z * 0.38) + 0.5 + wave * 0.85 - near * dy * 0.035;
        return { x: px * w, y: py * h, near, z };
      });

      for (let r = 0; r < ROWS - 1; r++) {
        for (let c = 0; c < COLS - 1; c++) {
          const i = r * COLS + c;
          const faces: [number, number, number][] = [
            [i, i + 1, i + COLS],
            [i + 1, i + COLS + 1, i + COLS],
          ];
          for (const [a, b, d] of faces) {
            const pa = pts[a];
            const pb = pts[b];
            const pd = pts[d];
            if (!pa || !pb || !pd) continue;
            const glow = (pa.near + pb.near + pd.near) / 3;
            ctx.beginPath();
            ctx.moveTo(pa.x, pa.y);
            ctx.lineTo(pb.x, pb.y);
            ctx.lineTo(pd.x, pd.y);
            ctx.closePath();
            ctx.fillStyle = `oklch(0.9 0.24 140 / ${0.015 + glow * 0.12})`;
            ctx.strokeStyle = `oklch(0.9 0.24 140 / ${0.05 + glow * 0.5})`;
            ctx.lineWidth = 0.7 + glow * 0.9;
            ctx.fill();
            ctx.stroke();
          }
        }
      }
    };

    const tick = () => {
      if (!reduced) t += 0.016;
      paint();
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: Event) => {
      const ev = e as globalThis.PointerEvent;
      const box = canvas.getBoundingClientRect();
      mouse.x = (ev.clientX - box.left) / box.width;
      mouse.y = (ev.clientY - box.top) / box.height;
      mouse.on = true;
    };
    const onLeave = () => {
      mouse.on = false;
    };

    const section = wrap.closest("section");
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    section?.addEventListener("pointermove", onMove);
    section?.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      section?.removeEventListener("pointermove", onMove);
      section?.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <canvas ref={canvasRef} className="h-full w-full" aria-hidden />
    </div>
  );
}
