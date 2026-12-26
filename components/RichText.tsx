import Link from "next/link";
import { Fragment } from "react";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Renders text with inline [label](href) links. Internal hrefs start with "/". */
export function RichText({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) out.push(<Fragment key={last}>{text.slice(last, m.index)}</Fragment>);
    const [, label, href] = m;
    const cls = "font-medium text-moss underline underline-offset-4 hover:text-ink";
    out.push(
      href.startsWith("/") ? (
        <Link key={m.index} href={href} className={cls}>{label}</Link>
      ) : (
        href.startsWith("mailto:") ? <a key={m.index} href={href} className={cls}>{label}</a> : <a key={m.index} href={href} className={cls} rel="noopener" target="_blank">{label}</a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(<Fragment key={last}>{text.slice(last)}</Fragment>);
  return <>{out}</>;
}

/** Plain text (for JSON-LD / meta): strips link markup. */
export function plain(text: string): string {
  return text.replace(LINK, "$1");
}
