import parse, {
  attributesToProps,
  domToReact,
  type DOMNode,
  type Element,
  type HTMLReactParserOptions,
} from "html-react-parser";
import { createElement } from "react";

/**
 * Renders a post's editor HTML on the server. Every element is rebuilt from an allowlist, so
 * nothing the API returns can run script or inject handlers. Inline colours are dropped on
 * purpose: the admin editor stamps dark grey on all text, which would vanish on the dark page.
 */

// removed together with everything inside them
const DROP = new Set([
  "script",
  "style",
  "iframe",
  "frame",
  "frameset",
  "object",
  "embed",
  "form",
  "input",
  "button",
  "textarea",
  "select",
  "link",
  "meta",
  "base",
  "noscript",
  "template",
  "svg",
  "math",
  "video",
  "audio",
  "img",
  "picture",
]);

// kept as-is; any other tag is unwrapped and only its children are rendered
const KEEP = new Set([
  "p",
  "br",
  "span",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "del",
  "sub",
  "sup",
  "ul",
  "ol",
  "li",
  "h2",
  "h3",
  "h4",
  "blockquote",
  "hr",
  "a",
  "code",
  "pre",
]);

// the page already has the only <h1>
const RENAME: Record<string, string> = { h1: "h2", h5: "h4", h6: "h4" };

const VOID = new Set(["br", "hr"]);

const STYLE_RULES: Record<string, RegExp> = {
  "text-align": /^(left|right|center|justify)$/,
  "font-size": /^\d{1,2}(\.\d+)?(px|rem|em)$/,
  "font-weight": /^(normal|bold|[1-9]00)$/,
  "font-style": /^(normal|italic)$/,
  "text-decoration": /^(none|underline|line-through)$/,
};

const SAFE_HREF = /^(https?:|mailto:|tel:|\/|#)/i;

function cleanStyle(style?: string) {
  if (!style) return undefined;
  const kept = style.split(";").flatMap((declaration) => {
    const colon = declaration.indexOf(":");
    if (colon < 0) return [];
    const prop = declaration.slice(0, colon).trim().toLowerCase();
    const value = declaration
      .slice(colon + 1)
      .trim()
      .toLowerCase();
    return STYLE_RULES[prop]?.test(value) ? [`${prop}: ${value}`] : [];
  });
  return kept.length > 0 ? kept.join("; ") : undefined;
}

const options: HTMLReactParserOptions = {
  replace(node) {
    // text keeps the default (escaped) rendering; comments and directives are skipped by the parser
    if (node.type !== "tag" && node.type !== "script" && node.type !== "style")
      return;

    const element = node as Element;
    const name = element.name.toLowerCase();
    const tag = RENAME[name] ?? name;
    const children = element.children as DOMNode[];

    if (DROP.has(tag)) return <></>;
    if (!KEEP.has(tag)) return <>{domToReact(children, options)}</>;

    const attribs: Record<string, string> = {};
    const style = cleanStyle(element.attribs.style);
    if (style) attribs.style = style;

    if (tag === "a") {
      const href = element.attribs.href?.trim();
      // no usable link (missing or e.g. `javascript:`) → plain text, not a dead link
      if (!href || !SAFE_HREF.test(href))
        return <>{domToReact(children, options)}</>;
      attribs.href = href;
      if (/^https?:/i.test(href)) {
        attribs.target = "_blank";
        attribs.rel = "noopener noreferrer";
      }
    }

    const props = attributesToProps(attribs);
    return VOID.has(tag)
      ? createElement(tag, props)
      : createElement(tag, props, domToReact(children, options));
  },
};

// dark-page typography for the editor output (Tailwind's `prose` isn't installed here)
const contentClass = [
  "text-bn text-base text-neutral-300 sm:text-[17px]",
  "[&_p]:my-4 [&_p:empty]:min-h-4 [&>:first-child]:mt-0",
  "[&_strong]:font-semibold [&_strong]:text-white [&_b]:font-semibold [&_b]:text-white",
  "[&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-white",
  "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-white",
  "[&_h4]:mt-6 [&_h4]:mb-2 [&_h4]:text-lg [&_h4]:font-semibold [&_h4]:text-white",
  "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6",
  "[&_li]:my-1.5 [&_li]:pl-1 [&_li>p]:my-0 [&_li::marker]:text-indigo-300",
  "[&_a]:text-indigo-300 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-white",
  "[&_blockquote]:my-6 [&_blockquote]:border-l-2 [&_blockquote]:border-indigo-400/50 [&_blockquote]:pl-5 [&_blockquote]:text-neutral-400 [&_blockquote]:italic",
  "[&_hr]:my-10 [&_hr]:border-white/10",
  "[&_code]:rounded [&_code]:bg-white/8 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[0.9em] [&_code]:text-white",
  "[&_pre]:my-6 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-white/10 [&_pre]:bg-black/40 [&_pre]:p-4",
].join(" ");

export default function BlogPostContent({ html }: { html: string }) {
  return <div className={contentClass}>{parse(html ?? "", options)}</div>;
}
