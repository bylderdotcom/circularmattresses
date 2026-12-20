import type { Locale } from "./i18n";

export type MediaKey = "heroBedroom" | "ticking" | "layers" | "factory" | "bedroomDetail" | "materials" | "logistics";

/** AI-generated mood imagery (no third-party brands). `illustration` images get a visible caption so they are never read as photos of actual production. */
export const MEDIA: Record<MediaKey, { src: string; width: number; height: number; illustration?: boolean; position?: string }> = {
  heroBedroom: { src: "/images/mood/hero-bedroom.jpg", width: 2200, height: 1228 },
  ticking: { src: "/images/mood/ticking.jpg", width: 2200, height: 1467 },
  layers: { src: "/images/mood/layers-sketch-paper.jpg", width: 2200, height: 1476, illustration: true },
  factory: { src: "/images/mood/factory-sketch-paper.jpg", width: 1972, height: 1536, illustration: true },
  bedroomDetail: { src: "/images/mood/bedroom-detail.jpg", width: 1772, height: 2200 },
  materials: { src: "/images/mood/materials.jpg", width: 2200, height: 1467 },
  logistics: { src: "/images/mood/logistics-sketch-paper.jpg", width: 2200, height: 1476, illustration: true, position: "62% 50%" },
};

export const MEDIA_ALT: Record<Locale, Record<MediaKey, string> & { illustration: string }> = {
  en: {
    heroBedroom: "Bright hotel room with a made bed in warm neutral linen and light oak furniture",
    ticking: "Close-up of quilted off-white knitted mattress ticking",
    layers: "Cut-away of a pocket-spring mattress showing steel springs and polyester layers",
    factory: "Robot arms on a bright mattress assembly line",
    bedroomDetail: "Bed with natural linen bedding next to an oak bedside table",
    materials: "Steel coil springs and polyester fibre: the two material families of the circular build",
    logistics: "Illustration of film-wrapped mattresses stacked on wooden pallets in a bright warehouse by a loading dock",
    illustration: "Illustration",
  },
  "de-de": {
    heroBedroom: "Helles Hotelzimmer mit gemachtem Bett in warmen Naturtönen und hellem Eichenholz",
    ticking: "Nahaufnahme eines gesteppten, gebrochen weißen Strickbezugs",
    layers: "Schnittmodell einer Taschenfederkernmatratze mit Stahlfedern und Polyesterlagen",
    factory: "Roboterarme an einer hellen Matratzen-Montagelinie",
    bedroomDetail: "Bett mit Leinenbettwäsche neben einem Nachttisch aus Eiche",
    materials: "Stahlfedern und Polyesterfaser: die zwei Materialfamilien des zirkulären Aufbaus",
    logistics: "Illustration: in Folie verpackte Matratzen auf Holzpaletten in einem hellen Lager an einer Laderampe",
    illustration: "Illustration",
  },
  "fr-fr": {
    heroBedroom: "Chambre d’hôtel lumineuse avec un lit fait en lin aux tons naturels et mobilier en chêne clair",
    ticking: "Gros plan d’un coutil tricoté matelassé blanc cassé",
    layers: "Coupe d’un matelas à ressorts ensachés montrant les ressorts en acier et les couches de polyester",
    factory: "Bras robotisés sur une ligne d’assemblage de matelas lumineuse",
    bedroomDetail: "Lit en linge de lin naturel à côté d’une table de chevet en chêne",
    materials: "Ressorts en acier et fibre polyester : les deux familles de matériaux de la construction circulaire",
    logistics: "Illustration de matelas filmés empilés sur des palettes en bois dans un entrepôt lumineux, près d’un quai de chargement",
    illustration: "Illustration",
  },
  "nl-nl": {
    heroBedroom: "Lichte hotelkamer met opgemaakt bed in warme naturel tinten en licht eikenhout",
    ticking: "Close-up van gequilte, gebroken witte gebreide matrastijk",
    layers: "Doorsnede van een pocketveringmatras met stalen veren en polyesterlagen",
    factory: "Robotarmen aan een lichte assemblagelijn voor matrassen",
    bedroomDetail: "Bed met linnen beddengoed naast een eikenhouten nachtkastje",
    materials: "Stalen veren en polyestervezel: de twee materiaalfamilies van de circulaire opbouw",
    logistics: "Illustratie van in folie verpakte matrassen op houten pallets in een licht magazijn bij een laaddock",
    illustration: "Illustratie",
  },
};
