import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";

const title = "Contacto — Dani Jiménez";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: "Escribir a Dani Jiménez o agendar una conversación." },
    ],
  }),
  component: ContactoPage,
});

function ContactoPage() {
  return (
    <SiteLayout>
      <main>
        <PageIntro
          eyebrow="Contacto"
          title="Si algo te incomodó un poco, probablemente sea buena señal."
          lede="Una conversación de 30 minutos, sin guion y sin venta. O un correo."
        />
        <div className="mx-auto grid max-w-[1400px] gap-5 px-5 md:grid-cols-2 md:px-10">
          <a
            href="mailto:hola@danijimenez.com"
            className="rounded-2xl border border-border bg-card p-8 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] transition-colors hover:border-primary hover:bg-primary/10 md:p-12"
          >
            <p className="eyebrow">Escribir</p>
            <p className="mt-4 text-xl">hola@danijimenez.com</p>
          </a>
          <Link
            to="/test"
            className="rounded-2xl border border-border bg-card p-8 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] transition-colors hover:border-primary hover:bg-primary/10 md:p-12"
          >
            <p className="eyebrow">Antes, si quieres</p>
            <p className="mt-4 text-xl">Hacer el test — sin dejar el correo</p>
          </Link>
        </div>
        <div className="h-24" />
      </main>
    </SiteLayout>
  );
}
