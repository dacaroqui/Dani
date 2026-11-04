import { useEffect, useRef, useState } from "react";

/**
 * Antes revelaba el elemento al entrar en pantalla. Dani pidió quitar las
 * animaciones ligadas al scroll: ahora todo se muestra visible desde el inicio.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(_threshold = 0.25) {
  const ref = useRef<T | null>(null);
  return { ref, visible: true };
}

/**
 * Progress (0 → 1) of an element travelling through the viewport.
 * 0 when its top hits the viewport bottom, 1 when its bottom leaves the top.
 */
export function useScrollProgress<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p =
        total > 0 ? -rect.top / total : 1 - rect.bottom / (window.innerHeight + rect.height);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return { ref, progress };
}
