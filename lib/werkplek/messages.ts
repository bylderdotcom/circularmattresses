import type { Lead, Msg } from "./types";
import { channelOf } from "./types";
export type { Msg };

export const SENDER = "Karst";
const SIG_NL = `${SENDER}\nCircularMattresses.com · Lunesta B.V. · KvK 98367250\nhello@circularmattresses.com · www.circularmattresses.com`;
const SIG_EN = SIG_NL;

const EPR_SEGMENTS = ["boutique-hotel", "bnb", "glamping", "vakantiepark", "hotelketen", "hostel", "studentenhuisvesting"];

export interface MessageSet { mail1: Msg; linkedin: string; mail2: Msg; mail3: Msg }

function specUrl(l: Lead) {
  return l.language === "nl" ? "https://www.circularmattresses.com/nl-nl/specifications/" : "https://www.circularmattresses.com/specifications/";
}

const OPT_OUT: Record<string, string> = {
  nl: "Liever geen berichten meer van ons? Antwoord dan met 'afmelden'.",
  en: "Prefer not to hear from us again? Just reply 'unsubscribe'.",
  fr: "Vous ne souhaitez plus recevoir nos messages ? Répondez simplement « désinscription ».",
  de: "Keine weiteren Nachrichten gewünscht? Antworten Sie einfach mit „Abmelden“.",
};

/** Every outreach mail ends with a simple way to opt out. */
export function withOptOut(m: Msg, lang: string): Msg {
  const line = OPT_OUT[lang] ?? OPT_OUT.en;
  let body = m.body.trimEnd();
  // Sender identification is always present (company name, KvK, contact).
  if (!body.includes("KvK 98367250")) body = `${body}\n${SIG_NL.split("\n").slice(1).join("\n")}`;
  return body.includes(line) ? { ...m, body } : { ...m, body: `${body}\n\n${line}` };
}

/** Messages for a lead: the agent's drafts where present, otherwise the standard texts. */
export function messages(l: Lead): MessageSet {
  const base = standardMessages(l);
  const d = l.drafts ?? {};
  const mail1 = d.mail1 ?? base.mail1;
  const re = (m: Msg) => (d.mail1 ? { ...m, subject: `Re: ${mail1.subject}` } : m);
  const set: MessageSet = {
    mail1,
    linkedin: (d.linkedin ?? base.linkedin).slice(0, 300),
    mail2: d.mail2 ?? re(base.mail2),
    mail3: d.mail3 ?? re(base.mail3),
  };
  if (channelOf(l) === "mail") {
    set.mail1 = withOptOut(set.mail1, l.language);
    set.mail2 = withOptOut(set.mail2, l.language);
    set.mail3 = withOptOut(set.mail3, l.language);
  }
  return set;
}

function standardMessages(l: Lead): MessageSet {
  const first = l.contactName.trim().split(" ")[0];
  if (l.language !== "nl") {
    const hi = first ? `Hi ${first},` : "Hello,";
    const hook = l.hook ? `${l.hook}\n\n` : "";
    const offer =
      l.track === "private"
        ? "From 500 units we deliver them under your own brand, with your ticking and labels. Who at " + l.org + " would be the right person to talk to about your next mattress order?"
        : "You can order from 20 units under our Loop label. Shall I send you the specifications, or is this better timed for your next replacement?";
    return {
      mail1: {
        subject: l.track === "private" ? `A circular mattress line under the ${l.org} brand` : `Circular mattresses for ${l.org}`,
        body: `${hi}\n\n${hook}That is why I am reaching out. We make mattresses in the Netherlands that click apart again at the end of their life: steel pocket springs and polyester, with no PU foam and no permanent glue, built on a robot-guided line.\n\n${offer}\n\nKind regards,\n${SIG_EN}`,
      },
      linkedin: `Hi${first ? " " + first : ""}, I work for CircularMattresses.com: mattresses that click apart again at end of life, made in the Netherlands. Would like to follow what ${l.org} is doing.`.slice(0, 300),
      mail2: {
        subject: `Re: ${l.track === "private" ? `A circular mattress line under the ${l.org} brand` : `Circular mattresses for ${l.org}`}`,
        body: `${hi}\n\nA short addition to my earlier email. Partners who reserve capacity now get priority in planning and lead times. This page shows in one drawing how the mattress is built: ${specUrl(l)}\n\nShall I send you the specifications?\n\nKind regards,\n${SIG_EN}`,
      },
      mail3: {
        subject: `Re: ${l.track === "private" ? `A circular mattress line under the ${l.org} brand` : `Circular mattresses for ${l.org}`}`,
        body: `${hi}\n\nI won't keep emailing you. If mattresses come up later this year, just reply to this email or send a WhatsApp to +31 6 3911 6037, and you will hear from us within two working days.\n\nKind regards,\n${SIG_EN}`,
      },
    };
  }
  const hi = first ? `Beste ${first},` : "Goedendag,";
  const hook = l.hook ? `${l.hook}\n\n` : "";
  const epr =
    l.country === "NL" && EPR_SEGMENTS.includes(l.segment)
      ? " Sinds 1 november 2026 vallen zakelijke matrassen onder de matras-EPR; met een matras die je zo scheidt, bent u daar goed op voorbereid."
      : "";
  const offer =
    l.track === "private"
      ? `Vanaf 500 stuks leveren we ze onder uw eigen merk, met uw tijk en labels. Met wie bij ${l.org} kan ik het best over uw volgende matrasinkoop praten?`
      : "U kunt al vanaf 20 stuks bestellen, onder ons Loop-label. Mag ik u de specificaties sturen, of past dit beter bij een volgende vervanging?";
  const subject = l.track === "private" ? `Een circulaire matraslijn onder het merk ${l.org}` : `Circulaire matrassen voor ${l.org}`;
  return {
    mail1: {
      subject,
      body: `${hi}\n\n${hook}Daarom neem ik contact met u op. Wij maken in Nederland matrassen die je aan het eind van hun leven weer uit elkaar klikt: stalen pocketveren en polyester, zonder PU-schuim en zonder permanente lijm, gebouwd op een robotgestuurde lijn.${epr}\n\n${offer}\n\nMet vriendelijke groet,\n${SIG_NL}`,
    },
    linkedin: `Hoi${first ? " " + first : ""}, ik werk voor CircularMattresses.com: matrassen die je weer uit elkaar klikt, gemaakt in Nederland. Ik volg graag wat ${l.org} doet.`.slice(0, 300),
    mail2: {
      subject: `Re: ${subject}`,
      body: `${hi}\n\nEen korte aanvulling op mijn vorige mail. Partners die nu capaciteit vastleggen, gaan voor bij planning en levertijd. Op deze pagina ziet u in één tekening hoe de matras is opgebouwd: ${specUrl(l)}\n\nZal ik u de specificaties sturen?\n\nMet vriendelijke groet,\n${SIG_NL}`,
    },
    mail3: {
      subject: `Re: ${subject}`,
      body: `${hi}\n\nIk zal u niet blijven mailen. Als matrassen later dit jaar spelen, beantwoord dan gerust deze mail of stuur een WhatsApp naar +31 6 3911 6037; u hoort dan binnen twee werkdagen van ons.\n\nMet vriendelijke groet,\n${SIG_NL}`,
    },
  };
}

export function mailto(to: string, m: Msg): string {
  return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`;
}

export function linkedinSearch(l: Lead): string {
  if (l.linkedin) return l.linkedin;
  return `https://www.linkedin.com/search/results/companies/?keywords=${encodeURIComponent(l.org)}`;
}
