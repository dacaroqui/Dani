import { createFileRoute, notFound } from "@tanstack/react-router";
import { buscarProducto, ProductDetail } from "@/components/producto/product-detail";

export const Route = createFileRoute("/interacciones_/$slug")({
  loader: ({ params }) => {
    const producto = buscarProducto("ix", params.slug);
    if (!producto) throw notFound();
    return { titulo: producto.title, lede: producto.lede };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.titulo ?? "Interacciones"} · Dani Jiménez` },
      { name: "description", content: loaderData?.lede ?? "" },
    ],
  }),
  component: Pagina,
});

function Pagina() {
  const { slug } = Route.useParams();
  return <ProductDetail line="ix" slug={slug} />;
}
