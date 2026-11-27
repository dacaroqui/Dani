import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { CardArt } from "@/components/site/card-art";
import { ModularCardTile } from "@/components/home/brand/modular";
import { cn } from "@/lib/utils";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/content";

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
  "grain group relative z-20 flex min-h-80 flex-col overflow-hidden rounded-2xl p-7 text-brand-paper md:min-h-96 md:p-9";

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
        <p className="text-[13px] font-bold tracking-[0.28em] text-brand-mint uppercase">
          {kicker}
        </p>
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
        <div className="relative z-20 mx-auto grid max-w-[1400px] gap-5 px-5 md:px-10">
          <a href={CONTACT_MAILTO} className={cn(cardCls, "md:max-w-xl")}>
            <ContactCard
              kicker="Escribir"
              title={CONTACT_EMAIL}
              cue="Escribir"
              art="/cards/card_contacto_escribir.webp"
              family="violet"
              crest="green"
            />
          </a>
        </div>
        <div className="h-24" />
      </main>
    </SiteLayout>
  );
}
