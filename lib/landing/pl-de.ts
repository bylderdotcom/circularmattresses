import type { Landing } from "./types";
import { MOQ, PL, WEEKS } from "./shared";

/** DE private label landing (Gruppe "private-label"). Zielgruppe: Fachhandel, Online-Matratzenmarken, Möbelhäuser im DACH-Raum. */
export const plDe: Landing = {
  key: "pl-de",
  group: "private-label",
  locale: "de-de",
  slug: "matratzen-private-label",
  metaTitle: `Matratzen als Private Label herstellen lassen – ab ${PL} Stück`,
  metaDescription: `Matratzen unter Ihrer Marke, gefertigt in den Niederlanden: Taschenfederkern aus Stahl, Polyester, 0 % PU-Schaum. Mindestmenge ${PL} Stück, Test ab ${MOQ}.`,
  breadcrumb: "Private-Label-Matratzen",
  linkLabel: "Matratzen als Private Label herstellen lassen",
  eyebrow: "Private Label für Handel und Marken",
  h1: `Matratzen als Private Label herstellen lassen – mit veröffentlichter Mindestmenge: ${PL} Stück`,
  lead: `Fachhändler, Online-Matratzenmarken und Möbelhäuser fragen bei Herstellern meist zuerst nach der Mindestmenge. Unsere steht hier: ${PL} Stück je Auftrag für Ihre eigene Marke, ${MOQ} Stück für einen Test unter unserem Loop-Label. Die Konstruktion: zonierter Taschenfederkern aus Stahl und Polyesterlagen, ohne PU-Schaum und ohne dauerhaften Klebstoff, gefertigt in den Niederlanden.`,
  facts: [
    { label: "Eigene Marke", value: `Ab ${PL} Stück je Auftrag` },
    { label: "Test mit Loop-Label", value: `Ab ${MOQ} Stück` },
    { label: "Produktionszeit", value: `In der Regel ca. ${WEEKS} Wochen` },
    { label: "Lieferung", value: "DAP innerhalb Europas" },
  ],
  media: "materials",
  sectionMedia: { fertigung: "factory" },
  sections: [
    {
      id: "fuer-wen",
      h2: "Für wen das Programm gedacht ist",
      bullets: [
        "Matratzen-Fachhandel und Bettenhäuser, die eine Eigenmarke neben den Herstellermarken führen wollen",
        "Online-Matratzenmarken, die eine Alternative zu Schaummatratzen ins Sortiment nehmen möchten",
        "Möbelhäuser und Einkaufsverbände mit eigenem Schlafsortiment",
        "Hotelgruppen, die ihren Markennamen auf der Matratze wünschen",
      ],
    },
    {
      id: "stufen",
      h2: `Erst testen, dann skalieren`,
      paras: [
        `Mit ${MOQ} Stück unter unserem Loop-Label testen Sie Liegegefühl, Kundenreaktion und Abverkauf, etwa in einer Filiale oder als Online-Test. Danach wechseln Sie ab ${PL} Stück je Auftrag auf Ihre eigene Marke, auf derselben Konstruktion. Die Stufen nach Volumen zeigt die Tabelle.`,
      ],
    },
    {
      id: "anpassung",
      h2: "Was Sie festlegen",
      bullets: [
        "Bezugsstoff, Farbe und Steppung, auf Polyesterbasis",
        "Markenlabels, Pflichtetiketten, Anhänger und Modellnamen",
        "Festigkeitsprofile und Federzonierung",
        "Größen für den deutschsprachigen Markt und Sondergrößen innerhalb der technischen Grenzen",
        "Verpackung mit Ihrem Markenaufdruck",
        "Brandschutznorm je Zielmarkt, geprüft je Auftrag",
      ],
    },
    {
      id: "fertigung",
      h2: "Gefertigt in den Niederlanden",
      paras: [
        "Jede Matratze entsteht in den Niederlanden auf einer robotergeführten Montagelinie. Jede Lage wird jedes Mal gleich platziert und verklickt; so entspricht die letzte Matratze eines Auftrags der ersten.",
        `Die Produktionszeit beträgt in der Regel ca. ${WEEKS} Wochen nach Auftragsbestätigung, je nach Saison. Der Straßentransport innerhalb Europas dauert 1 bis 5 Tage. Ein Ursprungszeugnis ist je Auftrag erhältlich. Mehr zu Lieferbedingungen auf der Seite [Logistik](/de-de/logistics/).`,
      ],
    },
    {
      id: "kreislauf",
      h2: "Eine kreislauffähige Konstruktion",
      paras: [
        "Die Lagen sind nicht verklebt, sondern mit reversiblen Klick-Verbindungen befestigt: 0 % dauerhafter Klebstoff. Am Ende der Nutzungsdauer lassen sie sich lösen und in Stahl und Polyester trennen. Die Ausführung mit Naturlatex bezeichnen wir als 80 % zirkulär und 20 % recycelbar.",
        "Alle Lagen und Materialien je Ausführung finden Sie in den [technischen Spezifikationen](/de-de/specifications/), Details zum Ablauf auf der Seite [Private-Label-Programm](/de-de/private-label/).",
      ],
    },
  ],
  tiersAfter: "stufen",
  faq: [
    { q: "Wie hoch ist die Mindestmenge für Private Label?", a: `${PL} Stück je Auftrag für Ihre eigene Marke, Labels und Verpackung. Ein Auftrag kann mehrere Größen derselben Konstruktion kombinieren.` },
    { q: "Können wir mit einer kleineren Menge beginnen?", a: `Ja. Ab ${MOQ} Stück liefern wir dieselbe Ausführung unter unserem Loop-Label.` },
    { q: "Erscheint Ihre Marke auf dem Produkt?", a: "Nein. Die Matratzen werden neutral geliefert und ausschließlich mit Ihrer Marke ausgestattet." },
    { q: "Gibt es Muster vor der Serienproduktion?", a: "Ja. Prototypen in Ihrer Konfiguration gehören vor der Serienproduktion zum Programm." },
    { q: "Welche Brandschutznorm erfüllen die Matratzen?", a: "Wir prüfen je Auftrag nach der Norm Ihres Zielmarkts, zum Beispiel EN 597-1 und EN 597-2." },
  ],
  cta: {
    title: "Ihre Eigenmarke besprechen",
    body: `Senden Sie Volumen, Zielmarkt und Größen an [hello@circularmattresses.com](mailto:hello@circularmattresses.com). Sie erhalten ein technisches Datenblatt und ein Angebot. Private Label ab ${PL} Stück.`,
  },
};
