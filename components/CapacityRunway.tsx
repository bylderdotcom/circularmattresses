import Link from "next/link";
import { localePath, routes, type Locale } from "@/lib/i18n";

type Step = { when: string; what: string };
type Copy = { eyebrow: string; title: string; intro: string; steps: Step[]; note: string; priorityTitle: string; priority: string[]; cta: string };

const COPY: Record<Locale, Copy> = {
  en: {
    eyebrow: "Ecodesign for mattresses is coming",
    title: "Secure your circular capacity before the EU rules land",
    intro: "Mattresses are a priority product group under the EU Ecodesign for Sustainable Products Regulation (ESPR). Requirements on lifetime, waste and material efficiency, plus a Digital Product Passport, are being prepared. When they apply, demand for recyclable mattresses rises across Europe at the same time.",
    steps: [
      { when: "Today", what: "Extended producer responsibility for mattresses already applies in markets such as France; buyers increasingly ask for recyclable, data-backed products." },
      { when: "≈ 2029", what: "Adoption of EU ecodesign requirements for mattresses expected (indicative date in the Commission's 2025–2030 working plan)." },
      { when: "≈ 2030/31", what: "Requirements and the Digital Product Passport expected to apply to mattresses placed on the EU market; the legal date is set in the act." },
    ],
    note: "Dates are indicative and may change; the delegated act sets the binding timeline.",
    priorityTitle: "Partners first",
    priority: [
      "Production capacity is allocated in order of agreement.",
      "Buyers with a running order or framework agreement keep priority on capacity and lead times as demand rises.",
      "New requests are scheduled on the capacity that remains available.",
    ],
    cta: "Reserve capacity",
  },
  "de-de": {
    eyebrow: "Ökodesign für Matratzen kommt",
    title: "Sichern Sie sich zirkuläre Kapazität, bevor die EU-Regeln greifen",
    intro: "Matratzen sind eine Prioritätsproduktgruppe der EU-Ökodesign-Verordnung für nachhaltige Produkte (ESPR). Anforderungen an Lebensdauer, Abfall und Materialeffizienz sowie ein Digitaler Produktpass werden vorbereitet. Sobald sie gelten, steigt die Nachfrage nach recycelbaren Matratzen europaweit gleichzeitig.",
    steps: [
      { when: "Heute", what: "Herstellerverantwortung (EPR) für Matratzen gilt bereits in Märkten wie Frankreich; Einkäufer fragen zunehmend nach recycelbaren Produkten mit belastbaren Daten." },
      { when: "≈ 2029", what: "Erwartete Verabschiedung der EU-Ökodesign-Anforderungen für Matratzen (Richtdatum im Arbeitsplan 2025–2030 der Kommission)." },
      { when: "≈ 2030/31", what: "Anforderungen und Digitaler Produktpass gelten voraussichtlich für neu in Verkehr gebrachte Matratzen; das verbindliche Datum legt der Rechtsakt fest." },
    ],
    note: "Die Daten sind Richtwerte und können sich ändern; verbindlich ist der delegierte Rechtsakt.",
    priorityTitle: "Partner zuerst",
    priority: [
      "Produktionskapazität wird in der Reihenfolge der Vereinbarungen vergeben.",
      "Kunden mit laufendem Auftrag oder Rahmenvertrag behalten Vorrang bei Kapazität und Lieferzeiten, wenn die Nachfrage steigt.",
      "Neue Anfragen werden auf der verbleibenden Kapazität eingeplant.",
    ],
    cta: "Kapazität reservieren",
  },
  "fr-fr": {
    eyebrow: "L’écoconception arrive pour les matelas",
    title: "Sécurisez votre capacité circulaire avant les règles européennes",
    intro: "Les matelas sont un groupe de produits prioritaire du règlement européen sur l’écoconception des produits durables (ESPR). Des exigences sur la durée de vie, les déchets et l’efficacité matière, ainsi qu’un passeport numérique du produit, sont en préparation. Lorsqu’elles s’appliqueront, la demande de matelas recyclables augmentera partout en Europe en même temps.",
    steps: [
      { when: "Aujourd’hui", what: "La responsabilité élargie du producteur (REP) pour les matelas s’applique déjà, par exemple en France ; les acheteurs demandent de plus en plus des produits recyclables et documentés." },
      { when: "≈ 2029", what: "Adoption attendue des exigences européennes d’écoconception pour les matelas (date indicative du plan de travail 2025–2030 de la Commission)." },
      { when: "≈ 2030/31", what: "Application attendue des exigences et du passeport numérique aux matelas mis sur le marché de l’UE ; la date légale est fixée par l’acte." },
    ],
    note: "Les dates sont indicatives et peuvent évoluer ; l’acte délégué fixe le calendrier contraignant.",
    priorityTitle: "Les partenaires d’abord",
    priority: [
      "La capacité de production est attribuée dans l’ordre des accords.",
      "Les acheteurs ayant une commande en cours ou un accord-cadre gardent la priorité sur la capacité et les délais lorsque la demande augmente.",
      "Les nouvelles demandes sont planifiées sur la capacité restante.",
    ],
    cta: "Réserver de la capacité",
  },
  "nl-nl": {
    eyebrow: "Ecodesign voor matrassen komt eraan",
    title: "Zeker uw circulaire capaciteit voordat de EU-regels ingaan",
    intro: "Matrassen zijn een prioritaire productgroep onder de Europese Ecodesignverordening voor duurzame producten (ESPR). Eisen aan levensduur, afval en materiaalefficiëntie, plus een digitaal productpaspoort, worden voorbereid. Zodra ze gelden, stijgt de vraag naar recyclebare matrassen in heel Europa tegelijk.",
    steps: [
      { when: "Nu", what: "Producentenverantwoordelijkheid (UPV/EPR) voor matrassen geldt al in markten zoals Frankrijk; inkopers vragen steeds vaker om recyclebare producten met onderbouwde data." },
      { when: "± 2029", what: "Verwachte vaststelling van EU-ecodesigneisen voor matrassen (indicatieve datum in het werkplan 2025–2030 van de Europese Commissie)." },
      { when: "± 2030/31", what: "Eisen en digitaal productpaspoort gaan naar verwachting gelden voor matrassen die op de EU-markt worden gebracht; de wettelijke datum staat in de handeling." },
    ],
    note: "Data zijn indicatief en kunnen wijzigen; de gedelegeerde handeling bepaalt de bindende planning.",
    priorityTitle: "Partners gaan voor",
    priority: [
      "Productiecapaciteit wordt toegewezen op volgorde van afspraak.",
      "Afnemers met een lopende order of raamovereenkomst houden voorrang op capaciteit en levertijden als de vraag stijgt.",
      "Nieuwe aanvragen worden ingepland op de capaciteit die dan nog beschikbaar is.",
    ],
    cta: "Capaciteit reserveren",
  },
};

