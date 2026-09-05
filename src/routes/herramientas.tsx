import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { ToolsList } from "@/components/site/tools-list";

const title = "Herramientas — Dani Jiménez";

export const Route = createFileRoute("/herramientas")({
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
          lede="Lista curada. Cada herramienta responde tres preguntas: qué es, para qué sirve, cuándo usarla."
        />
        <div className="mx-auto max-w-[1400px] px-5 pb-28 md:px-10 md:pb-40">
          <ToolsList />
        </div>
      </main>
    </SiteLayout>
  );
}
