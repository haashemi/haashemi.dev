import type { MarkdownDocument } from "@tanstack/markdown";

import { createHighlighter } from "@tanstack/highlight/core";
import { go } from "@tanstack/highlight/languages/go";
import { json } from "@tanstack/highlight/languages/json";
import { plaintext } from "@tanstack/highlight/languages/plaintext";
import { powershell } from "@tanstack/highlight/languages/powershell";
import { shell } from "@tanstack/highlight/languages/shell";
import { ts } from "@tanstack/highlight/languages/ts";
import { yaml } from "@tanstack/highlight/languages/yaml";
import { createTanStackMarkdownHighlighter } from "@tanstack/highlight/markdown";
import { calloutsExtension } from "@tanstack/markdown/extensions/callouts";
import { renderDocument } from "@tanstack/markdown/html";
import { parseMarkdown } from "@tanstack/markdown/parser";

const highlighter = createHighlighter({
  languages: [plaintext, shell, powershell, json, yaml, go, ts],
});

const options = {
  highlighter: createTanStackMarkdownHighlighter(highlighter),
  extensions: [calloutsExtension()],
};

const opensQuote = (previous: string) => previous === "" || /[\s(\-[{–—]/.test(previous);

// Nodes whose inline content starts a new run of text.
const textBlocks = new Set(["heading", "paragraph", "tableCell"]);

/**
 * Curly quotes and apostrophes, matching Astro's former `smartypants` output.
 * Only plain text nodes are touched, so code spans and code blocks keep their straight quotes.
 */
function smartQuotes(document: MarkdownDocument) {
  let previous = "";

  const visit = (value: unknown) => {
    if (Array.isArray(value)) return value.forEach(visit);
    if (!value || typeof value !== "object") return;

    const node = value as { type?: unknown; value?: unknown; [key: string]: unknown };

    if (node.type === "text" && typeof node.value === "string") {
      const text = node.value.replace(/["']/g, (quote, offset: number, source: string) => {
        const open = opensQuote(offset > 0 ? source.charAt(offset - 1) : previous);
        if (quote === '"') return open ? "“" : "”";
        return open ? "‘" : "’";
      });
      node.value = text;
      previous = text.at(-1) ?? previous;
      return;
    }

    if (node.type === "code" || node.type === "inlineCode") {
      previous = "x";
      return;
    }

    if (typeof node.type === "string" && textBlocks.has(node.type)) previous = "";
    Object.values(node).forEach(visit);
  };

  visit(document.children);

  return document;
}

export function renderMarkdown(source: string) {
  return renderDocument(smartQuotes(parseMarkdown(source, options)), options);
}
