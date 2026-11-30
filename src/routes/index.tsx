import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/pages/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KanProkaGno Innovation | Technology & Training" },
      {
        name: "description",
        content:
          "KanProkaGno Innovation delivers technology solutions, business services, and practical training across emerging industries.",
      },
      { property: "og:title", content: "KanProkaGno Innovation | Technology & Training" },
      {
        property: "og:description",
        content:
          "Technology solutions, business services, and practical training for a changing world.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
