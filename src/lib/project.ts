import type { ProjectStatus } from "@/content/collections";

export const statusColors: Record<ProjectStatus, string> = {
  active: "bg-green-500",
  "on-hold": "bg-yellow-500",
  stopped: "bg-red-500",
};
