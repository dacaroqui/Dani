import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { ToolsList } from "@/components/site/tools-list";
import { DaniStar } from "@/components/home/brand/dani-star";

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
            className="card-marca grain group mb-14 flex flex-wrap items-center justify-between gap-6 rounded-2xl p-8 md:p-10"
          >
            <div className="flex items-center gap-6">
              <DaniStar withGrain={false} className="h-12 w-auto shrink-0" />
              <div>
                <p className="eyebrow">Juego jugable</p>
                <h2 className="font-display mt-2 text-2xl md:text-3xl">Batalla Naval Ágil</h2>
                <p className="mt-2 max-w-xl text-sm text-muted-foreground md:text-base">
                  La decisión con recursos limitados, en tablero: 40 disparos, US$ 400.000 y cinco
                  barcos escondidos.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-3 text-sm font-bold tracking-[0.16em] text-brand-green uppercase">
              Jugar
              <span
                aria-hidden
                className="transition-transform duration-200 group-hover:translate-x-1.5"
              >
                →
              </span>
            </span>
          </Link>
          <ToolsList />
        </div>
      </main>
    </SiteLayout>
  );
}
