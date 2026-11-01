import { parse as parseYaml } from "yaml";
import { z } from "zod";

import { renderMarkdown } from "./markdown";

const blogPostSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  heroImage: z.string().optional(),
});

const projectSchema = z.object({
  title: z.string(),
  category: z.enum(["client", "project", "hobby"]),
  status: z.enum(["under-development", "active", "stable", "on-hold", "dropped"]),
  url: z.object({
    title: z.string(),
    href: z.string(),
  }),
  logo: z.string().optional(),
});

const projectContentSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
});

export type BlogPost = z.infer<typeof blogPostSchema>;
export type Project = z.infer<typeof projectSchema>;
export type ProjectContent = z.infer<typeof projectContentSchema>;
export type ProjectCategory = Project["category"];
export type ProjectStatus = Project["status"];

export interface Entry<T> {
  id: string;
  data: T;
  body: string;
}

const frontmatterRegex = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

const postFiles = import.meta.glob<string>("/content/posts/**/*.md", { query: "?raw", import: "default", eager: true });
const projectFiles = import.meta.glob<string>("/content/projects/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function parseEntries<T>(files: Record<string, string>, base: string, schema: z.ZodType<T>): Entry<T>[] {
  return Object.entries(files).map(([path, raw]) => {
    const id = path.slice(base.length + 1).replace(/(?:\/index)?\.md$/, "");
    const match = frontmatterRegex.exec(raw);
    const result = schema.safeParse(parseYaml(match?.[1] ?? "") ?? {});

    if (!result.success) {
      throw new Error(`Invalid frontmatter in ${path}:\n${z.prettifyError(result.error)}`);
    }

    return { id, data: result.data, body: match ? raw.slice(match[0].length) : raw };
  });
}

function pick(files: Record<string, string>, filter: (path: string) => boolean) {
  return Object.fromEntries(Object.entries(files).filter(([path]) => filter(path)));
}

const isProjectIndex = (path: string) => path.endsWith("/index.md");

export const blogPosts = parseEntries(postFiles, "/content/posts", blogPostSchema).toSorted(
  (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
);

// Project folders are named `<order>-<id>`, e.g. `1-bazitory`.
const orderPrefixRegex = /^(\d+)-/;

function parseOrder(id: string) {
  const match = orderPrefixRegex.exec(id);
  if (!match) throw new Error(`Project folder "${id}" must start with an order prefix, e.g. "1-${id}"`);

  return { order: Number(match[1]), id: id.slice(match[0].length) };
}

export const projects = parseEntries(pick(projectFiles, isProjectIndex), "/content/projects", projectSchema)
  .map((entry) => ({ ...entry, ...parseOrder(entry.id) }))
  .toSorted((a, b) => a.order - b.order);

export const projectContents = parseEntries(
  pick(projectFiles, (path) => !isProjectIndex(path)),
  "/content/projects",
  projectContentSchema,
).map((entry) => ({ ...entry, id: parseOrder(entry.id).id }));

export function getNestedContent(projectId: string) {
  return projectContents
    .filter((content) => content.id.startsWith(`${projectId}/`))
    .map((content) => ({ ...content, id: content.id.slice(projectId.length + 1) }));
}

export function render(entry: Entry<unknown>) {
  return renderMarkdown(entry.body);
}
