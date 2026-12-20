import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, routes, type Locale, type RouteKey } from "./i18n";
import { pageMetadata } from "./seo";
import { getDictionary } from "@/content";

export type LocaleParams = { params: Promise<{ locale: string }> };

export async function resolveLocale(params: LocaleParams["params"]): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}

type PageKey = Exclude<RouteKey, never>;
const pageKeyMap = {
  home: "home",
  specifications: "specifications",
  privateLabel: "privateLabel",
  hospitality: "hospitality",
  retail: "retail",
  espr: "espr",
  logistics: "logistics",
  about: "about",
  rfq: "rfq",
} as const satisfies Record<PageKey, string>;

export function metadataFor(key: RouteKey) {
  return async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
    const locale = await resolveLocale(params);
    const p = getDictionary(locale).pages[pageKeyMap[key]];
    return pageMetadata(locale, routes[key], p.metaTitle, p.metaDescription);
  };
}

export function trailFor(locale: Locale, key: RouteKey) {
  const d = getDictionary(locale);
  const home = { name: d.pages.home.breadcrumb, path: routes.home };
  return key === "home" ? [home] : [home, { name: d.pages[pageKeyMap[key]].breadcrumb, path: routes[key] }];
}
