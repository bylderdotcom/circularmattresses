import type { Landing } from "./types";
import { MOQ, PL, RIJKS_MATRASSEN, WEEKS } from "./shared";

/**
 * NL inkoopgids (groep "inkoopgids"): checklist om leveranciers van recyclebare hotelmatrassen en private label te vergelijken.
 * Bewust geen concurrenten bij naam (vergelijkende reclame, juistheid, de-branding). Alleen onze eigen antwoorden.
 * TER TOETSING: de vraagformuleringen zijn advies, geen claims over anderen.
 */
export const guideNl: Landing = {
  key: "guide-nl",
  group: "inkoopgids",
  locale: "nl-nl",
  slug: "inkoopgids-circulaire-matrassen",
  metaTitle: "Inkoopgids: leveranciers van circulaire hotelmatrassen vergelijken",
  metaDescription: "Checklist met tien vragen om leveranciers van recyclebare hotelmatrassen en private label te vergelijken: MOQ, brandtest, demontage, terugname, levertijd en meer.",
  breadcrumb: "Inkoopgids circulaire matrassen",
  linkLabel: "Inkoopgids: leveranciers vergelijken",
  eyebrow: "Inkoopgids",
  h1: "Leveranciers van circulaire matrassen vergelijken: tien vragen die u vooraf stelt",
  lead: "Veel matrassen worden circulair, duurzaam of recyclebaar genoemd. Wat dat in de praktijk betekent, hoort u pas als u de juiste vragen stelt. Deze gids geeft tien vragen voor hotels, vakantieparken, inrichters en merken die private label overwegen, met per vraag waarom hij ertoe doet. Ons eigen antwoord zetten we er steeds naast, zodat u kunt vergelijken.",
  facts: [
    { label: "Voor wie", value: "Hotels, parken, inrichters, merken" },
    { label: "Vragen", value: "10, met toelichting" },
    { label: "Onze MOQ", value: `${MOQ} stuks · private label ${PL}` },
    { label: "Onze levertijd", value: `Doorgaans ca. ${WEEKS} weken` },
  ],
  media: "layers",
  sections: [
    {
      id: "hoe",
      h2: "Hoe u deze gids gebruikt",
      paras: [
        "Stuur de vragen hieronder naar elke leverancier die u overweegt, en vraag om schriftelijke antwoorden met documenten erbij. Een claim zonder document weegt minder zwaar. Leg de antwoorden naast elkaar in de tabel onderaan.",
        "Wij noemen hier geen andere leveranciers. Wat zij antwoorden, hoort u van hen zelf.",
      ],
    },
    {
      id: "materialen",
      h2: "1 tot 4: wat zit erin en gaat het weer uit elkaar?",
      bullets: [
        "1. Welke materialen zitten in de matras, per laag? Vraag een stuklijst. Hoe minder verschillende materialen, hoe eenvoudiger de verwerking aan het einde.",
        "2. Zijn de lagen verlijmd? Permanente lijm maakt scheiden lastig. Vraag hoe de lagen vastzitten en hoe ze loskomen.",
        "3. Zit er PU-schuim in? Zo ja, in welke lagen. Vraag het per uitvoering, niet alleen voor het topmodel.",
        "4. Wat betekent 'circulair' of 'recyclebaar' precies in hun claim? Vraag waarop de claim gebaseerd is en of daar een document bij hoort. Algemene milieuclaims zonder onderbouwing zijn in de EU aan banden gelegd.",
      ],
    },
    {
      id: "gebruik",
      h2: "5 tot 7: werkt hij in uw bedrijf?",
      bullets: [
        "5. Hoe wordt de brandveiligheid aangetoond? Vraag welke norm, of er per order getest wordt en of het testrapport bij de orderdocumenten zit.",
        "6. Hoe houdt u hem schoon? Is de tijk afneembaar, en op welke temperatuur wasbaar?",
        "7. Krijgt u bij nalevering dezelfde matras? Vraag of er per order een technische specificatie wordt vastgelegd.",
      ],
    },
    {
      id: "inkoop",
      h2: "8 tot 10: inkoop, levering en het einde van de levensduur",
      bullets: [
        "8. Wat is de minimale afname, voor het eigen label van de leverancier en voor uw eigen merk? Vraag of die vooraf gepubliceerd is en of een order over meerdere maten verdeeld mag worden.",
        "9. Wat is de levertijd en kan er gefaseerd geleverd worden? Vraag de productietijd, de transporttijd en de leveringsvoorwaarden (Incoterms).",
        "10. Wat gebeurt er aan het einde van de levensduur? Vraag of terugname mogelijk is, onder welke voorwaarden, en hoe dat in het contract komt. In Nederland vallen zakelijke matrassen sinds 1 november 2026 onder de afspraken over inzameling en recycling; zie onze uitleg over [zakelijke matrassen en de nieuwe regels](/nl-nl/zakelijke-matrassen/).",
      ],
    },
    {
      id: "onze-antwoorden",
      h2: "Onze antwoorden op de tien vragen",
      table: {
        caption: "Checklist met de antwoorden van Circular Mattresses",
        headers: ["Vraag", "Ons antwoord"],
        rows: [
          ["1. Materialen per laag", "Stalen pocketveren en polyester; de latexuitvoering heeft daarnaast natuurlatex. Stuklijst per uitvoering bij elke order"],
          ["2. Lijm", "0% permanente lijm: lagen met omkeerbare click-unclick-verbindingen"],
          ["3. PU-schuim", "0% PU-schuim in de uitvoeringen van staal en polyester; de latexuitvoering heeft natuurlatex"],
          ["4. Circulair-claim", "'100% circulair ontwerp' voor staal en polyester; '80% circulair, 20% recyclebaar' voor latex. Onderbouwing in de [technische specificaties](/nl-nl/specifications/)"],
          ["5. Brandveiligheid", "Getest per order volgens de opgegeven norm, bijvoorbeeld EN 597-1 en EN 597-2; rapport bij de orderdocumenten"],
          ["6. Reiniging", "Afritsbare boventijk, wasbaar op 60 °C"],
          ["7. Gelijke naleveringen", "Technische specificatie per order; robotgestuurde assemblage in Nederland"],
          ["8. Minimale afname", `${MOQ} stuks onder ons Loop-label; eigen merk vanaf ${PL} stuks. Meerdere maten per order mogelijk`],
          ["9. Levertijd en levering", `Doorgaans ca. ${WEEKS} weken productie; 1 tot 5 dagen wegtransport in Europa; standaard DAP, gefaseerd mogelijk`],
          ["10. Einde levensduur", "Lagen klikken los in staal en polyester; terugname bespreken we per contract"],
        ],
      },
    },
    {
      id: "verder",
      h2: "Verder lezen",
      bullets: [
        "[Hotelmatrassen voor hotels en projectinrichting](/nl-nl/hotelmatrassen-leverancier/)",
        "[Matrassen voor vakantieparken](/nl-nl/matrassen-vakantiepark/)",
        "[Private label matrassen laten maken](/nl-nl/private-label-matrassen/)",
        "[Logistiek en levervoorwaarden](/nl-nl/logistics/)",
      ],
    },
  ],
  faq: [
    { q: "Waarom noemen jullie geen andere leveranciers?", a: "Wij kunnen alleen voor onze eigen antwoorden instaan. Met deze vragen vergelijkt u zelf, op basis van wat elke leverancier schriftelijk bevestigt." },
    { q: "Welke vraag is het belangrijkst?", a: "Dat hangt af van uw situatie. Voor hotels wegen brandveiligheid en reiniging zwaar, voor merken de minimale afname, en voor iedereen de vraag wat er aan het einde van de levensduur gebeurt." },
    { q: "Wat is de minimale afname bij jullie?", a: `${MOQ} stuks per order onder ons Loop-label en ${PL} stuks per order voor uw eigen merk.` },
    { q: "Mag ik deze checklist gebruiken in een aanbesteding?", a: "Ja. U mag de vragen vrij overnemen in uw eigen uitvraag." },
  ],
  sourcesTitle: "Bron",
  sources: [{ label: "Rijksoverheid: Nieuwe afspraken voor meer recycling van oude matrassen", href: RIJKS_MATRASSEN, note: "nieuwsbericht van 26 oktober 2026" }],
  checked: "2026-12-21",
  checkedLabel: "Regelgeving laatst gecontroleerd op",
  cta: {
    title: "Onze antwoorden op papier",
    body: `Vraag een technische specificatie en offerte aan via [hello@circularmattresses.com](mailto:hello@circularmattresses.com). Vanaf ${MOQ} stuks per order.`,
  },
};
