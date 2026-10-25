import { Link } from "@tanstack/react-router";
import { englishProducts, interaccionProducts, type ProductLine } from "@/content";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { CardArt } from "@/components/site/card-art";
import { ProductTile } from "@/components/site/product-accordion";
import { cn } from "@/lib/utils";

const PENDIENTE = "(contenido por definir)";

const SECCIONES = [
  "Para quién es",
  "Qué vas a vivir / Qué incluye",
  "Formato y duración",
  "Cómo funciona",
  "Inversión",
] as const;

const LINEA: Record<ProductLine, { nombre: string; acento: string }> = {
  ix: { nombre: "Interacciones de Máximo Valor", acento: "text-primary" },
  en: { nombre: "Inglés", acento: "text-brand-green" },
};

export function productosDeLinea(line: ProductLine) {
  return (line === "en" ? englishProducts : interaccionProducts).filter((p) => p.slug);
}

export function buscarProducto(line: ProductLine, slug: string) {
  return productosDeLinea(line).find((p) => p.slug === slug);
}

/**
 * Página de detalle de producto. La misma estructura para todos:
 * cabecera con la ilustración de la card, secciones fijas, invitación a
 * conversar y otros recomendados de la misma línea.
 */
export function ProductDetail({ line, slug }: { line: ProductLine; slug: string }) {
  const producto = buscarProducto(line, slug);
  if (!producto) return null;
  const meta = LINEA[line];
  const otros = productosDeLinea(line).filter((p) => p.slug !== slug);

  return (
    <SiteLayout closingBand={false}>
      <main>
        <PageIntro eyebrow={meta.nombre} eyebrowClass={meta.acento} title={producto.title} lede={producto.lede} />

        {producto.art ? (
          <div className="relative z-20 mx-auto -mt-6 max-w-[1400px] px-5 md:px-10">
            <div className="flex aspect-square w-32 items-center justify-center text-brand-violet md:w-44">
              <CardArt src={producto.art} />
            </div>
          </div>
        ) : null}

        <div
          data-mesh-surface="paper"
          className="relative z-20 mx-auto mt-16 grid max-w-[1400px] gap-12 px-5 md:grid-cols-2 md:gap-x-16 md:px-10"
        >
          {SECCIONES.map((titulo) => (
            <section key={titulo} aria-label={titulo}>
              <p className={cn("eyebrow", meta.acento)}>{titulo}</p>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{PENDIENTE}</p>
            </section>
          ))}
        </div>

        <section
          aria-label="Hablemos"
          data-mesh-surface="field"
          className="grain gradient-estado relative z-20 mt-24 overflow-hidden text-brand-paper"
        >
          <div className="relative z-[32] mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
            <h2 className="font-titulo max-w-[18ch] text-[clamp(2rem,7vw,3.6rem)] leading-[1.04]">
              Hablemos
            </h2>
            <p className="mt-6 max-w-lg text-lg text-brand-paper/85">{PENDIENTE}</p>
            <Link
              to="/contacto"
              className="group mt-10 inline-flex items-center gap-4 rounded-xl bg-brand-mint px-10 py-5 text-base font-bold tracking-[0.12em] text-brand-ink uppercase transition-transform duration-200 hover:-translate-y-1 hover:rotate-1"
            >
              Hablemos
              <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1.5">
                →
              </span>
            </Link>
          </div>
        </section>

        <section aria-label="Otros recomendados" className="relative z-20 mx-auto max-w-[1400px] px-5 py-24 md:px-10">
          <h2 className="font-titulo text-3xl md:text-4xl">Otros recomendados</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {otros.map((p, i) => (
              <li key={p.id}>
                <ProductTile product={p} index={line === "ix" ? i + 1 : i} open={false} onToggle={() => {}} />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </SiteLayout>
  );
}
