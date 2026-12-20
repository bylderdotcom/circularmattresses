import type { Locale } from "@/lib/i18n";
import type { PageCopy } from "./types";

/**
 * Logistics & worldwide delivery page.
 * Deliberately general: no lead times, unit counts per container, offered Incoterms or packing method
 * are stated until they are confirmed by the business. Those are "confirmed per quotation".
 */
export const LOGISTICS_NAV: Record<Locale, string> = {
  en: "Logistics",
  "de-de": "Logistik",
  "fr-fr": "Logistique",
  "nl-nl": "Logistiek",
};

export const LOGISTICS: Record<Locale, PageCopy> = {
  en: {
    metaTitle: "Logistics & Worldwide Delivery of Private Label Mattresses",
    metaDescription:
      "How bulk private label mattress orders (MOQ 2,000 units) are shipped from the Netherlands: Incoterms® 2020, road and sea-container freight, export and origin documents, phased rollouts.",
    breadcrumb: "Logistics",
    h1: "Logistics and worldwide delivery",
    lead: "Every order is produced in the Netherlands and shipped to your warehouse, distribution centre or project site. Delivery terms, transport mode and documents are agreed per order and fixed in the quotation, so landed cost and responsibilities are clear before production starts.",
    facts: [
      { label: "Ships from", value: "The Netherlands (EU)" },
      { label: "Delivery terms", value: "Incoterms® 2020, agreed per order" },
      { label: "Transport", value: "Road freight (Europe), sea container (worldwide)" },
      { label: "Documents", value: "Commercial invoice, packing list, certificate of origin" },
      { label: "Customs heading", value: "HS 9404 (mattresses); exact code per build" },
      { label: "Minimum order", value: "2,000 units per order" },
    ],
    sections: [
      {
        id: "origin",
        h2: "Shipped from the Netherlands",
        paras: [
          "Mattresses are built on an automated assembly line in the Netherlands. From there, the Dutch road network reaches most of Western Europe, and the deep-sea ports of Rotterdam and Antwerp connect to container lines serving every continent.",
          "Because production and dispatch are in the EU, deliveries to EU member states move within the single market: no customs clearance or import duty, and B2B invoicing under the intra-EU VAT rules.",
        ],
      },
      {
        id: "incoterms",
        h2: "Delivery terms (Incoterms® 2020)",
        paras: [
          "The Incoterm in your quotation defines where our responsibility ends and yours begins: who arranges and pays the main transport, insurance, export and import clearance, and duties. Which term fits depends on your destination and whether you work with your own freight forwarder.",
        ],
        bullets: [
          "EXW / FCA: you or your forwarder collect from the Netherlands; you control the main freight.",
          "FOB / CIF (sea freight): goods are loaded at the Dutch or Belgian port of departure; with CIF the main sea freight and insurance are arranged by the seller.",
          "DAP: delivered to your named address or port, import clearance and duties for the buyer.",
          "DDP: delivered with import clearance and duties included, where feasible for the destination.",
        ],
      },
      {
        id: "modes",
        h2: "Road freight in Europe, sea containers worldwide",
        bullets: [
          "Europe: palletised road freight in full or part truckloads, delivered to your warehouse, distribution centre or project site.",
          "Outside Europe: full container loads (20 ft, 40 ft or 40 ft high cube) from Rotterdam or Antwerp to your port of discharge, with onward delivery if agreed.",
          "Load plans per container are calculated per build, size and packing method and shared with the quotation.",
        ],
      },
      {
        id: "packing",
        h2: "Packed and labelled for your brand",
        paras: [
          "Mattresses are protectively wrapped and labelled under your brand, with your product names, barcodes (EAN/GTIN), care labels and carton or pallet labels in the languages of your market. Packing method and label set are fixed in the technical spec sheet for each build.",
        ],
      },
      {
        id: "documents",
        h2: "Export, origin and compliance documents",
        bullets: [
          "Commercial invoice and packing list for every shipment.",
          "Certificate of origin stating EU (Netherlands) origin, for markets that grant tariff preferences or require proof of origin.",
          "Transport document: CMR consignment note for road freight, bill of lading for sea freight.",
          "Fire-safety test reports for the standard of your market, and product data for the Digital Product Passport as EU requirements apply.",
          "Customs classification under HS heading 9404 (mattresses), with the exact code confirmed per build.",
        ],
      },
      {
        id: "rollout",
        h2: "Phased deliveries and rollouts",
        paras: [
          "Large orders do not have to arrive at once. Delivery schedules can be planned per destination, for example per country distribution centre, per store region or per hotel opening, and fixed in the order confirmation.",
          "Specify destinations, volumes per drop and target dates in your request for quotation, and we return a delivery plan alongside the price.",
        ],
      },
      {
        id: "reverse",
        h2: "Return flows at end of life",
        paras: [
          "The click-unclick construction means a mattress can be taken apart into its material streams. For buyers who want to close the loop, return logistics for end-of-life mattresses can be discussed per contract.",
        ],
      },
    ],
    faq: [
      { q: "Do you deliver outside the European Union?", a: "Yes. Orders outside Europe are typically shipped as full container loads from Rotterdam or Antwerp. The Incoterm, port of discharge and any onward delivery are agreed in the quotation." },
      { q: "Which Incoterms do you work with?", a: "Delivery terms follow Incoterms® 2020 and are agreed per order, depending on destination and whether you use your own forwarder. The agreed term is stated in the quotation and the order confirmation." },
      { q: "Do I pay import duties within the EU?", a: "No. Mattresses produced in the Netherlands move within the EU single market without customs duties. B2B invoices follow the intra-EU VAT rules. Outside the EU, duties depend on the destination country and the HS code." },
      { q: "Can a 2,000-unit order be delivered in phases?", a: "Yes. The minimum order is 2,000 units per order, and deliveries can be split over several destinations or dates as agreed in the order confirmation." },
      { q: "What are the lead time and transit time?", a: "They depend on build, volume, customisation and destination. Production lead time and the planned delivery dates are confirmed in the quotation." },
      { q: "Which documents come with a shipment?", a: "A commercial invoice, packing list and transport document (CMR or bill of lading), plus a certificate of origin and test reports where your market requires them." },
    ],
  },

  "de-de": {
    metaTitle: "Logistik & weltweite Lieferung von Private-Label-Matratzen",
    metaDescription:
      "Wie Private-Label-Matratzen in großen Mengen (MOQ 2.000 Stück) aus den Niederlanden geliefert werden: Incoterms® 2020, Lkw- und Containerfracht, Export- und Ursprungsdokumente, gestaffelte Rollouts.",
    breadcrumb: "Logistik",
    h1: "Logistik und weltweite Lieferung",
    lead: "Jeder Auftrag wird in den Niederlanden produziert und an Ihr Lager, Distributionszentrum oder Projekt geliefert. Lieferbedingungen, Transportart und Dokumente werden je Auftrag vereinbart und im Angebot festgelegt, damit Einstandskosten und Verantwortlichkeiten vor Produktionsbeginn klar sind.",
    facts: [
      { label: "Versand ab", value: "Niederlande (EU)" },
      { label: "Lieferbedingungen", value: "Incoterms® 2020, je Auftrag vereinbart" },
      { label: "Transport", value: "Lkw (Europa), Seecontainer (weltweit)" },
      { label: "Dokumente", value: "Handelsrechnung, Packliste, Ursprungszeugnis" },
      { label: "Zolltarif", value: "HS 9404 (Matratzen); genaue Nummer je Ausführung" },
      { label: "Mindestmenge", value: "2.000 Stück je Auftrag" },
    ],
    sections: [
      {
        id: "origin",
        h2: "Versand aus den Niederlanden",
        paras: [
          "Die Matratzen werden auf einer automatisierten Montagelinie in den Niederlanden gefertigt. Von dort erreicht das niederländische Straßennetz den Großteil Westeuropas, und die Seehäfen Rotterdam und Antwerpen sind an Containerlinien zu allen Kontinenten angebunden.",
          "Da Produktion und Versand in der EU stattfinden, bewegen sich Lieferungen in EU-Mitgliedstaaten im Binnenmarkt: keine Zollabfertigung, keine Einfuhrzölle und B2B-Rechnungsstellung nach den innergemeinschaftlichen Umsatzsteuerregeln.",
        ],
      },
      {
        id: "incoterms",
        h2: "Lieferbedingungen (Incoterms® 2020)",
        paras: [
          "Der Incoterm im Angebot legt fest, wo unsere Verantwortung endet und Ihre beginnt: wer den Haupttransport, die Versicherung, die Aus- und Einfuhrabfertigung und die Zölle organisiert und bezahlt. Welche Klausel passt, hängt vom Bestimmungsort ab und davon, ob Sie mit einem eigenen Spediteur arbeiten.",
        ],
        bullets: [
          "EXW / FCA: Sie oder Ihr Spediteur holen in den Niederlanden ab; Sie steuern den Hauptlauf.",
          "FOB / CIF (Seefracht): Verladung im niederländischen oder belgischen Abgangshafen; bei CIF organisiert der Verkäufer Seefracht und Versicherung.",
          "DAP: Lieferung an Ihre benannte Adresse oder Ihren Hafen; Einfuhrabfertigung und Zölle trägt der Käufer.",
          "DDP: Lieferung verzollt, inklusive Einfuhrabgaben, sofern für das Zielland umsetzbar.",
        ],
      },
      {
        id: "modes",
        h2: "Lkw in Europa, Seecontainer weltweit",
        bullets: [
          "Europa: palettierte Lkw-Fracht als Komplett- oder Teilladung an Ihr Lager, Distributionszentrum oder Projekt.",
          "Außerhalb Europas: volle Containerladungen (20 ft, 40 ft oder 40 ft High Cube) ab Rotterdam oder Antwerpen bis zu Ihrem Bestimmungshafen, auf Wunsch mit Nachlauf.",
          "Ladepläne je Container werden je Ausführung, Größe und Verpackungsart berechnet und mit dem Angebot geteilt.",
        ],
      },
      {
        id: "packing",
        h2: "Verpackt und etikettiert für Ihre Marke",
        paras: [
          "Die Matratzen werden schützend verpackt und unter Ihrer Marke etikettiert: mit Ihren Produktnamen, Barcodes (EAN/GTIN), Pflegeetiketten sowie Karton- oder Palettenetiketten in den Sprachen Ihres Marktes. Verpackungsart und Etikettensatz werden je Ausführung im technischen Datenblatt festgelegt.",
        ],
      },
      {
        id: "documents",
        h2: "Export-, Ursprungs- und Konformitätsdokumente",
        bullets: [
          "Handelsrechnung und Packliste für jede Sendung.",
          "Ursprungszeugnis mit EU-Ursprung (Niederlande) für Märkte mit Zollpräferenzen oder Ursprungsnachweispflicht.",
          "Transportdokument: CMR-Frachtbrief für Lkw-Fracht, Konnossement (Bill of Lading) für Seefracht.",
          "Brandschutz-Prüfberichte für die Norm Ihres Marktes sowie Produktdaten für den Digitalen Produktpass, sobald die EU-Anforderungen gelten.",
          "Zolltarifliche Einreihung unter HS-Position 9404 (Matratzen); die genaue Nummer wird je Ausführung bestätigt.",
        ],
      },
      {
        id: "rollout",
        h2: "Gestaffelte Lieferungen und Rollouts",
        paras: [
          "Große Aufträge müssen nicht auf einmal ankommen. Lieferpläne lassen sich je Ziel planen, etwa je Länder-Distributionszentrum, Filialregion oder Hoteleröffnung, und werden in der Auftragsbestätigung festgelegt.",
          "Nennen Sie in Ihrer Angebotsanfrage Lieferorte, Mengen je Abruf und Zieltermine; Sie erhalten mit dem Preis einen Lieferplan.",
        ],
      },
      {
        id: "reverse",
        h2: "Rückführung am Lebensende",
        paras: [
          "Dank der Klick-Konstruktion lässt sich eine Matratze in ihre Materialströme zerlegen. Für Käufer, die den Kreislauf schließen möchten, kann eine Rücknahmelogistik für Altmatratzen je Vertrag besprochen werden.",
        ],
      },
    ],
    faq: [
      { q: "Liefern Sie auch außerhalb der Europäischen Union?", a: "Ja. Aufträge außerhalb Europas werden in der Regel als volle Containerladung ab Rotterdam oder Antwerpen verschifft. Incoterm, Bestimmungshafen und ein eventueller Nachlauf werden im Angebot vereinbart." },
      { q: "Mit welchen Incoterms arbeiten Sie?", a: "Die Lieferbedingungen folgen den Incoterms® 2020 und werden je Auftrag vereinbart, abhängig vom Zielort und davon, ob Sie einen eigenen Spediteur einsetzen. Die vereinbarte Klausel steht im Angebot und in der Auftragsbestätigung." },
      { q: "Fallen innerhalb der EU Einfuhrzölle an?", a: "Nein. In den Niederlanden gefertigte Matratzen bewegen sich zollfrei im EU-Binnenmarkt. B2B-Rechnungen folgen den innergemeinschaftlichen Umsatzsteuerregeln. Außerhalb der EU hängen Zölle vom Zielland und vom HS-Code ab." },
      { q: "Kann ein Auftrag über 2.000 Stück gestaffelt geliefert werden?", a: "Ja. Die Mindestmenge beträgt 2.000 Stück je Auftrag; Lieferungen können gemäß Auftragsbestätigung auf mehrere Ziele oder Termine aufgeteilt werden." },
      { q: "Wie lang sind Lieferzeit und Transitzeit?", a: "Das hängt von Ausführung, Menge, Individualisierung und Zielort ab. Produktionsvorlauf und geplante Liefertermine werden im Angebot bestätigt." },
      { q: "Welche Dokumente begleiten eine Sendung?", a: "Handelsrechnung, Packliste und Transportdokument (CMR oder Konnossement), dazu ein Ursprungszeugnis und Prüfberichte, sofern Ihr Markt diese verlangt." },
    ],
  },

  "fr-fr": {
    metaTitle: "Logistique et livraison mondiale de matelas en marque propre",
    metaDescription:
      "Comment les commandes de matelas en marque propre (MOQ 2\u00a0000 unités) sont expédiées depuis les Pays-Bas\u202f: Incoterms® 2020, transport routier et conteneur maritime, documents d’export et d’origine, déploiements échelonnés.",
    breadcrumb: "Logistique",
    h1: "Logistique et livraison dans le monde entier",
    lead: "Chaque commande est produite aux Pays-Bas et livrée à votre entrepôt, centre de distribution ou site de projet. Conditions de livraison, mode de transport et documents sont convenus par commande et fixés dans le devis, pour que le coût rendu et les responsabilités soient clairs avant le lancement de la production.",
    facts: [
      { label: "Expédition depuis", value: "Pays-Bas (UE)" },
      { label: "Conditions de livraison", value: "Incoterms® 2020, convenus par commande" },
      { label: "Transport", value: "Route (Europe), conteneur maritime (monde)" },
      { label: "Documents", value: "Facture commerciale, liste de colisage, certificat d’origine" },
      { label: "Position douanière", value: "SH 9404 (matelas)\u202f; code exact par version" },
      { label: "Commande minimale", value: "2\u00a0000 unités par commande" },
    ],
    sections: [
      {
        id: "origin",
        h2: "Expédié depuis les Pays-Bas",
        paras: [
          "Les matelas sont assemblés sur une ligne automatisée aux Pays-Bas. De là, le réseau routier néerlandais dessert l’essentiel de l’Europe de l’Ouest, et les ports de Rotterdam et d’Anvers sont reliés à des lignes de conteneurs vers tous les continents.",
          "La production et l’expédition ayant lieu dans l’UE, les livraisons vers les États membres circulent dans le marché unique\u202f: pas de dédouanement ni de droits d’importation, et une facturation B2B selon les règles de TVA intracommunautaire.",
        ],
      },
      {
        id: "incoterms",
        h2: "Conditions de livraison (Incoterms® 2020)",
        paras: [
          "L’Incoterm du devis définit où s’arrête notre responsabilité et où commence la vôtre\u202f: qui organise et paie le transport principal, l’assurance, les formalités d’export et d’import et les droits. Le bon choix dépend de la destination et du fait que vous travailliez ou non avec votre propre transitaire.",
        ],
        bullets: [
          "EXW / FCA\u202f: vous ou votre transitaire enlevez la marchandise aux Pays-Bas\u202f; vous pilotez le transport principal.",
          "FOB / CIF (maritime)\u202f: chargement au port de départ néerlandais ou belge\u202f; en CIF, le fret maritime et l’assurance sont organisés par le vendeur.",
          "DAP\u202f: livraison à l’adresse ou au port convenu, dédouanement import et droits à la charge de l’acheteur.",
          "DDP\u202f: livraison dédouanée, droits compris, lorsque la destination le permet.",
        ],
      },
      {
        id: "modes",
        h2: "Route en Europe, conteneurs maritimes dans le monde",
        bullets: [
          "Europe\u202f: transport routier palettisé en camion complet ou en groupage, livré à votre entrepôt, centre de distribution ou site de projet.",
          "Hors d’Europe\u202f: conteneurs complets (20 pieds, 40 pieds ou 40 pieds high cube) depuis Rotterdam ou Anvers jusqu’à votre port de déchargement, avec post-acheminement si convenu.",
          "Les plans de chargement par conteneur sont calculés par version, taille et mode d’emballage, et transmis avec le devis.",
        ],
      },
      {
        id: "packing",
        h2: "Emballé et étiqueté pour votre marque",
        paras: [
          "Les matelas sont emballés pour être protégés et étiquetés sous votre marque\u202f: noms de produits, codes-barres (EAN/GTIN), étiquettes d’entretien et étiquettes de carton ou de palette dans les langues de votre marché. Le mode d’emballage et le jeu d’étiquettes sont fixés dans la fiche technique de chaque version.",
        ],
      },
      {
        id: "documents",
        h2: "Documents d’export, d’origine et de conformité",
        bullets: [
          "Facture commerciale et liste de colisage pour chaque expédition.",
          "Certificat d’origine UE (Pays-Bas) pour les marchés qui accordent des préférences tarifaires ou exigent une preuve d’origine.",
          "Document de transport\u202f: lettre de voiture CMR pour la route, connaissement (bill of lading) pour le maritime.",
          "Rapports d’essais au feu selon la norme de votre marché, et données produit pour le passeport numérique des produits à mesure que les exigences de l’UE s’appliquent.",
          "Classement douanier sous la position SH 9404 (matelas), code exact confirmé par version.",
        ],
      },
      {
        id: "rollout",
        h2: "Livraisons échelonnées et déploiements",
        paras: [
          "Une grande commande n’a pas à arriver en une seule fois. Le calendrier de livraison peut être planifié par destination, par exemple par centre de distribution national, par région de magasins ou par ouverture d’hôtel, et fixé dans la confirmation de commande.",
          "Indiquez dans votre demande de devis les destinations, les volumes par livraison et les dates cibles\u202f: nous vous renvoyons un plan de livraison avec le prix.",
        ],
      },
      {
        id: "reverse",
        h2: "Flux retour en fin de vie",
        paras: [
          "La construction à clipser permet de démonter un matelas par flux de matériaux. Pour les acheteurs qui souhaitent boucler la boucle, une logistique de reprise des matelas en fin de vie peut être étudiée par contrat.",
        ],
      },
    ],
    faq: [
      { q: "Livrez-vous en dehors de l’Union européenne\u202f?", a: "Oui. Les commandes hors d’Europe sont généralement expédiées en conteneurs complets depuis Rotterdam ou Anvers. L’Incoterm, le port de déchargement et un éventuel post-acheminement sont convenus dans le devis." },
      { q: "Avec quels Incoterms travaillez-vous\u202f?", a: "Les conditions de livraison suivent les Incoterms® 2020 et sont convenues par commande, selon la destination et selon que vous utilisez votre propre transitaire. Le terme retenu figure dans le devis et dans la confirmation de commande." },
      { q: "Y a-t-il des droits d’importation dans l’UE\u202f?", a: "Non. Les matelas produits aux Pays-Bas circulent dans le marché unique sans droits de douane. Les factures B2B suivent les règles de TVA intracommunautaire. Hors UE, les droits dépendent du pays de destination et du code SH." },
      { q: "Une commande de 2\u00a0000 unités peut-elle être livrée en plusieurs fois\u202f?", a: "Oui. Le minimum est de 2\u00a0000 unités par commande, et les livraisons peuvent être réparties sur plusieurs destinations ou dates, comme convenu dans la confirmation de commande." },
      { q: "Quels sont les délais de production et de transport\u202f?", a: "Ils dépendent de la version, du volume, de la personnalisation et de la destination. Le délai de production et les dates de livraison prévues sont confirmés dans le devis." },
      { q: "Quels documents accompagnent une expédition\u202f?", a: "Une facture commerciale, une liste de colisage et un document de transport (CMR ou connaissement), plus un certificat d’origine et des rapports d’essais lorsque votre marché les exige." },
    ],
  },

  "nl-nl": {
    metaTitle: "Logistiek en wereldwijde levering van private label matrassen",
    metaDescription:
      "Hoe bulkorders private label matrassen (MOQ 2.000 stuks) vanuit Nederland worden geleverd: Incoterms® 2020, wegtransport en zeecontainers, export- en oorsprongsdocumenten, gefaseerde uitrol.",
    breadcrumb: "Logistiek",
    h1: "Logistiek en wereldwijde levering",
    lead: "Elke order wordt in Nederland geproduceerd en geleverd aan uw magazijn, distributiecentrum of projectlocatie. Leveringsvoorwaarden, transportwijze en documenten worden per order afgesproken en in de offerte vastgelegd, zodat kostprijs en verantwoordelijkheden helder zijn vóór de productie start.",
    facts: [
      { label: "Verzending vanuit", value: "Nederland (EU)" },
      { label: "Leveringsvoorwaarden", value: "Incoterms® 2020, per order afgesproken" },
      { label: "Transport", value: "Wegtransport (Europa), zeecontainer (wereldwijd)" },
      { label: "Documenten", value: "Handelsfactuur, paklijst, certificaat van oorsprong" },
      { label: "Douanepost", value: "GS 9404 (matrassen); exacte code per uitvoering" },
      { label: "Minimale order", value: "2.000 stuks per order" },
    ],
    sections: [
      {
        id: "origin",
        h2: "Verzonden vanuit Nederland",
        paras: [
          "De matrassen worden op een geautomatiseerde assemblagelijn in Nederland gebouwd. Van daaruit bereikt het Nederlandse wegennet het grootste deel van West-Europa, en de zeehavens van Rotterdam en Antwerpen zijn verbonden met containerlijnen naar alle continenten.",
          "Omdat productie en verzending in de EU plaatsvinden, gaan leveringen aan EU-lidstaten binnen de interne markt: geen douaneafhandeling of invoerrechten, en B2B-facturatie volgens de intracommunautaire btw-regels.",
        ],
      },
      {
        id: "incoterms",
        h2: "Leveringsvoorwaarden (Incoterms® 2020)",
        paras: [
          "De Incoterm in uw offerte bepaalt waar onze verantwoordelijkheid ophoudt en die van u begint: wie het hoofdtransport, de verzekering, de export- en importafhandeling en de rechten regelt en betaalt. Welke term past, hangt af van de bestemming en of u met een eigen expediteur werkt.",
        ],
        bullets: [
          "EXW / FCA: u of uw expediteur haalt op in Nederland; u regisseert het hoofdtransport.",
          "FOB / CIF (zeevracht): belading in de Nederlandse of Belgische vertrekhaven; bij CIF regelt de verkoper zeevracht en verzekering.",
          "DAP: geleverd op uw opgegeven adres of haven; importafhandeling en rechten voor de koper.",
          "DDP: geleverd inclusief importafhandeling en rechten, waar dat voor de bestemming haalbaar is.",
        ],
      },
      {
        id: "modes",
        h2: "Over de weg in Europa, per zeecontainer wereldwijd",
        bullets: [
          "Europa: wegtransport op pallets als volle of deelvracht, geleverd aan uw magazijn, distributiecentrum of projectlocatie.",
          "Buiten Europa: volle containers (20 ft, 40 ft of 40 ft high cube) vanuit Rotterdam of Antwerpen naar uw loshaven, met natransport als dat is afgesproken.",
          "Laadplannen per container worden berekend per uitvoering, maat en verpakkingswijze en met de offerte gedeeld.",
        ],
      },
      {
        id: "packing",
        h2: "Verpakt en gelabeld voor uw merk",
        paras: [
          "De matrassen worden beschermend verpakt en onder uw merk gelabeld, met uw productnamen, barcodes (EAN/GTIN), wasvoorschriften en doos- of palletlabels in de talen van uw markt. Verpakkingswijze en labelset worden per uitvoering vastgelegd in het technische specificatieblad.",
        ],
      },
      {
        id: "documents",
        h2: "Export-, oorsprongs- en conformiteitsdocumenten",
        bullets: [
          "Handelsfactuur en paklijst bij elke zending.",
          "Certificaat van oorsprong met EU-oorsprong (Nederland), voor markten met tariefpreferenties of een verplicht oorsprongsbewijs.",
          "Transportdocument: CMR-vrachtbrief voor wegtransport, cognossement (bill of lading) voor zeevracht.",
          "Brandveiligheidsrapporten volgens de norm van uw markt, en productdata voor het Digitaal Productpaspoort zodra de EU-eisen gelden.",
          "Douaneclassificatie onder GS-post 9404 (matrassen); de exacte code wordt per uitvoering bevestigd.",
        ],
      },
      {
        id: "rollout",
        h2: "Gefaseerde leveringen en uitrol",
        paras: [
          "Grote orders hoeven niet in één keer te komen. Leverschema's kunnen per bestemming worden gepland, bijvoorbeeld per landelijk distributiecentrum, winkelregio of hotelopening, en worden vastgelegd in de orderbevestiging.",
          "Vermeld in uw offerteaanvraag de bestemmingen, aantallen per levering en streefdata; u krijgt samen met de prijs een leverplan terug.",
        ],
      },
      {
        id: "reverse",
        h2: "Retourstromen aan het einde van de levensduur",
        paras: [
          "Door de klik-constructie kan een matras worden gedemonteerd in zijn materiaalstromen. Voor kopers die de kringloop willen sluiten, is retourlogistiek voor afgedankte matrassen per contract bespreekbaar.",
        ],
      },
    ],
    faq: [
      { q: "Leveren jullie ook buiten de Europese Unie?", a: "Ja. Orders buiten Europa worden doorgaans als volle container verscheept vanuit Rotterdam of Antwerpen. Incoterm, loshaven en eventueel natransport worden in de offerte afgesproken." },
      { q: "Met welke Incoterms werken jullie?", a: "De leveringsvoorwaarden volgen de Incoterms® 2020 en worden per order afgesproken, afhankelijk van de bestemming en of u een eigen expediteur gebruikt. De afgesproken term staat in de offerte en de orderbevestiging." },
      { q: "Betaal ik invoerrechten binnen de EU?", a: "Nee. In Nederland geproduceerde matrassen gaan zonder douanerechten binnen de interne markt van de EU. B2B-facturen volgen de intracommunautaire btw-regels. Buiten de EU hangen de rechten af van het land van bestemming en de GS-code." },
      { q: "Kan een order van 2.000 stuks gefaseerd worden geleverd?", a: "Ja. De minimale order is 2.000 stuks per order, en leveringen kunnen over meerdere bestemmingen of data worden verdeeld zoals vastgelegd in de orderbevestiging." },
      { q: "Wat zijn de levertijd en transittijd?", a: "Die hangen af van uitvoering, volume, maatwerk en bestemming. De productiedoorlooptijd en geplande leverdata worden in de offerte bevestigd." },
      { q: "Welke documenten gaan mee met een zending?", a: "Een handelsfactuur, paklijst en transportdocument (CMR of cognossement), plus een certificaat van oorsprong en testrapporten als uw markt daarom vraagt." },
    ],
  },
};
