import blogData from "@/data/blog-posts.json";

export type BlogPost = {
  no: number;
  title: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  imageUrl: string;
  imageAltText: string;
  contentHtml: string;
};

export const blogPosts = blogData as BlogPost[];
export const BLOG_PAGE_SIZE = 6;

const safeHtmlTags = new Set(["a", "p", "h2", "h3", "h4", "ul", "ol", "li", "strong", "b", "em", "i", "blockquote", "br", "hr"]);

export function getSafeBlogImageUrl(value: string) {
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return value;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export function sanitizeBlogHtml(html: string) {
  const withoutExecutableContent = html.replace(/<(script|style|iframe|object|embed|svg|math|template|noscript)[^>]*>[\s\S]*?<\/(script|style|iframe|object|embed|svg|math|template|noscript)[^>]*>/gi, "");
  return withoutExecutableContent
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\/?([a-z][a-z0-9-]*)[^>]*>/gi, (tag, name: string) => {
      const normalizedName = name.toLowerCase();
      if (!safeHtmlTags.has(normalizedName)) return "";
      if (tag.startsWith("</")) return `</${normalizedName}>`;
      if (normalizedName !== "a") return `<${normalizedName}>`;

      const attributes = tag.matchAll(/\s+([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g);
      for (const attribute of attributes) {
        if (attribute[1].toLowerCase() !== "href") continue;
        const href = (attribute[2] ?? attribute[3] ?? attribute[4] ?? "").replace(/&amp;/gi, "&");
        if (!href || /[\s\u0000-\u001f\u007f\\]/.test(href)) return "<a>";
        try {
          const url = new URL(href, "https://example.com/");
          if (url.protocol !== "http:" && url.protocol !== "https:") return "<a>";
        } catch {
          return "<a>";
        }
        const escapedHref = href.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        return `<a href="${escapedHref}">`;
      }
      return "<a>";
    });
}
