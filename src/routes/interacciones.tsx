import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { ProductList } from "@/components/site/product-accordion";

const title = "Interacciones — Dani Jiménez";

export const Route = createFileRoute("/interacciones")({
  head: () => ({
    meta: [
      { title },
      {
        name: "description",
        content: "Línea de interacciones: test, libro, maletín, Flow Learning y programa líderes.",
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
      </main>
    </SiteLayout>
  );
}
