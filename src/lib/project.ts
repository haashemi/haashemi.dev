import type { ProjectStatus } from "@/content/collections";

export const statusColors: Record<ProjectStatus, string> = {
  active: "bg-status-active",
  "on-hold": "bg-status-on-hold",
  stopped: "bg-status-stopped",
};
