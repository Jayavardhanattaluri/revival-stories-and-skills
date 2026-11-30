import { createFileRoute } from "@tanstack/react-router";

import { ProductsPage } from "@/components/pages/products-page";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products | KanProkaGno Innovation Private Limited" },
      {
        name: "description",
        content:
          "Browse the KanProkaGno Innovation Private Limited product catalog and filter by category and price.",
      },
      { property: "og:title", content: "Products | KanProkaGno Innovation Private Limited" },
      {
        property: "og:description",
        content: "Explore the KanProkaGno Innovation Private Limited product catalog.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});
