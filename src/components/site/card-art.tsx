import { OutlineIcon, type OutlineIconName } from "@/components/site/outline-icon";
import { cn } from "@/lib/utils";

/**
 * Ilustración de card: ícono de línea de la marca, sin fondo, en el color
 * del texto de la tarjeta (currentColor) para mantener el contraste.
 * `src` acepta el nombre del ícono o una ruta heredada (/cards/card_imv_libro.webp).
 */
const LEGACY: Record<string, OutlineIconName> = {
  card_imv_libro: "cubo",
  card_imv_mapa: "icosaedro",
  card_imv_flow: "tetraedro",
  card_imv_seeing: "dodecaedro",
  card_eng_talk: "icosaedro",
  card_eng_being: "dodecaedro",
  card_eng_presentations: "tetraedro",
  card_eng_interview: "cubo",
  card_contacto_escribir: "contacto_escribir",
  card_contacto_test: "octaedro",
  ilustracion_barquito: "barquito",
};

export function iconFromArt(src: string): OutlineIconName {
  const base = src
    .split("/")
    .pop()!
    .replace(/\.(webp|png|svg)$/, "");
  return LEGACY[base] ?? (base as OutlineIconName);
}

export function CardArt({ src, className }: { src: string; className?: string | undefined }) {
  return <OutlineIcon name={iconFromArt(src)} className={cn("icon-float h-full w-full", className)} />;
}
