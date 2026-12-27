import Link from "next/link";
import { requireSession } from "@/lib/werkplek/auth";
import { load, priority } from "@/lib/werkplek/store";
import { addDays, isFriday, nice, today, weekStart } from "@/lib/werkplek/dates";
import { CopyButton } from "./ui";
import { LeadRow, Section } from "./parts";

const NEW_PER_DAY = 10;
const WEEK_GOAL = 50;

export default async function Vandaag() {
  const who = await requireSession();
  const data = await load();
  const t = today();
  const ws = weekStart(t);
  const leads = data.leads;

  const replies = leads.filter((l) => ["reactie", "gesprek", "aanvraag"].includes(l.status));
  const followUps = leads
    .filter((l) => l.step > 0 && l.step < 4 && ["bezig"].includes(l.status) && l.nextDate && l.nextDate <= t)
    .sort((a, b) => (a.nextDate! < b.nextDate! ? -1 : 1));
  const proposals = leads.filter((l) => l.approved === false);
  const fresh = leads.filter((l) => l.status === "nieuw" && l.step === 0 && l.approved !== false).sort((a, b) => priority(a) - priority(b));
  const sentToday = leads.filter((l) => l.history.some((h) => h.d === t && h.t.startsWith("Eerste mail verstuurd"))).length;
  const newToday = fresh.slice(0, Math.max(0, NEW_PER_DAY - sentToday));

  const thisWeek = (pred: (txt: string) => boolean) =>
    leads.filter((l) => l.history.some((h) => h.d >= ws && pred(h.t))).length;
  const firstMails = thisWeek((x) => x.startsWith("Eerste mail verstuurd"));
  const touches = leads.reduce((n, l) => n + l.history.filter((h) => h.d >= ws && h.t.includes("verstuurd")).length, 0);
  const newReplies = thisWeek((x) => x.startsWith("Status: reactie") || x.startsWith("Status: gesprek"));
  const requests = thisWeek((x) => x.startsWith("Status: aanvraag"));
  const pct = Math.min(100, Math.round((firstMails / WEEK_GOAL) * 100));
  const allDone = replies.length === 0 && followUps.length === 0 && newToday.length === 0 && proposals.length === 0;

  const report = `Weekverslag outreach (week van ${nice(ws)})
- Nieuwe organisaties gemaild: ${firstMails} (doel ${WEEK_GOAL})
- Berichten totaal (mails + LinkedIn): ${touches}
- Reacties: ${newReplies}
- Aanvragen: ${requests}
- Nog niet benaderd in de lijst: ${fresh.length}
Openstaande reacties: ${replies.map((l) => l.org).join(", ") || "geen"}
Groet, ${who}`;

  return (
    <div>
      <p className="text-sm text-muted">{new Intl.DateTimeFormat("nl-NL", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Amsterdam" }).format(new Date())}</p>
      <h1 className="heading mt-1 text-4xl">Goedemorgen {who}</h1>
      <p className="mt-2 max-w-2xl text-muted">Werk de lijstjes hieronder van boven naar beneden af. Klik op een organisatie: daar staat precies wat je moet versturen. Ben je klaar? Dan ben je klaar voor vandaag.</p>

      <div className="mt-6 rounded-2xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-semibold">Deze week: {firstMails} van de {WEEK_GOAL} nieuwe organisaties gemaild</p>
          <p className="text-sm text-muted">{touches} berichten · {newReplies} reacties · {requests} aanvragen</p>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-sand"><div className="h-full rounded-full bg-moss" style={{ width: `${pct}%` }} /></div>
      </div>

      {allDone && <p className="mt-8 rounded-2xl bg-[#cfe3c6] p-5 font-semibold">Alles is af voor vandaag. Goed gedaan! Tijd over? Zoek nieuwe organisaties (zie Uitleg, stap 6).</p>}

      {replies.length > 0 && (
        <Section title="1. Reacties: stuur door naar Daniël" hint="Iemand heeft gereageerd. Beantwoord niets inhoudelijks zelf: app Daniël de naam van de organisatie en wat ze vragen. Zet de status op 'Order', 'Geen interesse' of 'Later' zodra het klaar is.">
          <ul className="space-y-2">{replies.map((l) => <LeadRow key={l.id} l={l} action="Openen" />)}</ul>
        </Section>
      )}

      {followUps.length > 0 && (
        <Section title={`${replies.length ? "2" : "1"}. Opvolgen (${followUps.length})`} hint="Deze organisaties hebben eerder een bericht gekregen. Vandaag is de volgende stap.">
          <ul className="space-y-2">{followUps.map((l) => <LeadRow key={l.id} l={l} />)}</ul>
        </Section>
      )}

      {proposals.length > 0 && (
        <Section title={`Voorstellen van de agent (${proposals.length})`} hint="De outreach-agent heeft deze organisaties gevonden en de berichten al geschreven. Open er een, lees mee en klik 'Goedkeuren' of 'Afwijzen'. Pas na goedkeuring komen ze in je lijstje om te versturen.">
          <ul className="space-y-2">{proposals.map((l) => <LeadRow key={l.id} l={l} action="Beoordelen" />)}</ul>
        </Section>
      )}

      {newToday.length > 0 && (
        <Section title={`Nieuw: ${newToday.length} organisaties benaderen`} hint={`Elke werkdag ${NEW_PER_DAY} nieuwe. Begin bovenaan.${sentToday ? ` Vandaag al ${sentToday} gedaan.` : ""}`}>
          <ul className="space-y-2">{newToday.map((l) => <LeadRow key={l.id} l={l} />)}</ul>
        </Section>
      )}

      {fresh.length < 30 && (
        <p className="mt-8 rounded-2xl bg-[#f9dca4] p-5 text-sm">Nog maar {fresh.length} organisaties over die niet benaderd zijn. Voeg nieuwe toe via <Link className="underline" href="/werkplek/leads/#toevoegen">Alle organisaties</Link> (zie Uitleg, stap 6).</p>
      )}

      {isFriday(t) && (
        <Section title="Vrijdag: weekverslag" hint="Kopieer dit en app of mail het naar Daniël.">
          <pre className="whitespace-pre-wrap rounded-2xl border border-line bg-white p-4 text-sm">{report}</pre>
          <div className="mt-3"><CopyButton text={report} label="Kopieer weekverslag" /></div>
        </Section>
      )}

      <p className="mt-12 text-xs text-muted">Volgende opvolgingen: {leads.filter((l) => l.nextDate && l.nextDate > t && l.nextDate <= addDays(t, 7) && l.status === "bezig").length} in de komende 7 dagen.</p>
    </div>
  );
}
