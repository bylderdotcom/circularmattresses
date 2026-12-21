import { requireSession } from "@/lib/werkplek/auth";
import { load } from "@/lib/werkplek/store";
import { nice } from "@/lib/werkplek/dates";
import { POSTS } from "@/lib/werkplek/posts";
import { togglePost } from "../actions";
import { CopyButton } from "../ui";

export default async function Posts() {
  await requireSession();
  const data = await load();
  return (
    <div>
      <h1 className="heading text-4xl">LinkedIn-posts</h1>
      <p className="mt-2 max-w-2xl text-muted">Twee posts per week, op dinsdag en donderdag. Kopieer de tekst en stuur hem naar Daniël; hij plaatst hem op zijn eigen profiel. Vink daarna aan dat hij geplaatst is. Daarna like en deel je hem vanaf het bedrijfsprofiel.</p>
      <ol className="mt-8 space-y-5">
        {POSTS.map((p) => {
          const done = data.postsDone[p.id];
          return (
            <li key={p.id} className={`rounded-2xl border p-5 ${done ? "border-line bg-sand/40" : "border-line bg-white"}`}>
              <p className="text-sm text-muted">{p.week}{done && ` · geplaatst ${nice(done)}`}</p>
              <h2 className="heading mt-1 text-xl">{p.title}</h2>
              {!done && <pre className="mt-3 whitespace-pre-wrap font-sans text-[0.95rem] leading-relaxed">{p.text}</pre>}
              <div className="mt-4 flex flex-wrap gap-2">
                {!done && <CopyButton text={p.text} label="Kopieer tekst" />}
                <form action={togglePost}>
                  <input type="hidden" name="id" value={p.id} />
                  <button className="btn btn-secondary !px-4 !py-2 text-sm">{done ? "Toch niet geplaatst" : "✓ Geplaatst"}</button>
                </form>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
