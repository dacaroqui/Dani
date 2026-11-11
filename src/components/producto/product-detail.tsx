import { Link } from "@tanstack/react-router";
import { englishProducts, interaccionProducts, programaProducto, type ProductLine } from "@/content";
import { SiteLayout, PageIntro } from "@/components/site/layout";
import { CardArt } from "@/components/site/card-art";
import { OutlineIcon } from "@/components/site/outline-icon";
import { ProductTile } from "@/components/site/product-accordion";
import { cn } from "@/lib/utils";

import { CONTENIDO } from "@/components/producto/contenido";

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
  const otros = [
    ...(line === "ix" ? [programaProducto] : []),
    ...productosDeLinea(line).filter((p) => p.slug !== slug),
  ];
  const c = CONTENIDO[slug];
  const secciones = c
    ? [
        { titulo: "Para quién es", texto: c.paraQuien, icon: "cubo" as const },
        { titulo: "Qué incluye", texto: c.incluye, icon: "icosaedro" as const },
        { titulo: "Cómo funciona", texto: c.comoFunciona, icon: "tetraedro" as const },
      ]
    : [];

  return (
    <SiteLayout closingBand={false}>
      <main>
        <PageIntro eyebrow={meta.nombre} eyebrowClass={meta.acento} title={producto.title} lede={c?.hero ?? producto.lede} />

        {producto.art ? (
          <div className="relative z-20 mx-auto -mt-6 max-w-[1400px] px-5 md:px-10">
            <div className="flex aspect-square w-32 items-center justify-center text-brand-violet md:w-44">
              <CardArt src={producto.art} />
            </div>
          </div>
        ) : null}

        <div
          data-mesh-surface="paper"
          className="relative z-20 mx-auto mt-16 grid max-w-[1400px] gap-4 px-5 md:px-10 lg:grid-cols-3"
        >
          {secciones.map((s) => (
            <section
              key={s.titulo}
              aria-label={s.titulo}
              className="rounded-2xl border-2 border-brand-violet/20 bg-white/70 p-6 md:p-8"
            >
              <div className="size-10 text-brand-violet">
                <OutlineIcon name={s.icon} className="h-full w-full" />
              </div>
              <p className={cn("eyebrow mt-5", meta.acento)}>{s.titulo}</p>
              <p className="mt-3 text-lg leading-relaxed text-brand-ink">{s.texto}</p>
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
            {c ? <p className="mt-6 max-w-lg text-lg text-brand-paper/85">{c.cta}</p> : null}
            <Link
              to="/contacto"
              className="group mt-10 inline-flex items-center gap-4 rounded-xl bg-brand-mint px-10 py-5 text-base font-bold tracking-[0.12em] text-brand-ink uppercase transition-transform duration-200 hover:-translate-y-1 hover:rotate-1"
            >
              Hablemos
              <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1.5">
                →
              </span>
            </Link>
            {c?.extra ? (
              <Link
                to={c.extra.to}
                className="mt-6 block w-fit text-sm font-bold tracking-[0.14em] text-brand-paper uppercase underline underline-offset-4 md:mt-0 md:ml-8 md:inline-block"
              >
                {c.extra.label} →
              </Link>
            ) : null}
          </div>
        </section>

        <section aria-label="Otros recomendados" className="relative z-20 mx-auto max-w-[1400px] px-5 py-24 md:px-10">
          <h2 className="font-titulo text-3xl md:text-4xl">Otros recomendados</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {otros.map((p, i) => (
              <li key={p.id} className={p.wide ? "sm:col-span-2" : undefined}>
                <ProductTile product={p} index={line === "ix" ? i + 1 : i} open={false} onToggle={() => {}} />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </SiteLayout>
  );
}
