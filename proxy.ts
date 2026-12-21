import { NextResponse, type NextRequest } from "next/server";

// English is served from the root ("/"), other locales from subfolders.
// Internally every page lives under app/[locale]; English is rewritten to /en.
const PREFIXED = ["de-de", "fr-fr", "nl-nl"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1]?.toLowerCase() ?? "";

  // /en/... is never public: collapse to the root to avoid duplicate URLs.
  if (first === "en") {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/en(?=\/|$)/i, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  if (PREFIXED.includes(first) || first === "werkplek") return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip API, Next internals and any file with an extension (llms.txt, images, sitemap.xml, robots.txt…)
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
