import { useLayoutEffect, useRef, type RefObject } from "react";

/** Si el bloque activo queda fuera, lo recuesta bajo el nav. No hace scroll si ya se ve. */
export function keepInView(el: HTMLElement, topPad = 96) {
  const bottomPad = 20;
  const rect = el.getBoundingClientRect();
  if (rect.top >= topPad && rect.bottom <= window.innerHeight - bottomPad) return;
  window.scrollTo({ top: Math.max(0, window.scrollY + rect.top - topPad), behavior: "auto" });
}

export function useKeepInView(
  ref: RefObject<HTMLElement | null>,
  token: string | boolean | null,
  topPad = 96,
) {
  const prev = useRef(token);
  useLayoutEffect(() => {
    if (!token || prev.current === token) {
      prev.current = token;
      return;
    }
    prev.current = token;
    const el = ref.current;
    if (!el) return;
    keepInView(el, topPad);
    const id = requestAnimationFrame(() => keepInView(el, topPad));
    return () => cancelAnimationFrame(id);
  }, [token, ref, topPad]);
}
