import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blogs/$slug")({
  staticData: { sitemap: false },
  beforeLoad: ({ params }) => {
    throw redirect({ to: "/blog/$slug", params: { slug: params.slug }, statusCode: 301 });
  },
});
