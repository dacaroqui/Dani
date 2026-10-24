import { createFileRoute, notFound } from "@tanstack/react-router";
import { buscarProducto, ProductDetail } from "@/components/producto/product-detail";

export const Route = createFileRoute("/ingles_/$slug")({
  loader: ({ params }) => {
    const producto = buscarProducto("en", params.slug);
    if (!producto) throw notFound();
    return { titulo: producto.title, lede: producto.lede };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.titulo ?? "Inglés"} · Dani Jiménez` },
      { name: "description", content: loaderData?.lede ?? "" },
    ],
  }),
  component: Pagina,
});

function Pagina() {
  const { slug } = Route.useParams();
  return <ProductDetail line="en" slug={slug} />;
}
