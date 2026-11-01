import type { ProjectCategory, ProjectStatus } from "@/content/collections";

export const statusColors: Record<ProjectStatus, string> = {
  "under-development": "bg-status-under-development",
  active: "bg-status-active",
  stable: "bg-status-stable",
  "on-hold": "bg-status-on-hold",
  dropped: "bg-status-dropped",
};

export const statusLabels: Record<ProjectStatus, string> = {
  "under-development": "Under development",
  active: "Active",
  stable: "Stable",
  "on-hold": "On hold",
  dropped: "Dropped",
};

export const categories: { id: ProjectCategory; title: string }[] = [
  { id: "client", title: "Clients" },
  { id: "project", title: "Projects" },
  { id: "hobby", title: "Hobby Projects" },
];
