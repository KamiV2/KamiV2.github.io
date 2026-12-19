import type { ReactNode } from "react";
import { references } from "@/content/article";

// [text](url) | **bold** | *italic* | [^footnote]
const TOKEN = /\[\^([\w-]+)\]|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;

/** Hide footnote markers entirely. */
export const noRefs: RefRenderer = () => null;

const refNumber = new Map(references.map((r, i) => [r.id, i + 1]));

/** Renders the markup described at the top of src/content/article.ts. */
type RefRenderer = (ref: { id: string; n: number; text: string; key: number }) => ReactNode;

export default function RichText({ text, renderRef }: { text: string; renderRef?: RefRenderer }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    const [whole, ref, linkText, href, bold, italic] = match;
    const at = match.index;
    if (at > last) parts.push(text.slice(last, at));
    if (ref) {
      const n = refNumber.get(ref);
      if (!n) throw new Error(`Unknown reference "${ref}" in: ${text}`);
      if (renderRef) {
        parts.push(renderRef({ id: ref, n, text: references[n - 1].text, key: at }));
      } else parts.push(
        <sup key={at} className="reference">
          <a href={`#cite-note-${ref}`}>[{n}]</a>
        </sup>,
      );
    } else if (href) {
      const external = /^https?:/.test(href);
      parts.push(
        <a key={at} href={href} {...(external ? { rel: "noreferrer" } : {})}>
          {linkText}
        </a>,
      );
    } else if (bold) {
      parts.push(<b key={at}>{bold}</b>);
    } else {
      parts.push(<i key={at}>{italic}</i>);
    }
    last = at + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
