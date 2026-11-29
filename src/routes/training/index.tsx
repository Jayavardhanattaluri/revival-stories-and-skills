import { createFileRoute } from "@tanstack/react-router";

import { ProgramsPage } from "@/components/pages/programs-page";
import { courseProgramsQueryOptions } from "@/lib/content.queries";

export const Route = createFileRoute("/training/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(courseProgramsQueryOptions),
  head: () => ({
    meta: [
      { title: "Training Programs | KanProkagno Innovation" },
      {
        name: "description",
        content:
          "Explore practical training programs from KanProkagno Innovation, designed to build skills for the digital age.",
      },
      { property: "og:title", content: "Training Programs | KanProkagno Innovation" },
      {
        property: "og:description",
        content: "Build practical skills through KanProkagno Innovation training programs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ProgramsPage mode="training" />,
});