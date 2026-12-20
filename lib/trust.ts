import type { Locale } from "./i18n";

type TrustItem = { title: string; body: string };

/** Footer trust band: origin, robotic production, consistency. Keep factual (EU Directive 2024/825: no unverifiable superlatives). */
export const TRUST: Record<Locale, { label: string; items: [TrustItem, TrustItem, TrustItem] }> = {
  en: {
    label: "Why buyers trust the build",
    items: [
      { title: "Made in the Netherlands", body: "Every mattress is produced in the Netherlands, inside the EU, under European product and labour standards." },
      { title: "Robot-guided assembly", body: "Built on an automated, robot-guided assembly line: each layer placed and clicked together the same way, every time." },
      { title: "Same spec, order after order", body: "Every unit is built to your approved technical spec sheet, from the first pallet to the last container." },
    ],
  },
  "de-de": {
    label: "Warum Einkäufer der Fertigung vertrauen",
    items: [
      { title: "Hergestellt in den Niederlanden", body: "Jede Matratze wird in den Niederlanden produziert, innerhalb der EU und nach europäischen Produkt- und Arbeitsstandards." },
      { title: "Robotergestützte Montage", body: "Gefertigt auf einer automatisierten, robotergeführten Montagelinie: Jede Lage wird jedes Mal auf dieselbe Weise platziert und verklickt." },
      { title: "Gleiche Spezifikation, Auftrag für Auftrag", body: "Jede Einheit entsteht nach Ihrem freigegebenen technischen Datenblatt, von der ersten Palette bis zum letzten Container." },
    ],
  },
  "fr-fr": {
    label: "Pourquoi les acheteurs font confiance à la fabrication",
    items: [
      { title: "Fabriqué aux Pays-Bas", body: "Chaque matelas est produit aux Pays-Bas, dans l’UE, selon les normes européennes de produit et de travail." },
      { title: "Assemblage robotisé", body: "Assemblé sur une ligne automatisée guidée par robot\u202f: chaque couche est posée et clipsée de la même manière, à chaque fois." },
      { title: "Même spécification, commande après commande", body: "Chaque unité est fabriquée selon votre fiche technique validée, de la première palette au dernier conteneur." },
    ],
  },
  "nl-nl": {
    label: "Waarom inkopers op de productie vertrouwen",
    items: [
      { title: "Gemaakt in Nederland", body: "Elke matras wordt in Nederland geproduceerd, binnen de EU en volgens Europese product- en arbeidsnormen." },
      { title: "Gerobotiseerde assemblage", body: "Gebouwd op een geautomatiseerde, robotgestuurde assemblagelijn: elke laag wordt telkens op dezelfde manier geplaatst en vastgeklikt." },
      { title: "Zelfde specificatie, order na order", body: "Elke unit wordt gebouwd volgens uw goedgekeurde technische specificatieblad, van de eerste pallet tot de laatste container." },
    ],
  },
};
