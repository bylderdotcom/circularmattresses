import Link from "next/link";
import type { Lead } from "@/lib/werkplek/types";
import { STATUS_LABEL, stepLabel } from "@/lib/werkplek/types";
import { nice } from "@/lib/werkplek/dates";

export const SEGMENT: Record<string, string> = {
  "boutique-hotel": "Hotel", hotelketen: "Hotelketen", vakantiepark: "Vakantiepark", glamping: "Glamping",
  studentenhuisvesting: "Studentenhuisvesting", hostel: "Hostel", huisvester: "Huisvesting arbeidsmigranten", matrasmerk: "Matrassenmerk",
  retailer: "Winkel / webshop", contractinrichter: "Projectinrichter", bnb: "B&B", overig: "Overig",
};

export function segmentLabel(s: string) {
  return SEGMENT[s] ?? s;
}

const STATUS_COLOR: Record<string, string> = {
  nieuw: "bg-sand", bezig: "bg-[#e6eef0]", reactie: "bg-[#f9dca4]", gesprek: "bg-[#f9dca4]",
  aanvraag: "bg-[#cfe3c6]", order: "bg-[#cfe3c6]", nee: "bg-[#eee]", later: "bg-[#eee]",
};

export function StatusPill({ l }: { l: Lead }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_COLOR[l.status]}`}>{STATUS_LABEL[l.status]}</span>;
}

export function LeadRow({ l, action }: { l: Lead; action?: string }) {
  return (
    <li>
      <Link href={`/werkplek/lead/${l.id}/`} className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border border-line bg-white px-4 py-3 hover:border-ink">
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{l.org}</span>
          <span className="block text-sm text-muted">{segmentLabel(l.segment)} · {l.city ? `${l.city}, ` : ""}{l.country}{l.nextDate ? ` · volgende stap ${nice(l.nextDate)}` : ""}</span>
        </span>
        {l.approved === false ? <span className="inline-block rounded-full bg-[#e3d9f2] px-2.5 py-0.5 text-xs font-semibold">Voorstel agent</span> : <StatusPill l={l} />}
        <span className="text-sm font-semibold text-moss">{action ?? stepLabel(l, l.step)} →</span>
      </Link>
    </li>
  );
}

export function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="heading text-2xl">{title}</h2>
      {hint && <p className="mt-1 text-sm text-muted">{hint}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}
