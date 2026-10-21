import { useEffect, type RefObject } from "react";

/**
 * Deformación por cercanía del cursor: los hijos marcados con `data-tilt`
 * rotan y se expanden levemente cuando el puntero se acerca. Sin cursor
 * custom, sin deriva autónoma: solo responde a la acción del usuario.
 *
 * ponytail: lee getBoundingClientRect por módulo en cada frame del ciclo;
 * con un techo de ~16 módulos por contenedor sobra. Si una sección necesita
 * más, toca cachear rects y recalcular en scroll/resize.
 */
export function usePointerTilt(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const mods = Array.from(el.querySelectorAll<HTMLElement>("[data-tilt]"));
    if (mods.length === 0) return;

    const state = mods.map(() => ({ r: 0, s: 1 }));
    let px = 0;
    let py = 0;
    let inside = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      inside = true;
    };
    const onLeave = () => {
      inside = false;
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      for (let i = 0; i < mods.length; i++) {
        const m = mods[i] as HTMLElement;
        const st = state[i] as { r: number; s: number };
        let targetR = 0;
        let targetS = 1;
        if (inside) {
          const b = m.getBoundingClientRect();
          const d = Math.hypot(px - (b.left + b.width / 2), py - (b.top + b.height / 2));
          const k = Math.max(0, 1 - d / 170);
          targetR = k * 9 * (b.left + b.width / 2 < px ? 1 : -1);
          targetS = 1 + k * 0.09;
        }
        st.r += (targetR - st.r) * 0.16;
        st.s += (targetS - st.s) * 0.16;
        if (Math.abs(st.r) > 0.02 || Math.abs(st.s - 1) > 0.002) {
          m.style.transform = `rotate(${st.r.toFixed(2)}deg) scale(${st.s.toFixed(3)})`;
        } else if (m.style.transform) {
          m.style.transform = "";
        }
      }
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [ref]);
}
