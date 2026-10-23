import { createFileRoute } from "@tanstack/react-router";
import { HomeLayout } from "@/components/home/home-layout";
import { ScrollStory } from "@/components/home/scroll-story";
import { SinPelos } from "@/components/home/sin-pelos";
import { Camino } from "@/components/home/camino";
import { ComoTrabajo } from "@/components/home/como-trabajo";
import { DaniSection } from "@/components/home/dani-section";
import { MeshSeam } from "@/components/home/mesh-seam";
import { Cta } from "@/components/home/cta";
import { caminos } from "@/content";

const title = "Dani Jiménez — Moldear Interacciones Conscientes";
const description =
  "La cultura de interacción no se hereda. Se construye, y construirla duele. Interacciones de Máximo Valor e Interactions in English.";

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
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&family=Space+Grotesk:wght@700&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <HomeLayout>
      <main>
        <ScrollStory />
        <SinPelos />
        {caminos.map((c) => (
          <Camino key={c.id} camino={c} />
        ))}
        <ComoTrabajo />
        <DaniSection />
        <MeshSeam />
        <Cta />
      </main>
    </HomeLayout>
  );
}
