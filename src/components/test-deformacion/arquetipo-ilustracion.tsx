import { cn } from "@/lib/utils";
import type { PerfilClave } from "@/lib/test-deformacion/data";

export const ARQUETIPO_ARTE: Record<PerfilClave, string> = {
  arquitecto: "/arquetipos/arquitecto.svg",
  salvavidas: "/arquetipos/salvavidas.svg",
  tecnico: "/arquetipos/tecnico.svg",
  generalista: "/arquetipos/generalista.svg",
};

export function ArquetipoIlustracion({
  perfil,
  className,
  alt,
}: {
  perfil: PerfilClave;
  className?: string | undefined;
  alt?: string;
}) {
  return (
    <img
      src={ARQUETIPO_ARTE[perfil]}
      alt={alt ?? ""}
      className={cn("aspect-square w-full bg-brand-paper object-cover", className)}
    />
  );
}
