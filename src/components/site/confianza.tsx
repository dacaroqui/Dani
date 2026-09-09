import { Link } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import dani from "@/assets/dani-retrato.png.asset.json";
import { assetUrl, onAssetError } from "@/lib/asset";
import { figures, orgs, site, testimonios } from "@/content";

export function Confianza() {
  const { ref, visible } = useReveal<HTMLElement>(0.2);

  return (
    <section id="confianza" ref={ref} data-visible={visible} className="border-t border-border py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="eyebrow">03 — Confianza</p>

        <div className="mt-14 grid gap-14 md:grid-cols-[1fr_0.85fr] md:gap-20">
          <div className="reveal" data-visible={visible}>
            <p className="text-xs tracking-[0.2em] text-primary uppercase">{site.name}</p>
            <h2 className="font-display mt-3 text-4xl leading-tight md:text-6xl">{site.name}</h2>

            <div className="mt-10 grid grid-cols-3 gap-6 border-y border-border py-10">
              {figures.map((f) => (
                <div key={f.l}>
                  <p className="font-display text-5xl leading-none md:text-7xl">{f.n}</p>
                  <p className="mt-3 text-[11px] tracking-[0.2em] text-muted-foreground uppercase">{f.l}</p>
                </div>
              ))}
            </div>

            <p className="font-display mt-10 text-3xl leading-tight md:text-5xl">
              Facilitadores. Coaches. Líderes.
            </p>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
              Dani Jiménez forma a quienes sostienen grupos. Su trabajo no consiste en entregar más
              herramientas, sino en devolverle a cada facilitador la capacidad de decidir con
              criterio propio en el momento en que la sala se sale del plan.
            </p>

            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border pt-8">
              {orgs.map((o) => (
                <li key={o} className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                  {o}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal relative" data-visible={visible} style={{ transitionDelay: "160ms" }}>
            <div className="relative">
              <div className="absolute -top-6 -left-6 hidden h-24 w-24 border-t border-l border-primary md:block" />
              <img
                src={assetUrl(dani.url)}
                alt="Retrato editorial de Dani Jiménez"
                loading="lazy"
                className="w-full object-cover"
                style={{ clipPath: "polygon(0 0, 100% 6%, 100% 100%, 0 94%)" }}
                onError={(e) => onAssetError(e.currentTarget, dani.url)}
              />
              <div className="absolute -right-4 -bottom-6 hidden h-32 w-px bg-primary md:block" />
            </div>
            <p className="mt-6 text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
              Dani Jiménez — deformación con criterio
            </p>
            <Link
              to="/sobre-dani"
              className="hover-shift mt-4 inline-flex text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-primary"
            >
              Sobre Dani →
            </Link>
          </div>
        </div>

        <div className="reveal mt-24 grid gap-5 md:grid-cols-2" data-visible={visible}>
          {testimonios.map((t, i) => (
            <article
              key={t.name}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] transition-colors duration-500 hover:bg-graphite md:p-9"
            >
              <div className="flex items-start gap-5">
                <img
                  src={t.photo}
                  alt={t.name}
                  width={80}
                  height={80}
                  loading="lazy"
                  className="h-16 w-16 shrink-0 rounded-full object-cover ring-1 ring-border md:h-20 md:w-20"
                />
                <div className="min-w-0">
                  <p className="eyebrow">
                    {String(i + 1).padStart(2, "0")} — Voz
                  </p>
                  <p className="font-display mt-3 text-xl leading-tight text-muted-foreground transition-colors duration-500 group-hover:text-primary md:text-2xl">
                    {t.pregunta}
                  </p>
                  <blockquote className="mt-5">
                    <p className="text-base leading-snug md:text-lg">“{t.q}”</p>
                  </blockquote>
                  <p className="mt-5 text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
                    {t.name} — {t.a}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
