import { createFileRoute } from "@tanstack/react-router";

import { Prose } from "@/components/prose";
import { site } from "@/config/site";
import { getPost } from "@/content/queries";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/post/$id")({
  loader: ({ params }) => getPost({ data: { id: params.id } }),
  head: ({ loaderData }) => ({
    meta: loaderData ? seo({ title: `${loaderData.title} | ${site.title}`, description: loaderData.description }) : [],
  }),
  component: Post,
});

function Post() {
  const post = Route.useLoaderData();

  return (
    <main className="overflow-hidden">
      <Prose html={post.html} />
    </main>
  );
}
