import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/layout";
import { Ordinario } from "@/components/site/ordinario";
import { Llamado } from "@/components/site/llamado";
import { Confianza } from "@/components/site/confianza";
import { Umbral } from "@/components/site/umbral";
import { Aliados } from "@/components/site/aliados";
import { Crisis } from "@/components/site/crisis";
import { Revelacion } from "@/components/site/revelacion";
import { Transformacion } from "@/components/site/transformacion";
import { Retorno } from "@/components/site/retorno";

const title = "Dani Jiménez — interacción, criterio, intervenir";
const description =
  "De la dinámica que no funciona al criterio que sí interviene. Inglés e interacciones, con octaedro y Deformación como hilo.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <main>
        <Ordinario />
        <Llamado />
        <Confianza />
        <Umbral />
        <Aliados />
        <Crisis />
        <Revelacion />
        <Transformacion />
        <Retorno />
      </main>
    </SiteLayout>
  );
}
