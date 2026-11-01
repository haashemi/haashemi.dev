import { createFileRoute, Link } from "@tanstack/react-router";

import { List, ListItem, SectionTitle } from "@/components/section";
import { site } from "@/config/site";
import { getHomeData } from "@/content/queries";
import { statusColors } from "@/lib/project";

export const Route = createFileRoute("/")({
  loader: () => getHomeData(),
  component: Home,
});

const linkClass = "hover:text-foreground hover:underline";

function Home() {
  const { posts, projects } = Route.useLoaderData();

  return (
    <main className="flex-1 *:p-4 *:not-last:border-b">
      <section className="px-6! py-8!">
        <p className="text-sm text-pretty text-muted-foreground">
          A <i>Software Developer</i> who is interested in developing things that no one usually expects.
        </p>
      </section>

      <section className="space-y-4">
        <SectionTitle>Working On:</SectionTitle>
        <List>
          {site.clients.map((client) => (
            <ListItem
              key={client.title}
              label={<span>{client.title}</span>}
              action={
                <a href={client.url.href} className={linkClass}>
                  {client.url.title}
                </a>
              }
            />
          ))}
        </List>
      </section>

      <section className="space-y-4">
        <SectionTitle>Projects:</SectionTitle>
        <List>
          {projects.map((project) => (
            <ListItem
              key={project.id}
              bullet={statusColors[project.status]}
              label={
                <Link to="/projects/$title/" params={{ title: project.id }} className={linkClass}>
                  {project.title}
                </Link>
              }
              action={
                <a href={project.url.href} className={linkClass}>
                  {project.url.title}
                </a>
              }
            />
          ))}
        </List>
      </section>

      <section className="space-y-4">
        <SectionTitle>Blog Posts:</SectionTitle>
        <List>
          {posts.map((post) => (
            <ListItem
              key={post.id}
              label={<span>{post.title}</span>}
              action={
                <Link to="/post/$id/" params={{ id: post.id }} className={`text-nowrap ${linkClass}`}>
                  Read More
                </Link>
              }
            />
          ))}
        </List>
      </section>
    </main>
  );
}
