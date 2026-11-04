import { cn } from "@/lib/utils";

/** Íconos de línea (outline) de la marca. Trazo en currentColor, sin rellenos. */
export const OUTLINE_ICONS = {
  cubo: '<path d="M32 10 L51.1 21 L51.1 43 L32 54 L12.9 43 L12.9 21 Z"/><path d="M12.9 21 L32 32 L51.1 21"/><path d="M32 32 L32 54"/>',
  icosaedro:
    '<path d="M32 10 L51.1 21 L51.1 43 L32 54 L12.9 43 L12.9 21 Z"/><path d="M32 20 L42.4 38 L21.6 38 Z"/><path d="M32 20 L12.9 21"/><path d="M32 20 L32 10"/><path d="M32 20 L51.1 21"/><path d="M42.4 38 L51.1 21"/><path d="M42.4 38 L51.1 43"/><path d="M42.4 38 L32 54"/><path d="M21.6 38 L32 54"/><path d="M21.6 38 L12.9 43"/><path d="M21.6 38 L12.9 21"/>',
  tetraedro:
    '<path d="M32 9 L10 50 L54 50 Z"/><path d="M32 9 L37 39"/><path d="M10 50 L37 39"/><path d="M54 50 L37 39"/>',
  dodecaedro:
    '<path d="M32 10 L44.9 14.2 L52.9 25.2 L52.9 38.8 L44.9 49.8 L32 54 L19.1 49.8 L11.1 38.8 L11.1 25.2 L19.1 14.2 Z"/><path d="M32 21 L42.5 28.6 L38.5 40.9 L25.5 40.9 L21.5 28.6 Z"/><path d="M32 21 L32 10"/><path d="M42.5 28.6 L52.9 25.2"/><path d="M38.5 40.9 L44.9 49.8"/><path d="M25.5 40.9 L19.1 49.8"/><path d="M21.5 28.6 L11.1 25.2"/>',
  octaedro:
    '<path d="M32 8 L53 32 L32 56 L11 32 Z"/><path d="M11 32 L26 37 L53 32"/><path d="M32 8 L26 37 L32 56"/>',
  barquito:
    '<path d="M30 10v34"/><path d="M30 14l16 26H30"/><path d="M26 18l-12 22h12"/><path d="M10 46h44l-6 8H16z"/>',
  being:
    '<circle cx="24" cy="22" r="6"/><path d="M12 50c0-8 5-14 12-14s12 6 12 14"/><circle cx="42" cy="24" r="5"/><path d="M38 37c1-1 3-1 4-1c6 0 10 5 10 12"/>',
  contacto_escribir:
    '<rect x="8" y="16" width="48" height="32" rx="3"/><path d="M10 19l22 16l22-16"/>',
  flow: '<path d="M10 22c6-5 11-5 16 0s11 5 16 0s9-4 12-2"/><path d="M10 32c6-5 11-5 16 0s11 5 16 0s9-4 12-2"/><path d="M10 42c6-5 11-5 16 0s11 5 16 0s9-4 12-2"/>',
  interview:
    '<path d="M14 20v26M14 36h12v10"/><path d="M50 20v26M50 36H38v10"/><path d="M28 28h8"/>',
  libro:
    '<path d="M32 18c-6-4-14-5-22-4v32c8-1 16 0 22 4c6-4 14-5 22-4V14c-8-1-16 0-22 4z"/><path d="M32 18v32"/><circle cx="32" cy="52" r="1.6" fill="currentColor" stroke="none"/>',
  mapa: '<circle cx="32" cy="32" r="18"/><path d="M32 22l6 16l-6-3l-6 3z" fill="currentColor"/><path d="M32 8v4M32 52v4M8 32h4M52 32h4"/>',
  perfil_arquitecto:
    '<path d="M12 52V12l40 40z"/><path d="M20 44V32l12 12z"/><path d="M12 22h4M12 32h4M12 42h4"/>',
  perfil_generalista:
    '<path d="M10 20h10c10 0 14 24 24 24h10"/><path d="M10 44h10c10 0 14-24 24-24h10"/><path d="M48 14l6 6l-6 6M48 38l6 6l-6 6"/>',
  perfil_salvavidas:
    '<circle cx="32" cy="32" r="20"/><circle cx="32" cy="32" r="9"/><path d="M26 25l-8-8M38 25l8-8M26 39l-8 8M38 39l8 8"/>',
  perfil_tecnico:
    '<circle cx="32" cy="32" r="7"/><path d="M32 10v6M32 48v6M10 32h6M48 32h6M16.5 16.5l4.2 4.2M43.3 43.3l4.2 4.2M16.5 47.5l4.2-4.2M43.3 20.7l4.2-4.2"/><circle cx="32" cy="32" r="16"/>',
  presentations:
    '<rect x="10" y="12" width="44" height="28" rx="2"/><path d="M32 40v8M24 54l8-6l8 6"/><path d="M18 32l8-8l6 5l10-9"/>',
  seeing:
    '<path d="M8 32c6-9 14-14 24-14s18 5 24 14c-6 9-14 14-24 14S14 41 8 32z"/><circle cx="32" cy="32" r="7"/><circle cx="32" cy="32" r="1.8" fill="currentColor" stroke="none"/>',
  talk: '<path d="M12 16h40a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H28l-10 8v-8h-6a4 4 0 0 1-4-4V20a4 4 0 0 1 4-4z"/><path d="M20 28h24M20 34h14"/>',
  test: '<circle cx="24" cy="38" r="9"/><path d="M30 32l16-16M40 22l5 5M45 17l4 4"/><path d="M48 36l1.5 4l4 1.5l-4 1.5l-1.5 4l-1.5-4l-4-1.5l4-1.5z"/><path d="M14 12l1 3l3 1l-3 1l-1 3l-1-3l-3-1l3-1z"/>',
} as const;

export type OutlineIconName = keyof typeof OUTLINE_ICONS;

export function OutlineIcon({
  name,
  className,
  title,
}: {
  name: OutlineIconName;
  className?: string | undefined;
  title?: string | undefined;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn("h-full w-full", className)}
      dangerouslySetInnerHTML={{ __html: OUTLINE_ICONS[name] }}
    />
  );
}
