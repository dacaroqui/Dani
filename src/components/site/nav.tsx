import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { navLinks } from "@/content";
import { DaniStarLockup } from "@/components/home/brand/dani-star";
import { cn } from "@/lib/utils";

type NavItem = (typeof navLinks)[number];

function itemActivo(pathname: string, hash: string, link: NavItem): boolean {
  const marca = hash.replace(/^#/, "");
  if (link.to === "/herramientas") return pathname.startsWith("/herramientas");
  if ("exact" in link && link.exact) {
    return pathname === "/" && (marca === "" || marca === "top");
  }
  if ("hash" in link && link.hash) {
    if (pathname === "/" && marca === link.hash) return true;
    switch (link.hash) {
      case "linea-imv":
        return pathname.startsWith("/interacciones") || pathname.startsWith("/test-deformado");
      case "linea-ingles":
        return pathname.startsWith("/ingles") || pathname.startsWith("/test-ingles");
      case "como-trabajo":
        return pathname.startsWith("/como-entrar");
      case "dani":
        return pathname.startsWith("/sobre-dani");
      case "hablemos":
        return pathname.startsWith("/contacto");
      default: {
        const _n: never = link.hash as never;
        return _n;
      }
    }
  }
  return false;
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useRouterState({
    select: (s) => ({ pathname: s.location.pathname, hash: s.location.hash }),
  });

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
          {navLinks.map((l) => {
            const activo = itemActivo(pathname, hash, l);
            return (
              <Link
                key={l.label}
                to={l.to}
                {...("hash" in l ? { hash: l.hash } : {})}
                aria-current={activo ? "page" : undefined}
                className={cn(
                  "group relative rounded-sm text-[13px] font-semibold tracking-[0.16em] uppercase text-foreground/70 outline-none transition-colors hover:text-foreground focus-visible:text-foreground",
                  activo && "text-foreground",
                )}
              >
                {l.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-[2px] bg-primary transition-all duration-300",
                    activo ? "w-full" : "w-0 group-hover:w-full group-focus-visible:w-full",
                  )}
                />
              </Link>
            );
          })}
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
          {navLinks.map((l) => {
            const activo = itemActivo(pathname, hash, l);
            return (
              <Link
                key={l.label}
                to={l.to}
                {...("hash" in l ? { hash: l.hash } : {})}
                onClick={() => setOpen(false)}
                aria-current={activo ? "page" : undefined}
                className={cn(
                  "block border-b border-border py-5 text-2xl",
                  activo && "text-foreground",
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </div>
      ) : null}
    </header>
  );
}
