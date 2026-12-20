import type { Dictionary } from "./types";
import { LOGISTICS, LOGISTICS_NAV } from "./logistics";
import { ABOUT, ABOUT_NAV } from "./about";

const fr: Dictionary = {
  nav: {
    home: "Accueil",
    specifications: "Spécifications",
    privateLabel: "Marque de distributeur",
    industries: "Secteurs",
    hospitality: "Hôtellerie",
    retail: "Marques de distribution",
    espr: "ESPR & DPP (UE)",
    logistics: LOGISTICS_NAV["fr-fr"],
    about: ABOUT_NAV["fr-fr"],
    rfq: "Demander un devis",
    menu: "Menu",
    language: "Langue",
  },
  common: {
    skipToContent: "Aller au contenu",
    keyFacts: "Données clés",
    faqTitle: "FAQ achats & conformité",
    ctaQuote: "Demander un devis volume",
    ctaSpecSheet: "Fiche technique",
    moqBadge: "Dès 20 unités · marque propre dès 500",
    learnMore: "En savoir plus",
    footerTagline:
      "Fabrication en marque de distributeur (private label) et OEM de matelas circulaires : versions en acier et polyester et une version en latex naturel. B2B uniquement : dès 20 unités sous notre marque Loop, marque de distributeur dès 500 unités. Fabriqué aux Pays-Bas.",
    footerDisclaimer:
      "Les spécifications sont indicatives et confirmées pour chaque commande dans la spécification technique et le devis. La conformité aux normes incendie est testée selon la norme définie pour chaque commande.",
    crossSectionTitle: "Anatomie en coupe",
    crossSectionCaption:
      "Coupe schématique de la construction circulaire. Le nombre de couches, le zonage des ressorts et les hauteurs sont configurés selon la spécification de votre marque de distributeur.",
    crossSectionLayers: [
      { name: "Coutil amovible", detail: "Housse en maille polyester zippée ; options de coutil supérieur lavable ; votre tissu et votre étiquette." },
      { name: "Couche de confort polyester", detail: "Couche de confort en fibre polyester / maille 3D. Sans mousse PU." },
      { name: "Liaison clipsable-déclipsable", detail: "Des liaisons mécaniques réversibles remplacent la colle permanente entre les couches." },
      { name: "Noyau en ressorts ensachés acier", detail: "Ressorts en acier ensachés individuellement, zonables pour la fermeté et le soutien." },
      { name: "Base & plate-bande polyester", detail: "Couche de base et plate-bande en polyester ; séparables dans le flux polyester." },
    ],
    mattressAlt: "Matelas circulaire sans marque pour marque de distributeur, construction ressorts ensachés acier et polyester",
    crossSectionAlt:
      "Schéma en coupe d'un matelas circulaire : coutil polyester amovible, couche de confort polyester, couche de liaison clipsable-déclipsable, noyau en ressorts ensachés acier, base polyester",
    notFoundTitle: "Page introuvable",
    notFoundBody: "La page demandée n'existe pas. Utilisez la navigation ou demandez un devis volume.",
  },
  comparison: {
    title: "Acier & polyester circulaire vs mousse PU collée conventionnelle",
    caption: "Comparaison de construction : matelas circulaire acier et polyester vs matelas conventionnel en mousse PU collée",
    headers: ["Critère", "Acier & polyester circulaire", "Mousse PU collée conventionnelle"],
    rows: [
      ["Matériaux principaux", "Ressorts ensachés acier + couches polyester", "Mousse polyuréthane, souvent associée à des textiles mixtes et des ressorts"],
      ["Teneur en mousse PU", "0 %", "Matériau principal de confort et/ou d'âme"],
      ["Adhésif permanent", "0 % — assemblage réversible clipsable-déclipsable", "Couches généralement collées entre elles"],
      ["Démontage en fin de vie", "Les couches se déclipsent ; acier et polyester se séparent proprement", "Couches collées difficiles à séparer ; souvent broyées"],
      ["Filière de fin de vie", "Conçu pour un recyclage en boucle fermée, de matelas à matelas", "Généralement incinération, mise en décharge ou décyclage"],
      ["Circulation de l'air", "Le noyau à ressorts ouvert et la maille 3D polyester permettent une ventilation traversante", "Les structures en mousse fermée limitent les échanges d'air"],
      ["Hygiène / entretien", "Coutil amovible ; options de coutil supérieur lavable", "Housses souvent fixes"],
      ["Données matières pour le DPP", "Nomenclature courte, couches mono-matériau", "Compositions complexes, multi-matériaux"],
      ["Production", "Assemblage robotisé aux Pays-Bas (UE)", "Variable selon le fabricant et le pays d’origine"],
    ],
  },
  tiers: {
    title: "Niveaux de commande",
    caption: "Niveaux de commande selon le volume : notre marque Loop et marque de distributeur",
    headers: ["", "Marque Loop", "Lancement", "Programme", "Accord-cadre"],
    rows: [
      ["Volume", "20–499 unités", "500–4 999 unités", "5 000–19 999 unités", "20 000+ unités / an (commandes échelonnées)"],
      ["Étiquettes de marque, étiquettes volantes & impression des emballages", "Notre marque Loop (sans votre marque)", "Inclus", "Inclus", "Inclus"],
      ["Tissu de coutil", "Coutil Loop standard", "Gamme sélectionnée, votre coloris & votre étiquette", "Sélection de tissu sur mesure", "Entièrement sur mesure / co-développé"],
      ["Fermeté & zonage", "Profils standard X/Y/I × souple, medium, ferme", "Profils de confort standard", "Zonage sur mesure par modèle", "Ingénierie de gamme multi-modèles"],
      ["Dimensions", "Tailles standard", "Tailles régionales standard", "Tailles standard + sur mesure", "Toute taille dans les limites techniques"],
      ["Essais aux normes incendie", "Sur demande par commande", "Une norme par commande", "Plusieurs marchés", "Programme multi-marchés"],
      ["Dossier données matières & DPP", "Nomenclature", "Nomenclature", "Nomenclature + instructions de recyclage", "Nomenclature + données structurées prêtes pour le DPP"],
    ],
    note: "Le périmètre des niveaux est indicatif. Le périmètre final, le délai et les prix sont confirmés dans votre devis. En dessous de 500 unités, les matelas portent notre marque Loop ; votre propre marque est possible à partir de 500 unités.",
  },
  cta: {
    title: "Prêt à spécifier votre gamme circulaire en marque de distributeur ?",
    body: "Indiquez votre volume, votre marché cible et votre norme incendie. Nous répondons avec une spécification technique et un devis volume. Dès 20 unités sous notre marque Loop ; marque de distributeur dès 500 unités.",
  },
  industriesTitle: "Nos clients",
  industryCards: [
    { title: "Hôtellerie & contract", body: "Groupes hôteliers et acheteurs contract qui renouvellent leurs matelas à grande échelle avec un produit valorisable et entretenable.", route: "hospitality" },
    { title: "Enseignes & marques de literie", body: "Marques qui lancent une ligne de matelas circulaires sous leur propre marque sans développer l'architecture en interne.", route: "retail" },
    { title: "Institutionnel & croisière", body: "Résidences étudiantes, hébergements à caractère médico-social et flottes de croisière aux besoins de literie à fort volume et forte rotation.", route: "privateLabel" },
    { title: "Durabilité & conformité", body: "Équipes qui préparent données produit et choix de conception en vue de l'ESPR et du passeport numérique des produits.", route: "espr" },
  ],
  pages: {
    home: {
      metaTitle: "Matelas circulaires B2B dès 20 unités · marque blanche dès 500",
      metaDescription:
        "Matelas circulaires B2B en marque blanche/OEM : ressorts ensachés acier + polyester, 0 % mousse PU, 0 % colle, assemblage réversible. Prêts ESPR/DPP. Dès 20 unités ; marque blanche dès 500.",
      breadcrumb: "Accueil",
      h1: "Matelas circulaires en marque de distributeur pour acheteurs volume",
      lead:
        "Une gamme circulaire sur une base de ressorts ensachés en acier zonés : deux versions uniquement en acier et polyester, sans mousse PU ni colle permanente, et une version en latex naturel. Les couches se clipsent et se déclipsent en fin de vie. Disponibles sous notre marque Loop dès 20 unités, ou sous votre marque dès 500 unités.",
      facts: [
        { label: "Commande minimale", value: "20 unités (marque propre 500)" },
        { label: "Matériaux", value: "Acier + polyester (version latex en option)" },
        { label: "Mousse PU / colle permanente", value: "0 % / 0 %" },
        { label: "Assemblage", value: "Clipsable-déclipsable réversible" },
        { label: "Modèle", value: "Uniquement marque de distributeur / OEM en B2B" },
        { label: "Cadre réglementaire", value: "ESPR et passeport numérique des produits (UE)" },
        { label: "Production", value: "Pays-Bas (UE), assemblage robotisé" },
      ],
      sections: [
        {
          id: "architecture",
          h2: "Une architecture de matelas conçue pour être démontée",
          paras: [
            "Les matelas conventionnels assemblent mousse, textiles et ressorts avec de l'adhésif, ce qui rend toute séparation propre peu praticable. L'architecture circulaire n'utilise que deux familles de matériaux — l'acier et le polyester — reliées par des liaisons mécaniques réversibles.",
            "En fin de vie, les couches se déclipsent. Les ressorts en acier rejoignent le recyclage de l'acier ; les couches en polyester forment un flux propre destiné à redevenir matière première pour de nouveaux composants de matelas.",
          ],
        },
        {
          id: "private-label",
          h2: "Votre marque, notre construction circulaire",
          paras: [
            "Nous fournissons la construction circulaire éprouvée sans marque et la configurons selon votre spécification : tissu de coutil, étiquettes, zonage de fermeté, dimensions, emballage et norme incendie régionale.",
          ],
          bullets: [
            "B2B uniquement — aucune vente aux particuliers",
            "Dès 20 unités par commande sous notre marque Loop ; marque de distributeur dès 500 unités",
            "Spécification technique et données matières fournies pour chaque commande",
          ],
        },
        {
          id: "production",
          h2: "Fabriqué aux Pays-Bas sur une ligne d’assemblage robotisée",
          paras: [
            "Chaque matelas est fabriqué aux Pays-Bas sur une ligne d’assemblage automatisée et robotisée. Chaque unité suit la même séquence de montage programmée : toutes les unités d’une commande sont assemblées selon la même spécification.",
          ],
          bullets: [
            "Montage reproductible : même séquence de couches et mêmes liaisons clipsables sur chaque unité",
            "Dimensions et fermeté constantes, dans les tolérances de votre spécification technique",
            "Production dans l’UE : certificat d’origine sur demande et circuit d’approvisionnement court vers les marchés européens",
          ],
        },
      ],
      faq: [
        { q: "Quelle est la quantité minimale de commande ?", a: "20 unités par commande sous notre marque Loop. La marque de distributeur (votre marque, étiquettes et emballage) commence à 500 unités par commande. Nous ne vendons pas aux particuliers." },
        { q: "Le matelas contient-il de la mousse PU ou de la colle ?", a: "Les deux versions acier et polyester contiennent 0 % de mousse polyuréthane et 0 % d'adhésif permanent ; leurs couches sont reliées par des liaisons réversibles clipsables-déclipsables. La version latex ajoute une couche de confort en latex naturel ; sa composition complète figure dans la fiche technique." },
        { q: "En quels matériaux le matelas est-il fabriqué ?", a: "Ressorts ensachés en acier et couches en polyester : confort, maille 3D, base et coutil. La version latex ajoute une couche de confort en latex naturel." },
        { q: "Le matelas peut-il porter notre propre marque ?", a: "Oui. Le produit est fourni sans marque et finalisé avec vos étiquettes, votre coutil, votre emballage et vos noms de modèles." },
        { q: "Le produit est-il préparé pour l'ESPR et le passeport numérique des produits ?", a: "La conception anticipe les priorités de l'ESPR : nomenclature courte, aucun assemblage permanent et couches mono-matériau séparables. Chaque commande inclut des données matières pouvant alimenter un DPP. Les exigences ESPR définitives pour les matelas dépendront du futur acte délégué." },
        { q: "Où les matelas sont-ils fabriqués ?", a: "Aux Pays-Bas, sur une ligne d’assemblage automatisée et robotisée. Un certificat d’origine est disponible sur demande." },
      ],
    },
    specifications: {
      metaTitle: "Spécifications techniques & coupe — Matelas acier & polyester",
      metaDescription:
        "Coupe et spécifications du matelas circulaire : ressorts ensachés acier, couches polyester, assemblage réversible, 0 % mousse PU, 0 % colle, coutil amovible.",
      breadcrumb: "Spécifications",
      h1: "Spécifications techniques & coupe",
      lead:
        "Description couche par couche de la construction circulaire acier et polyester. Tous les paramètres dimensionnels et de confort sont configurés pour chaque commande en marque de distributeur et confirmés dans la fiche de spécification technique.",
      facts: [
        { label: "Noyau", value: "Ressorts ensachés acier, zonables" },
        { label: "Confort & coutil", value: "Fibre polyester, maille 3D, coutil en maille" },
        { label: "Mousse PU", value: "0 %" },
        { label: "Adhésif permanent", value: "0 %" },
        { label: "Liaison des couches", value: "Clipsable-déclipsable réversible" },
        { label: "Normes incendie (par commande)", value: "EN 597-1/-2, BS 7177, autres sur demande" },
        { label: "Production", value: "Pays-Bas, assemblage robotisé" },
      ],
      sections: [
        {
          id: "steel",
          h2: "Noyau en ressorts ensachés acier",
          paras: [
            "Des ressorts en acier ensachés individuellement assurent un soutien à élasticité ponctuelle. Le zonage (p. ex. zones épaules, lombaires et jambes), le nombre de ressorts et la hauteur du noyau sont spécifiés par modèle.",
          ],
        },
        {
          id: "polyester",
          h2: "Couches de confort et textiles en polyester",
          paras: [
            "Le confort repose sur de la fibre polyester et des couches d'espacement en maille 3D plutôt que sur de la mousse. Maintenir les couches textiles dans la famille du polyester évite les flux de fibres mélangées en fin de vie.",
          ],
        },
        {
          id: "bonding",
          h2: "Assemblage réversible clipsable-déclipsable",
          paras: [
            "Les couches sont reliées mécaniquement, et non collées. Les liaisons assurent la tenue de l'ensemble à l'usage et se libèrent pour le démontage, la réparation ou le recyclage.",
          ],
        },
        {
          id: "ventilation",
          h2: "Ventilation et hygiène",
          bullets: [
            "Le noyau à ressorts ouvert laisse l'air circuler à travers le matelas",
            "Les couches en maille 3D polyester ont une structure ouverte, contrairement à la mousse fermée",
            "Coutil amovible zippé ; options de coutil supérieur lavable pour l'usage contract",
          ],
        },
        {
          id: "production",
          h2: "Production & constance",
          bullets: [
            "Fabriqué aux Pays-Bas (UE)",
            "Ligne d’assemblage automatisée et robotisée",
            "Même séquence de montage programmée pour chaque unité d’une commande",
            "Les tolérances de dimensions et de fermeté sont fixées par commande dans la spécification technique",
          ],
        },
      ],
      faq: [
        { q: "Quelles tailles de matelas sont disponibles ?", a: "Tailles standard UE, Royaume-Uni et États-Unis, ainsi que des dimensions sur mesure dans les limites techniques. Les tailles sont fixées pour chaque commande dans la fiche de spécification." },
        { q: "Comment la fermeté est-elle configurée ?", a: "Par le calibre des ressorts, le zonage des ressorts et la composition du confort polyester. Les profils de fermeté sont convenus par modèle et échantillonnés avant la production en série." },
        { q: "Quelles normes incendie peuvent être respectées ?", a: "La construction est spécifiée et testée pour chaque commande selon la norme requise, p. ex. EN 597-1 et EN 597-2 (UE), BS 7177 y compris Crib 5 lorsque la catégorie de risque l'exige (Royaume-Uni). Autres normes sur demande." },
        { q: "Le coutil est-il amovible et lavable ?", a: "Le coutil est amovible grâce à une fermeture à glissière. Des options de coutil supérieur lavable sont disponibles pour l'hôtellerie et les usages institutionnels." },
        { q: "Fournissez-vous une fiche de spécification technique ?", a: "Oui. Demandez-la par e-mail à hello@circularmattresses.com ; elle détaille la composition des couches, les matériaux, les dimensions et les normes d'essai de votre configuration." },
      ],
    },
    privateLabel: {
      metaTitle: "Matelas circulaires en marque blanche — Programme OEM, MOQ 500",
      metaDescription:
        "Programme marque de distributeur : coutil, étiquettes, zones de fermeté, tailles, emballage et norme incendie sur mesure, base acier & polyester. MOQ 500.",
      breadcrumb: "Marque de distributeur",
      h1: "Programme marque de distributeur (MOQ 500+)",
      lead:
        "Lancez une gamme de matelas 100 % circulaires sous votre propre marque sans développer la construction en interne. Vous définissez la marque, le marché et le confort ; nous concevons et produisons la construction circulaire.",
      facts: [
        { label: "Commande minimale", value: "500 unités par commande" },
        { label: "Personnalisable", value: "Coutil, étiquettes, zones, tailles, emballage" },
        { label: "Norme incendie", value: "Selon le marché cible" },
        { label: "Données fournies", value: "Nomenclature & instructions de recyclage" },
      ],
      sections: [
        {
          id: "process",
          h2: "Déroulement du programme",
          bullets: [
            "1. Demande de devis — volume, marché, norme incendie, tailles et confort visé",
            "2. Spécification technique et devis",
            "3. Prototypes avec votre coutil et vos étiquettes",
            "4. Validation et essais aux normes incendie pour votre marché",
            "5. Production en série et livraison selon les commandes échelonnées convenues",
          ],
        },
        {
          id: "custom",
          h2: "Ce que vous pouvez personnaliser",
          bullets: [
            "Tissu de coutil, coloris et motif de matelassage (à base de polyester)",
            "Étiquettes de marque, étiquettes réglementaires, étiquettes volantes et noms de modèles",
            "Profils de fermeté et zonage des ressorts",
            "Dimensions et hauteurs par région",
            "Emballage : à plat ou roulé lorsque la construction le permet, imprimé à votre marque",
            "Norme incendie régionale par marché",
          ],
        },
      ],
      faq: [
        { q: "Pouvons-nous commencer avec moins de 500 unités ?", a: "Oui. Dès 20 unités, nous livrons la même construction sous notre marque Loop, par exemple pour tester un marché ou équiper un site pilote. Votre propre marque, vos étiquettes et votre emballage sont possibles dès 500 unités par commande." },
        { q: "La MOQ de 500 unités peut-elle être répartie entre plusieurs tailles ?", a: "Oui, une commande peut combiner plusieurs tailles d'une même construction. Les règles de répartition sont confirmées dans le devis." },
        { q: "Nos clients verront-ils votre marque ?", a: "Non. Le produit est fourni entièrement sans marque et finalisé uniquement avec votre marque." },
        { q: "Sommes-nous propriétaires des noms de modèles et des designs ?", a: "Vos actifs de marque, noms et designs de coutil restent les vôtres. La construction circulaire sous-jacente est fournie dans le cadre du contrat d'approvisionnement." },
        { q: "Pouvons-nous commander des échantillons avant de nous engager ?", a: "Oui. Des prototypes dans votre configuration font partie du programme avant la production en série." },
        { q: "Notre emballage peut-il indiquer « Fabriqué aux Pays-Bas » ?", a: "Les matelas sont fabriqués aux Pays-Bas ; un certificat d’origine est disponible pour chaque commande. Vérifiez les règles de marquage d’origine de vos marchés avant impression." },
      ],
    },
    hospitality: {
      metaTitle: "Matelas circulaires pour hôtels — Fourniture en volume contract",
      metaDescription:
        "Matelas circulaires pour groupes hôteliers et acheteurs contract : acier & polyester, 0 % mousse PU, coutil amovible lavable, normes incendie. Dès 20 unités.",
      breadcrumb: "Hôtellerie",
      h1: "Fourniture en volume pour l'hôtellerie & le contract",
      lead:
        "Matelas circulaires pour groupes hôteliers, résidences hôtelières et aménagements contract : entretenables à l'usage, séparables en fin de vie et spécifiés selon les normes incendie contract.",
      facts: [
        { label: "Commande minimale", value: "20 unités (marque propre 500)" },
        { label: "Normes incendie contract", value: "EN 597-1/-2, BS 7177 (par commande)" },
        { label: "Coutil", value: "Amovible ; options de coutil supérieur lavable" },
        { label: "Fin de vie", value: "Déclipsage → flux acier + polyester" },
      ],
      sections: [
        {
          id: "why",
          h2: "Pourquoi les acheteurs hôteliers choisissent le circulaire",
          bullets: [
            "Les cycles de renouvellement produisent de la matière valorisable plutôt que des déchets encombrants",
            "Le coutil amovible facilite les protocoles d'hygiène et prolonge la durée de service",
            "Les données matières alimentent le reporting Scope 3 et les publications ESG",
            "Une même spécification peut être déployée sur plusieurs établissements et marchés",
          ],
        },
        {
          id: "rollout",
          h2: "Déploiements sur plusieurs établissements",
          paras: [
            "Les accords-cadres permettent des commandes échelonnées par établissement ou par vague de rénovation, avec une spécification fixe et une expérience client homogène sur l'ensemble du portefeuille.",
          ],
        },
      ],
      faq: [
        { q: "Pouvez-vous livrer par phases dans le cadre d'un programme de rénovation ?", a: "Oui. Les commandes-cadres permettent des commandes échelonnées planifiées ; le minimum (20 unités, ou 500 unités en marque de distributeur) s'applique par commande ou par accord-cadre, selon ce qui est convenu dans le devis." },
        { q: "Quelle norme incendie s'applique aux hôtels ?", a: "Cela dépend du pays. Au Royaume-Uni, BS 7177 avec la catégorie de risque définie par l'établissement ; dans l'UE, généralement EN 597-1/-2 ainsi que les règles nationales. Nous testons selon la norme que vous spécifiez." },
        { q: "Le matelas est-il compatible avec nos sommiers existants ?", a: "Les dimensions et hauteurs sont configurées pour chaque commande afin de s'adapter à vos sommiers et surmatelas." },
        { q: "Que deviennent les matelas en fin de vie ?", a: "Ils sont conçus pour être déclipsés et séparés en acier et polyester. La logistique de reprise en fin de vie peut être discutée contrat par contrat." },
      ],
    },
    retail: {
      metaTitle: "Ligne de matelas circulaires en marque blanche pour enseignes",
      metaDescription:
        "Votre ligne de matelas circulaires sous votre marque : acier & polyester, 0 % mousse PU, 0 % colle, assemblage réversible. Dès 500 unités, données ESPR/DPP.",
      breadcrumb: "Marques de distribution",
      h1: "Enseignes & marques de literie lançant des lignes circulaires",
      lead:
        "Ajoutez à votre gamme un matelas circulaire crédible, dont la construction est vérifiable par sa composition matières — acier et polyester, sans mousse, sans colle permanente — et un dossier de données pour étayer vos allégations produit.",
      facts: [
        { label: "Commande minimale", value: "20 unités (marque propre 500)" },
        { label: "Marque", value: "Uniquement la vôtre (fourniture entièrement sans marque)" },
        { label: "Justification des allégations", value: "Nomenclature par modèle" },
        { label: "Gamme", value: "D'un modèle unique à des lignes multi-modèles" },
        { label: "Origine", value: "Fabriqué aux Pays-Bas" },
      ],
      sections: [
        {
          id: "claims",
          h2: "Des allégations produit que vous pouvez justifier",
          paras: [
            "Les règles européennes sur les allégations environnementales se durcissent. Des allégations telles que « 0 % mousse PU » et « sans colle permanente » sont vérifiables à partir de la nomenclature, que nous fournissons par modèle. Les allégations de recyclabilité doivent se référer à la filière de recyclage effectivement disponible sur vos marchés de vente.",
          ],
        },
        {
          id: "range",
          h2: "Construisez une gamme, pas une seule référence",
          bullets: [
            "Niveaux de confort via le zonage des ressorts et la composition du confort polyester",
            "Variantes de coutil et de matelassage par niveau",
            "Tailles et normes incendie propres à chaque marché à partir d'une seule construction",
          ],
        },
      ],
      faq: [
        { q: "Pouvons-nous vendre le matelas en ligne directement aux consommateurs sous notre marque ?", a: "Oui, votre marque peut vendre aux consommateurs. Nous vous livrons uniquement en volume (B2B, marque de distributeur à partir de 500 unités)." },
        { q: "Le matelas peut-il être livré roulé pour l'e-commerce ?", a: "Le format d'emballage dépend de la construction finale et est confirmé dans la spécification technique." },
        { q: "Quelle documentation recevons-nous pour nos allégations marketing ?", a: "Une nomenclature par modèle et, selon le niveau, des instructions de recyclage et des données structurées adaptées à un passeport numérique des produits." },
        { q: "Pouvons-nous créer plusieurs niveaux de confort ?", a: "Oui. Les niveaux de fermeté sont obtenus par le zonage des ressorts et la composition de la couche de confort polyester." },
      ],
    },
    espr: {
      metaTitle: "ESPR & passeport numérique des produits pour matelas (UE)",
      metaDescription:
        "Ce que l'ESPR et le passeport numérique des produits impliquent pour l'achat de matelas, et comment une construction circulaire acier & polyester s'y prépare.",
      breadcrumb: "ESPR & DPP (UE)",
      h1: "Matelas : se préparer à l'ESPR et au passeport numérique des produits",
      lead:
        "Le règlement européen sur l'écoconception des produits durables (ESPR) fixera des exigences par produit en matière de durabilité, de recyclabilité et d'information. Les matelas figurent sur la liste des produits prioritaires de la Commission. Ce guide résume ce à quoi les acheteurs doivent se préparer.",
      facts: [
        { label: "Règlement", value: "ESPR — Règlement (UE) 2024/1781" },
        { label: "En vigueur depuis le", value: "18 juillet 2024" },
        { label: "Matelas", value: "Produit prioritaire du plan de travail 2025–2030" },
        { label: "Application indicative", value: "Vers 2030/2031 (selon l'acte délégué)" },
        { label: "Passeport numérique des produits", value: "Obligatoire lorsque l'acte délégué le prévoit" },
      ],
      sections: [
        {
          id: "what",
          h2: "Ce qu'est l'ESPR",
          paras: [
            "L'ESPR est un règlement-cadre. Il s'applique à un groupe de produits dès que la Commission adopte un acte délégué fixant les exigences pour ce groupe. Ces exigences peuvent porter sur la durabilité, la réparabilité, le contenu recyclé, la recyclabilité, la présence de substances préoccupantes et l'information produit via un passeport numérique des produits.",
          ],
        },
        {
          id: "timeline",
          h2: "Repères de calendrier",
          bullets: [
            "Juillet 2024 — entrée en vigueur de l'ESPR",
            "Avril 2025 — le premier plan de travail ESPR (2025–2030) cite les matelas parmi les produits prioritaires",
            "Étape suivante — étude préparatoire et acte délégué pour les matelas",
            "Vers 2030/2031 — application indicative des exigences pour les matelas (l'acte délégué fixe la date effective, en général au moins 18 mois après son adoption)",
          ],
        },
        {
          id: "dpp",
          h2: "Passeport numérique des produits : les données à préparer",
          bullets: [
            "Identifiant unique du produit par modèle ou par lot",
            "Composition matières / nomenclature",
            "Informations sur les substances préoccupantes",
            "Instructions de démontage et de fin de vie",
            "Documentation de conformité (p. ex. essais incendie)",
          ],
        },
        {
          id: "design",
          h2: "Comment la construction circulaire vous prépare",
          paras: [
            "Les choix de conception faits aujourd'hui déterminent le coût de la conformité demain. Une construction en deux matériaux, sans assemblage permanent, simplifie les instructions de démontage, l'évaluation de la recyclabilité et les données du DPP. Elle ne peut pas anticiper des exigences qui ne sont pas encore adoptées, mais elle supprime les problèmes les plus difficiles : les composites multi-matériaux collés et la mousse PU.",
          ],
        },
      ],
      faq: [
        { q: "Les exigences ESPR pour les matelas s'appliquent-elles aujourd'hui ?", a: "Non. L'ESPR est en vigueur, mais les exigences propres aux matelas ne s'appliqueront qu'après l'adoption d'un acte délégué pour les matelas et l'arrivée de sa date d'application." },
        { q: "Quand le passeport numérique des produits sera-t-il obligatoire pour les matelas ?", a: "Lorsque l'acte délégué relatif aux matelas l'exigera et sera applicable. Les prévisions du secteur tablent généralement sur 2030/2031 environ ; la date légale sera fixée dans l'acte." },
        { q: "L'ESPR s'applique-t-il aux produits vendus en B2B ?", a: "L'ESPR s'applique aux produits mis sur le marché de l'UE, y compris ceux vendus entre entreprises." },
        { q: "Une construction circulaire garantit-elle la conformité à l'ESPR ?", a: "Aucune construction ne peut garantir la conformité à des exigences qui ne sont pas encore publiées. La construction circulaire est conçue pour s'aligner sur les priorités documentées de l'ESPR : recyclabilité, absence de composites difficiles à séparer et transparence des données matières." },
      ],
    },
    logistics: LOGISTICS["fr-fr"],
    about: ABOUT["fr-fr"],
    rfq: {
      metaTitle: "Devis volume — Matelas circulaires (dès 20 unités)",
      metaDescription:
        "Demandez un devis volume ou une fiche technique pour des matelas circulaires en marque de distributeur. B2B uniquement, dès 20 unités ; marque de distributeur dès 500 unités.",
      breadcrumb: "Demander un devis",
      h1: "Demander un devis volume ou une fiche technique",
      lead:
        "Indiquez votre volume, votre marché cible et votre norme incendie. Nous répondons avec une spécification technique et un devis. B2B uniquement — dès 20 unités sous notre marque Loop, marque de distributeur dès 500 unités.",
      facts: [
        { label: "Commande minimale", value: "20 unités (marque propre 500)" },
        { label: "Qui peut demander", value: "Entreprises uniquement" },
        { label: "Vous recevez", value: "Fiche technique + devis" },
      ],
      sections: [],
      faq: [
        { q: "Pouvons-nous commander moins de 500 unités ?", a: "Oui, dès 20 unités par commande. En dessous de 500 unités, les matelas portent notre marque Loop ; la marque de distributeur avec votre propre marque commence à 500 unités." },
        { q: "Quelles informations accélèrent le devis ?", a: "Volume par taille, marché(s) cible(s), norme incendie requise, profil de confort et préférence d'emballage." },
      ],
    },
  },
  form: {
    requestType: "Je souhaite recevoir",
    requestTypes: [
      { value: "quote", label: "Un devis volume" },
      { value: "spec-sheet", label: "Une fiche de spécification technique" },
    ],
    company: "Raison sociale",
    name: "Nom et prénom",
    email: "E-mail professionnel",
    emailHint: "Merci d'utiliser l'adresse e-mail de votre entreprise.",
    country: "Pays",
    industry: "Secteur d'activité",
    industries: [
      { value: "hospitality", label: "Hôtellerie / groupe hôtelier" },
      { value: "retail", label: "Distribution / marque de literie" },
      { value: "institutional", label: "Institutionnel / résidences étudiantes" },
      { value: "cruise", label: "Croisière / maritime" },
      { value: "distributor", label: "Distributeur / grossiste" },
      { value: "other", label: "Autre" },
    ],
    volume: "Volume de commande estimé (unités)",
    volumeHint: "Minimum 20 unités (notre marque Loop). Marque de distributeur dès 500 unités.",
    volumeError: "La quantité minimale de commande est de 20 unités.",
    market: "Marché cible",
    markets: [
      { value: "eu", label: "Union européenne" },
      { value: "uk", label: "Royaume-Uni" },
      { value: "north-america", label: "Amérique du Nord" },
      { value: "middle-east", label: "Moyen-Orient" },
      { value: "apac", label: "Asie-Pacifique" },
      { value: "other", label: "Autre / plusieurs" },
    ],
    fireStandard: "Norme incendie",
    fireStandards: [
      { value: "en-597", label: "EN 597-1 / EN 597-2" },
      { value: "bs-7177", label: "BS 7177 (y compris Crib 5 si requis)" },
      { value: "other", label: "Autre (à préciser dans les remarques)" },
      { value: "unknown", label: "Pas encore déterminée" },
    ],
    sizes: "Tailles",
    sizesPlaceholder: "p. ex. 90×200 cm : 1 200 unités ; 160×200 cm : 800 unités",
    notes: "Remarques",
    notesPlaceholder: "Profil de confort, emballage, calendrier, commandes échelonnées sur accord-cadre…",
    consent: "J'accepte que mes données soient utilisées pour répondre à cette demande.",
    submit: "Envoyer la demande",
    sending: "Envoi en cours…",
    success: "Merci. Votre demande a bien été reçue ; nous vous répondrons par e-mail.",
    error: "Une erreur s'est produite. Veuillez vérifier les champs et réessayer.",
    required: "obligatoire",
    select: "Sélectionner…",
  },
};

export default fr;
