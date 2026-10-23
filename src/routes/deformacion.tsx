import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";

const title = "Deformación — Dani Jiménez";

export const Route = createFileRoute("/deformacion")({
  head: () => ({
    meta: [
      { title },
      {
        name: "description",
        content: "Deformación auténtica: el hilo que recorre el trabajo. El libro acompaña.",
      },
    ],
  }),
  component: DeformacionPage,
});

function DeformacionPage() {
  return (
    <SiteLayout>
      <main>
        <PageIntro
          eyebrow="Hilo"
          title="Deformación auténtica."
          lede="No es el producto estrella. Es la anotación que recorre el trabajo: cómo una práctica viva se tuerce para seguir siendo fiel."
        />
        <article className="relative z-20 mx-auto max-w-[1400px] space-y-10 px-5 pb-28 md:px-10">
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            El octaedro es geométrico por fuera y orgánico por dentro. Deformación nombra ese
            adentro: lo que cambia cuando una interacción real empuja el plan.
          </p>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            El libro acompaña esa idea. No sustituye la sala, el test ni el acompañamiento. Si
            llegaste buscando un método, este no es un método. Es un permiso para no fingir
            simetría.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/test-deformado"
              className="border border-border px-6 py-4 text-sm tracking-[0.16em] uppercase hover:border-primary hover:text-primary"
            >
              ¿Qué tan deformado estás?
            </Link>
            <Link
              to="/interacciones"
              className="border border-border px-6 py-4 text-sm tracking-[0.16em] uppercase hover:border-primary hover:text-primary"
            >
              Ver interacciones
            </Link>
          </div>
        </article>
      </main>
    </SiteLayout>
  );
}
