import { useEffect, useRef } from "react";
import { EDGES as OCTA_EDGES, VERTS, project, rotate } from "@/lib/octahedron-math";
import { assignCluster, followActivity, gauss } from "@/lib/mesh-membrane";

const COLS = 16;
const ROWS = 12;

/** Stroke / fill: rest is readable; peak follows tension, not a neon bloom. */
const REST_STROKE = 0.07;
const DEFORM_STROKE = 0.30;
const REST_FILL = 0.016;
const DEFORM_FILL = 0.078;
const REST_WIDTH = 0.7;
const DEFORM_WIDTH = 0.85;
const STATIC_STROKE = 0.07;
const LIGHT_SIGMA_NEAR = 0.13;
const LIGHT_SIGMA_FAR = 0.24;

type Node = {
  u: number;
  v: number;
  ph: number;
  rx: number;
  ry: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  fx: number;
  fy: number;
};

type Edge = { a: number; b: number; len: number };
type Face = { a: number; b: number; c: number };
type Site = {
  idxs: number[];
  incomplete: boolean;
  yaw: number;
  pitch: number;
  sizeK: number;
  heat: number;
  tx: number[];
  ty: number[];
  tz: number[];
};

function makeNodes(): Node[] {
  const list: Node[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const u = c / (COLS - 1);
      const v = r / (ROWS - 1);
      list.push({
        u,
        v,
        ph: ((c * 0.7 + r * 1.1) % Math.PI) * 2,
        rx: 0,
        ry: 0,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        fx: 0,
        fy: 0,
      });
    }
  }
  return list;
}

function makeFaces(): Face[] {
  const faces: Face[] = [];
  for (let r = 0; r < ROWS - 1; r++) {
    for (let c = 0; c < COLS - 1; c++) {
      const i = r * COLS + c;
      faces.push({ a: i, b: i + 1, c: i + COLS });
      faces.push({ a: i + 1, b: i + COLS + 1, c: i + COLS });
    }
  }
  return faces;
}

function makeEdges(faces: Face[], nodes: Node[]): Edge[] {
  const seen = new Set<string>();
  const edges: Edge[] = [];
  const add = (a: number, b: number) => {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (seen.has(key)) return;
    seen.add(key);
    const na = nodes[a];
    const nb = nodes[b];
    if (!na || !nb) return;
    edges.push({
      a,
      b,
      len: Math.hypot(nb.rx - na.rx, nb.ry - na.ry) || 1,
    });
  };
  for (const f of faces) {
    add(f.a, f.b);
    add(f.b, f.c);
    add(f.c, f.a);
  }
  return edges;
}

function layout(nodes: Node[], w: number, h: number) {
  const padX = w * 0.03;
  const padY = h * 0.04;
  const innerW = w - padX * 2;
  const innerH = h - padY * 2;
  for (const n of nodes) {
    n.rx = padX + n.u * innerW;
    n.ry = padY + n.v * innerH;
    n.x = n.rx;
    n.y = n.ry;
    n.vx = 0;
    n.vy = 0;
  }
}

function placeSites(nodes: Node[], sites: Site[], w: number, h: number) {
  const span = Math.min(w, h);
  for (const s of sites) {
    let cx = 0;
    let cy = 0;
    for (const i of s.idxs) {
      const n = nodes[i];
      if (!n) continue;
      cx += n.rx;
      cy += n.ry;
    }
    const count = s.idxs.length || 1;
    cx /= count;
    cy /= count;
    const size = span * s.sizeK;
    s.tx = [];
    s.ty = [];
    s.tz = [];
    const src = s.incomplete ? [VERTS[0], VERTS[1], VERTS[2], VERTS[3]] : VERTS;
    for (const v of src) {
      if (!v) continue;
      const r = rotate(v, s.yaw, s.pitch);
      const p = project(r, size, cx, cy);
      s.tx.push(p.x);
      s.ty.push(p.y);
      s.tz.push(r[2]);
    }
  }
}

