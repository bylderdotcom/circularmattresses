import Link from "next/link";
import { notFound } from "next/navigation";
import { requireSession } from "@/lib/werkplek/auth";
import { load } from "@/lib/werkplek/store";
import { nice } from "@/lib/werkplek/dates";
import { linkedinSearch, mailto, messages, type Msg } from "@/lib/werkplek/messages";
import { channelOf, stepLabel } from "@/lib/werkplek/types";
import { reviewLead, saveDrafts, saveLead, setStatus, stepDone } from "../../actions";
import { CopyButton } from "../../ui";
import { Section, StatusPill, segmentLabel } from "../../parts";

const input = "w-full rounded-xl border border-line bg-white px-3 py-2";

const LANG_LABEL: Record<string, string> = { nl: "Nederlands", en: "Engels", de: "Duits", fr: "Frans" };

function TextBox({ title, text, copy, children }: { title: string; text: string; copy: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <p className="text-sm text-muted">{title}</p>
      <pre className="mt-3 whitespace-pre-wrap font-sans text-[0.95rem] leading-relaxed">{text}</pre>
      <div className="mt-4 flex flex-wrap gap-2">{children}<CopyButton text={text} label={copy} /></div>
    </div>
  );
}

function MailBox({ to, m, n }: { to: string; m: Msg; n: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <p className="text-sm text-muted">{n} · aan: <strong className="text-ink">{to || "geen e-mailadres bekend"}</strong></p>
      <p className="mt-2 font-semibold">Onderwerp: {m.subject}</p>
      <pre className="mt-3 whitespace-pre-wrap font-sans text-[0.95rem] leading-relaxed">{m.body}</pre>
      <div className="mt-4 flex flex-wrap gap-2">
        {to && <a href={mailto(to, m)} className="btn btn-primary !px-4 !py-2 text-sm">Open in mailprogramma</a>}
        <CopyButton text={m.subject} label="Kopieer onderwerp" />
        <CopyButton text={m.body} label="Kopieer tekst" />
      </div>
    </div>
  );
}

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  await requireSession();
  const { id } = await params;
  const data = await load();
  const l = data.leads.find((x) => x.id === id);
  if (!l) notFound();
  const m = messages(l);
  const to = l.contactEmail || l.email;
  const done = ["order", "nee"].includes(l.status);
  const waiting = ["reactie", "gesprek", "aanvraag"].includes(l.status);
  const post = channelOf(l) === "post";
  const review = l.approved === false;
  const d = l.drafts ?? {};

  return (
    <div>
      <Link href="/werkplek/" className="text-sm text-muted underline">← Terug naar Vandaag</Link>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="heading text-4xl">{l.org}</h1>
        {review ? <span className="inline-block rounded-full bg-[#e3d9f2] px-2.5 py-0.5 text-xs font-semibold">Voorstel agent</span> : <StatusPill l={l} />}
      </div>
      <p className="mt-2 text-muted">
        {segmentLabel(l.segment)} · {l.city ? `${l.city}, ` : ""}{l.country}{l.rooms ? ` · ${l.rooms} kamers/bedden` : ""} · {l.track === "private" ? "eigen merk (500+)" : "Loop-label (vanaf 20)"} · berichten in het {LANG_LABEL[l.language] ?? l.language} · {post ? "brief, bellen en LinkedIn (geen ongevraagde mail in Duitsland)" : "mail naar algemeen adres"}
      </p>
      <p className="mt-1 text-sm">
        {l.website && <a className="underline" href={l.website} target="_blank" rel="noreferrer">Website</a>}
        {l.website && " · "}<a className="underline" href={linkedinSearch(l)} target="_blank" rel="noreferrer">LinkedIn</a>
        {l.targetRole && <span className="text-muted"> · zoek op LinkedIn naar: {l.targetRole}</span>}
      </p>
      {l.hook && <p className="mt-4 rounded-xl bg-sand/60 p-4 text-sm"><strong>Waarom zij:</strong> {l.hook}{l.hookSource && <> (<a className="underline" href={l.hookSource} target="_blank" rel="noreferrer">bron</a>)</>}</p>}

      {l.landing && <p className="mt-2 text-sm">Past bij onze pagina: <a className="underline" href={l.landing} target="_blank" rel="noreferrer">{l.landing.replace("https://www.circularmattresses.com", "")}</a></p>}
      {l.notes && review && <p className="mt-2 text-sm text-muted">Notitie van de agent: {l.notes}</p>}

      {review && (
        <div className="mt-6 rounded-2xl bg-[#ece4f6] p-5">
          <p className="font-semibold">Dit is een voorstel van de outreach-agent.</p>
          <p className="mt-1 text-sm">Controleer: klopt de organisatie, past ze bij ons, klopt de reden en de bron, en is de tekst goed? Pas de tekst zo nodig aan onderaan bij &lsquo;Concepten aanpassen&rsquo;. Er wordt niets verstuurd tot jij dat doet.</p>
          <form action={reviewLead} className="mt-4 flex flex-wrap gap-2">
            <input type="hidden" name="id" value={l.id} />
            <button name="decision" value="ok" className="btn btn-primary">Goedkeuren</button>
            <button name="decision" value="nee" className="btn btn-secondary">Afwijzen</button>
          </form>
        </div>
      )}

      {review && (
        <Section title="Concepten van de agent">
          <div className="space-y-4">
            {post ? (
              <>
                <TextBox title={`Brief${l.address ? ` · adres: ${l.address}` : ""}`} text={d.letter ?? ""} copy="Kopieer brief" />
                <TextBox title="Belscript" text={d.callScript ?? ""} copy="Kopieer belscript" />
                <TextBox title="LinkedIn-briefje" text={m.linkedin} copy="Kopieer briefje" />
              </>
            ) : (
              <>
                <MailBox to={to} m={m.mail1} n="Mail 1" />
                <TextBox title="LinkedIn-briefje" text={m.linkedin} copy="Kopieer briefje" />
                <MailBox to={to} m={m.mail2} n="Mail 2 (opvolging)" />
                <MailBox to={to} m={m.mail3} n="Laatste bericht" />
              </>
            )}
          </div>
        </Section>
      )}

      {waiting && (
        <p className="mt-6 rounded-2xl bg-[#f9dca4] p-5"><strong>Ze hebben gereageerd.</strong> App Daniël (+31 6 3911 6037) met de naam van de organisatie en wat ze vragen. Zeg zelf niets over prijzen, levertijden of garanties.</p>
      )}

      {!review && !done && !waiting && l.step < 4 && post && (
        <Section title={`Nu te doen: ${stepLabel(l, l.step)}`} hint={[
          "Print de brief op briefpapier, onderteken hem en stuur hem naar het adres hieronder. Stuur in Duitsland geen ongevraagde mail. Daarna hier op 'Verstuurd'.",
          "Stuur een connectieverzoek met dit briefje aan iemand met de juiste functie (zie boven). Niemand te vinden? Klik dan op 'Overslaan'.",
          "Bel het algemene nummer van de website. Vraag naar de inkoop. Volg het belscript. Vraagt iemand om informatie? Dan mag je daarna mailen: noteer naam en adres bij 'Gegevens'.",
          "Nog één keer bellen. Geen interesse of niemand bereikt? Zet de status dan op 'Geen interesse' of 'Later opnieuw'.",
        ][l.step]}>
          {l.step === 0 && <TextBox title={`Brief · adres: ${l.address || "staat in het Impressum van de website"}`} text={d.letter ?? ""} copy="Kopieer brief" />}
          {l.step === 1 && (
            <TextBox title="Briefje bij het LinkedIn-verzoek (max. 300 tekens)" text={m.linkedin} copy="Kopieer briefje">
              <a href={linkedinSearch(l)} target="_blank" rel="noreferrer" className="btn btn-primary !px-4 !py-2 text-sm">Open LinkedIn</a>
            </TextBox>
          )}
          {l.step >= 2 && <TextBox title="Belscript" text={d.callScript ?? ""} copy="Kopieer belscript" />}
          <form action={stepDone} className="mt-4 flex flex-wrap gap-2">
            <input type="hidden" name="id" value={l.id} />
            <button className="btn btn-primary">✓ {l.step >= 2 ? "Gebeld" : "Verstuurd"}</button>
            <button name="skip" value="1" className="btn btn-secondary">Overslaan</button>
          </form>
          {l.nextDate && <p className="mt-2 text-sm text-muted">Gepland voor {nice(l.nextDate)}.</p>}
        </Section>
      )}

      {!review && !done && !waiting && l.step < 4 && !post && (
        <Section title={`Nu te doen: ${stepLabel(l, l.step)}`} hint={l.step === 1 ? "Stuur een connectieverzoek met dit briefje aan iemand met de juiste functie (zie boven). Niemand te vinden? Klik dan op 'Overslaan'." : "Klik 'Open in mailprogramma', controleer de mail en druk op verzenden. Daarna hier op 'Verstuurd'."}>
          {l.step === 0 && <MailBox to={to} m={m.mail1} n="Mail 1" />}
          {l.step === 1 && (
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-sm text-muted">Briefje bij het LinkedIn-verzoek (max. 300 tekens)</p>
              <p className="mt-2">{m.linkedin}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={linkedinSearch(l)} target="_blank" rel="noreferrer" className="btn btn-primary !px-4 !py-2 text-sm">Open LinkedIn</a>
                <CopyButton text={m.linkedin} label="Kopieer briefje" />
              </div>
            </div>
          )}
          {l.step === 2 && <MailBox to={to} m={m.mail2} n="Mail 2 (opvolging): beantwoord je eerste mail, zodat het in hetzelfde gesprek blijft" />}
          {l.step === 3 && <MailBox to={to} m={m.mail3} n="Laatste bericht: beantwoord je eerste mail" />}
          {!to && l.step !== 1 && <p className="mt-3 text-sm">Geen e-mailadres? Kijk op de website onder 'Contact' en vul het hieronder in bij 'Gegevens'. Of stuur het bericht via het contactformulier van hun site.</p>}
          <form action={stepDone} className="mt-4 flex flex-wrap gap-2">
            <input type="hidden" name="id" value={l.id} />
            <button className="btn btn-primary">✓ Verstuurd</button>
            <button name="skip" value="1" className="btn btn-secondary">Overslaan</button>
          </form>
          {l.nextDate && <p className="mt-2 text-sm text-muted">Gepland voor {nice(l.nextDate)}.</p>}
        </Section>
      )}

      {l.step >= 4 && l.status === "later" && <p className="mt-6 rounded-2xl bg-sand p-5">De reeks is klaar. Over drie maanden komt deze organisatie vanzelf terug op Vandaag ({nice(l.nextDate)}).</p>}

      {!review && <Section title="Wat is er gebeurd?" hint="Klik wat past. Bij een aanvraag: vul het aantal matrassen in.">
        <form action={setStatus} className="flex flex-wrap items-center gap-2">
          <input type="hidden" name="id" value={l.id} />
          <button name="status" value="reactie" className="btn btn-secondary !px-4 !py-2 text-sm">Ze reageerden</button>
          <button name="status" value="gesprek" className="btn btn-secondary !px-4 !py-2 text-sm">Gesprek gepland</button>
          <button name="status" value="nee" className="btn btn-secondary !px-4 !py-2 text-sm">Geen interesse / afmelden</button>
          <button name="status" value="later" className="btn btn-secondary !px-4 !py-2 text-sm">Later opnieuw</button>
          <button name="status" value="order" className="btn btn-secondary !px-4 !py-2 text-sm">Order!</button>
          <span className="flex items-center gap-2">
            <input name="quantity" placeholder="aantal" defaultValue={l.quantity} className="w-24 rounded-xl border border-line bg-white px-3 py-2 text-sm" />
            <button name="status" value="aanvraag" className="btn btn-secondary !px-4 !py-2 text-sm">Aanvraag binnen</button>
          </span>
        </form>
      </Section>}

      <Section title="Gegevens">
        <form action={saveLead} className="grid gap-4 rounded-2xl border border-line bg-white p-5 sm:grid-cols-2">
          <input type="hidden" name="id" value={l.id} />
          <label><span className="text-sm font-semibold">Naam contactpersoon</span><input name="contactName" defaultValue={l.contactName} className={input} /></label>
          <label><span className="text-sm font-semibold">Zakelijk e-mailadres</span><input name="contactEmail" type="email" defaultValue={l.contactEmail || l.email} className={input} /></label>
          <label><span className="text-sm font-semibold">Volgende stap op</span><input name="nextDate" type="date" defaultValue={l.nextDate ?? ""} className={input} /></label>
          <label className="sm:col-span-2"><span className="text-sm font-semibold">Notities</span><textarea name="notes" rows={4} defaultValue={l.notes} className={input} /></label>
          <div className="sm:col-span-2"><button className="btn btn-primary">Opslaan</button></div>
        </form>
      </Section>

      {l.source === "agent" && !done && (
        <Section title="Concepten aanpassen" hint="Wijzig de tekst van de agent voordat je verstuurt. De afmeldzin onder de mails wordt automatisch toegevoegd.">
          <form action={saveDrafts} className="grid gap-4 rounded-2xl border border-line bg-white p-5">
            <input type="hidden" name="id" value={l.id} />
            {post ? (
              <>
                <label><span className="text-sm font-semibold">Postadres</span><input name="address" defaultValue={l.address ?? ""} className={input} /></label>
                <label><span className="text-sm font-semibold">Brief</span><textarea name="letter" rows={12} defaultValue={d.letter ?? ""} className={input} /></label>
                <label><span className="text-sm font-semibold">Belscript</span><textarea name="callScript" rows={8} defaultValue={d.callScript ?? ""} className={input} /></label>
              </>
            ) : (
              (["mail1", "mail2", "mail3"] as const).map((k, i) => (
                <fieldset key={k} className="grid gap-2">
                  <legend className="text-sm font-semibold">{["Mail 1", "Mail 2 (opvolging)", "Laatste bericht"][i]}</legend>
                  <input name={`${k}Subject`} defaultValue={(d[k] ?? m[k]).subject} className={input} />
                  <textarea name={`${k}Body`} rows={8} defaultValue={(d[k] ?? m[k]).body} className={input} />
                </fieldset>
              ))
            )}
            <label><span className="text-sm font-semibold">LinkedIn-briefje (max. 300 tekens)</span><textarea name="linkedin" rows={3} maxLength={300} defaultValue={d.linkedin ?? m.linkedin} className={input} /></label>
            <div><button className="btn btn-primary">Concepten opslaan</button></div>
          </form>
        </Section>
      )}

      {l.history.length > 0 && (
        <Section title="Geschiedenis">
          <ul className="space-y-1 text-sm">{l.history.map((h, i) => <li key={i}><span className="text-muted">{nice(h.d)}</span> · {h.t}</li>)}</ul>
        </Section>
      )}
    </div>
  );
}
