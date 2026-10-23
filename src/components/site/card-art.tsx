import { cn } from "@/lib/utils";

/**
 * Ilustración oficial de card: webp con png de respaldo. `object-contain`
 * para que la pieza transparente flote sin recortarse ni recuadro.
 */
export function CardArt({
  src,
  className,
}: {
  src: string;
  className?: string | undefined;
}) {
  const png = src.endsWith(".webp") ? `${src.slice(0, -5)}.png` : src;
  return (
    <picture>
      <source type="image/webp" srcSet={src} />
      <img alt="" src={png} className={cn("h-full w-full object-contain", className)} />
    </picture>
  );
}
