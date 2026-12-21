import Link from "next/link";
import { requireSession } from "@/lib/werkplek/auth";
import { load, priority } from "@/lib/werkplek/store";
import { STATUS_LABEL, type Status } from "@/lib/werkplek/types";
import { addLead } from "../actions";
import { LeadRow } from "../parts";

const FILTERS: (Status | "alle")[] = ["alle", "nieuw", "bezig", "reactie", "gesprek", "aanvraag", "order", "later", "nee"];
const input = "w-full rounded-xl border border-line bg-white px-3 py-2";

export default async function Leads({ searchParams }: { searchParams: Promise<{ s?: string; q?: string }> }) {
  await requireSession();
  const { s = "alle", q = "" } = await searchParams;
  const data = await load();
  const counts = Object.fromEntries(FILTERS.map((f) => [f, f === "alle" ? data.leads.length : data.leads.filter((l) => l.status === f).length]));
  const list = data.leads
    .filter((l) => s === "alle" || l.status === s)
    .filter((l) => !q || `${l.org} ${l.city} ${l.country}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => priority(a) - priority(b));

  return (
    <div>
      <h1 className="heading text-4xl">Alle organisaties</h1>
      <p className="mt-2 text-muted">{data.leads.length} organisaties. Klik er een aan om berichten te versturen of iets bij te houden.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link key={f} href={`/werkplek/leads/?s=${f}`} className={`rounded-full border px-3 py-1 text-sm ${s === f ? "border-ink bg-ink text-cream" : "border-line bg-white"}`}>
            {f === "alle" ? "Alle" : STATUS_LABEL[f]} ({counts[f]})
          </Link>
        ))}
      </div>
      <form className="mt-4 flex gap-2">
        <input type="hidden" name="s" value={s} />
        <input name="q" defaultValue={q} placeholder="Zoek op naam, stad of land" className={input} />
        <button className="btn btn-secondary !px-4 !py-2">Zoek</button>
      </form>
      <ul className="mt-6 space-y-2">{list.map((l) => <LeadRow key={l.id} l={l} />)}</ul>
      {list.length === 0 && <p className="mt-6 text-muted">Niets gevonden.</p>}

      <section id="toevoegen" className="mt-14 rounded-2xl border border-line bg-white p-6">
        <h2 className="heading text-2xl">Nieuwe organisatie toevoegen</h2>
        <p className="mt-1 text-sm text-muted">Alleen zakelijke gegevens van de website zelf (bijv. info@ of sales@). Geen privé-adressen.</p>
        <form action={addLead} className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="sm:col-span-2"><span className="text-sm font-semibold">Naam organisatie *</span><input name="org" required className={input} /></label>
          <label><span className="text-sm font-semibold">Soort</span>
            <select name="segment" className={input}>
              <option value="boutique-hotel">Hotel (zelfstandig)</option><option value="hotelketen">Hotelketen</option>
              <option value="vakantiepark">Vakantiepark / camping</option><option value="glamping">Glamping</option>
              <option value="studentenhuisvesting">Studentenhuisvesting</option><option value="hostel">Hostel</option>
              <option value="matrasmerk">Matrassenmerk</option><option value="retailer">Winkel / webshop</option>
              <option value="contractinrichter">Projectinrichter</option><option value="overig">Overig</option>
            </select></label>
          <label><span className="text-sm font-semibold">Land</span>
            <select name="country" className={input}>
              {["NL", "BE", "DE", "ES", "FR", "AT", "DK", "SE", "UK", "IE", "EE", "overig"].map((c) => <option key={c}>{c}</option>)}
            </select></label>
          <label><span className="text-sm font-semibold">Stad</span><input name="city" className={input} /></label>
          <label><span className="text-sm font-semibold">Website</span><input name="website" placeholder="https://" className={input} /></label>
          <label><span className="text-sm font-semibold">Algemeen e-mailadres</span><input name="email" type="email" className={input} /></label>
          <label><span className="text-sm font-semibold">LinkedIn-pagina (bedrijf)</span><input name="linkedin" className={input} /></label>
          <label><span className="text-sm font-semibold">Taal van de berichten</span>
            <select name="language" className={input}><option value="nl">Nederlands</option><option value="en">Engels</option></select></label>
          <label><span className="text-sm font-semibold">Hoeveel matrassen ongeveer?</span>
            <select name="track" className={input}><option value="loop">20 tot 500 (Loop-label)</option><option value="private">500+ (eigen merk / private label)</option></select></label>
          <label className="sm:col-span-2"><span className="text-sm font-semibold">Eerste zin van de mail: iets wat je over ze las</span>
            <input name="hook" placeholder="Bijv.: Ik las dat jullie in 2027 een tweede locatie in Utrecht openen." className={input} /></label>
          <div className="sm:col-span-2"><button className="btn btn-primary">Toevoegen</button></div>
        </form>
      </section>
    </div>
  );
}
