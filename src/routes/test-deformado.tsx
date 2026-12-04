import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/layout";
import { TestExperience } from "@/components/test-deformacion/test-experience";

const title = "¿Qué tan deformado estás? | Dani Jiménez";
const description =
  "Autodiagnóstico de 12 preguntas sobre tu deformación profesional al liderar interacciones: Arquitecto, Salvavidas, Técnico o Generalista.";

export const Route = createFileRoute("/test-deformado")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: "¿Qué tan deformado estás?" },
      { property: "og:description", content: description },
    ],
  }),
  component: TestDeformadoPage,
});

function TestDeformadoPage() {
  return (
    <SiteLayout closingBand={false} mesh="edge">
      <main className="relative z-20 min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-5rem)]">
        <div className="h-14 md:h-20" />
        <TestExperience />
      </main>
    </SiteLayout>
  );
}
