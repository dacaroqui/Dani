import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { TestInglesExperiencia } from "@/components/test-ingles/experiencia";
import { INSTRUCCIONES, TITULO } from "@/lib/test-ingles/preguntas";

export const Route = createFileRoute("/ingles_/test")({
  head: () => ({
    meta: [
      { title: `${TITULO} · Dani Jiménez` },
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
          title={TITULO}
          titleClassName="mt-6 max-w-4xl text-4xl md:text-6xl"
          lede={INSTRUCCIONES}
        />
        <TestInglesExperiencia />
      </main>
    </SiteLayout>
  );
}
