import { Link } from "@tanstack/react-router";
import { site } from "@/content";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="flex items-center gap-3">
          <span className="h-2 w-2 bg-primary" aria-hidden />
          <span className="font-display text-2xl">{site.name}</span>
        </p>
        <p className="max-w-md text-sm text-muted-foreground">{site.tagline}</p>
        <div className="flex flex-wrap gap-6 text-sm">
          <Link to="/contacto" className="hover:text-primary">
            Contacto
          </Link>
          <Link to="/sobre-dani" className="hover:text-primary">
            Sobre Dani
          </Link>
          <a href="mailto:hola@danijimenez.com" className="hover:text-primary">
            hola@danijimenez.com
          </a>
        </div>
      </div>
    </footer>
  );
}
