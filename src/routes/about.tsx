import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/pages/about-page";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About KanProkagno Innovation | Our Company" },
      {
        name: "description",
        content:
          "Learn about KanProkagno Innovation’s mission, values, technology work, and team.",
      },
      { property: "og:title", content: "About KanProkagno Innovation" },
      {
        property: "og:description",
        content: "Our mission, values, technology work, and team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});