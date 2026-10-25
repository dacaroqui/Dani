import { OutlineIcon } from "@/components/site/outline-icon";
import { cn } from "@/lib/utils";
import type { PerfilClave } from "@/lib/test-deformacion/data";

const ICONO = {
  arquitecto: "perfil_arquitecto",
  salvavidas: "perfil_salvavidas",
  tecnico: "perfil_tecnico",
  generalista: "perfil_generalista",
} as const;

export function ArquetipoIlustracion({
  perfil,
  className,
  alt,
}: {
  perfil: PerfilClave;
  className?: string | undefined;
  alt?: string;
}) {
  return <OutlineIcon name={ICONO[perfil]} title={alt || undefined} className={cn("aspect-square w-full", className)} />;
}
