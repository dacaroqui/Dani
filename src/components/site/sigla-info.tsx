import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * (i) pegado a SEEING / BEING: hover o foco abre el significado; el tap
 * lo fija sin navegar la card. Escape o clic fuera lo cierra.
 */
export function SiglaInfo({
  sigla,
  fullTitle,
  tone = "violet",
}: {
  sigla: string;
  fullTitle: string;
  tone?: "violet" | "green";
}) {
  const tipId = useId();
  const wrapRef = useRef<HTMLSpanElement>(null);
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const open = pinned || hovered;
  const bar = tone === "green" ? "bg-brand-green" : "bg-brand-violet";
  const label = tone === "green" ? "text-brand-green" : "text-brand-violet";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPinned(false);
        setHovered(false);
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) {
        setPinned(false);
        setHovered(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <span
      ref={wrapRef}
      className="relative z-20 inline-flex shrink-0"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <button
        type="button"
        aria-label={`Qué significa ${sigla}`}
        aria-expanded={open}
        aria-describedby={open ? tipId : undefined}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setPinned((v) => !v);
        }}
        onPointerDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="inline-flex h-11 w-11 items-center justify-center"
      >
        <span
          className={cn(
            "flex h-[26px] w-[26px] items-center justify-center rounded-full font-titulo text-[13px] font-bold transition-all",
            open
              ? "scale-105 bg-brand-mint text-brand-ink ring-2 ring-brand-paper"
              : "bg-brand-paper/90 text-brand-ink shadow-sm ring-1 ring-brand-ink/15",
          )}
        >
          i
        </span>
      </button>
      {open ? (
        <span
          id={tipId}
          role="tooltip"
          className="absolute bottom-full left-0 z-30 mb-2.5 w-[14.25rem] max-w-[calc(100vw-2rem)] md:w-[15.75rem]"
        >
          <span className="relative block rounded-xl bg-brand-paper px-3.5 py-2.5 text-left text-brand-ink shadow-[0_12px_32px_-8px_rgba(20,18,32,0.38)] ring-1 ring-brand-ink/15 md:py-3">
            <span className={cn("mb-1.5 block h-0.5 w-8 md:mb-2", bar)} />
            <span className={cn("block text-[10px] font-bold tracking-[0.2em] uppercase", label)}>
              Significado de la sigla
            </span>
            <span className="mt-1 block text-xs leading-snug font-semibold md:mt-1.5 md:text-[13px]">
              {fullTitle}
            </span>
            <span
              aria-hidden
              className="absolute bottom-[-6px] left-[18px] h-3 w-3 rotate-45 bg-brand-paper"
            />
          </span>
        </span>
      ) : null}
    </span>
  );
}
