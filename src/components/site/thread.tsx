import { useEffect, useState } from "react";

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
      </div>
    </div>
  );
}
