import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ONDA_PALETTE, OndaCardTile } from "@/components/home/brand/ondas";
import {
  ModularCardTile,
  modularCardCrest,
  modularCardFamily,
} from "@/components/home/brand/modular";
import { CardArt } from "@/components/site/card-art";
import { SiglaInfo } from "@/components/site/sigla-info";
import { englishProducts, interaccionProducts, type Product, type ProductLine } from "@/content";
import { useKeepInView } from "@/hooks/use-keep-in-view";
import { cn } from "@/lib/utils";

const lineMeta: Record<
  ProductLine,
  { kicker: string; title: string; to: "/ingles" | "/interacciones" }
> = {
  en: { kicker: "English", title: "Inglés", to: "/ingles" },
  ix: { kicker: "Interacciones de Máximo Valor", title: "Interacciones de Máximo Valor", to: "/interacciones" },
};

// Tinta legible por tesela (AA), la misma regla que en la home: papel
// sobre los tonos profundos; tinta sobre menta.
const TEXT_EN = ["text-brand-ink", "text-brand-paper", "text-brand-paper", "text-brand-paper"];
const TEXT_IX = ["text-brand-paper", "text-brand-ink", "text-brand-paper", "text-brand-paper"];

function lineAccent(line: ProductLine) {
  return line === "en" ? "text-brand-green" : "text-primary";
}

/**
 * Tarjeta de producto: la misma pieza de marca que en la home — tesela de
 * onda con borde en S (English) o columna modular coronada por la cresta
 * de la vecina (Interacciones) — con degradado de la paleta, grano y el
 * hover que mueve la pieza y expande levemente la tarjeta. Al abrirla, el
 * detalle aparece debajo de la tesela.
 */
export function ProductTile({
  product,
  index,
  open,
  onToggle,
}: {
  product: Product;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useKeepInView(ref, open);
  const en = product.line === "en";
  const paletteIndex = product.wide ? 3 : !en && index > 0 ? index - 1 : index;
  const tileClass = cn(
    "grain group relative z-20 flex w-full flex-col rounded-2xl p-6 text-left md:p-7",
    product.art
      ? "h-[22rem] sm:h-[24rem] xl:h-[26rem]"
      : "h-44 justify-end sm:h-60 xl:h-72",
    product.wide && "sm:h-[18rem] sm:flex-row sm:items-center xl:h-[20rem]",
    (en ? TEXT_EN : TEXT_IX)[paletteIndex % 4],
  );
  const cue =
    product.to === "/interacciones/programa"
      ? "Ver el programa"
      : product.to
        ? "Hacer el test"
        : product.slug
          ? "Ver más"
          : open
            ? "Cerrar"
            : "Ver más";

  return (
    <div>
      <div
        ref={ref}
        className={tileClass}
        style={{ overflowAnchor: open ? "auto" : "none" }}
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          {en ? (
            <OndaCardTile
              family={ONDA_PALETTE[index % 4] ?? "mint"}
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <ModularCardTile
              family={modularCardFamily(paletteIndex)}
              crest={modularCardCrest(paletteIndex)}
              className="absolute inset-0 h-full w-full"
            />
          )}
        </div>
        <div
          aria-hidden
          className="absolute inset-0 bg-brand-ink/0 transition-colors duration-500 group-hover:bg-brand-ink/15 group-has-[:focus-visible]:bg-brand-ink/15"
        />
        {product.to ? (
          <Link
            to={product.to}
            aria-label={`${cue}: ${product.title}`}
            className="absolute inset-0 z-[31] rounded-2xl outline-none"
          />
        ) : product.slug ? (
          <Link
            to={en ? "/ingles/$slug" : "/interacciones/$slug"}
            params={{ slug: product.slug }}
            aria-label={`Ver más: ${product.title}`}
            className="absolute inset-0 z-[31] rounded-2xl outline-none"
          />
        ) : (
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? `Cerrar ${product.title}` : `Ver más: ${product.title}`}
            onClick={onToggle}
            className="absolute inset-0 z-[31] rounded-2xl outline-none"
          />
        )}
        <span
          aria-hidden
          className="pointer-events-none absolute top-5 right-5 z-[2] translate-y-1 bg-brand-paper/90 px-3 py-1.5 text-xs font-bold tracking-[0.14em] uppercase text-brand-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-80"
        >
          {cue} →
        </span>
        {product.art ? (
          <div className={cn("pointer-events-none relative z-[2] mx-auto mt-8 flex aspect-square w-[48%] max-w-[8.25rem] items-center justify-center", product.wide && "sm:mt-0 sm:w-36 sm:shrink-0")}>
            <CardArt src={product.art} />
          </div>
        ) : null}
        <div className={cn("pointer-events-none relative mt-auto min-h-[6.25rem] w-full", product.wide && "sm:mt-0")}>
          <h3 className="font-titulo flex min-h-[3.25rem] items-center text-xl leading-snug">
            <span className="inline-flex items-center gap-2.5">
              <span>{product.title}</span>
              {product.fullTitle ? (
                <span className="pointer-events-auto relative z-[32]">
                  <SiglaInfo
                    sigla={product.title}
                    fullTitle={product.fullTitle}
                    tone={en ? "green" : "violet"}
                  />
                </span>
              ) : null}
            </span>
          </h3>
          <p className="mt-2 min-h-[2.5rem] text-sm leading-relaxed opacity-90">{product.lede}</p>
        </div>
      </div>
      {open && !product.to && !product.slug ? (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
          {product.body}
        </p>
      ) : null}
    </div>
  );
}

export function DualProductAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);
  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <div className="mt-14 grid gap-8 md:grid-cols-2">
      <Column line="ix" products={interaccionProducts} openId={openId} onToggle={toggle} />
      <Column line="en" products={englishProducts} openId={openId} onToggle={toggle} />
    </div>
  );
}

function Column({
  line,
  products,
  openId,
  onToggle,
}: {
  line: ProductLine;
  products: Product[];
  openId: string | null;
  onToggle: (id: string) => void;
}) {
  const meta = lineMeta[line];
  return (
    <div>
      <p className={`eyebrow ${lineAccent(line)}`}>{meta.kicker}</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {products.map((p, i) => (
          <li key={p.id} className={p.wide ? "sm:col-span-2" : undefined}>
            <ProductTile
              product={p}
              index={i}
              open={openId === p.id}
              onToggle={() => onToggle(p.id)}
            />
          </li>
        ))}
      </ul>
      <Link
        to={meta.to}
        className={`hover-shift mt-8 inline-flex text-sm tracking-[0.2em] uppercase text-muted-foreground ${
          line === "en" ? "hover:text-brand-green" : "hover:text-primary"
        }`}
      >
        Ver {meta.title} →
      </Link>
    </div>
  );
}

export function ProductList({ line }: { line: ProductLine }) {
  const products = line === "en" ? englishProducts : interaccionProducts;
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="relative z-20 mx-auto max-w-[1400px] px-5 pb-24 md:px-10">
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {products.map((p, i) => (
          <li key={p.id} className={p.wide ? "sm:col-span-2" : undefined}>
            <ProductTile
              product={p}
              index={i}
              open={openId === p.id}
              onToggle={() => setOpenId((cur) => (cur === p.id ? null : p.id))}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