/**
 * Membrana triangular de fondo: campo suave al cursor, tensión entre vecinos,
 * inercia, y octaedros latentes que reorganizan vértices locales.
 */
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
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const nodes = makeNodes();
    const faces = makeFaces();
    let edges = makeEdges(faces, nodes);
    const sites: Site[] = [
      {
        idxs: assignCluster(COLS, ROWS, 11, 4, false),
        incomplete: false,
        yaw: 0.52,
        pitch: 0.34,
        sizeK: 0.1,
        heat: 0,
        tx: [],
        ty: [],
        tz: [],
      },
      {
        idxs: assignCluster(COLS, ROWS, 4, 9, true),
        incomplete: true,
        yaw: 0.2,
        pitch: 0.18,
        sizeK: 0.052,
        heat: 0,
        tx: [],
        ty: [],
        tz: [],
      },
    ];

    const mouse = { x: 0.5, y: 0.5, px: 0.5, py: 0.5, vx: 0, vy: 0 };
    const field = { x: 0.5, y: 0.5 };
    let activity = 0;
    let t = 0;
    let raf = 0;
    let last = performance.now();
    let mouseAt = last;
    const maxDisp = coarse ? 14 : 24;
    const breathAmp = coarse ? 1.2 : 2.2;

    const fit = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = wrap.clientWidth || window.innerWidth;
      const h = wrap.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layout(nodes, w, h);
      edges = makeEdges(faces, nodes);
      placeSites(nodes, sites, w, h);
    };

    const step = (dt: number) => {
      field.x += (mouse.x - field.x) * (1 - Math.exp(-4.2 * dt));
      field.y += (mouse.y - field.y) * (1 - Math.exp(-4.2 * dt));
      const speed = Math.hypot(mouse.vx, mouse.vy);
      activity = followActivity(activity, speed, dt);
      t += dt;

      const cvx = mouse.vx;
      const cvy = mouse.vy;
      const cvl = Math.hypot(cvx, cvy);
      const moving = cvl > 0.02;
      const cvxu = moving ? cvx / cvl : 0;
      const cvyu = moving ? cvy / cvl : 0;
      const pxu = moving ? -cvyu : 0;
      const pyu = moving ? cvxu : 0;

      for (const n of nodes) {
        n.fx = 0;
        n.fy = 0;
      }

      for (const e of edges) {
        const a = nodes[e.a];
        const b = nodes[e.b];
        if (!a || !b) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        const strain = dist - e.len;
        const f = 52 * strain;
        const nx = dx / dist;
        const ny = dy / dist;
        a.fx += nx * f;
        a.fy += ny * f;
        b.fx -= nx * f;
        b.fy -= ny * f;
      }

      for (const s of sites) {
        let su = 0;
        let sv = 0;
        for (const i of s.idxs) {
          const n = nodes[i];
          if (!n) continue;
          su += n.u;
          sv += n.v;
        }
        const ncount = s.idxs.length || 1;
        su /= ncount;
        sv /= ncount;
        const near = gauss(Math.hypot(field.x - su, field.y - sv), 0.15);
        const want = near * (0.58 + activity * 0.42);
        s.heat += (want - s.heat) * (1 - Math.exp(-(want > s.heat ? 1.4 : 0.5) * dt));
        const pull = s.incomplete ? 44 : 84;
        const blend = s.heat * s.heat;
        for (let k = 0; k < s.idxs.length; k++) {
          const idx = s.idxs[k];
          if (idx === undefined) continue;
          const n = nodes[idx];
          if (!n) continue;
          const tx = s.tx[k];
          const ty = s.ty[k];
          if (tx === undefined || ty === undefined) continue;
          n.fx += pull * blend * (tx - n.x);
          n.fy += pull * blend * (ty - n.y);
        }
      }

      const spring = 28;
      const damp = 6.4;
      for (const n of nodes) {
        const dx = field.x - n.u;
        const dy = field.y - n.v;
        const d = Math.hypot(dx, dy);
        const g = 0.65 * gauss(d, 0.08) + 0.35 * gauss(d, 0.16);
        const ux = d > 1e-5 ? dx / d : 0;
        const uy = d > 1e-5 ? dy / d : 0;
        const along = (n.u - field.x) * cvxu + (n.v - field.y) * cvyu;
        const side = (n.u - field.x) * pxu + (n.v - field.y) * pyu;
        // Differential field: stretch ahead/behind, fold across, gather inward.
        // Do not normalize — similar neighbors must NOT share one unit vector.
        const ox =
          (cvxu * along * 6.2 + pxu * Math.tanh(side * 14) * 1.25 - ux * 0.85) * g * activity * maxDisp;
        const oy =
          (cvyu * along * 6.2 + pyu * Math.tanh(side * 14) * 1.25 - uy * 0.85) * g * activity * maxDisp;
        const idle = 1 - activity;
        const bx = Math.sin(t * 0.42 + n.ph) * breathAmp * idle;
        const by = Math.cos(t * 0.31 + n.ph * 0.7) * breathAmp * 0.7 * idle;
        let fxOff = ox;
        let fyOff = oy;
        const fl = Math.hypot(fxOff, fyOff);
        if (fl > maxDisp) {
          fxOff = (fxOff / fl) * maxDisp;
          fyOff = (fyOff / fl) * maxDisp;
        }
        const tx = n.rx + bx + fxOff;
        const ty = n.ry + by + fyOff;
        n.fx += spring * (tx - n.x) - damp * n.vx;
        n.fy += spring * (ty - n.y) - damp * n.vy;
        n.vx += n.fx * dt;
        n.vy += n.fy * dt;
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        const lim = maxDisp * 1.45;
        const ex = n.x - n.rx;
        const ey = n.y - n.ry;
        const el = Math.hypot(ex, ey);
        if (el > lim) {
          n.x = n.rx + (ex / el) * lim;
          n.y = n.ry + (ey / el) * lim;
          n.vx *= 0.4;
          n.vy *= 0.4;
        }
      }
    };

    const paint = () => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      // Light follows the tension wave: needs some displacement (no hover-only),
      // but a wide gaussian so a region reads, not one triangle.
      const heatAt = new Float64Array(nodes.length);
      for (const s of sites) {
        for (const i of s.idxs) {
          if (i === undefined) continue;
          heatAt[i] = Math.max(heatAt[i] ?? 0, s.heat);
        }
      }
      const lit = nodes.map((n, i) => {
        const def = Math.min(1, Math.hypot(n.x - n.rx, n.y - n.ry) / maxDisp);
        const defSoft = def ** 0.52;
        const dist = Math.hypot(field.x - n.u, field.y - n.v);
        const region = 0.58 * gauss(dist, LIGHT_SIGMA_NEAR) + 0.42 * gauss(dist, LIGHT_SIGMA_FAR);
        return Math.min(
          1,
          defSoft * (0.58 + region * 0.62) + region * defSoft * activity * 0.28 + (heatAt[i] ?? 0) * 0.22,
        );
      });
      for (const f of faces) {
        const a = nodes[f.a];
        const b = nodes[f.b];
        const c = nodes[f.c];
        if (!a || !b || !c) continue;
        const L = Math.min(1, ((lit[f.a] ?? 0) + (lit[f.b] ?? 0) + (lit[f.c] ?? 0)) / 3);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineTo(c.x, c.y);
        ctx.closePath();
        ctx.fillStyle = `oklch(0.84 0.11 142 / ${REST_FILL + L * DEFORM_FILL})`;
        ctx.fill();
      }

      for (const e of edges) {
        const a = nodes[e.a];
        const b = nodes[e.b];
        if (!a || !b) continue;
        const L = Math.min(1, ((lit[e.a] ?? 0) + (lit[e.b] ?? 0)) / 2);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `oklch(${0.82 + L * 0.06} ${0.09 + L * 0.06} 142 / ${REST_STROKE + L * DEFORM_STROKE})`;
        ctx.lineWidth = REST_WIDTH + L * DEFORM_WIDTH;
        ctx.stroke();
      }

      for (const s of sites) {
        if (s.heat < 0.06) continue;
        const hpow = s.heat * s.heat;
        const pairs = s.incomplete
          ? ([
              [0, 2],
              [0, 3],
              [1, 2],
              [1, 3],
            ] as const)
          : OCTA_EDGES;
        for (const [ia, ib] of pairs) {
          const iaIdx = s.idxs[ia];
          const ibIdx = s.idxs[ib];
          if (iaIdx === undefined || ibIdx === undefined) continue;
          const na = nodes[iaIdx];
          const nb = nodes[ibIdx];
          const za = s.tz[ia] ?? 0;
          const zb = s.tz[ib] ?? 0;
          if (!na || !nb) continue;
          const front = (za + zb) / 2 > 0;
          ctx.beginPath();
          ctx.moveTo(na.x, na.y);
          ctx.lineTo(nb.x, nb.y);
          ctx.strokeStyle = front
            ? `oklch(0.86 0.15 142 / ${0.16 + hpow * 0.42})`
            : `oklch(0.78 0.09 142 / ${0.08 + hpow * 0.18})`;
          ctx.lineWidth = front ? 1.1 + hpow * 0.6 : 0.7;
          if (!front) ctx.setLineDash([3, 5]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
    };

    const paintStatic = () => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.lineJoin = "round";
      for (const e of edges) {
        const a = nodes[e.a];
        const b = nodes[e.b];
        if (!a || !b) continue;
        ctx.beginPath();
        ctx.moveTo(a.rx, a.ry);
        ctx.lineTo(b.rx, b.ry);
        ctx.strokeStyle = `oklch(0.84 0.09 142 / ${STATIC_STROKE})`;
        ctx.lineWidth = REST_WIDTH;
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.033, Math.max(0.008, (now - last) / 1000));
      last = now;
      mouse.vx *= 0.86;
      mouse.vy *= 0.86;
      if (!document.hidden) {
        step(dt);
        paint();
      }
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      const dtm = Math.max(0.008, (now - mouseAt) / 1000);
      mouseAt = now;
      mouse.vx = (x - mouse.px) / dtm;
      mouse.vy = (y - mouse.py) / dtm;
      mouse.px = x;
      mouse.py = y;
      mouse.x = x;
      mouse.y = y;
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);

    if (reduced) {
      paintStatic();
      return () => {
        ro.disconnect();
      };
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
    };
  }, []);

  return (
    <div ref={wrapRef} className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
