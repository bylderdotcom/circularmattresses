import type { Landing } from "./types";
import { HEIGHT_RANGE, MOQ, PL, RIJKS_MATRASSEN, WEEKS } from "./shared";

/**
 * NL: matrassen voor vakantieparken, campings en glamping.
 * Let op: dat het aanbod voor dit segment dun is, is een aanname uit het onderzoek (niet gezocht).
 * TER TOETSING: het rekenvoorbeeld voor seizoensplanning en de opmerking over stapelbedden.
 */
export const nlVakantiepark: Landing = {
  key: "nl-vakantiepark",
  locale: "nl-nl",
  slug: "matrassen-vakantiepark",
  metaTitle: "Matrassen voor vakantieparken en campings, vanaf 20 stuks",
  metaDescription: `Matrassen voor chalets, lodges en glamping: staal en polyester, afritsbare wasbare tijk, dezelfde specificatie bij elke nalevering. Vanaf ${MOQ} stuks per order.`,
  breadcrumb: "Matrassen vakantiepark",
  linkLabel: "Matrassen voor vakantieparken en campings",
  eyebrow: "Vakantieparken en campings",
  h1: "Matrassen voor vakantieparken: per park, per fase, vanaf 20 stuks",
  lead: `Een vakantiepark vervangt matrassen zelden in één keer. Het gaat per type accommodatie, per fase of per eigenaar, en altijd vóór het seizoen. Wij leveren matrassen van stalen pocketveren en polyester, met een afritsbare tijk die op 60 °C wasbaar is, vanaf ${MOQ} stuks per order. Bij elke nalevering krijgt u dezelfde specificatie.`,
  facts: [
    { label: "Minimale bestelling", value: `${MOQ} stuks per order` },
    { label: "Productietijd", value: `Doorgaans ca. ${WEEKS} weken` },
    { label: "Maten", value: "Breedte 70–200 cm, lengte 190–220 cm" },
    { label: "Tijk", value: "Afritsbaar, wasbaar op 60 °C" },
  ],
  media: "bedroomDetail",
  sectionMedia: { ventilatie: "materials" },
  sections: [
    {
      id: "seizoen",
      h2: "Bestellen vóór het seizoen",
      paras: [
        `De productietijd is doorgaans ca. ${WEEKS} weken na orderbevestiging en verschilt per seizoen. Daarna duurt wegtransport binnen Europa 1 tot 5 dagen.`,
        "Rekenvoorbeeld: wilt u de matrassen half maart in de accommodaties hebben, leg de order dan uiterlijk half januari vast. Vervangt u in de winter in fases? Dan leveren we binnen één order per fase of per datum.",
      ],
    },
    {
      id: "accommodaties",
      h2: "Eén order voor verschillende accommodaties",
      paras: [
        "Chalets, lodges, safaritenten en boerderijkamers hebben vaak andere bedmaten. Binnen één order combineert u meerdere maten in dezelfde constructie, zodat u per park met één specificatie werkt.",
        "Werkt u met recreatiewoningen van particuliere eigenaren? Dan kan het park in één order inkopen en per adres of per datum laten leveren.",
      ],
      bullets: [
        "Breedtes van 70 tot 200 cm, lengtes van 190 tot 220 cm",
        `Matrashoogte ${HEIGHT_RANGE} cm, afhankelijk van de uitvoering. Bij stapelbedden: controleer de maximale matrasdikte die de fabrikant van het bed opgeeft.`,
        "Eén goedgekeurde specificatie voor alle naleveringen",
      ],
    },
    {
      id: "ventilatie",
      h2: "Open opbouw en een wasbare tijk",
      paras: [
        "De kern bestaat uit stalen pocketveren met open ruimte ertussen; de comfortlagen zijn van open gebreid 3D-polyester. Er zitten geen gesloten schuimlagen in de uitvoeringen van staal en polyester.",
        "Tussen gasten of na het seizoen rits je de boventijk eraf en was je hem op 60 °C. De matras zelf blijft liggen.",
      ],
    },
    {
      id: "uit-elkaar",
      h2: "Aan het einde: los te klikken",
      paras: [
        "De lagen zijn niet verlijmd maar met omkeerbare click-unclick-verbindingen bevestigd: 0% permanente lijm. Aan het einde van de levensduur klikken ze los in staal en polyester. Terugname bespreken we per contract.",
        `Vakantieparken worden door de Rijksoverheid met name genoemd: sinds 1 november 2026 vallen [zakelijke matrassen, ook die uit vakantieparken](${RIJKS_MATRASSEN}), onder de Nederlandse afspraken over inzameling en recycling. Wat dat betekent, leest u op onze pagina over [zakelijke matrassen en de nieuwe regels](/nl-nl/zakelijke-matrassen/).`,
      ],
    },
    {
      id: "aanvragen",
      h2: "Offerte voor uw park",
      paras: ["Stuur ons een overzicht met:"],
      bullets: [
        "Aantal accommodaties per type, met bedmaten en aantal bedden",
        "Gewenste leverdatum per fase of per adres",
        "Vereiste brandveiligheidsnorm",
        `Ons Loop-label of uw eigen parknaam (vanaf ${PL} stuks)`,
      ],
    },
  ],
  rangeAfter: "accommodaties",
  faq: [
    { q: "Wat is de minimale bestelling voor een vakantiepark?", a: `${MOQ} stuks per order, ook als die over meerdere maten verdeeld zijn. Uw eigen naam op de matras kan vanaf ${PL} stuks.` },
    { q: "Hoe ver vooruit moet ik bestellen voor het seizoen?", a: `Reken op doorgaans ca. ${WEEKS} weken productie plus 1 tot 5 dagen transport binnen Europa. De bevestigde datum staat in de offerte.` },
    { q: "Kunnen jullie per accommodatie of per adres leveren?", a: "Ja. Binnen één order leveren we gefaseerd, per adres of per datum." },
    { q: "Passen de matrassen in stapelbedden?", a: `De uitvoeringen zijn ${HEIGHT_RANGE} cm hoog. Controleer bij stapelbedden de maximale matrasdikte die de fabrikant van het bed opgeeft.` },
    { q: "Kan de tijk gewassen worden?", a: "Ja. De boventijk is afritsbaar en wasbaar op 60 °C." },
  ],
  sourcesTitle: "Bron",
  sources: [{ label: "Rijksoverheid: Nieuwe afspraken voor meer recycling van oude matrassen", href: RIJKS_MATRASSEN, note: "nieuwsbericht van 26 oktober 2026" }],
  checked: "2026-12-21",
  checkedLabel: "Regelgeving laatst gecontroleerd op",
  cta: {
    title: "Matrassen voor uw park aanvragen",
    body: `Stuur uw accommodatietypes, bedmaten en gewenste leverdata naar [hello@circularmattresses.com](mailto:hello@circularmattresses.com). Vanaf ${MOQ} stuks per order.`,
  },
};
