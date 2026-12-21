"use client";

import { useActionState, useState } from "react";
import { login } from "./actions";

export function CopyButton({ text, label = "Kopieer" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className="btn btn-secondary !px-4 !py-2 text-sm"
      onClick={async () => { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1800); }}>
      {done ? "Gekopieerd" : label}
    </button>
  );
}

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Je voornaam</span>
        <input name="name" required autoComplete="given-name" className="w-full rounded-xl border border-line bg-white px-4 py-3" />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Wachtwoord</span>
        <input name="password" type="password" required autoComplete="current-password" className="w-full rounded-xl border border-line bg-white px-4 py-3" />
      </label>
      {error && <p className="rounded-xl bg-[#f9dca4] px-4 py-3 text-sm">{error}</p>}
      <button className="btn btn-primary w-full" disabled={pending}>{pending ? "Even geduld…" : "Inloggen"}</button>
    </form>
  );
}
