import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "wp_sessie";

async function hmac(text: string): Promise<string> {
  const pw = process.env.WERKPLEK_WACHTWOORD ?? "";
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(text));
  return Buffer.from(sig).toString("hex");
}

export function passwordConfigured(): boolean {
  return (process.env.WERKPLEK_WACHTWOORD ?? "").length >= 8;
}

export async function checkPassword(input: string): Promise<boolean> {
  if (!passwordConfigured()) return false;
  const a = await hmac(`pw:${input}`);
  const b = await hmac(`pw:${process.env.WERKPLEK_WACHTWOORD}`);
  return a === b;
}

export async function startSession(name: string) {
  const who = name.trim().slice(0, 40) || "Onbekend";
  const token = `${encodeURIComponent(who)}.${await hmac(`sessie:${who}`)}`;
  (await cookies()).set(COOKIE, token, { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 60 });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

/** Returns the logged-in name, or null. */
export async function sessionName(): Promise<string | null> {
  if (!passwordConfigured()) return null;
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return null;
  const dot = raw.lastIndexOf(".");
  const who = decodeURIComponent(raw.slice(0, dot));
  return raw.slice(dot + 1) === (await hmac(`sessie:${who}`)) ? who : null;
}

export async function requireSession(): Promise<string> {
  const who = await sessionName();
  if (!who) redirect("/werkplek/login/");
  return who;
}
