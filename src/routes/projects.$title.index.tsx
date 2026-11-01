import { createFileRoute, Link } from "@tanstack/react-router";

import { ProjectHeader } from "@/components/project";
import { Prose } from "@/components/prose";
import { List, ListItem, SectionTitle } from "@/components/section";
import { site } from "@/config/site";
import { getProject } from "@/content/queries";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/projects/$title/")({
  loader: ({ params }) => getProject({ data: { title: params.title } }),
  head: ({ loaderData }) => ({
    meta: loaderData ? seo({ title: `${loaderData.title} | ${site.title}`, description: loaderData.title }) : [],
  }),
  component: ProjectPage,
});

function ProjectPage() {
  const project = Route.useLoaderData();

  return (
    <main className="flex flex-col *:p-4 *:not-last:border-b">
      <ProjectHeader project={project} />

      <section>
        <Prose html={project.html} />
      </section>

      {project.nested.length > 0 && (
        <section className="space-y-4">
          <SectionTitle>Read more about {project.title}</SectionTitle>
          <List>
            {project.nested.map((content) => (
              <ListItem
                key={content.id}
                label={<span>{content.title}</span>}
                action={
                  <Link
                    to="/projects/$title/$contentId/"
                    params={{ title: project.id, contentId: content.id }}
                    className="text-nowrap hover:text-foreground hover:underline"
                  >
                    Read More
                  </Link>
                }
              />
            ))}
          </List>
        </section>
      )}
    </main>
  );
}
