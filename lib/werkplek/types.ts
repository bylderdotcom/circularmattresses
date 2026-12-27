export type Status = "nieuw" | "bezig" | "reactie" | "gesprek" | "aanvraag" | "order" | "nee" | "later";
export type Lang = "nl" | "en" | "de" | "fr";
/** mail: NL/BE/FR (general business inbox). post: DE (letter, phone, LinkedIn; mail only after contact). */
export type Channel = "mail" | "post";
export type Track = "loop" | "private";

export interface LogItem { d: string; t: string }

export interface Msg { subject: string; body: string }

/** Drafts written by the outreach agent for one organisation. */
export interface Drafts {
  mail1?: Msg;
  mail2?: Msg;
  mail3?: Msg;
  linkedin?: string;
  letter?: string;
  callScript?: string;
}

export interface Lead {
  id: string;
  org: string;
  segment: string;
  country: string;
  city: string;
  website: string;
  email: string;
  linkedin: string;
  rooms: number | null;
  targetRole: string;
  hook: string;
  hookSource: string;
  language: Lang;
  track: Track;
  status: Status;
  /** 0 = nothing sent, 1 = mail 1, 2 = LinkedIn, 3 = mail 2, 4 = last message */
  step: number;
  contactName: string;
  contactEmail: string;
  notes: string;
  quantity: string;
  nextDate: string | null;
  history: LogItem[];
  /** Set for leads proposed by the outreach agent. */
  source?: "agent";
  /** false = proposal waiting for review; undefined/true = in the normal flow. */
  approved?: boolean;
  channel?: Channel;
  /** Public business postal address (for letters, DE). */
  address?: string;
  /** Landing page that fits this lead. */
  landing?: string;
  drafts?: Drafts;
}

export interface Data {
  version: 1;
  leads: Lead[];
  postsDone: Record<string, string>;
  updatedAt: string;
}

export const STATUS_LABEL: Record<Status, string> = {
  nieuw: "Nog niet benaderd",
  bezig: "Benaderd, wacht op reactie",
  reactie: "Heeft gereageerd",
  gesprek: "Gesprek gepland",
  aanvraag: "Aanvraag binnen",
  order: "Order",
  nee: "Geen interesse",
  later: "Later opnieuw",
};

export const STEP_LABEL = ["Eerste mail sturen", "LinkedIn-verzoek sturen", "Opvolgmail sturen", "Laatste bericht sturen", "Klaar met reeks"];
export const STEP_LABEL_POST = ["Brief versturen", "LinkedIn-verzoek sturen", "Bellen", "Nog één keer bellen", "Klaar met reeks"];

export function channelOf(l: { channel?: Channel; country: string }): Channel {
  return l.channel ?? (l.country === "DE" ? "post" : "mail");
}
export function stepLabel(l: { channel?: Channel; country: string }, step: number): string {
  return (channelOf(l) === "post" ? STEP_LABEL_POST : STEP_LABEL)[Math.min(step, 4)];
}
