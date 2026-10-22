import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { navLinks } from "@/content";
import { DaniStarLockup } from "@/components/home/brand/dani-star";

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-5 md:h-20 md:px-10">
        <Link to="/" aria-label="Dani Jiménez — inicio">
          <DaniStarLockup
            starClassName="h-7 md:h-8"
            nameClassName="text-[13px] font-bold tracking-[0.22em] uppercase"
          />
        </Link>

        <div className="hidden items-center gap-6 lg:flex xl:gap-9">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              {...("hash" in l ? { hash: l.hash } : {})}
              activeOptions={{ exact: "exact" in l && l.exact }}
              className="group relative rounded-sm text-[13px] font-semibold tracking-[0.16em] uppercase text-foreground/70 transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground [&>span]:w-full" }}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-sm text-base tracking-[0.12em] text-foreground lg:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
        >
          {open ? "Cerrar" : "Menú"}
        </button>
      </nav>

      {open ? (
        <div
          id="menu-movil"
          className="min-h-[calc(100svh-3.5rem)] bg-background px-5 pb-10 lg:hidden"
        >
          {navLinks.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              {...("hash" in l ? { hash: l.hash } : {})}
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
