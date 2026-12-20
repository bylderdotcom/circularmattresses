import Link from "next/link";
import { getDictionary } from "@/content";

// Rendered inside the locale layout; falls back to English copy.
export default function NotFound() {
  const d = getDictionary("en");
  return (
    <section className="container-x py-24">
      <h1 className="text-3xl font-bold">{d.common.notFoundTitle}</h1>
      <p className="mt-3 text-muted">{d.common.notFoundBody}</p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="btn btn-secondary">Home</Link>
        <Link href="/request-quote/" className="btn btn-primary">{d.common.ctaQuote}</Link>
      </div>
    </section>
  );
}
