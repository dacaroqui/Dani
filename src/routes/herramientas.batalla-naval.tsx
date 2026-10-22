import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/layout";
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
    <SiteLayout closingBand={false}>
      <main className="mx-auto max-w-[1600px] px-5 pt-24 pb-20 md:px-10 md:pt-32">
        <header className="mb-8">
          <p className="eyebrow">Herramientas · Juego de taller</p>
          <h1 className="font-titulo mt-4 text-4xl leading-[1.02] md:text-6xl">
            Batalla Naval Ágil
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            40 disparos, US$ 400.000 y cinco barcos escondidos. Cada decisión cuesta; hundir paga.
          </p>
        </header>
        <BatallaNaval />
      </main>
    </SiteLayout>
  );
}
