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

const cardCls =
  "card-marca grain group rounded-2xl p-8 transition-transform duration-300 hover:-translate-y-1 md:p-12";

function ContactoPage() {
  return (
    <SiteLayout closingBand={false}>
      <main>
        <PageIntro
          eyebrow="Contacto"
          title="Si algo te incomodó un poco, probablemente sea buena señal."
          lede="Una conversación de 30 minutos, sin guion y sin venta. O un correo."
        />
        <div className="mx-auto grid max-w-[1400px] gap-5 px-5 md:grid-cols-2 md:px-10">
          <a href="mailto:hola@danijimenez.com" className={cardCls}>
            <p className="eyebrow">Escribir</p>
            <p className="mt-4 text-xl transition-colors group-hover:text-brand-violet">
              hola@danijimenez.com
            </p>
          </a>
          <Link to="/test" className={cardCls}>
            <p className="eyebrow">Antes, si quieres</p>
            <p className="mt-4 text-xl transition-colors group-hover:text-brand-violet">
              Hacer el test — sin dejar el correo
            </p>
          </Link>
        </div>
        <div className="h-24" />
      </main>
    </SiteLayout>
  );
}
