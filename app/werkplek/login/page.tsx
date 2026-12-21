import { redirect } from "next/navigation";
import { passwordConfigured, sessionName } from "@/lib/werkplek/auth";
import { LoginForm } from "../ui";

export default async function LoginPage() {
  if (await sessionName()) redirect("/werkplek/");
  return (
    <div className="mx-auto max-w-sm rounded-2xl border border-line bg-white p-6">
      <h1 className="heading text-2xl">Inloggen</h1>
      <p className="mt-2 text-sm text-muted">De werkplek voor de outreach van CircularMattresses.com.</p>
      {passwordConfigured() ? <LoginForm /> : <p className="mt-6 rounded-xl bg-[#f9dca4] px-4 py-3 text-sm">Er is nog geen wachtwoord ingesteld. Vraag Daniël om dat te doen.</p>}
    </div>
  );
}
