"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/content/types";
import { SPECS } from "@/lib/specs";

type Status = "idle" | "sending" | "ok" | "error";

export function RfqForm({ f, locale }: { f: Dictionary["form"]; locale: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [requestType, setRequestType] = useState("quote");
  // ?type=spec-sheet preselects the spec-sheet option (read client-side so the page stays static)
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("type") === "spec-sheet") setRequestType("spec-sheet");
  }, []);
  const [volume, setVolume] = useState<number>(SPECS.moq);
  const volumeInvalid = !Number.isFinite(volume) || volume < SPECS.moq;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (volumeInvalid) return;
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/rfq/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
      setStatus(res.ok ? "ok" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return <p role="status" className="rounded-[1.75rem] border border-line bg-white p-10 text-lg font-medium">{f.success}</p>;
  }

  const req = <span className="text-muted font-normal"> ({f.required})</span>;
  const Select = ({ name, label, options, required = true }: { name: string; label: string; options: { value: string; label: string }[]; required?: boolean }) => (
    <div className="field">
      <label htmlFor={name}>{label}{required && req}</label>
      <select id={name} name={name} required={required} defaultValue="">
        <option value="" disabled>{f.select}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );

  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-[1.75rem] border border-line bg-white p-6 sm:grid-cols-2 sm:p-10" noValidate={false}>
      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-sm font-semibold">{f.requestType}</legend>
        <div className="flex flex-wrap gap-4">
          {f.requestTypes.map((t) => (
            <label key={t.value} className="flex items-center gap-2">
              <input type="radio" name="requestType" value={t.value} checked={t.value === requestType} onChange={() => setRequestType(t.value)} required />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="field"><label htmlFor="company">{f.company}{req}</label><input id="company" name="company" required maxLength={200} autoComplete="organization" /></div>
      <div className="field"><label htmlFor="name">{f.name}{req}</label><input id="name" name="name" required maxLength={120} autoComplete="name" /></div>
      <div className="field">
        <label htmlFor="email">{f.email}{req}</label>
        <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" aria-describedby="email-hint" />
        <p id="email-hint" className="hint">{f.emailHint}</p>
      </div>
      <div className="field"><label htmlFor="country">{f.country}{req}</label><input id="country" name="country" required maxLength={80} autoComplete="country-name" /></div>
      <Select name="industry" label={f.industry} options={f.industries} />
      <div className="field">
        <label htmlFor="volume">{f.volume}{req}</label>
        <input
          id="volume" name="volume" type="number" inputMode="numeric" min={SPECS.moq} step={1} required
          value={Number.isFinite(volume) ? volume : ""}
          onChange={(e) => setVolume(e.target.valueAsNumber)}
          aria-invalid={volumeInvalid} aria-describedby="volume-hint"
        />
        {volumeInvalid ? <p id="volume-hint" className="err" role="alert">{f.volumeError}</p> : <p id="volume-hint" className="hint">{f.volumeHint}</p>}
      </div>
      <Select name="market" label={f.market} options={f.markets} />
      <Select name="fireStandard" label={f.fireStandard} options={f.fireStandards} />
      <div className="field sm:col-span-2"><label htmlFor="sizes">{f.sizes}</label><input id="sizes" name="sizes" maxLength={500} placeholder={f.sizesPlaceholder} /></div>
      <div className="field sm:col-span-2"><label htmlFor="notes">{f.notes}</label><textarea id="notes" name="notes" rows={5} maxLength={4000} placeholder={f.notesPlaceholder} /></div>
      {/* Honeypot: hidden from humans, bots tend to fill it */}
      <div aria-hidden className="absolute left-[-9999px]"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <label className="flex items-start gap-2 text-sm sm:col-span-2">
        <input type="checkbox" name="consent" value="yes" required className="mt-1" /> {f.consent}
      </label>
      <div className="sm:col-span-2 flex items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={status === "sending" || volumeInvalid}>
          {status === "sending" ? f.sending : f.submit}
        </button>
        {status === "error" && <p role="alert" className="text-sm text-red-700">{f.error}</p>}
      </div>
    </form>
  );
}
