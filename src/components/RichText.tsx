import Link from "next/link";
import type { ReactNode } from "react";

// [text](url) | **bold** | *italic*
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;

/** Renders the small markup used in src/content/site.ts (see the comment there). */
export default function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    const [whole, linkText, href, bold, italic] = match;
    const at = match.index;
    if (at > last) parts.push(text.slice(last, at));
    if (href) {
      parts.push(
        href.startsWith("/") ? (
          <Link key={at} href={href}>
            {linkText}
          </Link>
        ) : (
          <a key={at} href={href} target="_blank" rel="noreferrer">
            {linkText}
          </a>
        ),
      );
    } else if (bold) {
      parts.push(<strong key={at}>{bold}</strong>);
    } else {
      parts.push(<em key={at}>{italic}</em>);
    }
    last = at + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
