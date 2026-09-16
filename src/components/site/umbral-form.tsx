import { useEffect, useRef } from "react";
import { EDGES, FACES, faceNormal, project, rotate, VERTS, type Vec3 } from "@/lib/octahedron-math";

const RINGS = 16;
const SEGS = 18;
const SPINDLE_H = 0.7;
const SPINDLE_R = 0.4;
const OCTA_SCALE = 0.85;

/** Radio del huso/diamante (n < 1 → puntas + lados cóncavos). */
function spindleR(y: number) {
  const t = Math.min(1, Math.abs(y));
  const n = 0.58;
  return (1 - t ** n) ** (1 / n);
}

function octaPoint(dir: Vec3, scale: number): Vec3 {
  const s = Math.abs(dir[0]) + Math.abs(dir[1]) + Math.abs(dir[2]) || 1;
  const r = scale / s;
  return [dir[0] * r, dir[1] * r, dir[2] * r];
}

function at(ri: number, si: number, morph: number): Vec3 {
  const y = (ri / RINGS) * 2 * SPINDLE_H - SPINDLE_H;
  const r = SPINDLE_R * spindleR(y / SPINDLE_H);
  const a = (si / SEGS) * Math.PI * 2;
  const p: Vec3 = [r * Math.cos(a), y, r * Math.sin(a)];
  if (morph <= 0) return p;
  const len = Math.hypot(p[0], p[1], p[2]) || 1;
  const dir: Vec3 = [p[0] / len, p[1] / len, p[2] / len];
  const o = octaPoint(dir, OCTA_SCALE);
  return [
    p[0] + (o[0] - p[0]) * morph,
    p[1] + (o[1] - p[1]) * morph,
    p[2] + (o[2] - p[2]) * morph,
  ];
}

