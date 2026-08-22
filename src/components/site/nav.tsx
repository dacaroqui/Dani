import { useEffect, useState } from "react";
import logo from "@/assets/logo-wide.png.asset.json";

const links = [
  { href: "#criterio", label: "Criterio" },
  { href: "#intervencion", label: "Intervención" },
  { href: "#ecosistema", label: "Programas" },
  { href: "#diagnostico", label: "Diagnóstico" },
  { href: "#contacto", label: "Contacto" },
];

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? "border-b border-border bg-background/85 backdrop-blur-md" : ""
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="flex items-center" aria-label="Dani Jiménez — inicio">
          <img src={logo.url} alt="Dani Jiménez" className="h-9 w-auto object-contain md:h-11" />
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-xs tracking-[0.18em] uppercase text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#diagnostico"
            className="border border-border px-4 py-2 text-xs tracking-[0.18em] uppercase transition-colors hover:border-primary hover:text-primary"
          >
            Diagnóstico
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="text-xs tracking-[0.2em] uppercase text-muted-foreground md:hidden"
          aria-expanded={open}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background px-5 pb-6 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-border py-4 text-sm tracking-[0.15em] uppercase"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
