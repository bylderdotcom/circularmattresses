import type { Landing } from "./types";
import { MOQ, PL, WEEKS } from "./shared";

/**
 * NL: matrassen voor huisvesting van arbeidsmigranten (huisvesters, uitzendbureaus, corporaties).
 * Let op: vraag en aanbod in dit segment zijn niet onderzocht (aanname); geen marktcijfers of keurmerk-claims (SNF) op de pagina.
 * TER TOETSING: past de prijsstelling bij dit segment? (advies onderzoek: eerst bij 2-3 inkopers toetsen).
 */
export const nlArbeidsmigranten: Landing = {
  key: "nl-arbeidsmigranten",
  locale: "nl-nl",
  slug: "matrassen-arbeidsmigranten",
  metaTitle: "Matrassen voor huisvesting van arbeidsmigranten",
  metaDescription: `Matrassen voor huisvesters en uitzendbureaus: afritsbare tijk wasbaar op 60 °C, één specificatie voor alle locaties, levering per locatie. Vanaf ${MOQ} stuks.`,
  breadcrumb: "Matrassen arbeidsmigranten",
  linkLabel: "Matrassen voor huisvesting van arbeidsmigranten",
  eyebrow: "Huisvesting arbeidsmigranten",
  h1: "Matrassen voor huisvesting van arbeidsmigranten",
  lead: `In huisvesting voor arbeidsmigranten wisselen bewoners vaak en tellen hygiëne en eenvoud. Wij leveren matrassen met een afritsbare tijk die op 60 °C wasbaar is, gebouwd volgens één specificatie voor al uw locaties. Kern van stalen pocketveren, comfortlagen van polyester, geen PU-schuim. Vanaf ${MOQ} stuks per order, geleverd per locatie.`,
  facts: [
    { label: "Minimale bestelling", value: `${MOQ} stuks per order` },
    { label: "Tijk", value: "Afritsbaar, wasbaar op 60 °C" },
    { label: "Levering", value: "Per locatie of per datum" },
    { label: "Productietijd", value: `Doorgaans ca. ${WEEKS} weken` },
  ],
  media: "materials",
  sections: [
    {
      id: "wisselende-bewoners",
      h2: "Bij elke nieuwe bewoner een schone matras",
      paras: [
        "Bij een wisseling haalt u de boventijk eraf en wast u hem op 60 °C. De matras zelf hoeft niet weg.",
        "De kern van stalen pocketveren en de lagen van open gebreid polyester bevatten geen gesloten schuimlagen.",
      ],
    },
    {
      id: "een-specificatie",
      h2: "Eén matras voor al uw locaties",
      paras: [
        "Huisvesters met meerdere panden willen overal hetzelfde: dezelfde maat, dezelfde stevigheid, dezelfde tijk. Elke matras bouwen wij volgens uw goedgekeurde technische specificatie op een robotgestuurde lijn, ook bij latere naleveringen.",
        "Binnen één order leveren we per locatie of per datum, zodat een nieuw pand op tijd ingericht is zonder dat u alles in één keer hoeft op te slaan.",
      ],
      bullets: [
        "Breedtes van 70 tot 200 cm, lengtes van 190 tot 220 cm",
        "Meerdere maten in één order, binnen dezelfde constructie",
        `Levering op locatie: standaard DAP binnen Europa. Meer op onze pagina [logistiek](/nl-nl/logistics/)`,
      ],
    },
    {
      id: "uit-elkaar",
      h2: "Matrassen die weer uit elkaar gaan",
      paras: [
        "De lagen zijn niet verlijmd maar met omkeerbare click-unclick-verbindingen bevestigd. Aan het einde van de levensduur scheidt u ze in staal en polyester. Terugname aan het einde van de levensduur bespreken we per contract.",
        "Sinds 1 november 2026 vallen zakelijke matrassen onder de Nederlandse afspraken over inzameling en recycling. Meer daarover op onze pagina over [zakelijke matrassen en de nieuwe regels](/nl-nl/zakelijke-matrassen/).",
      ],
    },
    {
      id: "voor-wie",
      h2: "Voor wie wij leveren",
      bullets: [
        "Huisvesters en exploitanten van logiesgebouwen",
        "Uitzendbureaus die zelf huisvesting regelen",
        "Woningcorporaties en gemeenten met tijdelijke huisvesting",
        "Projectinrichters die panden opleveren",
      ],
    },
    {
      id: "aanvragen",
      h2: "Offerte aanvragen",
      paras: ["Laat ons weten:"],
      bullets: [
        "Aantal bedden per locatie en de bedmaten",
        "Gewenste leverdata per locatie",
        "Vereiste brandveiligheidsnorm",
        `Of u een eigen naam op de matras wilt (vanaf ${PL} stuks)`,
      ],
    },
  ],
  rangeAfter: "een-specificatie",
  faq: [
    { q: "Vanaf hoeveel matrassen kan ik bestellen?", a: `Vanaf ${MOQ} stuks per order. De order mag over meerdere maten en locaties verdeeld worden.` },
    { q: "Hoe houd ik de matrassen hygiënisch bij wisselende bewoners?", a: "De boventijk is afritsbaar en wasbaar op 60 °C, zodat u hem bij elke wisseling kunt reinigen." },
    { q: "Kunnen jullie per pand leveren?", a: "Ja. Binnen één order leveren we per locatie of per datum." },
    { q: "Hoe snel kunnen jullie leveren?", a: `De productietijd is doorgaans ca. ${WEEKS} weken na orderbevestiging, daarna 1 tot 5 dagen transport binnen Europa.` },
    { q: "Verkopen jullie ook losse matrassen?", a: `Nee. Wij leveren uitsluitend zakelijk, vanaf ${MOQ} stuks per order.` },
  ],
  cta: {
    title: "Matrassen voor uw locaties",
    body: `Stuur het aantal bedden per locatie en de gewenste leverdata naar [hello@circularmattresses.com](mailto:hello@circularmattresses.com). Vanaf ${MOQ} stuks per order.`,
  },
};
