import { createFileRoute } from "@tanstack/react-router";

import { ProductsPage } from "@/components/pages/products-page";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products | KanProkaGno Innovation" },
      {
        name: "description",
        content: "Browse the KanProkaGno Innovation product catalog and filter by category and price.",
      },
      { property: "og:title", content: "Products | KanProkaGno Innovation" },
      {
        property: "og:description",
        content: "Explore the KanProkaGno Innovation product catalog.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});