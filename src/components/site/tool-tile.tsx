import { Link } from "@tanstack/react-router";
import { ModularCardTile } from "@/components/home/brand/modular";
import { CardArt } from "@/components/site/card-art";
import { cn } from "@/lib/utils";

/**
 * Acceso ancho a una herramienta jugable: la misma tesela de marca de las
 * cards de producto (columna modular coronada por la cresta de la vecina,
 * degradado de la paleta + grano, cresta que cae dejando su rastro en
 * hover y expansión leve), en formato banda. Texto anclado abajo a la
 * izquierda y cue arriba a la derecha, visible en táctil.
 */
export function ToolTile({
  to,
  kicker,
  title,
  lede,
  cue,
  className,
  art,
}: {
  to: string;
  kicker: string;
  title: string;
  lede: string;
  cue: string;
  className?: string | undefined;
  art?: string | undefined;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "grain group relative z-20 flex flex-col justify-end overflow-hidden rounded-2xl p-7 text-brand-paper md:h-64 md:p-9",
        art ? "min-h-60 md:min-h-0" : "h-52 md:h-64",
        className,
      )}
    >
      <ModularCardTile family="green" crest="violet" className="absolute inset-0 h-full w-full" />
      {art ? (
        <div className="pointer-events-none absolute top-4 right-4 z-[1] size-24 md:top-2 md:right-5 md:size-auto md:h-[74%] md:max-w-[30%]">
          <CardArt src={art} />
        </div>
      ) : null}
      {art ? (
        <p className="pointer-events-none absolute top-[7.5rem] right-4 z-[1] w-24 text-right text-[11px] font-bold tracking-[0.2em] text-brand-mint uppercase md:top-auto md:right-9 md:bottom-7 md:w-auto md:text-[13px] md:tracking-[0.28em]">
          {kicker}
        </p>
      ) : null}
      {/* El degradado se intensifica en hover. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-brand-ink/0 transition-colors duration-500 group-hover:bg-brand-ink/15"
      />
      <span
        aria-hidden
        className={cn(
          "absolute top-5 z-[2] translate-y-1 bg-brand-paper/90 px-3 py-1.5 text-xs font-bold tracking-[0.14em] uppercase text-brand-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-80",
          art ? "left-5 md:top-5 md:right-5 md:left-auto" : "right-5",
        )}
      >
        {cue} →
      </span>
      <div className={cn("relative z-[1]", art && "pr-28 md:pr-[28%] md:max-w-none lg:max-w-xl")}>
        {art ? null : (
          <p className="text-[13px] font-bold tracking-[0.28em] text-brand-mint uppercase">
            {kicker}
          </p>
        )}
        <h2 className={cn("font-titulo text-2xl md:text-3xl", !art && "mt-2")}>{title}</h2>
        <p className="mt-2 text-sm leading-relaxed opacity-90 md:text-base">{lede}</p>
      </div>
    </Link>
  );
}
