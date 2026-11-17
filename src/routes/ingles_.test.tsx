import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { TestInglesExperiencia } from "@/components/test-ingles/experiencia";

export const Route = createFileRoute("/ingles_/test")({
  head: () => ({
    meta: [
      { title: "Test diagnóstico de inglés · Dani Jiménez" },
      {
        name: "description",
        content: "Filtro diagnóstico de la línea Interactions in English. No es una certificación.",
      },
    ],
  }),
  component: Pagina,
});

function Pagina() {
  return (
    <SiteLayout closingBand={false}>
      <main>
        <PageIntro
          eyebrow="Interactions in English"
          eyebrowClass="text-brand-green"
          title="Test diagnóstico"
          lede="Un filtro para ver si ya puedes sostener una entrevista en inglés. No es una certificación."
        />
        <TestInglesExperiencia />
      </main>
    </SiteLayout>
  );
}
