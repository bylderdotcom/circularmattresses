import { SPECS } from "@/lib/specs";
import type { Landing } from "./types";

const RIJKS = "https://www.rijksoverheid.nl/actueel/nieuws/2026/10/26/nieuwe-afspraken-voor-meer-recycling-van-oude-matrassen";
const MOQ = SPECS.moq;
const PL = SPECS.privateLabelMoq;
const WEEKS = SPECS.leadTimeWeeks;

/**
 * NL hub: zakelijke matrassen + de matrasregels per 1 november 2026.
 * Regelgeving gecontroleerd op 21-12-2026 tegen het Rijksoverheid-nieuwsbericht van 26-10-2026 (RIJKS).
 * Bewust NIET op deze pagina: of Lunesta zelf bijdrageplichtig is, tarieven, DPP-data, CSRD.
 * TER TOETSING (nieuwe formuleringen): "ontworpen voor recycling", de uitleg in "wat-betekent-het",
 * en de afbakening voor zorg in "voor-wie".
 */
export const nlZakelijkeMatrassen: Landing = {
  key: "nl-zakelijke-matrassen",
  locale: "nl-nl",
  slug: "zakelijke-matrassen",
  metaTitle: "Zakelijke matrassen en de matrasregels per 1 november 2026",
  metaDescription: `Sinds 1 november 2026 vallen zakelijke matrassen onder de matrasregels. Demonteerbare matras van staal en polyester voor hotels en parken, vanaf ${MOQ} stuks.`,
  breadcrumb: "Zakelijke matrassen",
  linkLabel: "Zakelijke matrassen en de regels per 1 november 2026",
  eyebrow: "Zakelijke matrassen",
  h1: "Zakelijke matrassen: demonteerbaar, zonder PU-schuim en ontworpen voor recycling",
  lead: `Sinds 1 november 2026 vallen ook matrassen uit hotels, ziekenhuizen en vakantieparken onder de Nederlandse afspraken over inzameling en recycling. Wij leveren zakelijke matrassen van stalen pocketveren en polyester, zonder PU-schuim en zonder permanente lijm. Aan het einde van hun leven klikken de lagen weer los en scheidt u staal van polyester. Vanaf ${MOQ} stuks per order, geproduceerd in Nederland.`,
  facts: [
    { label: "Minimale bestelling", value: `${MOQ} stuks (private label ${PL})` },
    { label: "Productietijd", value: `Doorgaans ca. ${WEEKS} weken` },
    { label: "Materialen", value: "Staal + polyester, 0% PU-schuim" },
    { label: "Brandveiligheid", value: "EN 597-1/-2, getest per order" },
  ],
  media: "bedroomDetail",
  sectionMedia: { opbouw: "layers" },
  sections: [
    {
      id: "wat-verandert",
      h2: "Wat verandert er per 1 november 2026?",
      paras: [
        `Nederland heeft sinds 2022 verplichte afspraken over de inzameling en recycling van oude matrassen. Tot nu toe golden die alleen voor matrassen van consumenten. Met een nieuw besluit van de minister van Klimaat en Groene Groei vallen [vanaf 1 november 2026 ook zakelijke matrassen](${RIJKS}) onder deze afspraken. De Rijksoverheid noemt als voorbeeld matrassen uit hotels, ziekenhuizen en vakantieparken.`,
        "Volgens hetzelfde bericht van de Rijksoverheid (26 oktober 2026) zijn dit de hoofdlijnen:",
      ],
      bullets: [
        "Bedrijven die matrassen op de Nederlandse markt brengen, betalen voor elke matras een bijdrage aan Stichting Matras Recycling Nederland (MRN). Ook kleinere producenten die eerder waren vrijgesteld, betalen nu mee.",
        "De afspraken gelden voor de hele branche, tot en met 31 oktober 2031.",
        "Inzameling: in 2025 werd 63% van de matrassen ingezameld voor recycling. In 2028 moet dat minimaal 75% zijn; voor 2030 is het streven 80%.",
        "Materialen: vanaf 2028 moet minimaal 80% van de materialen beschikbaar komen voor toepassing in nieuwe producten. Het streven voor 2030 is 85%.",
        "Inzamelpunten: de branche wil het aantal uitbreiden van 386 naar minimaal 700.",
      ],
    },
    {
      id: "wat-betekent-het",
      h2: "Wat betekent dit voor u als inkoper?",
      paras: [
        "De bijdrage wordt betaald door het bedrijf dat de matras op de Nederlandse markt brengt. Koopt u in bij een leverancier, dan is dat in de regel niet uw hotel, park of instelling zelf. Importeert u matrassen zelf, of twijfelt u wie in uw keten bijdrageplichtig is? Dan kan Stichting Matras Recycling Nederland u dat vertellen. Wij noemen op deze pagina bewust geen bedragen.",
        "Wat wel verandert: uw afgedankte matrassen horen nu bij hetzelfde landelijke inzamel- en recyclingsysteem als die van consumenten, en dat systeem moet de komende jaren meer materiaal terugbrengen in nieuwe producten. Hoe makkelijker een matras uit elkaar gaat, hoe beter hij in dat systeem past.",
        "Vraag een leverancier daarom niet alleen naar comfort en brandveiligheid, maar ook naar de opbouw. Welke materialen zitten erin? Zijn de lagen verlijmd? En hoe gaan ze aan het einde van de levensduur weer uit elkaar?",
      ],
    },
    {
      id: "opbouw",
      h2: "Hoe onze matrassen uit elkaar gaan",
      paras: [
        "De basis van elke uitvoering is een gezoneerde kern van stalen pocketveren. Daarboven liggen comfortlagen van polyester. De lagen zijn niet verlijmd maar met omkeerbare click-unclick-verbindingen aan elkaar bevestigd: 0% PU-schuim en 0% permanente lijm in de uitvoeringen van staal en polyester.",
        "Aan het einde van de levensduur klikken de lagen los en scheidt u twee stromen: staal en polyester. De uitvoering met natuurlatex voegt een derde materiaal toe; die noemen wij daarom 80% circulair en 20% recyclebaar, niet 100%.",
        "De afritsbare boventijk is wasbaar op 60 °C. Zo verlengt u de gebruiksduur zonder de hele matras te vervangen. Alle maten, lagen en materialen per uitvoering staan bij de [technische specificaties](/nl-nl/specifications/).",
      ],
    },
    {
      id: "voor-wie",
      h2: "Voor hotels, vakantieparken en zorg",
      bullets: [
        "Hotels en serviced apartments: afritsbare, wasbare tijk, brandveiligheid getest volgens de norm voor projectgebruik en gefaseerde levering bij renovaties. Meer over [hotels en projectinrichting](/nl-nl/industries/hospitality/).",
        `Vakantieparken: bestel vanaf ${MOQ} stuks per order, dus per park, per fase of per type accommodatie. Bij elke nalevering bouwen wij volgens dezelfde goedgekeurde specificatie.`,
        "Zorginstellingen: de Loop-range is geen medisch hulpmiddel. Voor drukverlagende of vloeistofdichte matrassen bent u beter af bij een zorgspecialist. Voor kamers waar een goede pocketveringmatras volstaat, bespreken we graag wat past.",
        `Projectinrichters en inkooporganisaties: één technische specificatie per order, met materiaalgegevens en brandtestrapport. Eigen merk mogelijk vanaf ${PL} stuks via ons [private label-programma](/nl-nl/private-label/).`,
      ],
    },
    {
      id: "voorwaarden",
      h2: "Zakelijke voorwaarden in één oogopslag",
      table: {
        caption: "Zakelijke voorwaarden voor zakelijke matrassen",
        headers: ["Onderwerp", "Wat wij bieden"],
        rows: [
          ["Minimale bestelling", `${MOQ} stuks per order onder ons Loop-label`],
          ["Eigen merk", `Private label vanaf ${PL} stuks per order`],
          ["Productietijd", `Doorgaans ca. ${WEEKS} weken na orderbevestiging, afhankelijk van het seizoen`],
          ["Levering", "Standaard DAP binnen Europa; FCA of CIP op aanvraag; gefaseerd leveren binnen één order kan. Zie [logistiek](/nl-nl/logistics/)"],
          ["Brandveiligheid", "Getest per order volgens de norm die u opgeeft, bijvoorbeeld EN 597-1 en EN 597-2"],
          ["Tijk", "Afritsbaar, wasbaar op 60 °C"],
          ["Terugname", "Terugname aan het einde van de levensduur bespreken we per contract"],
          ["Herkomst", "Geproduceerd in Nederland op een robotgestuurde lijn; certificaat van oorsprong op aanvraag"],
          ["Verkoop", "Uitsluitend zakelijk, niet aan consumenten"],
        ],
      },
    },
    {
      id: "wat-wij-niet-beweren",
      h2: "Wat wij niet beweren",
      bullets: [
        "Wij noemen geen bijdragen of tarieven onder de Nederlandse regeling. Die vraagt u na bij Stichting Matras Recycling Nederland.",
        "Er zijn nog geen Europese ecodesign-eisen voor matrassen vastgesteld. Wat er wel bekend is, staat in onze [gids over ESPR en het digitaal productpaspoort](/nl-nl/eu-espr-compliance/).",
        "Een demonteerbare opbouw maakt scheiden eenvoudiger. Wat er daarna met staal en polyester gebeurt, hangt af van de inzamel- en recyclingketen.",
      ],
    },
    {
      id: "aanvragen",
      h2: "Zo vraagt u een offerte aan",
      paras: ["Stuur ons een korte mail of WhatsApp met deze gegevens. U krijgt een technische specificatie en een offerte terug."],
      bullets: [
        "Organisatie en locatie(s)",
        `Aantal per maat (minimaal ${MOQ} stuks per order)`,
        "Uitvoering of gewenst ligcomfort",
        "Vereiste brandveiligheidsnorm",
        "Gewenste leverdatum en of u gefaseerd wilt leveren",
        `Ons Loop-label of uw eigen merk (vanaf ${PL} stuks)`,
      ],
    },
  ],
  rangeAfter: "opbouw",
  faq: [
    { q: "Vallen hotelmatrassen sinds 1 november 2026 onder de Nederlandse matrasregels?", a: "Ja. Volgens de Rijksoverheid vallen vanaf 1 november 2026 ook zakelijke matrassen onder de afspraken over inzameling en recycling, zoals matrassen uit hotels, ziekenhuizen en vakantieparken. De afspraken gelden tot en met 31 oktober 2031." },
    { q: "Moet ik als hotel of vakantiepark zelf een bijdrage betalen?", a: "De bijdrage wordt betaald door bedrijven die matrassen op de Nederlandse markt brengen. Of dat in uw situatie op u van toepassing is, bijvoorbeeld als u zelf importeert, kan Stichting Matras Recycling Nederland u vertellen." },
    { q: "Wat is de minimale bestelling?", a: `${MOQ} stuks per order onder ons Loop-label. Uw eigen merk, labels en verpakking zijn mogelijk vanaf ${PL} stuks per order.` },
    { q: "Hoe lang is de levertijd?", a: `De productietijd is doorgaans ca. ${WEEKS} weken na orderbevestiging en verschilt per seizoen. Wegtransport binnen Europa duurt daarna 1 tot 5 dagen. De bevestigde datum staat in de offerte.` },
    { q: "Aan welke brandveiligheidsnorm voldoen de matrassen?", a: "Wij testen per order volgens de norm die u opgeeft, bijvoorbeeld EN 597-1 en EN 597-2. Het testrapport hoort bij de orderdocumenten." },
    { q: "Zijn de matrassen lijmvrij?", a: "Ze bevatten 0% permanente lijm. De lagen zijn verbonden met omkeerbare click-unclick-verbindingen, zodat ze aan het einde van de levensduur weer losgaan." },
    { q: "Nemen jullie oude matrassen terug?", a: "Terugname aan het einde van de levensduur bespreken we per contract." },
  ],
  sourcesTitle: "Bron",
  sources: [
    { label: "Rijksoverheid: Nieuwe afspraken voor meer recycling van oude matrassen", href: RIJKS, note: "nieuwsbericht van 26 oktober 2026" },
  ],
  checked: "2026-12-21",
  checkedLabel: "Regelgeving laatst gecontroleerd op",
  cta: {
    title: "Matrassen nodig voor uw hotel, park of instelling?",
    body: `Stuur uw aantallen, maten en brandnorm naar [hello@circularmattresses.com](mailto:hello@circularmattresses.com). U krijgt een technische specificatie en een offerte. Vanaf ${MOQ} stuks per order.`,
  },
};
