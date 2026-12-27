import Link from "next/link";
import { requireSession } from "@/lib/werkplek/auth";

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 flex gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-serif text-lg text-cream">{n}</span>
      <div className="min-w-0">
        <h2 className="heading text-2xl">{title}</h2>
        <div className="mt-2 space-y-2 leading-relaxed">{children}</div>
      </div>
    </section>
  );
}

export default async function Uitleg() {
  await requireSession();
  return (
    <div className="max-w-3xl">
      <h1 className="heading text-4xl">Uitleg: zo werkt het</h1>
      <p className="mt-3 text-lg text-muted">Je doel: zoveel mogelijk hotels, vakantieparken, studentenhuisvesting en matrassenmerken laten weten dat wij circulaire matrassen maken. Daniël doet daarna de gesprekken. Jij zorgt dat de berichten de deur uit gaan. Reken op ongeveer een uur per werkdag.</p>

      <Step n={1} title="Wat verkopen we? (in 30 seconden)">
        <p>Matrassen die je aan het eind van hun leven weer uit elkaar klikt: stalen pocketveren en polyester, zonder PU-schuim en zonder permanente lijm. Gemaakt in Nederland op een robotgestuurde lijn. Drie modellen: <strong>Loop Fresh</strong>, <strong>Loop Cloud</strong> en <strong>Loop Nature</strong> (met latex).</p>
        <p>Klanten bestellen <strong>vanaf 20 stuks</strong> met ons Loop-label erop. Vanaf <strong>500 stuks</strong> kan het onder hun eigen merk (private label). Alles staat op <a className="underline" href="https://www.circularmattresses.com/nl-nl/" target="_blank" rel="noreferrer">circularmattresses.com</a>.</p>
      </Step>

      <Step n={2} title="Elke werkdag: open 'Vandaag'">
        <p>Ga naar <Link className="underline" href="/werkplek/">Vandaag</Link>. Daar staan drie lijstjes. Werk ze van boven naar beneden af:</p>
        <ol className="list-decimal space-y-1 pl-6">
          <li><strong>Reacties</strong>: iemand heeft teruggeschreven. App Daniël.</li>
          <li><strong>Opvolgen</strong>: de volgende stap voor organisaties die al iets kregen.</li>
          <li><strong>Nieuw</strong>: 10 nieuwe organisaties om te mailen.</li>
        </ol>
        <p>Klik op een organisatie. Bovenaan staat wat je nu moet doen. Lijstjes leeg? Dan ben je klaar.</p>
      </Step>

      <Step n={3} title="Een mail versturen">
        <ol className="list-decimal space-y-1 pl-6">
          <li>Klik <strong>Open in mailprogramma</strong>. Je mail opent met alles al ingevuld. Werkt dat niet? Gebruik de knoppen <strong>Kopieer onderwerp</strong> en <strong>Kopieer tekst</strong> en plak het in een nieuwe mail.</li>
          <li>Verstuur altijd vanaf <strong>hello@circularmattresses.com</strong>.</li>
          <li>Lees de mail even door. Klopt de eerste zin? Je mag hem aanpassen.</li>
          <li>Druk op verzenden. Klik daarna in de werkplek op <strong>✓ Verstuurd</strong>. De werkplek onthoudt wanneer de volgende stap is.</li>
        </ol>
        <p>Bij een opvolgmail: ga in je mailprogramma naar je eerste mail en klik op <em>Beantwoorden</em>. Plak daar de tekst in. Zo blijft alles in één gesprek.</p>
      </Step>

      <Step n={4} title="LinkedIn (stap 2 van de reeks)">
        <p>Klik <strong>Open LinkedIn</strong>. Zoek bij die organisatie iemand met de functie die erbij staat (bijv. eigenaar, inkoper, facility manager). Klik <em>Connect</em>, kies <em>Add a note</em> en plak het briefje. Niemand gevonden? Klik <strong>Overslaan</strong>. Niet erg.</p>
      </Step>

      <Step n={5} title="Iemand reageert. Wat nu?">
        <ul className="list-disc space-y-1 pl-6">
          <li>Klik bij die organisatie op wat er gebeurd is: <strong>Ze reageerden</strong>, <strong>Aanvraag binnen</strong> (vul het aantal in), <strong>Geen interesse</strong>, enzovoort.</li>
          <li>App Daniël op <strong>+31 6 3911 6037</strong>: naam van de organisatie en wat ze willen. Daniël neemt het over.</li>
          <li>Stuur zelf alleen een kort bedankje: <em>"Dank voor uw reactie! Mijn collega Daniël neemt binnen twee werkdagen contact met u op."</em></li>
          <li>Wil iemand geen mail meer? Klik <strong>Geen interesse / afmelden</strong>. Die mailen we nooit meer.</li>
        </ul>
      </Step>

      <Step n={6} title="Nieuwe organisaties zoeken (als de lijst bijna op is)">
        <p>Zoek op Google, bijv. <em>"boutique hotel Utrecht"</em>, <em>"vakantiepark Zeeland"</em> of <em>"studentenhuisvesting Groningen"</em>. Kies organisaties met minstens zo'n 20 bedden. Ga dan naar <Link className="underline" href="/werkplek/leads/#toevoegen">Alle organisaties → Nieuwe organisatie toevoegen</Link>.</p>
        <p>Schrijf bij <strong>Eerste zin</strong> iets echts wat je op hun website las, zoals: <em>"Ik las dat jullie dit voorjaar alle kamers vernieuwen."</em> Dat maakt het verschil tussen een spam-mail en een mail die gelezen wordt.</p>
        <p>Gebruik alleen algemene zakelijke adressen van de website (info@, sales@, inkoop@). Geen privé-adressen.</p>
        <p><strong>De outreach-agent helpt hierbij.</strong> Elke maandag zoekt hij nieuwe organisaties en schrijft hij de berichten al. Je ziet ze op Vandaag onder <em>Voorstellen van de agent</em>. Open er een, controleer of het klopt, pas de tekst aan als dat nodig is en klik <strong>Goedkeuren</strong> of <strong>Afwijzen</strong>. De agent verstuurt zelf niets.</p>
        <p><strong>Duitsland gaat anders.</strong> Daar mag je geen ongevraagde mail sturen, ook niet naar info@. Bij Duitse organisaties staat daarom een brief om te printen, een belscript en een LinkedIn-briefje. Mailen mag pas als iemand aan de telefoon of op LinkedIn om informatie vraagt.</p>
        <p>Onder elke mail naar Nederland, België en Frankrijk staat automatisch een afmeldzin. Antwoordt iemand met &lsquo;afmelden&rsquo;, zet de status dan meteen op <strong>Geen interesse / afmelden</strong>. Die organisatie krijgt dan nooit meer iets.</p>
      </Step>

      <Step n={7} title="Dinsdag en donderdag: LinkedIn-post">
        <p>Ga naar <Link className="underline" href="/werkplek/posts/">LinkedIn-posts</Link>, kopieer de post van die dag en stuur hem naar Daniël. Hij plaatst hem. Vink hem daarna af.</p>
      </Step>

      <Step n={8} title="Vrijdag: weekverslag">
        <p>Op vrijdag staat onderaan Vandaag een kant-en-klaar weekverslag. Klik <strong>Kopieer weekverslag</strong> en app het naar Daniël.</p>
      </Step>

      <section className="mt-12 rounded-2xl border-2 border-ink p-6">
        <h2 className="heading text-2xl">Wat je nooit zegt of belooft</h2>
        <ul className="mt-3 list-disc space-y-1 pl-6">
          <li>Geen <strong>prijzen</strong>, <strong>levertijden</strong>, <strong>kortingen</strong> of <strong>garanties</strong>. Antwoord: <em>"Dat stem ik af met mijn collega, u hoort binnen twee werkdagen van ons."</em></li>
          <li>Zeg niet dat de matras <strong>"lijmvrij"</strong> is. Zeg: <em>zonder permanente lijm</em>.</li>
          <li>Zeg niet dat circulaire matrassen <strong>"verplicht"</strong> worden. Dat is nog niet zeker.</li>
          <li>Noem nooit de naam van de fabriek of van de winkel waar je werkt. Vraagt iemand waar ze gemaakt worden? <em>"In Nederland, op een robotgestuurde lijn."</em></li>
          <li>Twijfel je? App Daniël. Liever een dag later dan iets fout.</li>
        </ul>
      </section>

      <section className="mt-8 rounded-2xl bg-sand/60 p-6">
        <h2 className="heading text-2xl">Spiekbriefje</h2>
        <ul className="mt-3 space-y-1">
          <li>• Elke dag: Vandaag openen, lijstjes leeg maken (± 1 uur).</li>
          <li>• Doel per week: 50 nieuwe organisaties gemaild.</li>
          <li>• Reactie? Status aanpassen + Daniël appen.</li>
          <li>• Di/do: LinkedIn-post. Vrijdag: weekverslag.</li>
          <li>• Vragen: Daniël, +31 6 3911 6037 (WhatsApp).</li>
        </ul>
      </section>
    </div>
  );
}
