import { createFileRoute } from "@tanstack/react-router";

import { ProjectHeader } from "@/components/project";
import { Prose } from "@/components/prose";
import { site } from "@/config/site";
import { getProjectContent } from "@/content/queries";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/projects/$title/$contentId")({
  loader: ({ params }) => getProjectContent({ data: { title: params.title, contentId: params.contentId } }),
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo({
          title: `${loaderData.content.title} - ${loaderData.project.title} | ${site.title}`,
          description: loaderData.content.description ?? loaderData.content.title,
        })
      : [],
  }),
  component: ProjectContentPage,
});

function ProjectContentPage() {
  const { project, content } = Route.useLoaderData();

  return (
    <main className="flex flex-col *:p-4 *:not-last:border-b">
      <ProjectHeader project={project} size="md" />

      <section>
        <Prose html={content.html} />
      </section>
    </main>
  );
}
