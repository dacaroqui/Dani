import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { ProductList } from "@/components/site/product-accordion";
import { ToolTile } from "@/components/site/tool-tile";

const title = "Interacciones — Dani Jiménez";

export const Route = createFileRoute("/interacciones")({
  head: () => ({
    meta: [
      { title },
      {
        name: "description",
        content: "Línea de interacciones: programa, libro, mapa, Flow Learning y Secretos de la educación.",
      },
    ],
  }),
  component: InteraccionesPage,
});

function InteraccionesPage() {
  return (
    <SiteLayout>
      <main>
        <PageIntro
          eyebrow="Interacciones"
          eyebrowClass="text-primary"
          title="Intervenir en la sala, no decorarla."
          lede="Deformación es el hilo. Los productos son puertas para diagnosticar, practicar y desarrollar criterio."
        />
        <ProductList line="ix" />
        <div className="relative z-20 mx-auto -mt-12 max-w-[1400px] px-5 pb-24 md:px-10">
          <ToolTile
            to="/herramientas/batalla-naval"
            kicker="Dinámica de interacción"
            art="/cards/ilustracion_barquito.webp"
            title="Batalla Naval Ágil"
            lede="40 disparos, US$ 400.000 y cinco barcos escondidos. La decisión con recursos limitados, en tablero."
            cue="Jugar"
          />
        </div>
      </main>
    </SiteLayout>
  );
}
