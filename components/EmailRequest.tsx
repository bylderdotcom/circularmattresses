import { COMPANY } from "@/lib/company";
import { SPECS } from "@/lib/specs";
import type { Locale } from "@/lib/i18n";

type Copy = { title: string; intro: string; emailCta: string; waCta: string; or: string; listTitle: string; items: string[]; reply: string; subject: string; body: string };

const COPY: Record<Locale, Copy> = {
  en: {
    title: "Email us your request",
    intro: "No form needed. Send a short email and we reply with a technical specification and quotation.",
    emailCta: "Email us", waCta: "WhatsApp", or: "or message us on",
    listTitle: "Helpful to include",
    items: ["Company name and country", `Estimated volume (from ${SPECS.moq} units; private label from ${SPECS.privateLabelMoq})`, "Model (Loop Fresh, Loop Cloud or Loop Nature) and sizes", "Target market and required fire standard", "Our Loop label or your own brand (private label)"],
    reply: "We usually reply within one business day.",
    subject: "Quote request – circular mattresses",
    body: "Company:\nCountry:\nEstimated volume (units):\nModel and sizes:\nTarget market / fire standard:\nOur Loop label or private label:\n\nNotes:\n",
  },
  "de-de": {
    title: "Senden Sie uns Ihre Anfrage per E-Mail",
    intro: "Kein Formular nötig. Schreiben Sie uns kurz, und Sie erhalten eine technische Spezifikation und ein Angebot.",
    emailCta: "E-Mail senden", waCta: "WhatsApp", or: "oder schreiben Sie uns per",
    listTitle: "Hilfreiche Angaben",
    items: ["Firmenname und Land", `Geschätzte Menge (ab ${SPECS.moq} Stück; Private Label ab ${SPECS.privateLabelMoq})`, "Modell (Loop Fresh, Loop Cloud oder Loop Nature) und Größen", "Zielmarkt und geforderte Brandschutznorm", "Unser Loop-Label oder Ihre eigene Marke (Private Label)"],
    reply: "Wir antworten in der Regel innerhalb eines Werktags.",
    subject: "Angebotsanfrage – zirkuläre Matratzen",
    body: "Firma:\nLand:\nGeschätzte Menge (Stück):\nModell und Größen:\nZielmarkt / Brandschutznorm:\nLoop-Label oder Private Label:\n\nAnmerkungen:\n",
  },
  "fr-fr": {
    title: "Envoyez-nous votre demande par e-mail",
    intro: "Pas de formulaire. Envoyez-nous un court e-mail et nous répondons avec une spécification technique et un devis.",
    emailCta: "Nous écrire", waCta: "WhatsApp", or: "ou écrivez-nous sur",
    listTitle: "Informations utiles",
    items: ["Nom de l’entreprise et pays", `Volume estimé (dès ${SPECS.moq} unités ; marque propre dès ${SPECS.privateLabelMoq})`, "Modèle (Loop Fresh, Loop Cloud ou Loop Nature) et tailles", "Marché cible et norme incendie requise", "Notre marque Loop ou votre propre marque"],
    reply: "Nous répondons généralement sous un jour ouvré.",
    subject: "Demande de devis – matelas circulaires",
    body: "Entreprise :\nPays :\nVolume estimé (unités) :\nModèle et tailles :\nMarché cible / norme incendie :\nMarque Loop ou marque propre :\n\nRemarques :\n",
  },
  "nl-nl": {
    title: "Mail ons uw aanvraag",
    intro: "Geen formulier nodig. Stuur een korte e-mail en wij reageren met een technische specificatie en offerte.",
    emailCta: "Mail ons", waCta: "WhatsApp", or: "of stuur een bericht via",
    listTitle: "Handig om te vermelden",
    items: ["Bedrijfsnaam en land", `Geschat volume (vanaf ${SPECS.moq} stuks; private label vanaf ${SPECS.privateLabelMoq})`, "Model (Loop Fresh, Loop Cloud of Loop Nature) en maten", "Doelmarkt en vereiste brandveiligheidsnorm", "Ons Loop-label of uw eigen merk (private label)"],
    reply: "Wij reageren meestal binnen één werkdag.",
    subject: "Offerteaanvraag – circulaire matrassen",
    body: "Bedrijf:\nLand:\nGeschat volume (stuks):\nModel en maten:\nDoelmarkt / brandnorm:\nLoop-label of private label:\n\nOpmerkingen:\n",
  },
};

export function EmailRequest({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const mailto = `mailto:${COMPANY.email}?subject=${encodeURIComponent(c.subject)}&body=${encodeURIComponent(c.body)}`;
  return (
    <div className="grid gap-8 rounded-[1.75rem] border border-line bg-white p-6 sm:p-10 md:grid-cols-[1.2fr_1fr]">
      <div>
        <h2 className="heading text-2xl sm:text-3xl">{c.title}</h2>
        <p className="mt-3 text-muted">{c.intro}</p>
        <a href={mailto} className="btn btn-primary mt-6 inline-flex text-base">{c.emailCta}</a>
        <p className="mt-3 text-lg font-medium">
          <a href={mailto} className="underline underline-offset-4">{COMPANY.email}</a>
        </p>
        <p className="mt-4 text-sm text-muted">
          {c.or}{" "}
          <a href={COMPANY.whatsappUrl} className="font-medium text-ink underline underline-offset-4" rel="noopener" target="_blank">
            {c.waCta} {COMPANY.whatsappDisplay}
          </a>
        </p>
        <p className="mt-2 text-sm text-muted">{c.reply}</p>
      </div>
      <div className="rounded-2xl bg-paper p-6">
        <h3 className="text-sm font-semibold uppercase tracking-wide">{c.listTitle}</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
          {c.items.map((i) => <li key={i}>{i}</li>)}
        </ul>
      </div>
    </div>
  );
}
