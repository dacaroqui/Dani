import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { navLinks } from "@/content";

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid || open ? "border-b border-border bg-background/90 backdrop-blur-md" : ""
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 md:px-10">
        <Link to="/" className="flex items-center gap-3" aria-label="Dani Jiménez — inicio">
          <img src="/favicon.svg?v=2" alt="" width={32} height={32} className="h-8 w-8" />
          <span className="text-xs tracking-[0.22em] uppercase">Dani Jiménez</span>
        </Link>

        <div className="hidden items-center gap-9 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: "exact" in l && l.exact }}
              className="group relative text-xs tracking-[0.18em] uppercase text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="text-base tracking-[0.12em] text-foreground lg:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
        >
          {open ? "Cerrar" : "Menú"}
        </button>
      </nav>

      {open ? (
        <div id="menu-movil" className="min-h-[calc(100svh-5rem)] bg-background px-5 pb-10 lg:hidden">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block border-b border-border py-5 text-2xl"
            >
              {l.label}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}
