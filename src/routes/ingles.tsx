import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { ProductList } from "@/components/site/product-accordion";

const title = "Inglés — Dani Jiménez";

export const Route = createFileRoute("/ingles")({
  head: () => ({
    meta: [
      { title },
      {
        name: "description",
        content: "Línea en inglés: diagnóstico, entrevistas, coaching y presentaciones.",
      },
    ],
  }),
  component: InglesPage,
});

function InglesPage() {
  return (
    <SiteLayout>
      <main>
        <PageIntro
          eyebrow="English"
          eyebrowClass="text-brand-green"
          title="Inglés con criterio, no con recetas."
          lede="Cuatro puertas. La misma pregunta: qué necesita esta conversación, no cuántas palabras te faltan."
        />
        <ProductList line="en" />
      </main>
    </SiteLayout>
  );
}
