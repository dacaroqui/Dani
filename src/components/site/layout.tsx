import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { ModularScene } from "@/components/home/brand/modular";
import { DaniStar } from "@/components/home/brand/dani-star";
import { GeometricMesh } from "@/components/site/geometric-mesh";
import { cn } from "@/lib/utils";

/**
 * Marco de las páginas internas, dentro del sistema visual de la home: la
 * composición modular abre cada página (sus columnas suben desde abajo,
 * el gesto aprobado del hero), las tarjetas usan el degradado de marca con
 * grano, y una banda de cierre con el degradado de transición + grano y la
 * estrella Dani invita a la conversación. Nada de cajas blancas planas.
 */
export function SiteLayout({
  children,
  closingBand = true,
  mesh = "page",
}: {
  children: ReactNode;
  /** La banda de cierre invita a /contacto; se omite en la propia página de contacto. */
  closingBand?: boolean;
  /** `edge` deja solo una constelación mínima en la cabecera. */
  mesh?: "page" | "edge" | "none";
}) {
  return (
    <div className="brand relative min-h-svh overflow-x-clip bg-brand-paper text-brand-ink">
      {layoutMesh(mesh)}
      <Nav />
      {children}
      {closingBand ? <ClosingBand /> : null}
      <div className="pattern-quiet relative z-20 border-t border-brand-violet/15 bg-brand-paper">
        <Footer />
      </div>
    </div>
  );
}

function ClosingBand() {
  return (
    <section
      aria-label="Hablemos"
      data-mesh-surface="field"
      data-mesh-dim="0.75"
      className="grain gradient-estado relative overflow-hidden text-brand-paper"
    >
      <div className="relative z-20 mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-10 px-5 py-16 md:px-10 md:py-24">
        <div className="flex items-center gap-6 md:gap-8">
          <DaniStar mono="#F2F2F2" className="h-12 w-auto shrink-0 md:h-16" />
          <h2 className="font-titulo max-w-[18ch] text-2xl leading-[1.05] text-balance md:text-4xl">
            Cuéntame qué interacción quieres cambiar.
          </h2>
        </div>
        <Link
          to="/contacto"
          className="group inline-flex items-center gap-3 rounded-xl bg-brand-mint px-8 py-4 text-sm font-bold tracking-[0.12em] text-brand-ink uppercase transition-transform duration-200 hover:-translate-y-1 hover:rotate-1"
        >
          Hablemos
          <span
            aria-hidden
            className="transition-transform duration-200 group-hover:translate-x-1.5"
          >
            →
          </span>
        </Link>
      </div>
    </section>
  );
}

function layoutMesh(mesh: "page" | "edge" | "none") {
  switch (mesh) {
    case "none":
      return null;
    case "edge":
      return <GeometricMesh variant="edge" className="fixed inset-0 z-[15]" />;
    case "page":
      return <GeometricMesh variant="thread" className="fixed inset-0 z-[15]" />;
    default: {
      const _n: never = mesh;
      return _n;
    }
  }
}

export function PageIntro({
  eyebrow,
  title,
  lede,
  eyebrowClass,
  titleClassName,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  eyebrowClass?: string;
  titleClassName?: string;
  /** Cabecera más baja: el tablero de Batalla Naval cabe de un vistazo. */
  compact?: boolean;
}) {
  return (
    <header className="relative">
      {/* Cabecera de página: la composición modular a sangre, con la
          entrada de columnas ascendentes del hero. La nav flota sobre
          ella hasta hacer scroll. */}
      <div
        className={cn(
          "grain relative overflow-hidden",
          compact ? "h-[72px] md:h-[88px]" : "h-[150px] md:h-[220px]",
        )}
      >
        <ModularScene palette="full" className="absolute inset-0 h-full w-full" />
      </div>
      <div
        data-mesh-surface="paper"
        className={cn(
          "relative z-20 mx-auto max-w-[1400px] px-5 md:px-10",
          compact ? "pt-4 pb-4 md:pt-5 md:pb-5" : "pt-12 pb-12 md:pt-16 md:pb-16",
        )}
      >
        <div className="flex items-center gap-4">
          <DaniStar withGrain={false} className={cn("w-auto", compact ? "h-5" : "h-8")} />
          <p className={cn("eyebrow", eyebrowClass)}>{eyebrow}</p>
        </div>
        <h1
          className={cn(
            "font-titulo leading-[1.02]",
            titleClassName ??
              cn(
                "max-w-[16ch]",
                compact ? "mt-3 text-3xl md:text-4xl" : "mt-6 text-5xl md:text-7xl",
              ),
          )}
        >
          {title}
        </h1>
        {lede ? (
          <p
            className={cn(
              "max-w-xl text-muted-foreground",
              compact ? "mt-2 text-sm md:text-base" : "mt-6 text-lg",
            )}
          >
            {lede}
          </p>
        ) : null}
      </div>
    </header>
  );
}

export function Section({
  id,
  children,
  className,
  wide = false,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <section id={id} className={cn("border-t border-border", className)}>
      <div
        className={cn(
          "mx-auto px-5 py-24 md:px-10 md:py-32",
          wide ? "max-w-none" : "max-w-[1400px]",
        )}
      >
        {children}
      </div>
    </section>
  );
}
