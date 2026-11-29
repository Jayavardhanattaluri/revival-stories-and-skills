import { createFileRoute } from "@tanstack/react-router";

import { ProductsPage } from "@/components/pages/products-page";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products | KanProkagno Innovation" },
      {
        name: "description",
        content: "Browse the KanProkagno Innovation product catalog and filter by category and price.",
      },
      { property: "og:title", content: "Products | KanProkagno Innovation" },
      {
        property: "og:description",
        content: "Explore the KanProkagno Innovation product catalog.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});