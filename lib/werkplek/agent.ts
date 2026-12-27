import "server-only";
import { timingSafeEqual } from "node:crypto";
import type { Drafts, Lang, Lead, Msg, Track } from "./types";

/** Token for the outreach agent (env WERKPLEK_AGENT_TOKEN, at least 32 characters), sent as x-werkplek-token or Bearer. */
export function agentAuthorized(headers: Headers): boolean {
  const token = process.env.WERKPLEK_AGENT_TOKEN ?? "";
  const auth = headers.get("authorization") ?? "";
  const raw = headers.get("x-werkplek-token") ?? auth;
  const given = raw.replace(/^\s*(Bearer|Token)\s+/i, "");
  if (token.length < 32 || !given) return false;
  const a = Buffer.from(given.trim());
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function domainOf(url: string): string {
  try {
    return new URL(url.startsWith("http") ? url : `https://${url}`).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
}

export function orgKey(org: string): string {
  return org.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]/g, "");
}

const MAIL_COUNTRIES = ["NL", "BE", "FR"];
const COUNTRIES = [...MAIL_COUNTRIES, "DE"];
const LANGS: Lang[] = ["nl", "en", "de", "fr"];
const SEGMENTS = ["boutique-hotel", "hotelketen", "vakantiepark", "glamping", "studentenhuisvesting", "hostel", "huisvester", "matrasmerk", "retailer", "contractinrichter", "overig"];

/** Only general business inboxes (info@, inkoop@, contact@ …), never personal addresses. */
const GENERIC = ["info", "contact", "hello", "hallo", "hi", "bonjour", "sales", "verkoop", "inkoop", "purchasing", "procurement", "achats", "einkauf", "office", "kantoor", "service", "team", "mail", "admin", "b2b", "zakelijk", "business", "commercial", "commercieel", "partners", "partner", "sustainability", "duurzaamheid", "reservations", "reserveringen", "receptie", "reception", "accueil", "facility", "facilitair", "operations", "groups", "groepen", "marketing", "communication", "communicatie", "secretariaat", "management", "direction", "directie"];
export function isGenericEmail(email: string): boolean {
  const m = /^([a-z0-9._%+-]+)@([a-z0-9.-]+\.[a-z]{2,})$/i.exec(email.trim());
  if (!m) return false;
  const local = m[1].toLowerCase();
  return GENERIC.some((g) => local === g || local.startsWith(`${g}.`) || local.startsWith(`${g}-`) || local.endsWith(`.${g}`) || local.endsWith(`-${g}`));
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
function msg(v: unknown): Msg | undefined {
  if (!v || typeof v !== "object") return undefined;
  const o = v as Record<string, unknown>;
  const subject = str(o.subject, 160);
  const body = str(o.body, 4000);
  return subject && body ? { subject, body } : undefined;
}

export type Rejected = { org: string; reason: string };

/** Validate one proposal from the agent. Returns a Lead (not yet approved) or a reason to reject it. */
export function toLead(raw: unknown, id: string, today: string): Lead | Rejected {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const org = str(o.org, 120);
  if (!org) return { org: "?", reason: "naam ontbreekt" };
  const country = str(o.country, 2).toUpperCase();
  if (!COUNTRIES.includes(country)) return { org, reason: `land ${country || "?"} valt buiten NL, BE, FR, DE` };
  const website = str(o.website, 300);
  if (!domainOf(website)) return { org, reason: "website ontbreekt" };
  const language = LANGS.includes(o.language as Lang) ? (o.language as Lang) : country === "DE" ? "de" : country === "FR" ? "fr" : "nl";
  const channel = country === "DE" ? "post" : "mail";
  const rawEmail = str(o.email, 120).toLowerCase();
  const email = channel === "mail" && isGenericEmail(rawEmail) && domainOf(rawEmail.split("@")[1] ?? "") ? rawEmail : "";
  const hookSource = str(o.hookSource, 300);
  const d = (o.drafts && typeof o.drafts === "object" ? o.drafts : {}) as Record<string, unknown>;
  const drafts: Drafts = {
    mail1: msg(d.mail1), mail2: msg(d.mail2), mail3: msg(d.mail3),
    linkedin: str(d.linkedin, 300) || undefined,
    letter: str(d.letter, 5000) || undefined,
    callScript: str(d.callScript, 3000) || undefined,
  };
  if (channel === "mail" && !drafts.mail1) return { org, reason: "concept voor mail 1 ontbreekt" };
  if (channel === "post" && (!drafts.letter || !drafts.callScript)) return { org, reason: "brief of belscript ontbreekt" };
  // Germany: no unsolicited e-mail, so no mail drafts are kept.
  if (channel === "post") { drafts.mail1 = drafts.mail2 = drafts.mail3 = undefined; }
  const rooms = typeof o.rooms === "number" && o.rooms > 0 && o.rooms < 200000 ? Math.round(o.rooms) : null;
  const segment = SEGMENTS.includes(str(o.segment, 40)) ? str(o.segment, 40) : "overig";
  return {
    id, org, segment, country,
    city: str(o.city, 80),
    website: website.startsWith("http") ? website : `https://${website}`,
    email,
    linkedin: str(o.linkedin, 300),
    rooms,
    targetRole: str(o.targetRole, 120),
    hook: str(o.hook, 400),
    hookSource: hookSource.startsWith("http") ? hookSource : "",
    language,
    track: (o.track === "private" ? "private" : "loop") as Track,
    status: "nieuw", step: 0,
    contactName: "", contactEmail: "",
    notes: str(o.notes, 1500),
    quantity: "", nextDate: null,
    history: [{ d: today, t: "Voorgesteld door de outreach-agent" }],
    source: "agent", approved: false, channel,
    address: channel === "post" ? str(o.address, 300) : "",
    landing: str(o.landing, 200).startsWith("https://www.circularmattresses.com/") ? str(o.landing, 200) : "",
    drafts,
  };
}
