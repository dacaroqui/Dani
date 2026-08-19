import { useEffect, useState } from "react";

const marks = ["Observación", "Cuestionamiento", "Intervención", "Aprendizaje"];

/** The line born in the hero: it follows the reader through the whole page. */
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

  const active = Math.min(marks.length - 1, Math.floor(p * marks.length));

  return (
    <div className="pointer-events-none fixed top-1/2 left-5 z-40 hidden h-[46svh] -translate-y-1/2 lg:block">
      <div className="relative h-full w-px bg-border">
        <div
          className="absolute top-0 left-0 w-px bg-primary transition-[height] duration-200"
          style={{ height: `${p * 100}%` }}
        />
        <div
          className="absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-primary transition-[top] duration-200"
          style={{ top: `calc(${p * 100}% - 3px)` }}
        />
        {marks.map((m, i) => (
          <span
            key={m}
            className="absolute left-4 text-[10px] tracking-[0.22em] whitespace-nowrap uppercase transition-colors duration-500"
            style={{
              top: `${(i / (marks.length - 1)) * 100}%`,
              color: i === active ? "var(--foreground)" : "var(--muted-foreground)",
              opacity: i === active ? 1 : 0.4,
            }}
          >
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}
