import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { BatallaNaval } from "@/components/herramientas/batalla-naval";

const title = "Batalla Naval Ágil — Dani Jiménez";

export const Route = createFileRoute("/herramientas/batalla-naval")({
  head: () => ({
    meta: [
      { title },
      {
        name: "description",
        content:
          "Juego de taller: 40 disparos, US$ 400.000 y cinco barcos escondidos. Cada decisión cuesta; hundir paga.",
      },
    ],
  }),
  component: BatallaNavalPage,
});

function BatallaNavalPage() {
  return (
    <SiteLayout mesh="edge">
      <main>
        <PageIntro
          compact
          eyebrow="Interacciones · Herramienta de taller"
          title="Batalla Naval Ágil"
          lede="40 disparos, US$ 400.000 y cinco barcos escondidos. Cada decisión cuesta; hundir paga."
        />
        <div className="relative z-20 mx-auto max-w-[1600px] px-5 pb-16 md:px-10 md:pb-20">
          <BatallaNaval />
        </div>
      </main>
    </SiteLayout>
  );
}
