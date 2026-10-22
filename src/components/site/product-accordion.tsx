import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Briefcase,
  ClipboardCheck,
  Compass,
  MessagesSquare,
  Mic,
  ScanSearch,
  Users,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { englishProducts, interaccionProducts, type Product, type ProductLine } from "@/content";
import { useKeepInView } from "@/hooks/use-keep-in-view";

const productIcon: Record<string, LucideIcon> = {
  "en-test": ClipboardCheck,
  "en-entrevistas": MessagesSquare,
  "en-coaching": Compass,
  "en-orales": Mic,
  "ix-test": ScanSearch,
  "ix-libro": BookOpen,
  "ix-maletin": Briefcase,
  "ix-flow": Waves,
  "ix-lideres": Users,
};

const lineMeta: Record<
  ProductLine,
  { kicker: string; title: string; to: "/ingles" | "/interacciones" }
> = {
  en: { kicker: "English", title: "Inglés", to: "/ingles" },
  ix: { kicker: "Interacciones", title: "Interacciones", to: "/interacciones" },
};

const cardShell =
  "rounded-2xl border border-border bg-card p-8 shadow-[inset_0_1px_0_oklch(1_0_0/0.06)] transition-colors duration-500 md:p-9";

function lineAccent(line: ProductLine) {
  return line === "en" ? "text-brand-green" : "text-primary";
}

function lineBorder(line: ProductLine) {
  return line === "en" ? "border-brand-green" : "border-primary";
}

function lineHover(line: ProductLine) {
  return line === "en"
    ? "hover:border-brand-green hover:bg-brand-green/10"
    : "hover:border-primary hover:bg-primary/10";
}

function Card({
  product,
  open,
  onToggle,
}: {
  product: Product;
  open: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const Icon = productIcon[product.id];
  useKeepInView(ref, open);

  return (
    <button
      ref={ref}
      type="button"
      aria-expanded={open}
      onClick={onToggle}
      className={`group w-full text-left ${cardShell} ${lineHover(product.line)} ${open ? lineBorder(product.line) : ""}`}
      style={{ overflowAnchor: open ? "auto" : "none" }}
    >
      <div className="flex items-start justify-between gap-4">
        <p className={`eyebrow ${lineAccent(product.line)}`}>
          {product.line === "en" ? "English" : "Interacciones"}
        </p>
        {Icon ? (
          <Icon
            aria-hidden
            strokeWidth={1.25}
            className={`h-5 w-5 shrink-0 ${lineAccent(product.line)}`}
          />
        ) : null}
      </div>
      <h3 className="mt-4 text-xl leading-tight md:text-2xl">{product.title}</h3>
      {open ? (
        <div className="mt-4 space-y-3">
          <p className="text-sm leading-relaxed text-muted-foreground">{product.lede}</p>
          <p className="text-sm leading-relaxed text-muted-foreground">{product.body}</p>
        </div>
      ) : (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.lede}</p>
      )}
      <span
        className={`mt-6 inline-flex text-xs tracking-[0.22em] uppercase ${lineAccent(product.line)}`}
      >
        {open ? "Cerrar" : "Ver"}
        <span className="ml-3 transition-transform duration-500 group-hover:translate-x-2">→</span>
      </span>
    </button>
  );
}

export function DualProductAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);
  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <div className="mt-14 grid gap-8 md:grid-cols-2">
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
      <p className={`eyebrow ${lineAccent(line)}`}>{meta.kicker}</p>
      <div className="mt-6 grid gap-4">
        {products.map((p) => (
          <Card key={p.id} product={p} open={openId === p.id} onToggle={() => onToggle(p.id)} />
        ))}
      </div>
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
    <div className="mx-auto max-w-[1400px] px-5 pb-24 md:px-10">
      <div className="grid gap-4 md:grid-cols-2">
        {products.map((p) => (
          <Card
            key={p.id}
            product={p}
            open={openId === p.id}
            onToggle={() => setOpenId((cur) => (cur === p.id ? null : p.id))}
          />
        ))}
      </div>
    </div>
  );
}
