import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { englishProducts, interaccionProducts, type Product, type ProductLine } from "@/content";

const lineMeta: Record<ProductLine, { kicker: string; title: string; to: "/ingles" | "/interacciones"; tone: string }> =
  {
    en: { kicker: "English", title: "Inglés", to: "/ingles", tone: "teal" },
    ix: { kicker: "Interacciones", title: "Interacciones", to: "/interacciones", tone: "ochre" },
  };

function Item({
  product,
  open,
  onToggle,
}: {
  product: Product;
  open: boolean;
  onToggle: () => void;
}) {
  const tone = product.line === "en" ? "text-teal" : "text-ochre";
  return (
    <div className="border-b border-border">
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex w-full items-baseline justify-between gap-4 py-5 text-left"
      >
        <span className={`font-display text-2xl leading-tight md:text-3xl ${open ? tone : ""}`}>
          {product.title}
        </span>
        <span className="text-muted-foreground">{open ? "–" : "+"}</span>
      </button>
      {open ? (
        <div className="pb-6">
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{product.lede}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed">{product.body}</p>
        </div>
      ) : null}
    </div>
  );
}

export function DualProductAccordion() {
  const [openId, setOpenId] = useState<string | null>(englishProducts[0]?.id ?? null);

  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
      <Column line="en" products={englishProducts} openId={openId} onToggle={toggle} />
      <Column line="ix" products={interaccionProducts} openId={openId} onToggle={toggle} />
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
      <p className={`eyebrow ${line === "en" ? "text-teal" : "text-ochre"}`}>{meta.kicker}</p>
      <div className="mt-6">
        {products.map((p) => (
          <Item key={p.id} product={p} open={openId === p.id} onToggle={() => onToggle(p.id)} />
        ))}
      </div>
      <Link
        to={meta.to}
        className="hover-shift mt-8 inline-flex text-sm tracking-[0.16em] uppercase text-muted-foreground hover:text-primary"
      >
        Ver {meta.title} →
      </Link>
    </div>
  );
}

export function ProductList({ line }: { line: ProductLine }) {
  const products = line === "en" ? englishProducts : interaccionProducts;
  const [openId, setOpenId] = useState<string | null>(products[0]?.id ?? null);

  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-24 md:px-10">
      {products.map((p) => (
        <Item
          key={p.id}
          product={p}
          open={openId === p.id}
          onToggle={() => setOpenId((cur) => (cur === p.id ? null : p.id))}
        />
      ))}
    </div>
  );
}
