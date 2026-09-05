import { useEffect, useState } from "react";

/** Hilo fino de lectura. Deformación en una sola línea. */
export function Thread() {
  const [p, setP] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.body.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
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
    };
  }, []);

  return (
    <div className="pointer-events-none fixed top-1/2 left-5 z-40 hidden h-[46svh] -translate-y-1/2 xl:block">
      <div className="relative h-full w-px bg-border">
        <div className="absolute top-0 left-0 w-px bg-primary" style={{ height: `${p * 100}%` }} />
        <div
          className="absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-primary"
          style={{ top: `calc(${p * 100}% - 3px)` }}
        />
        <p
          className="absolute top-1/2 left-4 -translate-y-1/2 whitespace-nowrap text-[10px] tracking-[0.14em] text-muted-foreground"
          style={{ opacity: p > 0.12 && p < 0.9 ? 0.65 : 0, transition: "opacity 500ms ease" }}
        >
          Deformación — anotación, no centro
        </p>
      </div>
    </div>
  );
}
