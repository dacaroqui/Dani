import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import {
  ModularCardTile,
  modularCardCrest,
  modularCardFamily,
} from "@/components/home/brand/modular";
import { audiences } from "@/content";
import { cn } from "@/lib/utils";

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

// Tinta legible por tesela (AA), la misma regla que en las tarjetas IMV
// de la home: papel sobre los tonos profundos; tinta sobre menta.
const TEXT_IX = ["text-brand-paper", "text-brand-ink", "text-brand-paper", "text-brand-paper"];

function EntrarCard({ a, i }: { a: (typeof audiences)[number]; i: number }) {
  const cls = cn(
    "grain group relative flex h-44 flex-col justify-end overflow-hidden rounded-2xl p-6 outline-none transition-transform duration-500 ease-out hover:z-10 hover:scale-[1.03] focus-visible:z-10 focus-visible:scale-[1.03] sm:h-60 md:p-7",
    TEXT_IX[i % 4],
  );
  const inner = (
    <>
      <ModularCardTile
        family={modularCardFamily(i)}
        crest={modularCardCrest(i)}
        className="absolute inset-0 h-full w-full"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-brand-ink/0 transition-colors duration-500 group-hover:bg-brand-ink/15 group-focus-visible:bg-brand-ink/15"
      />
      <span
        aria-hidden
        className="absolute top-5 right-5 translate-y-1 bg-brand-paper/90 px-3 py-1.5 text-xs font-bold tracking-[0.14em] uppercase text-brand-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-80"
      >
        {a.cta} →
      </span>
      <div className="relative mt-auto min-h-[6.25rem] w-full">
        <h2 className="font-titulo min-h-[3.25rem] text-xl leading-snug">{a.title}</h2>
        <p className="mt-2 min-h-[2.5rem] text-sm leading-relaxed opacity-90">{a.text}</p>
      </div>
    </>
  );
  switch (a.href) {
    case "/contacto":
      return (
        <Link to="/contacto" className={cls}>
          {inner}
        </Link>
      );
    case "/test-deformado":
      return (
        <Link to="/test-deformado" className={cls}>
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
        <div className="relative z-20 mx-auto max-w-[1400px] px-5 pb-28 md:px-10">
          <ul className="grid gap-4 md:grid-cols-3">
            {audiences.map((a, i) => (
              <li key={a.id}>
                <EntrarCard a={a} i={i} />
              </li>
            ))}
          </ul>
        </div>
      </main>
    </SiteLayout>
  );
}
