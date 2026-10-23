import { Link } from "@tanstack/react-router";
import { ModularCardTile } from "@/components/home/brand/modular";
import { CardArt } from "@/components/site/card-art";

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
      className={`grain group relative flex h-52 flex-col justify-end overflow-hidden rounded-2xl p-7 text-brand-paper transition-transform duration-500 ease-out hover:z-10 hover:scale-[1.02] md:h-64 md:p-9 ${className ?? ""}`}
    >
      <ModularCardTile family="green" crest="violet" className="absolute inset-0 h-full w-full" />
      {art ? (
        <div className="pointer-events-none absolute top-2 right-3 aspect-square h-[78%] max-w-[42%] overflow-hidden rounded-2xl bg-brand-paper ring-1 ring-brand-ink/10 md:right-5 md:h-[84%]">
          <CardArt src={art} />
        </div>
      ) : null}
      {/* El degradado se intensifica en hover. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-brand-ink/0 transition-colors duration-500 group-hover:bg-brand-ink/15"
      />
      <span
        aria-hidden
        className="absolute top-5 right-5 translate-y-1 bg-brand-paper/90 px-3 py-1.5 text-xs font-bold tracking-[0.14em] uppercase text-brand-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-80"
      >
        {cue} →
      </span>
      <p className="relative text-[13px] font-bold tracking-[0.28em] text-brand-mint uppercase">
        {kicker}
      </p>
      <h2 className="font-titulo relative mt-2 text-2xl md:text-3xl">{title}</h2>
      <p className="relative mt-2 max-w-xl text-sm leading-relaxed opacity-90 md:text-base">
        {lede}
      </p>
    </Link>
  );
}
