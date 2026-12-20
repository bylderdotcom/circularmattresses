import { NextResponse } from "next/server";
import { SPECS } from "@/lib/specs";

const ENUMS = {
  requestType: ["quote", "spec-sheet"],
  industry: ["hospitality", "retail", "institutional", "cruise", "distributor", "other"],
  market: ["eu", "uk", "north-america", "middle-east", "apac", "other"],
  fireStandard: ["en-597", "bs-7177", "other", "unknown"],
  locale: ["en", "de-de", "fr-fr", "nl-nl"],
} as const;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: pretend success so bots don't retry.
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const rfq = {
    requestType: str(body.requestType, 20),
    company: str(body.company, 200),
    name: str(body.name, 120),
    email: str(body.email, 200).toLowerCase(),
    country: str(body.country, 80),
    industry: str(body.industry, 40),
    volume: Number(body.volume),
    market: str(body.market, 40),
    fireStandard: str(body.fireStandard, 40),
    sizes: str(body.sizes, 500),
    notes: str(body.notes, 4000),
    locale: str(body.locale, 10) || "en",
    consent: body.consent === "yes",
    receivedAt: new Date().toISOString(),
  };

  const errors: string[] = [];
  if (!rfq.company) errors.push("company");
  if (!rfq.name) errors.push("name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(rfq.email)) errors.push("email");
  if (!rfq.country) errors.push("country");
  if (!Number.isInteger(rfq.volume) || rfq.volume < SPECS.moq) errors.push("volume_below_moq");
  if (!rfq.consent) errors.push("consent");
  for (const key of ["requestType", "industry", "market", "fireStandard", "locale"] as const) {
    if (!(ENUMS[key] as readonly string[]).includes(rfq[key])) errors.push(key);
  }
  if (errors.length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const webhook = process.env.RFQ_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ type: "rfq", ...rfq }),
    }).catch(() => null);
    if (!res?.ok) return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  } else {
    // No delivery target configured yet: log so submissions are visible in Vercel runtime logs.
    console.info("[rfq]", JSON.stringify(rfq));
  }
  return NextResponse.json({ ok: true });
}
