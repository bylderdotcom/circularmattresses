import type { Locale } from "./i18n";

/**
 * The three builds: Loop Fresh, Loop Cloud, Loop Nature. Each buyer sells them under its own brand.
 * Facts here must match the technical spec sheets and public/llms.txt.
 */
export const RANGE_KEYS = ["pure", "comfort", "latex"] as const;
export type RangeKey = (typeof RANGE_KEYS)[number];

export const RANGE_FACTS: Record<RangeKey, { layers: number; heightCm: number; circularPct: number }> = {
  pure: { layers: 5, heightCm: 21, circularPct: 100 },
  comfort: { layers: 7, heightCm: 23, circularPct: 100 },
  latex: { layers: 5, heightCm: 24, circularPct: 80 },
};

type RangeCopy = {
  eyebrow: string; title: string; intro: string; caption: string; note: string;
  profilesTitle: string; profilesIntro: string; profiles: { code: "X" | "Y" | "I"; text: string }[];
  names: Record<RangeKey, string>; feel: Record<RangeKey, string>;
  rows: { label: string; values: [string, string, string] }[];
};

export const RANGE_COPY: Record<Locale, RangeCopy> = {
  en: {
    profilesTitle: "Nine variants per build", profilesIntro: "Every build is available in three body profiles, each in soft, medium or firm: nine variants per build. The zoned spring core is tuned to the profile, so shoulders and hips get the support they need.",
    profiles: [{ code: "X", text: "Hips and shoulders clearly wider than the waist" }, { code: "Y", text: "Shoulders clearly wider than the waist and hips" }, { code: "I", text: "Shoulders slightly wider than the waist and hips" }],
    eyebrow: "The range", title: "Three builds, one circular core",
    intro: "Every build starts from the same zoned steel pocket-spring core and a washable zip-off ticking. Two builds stay entirely in steel and polyester; the third adds natural latex for a softer, more enveloping feel.",
    caption: "Comparison of the three mattress builds", note: "Range names for reference. Each build is supplied unbranded under your label; final specifications are confirmed per order in the technical spec sheet.",
    names: { pure: "Loop Fresh", comfort: "Loop Cloud", latex: "Loop Nature" },
    feel: { pure: "Fresh, slightly firmer feel", comfort: "Soft, enveloping feel", latex: "Calm, deeply enveloping feel" },
    rows: [
      { label: "Support", values: ["Zoned steel pocket springs", "Zoned steel pocket springs", "Zoned steel pocket springs"] },
      { label: "Comfort layer", values: ["Open 3D polyester layers", "Mini pocket springs + 3D polyester layers", "Natural latex"] },
      { label: "Materials", values: ["Steel + polyester", "Steel + polyester", "Steel + polyester + natural latex"] },
      { label: "Layers", values: ["5", "7", "5"] },
      { label: "Height", values: ["21 cm", "23 cm", "24 cm"] },
      { label: "Firmness", values: ["Soft / Medium / Firm", "Soft / Medium / Firm", "Soft / Medium / Firm"] },
      { label: "Top ticking", values: ["Zip-off, washable at 60 °C", "Zip-off, washable at 60 °C", "Zip-off, washable at 60 °C"] },
      { label: "Circularity", values: ["100% circular design", "100% circular design", "80% circular, 20% recyclable"] },
      { label: "Sizes", values: ["Widths 70–200 cm × lengths 190–220 cm", "Widths 70–200 cm × lengths 190–220 cm", "Widths 70–200 cm × lengths 190–220 cm"] },
      { label: "Profile", values: ["X, Y or I body profile", "X, Y or I body profile", "X, Y or I body profile"] },
    ],
  },
  "de-de": {
    profilesTitle: "Neun Varianten je Ausführung", profilesIntro: "Jede Ausführung gibt es in drei Körperprofilen, jeweils in Soft, Medium oder Firm: neun Varianten je Ausführung. Der zonierte Federkern ist auf das Profil abgestimmt, damit Schultern und Hüften die passende Unterstützung erhalten.",
    profiles: [{ code: "X", text: "Hüften und Schultern deutlich breiter als die Taille" }, { code: "Y", text: "Schultern deutlich breiter als Taille und Hüften" }, { code: "I", text: "Schultern etwas breiter als Taille und Hüften" }],
    eyebrow: "Das Sortiment", title: "Drei Ausführungen, ein zirkulärer Kern",
    intro: "Jede Ausführung basiert auf demselben zonierten Taschenfederkern aus Stahl und einem waschbaren, abnehmbaren Bezug. Zwei Ausführungen bestehen vollständig aus Stahl und Polyester; die dritte ergänzt Naturlatex für ein weicheres, umhüllendes Liegegefühl.",
    caption: "Vergleich der drei Matratzenausführungen", note: "Sortimentsnamen zur Orientierung. Jede Ausführung wird neutral unter Ihrer Marke geliefert; die endgültigen Spezifikationen werden je Auftrag im technischen Datenblatt bestätigt.",
    names: { pure: "Loop Fresh", comfort: "Loop Cloud", latex: "Loop Nature" },
    feel: { pure: "Frisch, etwas fester", comfort: "Weich und umhüllend", latex: "Ruhig, tief umhüllend" },
    rows: [
      { label: "Unterstützung", values: ["Zonierte Stahl-Taschenfedern", "Zonierte Stahl-Taschenfedern", "Zonierte Stahl-Taschenfedern"] },
      { label: "Komfortschicht", values: ["Offene 3D-Polyesterlagen", "Mini-Taschenfedern + 3D-Polyesterlagen", "Naturlatex"] },
      { label: "Materialien", values: ["Stahl + Polyester", "Stahl + Polyester", "Stahl + Polyester + Naturlatex"] },
      { label: "Lagen", values: ["5", "7", "5"] },
      { label: "Höhe", values: ["21 cm", "23 cm", "24 cm"] },
      { label: "Festigkeit", values: ["Soft / Medium / Firm", "Soft / Medium / Firm", "Soft / Medium / Firm"] },
      { label: "Oberbezug", values: ["Abnehmbar, waschbar bei 60 °C", "Abnehmbar, waschbar bei 60 °C", "Abnehmbar, waschbar bei 60 °C"] },
      { label: "Zirkularität", values: ["100 % zirkuläres Design", "100 % zirkuläres Design", "80 % zirkulär, 20 % recycelbar"] },
      { label: "Größen", values: ["Breiten 70–200 cm × Längen 190–220 cm", "Breiten 70–200 cm × Längen 190–220 cm", "Breiten 70–200 cm × Längen 190–220 cm"] },
      { label: "Profil", values: ["Körperprofil X, Y oder I", "Körperprofil X, Y oder I", "Körperprofil X, Y oder I"] },
    ],
  },
  "fr-fr": {
    profilesTitle: "Neuf variantes par version", profilesIntro: "Chaque version existe en trois profils morphologiques, chacun en souple, medium ou ferme\u202f: neuf variantes par version. Le cœur de ressorts zoné est adapté au profil, pour un soutien juste des épaules et des hanches.",
    profiles: [{ code: "X", text: "Hanches et épaules nettement plus larges que la taille" }, { code: "Y", text: "Épaules nettement plus larges que la taille et les hanches" }, { code: "I", text: "Épaules légèrement plus larges que la taille et les hanches" }],
    eyebrow: "La gamme", title: "Trois versions, un même cœur circulaire",
    intro: "Chaque version repose sur la même base de ressorts ensachés en acier zonés et un coutil zippé lavable. Deux versions restent entièrement en acier et polyester\u202f; la troisième ajoute du latex naturel pour un accueil plus moelleux et enveloppant.",
    caption: "Comparaison des trois versions de matelas", note: "Noms de gamme à titre de référence. Chaque version est livrée sans marque, sous votre label\u202f; les spécifications finales sont confirmées par commande dans la fiche technique.",
    names: { pure: "Loop Fresh", comfort: "Loop Cloud", latex: "Loop Nature" },
    feel: { pure: "Frais, un peu plus ferme", comfort: "Moelleux et enveloppant", latex: "Calme, très enveloppant" },
    rows: [
      { label: "Soutien", values: ["Ressorts ensachés en acier zonés", "Ressorts ensachés en acier zonés", "Ressorts ensachés en acier zonés"] },
      { label: "Couche de confort", values: ["Couches polyester 3D ouvertes", "Mini-ressorts ensachés + couches polyester 3D", "Latex naturel"] },
      { label: "Matériaux", values: ["Acier + polyester", "Acier + polyester", "Acier + polyester + latex naturel"] },
      { label: "Couches", values: ["5", "7", "5"] },
      { label: "Hauteur", values: ["21\u00a0cm", "23\u00a0cm", "24\u00a0cm"] },
      { label: "Fermeté", values: ["Souple / Medium / Ferme", "Souple / Medium / Ferme", "Souple / Medium / Ferme"] },
      { label: "Coutil supérieur", values: ["Zippé, lavable à 60\u00a0°C", "Zippé, lavable à 60\u00a0°C", "Zippé, lavable à 60\u00a0°C"] },
      { label: "Circularité", values: ["Conception 100\u202f% circulaire", "Conception 100\u202f% circulaire", "80\u202f% circulaire, 20\u202f% recyclable"] },
      { label: "Dimensions", values: ["Largeurs 70–200\u00a0cm × longueurs 190–220\u00a0cm", "Largeurs 70–200\u00a0cm × longueurs 190–220\u00a0cm", "Largeurs 70–200\u00a0cm × longueurs 190–220\u00a0cm"] },
      { label: "Profil", values: ["Profil morphologique X, Y ou I", "Profil morphologique X, Y ou I", "Profil morphologique X, Y ou I"] },
    ],
  },
  "nl-nl": {
    profilesTitle: "Negen varianten per uitvoering", profilesIntro: "Elke uitvoering is er in drie lichaamsprofielen, elk in soft, medium of firm: negen varianten per uitvoering. De gezoneerde veringkern is afgestemd op het profiel, zodat schouders en heupen de juiste ondersteuning krijgen.",
    profiles: [{ code: "X", text: "Heupen en schouders duidelijk breder dan de taille" }, { code: "Y", text: "Schouders duidelijk breder dan taille en heupen" }, { code: "I", text: "Schouders iets breder dan taille en heupen" }],
    eyebrow: "De range", title: "Drie uitvoeringen, één circulaire kern",
    intro: "Elke uitvoering start vanuit dezelfde gezoneerde stalen pocketveringkern en een wasbare, afritsbare tijk. Twee uitvoeringen blijven volledig in staal en polyester; de derde voegt natuurlatex toe voor een zachter, omhullend ligcomfort.",
    caption: "Vergelijking van de drie matrasuitvoeringen", note: "Rangenamen ter referentie. Elke uitvoering wordt ongebrand onder uw label geleverd; de definitieve specificaties worden per order bevestigd in het technische specificatieblad.",
    names: { pure: "Loop Fresh", comfort: "Loop Cloud", latex: "Loop Nature" },
    feel: { pure: "Fris, iets steviger", comfort: "Zacht en omhullend", latex: "Rustig, diep omhullend" },
    rows: [
      { label: "Ondersteuning", values: ["Gezoneerde stalen pocketveren", "Gezoneerde stalen pocketveren", "Gezoneerde stalen pocketveren"] },
      { label: "Comfortlaag", values: ["Open 3D-polyesterlagen", "Mini-pocketveren + 3D-polyesterlagen", "Natuurlatex"] },
      { label: "Materialen", values: ["Staal + polyester", "Staal + polyester", "Staal + polyester + natuurlatex"] },
      { label: "Lagen", values: ["5", "7", "5"] },
      { label: "Hoogte", values: ["21 cm", "23 cm", "24 cm"] },
      { label: "Hardheid", values: ["Soft / Medium / Firm", "Soft / Medium / Firm", "Soft / Medium / Firm"] },
      { label: "Boventijk", values: ["Afritsbaar, wasbaar op 60 °C", "Afritsbaar, wasbaar op 60 °C", "Afritsbaar, wasbaar op 60 °C"] },
      { label: "Circulariteit", values: ["100% circulair ontwerp", "100% circulair ontwerp", "80% circulair, 20% recyclebaar"] },
      { label: "Maten", values: ["Breedtes 70–200 cm × lengtes 190–220 cm", "Breedtes 70–200 cm × lengtes 190–220 cm", "Breedtes 70–200 cm × lengtes 190–220 cm"] },
      { label: "Profiel", values: ["Lichaamsprofiel X, Y of I", "Lichaamsprofiel X, Y of I", "Lichaamsprofiel X, Y of I"] },
    ],
  },
};
