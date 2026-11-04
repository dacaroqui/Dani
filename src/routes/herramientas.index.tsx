import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { ToolsList } from "@/components/site/tools-list";
import { ToolTile } from "@/components/site/tool-tile";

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
        <div className="relative z-20 mx-auto max-w-[1400px] px-5 pb-28 md:px-10 md:pb-40">
          <ToolTile
            to="/herramientas/batalla-naval"
            kicker="Dinámica de interacción"
            art="/cards/ilustracion_barquito.webp"
            title="Batalla Naval Ágil"
            lede="La decisión con recursos limitados, en tablero: 40 disparos, US$ 400.000 y cinco barcos escondidos."
            cue="Jugar"
            className="mb-14"
          />
          <ToolsList />
        </div>
      </main>
    </SiteLayout>
  );
}
