"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkPassword, endSession, requireSession, startSession } from "@/lib/werkplek/auth";
import { mutate } from "@/lib/werkplek/store";
import { addDays, today } from "@/lib/werkplek/dates";
import type { Lang, Lead, Status, Track } from "@/lib/werkplek/types";

const STEP_DONE = ["Eerste mail verstuurd", "LinkedIn-verzoek verstuurd", "Opvolgmail verstuurd", "Laatste bericht verstuurd"];
const GAP_AFTER = [2, 5, 7, 90]; // days until the next step

export async function login(_prev: string | null, form: FormData): Promise<string | null> {
  const name = String(form.get("name") ?? "").trim();
  const ok = await checkPassword(String(form.get("password") ?? ""));
  if (!name) return "Vul je naam in.";
  if (!ok) return "Dat wachtwoord klopt niet. Vraag het aan Daniël.";
  await startSession(name);
  redirect("/werkplek/");
}

export async function logout() {
  await endSession();
  redirect("/werkplek/login/");
}

function log(l: Lead, who: string, t: string) {
  l.history.unshift({ d: today(), t: `${t} (${who})` });
}

function find(leads: Lead[], id: string): Lead {
  const l = leads.find((x) => x.id === id);
  if (!l) throw new Error("Lead niet gevonden");
  return l;
}

export async function stepDone(form: FormData) {
  const who = await requireSession();
  const id = String(form.get("id"));
  const skipped = form.get("skip") === "1";
  await mutate((data) => {
    const l = find(data.leads, id);
    if (l.step >= 4) return;
    log(l, who, skipped ? `${STEP_DONE[l.step].replace("verstuurd", "overgeslagen")}` : STEP_DONE[l.step]);
    const gap = GAP_AFTER[l.step];
    l.step += 1;
    if (l.status === "nieuw") l.status = "bezig";
    if (l.step >= 4 && l.status === "bezig") l.status = "later";
    l.nextDate = addDays(today(), gap);
  });
  revalidatePath("/werkplek", "layout");
}

export async function setStatus(form: FormData) {
  const who = await requireSession();
  const id = String(form.get("id"));
  const status = String(form.get("status")) as Status;
  const quantity = String(form.get("quantity") ?? "").trim();
  await mutate((data) => {
    const l = find(data.leads, id);
    l.status = status;
    if (quantity) l.quantity = quantity;
    if (status === "nee" || status === "order") l.nextDate = null;
    if (status === "reactie" || status === "gesprek" || status === "aanvraag") l.nextDate = today();
    if (status === "later") l.nextDate = addDays(today(), 90);
    log(l, who, `Status: ${status}${quantity ? `, aantal ${quantity}` : ""}`);
  });
  revalidatePath("/werkplek", "layout");
}

export async function saveLead(form: FormData) {
  const who = await requireSession();
  const id = String(form.get("id"));
  await mutate((data) => {
    const l = find(data.leads, id);
    l.contactName = String(form.get("contactName") ?? "").trim();
    l.contactEmail = String(form.get("contactEmail") ?? "").trim();
    l.notes = String(form.get("notes") ?? "");
    const next = String(form.get("nextDate") ?? "").trim();
    l.nextDate = next || l.nextDate;
    log(l, who, "Gegevens bijgewerkt");
  });
  revalidatePath("/werkplek", "layout");
}

export async function addLead(form: FormData) {
  const who = await requireSession();
  const org = String(form.get("org") ?? "").trim();
  if (!org) return;
  const id = `n${Date.now().toString(36)}`;
  await mutate((data) => {
    const l: Lead = {
      id, org,
      segment: String(form.get("segment") ?? "overig"),
      country: String(form.get("country") ?? "NL"),
      city: String(form.get("city") ?? ""),
      website: String(form.get("website") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      linkedin: String(form.get("linkedin") ?? "").trim(),
      rooms: null,
      targetRole: String(form.get("targetRole") ?? ""),
      hook: String(form.get("hook") ?? "").trim(),
      hookSource: "",
      language: (String(form.get("language") ?? "nl") as Lang),
      track: (String(form.get("track") ?? "loop") as Track),
      status: "nieuw", step: 0, contactName: "", contactEmail: "", notes: "", quantity: "",
      nextDate: null, history: [],
    };
    log(l, who, "Toegevoegd");
    data.leads.push(l);
  });
  redirect(`/werkplek/lead/${id}/`);
}

export async function togglePost(form: FormData) {
  await requireSession();
  const id = String(form.get("id"));
  await mutate((data) => {
    if (data.postsDone[id]) delete data.postsDone[id];
    else data.postsDone[id] = today();
  });
  revalidatePath("/werkplek/posts/");
}

/** Review of a proposal from the outreach agent. */
export async function reviewLead(form: FormData) {
  const who = await requireSession();
  const id = String(form.get("id"));
  const ok = form.get("decision") === "ok";
  await mutate((data) => {
    const l = find(data.leads, id);
    l.approved = true;
    if (!ok) { l.status = "nee"; l.nextDate = null; }
    log(l, who, ok ? "Voorstel goedgekeurd" : "Voorstel afgewezen");
  });
  revalidatePath("/werkplek", "layout");
  if (!ok) redirect("/werkplek/");
}

/** Edit the agent's drafts before sending. */
export async function saveDrafts(form: FormData) {
  const who = await requireSession();
  const id = String(form.get("id"));
  const val = (k: string) => String(form.get(k) ?? "").trim();
  await mutate((data) => {
    const l = find(data.leads, id);
    const d = (l.drafts ??= {});
    for (const k of ["mail1", "mail2", "mail3"] as const) {
      if (form.has(`${k}Subject`)) d[k] = { subject: val(`${k}Subject`), body: val(`${k}Body`) };
    }
    for (const k of ["linkedin", "letter", "callScript"] as const) {
      if (form.has(k)) d[k] = val(k) || undefined;
    }
    if (form.has("address")) l.address = val("address");
    log(l, who, "Concepten aangepast");
  });
  revalidatePath("/werkplek", "layout");
}
