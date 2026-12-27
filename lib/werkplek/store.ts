import "server-only";
import { get, put } from "@vercel/blob";
import { createDecipheriv } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import seedFile from "./seed.enc.json";
import type { Data, Lead } from "./types";

const PATH = "werkplek/data.json";
const COUNTRY_ORDER = ["NL", "BE", "DE", "ES", "FR"];

function decryptSeed(): Lead[] {
  const key = Buffer.from(process.env.WERKPLEK_SEED_KEY ?? "", "base64");
  if (key.length !== 32) return [];
  const d = createDecipheriv("aes-256-gcm", key, Buffer.from(seedFile.iv, "base64"));
  d.setAuthTag(Buffer.from(seedFile.tag, "base64"));
  const json = Buffer.concat([d.update(Buffer.from(seedFile.data, "base64")), d.final()]).toString("utf8");
  return JSON.parse(json) as Lead[];
}

export function priority(l: Lead): number {
  const c = COUNTRY_ORDER.indexOf(l.country);
  return (c < 0 ? 9 : c) * 10 + (l.email || l.contactEmail ? 0 : 3) + (l.track === "loop" ? 0 : 1);
}

// Local development without a Blob token: keep the data in a temp file.
// WERKPLEK_LOCAL_FILE forces a local file (for testing a production build locally).
const LOCAL = process.env.WERKPLEK_LOCAL_FILE || (!process.env.BLOB_READ_WRITE_TOKEN && process.env.NODE_ENV !== "production" ? join(tmpdir(), "werkplek-data.json") : null);

export async function load(): Promise<Data> {
  if (LOCAL) {
    try { return JSON.parse(await readFile(LOCAL, "utf8")) as Data; } catch { /* first run */ }
    const data: Data = { version: 1, leads: decryptSeed(), postsDone: {}, updatedAt: new Date().toISOString() };
    await save(data);
    return data;
  }
  const res = await get(PATH, { access: "private", useCache: false });
  if (res && res.statusCode === 200) {
    return JSON.parse(await new Response(res.stream).text()) as Data;
  }
  const data: Data = { version: 1, leads: decryptSeed(), postsDone: {}, updatedAt: new Date().toISOString() };
  await save(data);
  return data;
}

export async function save(data: Data) {
  data.updatedAt = new Date().toISOString();
  if (LOCAL) return writeFile(LOCAL, JSON.stringify(data));
  await put(PATH, JSON.stringify(data), {
    access: "private",
    allowOverwrite: true,
    addRandomSuffix: false,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}

/** Load, change, save in one go. */
export async function mutate(fn: (data: Data) => void) {
  const data = await load();
  fn(data);
  await save(data);
}
