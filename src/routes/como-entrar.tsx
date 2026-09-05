import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { audiences } from "@/content";

const title = "Entrar — Dani Jiménez";

export const Route = createFileRoute("/como-entrar")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: "Cómo entrar: líderes, coaches y organizaciones." },
    ],
  }),
  component: ComoEntrarPage,
});

function EntrarCard({ a }: { a: (typeof audiences)[number] }) {
  const cls =
    "rounded-2xl border border-border bg-card p-8 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] transition-colors hover:border-primary hover:bg-primary/10 md:p-10";
  const inner = (
    <>
      <h2 className="font-display text-3xl">{a.title}</h2>
      <p className="mt-4 text-sm text-muted-foreground">{a.text}</p>
      <span className="mt-6 inline-block text-sm tracking-[0.16em] text-primary uppercase">
        {a.cta} →
      </span>
    </>
  );
  switch (a.href) {
    case "/contacto":
      return (
        <Link to="/contacto" className={cls}>
          {inner}
        </Link>
      );
    case "/test":
      return (
        <Link to="/test" className={cls}>
          {inner}
        </Link>
      );
    case "mailto:hola@danijimenez.com":
      return (
        <a href={a.href} className={cls}>
          {inner}
        </a>
      );
    default: {
      const _x: never = a;
      return _x;
    }
  }
}

function ComoEntrarPage() {
  return (
    <SiteLayout>
      <main>
        <PageIntro
          eyebrow="Entrar"
          title="Elige desde dónde llegas."
          lede="Tres audiencias, las mismas puertas: test, conversación o un escrito. Sin /programas sueltos."
        />
        <div className="mx-auto max-w-[1400px] px-5 pb-28 md:px-10">
          <div className="grid gap-5 md:grid-cols-3">
            {audiences.map((a) => (
              <EntrarCard key={a.id} a={a} />
            ))}
          </div>
        </div>
      </main>
    </SiteLayout>
  );
}
