import { Link } from "@tanstack/react-router";
import { CONTACT_EMAIL, CONTACT_LINKEDIN, CONTACT_MAILTO, site } from "@/content";

export function Footer() {
  return (
    <footer id="contacto-pie" className="border-t border-border">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="text-[13px] font-semibold tracking-[0.2em] uppercase">{site.name}</p>
        <nav
          aria-label="Contacto"
          className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted-foreground"
        >
          <a href={CONTACT_MAILTO} className="transition-colors hover:text-primary">
            {CONTACT_EMAIL}
          </a>
          <Link to="/contacto" className="transition-colors hover:text-primary">
            Conversar
          </Link>
          <a
            href={CONTACT_LINKEDIN}
            rel="noreferrer"
            target="_blank"
            className="transition-colors hover:text-primary"
          >
            LinkedIn
          </a>
        </nav>
        <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
          Interacciones con criterio · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
