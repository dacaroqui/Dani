import { useRef, useState } from "react";
import { tools } from "@/content";
import { useKeepInView } from "@/hooks/use-keep-in-view";

/** Lista vertical de producción: filas, divisores, acento verde + punto. */
export function ToolsList() {
  const [open, setOpen] = useState(tools[0]?.id ?? "");
  const current = tools.find((t) => t.id === open) ?? tools[0];
  const panelRef = useRef<HTMLElement>(null);
  useKeepInView(panelRef, open);

  return (
    <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <ul className="border-t border-border">
        {tools.map((t) => {
          const on = t.id === open;
          return (
            <li key={t.id} className="border-b border-border">
              <button
                type="button"
                onClick={() => setOpen(t.id)}
                aria-pressed={on}
                className={`flex w-full items-center justify-between py-5 text-left text-base transition-colors md:py-6 md:text-lg ${
                  on ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.name}
                <span
                  aria-hidden
                  className={`h-2 w-2 shrink-0 rounded-full ${on ? "bg-primary" : "bg-transparent"}`}
                />
              </button>
            </li>
          );
        })}
      </ul>
      {current ? (
        <article ref={panelRef} className="lg:sticky lg:top-28">
          <h3 className="font-display text-3xl md:text-4xl">{current.name}</h3>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className="eyebrow">Qué</dt>
              <dd className="mt-2 text-sm text-muted-foreground md:text-base">{current.what}</dd>
            </div>
            <div>
              <dt className="eyebrow">Para qué</dt>
              <dd className="mt-2 text-sm text-muted-foreground md:text-base">{current.forWhat}</dd>
            </div>
            <div>
              <dt className="eyebrow">Cuándo</dt>
              <dd className="mt-2 text-sm text-muted-foreground md:text-base">{current.when}</dd>
            </div>
          </dl>
        </article>
      ) : null}
    </div>
  );
}