function drawCore(
  ctx: CanvasRenderingContext2D,
  yaw: number,
  pitch: number,
  scale: number,
  cx: number,
  cy: number,
  morph: number,
) {
  const tris: { pts: ReturnType<typeof project>[]; depth: number; lit: number }[] = [];

  for (let i = 0; i < RINGS; i++) {
    for (let s = 0; s < SEGS; s++) {
      const faces: [Vec3, Vec3, Vec3][] = [
        [at(i, s, morph), at(i, s + 1, morph), at(i + 1, s + 1, morph)],
        [at(i, s, morph), at(i + 1, s + 1, morph), at(i + 1, s, morph)],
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
  const fade = 1 - morph * 0.25;
  for (const tri of tris) {
    const [p0, p1, p2] = tri.pts;
    if (!p0 || !p1 || !p2) continue;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.closePath();
    ctx.fillStyle = `oklch(0.86 0.2 142 / ${(0.08 + tri.lit * 0.22) * fade})`;
    ctx.strokeStyle = `oklch(0.9 0.24 140 / ${(0.18 + tri.lit * 0.35) * fade})`;
    ctx.lineWidth = 0.6;
    ctx.fill();
    ctx.stroke();
  }
}

function drawCage(
  ctx: CanvasRenderingContext2D,
  yaw: number,
  pitch: number,
  scale: number,
  cx: number,
  cy: number,
  morph: number,
) {
  if (morph < 0.04) return;
  const a = morph * morph;
  const pts = VERTS.map((v) => project(rotate(v, yaw, pitch), scale, cx, cy));

  const faces = FACES.map((f) => {
    const rv: Vec3[] = f.map((idx) => rotate(VERTS[idx] ?? [0, 0, 0], yaw, pitch));
    const p0 = rv[0] ?? [0, 0, 0];
    const p1 = rv[1] ?? [0, 0, 0];
    const p2 = rv[2] ?? [0, 0, 0];
    return { f, n: faceNormal(p0, p1, p2), depth: (p0[2] + p1[2] + p2[2]) / 3 };
  }).sort((x, y) => x.depth - y.depth);

  for (const face of faces) {
    if (face.n[2] <= 0.02) continue;
    const q0 = pts[face.f[0]];
    const q1 = pts[face.f[1]];
    const q2 = pts[face.f[2]];
    if (!q0 || !q1 || !q2) continue;
    ctx.beginPath();
    ctx.moveTo(q0.x, q0.y);
    ctx.lineTo(q1.x, q1.y);
    ctx.lineTo(q2.x, q2.y);
    ctx.closePath();
    ctx.fillStyle = `oklch(0.84 0.21 142 / ${(0.03 + face.n[2] * 0.05) * a})`;
    ctx.fill();
  }

  ctx.lineCap = "round";
  for (const [ia, ib] of EDGES) {
    const p = pts[ia];
    const q = pts[ib];
    if (!p || !q) continue;
    const midz = (p.z + q.z) / 2;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(q.x, q.y);
    ctx.strokeStyle =
      midz > 0 ? `oklch(0.9 0.24 140 / ${0.95 * a})` : `oklch(0.8 0.12 142 / ${0.28 * a})`;
    ctx.lineWidth = midz > 0 ? 1.6 : 1;
    ctx.stroke();
  }

  for (const p of pts) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.z > 0 ? 3.2 : 2, 0, Math.PI * 2);
    ctx.fillStyle =
      p.z > 0 ? `oklch(0.9 0.24 140 / ${a})` : `oklch(0.7 0.08 142 / ${0.45 * a})`;
    ctx.fill();
  }
}

/** 0 → 1 → 0: huso orgánico → jaula del octaedro → de vuelta. */
function morphAt(t: number) {
  return 0.5 - 0.5 * Math.cos((t / 11) * Math.PI * 2);
}

/** Huso que se deforma hacia el octaedro. Solo visual; no captura el pointer. */
export function UmbralForm({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let yaw = 0.55;
    let pitch = 0.32;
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

    const paint = (morph: number) => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) * 0.34;
      drawCore(ctx, yaw, pitch, scale, cx, cy, morph);
      drawCage(ctx, yaw, pitch, scale, cx, cy, morph);
    };

    const tick = () => {
      if (!reduced) {
        t += 0.016;
        yaw += 0.005;
        pitch = 0.3 + Math.sin(t * 0.28) * 0.07;
        paint(morphAt(t));
      } else {
        paint(0);
      }
      raf = requestAnimationFrame(tick);
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} className={`pointer-events-none relative ${className}`} aria-hidden>
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}

/**
 * Isotipo como 3D suave: flota + giro lento de eje Y (squash 2D) + rim verde
 * suave vía sombra. Canvas 2D; sin interacción.
 */
export function MarkSpin({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = new Image();
    img.src = "/favicon.svg?v=2";
    let ready = false;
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
      if (!ready) return;
      const iw = Math.min(w, h) * 0.74;
      const ih = iw * ((img.naturalHeight || 414) / (img.naturalWidth || 455));
      const yaw = reduced ? 0.42 : t * 0.3;
      const floatY = reduced ? 0 : Math.sin(t * 0.7) * h * 0.028;
      ctx.save();
      ctx.translate(w / 2, h / 2 + floatY);
      ctx.scale(Math.cos(yaw), 1);
      ctx.shadowColor = "oklch(0.72 0.1 150 / 0.5)";
      ctx.shadowBlur = 26;
      ctx.drawImage(img, -iw / 2, -ih / 2, iw, ih);
      ctx.restore();
    };

    const tick = () => {
      t += 0.016;
      paint();
      raf = requestAnimationFrame(tick);
    };

    img.onload = () => {
      ready = true;
      paint();
    };

    fit();
    const ro = new ResizeObserver(() => {
      fit();
      paint();
    });
    ro.observe(wrap);

    if (reduced) {
      paint();
      return () => ro.disconnect();
    }
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} className={`pointer-events-none relative ${className}`} aria-hidden>
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
