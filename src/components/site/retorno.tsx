import { Link } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { audiences } from "@/content";

function AudienceCard({ a }: { a: (typeof audiences)[number] }) {
  const inner = (
    <>
      <p className="eyebrow">{a.title}</p>
      <p className="font-display mt-5 text-2xl leading-tight md:text-3xl">{a.text}</p>
      <span className="mt-8 inline-flex text-sm tracking-[0.16em] text-primary uppercase">
        {a.cta} →
      </span>
    </>
  );
  const cls =
    "flex h-full flex-col rounded-2xl border border-border bg-card p-8 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] transition-colors hover:border-primary hover:bg-primary/10 md:p-10";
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

export function Retorno() {
  const { ref, visible } = useReveal<HTMLElement>(0.15);

  return (
    <section id="retorno" ref={ref} className="border-t border-border">
      <div
        className="reveal mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32"
        data-visible={visible}
      >
        <h2 className="font-display max-w-[16ch] text-4xl leading-[1.05] md:text-6xl">
          Tres formas de entrar.
        </h2>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {audiences.map((a) => (
            <AudienceCard key={a.id} a={a} />
          ))}
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Link
            to="/test-deformado"
            className="group rounded-2xl border border-border bg-card p-8 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] transition-colors hover:border-primary hover:bg-primary/10 md:p-10"
          >
            <p className="eyebrow">Test</p>
            <p className="font-display mt-4 text-2xl md:text-3xl">Empezar ahora</p>
            <p className="mt-3 text-sm text-muted-foreground">
              5 preguntas · resultado inmediato · sin registro
            </p>
            <span className="mt-8 inline-flex text-sm tracking-[0.16em] text-primary uppercase">
              Hacer el test
              <span className="ml-3 transition-transform group-hover:translate-x-2">→</span>
            </span>
          </Link>
          <Link
            to="/contacto"
            className="group rounded-2xl border border-border bg-card p-8 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] transition-colors hover:border-primary hover:bg-primary/10 md:p-10"
          >
            <p className="eyebrow">Conversar</p>
            <p className="font-display mt-4 text-2xl md:text-3xl">Hablar con Dani</p>
            <p className="mt-3 text-sm text-muted-foreground">30 min · online · sin receta</p>
            <span className="mt-8 inline-flex text-sm tracking-[0.16em] uppercase transition-colors group-hover:text-primary">
              Escribir
              <span className="ml-3 transition-transform group-hover:translate-x-2">→</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
