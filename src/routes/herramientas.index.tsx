import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { ToolsList } from "@/components/site/tools-list";
import { ModularCardTile } from "@/components/home/brand/modular";

const title = "Herramientas — Dani Jiménez";

export const Route = createFileRoute("/herramientas/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: "Siete herramientas curadas: qué, para qué y cuándo." },
    ],
  }),
  component: HerramientasPage,
});

function HerramientasPage() {
  return (
    <SiteLayout>
      <main>
        <PageIntro
          eyebrow="Criterio"
          title="En un escenario se necesita…"
          lede="Cómo usamos el criterio en las dinámicas que siguen, para tu equipo."
        />
        <div className="mx-auto max-w-[1400px] px-5 pb-28 md:px-10 md:pb-40">
          <Link
            to="/herramientas/batalla-naval"
            className="grain group relative mb-14 flex h-52 flex-col justify-end overflow-hidden rounded-2xl p-7 text-brand-paper transition-transform duration-500 ease-out hover:z-10 hover:scale-[1.02] md:h-64 md:p-9"
          >
            <ModularCardTile
              family="green"
              crest="violet"
              className="absolute inset-0 h-full w-full"
            />
            {/* El degradado se intensifica en hover. */}
            <div
              aria-hidden
              className="absolute inset-0 bg-brand-ink/0 transition-colors duration-500 group-hover:bg-brand-ink/15"
            />
            <span
              aria-hidden
              className="absolute top-5 right-5 translate-y-1 rounded-full bg-brand-paper/90 px-3 py-1.5 text-xs font-bold tracking-[0.14em] uppercase text-brand-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-80"
            >
              Jugar →
            </span>
            <p className="relative text-[13px] font-bold tracking-[0.28em] text-brand-mint uppercase">
              Juego jugable
            </p>
            <h2 className="font-titulo relative mt-2 text-2xl md:text-3xl">Batalla Naval Ágil</h2>
            <p className="relative mt-2 max-w-xl text-sm leading-relaxed opacity-90 md:text-base">
              La decisión con recursos limitados, en tablero: 40 disparos, US$ 400.000 y cinco
              barcos escondidos.
            </p>
          </Link>
          <ToolsList />
        </div>
      </main>
    </SiteLayout>
  );
}
