import type { ReactNode } from "react";

import spaceMono from "@fontsource/space-mono/files/space-mono-latin-400-normal.woff2?url";
import spaceMonoBold from "@fontsource/space-mono/files/space-mono-latin-700-normal.woff2?url";
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { NotFound } from "@/components/not-found";
import { seo } from "@/lib/seo";
import globals from "@/styles/globals.css?url";

const preloadFont = (href: string) => ({
  rel: "preload",
  href,
  as: "font",
  type: "font/woff2",
  crossOrigin: "anonymous" as const,
});

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#09090b" },
      ...seo(),
    ],
    links: [
      { rel: "stylesheet", href: globals },
      preloadFont(spaceMono),
      preloadFont(spaceMonoBold),
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      { rel: "alternate", type: "application/rss+xml", title: "Ali Hashemi", href: "/rss.xml" },
    ],
  }),
  shellComponent: RootDocument,
  component: Outlet,
  notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        <div className="mx-auto flex min-h-svh w-full max-w-prose flex-col sm:border-x">
          <Header />
          {children}
          <Footer />
        </div>
        <Scripts />
      </body>
    </html>
  );
}
