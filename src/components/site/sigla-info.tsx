import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * (i) junto a SEEING / BEING: hover o foco abre el significado; el tap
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
      className="relative shrink-0"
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
        className="-m-1.5 inline-flex min-h-9 min-w-9 items-center justify-center p-1.5"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-paper/18 font-titulo text-sm font-bold text-brand-paper ring-1 ring-brand-paper/45 transition-all hover:bg-brand-paper/30">
          i
        </span>
      </button>
      {open ? (
        <span
          id={tipId}
          role="tooltip"
          className="absolute right-0 bottom-full z-30 mb-2.5 w-[15.75rem] max-w-[calc(100vw-2rem)]"
        >
          <span className="relative block rounded-xl bg-brand-paper px-3.5 py-3 text-left text-brand-ink shadow-[0_12px_32px_-8px_rgba(20,18,32,0.38)] ring-1 ring-brand-ink/15">
            <span className={cn("mb-2 block h-0.5 w-8", bar)} />
            <span className={cn("block text-[10px] font-bold tracking-[0.2em] uppercase", label)}>
              Significado de la sigla
            </span>
            <span className="mt-1.5 block text-xs leading-snug font-semibold md:text-[13px]">
              {fullTitle}
            </span>
            <span
              aria-hidden
              className="absolute right-4 -bottom-1.5 h-3 w-3 rotate-45 bg-brand-paper"
            />
          </span>
        </span>
      ) : null}
    </span>
  );
}