export function CapacityRunway({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <section aria-labelledby="runway-h" className="container-x py-16 md:py-24">
      <div className="reveal grid gap-10 rounded-[1.75rem] bg-paper p-6 sm:p-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="eyebrow">{c.eyebrow}</p>
          <h2 id="runway-h" className="heading mt-3 text-3xl sm:text-4xl">{c.title}</h2>
          <p className="mt-4 leading-relaxed text-muted">{c.intro}</p>
          <ol className="mt-8 space-y-5 border-l border-sand pl-6">
            {c.steps.map((s) => (
              <li key={s.when} className="relative">
                <span aria-hidden className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-moss" />
                <p className="text-sm font-semibold uppercase tracking-wide text-moss">{s.when}</p>
                <p className="mt-1 text-sm leading-relaxed">{s.what}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-xs text-muted">{c.note}</p>
        </div>
        <div className="flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-8">
          <div>
            <h3 className="heading text-2xl">{c.priorityTitle}</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed">
              {c.priority.map((p) => (
                <li key={p} className="flex gap-3"><span aria-hidden className="mt-0.5 text-moss">✓</span><span>{p}</span></li>
              ))}
            </ul>
          </div>
          <Link href={localePath(locale, routes.rfq)} className="btn btn-primary mt-8 self-start">{c.cta} <span aria-hidden>→</span></Link>
        </div>
      </div>
    </section>
  );
}
