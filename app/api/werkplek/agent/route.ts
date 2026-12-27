import { NextResponse, type NextRequest } from "next/server";
import { load, mutate } from "@/lib/werkplek/store";
import { agentAuthorized, domainOf, orgKey, toLead, type Rejected } from "@/lib/werkplek/agent";
import { today } from "@/lib/werkplek/dates";
import type { Lead } from "@/lib/werkplek/types";

export const dynamic = "force-dynamic";

const MAX_PER_CALL = 40;
const unauthorized = () => NextResponse.json({ error: "unauthorized" }, { status: 401 });

/** Known organisations (for de-duplication) and how many proposals still wait for review. */
export async function GET(req: NextRequest) {
  if (!agentAuthorized(req.headers.get("authorization"))) return unauthorized();
  const data = await load();
  return NextResponse.json({
    pendingReview: data.leads.filter((l) => l.approved === false).length,
    notYetContacted: data.leads.filter((l) => l.status === "nieuw" && l.approved !== false).length,
    known: data.leads.map((l) => ({ org: l.org, domain: domainOf(l.website), country: l.country, status: l.status })),
  });
}

/** Add proposals: { leads: [...] }. Each is checked; duplicates and invalid ones are returned as rejected. */
export async function POST(req: NextRequest) {
  if (!agentAuthorized(req.headers.get("authorization"))) return unauthorized();
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "invalid json" }, { status: 400 }); }
  const items = (body as { leads?: unknown[] })?.leads;
  if (!Array.isArray(items) || items.length === 0) return NextResponse.json({ error: "expected { leads: [...] }" }, { status: 400 });
  if (items.length > MAX_PER_CALL) return NextResponse.json({ error: `max ${MAX_PER_CALL} per call` }, { status: 400 });

  const added: string[] = [];
  const rejected: Rejected[] = [];
  const t = today();
  await mutate((data) => {
    const domains = new Set(data.leads.map((l) => domainOf(l.website)).filter(Boolean));
    const names = new Set(data.leads.map((l) => orgKey(l.org)));
    items.forEach((raw, i) => {
      const res = toLead(raw, `a${Date.now().toString(36)}${i}`, t);
      if (!("id" in res)) { rejected.push(res); return; }
      const lead = res as Lead;
      const dom = domainOf(lead.website);
      if (domains.has(dom) || names.has(orgKey(lead.org))) { rejected.push({ org: lead.org, reason: "staat al in de Werkplek" }); return; }
      domains.add(dom); names.add(orgKey(lead.org));
      data.leads.push(lead);
      added.push(lead.org);
    });
  });
  return NextResponse.json({ added, rejected });
}
