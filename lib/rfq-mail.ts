import { SPECS } from "@/lib/specs";
import nodemailer from "nodemailer";

export type Rfq = {
  requestType: string; company: string; name: string; email: string; country: string;
  industry: string; volume: number; market: string; fireStandard: string;
  sizes: string; notes: string; locale: string; receivedAt: string;
};

const LABELS: [keyof Rfq, string][] = [
  ["requestType", "Request type"], ["company", "Company"], ["name", "Contact"], ["email", "Work email"],
  ["country", "Country"], ["industry", "Industry"], ["volume", "Estimated volume (units)"], ["market", "Target market"],
  ["fireStandard", "Fire standard"], ["sizes", "Sizes"], ["notes", "Notes"], ["locale", "Site language"], ["receivedAt", "Received (UTC)"],
];

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
// Header values must never contain line breaks (header injection).
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

/** True when SMTP delivery is configured via environment variables. */
export function mailConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.RFQ_TO);
}

export async function sendRfqMail(rfq: Rfq): Promise<void> {
  const port = Number(process.env.SMTP_PORT ?? 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  const volume = rfq.volume.toLocaleString("en-US");
  const kind = rfq.requestType === "spec-sheet" ? "Spec sheet request" : "Bulk quote request";
  const label = rfq.volume >= SPECS.privateLabelMoq ? "private label" : "Loop label";
  const subject = oneLine(`[RFQ] ${kind}: ${rfq.company} (${volume} units, ${label}, ${rfq.market.toUpperCase()})`).slice(0, 200);
  const rows = LABELS.map(([k, label]) => [label, String(rfq[k] ?? "") || "—"] as const);

  await transport.sendMail({
    from: { name: "CircularMattresses.com RFQ", address: process.env.RFQ_FROM || process.env.SMTP_USER! },
    to: process.env.RFQ_TO,
    ...(process.env.RFQ_CC ? { cc: process.env.RFQ_CC } : {}),
    replyTo: { name: oneLine(rfq.name), address: oneLine(rfq.email) },
    subject,
    text: rows.map(([l, v]) => `${l}: ${v}`).join("\n"),
    html: `<h2 style="font-family:sans-serif">${esc(kind)}</h2><table cellpadding="6" style="font-family:sans-serif;border-collapse:collapse">${rows
      .map(([l, v]) => `<tr><th align="left" style="border-bottom:1px solid #ddd">${esc(l)}</th><td style="border-bottom:1px solid #ddd;white-space:pre-wrap">${esc(v)}</td></tr>`)
      .join("")}</table><p style="font-family:sans-serif;color:#666">Reply to this email to answer the buyer directly.</p>`,
  });
}
