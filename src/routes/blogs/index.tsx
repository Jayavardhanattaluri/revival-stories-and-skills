import { createFileRoute } from "@tanstack/react-router";

import { BlogsPage } from "@/components/pages/blogs-page";
import { blogPostsQueryOptions } from "@/lib/content.queries";

export const Route = createFileRoute("/blogs/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(blogPostsQueryOptions),
  head: () => ({
    meta: [
      { title: "Blog | KanProkaGno Innovation" },
      {
        name: "description",
        content: "Read technology insights, company news, and practical knowledge from the KanProkaGno team.",
      },
      { property: "og:title", content: "Blog | KanProkaGno Innovation" },
      {
        property: "og:description",
        content: "Technology insights, company news, and practical knowledge from our team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlogsPage,
});