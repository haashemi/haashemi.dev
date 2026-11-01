import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { staticFunctionMiddleware } from "@tanstack/start-static-server-functions";

import { blogPosts, getNestedContent, projects, render } from "./collections";

// Every function here runs at prerender time only; its result ships as static JSON.
// `createServerFn` must stay inline so Start's compiler can strip the handlers from the client bundle.
// Validators are plain functions to keep zod out of the client bundle.

const params =
  <T extends string>(...keys: T[]) =>
  (input: Record<T, string>) =>
    Object.fromEntries(keys.map((key) => [key, input[key]])) as Record<T, string>;

function findProject(title: string) {
  const project = projects.find((entry) => entry.id === title && entry.body.trim() !== "");
  if (!project) throw notFound();

  return project;
}

export const getHomeData = createServerFn({ method: "GET" })
  .middleware([staticFunctionMiddleware])
  .handler(() => ({
    posts: blogPosts.map(({ id, data }) => ({ id, title: data.title })),
    projects: projects.map(({ id, data, body }) => ({ id, ...data, hasContent: body.trim() !== "" })),
  }));

export const getPost = createServerFn({ method: "GET" })
  .middleware([staticFunctionMiddleware])
  .validator(params("id"))
  .handler(({ data: { id } }) => {
    const post = blogPosts.find((entry) => entry.id === id);
    if (!post) throw notFound();

    return { ...post.data, html: render(post) };
  });

export const getProject = createServerFn({ method: "GET" })
  .middleware([staticFunctionMiddleware])
  .validator(params("title"))
  .handler(({ data: { title } }) => {
    const project = findProject(title);

    return {
      id: project.id,
      ...project.data,
      html: render(project),
      nested: getNestedContent(project.id).map(({ id, data }) => ({ id, title: data.title })),
    };
  });

export const getProjectContent = createServerFn({ method: "GET" })
  .middleware([staticFunctionMiddleware])
  .validator(params("title", "contentId"))
  .handler(({ data: { title, contentId } }) => {
    const project = findProject(title);
    const content = getNestedContent(project.id).find((entry) => entry.id === contentId);
    if (!content) throw notFound();

    return {
      project: { id: project.id, ...project.data },
      content: { ...content.data, html: render(content) },
    };
  });
