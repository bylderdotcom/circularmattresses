import type { Landing } from "./types";
import { MOQ, PL, RIJKS_MATRASSEN, WEEKS } from "./shared";

/**
 * NL: hotelmatrassen leverancier (hotels, serviced apartments, projectinrichting).
 * Gericht op de inkoopchecklist van een hotel; overlapt bewust niet met /industries/hospitality/.
 * TER TOETSING: geen nieuwe productclaims; advies over planning is een rekenvoorbeeld op basis van de levertijd.
 */
export const nlHotelmatrassen: Landing = {
  key: "nl-hotelmatrassen",
  locale: "nl-nl",
  slug: "hotelmatrassen-leverancier",
  metaTitle: `Hotelmatrassen leverancier: demonteerbaar, vanaf ${MOQ} stuks`,
  metaDescription: `Hotelmatrassen van stalen pocketveren en polyester voor hotels en projectinrichters. Wasbare tijk, brandtest per order, gefaseerd leveren. Vanaf ${MOQ} stuks.`,
  breadcrumb: "Hotelmatrassen",
  linkLabel: "Hotelmatrassen voor hotels en projectinrichting",
  eyebrow: "Hotelmatrassen",
  h1: "Hotelmatrassen voor hotels en projectinrichters, vanaf 20 stuks",
  lead: `Een hotelmatras moet veilig, hygiënisch en elke keer hetzelfde zijn, ook bij de vijfde nalevering. Wij leveren hotelmatrassen met een kern van stalen pocketveren en comfortlagen van polyester, zonder PU-schuim en zonder permanente lijm. Met een afritsbare tijk die op 60 °C wasbaar is, een brandtest per order en levering in fases. Vanaf ${MOQ} stuks per order.`,
  facts: [
    { label: "Minimale bestelling", value: `${MOQ} stuks per order` },
    { label: "Eigen merk hotelketen", value: `Vanaf ${PL} stuks` },
    { label: "Tijk", value: "Afritsbaar, wasbaar op 60 °C" },
    { label: "Levering", value: "In fases, per locatie of datum" },
  ],
  media: "heroBedroom",
  sectionMedia: { checklist: "ticking" },
  sections: [
    {
      id: "checklist",
      h2: "Vijf vragen die elke hotelinkoper stelt",
      paras: ["Hieronder staan de vragen die bij een hotelmatras het meest tellen, met ons antwoord erbij."],
      bullets: [
        "Is hij brandveilig getest? Wij testen per order volgens de norm die u opgeeft, bijvoorbeeld EN 597-1 en EN 597-2. Het testrapport hoort bij de orderdocumenten.",
        "Hoe houden we hem schoon? De boventijk rits je eraf en is wasbaar op 60 °C. Zo kunt u de tijk reinigen of wisselen zonder de matras te vervangen.",
        "Krijgen we bij nalevering dezelfde matras? Elke matras wordt gebouwd volgens uw goedgekeurde technische specificatie, op een robotgestuurde lijn die elke laag op dezelfde manier plaatst.",
        "Kan het in fases, kamer voor kamer? Ja. Binnen één order leveren we gefaseerd, per locatie of per datum.",
        "Wat doen we ermee als hij op is? De lagen klikken los en scheiden in staal en polyester. Terugname aan het einde van de levensduur bespreken we per contract.",
      ],
    },
    {
      id: "maten",
      h2: "Maten en bedconfiguraties",
      paras: [
        "Alle uitvoeringen zijn er in breedtes van 70 tot 200 cm en lengtes van 190 tot 220 cm. Een tweepersoonsbed voert u uit als één matras tot 200 cm breed, of als twee losse matrassen die u per kamer kunt combineren of scheiden.",
        "Binnen één order kunt u meerdere maten in dezelfde constructie combineren. Zo bestelt u voor een hotel met verschillende kamertypes in één keer, met één specificatie.",
      ],
    },
    {
      id: "planning",
      h2: "Plannen rond een renovatie",
      paras: [
        `De productietijd is doorgaans ca. ${WEEKS} weken na orderbevestiging, afhankelijk van het seizoen. Wegtransport binnen Europa duurt daarna 1 tot 5 dagen.`,
        `Rekenvoorbeeld: gaat een verdieping op 1 april uit de verhuur, dan legt u de order rond eind januari vast. Bij een renovatie in meerdere fases spreken we de afroepen vooraf af; het minimum van ${MOQ} stuks geldt per order of raamovereenkomst, zoals vastgelegd in de offerte.`,
        "Meer over vervoer, Incoterms en documenten staat op onze pagina [logistiek](/nl-nl/logistics/).",
      ],
    },
    {
      id: "rechtstreeks",
      h2: "Groothandel, inrichter of rechtstreeks",
      paras: [
        "Wij verkopen uitsluitend zakelijk: rechtstreeks aan hotels en hotelgroepen, en aan projectinrichters en inkooporganisaties die matrassen in hun inrichtingspakket opnemen. Niet aan consumenten.",
        `Onder de ${PL} stuks dragen de matrassen ons Loop-label. Wil uw hotelketen een eigen naam op de matras, dan kan dat vanaf ${PL} stuks per order via ons [private label-programma](/nl-nl/private-label/).`,
      ],
    },
    {
      id: "documenten",
      h2: "Wat u bij elke order krijgt",
      table: {
        caption: "Documenten en gegevens bij een hotelorder",
        headers: ["Document of gegeven", "Toelichting"],
        rows: [
          ["Technische specificatie", "Constructie, maten, comfort en toleranties, vastgelegd per order"],
          ["Brandtestrapport", "Volgens de norm die u per order opgeeft"],
          ["Materiaalgegevens", "Stuklijst van de gebruikte materialen per uitvoering"],
          ["Certificaat van oorsprong", "Geproduceerd in Nederland; op aanvraag"],
          ["Vervoersdocumenten", "Factuur, paklijst en CMR of cognossement"],
        ],
      },
    },
    {
      id: "regels",
      h2: "Hotelmatrassen en de regels sinds 1 november 2026",
      paras: [
        `Sinds 1 november 2026 vallen [zakelijke matrassen, waaronder die uit hotels](${RIJKS_MATRASSEN}), onder de Nederlandse afspraken over inzameling en recycling. Wat dat voor u als inkoper betekent, leggen we uit op onze pagina over [zakelijke matrassen en de nieuwe regels](/nl-nl/zakelijke-matrassen/).`,
      ],
    },
    {
      id: "aanvragen",
      h2: "Offerte voor uw hotel",
      paras: ["Met deze gegevens kunnen we direct een specificatie en offerte maken:"],
      bullets: [
        "Aantal kamers per type en het aantal matrassen per maat",
        "Gewenst ligcomfort, of de uitvoering die u wilt testen",
        "Vereiste brandveiligheidsnorm",
        "Opleverdata per fase of per locatie",
        `Ons Loop-label of de naam van uw keten (vanaf ${PL} stuks)`,
      ],
    },
  ],
  rangeAfter: "maten",
  faq: [
    { q: "Vanaf hoeveel hotelmatrassen kan ik bestellen?", a: `Vanaf ${MOQ} stuks per order onder ons Loop-label. Een eigen naam van uw keten op de matras kan vanaf ${PL} stuks per order.` },
    { q: "Kan ik verschillende maten in één order bestellen?", a: "Ja. Een order kan meerdere maten binnen dezelfde constructie combineren. De verdeling leggen we vast in de offerte." },
    { q: "Aan welke brandnorm voldoen jullie hotelmatrassen?", a: "Wij testen per order volgens de norm die u opgeeft, bijvoorbeeld EN 597-1 en EN 597-2. Het testrapport hoort bij de orderdocumenten." },
    { q: "Hoe reinig ik de matras tussen gasten?", a: "De boventijk is afritsbaar en wasbaar op 60 °C." },
    { q: "Kunnen jullie gefaseerd leveren tijdens een renovatie?", a: "Ja. Binnen één order leveren we per locatie of per datum. Bij grotere programma's werken we met vooraf afgesproken afroepen." },
    { q: "Verkopen jullie ook aan particulieren?", a: "Nee. Wij leveren uitsluitend zakelijk." },
  ],
  sourcesTitle: "Bron",
  sources: [{ label: "Rijksoverheid: Nieuwe afspraken voor meer recycling van oude matrassen", href: RIJKS_MATRASSEN, note: "nieuwsbericht van 26 oktober 2026" }],
  checked: "2026-12-21",
  checkedLabel: "Regelgeving laatst gecontroleerd op",
  cta: {
    title: "Hotelmatrassen aanvragen",
    body: `Stuur uw kamertypes, maten en brandnorm naar [hello@circularmattresses.com](mailto:hello@circularmattresses.com). U krijgt een technische specificatie en een offerte. Vanaf ${MOQ} stuks per order.`,
  },
};
