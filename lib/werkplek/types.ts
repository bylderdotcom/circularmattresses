export type Status = "nieuw" | "bezig" | "reactie" | "gesprek" | "aanvraag" | "order" | "nee" | "later";
export type Lang = "nl" | "en";
export type Track = "loop" | "private";

export interface LogItem { d: string; t: string }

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
