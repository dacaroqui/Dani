import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { tools } from "@/content";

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
        <div className="mx-auto grid max-w-[1400px] gap-px border-y border-border bg-border px-0 pb-0 md:grid-cols-2">
          {tools.map((t) => (
            <article key={t.id} className="bg-background px-5 py-10 md:px-10">
              <h2 className="font-display text-3xl">{t.name}</h2>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="eyebrow">Qué</dt>
                  <dd className="mt-1 text-muted-foreground">{t.what}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Para qué</dt>
                  <dd className="mt-1 text-muted-foreground">{t.forWhat}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Cuándo</dt>
                  <dd className="mt-1 text-muted-foreground">{t.when}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </main>
    </SiteLayout>
  );
}
