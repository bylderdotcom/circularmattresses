import type { Landing } from "./types";
import { HEIGHT_RANGE, MOQ, PL, WEEKS } from "./shared";

/**
 * DE: Objektmatratzen für Hotel, Studentenwohnheim und Monteurunterkunft.
 * Keine Aussagen zu deutscher Regulierung (keine Matratzen-EPR in DE; keine Pflicht behaupten).
 * ZU PRÜFEN: Begriff "kreislauffähig" (neu auf der Seite; gestützt auf die Trennbarkeit in Stahl und Polyester).
 */
export const deObjektmatratzen: Landing = {
  key: "de-objektmatratzen",
  locale: "de-de",
  slug: "objektmatratzen",
  metaTitle: "Objektmatratzen für Hotel, Studentenwohnheim und Monteurunterkunft",
  metaDescription: `Kreislauffähige Objektmatratzen aus Stahl und Polyester: abnehmbarer, bei 60 °C waschbarer Bezug, Brandprüfung je Auftrag, ab ${MOQ} Stück. Gefertigt in den Niederlanden.`,
  breadcrumb: "Objektmatratzen",
  linkLabel: "Objektmatratzen für Hotel, Wohnheim und Monteurunterkunft",
  eyebrow: "Objektmatratzen",
  h1: "Kreislauffähige Objektmatratzen für Hotel, Studentenwohnheim und Monteurunterkunft",
  lead: `Objektmatratzen müssen viel aushalten: wechselnde Gäste, Bewohner und Belegungen. Unsere Matratzen haben einen zonierten Taschenfederkern aus Stahl und Polyesterlagen, ohne PU-Schaum und ohne dauerhaften Klebstoff, und einen abnehmbaren Bezug, der bei 60 °C waschbar ist. Am Ende der Nutzung lassen sich die Lagen wieder lösen. Ab ${MOQ} Stück je Auftrag, Lieferung frei Haus innerhalb Europas (DAP).`,
  facts: [
    { label: "Mindestmenge", value: `${MOQ} Stück je Auftrag` },
    { label: "Bezug", value: "Abnehmbar, waschbar bei 60 °C" },
    { label: "Brandschutz", value: "EN 597-1/-2, geprüft je Auftrag" },
    { label: "Produktionszeit", value: `In der Regel ca. ${WEEKS} Wochen` },
  ],
  media: "heroBedroom",
  sectionMedia: { konstruktion: "layers" },
  sections: [
    {
      id: "hotel",
      h2: "Hotelmatratzen im Großhandelsvolumen",
      paras: [
        "Für Hotels und Hotelgruppen zählt, dass jede Nachlieferung der ersten entspricht. Jede Matratze entsteht nach Ihrem freigegebenen technischen Datenblatt auf einer robotergeführten Linie, die jede Lage auf dieselbe Weise platziert.",
      ],
      bullets: [
        "Brandprüfung je Auftrag nach der von Ihnen geforderten Norm, zum Beispiel EN 597-1 und EN 597-2",
        "Abnehmbarer Oberbezug, waschbar bei 60 °C",
        "Phasenweise Lieferung innerhalb eines Auftrags, je Haus oder Termin, etwa bei Renovierungen",
        `Ihr Hotelname auf der Matratze ab ${PL} Stück über unser [Private-Label-Programm](/de-de/private-label/)`,
      ],
    },
    {
      id: "wohnheim",
      h2: "Matratzen für Studentenwohnheime",
      paras: [
        "Im Studentenwohnheim wechseln die Bewohner oft zum Semester. Mit dem abnehmbaren, waschbaren Bezug reinigen Sie zwischen zwei Mietern, ohne die Matratze zu tauschen.",
        "Betreiber mit mehreren Häusern bestellen eine Spezifikation für alle Standorte und lassen je Haus oder Termin liefern, rechtzeitig vor Semesterbeginn.",
      ],
    },
    {
      id: "monteur",
      h2: "Matratzen für Monteurunterkünfte",
      paras: [
        "In Monteurzimmern und Arbeiterunterkünften ist die Belegung hoch und wechselt schnell. Der waschbare Bezug und eine einheitliche Matratze für alle Zimmer vereinfachen den Betrieb.",
        `Bei Etagenbetten: Unsere Ausführungen sind ${HEIGHT_RANGE} cm hoch. Prüfen Sie die maximale Matratzenhöhe, die der Hersteller des Bettes angibt.`,
      ],
    },
    {
      id: "konstruktion",
      h2: "Was eine Matratze kreislauffähig macht",
      paras: [
        "Die Lagen sind nicht verklebt, sondern mit reversiblen Klick-Verbindungen befestigt. Am Ende der Nutzungsdauer lassen sie sich lösen und sortenrein in Stahl und Polyester trennen. In den Ausführungen aus Stahl und Polyester stecken 0 % PU-Schaum und 0 % dauerhafter Klebstoff.",
        "Die Ausführung mit Naturlatex enthält ein drittes Material; wir bezeichnen sie als 80 % zirkulär und 20 % recycelbar. Alle Lagen je Ausführung zeigen die [technischen Spezifikationen](/de-de/specifications/).",
      ],
    },
    {
      id: "konditionen",
      h2: "Konditionen auf einen Blick",
      table: {
        caption: "Konditionen für Objektmatratzen",
        headers: ["Thema", "Unser Angebot"],
        rows: [
          ["Mindestmenge", `${MOQ} Stück je Auftrag unter unserem Loop-Label`],
          ["Eigene Marke", `Ab ${PL} Stück je Auftrag`],
          ["Größen", "Breiten 70–200 cm, Längen 190–220 cm; mehrere Größen in einem Auftrag"],
          ["Produktionszeit", `In der Regel ca. ${WEEKS} Wochen nach Auftragsbestätigung, je nach Saison`],
          ["Lieferung", "DAP innerhalb Europas, 1 bis 5 Tage per Lkw; mehr unter [Logistik](/de-de/logistics/)"],
          ["Rücknahme", "Rücknahme am Ende der Nutzungsdauer wird je Vertrag vereinbart"],
          ["Herkunft", "Gefertigt in den Niederlanden; Ursprungszeugnis auf Anfrage"],
        ],
      },
    },
    {
      id: "anfrage",
      h2: "Angebot anfragen",
      paras: ["Für ein Angebot benötigen wir:"],
      bullets: ["Anzahl Matratzen je Größe und Objekt", "Gewünschtes Liegegefühl", "Geforderte Brandschutznorm", "Liefertermine je Haus oder Phase"],
    },
  ],
  rangeAfter: "konstruktion",
  faq: [
    { q: "Ab welcher Menge liefern Sie Objektmatratzen?", a: `Ab ${MOQ} Stück je Auftrag. Ein Auftrag kann mehrere Größen derselben Konstruktion kombinieren.` },
    { q: "Welche Brandschutznorm erfüllen die Matratzen?", a: "Wir prüfen je Auftrag nach der geforderten Norm, zum Beispiel EN 597-1 und EN 597-2. Der Prüfbericht gehört zu den Auftragsunterlagen." },
    { q: "Ist der Bezug waschbar?", a: "Ja. Der Oberbezug ist abnehmbar und bei 60 °C waschbar." },
    { q: "Liefern Sie an mehrere Standorte?", a: "Ja. Innerhalb eines Auftrags liefern wir je Standort oder Termin." },
    { q: "Verkaufen Sie an Privatkunden?", a: "Nein. Wir liefern ausschließlich an Unternehmen." },
  ],
  cta: {
    title: "Objektmatratzen anfragen",
    body: `Senden Sie Stückzahlen, Größen und Brandschutznorm an [hello@circularmattresses.com](mailto:hello@circularmattresses.com). Ab ${MOQ} Stück je Auftrag.`,
  },
};
