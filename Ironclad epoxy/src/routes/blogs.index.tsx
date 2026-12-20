import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blogs/")({
  staticData: { sitemap: false },
  beforeLoad: ({ location }) => {
    throw redirect({ to: "/blog", search: location.search, statusCode: 301 });
  },
});
