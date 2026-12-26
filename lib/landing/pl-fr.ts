import type { Landing } from "./types";
import { MOQ, PL, WEEKS } from "./shared";

const ECO_PRO = "https://ecomaison.com/professionnels/";
const ECO_PART = "https://ecomaison.com/professionnels/obligations-reglementaires/leco-participation-pour-financer-la-circularite/";

/**
 * FR private label landing (groupe "private-label"). Cible : enseignes, marques en ligne, groupes hôteliers.
 * Sources Ecomaison lues le 26-12-2026 (adhésion réservée aux metteurs sur le marché ; modulation selon l'éco-conception).
 * À VÉRIFIER : aucune affirmation sur un bonus pour nos matelas ; on se limite au principe général.
 */
export const plFr: Landing = {
  key: "pl-fr",
  group: "private-label",
  locale: "fr-fr",
  slug: "matelas-marque-blanche",
  metaTitle: `Fabrication de matelas en marque blanche – dès ${PL} unités`,
  metaDescription: `Matelas à votre marque, fabriqués aux Pays-Bas : ressorts ensachés en acier et polyester, 0 % mousse PU. Minimum ${PL} unités ; test dès ${MOQ} sous label Loop.`,
  breadcrumb: "Matelas en marque blanche",
  linkLabel: "Fabrication de matelas en marque blanche",
  eyebrow: "Marque blanche",
  h1: `Faire fabriquer vos matelas en marque blanche, avec un minimum de commande affiché : ${PL} unités`,
  lead: `Enseignes de literie, marques en ligne et groupes hôteliers : vous connaissez notre minimum avant le premier rendez-vous. ${PL} unités par commande pour votre propre marque, ${MOQ} unités pour un test sous notre label Loop. La construction associe des ressorts ensachés en acier zonés et des couches de polyester, sans mousse PU ni colle permanente. Fabrication aux Pays-Bas, livraison en France par la route.`,
  facts: [
    { label: "Votre marque", value: `Dès ${PL} unités par commande` },
    { label: "Test sous label Loop", value: `Dès ${MOQ} unités` },
    { label: "Délai de production", value: `Environ ${WEEKS} semaines en général` },
    { label: "Livraison", value: "DAP, route, 1 à 5 jours en Europe" },
  ],
  media: "ticking",
  sectionMedia: { fabrication: "factory" },
  sections: [
    {
      id: "pour-qui",
      h2: "Pour qui",
      bullets: [
        "Enseignes et magasins de literie qui veulent une marque propre à côté des marques nationales",
        "Marques de matelas vendues en ligne qui cherchent une alternative à la mousse",
        "Groupes hôteliers qui souhaitent leur nom sur le matelas",
        "Centrales d'achat et distributeurs",
      ],
    },
    {
      id: "paliers",
      h2: "Tester d'abord, lancer ensuite",
      paras: [
        `Avec ${MOQ} unités sous notre label Loop, vous testez le confort et l'accueil de vos clients, par exemple dans un magasin pilote. Vous passez ensuite à votre marque dès ${PL} unités par commande, sur la même construction. Les paliers par volume figurent dans le tableau.`,
      ],
    },
    {
      id: "personnalisation",
      h2: "Ce que vous définissez",
      bullets: [
        "Tissu du coutil, coloris et matelassage, à base de polyester",
        "Étiquettes de marque, étiquetage obligatoire, noms de modèles",
        "Profils de fermeté et zonage des ressorts",
        "Dimensions françaises et dimensions sur mesure dans les limites techniques",
        "Emballage imprimé à votre marque",
        "Norme incendie selon le marché, testée par commande",
      ],
    },
    {
      id: "eco-participation",
      h2: "Éco-participation : ce qu'il faut savoir avant de lancer votre marque",
      paras: [
        `En France, les matelas relèvent de la filière de l'éco-organisme Ecomaison. L'adhésion est [réservée aux producteurs et metteurs sur le marché](${ECO_PRO}) : si votre marque met les matelas sur le marché français, vous versez une éco-participation.`,
        `Ecomaison indique que [l'éco-participation peut être modulée](${ECO_PART}), avec des primes et pénalités selon des critères d'éco-conception. Nous ne préjugeons pas du barème appliqué à votre gamme : vérifiez-le auprès d'Ecomaison. Nous vous fournissons la nomenclature des matériaux de chaque modèle pour votre déclaration.`,
      ],
    },
    {
      id: "fabrication",
      h2: "Fabriqué aux Pays-Bas",
      paras: [
        "Chaque matelas est assemblé aux Pays-Bas sur une ligne guidée par robot. Chaque couche est posée et clipsée de la même manière, du premier au dernier matelas d'une commande.",
        `Le délai de production est en général d'environ ${WEEKS} semaines après confirmation de commande, selon la saison. Le transport routier en Europe prend ensuite 1 à 5 jours. Un certificat d'origine est disponible par commande. Voir la page [logistique](/fr-fr/logistics/).`,
      ],
    },
    {
      id: "fin-de-vie",
      h2: "Une construction démontable",
      paras: [
        "Les couches ne sont pas collées mais reliées par des fixations réversibles à clip : 0 % de colle permanente. En fin de vie, elles se séparent en acier et polyester. La version au latex naturel est indiquée 80 % circulaire et 20 % recyclable.",
        "Le détail des couches figure dans les [spécifications techniques](/fr-fr/specifications/) ; le déroulement du programme sur la page [marque blanche](/fr-fr/private-label/).",
      ],
    },
  ],
  tiersAfter: "paliers",
  faq: [
    { q: "Quel est le minimum de commande en marque blanche ?", a: `${PL} unités par commande pour votre marque, vos étiquettes et votre emballage. Une commande peut combiner plusieurs dimensions d'une même construction.` },
    { q: "Peut-on commencer plus petit ?", a: `Oui. Dès ${MOQ} unités, nous livrons la même version sous notre label Loop.` },
    { q: "Qui paie l'éco-participation en France ?", a: "Selon Ecomaison, l'adhésion est réservée aux producteurs et metteurs sur le marché. Si les matelas sont mis sur le marché français sous votre marque, vérifiez vos obligations auprès d'Ecomaison." },
    { q: "Nos clients verront-ils votre marque ?", a: "Non. Les matelas sont livrés sans marque et finis uniquement à la vôtre." },
    { q: "Peut-on obtenir des prototypes ?", a: "Oui. Des prototypes dans votre configuration font partie du programme, avant la production en série." },
  ],
  sourcesTitle: "Sources",
  sources: [
    { label: "Ecomaison – Professionnels", href: ECO_PRO, note: "adhésion réservée aux producteurs/metteurs sur le marché" },
    { label: "Ecomaison – L'éco-participation pour financer la circularité", href: ECO_PART },
    { label: "Ecomaison – Note de synthèse évolution tarifs literie 2026", href: "https://ecomaison.com/wp-content/uploads/2026/07/Note-de-synthese-tarifs-literie-Juillet-2026.pdf.pdf", note: "3 juillet 2026" },
  ],
  checked: "2026-12-26",
  checkedLabel: "Réglementation vérifiée le",
  cta: {
    title: "Parlons de votre gamme",
    body: `Envoyez volume, marché et dimensions à [hello@circularmattresses.com](mailto:hello@circularmattresses.com). Vous recevez une fiche technique et un devis. Marque blanche dès ${PL} unités.`,
  },
};
