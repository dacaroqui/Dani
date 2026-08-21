import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/nav";
import { Thread } from "@/components/site/thread";
import { Hero } from "@/components/site/hero";
import { Friccion } from "@/components/site/friccion";
import { Criterio } from "@/components/site/criterio";
import { Intervencion } from "@/components/site/intervencion";
import { Ecosistema } from "@/components/site/ecosistema";
import { Autoridad } from "@/components/site/autoridad";
import { Diagnostico } from "@/components/site/diagnostico";
import { Agenda } from "@/components/site/agenda";
import { Contacto } from "@/components/site/contacto";


const title = "Dani Jiménez — Facilitación con criterio";
const description =
  "Formación de facilitadores con criterio, no con recetas. 26 años, 6 países: aprende cuándo intervenir, por qué y cuándo no hacerlo.";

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
    <main className="relative">
      <Nav />
      <Thread />
      <Hero />
      <Friccion />
      <Criterio />
      <Intervencion />
      <Ecosistema />
      <Autoridad />
      <Diagnostico />
      <Contacto />
    </main>
  );
}
