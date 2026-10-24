import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { CardArt } from "@/components/site/card-art";
import { ModularCardTile } from "@/components/home/brand/modular";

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
  "grain group relative z-20 flex min-h-80 flex-col overflow-hidden rounded-2xl p-7 text-brand-paper transition-transform duration-500 ease-out hover:z-30 hover:scale-[1.02] focus-visible:scale-[1.02] md:min-h-96 md:p-9";

function ContactCard({
  kicker,
  title,
  cue,
  art,
  family,
  crest,
}: {
  kicker: string;
  title: string;
  cue: string;
  art: string;
  family: "green" | "violet";
  crest: "green" | "violet";
}) {
  return (
    <>
      <ModularCardTile family={family} crest={crest} className="absolute inset-0 h-full w-full" />
      <div
        aria-hidden
        className="absolute inset-0 bg-brand-ink/0 transition-colors duration-500 group-hover:bg-brand-ink/15"
      />
      <span
        aria-hidden
        className="absolute top-5 right-5 z-[2] translate-y-1 bg-brand-paper/90 px-3 py-1.5 text-xs font-bold tracking-[0.14em] uppercase text-brand-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-80"
      >
        {cue} →
      </span>
      <div className="pointer-events-none relative z-[2] mx-auto mt-8 mb-6 flex aspect-square w-[48%] max-w-[8.25rem] items-center justify-center">
        <CardArt src={art} />
      </div>
      <div className="relative z-[1] mt-auto">
        <p className="text-[13px] font-bold tracking-[0.28em] text-brand-mint uppercase">{kicker}</p>
        <p className="font-titulo mt-2 text-2xl break-words md:text-3xl">{title}</p>
      </div>
    </>
  );
}

function ContactoPage() {
  return (
    <SiteLayout closingBand={false}>
      <main>
        <PageIntro
          eyebrow="Contacto"
          title="Si algo te incomodó un poco, probablemente sea buena señal."
          lede="Una conversación de 30 minutos, sin guion y sin venta. O un correo."
        />
        <div className="relative z-20 mx-auto grid max-w-[1400px] gap-5 px-5 md:grid-cols-2 md:px-10">
          <a href="mailto:hola@danijimenez.com" className={cardCls}>
            <ContactCard kicker="Escribir" title="hola@danijimenez.com" cue="Escribir" art="/cards/card_contacto_escribir.webp" family="violet" crest="green" />
          </a>
          <Link to="/test-deformado" className={cardCls}>
            <ContactCard kicker="Antes, si quieres" title="¿Qué tan deformado estás?" cue="Hacer el test" art="/cards/card_contacto_test.webp" family="green" crest="violet" />
          </Link>
        </div>
        <div className="h-24" />
      </main>
    </SiteLayout>
  );
}
