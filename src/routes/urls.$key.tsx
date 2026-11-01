import { createFileRoute, notFound } from "@tanstack/react-router";

import { site } from "@/config/site";

// Fallback for hosts without the nginx 307s in deploy/nginx.conf.
export const Route = createFileRoute("/urls/$key")({
  loader: ({ params }) => {
    const destination = site.urls[params.key];
    if (!destination) throw notFound();

    return { destination };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `Redirecting to: ${loaderData.destination}` },
          { name: "robots", content: "noindex" },
          { httpEquiv: "refresh", content: `0;url=${loaderData.destination}` },
        ]
      : [],
    links: loaderData ? [{ rel: "canonical", href: loaderData.destination }] : [],
  }),
  component: Redirect,
});

function Redirect() {
  const { destination } = Route.useLoaderData();

  return (
    <main className="flex flex-1 items-center justify-center p-8 text-sm text-muted-foreground">
      <a href={destination} className="hover:text-foreground hover:underline">
        Redirecting to {destination}
      </a>
    </main>
  );
}
