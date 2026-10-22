import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import dani from "@/assets/dani-retrato.png.asset.json";
import { assetUrl, onAssetError } from "@/lib/asset";
import { figures, site } from "@/content";

const title = "Sobre Dani Jiménez";

export const Route = createFileRoute("/sobre-dani")({
  head: () => ({
    meta: [
      { title },
      {
        name: "description",
        content: "Dani Jiménez: facilitación con criterio. 26 años, 6 países.",
      },
    ],
  }),
  component: SobreDaniPage,
});

function SobreDaniPage() {
  return (
    <SiteLayout>
      <main>
        <PageIntro
          eyebrow={site.name}
          title="La foto va pronto. El nombre, antes."
          lede="Dani Jiménez — no Daniel. Quien sostiene grupos y forma a quienes los sostienen."
        />
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 pb-28 md:grid-cols-2 md:px-10">
          <img
            src={assetUrl(dani.url)}
            alt="Retrato de Dani Jiménez"
            className="w-full object-cover"
            style={{ clipPath: "polygon(0 0, 100% 5%, 100% 100%, 0 95%)" }}
            onError={(e) => onAssetError(e.currentTarget, dani.url)}
          />
          <div>
            <div className="grid grid-cols-3 gap-4 border-y border-border py-8">
              {figures.map((f) => (
                <div key={f.l}>
                  <p className="font-display text-4xl">{f.n}</p>
                  <p className="mt-2 text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                    {f.l}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-base leading-relaxed text-muted-foreground">
              Su trabajo no consiste en entregar más herramientas. Consiste en devolverle a cada
              persona la capacidad de decidir con criterio propio cuando la interacción se sale del
              plan: interacción → criterio → intervenir.
            </p>
            <Link
              to="/contacto"
              className="mt-8 inline-flex text-sm tracking-[0.16em] uppercase hover:text-primary"
            >
              Conversar →
            </Link>
          </div>
        </div>
      </main>
    </SiteLayout>
  );
}
