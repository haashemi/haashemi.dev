import type { Project } from "@/content/collections";

import { Icon } from "@/components/icon";
import { statusColors, statusLabels } from "@/lib/project";
import { cn } from "@/lib/utils";

const getIconForUrl = (href: string) => (href.includes("t.me") || href.includes("telegram.org") ? "telegram" : "globe");

interface ProjectHeaderProps {
  project: Project & { id: string };
  size?: "lg" | "md";
}

export function ProjectHeader({ project, size = "lg" }: ProjectHeaderProps) {
  const Title = size === "lg" ? "h1" : "h2";

  return (
    <section>
      <div className="grid grid-cols-[auto_1fr] gap-4">
        <div className="size-24 rounded-lg border">
          {project.logo ? (
            <img
              src={`/images/projects/${project.id}/${project.logo}`}
              alt={`${project.title} logo`}
              className="size-full rounded-lg object-cover"
            />
          ) : null}
        </div>

        <div className="flex flex-col justify-between py-1">
          <div className="flex flex-col gap-2">
            <Title className={size === "lg" ? "text-xl" : "text-lg"}>{project.title}</Title>
            <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <div
                className={cn(
                  "size-1.5 rounded-full",
                  statusColors[project.status],
                  project.status === "active" && "animate-status-pulse",
                )}
              />
              <span>{statusLabels[project.status]}</span>
            </div>
          </div>

          <a
            href={project.url.href}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground hover:underline"
          >
            <Icon name={getIconForUrl(project.url.href)} className="size-4" />
            <span className="truncate">{project.url.title}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
