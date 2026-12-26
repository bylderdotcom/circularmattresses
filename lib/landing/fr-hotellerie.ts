import type { Landing } from "./types";
import { MOQ, PL, WEEKS } from "./shared";

const NOTE = "https://ecomaison.com/wp-content/uploads/2026/07/Note-de-synthese-tarifs-literie-Juillet-2026.pdf.pdf";

/**
 * FR : matelas pour l'hôtellerie, l'hôtellerie de plein air et les résidences.
 * Note Ecomaison du 3 juillet 2026 lue le 26-12-2026 (tarifs au 1er octobre 2026, vente directe par le fabricant, conditions de réemploi).
 * À VÉRIFIER AVANT MISE EN LIGNE : notre statut auprès d'Ecomaison (adhésion/IDU) et si ce tarif s'applique à nos livraisons ;
 * la page ne l'affirme pas. Terme "recyclable" : formulé comme "pensé pour le recyclage".
 */
export const frHotellerie: Landing = {
  key: "fr-hotellerie",
  locale: "fr-fr",
  slug: "matelas-hotellerie",
  metaTitle: "Matelas pour l'hôtellerie : démontables, vente directe, dès 20 unités",
  metaDescription: `Matelas d'hôtellerie en ressorts acier et polyester, sans mousse PU, coutil zippé lavable à 60 °C, vendus en direct aux établissements. Dès ${MOQ} unités.`,
  breadcrumb: "Matelas hôtellerie",
  linkLabel: "Matelas pour l'hôtellerie et le camping",
  eyebrow: "Literie hôtelière",
  h1: "Matelas pour l'hôtellerie et le camping : démontables, pensés pour le recyclage, en vente directe",
  lead: `Hôtels, campings et résidences de tourisme : nous vendons nos matelas directement aux établissements, sans intermédiaire. Cœur de ressorts ensachés en acier, couches de polyester, sans mousse PU ni colle permanente, coutil zippé lavable à 60 °C. En fin de vie, les couches se séparent en acier et polyester. Dès ${MOQ} unités par commande.`,
  facts: [
    { label: "Minimum", value: `${MOQ} unités par commande` },
    { label: "Coutil", value: "Zippé, lavable à 60 °C" },
    { label: "Sécurité incendie", value: "Testée par commande" },
    { label: "Vente", value: "Directe, aux professionnels uniquement" },
  ],
  media: "bedroomDetail",
  sectionMedia: { demontable: "layers" },
  sections: [
    {
      id: "ecomaison",
      h2: "Matelas professionnels : ce qui a changé au 1er octobre 2026",
      paras: [
        `Dans une [note du 3 juillet 2026](${NOTE}), Ecomaison explique que les matelas du secteur professionnel (hôtellerie, camping, croisière) sont généralement récents et de bonne qualité, et qu'ils intéressent les structures de l'économie sociale et solidaire pour le réemploi. L'éco-organisme y applique une stratégie de réemploi systématique et répercute les économies sur l'éco-participation de ces matelas.`,
        "Selon cette note, les tarifs applicables au 1er octobre 2026 concernent les articles vendus directement par le fabricant à des personnes morales qui n'en font pas le commerce. Ils sont conditionnés à l'une de ces deux démarches :",
      ],
      bullets: [
        "la déclaration systématique à Ecomaison de la literie usagée que le client professionnel oriente vers le réemploi (don à une association ou revente d'occasion) ;",
        "ou la demande de prise en charge de la literie usagée par les partenaires d'Ecomaison, vers le réemploi ou, le cas échéant, le recyclage.",
      ],
    },
    {
      id: "pour-vous",
      h2: "Ce que cela veut dire pour un hôtel ou un camping",
      paras: [
        "Pour vous, la question pratique est simple : que deviennent vos anciens matelas quand les nouveaux arrivent ? Nous vendons en direct aux établissements ; avant chaque commande, nous regardons avec vous comment la reprise de vos matelas usagés sera organisée.",
        "Nous ne citons pas de montants d'éco-participation sur cette page. Le barème en vigueur est publié par Ecomaison.",
      ],
    },
    {
      id: "demontable",
      h2: "Un matelas démontable, pensé pour le recyclage",
      paras: [
        "Les couches ne sont pas collées : elles sont reliées par des fixations réversibles à clip. En fin de vie, elles se séparent en deux flux, acier et polyester. Les versions acier et polyester contiennent 0 % de mousse PU et 0 % de colle permanente ; la version au latex naturel est indiquée 80 % circulaire et 20 % recyclable.",
        "Le coutil supérieur se retire et se lave à 60 °C : vous l'entretenez entre deux saisons sans changer le matelas. Détails par version dans les [spécifications techniques](/fr-fr/specifications/).",
      ],
    },
    {
      id: "hotels-campings",
      h2: "Hôtels, campings, résidences",
      bullets: [
        "Hôtels et groupes hôteliers : même spécification à chaque réassort, livraison échelonnée par établissement ou par date, par exemple pendant une rénovation.",
        "Hôtellerie de plein air : mobil-homes, lodges et chalets ont souvent des couchages de tailles différentes ; une seule commande peut combiner plusieurs dimensions de la même construction.",
        "Résidences de tourisme et résidences étudiantes : une spécification unique pour tous les sites.",
        `Votre nom sur le matelas dès ${PL} unités, via notre programme [marque blanche](/fr-fr/private-label/).`,
      ],
    },
    {
      id: "conditions",
      h2: "Conditions en bref",
      table: {
        caption: "Conditions pour la literie hôtelière",
        headers: ["Sujet", "Notre offre"],
        rows: [
          ["Minimum", `${MOQ} unités par commande, sous notre label Loop`],
          ["Dimensions", "Largeurs 70–200 cm, longueurs 190–220 cm"],
          ["Délai de production", `Environ ${WEEKS} semaines en général après confirmation, selon la saison`],
          ["Livraison", "DAP par la route, 1 à 5 jours en Europe ; voir [logistique](/fr-fr/logistics/)"],
          ["Sécurité incendie", "Testée par commande selon la norme demandée, par exemple EN 597-1 et EN 597-2"],
          ["Reprise en fin de vie", "À convenir par contrat"],
          ["Origine", "Fabriqué aux Pays-Bas ; certificat d'origine sur demande"],
        ],
      },
    },
    {
      id: "devis",
      h2: "Demander un devis",
      bullets: ["Nombre de matelas par dimension et par établissement", "Confort souhaité", "Norme incendie exigée", "Dates de livraison par site ou par phase", "Ce que deviennent vos anciens matelas"],
    },
  ],
  rangeAfter: "demontable",
  faq: [
    { q: "Vendez-vous directement aux hôtels et campings ?", a: `Oui. Nous vendons directement aux établissements, dès ${MOQ} unités par commande, et jamais aux particuliers.` },
    { q: "Qu'a changé Ecomaison pour les matelas professionnels ?", a: "Selon sa note du 3 juillet 2026, des tarifs d'éco-participation spécifiques s'appliquent depuis le 1er octobre 2026 aux matelas vendus directement par le fabricant à des personnes morales qui n'en font pas le commerce, à condition de déclarer la literie usagée orientée vers le réemploi ou de demander sa prise en charge par les partenaires d'Ecomaison." },
    { q: "Le coutil est-il lavable ?", a: "Oui. Le coutil supérieur est zippé et lavable à 60 °C." },
    { q: "Quelle norme incendie ?", a: "Nous testons par commande selon la norme que vous indiquez, par exemple EN 597-1 et EN 597-2. Le rapport d'essai fait partie des documents de commande." },
    { q: "Ces matelas sont-ils sans colle ?", a: "Ils contiennent 0 % de colle permanente : les couches sont reliées par des fixations réversibles à clip, qui se défont en fin de vie." },
  ],
  sourcesTitle: "Source",
  sources: [{ label: "Ecomaison – Note de synthèse évolution tarifs literie 2026", href: NOTE, note: "Paris, 3 juillet 2026" }],
  checked: "2026-12-26",
  checkedLabel: "Réglementation vérifiée le",
  cta: {
    title: "Des matelas pour votre établissement ?",
    body: `Envoyez nombres, dimensions et norme incendie à [hello@circularmattresses.com](mailto:hello@circularmattresses.com). Dès ${MOQ} unités par commande.`,
  },
};
