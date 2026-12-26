import type { Landing } from "./types";
import { MOQ, PL, WEEKS } from "./shared";

/** NL private label landing (groep "private-label"). Doelgroep: Nederlandse/Belgische winkels, webshops, hotelketens. */
export const plNl: Landing = {
  key: "pl-nl",
  group: "private-label",
  locale: "nl-nl",
  slug: "private-label-matrassen",
  metaTitle: `Private label matrassen laten maken in Nederland – MOQ ${PL}`,
  metaDescription: `Matrassen onder uw eigen merk, gemaakt in Nederland: staal en polyester, 0% PU-schuim. Minimale afname ${PL} stuks; testen kan al vanaf ${MOQ} stuks.`,
  breadcrumb: "Private label matrassen",
  linkLabel: "Private label matrassen laten maken",
  eyebrow: "Private label",
  h1: `Private label matrassen laten maken, met een minimale afname die u vooraf kent: ${PL} stuks`,
  lead: `Wie een matras onder eigen merk wil laten maken, hoort bij de meeste fabrikanten pas na een paar gesprekken wat de minimale afname is. Bij ons staat die gewoon op de site: ${PL} stuks per order voor uw eigen merk, en ${MOQ} stuks als u eerst onder ons Loop-label wilt testen. De matras heeft een kern van stalen pocketveren en polyester, zonder PU-schuim en zonder permanente lijm, en wordt gemaakt in Nederland.`,
  facts: [
    { label: "Eigen merk", value: `Vanaf ${PL} stuks per order` },
    { label: "Testen onder Loop-label", value: `Vanaf ${MOQ} stuks` },
    { label: "Productietijd", value: `Doorgaans ca. ${WEEKS} weken` },
    { label: "Herkomst", value: "Geproduceerd in Nederland" },
  ],
  media: "ticking",
  sectionMedia: { productie: "factory" },
  sections: [
    {
      id: "trap",
      h2: `Van ${MOQ} naar ${PL} stuks: zo bouwt u op`,
      paras: [
        `Veel merken willen een nieuwe matras eerst in de markt testen voordat ze een eigen lijn laten maken. Daarom kunt u beginnen met ${MOQ} stuks onder ons Loop-label, bijvoorbeeld voor een proef in één winkel, een webshop-test of een pilotlocatie. Werkt het, dan stapt u over op uw eigen merk vanaf ${PL} stuks per order, op dezelfde constructie.`,
        "De volledige verdeling per volume staat in de tabel hieronder.",
      ],
    },
    {
      id: "aanpassen",
      h2: "Wat u onder eigen merk bepaalt",
      bullets: [
        "Tijkstof, kleur en quiltpatroon, op polyesterbasis",
        "Merklabels, verplichte etiketten, hangtags en modelnamen",
        "Stevigheidsprofielen en zonering van de veren",
        "Maten per land of regio, plus maatwerk binnen de technische grenzen",
        "Verpakking met uw merk",
        "Brandveiligheidsnorm per afzetmarkt, getest per order",
      ],
      paras: ["Het product wordt volledig ongebrand geleverd. Uw klanten zien alleen uw merk."],
    },
    {
      id: "productie",
      h2: "Gemaakt in Nederland, dicht bij uw winkels",
      paras: [
        "Elke matras wordt in Nederland geproduceerd op een robotgestuurde assemblagelijn. Elke laag wordt telkens op dezelfde manier geplaatst en vastgeklikt, zodat de laatste matras van een order gelijk is aan de eerste.",
        "Voor Nederlandse en Belgische klanten betekent dat korte lijnen en wegtransport van 1 tot 5 dagen. Een certificaat van oorsprong is per order beschikbaar. Controleer vóór het drukken van uw verpakking de regels voor herkomstvermelding in uw afzetmarkten.",
      ],
    },
    {
      id: "verloop",
      h2: "Zo verloopt een private label-traject",
      bullets: [
        "1. U stuurt volume, markt, brandnorm, maten en gewenst comfort",
        "2. Wij maken een technische specificatie en offerte",
        "3. Prototypes met uw tijk en labels",
        "4. Goedkeuring en brandtest voor uw markt",
        "5. Serieproductie en levering in afgesproken afroepen",
      ],
    },
    {
      id: "verhaal",
      h2: "Een verhaal dat u kunt vertellen",
      paras: [
        "De matras gaat aan het einde van zijn leven weer uit elkaar: de lagen klikken los en scheiden in staal en polyester. Zo kunt u uw klanten een matras aanbieden zonder PU-schuim en zonder permanente lijm, met een opbouw die u kunt laten zien.",
        "Voor de feiten achter die claims, zoals materialen en lagen per uitvoering, zie de [technische specificaties](/nl-nl/specifications/). Meer over het programma zelf leest u op de pagina [private label-programma](/nl-nl/private-label/).",
      ],
    },
  ],
  tiersAfter: "trap",
  faq: [
    { q: "Wat is de minimale afname voor private label?", a: `${PL} stuks per order voor uw eigen merk, labels en verpakking. De order mag over meerdere maten binnen één constructie verdeeld worden.` },
    { q: "Kan ik kleiner beginnen?", a: `Ja. Vanaf ${MOQ} stuks leveren we dezelfde uitvoering onder ons Loop-label.` },
    { q: "Zien mijn klanten jullie merk?", a: "Nee. Wij leveren volledig ongebrand en afgewerkt met uw merk." },
    { q: "Kan ik eerst samples krijgen?", a: "Ja. Prototypes in uw configuratie horen bij het traject, vóór de serieproductie." },
    { q: "Hoe lang duurt de productie?", a: `Doorgaans ca. ${WEEKS} weken na orderbevestiging en goedkeuring van de specificatie, afhankelijk van het seizoen.` },
  ],
  cta: {
    title: "Uw eigen matraslijn bespreken",
    body: `Stuur uw volume, markt en gewenste maten naar [hello@circularmattresses.com](mailto:hello@circularmattresses.com). U krijgt een technische specificatie en een offerte. Private label vanaf ${PL} stuks.`,
  },
};
