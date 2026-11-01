import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-2">
      <div className="size-1 bg-muted-foreground" />
      {children}
    </h2>
  );
}

export function List({ children }: { children: ReactNode }) {
  return <ul className="flex list-disc flex-col gap-2 px-2 text-sm text-muted-foreground">{children}</ul>;
}

interface ListItemProps {
  bullet?: string;
  label: ReactNode;
  action: ReactNode;
}

export function ListItem({ bullet = "bg-muted-foreground", label, action }: ListItemProps) {
  return (
    <li className="group flex items-center gap-2">
      <div className={cn("aspect-square size-1", bullet)} />
      {label}
      <span className="leader min-w-4 flex-1" />
      {action}
    </li>
  );
}
