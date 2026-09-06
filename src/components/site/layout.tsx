import type { ReactNode } from "react";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { Thread } from "@/components/site/thread";
import { HeroMesh } from "@/components/site/hero-mesh";
import { cn } from "@/lib/utils";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-svh">
      <HeroMesh />
      <div className="relative z-10">
        <Nav />
        <Thread />
        {children}
        <Footer />
      </div>
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  lede,
  eyebrowClass,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  eyebrowClass?: string;
}) {
  return (
    <header className="mx-auto max-w-[1400px] px-5 pt-32 pb-12 md:px-10 md:pt-40 md:pb-16">
      <p className={cn("eyebrow", eyebrowClass)}>{eyebrow}</p>
      <h1 className="font-display mt-6 max-w-[16ch] text-5xl leading-[1.02] md:text-7xl">{title}</h1>
      {lede ? <p className="mt-6 max-w-xl text-lg text-muted-foreground">{lede}</p> : null}
    </header>
  );
}

export function Section({
  id,
  children,
  className,
  wide = false,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <section id={id} className={cn("border-t border-border", className)}>
      <div className={cn("mx-auto px-5 py-24 md:px-10 md:py-32", wide ? "max-w-none" : "max-w-[1400px]")}>
        {children}
      </div>
    </section>
  );
}
