import { useReveal } from "@/hooks/use-reveal";

function Beat({
  children,
  className = "",
  align = "left",
}: {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center" | "right";
}) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.4);
  const alignment =
    align === "center" ? "mx-auto text-center" : align === "right" ? "ml-auto text-right" : "";
  return (
    <div
      ref={ref}
      data-visible={visible}
      className={`reveal max-w-3xl ${alignment} ${className}`}
    >
      {children}
    </div>
  );
}

export function Friccion() {
  return (
    <section id="friccion" className="relative border-t border-border">
      {/* el hilo que viene del hero y sigue pensando hacia abajo */}
      <div
        className="pointer-events-none absolute top-0 hidden h-[38svh] w-px md:block"
        style={{
          left: "calc(50% + 24%)",
          background: "linear-gradient(to bottom, var(--primary), transparent)",
          opacity: 0.35,
        }}
        aria-hidden="true"
      />
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex min-h-[80svh] items-center">
          <Beat>
            <p className="eyebrow mb-8">01 — La primera fricción</p>
            <p className="font-display text-5xl leading-[1.05] md:text-8xl">
              Llevas años facilitando.
            </p>
          </Beat>
        </div>

        <div className="flex min-h-[85svh] items-center">
          <Beat align="right">
            <p className="text-2xl leading-snug text-muted-foreground md:text-4xl">
              Eso no significa necesariamente que estés facilitando{" "}
              <span className="text-foreground">mejor</span>.
            </p>
          </Beat>
        </div>

        <div className="flex min-h-[70svh] items-center">
          <Beat align="center">
            <div className="mx-auto mb-10 h-16 w-px bg-border" />
            <p className="font-display text-4xl leading-tight md:text-6xl">
              La experiencia también puede convertirse en una{" "}
              <span className="text-primary">trampa</span>.
            </p>
          </Beat>
        </div>
      </div>
    </section>
  );
}
