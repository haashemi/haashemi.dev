import { cn } from "@/lib/utils";

interface Props {
  html: string;
  className?: string;
}

export function Prose({ html, className }: Props) {
  return (
    <article
      className={cn("markdown-renderer prose px-6! py-8! prose-zinc prose-invert", className)}
      dir="auto"
      style={{ overflowWrap: "break-word" }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
