import logo from "@/assets/logo-wide.png.asset.json";

const vias = [
  { label: "Escribir a Dani", value: "hola@danijimenez.com", href: "mailto:hola@danijimenez.com" },
  { label: "Agenda una conversación", value: "30 min · online", href: "mailto:hola@danijimenez.com?subject=Conversaci%C3%B3n" },
  { label: "LinkedIn", value: "/in/danijimenez", href: "https://www.linkedin.com" },
];

export function Contacto() {
  return (
    <footer id="contacto" className="border-t border-border">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <p className="eyebrow">07 — Contacto</p>
        <h2 className="font-display mt-6 max-w-3xl text-4xl leading-tight md:text-6xl">
          Si algo de todo esto te incomodó un poco, probablemente sea buena señal.
        </h2>

        <div className="mt-16 grid gap-px border border-border bg-border md:grid-cols-3">
          {vias.map((v) => (
            <a
              key={v.label}
              href={v.href}
              className="group bg-background p-8 transition-colors duration-500 hover:bg-graphite"
            >
              <p className="eyebrow">{v.label}</p>
              <p className="mt-4 text-lg transition-colors duration-300 group-hover:text-primary md:text-xl">
                {v.value}
              </p>
            </a>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-border pt-10 md:flex-row md:items-center">
          <img src={logo.url} alt="Dani Jiménez" className="h-7 w-auto object-contain" />
          <p className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
            Facilitación con criterio · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
