import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces/full.css";
import "../globals.css";
import { LogoMark } from "@/components/Logo";
import { sessionName } from "@/lib/werkplek/auth";
import { logout } from "./actions";

export const metadata: Metadata = {
  title: "Werkplek · Circular Mattresses",
  robots: { index: false, follow: false, nocache: true },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
};

export const dynamic = "force-dynamic";

const NAV = [
  { href: "/werkplek/", label: "Vandaag" },
  { href: "/werkplek/leads/", label: "Alle organisaties" },
  { href: "/werkplek/posts/", label: "LinkedIn-posts" },
  { href: "/werkplek/uitleg/", label: "Uitleg" },
];

export default async function WerkplekLayout({ children }: { children: React.ReactNode }) {
  const who = await sessionName();
  return (
    <html lang="nl">
      <body className="font-sans bg-cream text-ink">
        <header className="border-b border-line bg-white/70">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
            <Link href="/werkplek/" className="flex items-center gap-2">
              <LogoMark id="logo-wp" size={28} />
              <span className="font-serif text-lg" style={{ fontWeight: 480 }}>Werkplek</span>
            </Link>
            {who && (
              <>
                <nav className="flex flex-wrap gap-4 text-sm font-medium">
                  {NAV.map((n) => <Link key={n.href} href={n.href} className="text-muted hover:text-ink">{n.label}</Link>)}
                </nav>
                <form action={logout} className="ml-auto flex items-center gap-3 text-sm text-muted">
                  <span>Hoi {who}</span>
                  <button className="underline hover:text-ink">Uitloggen</button>
                </form>
              </>
            )}
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
