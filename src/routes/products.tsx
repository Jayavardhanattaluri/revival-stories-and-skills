import { createFileRoute } from "@tanstack/react-router";

import { ProductsPage } from "@/components/pages/products-page";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Leaf Board 2.0 & Products | KanProkaGno Innovation Private Limited" },
      {
        name: "description",
        content:
          "Meet the Leaf Board 2.0, a dual-core STM32 + ESP32 development board from KanProkaGno for robotics, IoT, and the classroom.",
      },
      {
        property: "og:title",
        content: "Leaf Board 2.0 & Products | KanProkaGno Innovation Private Limited",
      },
      {
        property: "og:description",
        content:
          "Meet the Leaf Board 2.0 — a dual-core STM32 + ESP32 development board for robotics, IoT, and the classroom.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});
