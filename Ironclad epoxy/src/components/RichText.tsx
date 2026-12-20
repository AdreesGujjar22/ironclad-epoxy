import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const TOKEN = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

/** Renders SEO copy where [anchor](/path) is an internal link and **text** is bold. */
export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(TOKEN)) {
    const index = m.index ?? 0;
    if (index > last) out.push(text.slice(last, index));
    if (m[1] !== undefined) {
      const href = m[2] ?? "";
      const cls = "font-semibold text-primary underline decoration-2 underline-offset-4 transition-colors hover:text-[#a53509]";
      out.push(
        /^https?:/.test(href) ? (
          <a key={key++} href={href} className={cls}>
            {m[1]}
          </a>
        ) : (
          <Link key={key++} to={href as never} className={cls}>
            {m[1]}
          </Link>
        ),
      );
    } else {
      out.push(
        <strong key={key++} className="text-foreground">
          {m[3]}
        </strong>,
      );
    }
    last = index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
