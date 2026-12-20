import type { Dictionary } from "./types";
import { LOGISTICS, LOGISTICS_NAV } from "./logistics";
import { ABOUT, ABOUT_NAV } from "./about";

const nl: Dictionary = {
  nav: {
    home: "Home",
    specifications: "Specificaties",
    privateLabel: "Private label",
    industries: "Sectoren",
    hospitality: "Hospitality",
    retail: "Retailmerken",
    espr: "EU ESPR & DPP",
    logistics: LOGISTICS_NAV["nl-nl"],
    about: ABOUT_NAV["nl-nl"],
    rfq: "Offerte aanvragen",
    menu: "Menu",
    language: "Taal",
  },
  common: {
    skipToContent: "Naar inhoud",
    keyFacts: "Kerngegevens",
    faqTitle: "FAQ inkoop & compliance",
    ctaQuote: "Volumeofferte aanvragen",
    ctaSpecSheet: "Technisch specificatieblad",
    moqBadge: "Vanaf 20 stuks · private label vanaf 500",
    learnMore: "Meer informatie",
    footerTagline:
      "Private label- en OEM-levering van circulaire matrassen: uitvoeringen in staal en polyester plus een natuurlatex-uitvoering. Uitsluitend B2B: vanaf 20 stuks onder ons Loop-label, private label vanaf 500 stuks. Geproduceerd in Nederland.",
    footerDisclaimer:
      "Specificaties zijn indicatief en worden per order bevestigd in de technische specificatie en offerte. Brandveiligheid wordt getest volgens de norm die per order is gespecificeerd.",
    crossSectionTitle: "Opbouw in dwarsdoorsnede",
    crossSectionCaption:
      "Schematische dwarsdoorsnede van de circulaire opbouw. Aantal lagen, zonering van de veren en hoogtes worden per private label-specificatie geconfigureerd.",
    crossSectionLayers: [
      { name: "Afneembare tijk", detail: "Gebreide polyester hoes met rits; opties met wasbare toptijk; uw stof en label." },
      { name: "Polyester comfortlaag", detail: "Comfortlaag van polyestervezel / 3D-breisel. Geen PU-schuim." },
      { name: "Click-unclick-verbinding", detail: "Omkeerbare mechanische verbindingen vervangen permanente lijm tussen de lagen." },
      { name: "Stalen pocketveringkern", detail: "Individueel verpakte stalen veren, te zoneren voor stevigheid en ondersteuning." },
      { name: "Polyester basis & rand", detail: "Polyester basislaag en rand; scheidbaar naar de polyesterstroom." },
    ],
    mattressAlt: "Ongebrande circulaire private label-matras, opbouw van stalen pocketvering en polyester",
    crossSectionAlt:
      "Dwarsdoorsnede van een circulaire matras: afneembare polyester tijk, polyester comfortlaag, click-unclick-verbindingslaag, stalen pocketveringkern, polyester basis",
    notFoundTitle: "Pagina niet gevonden",
    notFoundBody: "De opgevraagde pagina bestaat niet. Gebruik de navigatie of vraag een volumeofferte aan.",
  },
  comparison: {
    title: "Circulair staal & polyester vs. conventioneel verlijmd PU-schuim",
    caption: "Vergelijking van de opbouw: circulaire matras van staal en polyester vs. conventionele verlijmde PU-schuimmatras",
    headers: ["Criterium", "Circulair staal & polyester", "Conventioneel verlijmd PU-schuim"],
    rows: [
      ["Kernmaterialen", "Stalen pocketveren + polyester lagen", "Polyurethaanschuim, vaak met gemengde textielen en veren"],
      ["Aandeel PU-schuim", "0%", "Primair comfort- en/of kernmateriaal"],
      ["Permanente lijm", "0% — omkeerbare click-unclick-verbinding", "Lagen doorgaans aan elkaar verlijmd"],
      ["Demontage aan einde levensduur", "Lagen klikken los; staal en polyester scheiden zuiver", "Verlijmde lagen zijn moeilijk te scheiden; vaak versnipperd"],
      ["Route einde levensduur", "Ontworpen voor gesloten kringloop van matras naar matras", "Meestal verbranding, stort of downcycling"],
      ["Luchtdoorstroming", "Open veringkern en 3D-gebreid polyester maken doorventilatie mogelijk", "Gesloten schuimstructuren beperken de luchtuitwisseling"],
      ["Hygiëne / onderhoud", "Afneembare tijk; opties met wasbare toptijk", "Vaak vaste hoezen"],
      ["Materiaaldata voor DPP", "Korte stuklijst, mono-materiaallagen", "Complexe samenstellingen uit meerdere materialen"],
      ["Productie", "Robotgestuurde assemblage in Nederland (EU)", "Verschilt per fabrikant en land van herkomst"],
    ],
  },
  tiers: {
    title: "Bestelniveaus",
    caption: "Bestelniveaus naar volume: ons Loop-label en private label",
    headers: ["", "Loop-label", "Start", "Programma", "Raamovereenkomst"],
    rows: [
      ["Volume", "20–499 stuks", "500–4.999 stuks", "5.000–19.999 stuks", "20.000+ stuks / jaar (afroepen)"],
      ["Merklabels, hangtags & verpakkingsprint", "Ons Loop-label (geen eigen merk)", "Inbegrepen", "Inbegrepen", "Inbegrepen"],
      ["Tijkstof", "Standaard Loop-tijk", "Samengesteld assortiment, uw kleur & label", "Stofkeuze op maat", "Volledig maatwerk / samen ontwikkeld"],
      ["Stevigheid & zonering", "Standaardprofielen X/Y/I × zacht, medium, stevig", "Standaard comfortprofielen", "Zonering op maat per model", "Engineering van meermodellenlijnen"],
      ["Afmetingen", "Standaardmaten", "Standaard regionale maten", "Standaard- + maatwerkmaten", "Elke maat binnen de technische grenzen"],
      ["Brandveiligheidstests", "Op aanvraag per order", "Eén norm per order", "Meerdere markten", "Programma voor meerdere markten"],
      ["Materiaal- & DPP-datapakket", "Stuklijst", "Stuklijst", "Stuklijst + recyclinginstructies", "Stuklijst + gestructureerde DPP-ready data"],
    ],
    note: "De inhoud per niveau is indicatief. Definitieve scope, levertijd en prijzen worden bevestigd in uw offerte. Onder 500 stuks dragen de matrassen ons Loop-label; uw eigen merk kan vanaf 500 stuks.",
  },
  cta: {
    title: "Klaar om uw circulaire private label-lijn te specificeren?",
    body: "Stuur uw volume, doelmarkt en brandveiligheidsnorm. Wij reageren met een technische specificatie en volumeofferte. Vanaf 20 stuks onder ons Loop-label; private label vanaf 500 stuks.",
  },
  industriesTitle: "Voor wie wij leveren",
  industryCards: [
    { title: "Hospitality & projectinrichting", body: "Hotelgroepen en projectinkopers die op schaal matrassen vervangen door een terugwinbaar, onderhoudbaar product.", route: "hospitality" },
    { title: "Retail- & beddenmerken", body: "Merken die een circulaire matrassenlijn onder eigen label lanceren zonder de opbouw zelf te ontwikkelen.", route: "retail" },
    { title: "Institutioneel & cruise", body: "Studentenhuisvesting, zorggerelateerde huisvesting en cruisevloten met grote volumes en een hoge omloop van beddengoed.", route: "privateLabel" },
    { title: "Duurzaamheid & compliance", body: "Teams die productdata en ontwerpkeuzes voorbereiden op de EU ESPR en het Digitaal Productpaspoort.", route: "espr" },
  ],
  pages: {
    home: {
      metaTitle: "Circulaire matrassen, private label | CircularMattresses.com",
      metaDescription:
        "B2B private label & OEM: circulaire matrassen van staal en polyester, 0% PU-schuim, 0% permanente lijm, click-unclick. ESPR- & DPP-ready. Vanaf 20 stuks; private label vanaf 500.",
      breadcrumb: "Home",
      h1: "Circulaire private label-matrassen voor volume-inkopers",
      lead:
        "Een circulaire range op een gezoneerde stalen pocketveringkern: twee uitvoeringen uitsluitend van staal en polyester, zonder PU-schuim en zonder permanente lijm, plus een uitvoering met natuurlatex. Lagen klikken in elkaar en aan het einde van de levensduur weer los. Verkrijgbaar onder ons Loop-label vanaf 20 stuks, of onder uw eigen merk vanaf 500 stuks.",
      facts: [
        { label: "Minimale bestelling", value: "20 stuks (private label 500)" },
        { label: "Materialen", value: "Staal + polyester (latexuitvoering optioneel)" },
        { label: "PU-schuim / permanente lijm", value: "0% / 0%" },
        { label: "Verbinding", value: "Omkeerbaar click-unclick" },
        { label: "Model", value: "Uitsluitend B2B private label / OEM" },
        { label: "Regelgevingsfocus", value: "EU ESPR & Digitaal Productpaspoort" },
        { label: "Productie", value: "Nederland (EU), robotgestuurde assemblage" },
      ],
      sections: [
        {
          id: "architecture",
          h2: "Een matrasopbouw die ontworpen is om uit elkaar te halen",
          paras: [
            "Conventionele matrassen verbinden schuim, textiel en veren met lijm, waardoor zuivere scheiding in de praktijk niet haalbaar is. De circulaire opbouw gebruikt slechts twee materiaalfamilies — staal en polyester — verbonden door omkeerbare mechanische verbindingen.",
            "Aan het einde van de levensduur klikken de lagen los. Stalen veren gaan naar staalrecycling; de polyester lagen vormen een zuivere stroom die bedoeld is om terug te keren als grondstof voor nieuwe matrascomponenten.",
          ],
        },
        {
          id: "private-label",
          h2: "Uw merk, onze circulaire opbouw",
          paras: [
            "Wij leveren de beproefde circulaire constructie ongebrand en configureren deze naar uw specificatie: tijkstof, labels, zonering van de stevigheid, afmetingen, verpakking en regionale brandveiligheidsnorm.",
          ],
          bullets: [
            "Uitsluitend B2B — geen verkoop aan consumenten",
            "Vanaf 20 stuks per order onder ons Loop-label; private label vanaf 500 stuks",
            "Technische specificatie en materiaaldata per order geleverd",
          ],
        },
        {
          id: "production",
          h2: "Geproduceerd in Nederland op een robotgestuurde assemblagelijn",
          paras: [
            "Elke matras wordt in Nederland geproduceerd op een geautomatiseerde, robotgestuurde assemblagelijn. Elke eenheid doorloopt dezelfde geprogrammeerde opbouwvolgorde, zodat alle stuks van een order volgens dezelfde specificatie worden geassembleerd.",
          ],
          bullets: [
            "Herhaalbare opbouw: identieke laagvolgorde en klikverbindingen bij elke matras",
            "Constante maatvoering en hardheid binnen de toleranties uit uw technische specificatie",
            "Productie in de EU: certificaat van oorsprong op aanvraag en een korte aanvoerroute naar Europese markten",
          ],
        },
      ],
      faq: [
        { q: "Wat is de minimale bestelhoeveelheid?", a: "20 stuks per order onder ons Loop-label. Private label (uw merk, labels en verpakking) begint bij 500 stuks per order. Wij verkopen niet aan consumenten." },
        { q: "Bevat de matras PU-schuim of lijm?", a: "De twee uitvoeringen van staal en polyester bevatten 0% polyurethaanschuim en 0% permanente lijm; hun lagen zijn verbonden met omkeerbare click-unclick-verbindingen. De latexuitvoering heeft daarnaast een comfortlaag van natuurlatex; de volledige samenstelling staat in het technische specificatieblad." },
        { q: "Van welke materialen is de matras gemaakt?", a: "Stalen pocketveren en polyester comfort-, 3D-brei-, basis- en tijklagen. De latexuitvoering heeft daarnaast een comfortlaag van natuurlatex." },
        { q: "Kan de matras ons eigen merk dragen?", a: "Ja. Het product wordt ongebrand geleverd en afgewerkt met uw labels, tijk, verpakking en modelnamen." },
        { q: "Is het product voorbereid op de EU ESPR en het Digitaal Productpaspoort?", a: "Het ontwerp anticipeert op de ESPR-prioriteiten: een korte stuklijst, geen permanente verbindingen en scheidbare mono-materiaallagen. Elke order omvat materiaaldata die als input voor een DPP kan dienen. De definitieve ESPR-eisen voor matrassen hangen af van de toekomstige gedelegeerde handeling." },
        { q: "Waar worden de matrassen geproduceerd?", a: "In Nederland, op een geautomatiseerde, robotgestuurde assemblagelijn. Een certificaat van oorsprong is op aanvraag beschikbaar." },
      ],
    },
    specifications: {
      metaTitle: "Technische specificaties & dwarsdoorsnede — circulaire matras",
      metaDescription:
        "Dwarsdoorsnede en specificaties: stalen pocketveringkern, polyester lagen, omkeerbare click-unclick-verbinding, 0% PU-schuim, 0% permanente lijm, afneembare tijk.",
      breadcrumb: "Specificaties",
      h1: "Technische specificaties & dwarsdoorsnede",
      lead:
        "Opbouw per laag van de circulaire constructie van staal en polyester. Alle maat- en comfortparameters worden per private label-order geconfigureerd en bevestigd in het technisch specificatieblad.",
      facts: [
        { label: "Kern", value: "Stalen pocketveren, te zoneren" },
        { label: "Comfort & tijk", value: "Polyestervezel, 3D-breisel, gebreide tijk" },
        { label: "PU-schuim", value: "0%" },
        { label: "Permanente lijm", value: "0%" },
        { label: "Verbinding van de lagen", value: "Omkeerbaar click-unclick" },
        { label: "Brandveiligheidsnormen (per order)", value: "EN 597-1/-2, BS 7177, andere op aanvraag" },
        { label: "Productie", value: "Nederland, robotgestuurde assemblage" },
      ],
      sections: [
        {
          id: "steel",
          h2: "Stalen pocketveringkern",
          paras: [
            "Individueel verpakte stalen veren bieden puntelastische ondersteuning. Zonering (bijv. schouder-, lende- en beenzones), aantal veren en kernhoogte worden per model gespecificeerd.",
          ],
        },
        {
          id: "polyester",
          h2: "Polyester comfort- en textiellagen",
          paras: [
            "Het comfort is opgebouwd uit polyestervezel en 3D-gebreide spacerlagen in plaats van schuim. Doordat de textiellagen binnen de polyesterfamilie blijven, ontstaan aan het einde van de levensduur geen gemengde vezelstromen.",
          ],
        },
        {
          id: "bonding",
          h2: "Omkeerbare click-unclick-verbinding",
          paras: [
            "De lagen zijn mechanisch verbonden, niet verlijmd. De verbindingen houden de opbouw tijdens gebruik bijeen en laten los voor demontage, reparatie of recycling.",
          ],
        },
        {
          id: "ventilation",
          h2: "Ventilatie en hygiëne",
          bullets: [
            "De open veringkern laat lucht door de matras stromen",
            "3D-gebreide polyester lagen hebben een open structuur, in tegenstelling tot gesloten schuim",
            "Afneembare tijk met rits; opties met wasbare toptijk voor projectgebruik",
          ],
        },
        {
          id: "production",
          h2: "Productie & consistentie",
          bullets: [
            "Geproduceerd in Nederland (EU)",
            "Geautomatiseerde, robotgestuurde assemblagelijn",
            "Dezelfde geprogrammeerde opbouwvolgorde voor elke matras in een order",
            "Toleranties voor maatvoering en hardheid worden per order vastgelegd in de technische specificatie",
          ],
        },
      ],
      faq: [
        { q: "Welke matrasmaten zijn beschikbaar?", a: "Standaardmaten voor de EU, het VK en de VS, plus maatwerk binnen de technische grenzen. Maten worden per order vastgelegd in het specificatieblad." },
        { q: "Hoe wordt de stevigheid geconfigureerd?", a: "Via draaddikte van de veren, zonering van de veren en de opbouw van het polyester comfort. Stevigheidsprofielen worden per model afgestemd en vóór de serieproductie gesampled." },
        { q: "Aan welke brandveiligheidsnormen kan worden voldaan?", a: "De opbouw wordt per order gespecificeerd en getest volgens de vereiste norm, bijv. EN 597-1 en EN 597-2 (EU), BS 7177 inclusief Crib 5 waar de risicocategorie dit vereist (VK). Andere normen op aanvraag." },
        { q: "Is de tijk afneembaar en wasbaar?", a: "De tijk is afneembaar via een rits. Opties met wasbare toptijk zijn beschikbaar voor hospitality en institutioneel gebruik." },
        { q: "Levert u een technisch specificatieblad?", a: "Ja. Vraag het aan per e-mail via hello@circularmattresses.com; het vermeldt de laagopbouw, materialen, afmetingen en testnormen voor uw configuratie." },
      ],
    },
    privateLabel: {
      metaTitle: "Private label circulaire matrassen — OEM, MOQ 500 stuks",
      metaDescription:
        "Zo werkt ons private label-programma: tijk, labels, zones, maten, verpakking en brandnormen op maat, op een circulaire opbouw van staal en polyester. MOQ 500.",
      breadcrumb: "Private label",
      h1: "Private label-programma (MOQ 500+)",
      lead:
        "Lanceer een circulaire matrassenlijn onder uw eigen merk zonder de constructie zelf te ontwikkelen. U bepaalt merk, markt en comfort; wij engineeren en produceren de circulaire opbouw.",
      facts: [
        { label: "Minimale bestelling", value: "500 stuks per order" },
        { label: "Aanpasbaar", value: "Tijk, labels, zones, maten, verpakking" },
        { label: "Brandveiligheidsnorm", value: "Per doelmarkt" },
        { label: "Geleverde data", value: "Stuklijst & recyclinginstructies" },
      ],
      sections: [
        {
          id: "process",
          h2: "Hoe het programma werkt",
          bullets: [
            "1. Offerteaanvraag — volume, markt, brandveiligheidsnorm, maten en beoogd comfort",
            "2. Technische specificatie en offerte",
            "3. Prototypes met uw tijk en labels",
            "4. Goedkeuring en brandveiligheidstests voor uw markt",
            "5. Serieproductie en levering in overeengekomen afroepen",
          ],
        },
        {
          id: "custom",
          h2: "Wat u kunt aanpassen",
          bullets: [
            "Tijkstof, kleur en doorstikpatroon (op polyesterbasis)",
            "Merklabels, wettelijke labels, hangtags en modelnamen",
            "Stevigheidsprofielen en zonering van de veren",
            "Afmetingen en hoogtes per regio",
            "Verpakking: vlak of opgerold verpakt waar de opbouw dit toelaat, bedrukt met uw merk",
            "Regionale brandveiligheidsnorm per markt",
          ],
        },
      ],
      faq: [
        { q: "Kunnen we met minder dan 500 stuks beginnen?", a: "Ja. Vanaf 20 stuks leveren wij dezelfde uitvoering onder ons Loop-label, bijvoorbeeld om een markt te testen of een pilotlocatie in te richten. Uw eigen merk, labels en verpakking zijn mogelijk vanaf 500 stuks per order." },
        { q: "Kan de MOQ van 500 stuks over meerdere maten worden verdeeld?", a: "Ja, een order kan meerdere maten binnen één constructie combineren. De verdeelregels worden in de offerte bevestigd." },
        { q: "Zien onze klanten uw merk?", a: "Nee. Het product wordt volledig ongebrand geleverd en uitsluitend met uw merk afgewerkt." },
        { q: "Zijn de modelnamen en ontwerpen van ons?", a: "Uw merkuitingen, namen en tijkontwerpen blijven van u. De onderliggende circulaire constructie wordt geleverd onder de leveringsovereenkomst." },
        { q: "Kunnen we samples bestellen voordat we ons committeren?", a: "Ja. Prototypes in uw configuratie maken deel uit van het programma, vóór de serieproductie." },
        { q: "Mag op onze verpakking ‘Made in the Netherlands’ staan?", a: "De matrassen worden in Nederland geproduceerd; per order is een certificaat van oorsprong beschikbaar. Controleer vóór het drukken de regels voor oorsprongsmarkering in uw afzetmarkten." },
      ],
    },
    hospitality: {
      metaTitle: "Circulaire hotelmatrassen — volumelevering hospitality",
      metaDescription:
        "Circulaire matrassen in volume voor hotelgroepen en projectinkopers: staal & polyester, 0% PU-schuim, afneembare wasbare tijk, projectbrandnormen, vanaf 20 stuks.",
      breadcrumb: "Hospitality",
      h1: "Volumelevering voor hospitality & projectinrichting",
      lead:
        "Circulaire matrassen voor hotelgroepen, serviced apartments en projectinrichting: onderhoudbaar tijdens gebruik, scheidbaar aan het einde van de levensduur en gespecificeerd volgens brandveiligheidsnormen voor projectgebruik.",
      facts: [
        { label: "Minimale bestelling", value: "20 stuks (private label 500)" },
        { label: "Brandveiligheidsnormen projectgebruik", value: "EN 597-1/-2, BS 7177 (per order)" },
        { label: "Tijk", value: "Afneembaar; opties met wasbare toptijk" },
        { label: "Einde levensduur", value: "Losklikken → staal- + polyesterstromen" },
      ],
      sections: [
        {
          id: "why",
          h2: "Waarom hotelinkoop voor circulair kiest",
          bullets: [
            "Vervangingscycli leveren terugwinbaar materiaal op in plaats van grofvuil",
            "Afneembare tijk ondersteunt hygiëneroutines en verlengt de gebruiksduur",
            "Materiaaldata ondersteunt Scope 3-rapportage en ESG-verslaglegging",
            "Eén specificatie kan worden uitgerold over meerdere locaties en markten",
          ],
        },
        {
          id: "rollout",
          h2: "Uitrol over meerdere locaties",
          paras: [
            "Raamovereenkomsten maken gefaseerde afroepen per locatie of renovatiegolf mogelijk, met een vaste specificatie en een consistente gastervaring in de hele portefeuille.",
          ],
        },
      ],
      faq: [
        { q: "Kunt u gefaseerd leveren voor een renovatieprogramma?", a: "Ja. Raamorders ondersteunen geplande afroepen; het minimum (20 stuks, of 500 stuks voor private label) geldt per order of raamovereenkomst, zoals vastgelegd in de offerte." },
        { q: "Welke brandveiligheidsnorm geldt voor hotels?", a: "Dat hangt af van het land. In het VK BS 7177, met de risicocategorie bepaald door de locatie; in de EU doorgaans EN 597-1/-2 plus nationale regels. Wij testen volgens de norm die u specificeert." },
        { q: "Is de matras compatibel met onze bestaande bedbodems?", a: "Afmetingen en hoogtes worden per order geconfigureerd zodat ze passen op uw bodems en toppers." },
        { q: "Wat gebeurt er met de matrassen aan het einde van de levensduur?", a: "Ze zijn ontworpen om los te klikken en te scheiden in staal en polyester. Logistiek voor terugname aan het einde van de levensduur kan per contract worden besproken." },
      ],
    },
    retail: {
      metaTitle: "Private label circulaire matrassenlijn voor retail & beddenmerken",
      metaDescription:
        "Circulaire matrassenlijn onder eigen merk: staal & polyester, 0% PU-schuim, 0% permanente lijm, click-unclick. Private label vanaf 500 stuks, ESPR- & DPP-ready data.",
      breadcrumb: "Retailmerken",
      h1: "Retail- & beddenmerken die circulaire lijnen lanceren",
      lead:
        "Voeg een geloofwaardige circulaire matras toe aan uw assortiment, met een constructie die controleerbaar is op materiaalsamenstelling — staal en polyester, geen schuim, geen lijm — en een datapakket ter onderbouwing van uw productclaims.",
      facts: [
        { label: "Minimale bestelling", value: "20 stuks (private label 500)" },
        { label: "Merk", value: "Uitsluitend het uwe (volledig ongebrande levering)" },
        { label: "Onderbouwing claims", value: "Stuklijst per model" },
        { label: "Assortiment", value: "Van één model tot lijnen met meerdere modellen" },
        { label: "Herkomst", value: "Geproduceerd in Nederland" },
      ],
      sections: [
        {
          id: "claims",
          h2: "Productclaims die u kunt onderbouwen",
          paras: [
            "De EU-regels voor groene claims worden strenger. Claims als \"0% PU-schuim\" en \"geen permanente lijm\" zijn controleerbaar aan de hand van de stuklijst, die wij per model leveren. Claims over recyclebaarheid moeten verwijzen naar de daadwerkelijke recyclingroute die in uw afzetmarkten beschikbaar is.",
          ],
        },
        {
          id: "range",
          h2: "Bouw een assortiment, niet één SKU",
          bullets: [
            "Comfortniveaus via zonering van de veren en de opbouw van het polyester comfort",
            "Variaties in tijk en doorstikking per niveau",
            "Marktspecifieke maten en brandveiligheidsnormen vanuit één constructie",
          ],
        },
      ],
      faq: [
        { q: "Kunnen we de matras onder ons merk online rechtstreeks aan consumenten verkopen?", a: "Ja, uw merk kan aan consumenten verkopen. Wij leveren aan u uitsluitend in volume (B2B, private label vanaf 500 stuks)." },
        { q: "Kan de matras opgerold worden verpakt voor e-commerce?", a: "Het verpakkingsformaat hangt af van de definitieve opbouw en wordt bevestigd in de technische specificatie." },
        { q: "Welke documentatie ontvangen we voor marketingclaims?", a: "Een stuklijst per model en, afhankelijk van het niveau, recyclinginstructies en gestructureerde data die geschikt is voor een Digitaal Productpaspoort." },
        { q: "Kunnen we meerdere comfortniveaus aanbieden?", a: "Ja. Stevigheidsniveaus worden gerealiseerd via zonering van de veren en de opbouw van de polyester comfortlaag." },
      ],
    },
    espr: {
      metaTitle: "EU ESPR & Digitaal Productpaspoort voor matrassen — gids",
      metaDescription:
        "Wat de Ecodesignverordening voor duurzame producten (ESPR) en het DPP betekenen voor matrasinkopers, en hoe een opbouw van staal en polyester voorbereidt.",
      breadcrumb: "EU ESPR & DPP",
      h1: "Voorbereiding op de EU ESPR & het Digitaal Productpaspoort voor matrassen",
      lead:
        "De Ecodesignverordening voor duurzame producten (ESPR) zal productspecifieke eisen stellen aan duurzaamheid, recyclebaarheid en informatie. Matrassen staan op de prioriteitenlijst van de Commissie. Deze gids vat samen waarop inkopers zich moeten voorbereiden.",
      facts: [
        { label: "Verordening", value: "ESPR — Verordening (EU) 2024/1781" },
        { label: "Van kracht sinds", value: "18 juli 2024" },
        { label: "Matrassen", value: "Prioritair product in het werkplan 2025–2030" },
        { label: "Indicatieve toepassing", value: "Rond 2030/2031 (afhankelijk van de gedelegeerde handeling)" },
        { label: "Digitaal Productpaspoort (DPP)", value: "Verplicht waar de gedelegeerde handeling dit bepaalt" },
      ],
      sections: [
        {
          id: "what",
          h2: "Wat de ESPR is",
          paras: [
            "De ESPR is een kaderverordening. Zij is van toepassing op een productgroep zodra de Commissie een gedelegeerde handeling met eisen voor die groep vaststelt. Zulke eisen kunnen betrekking hebben op duurzaamheid, repareerbaarheid, gerecycleerd materiaal, recyclebaarheid, de aanwezigheid van zorgwekkende stoffen en productinformatie via een Digitaal Productpaspoort.",
          ],
        },
        {
          id: "timeline",
          h2: "Tijdlijn",
          bullets: [
            "Juli 2024 — de ESPR treedt in werking",
            "April 2025 — het eerste ESPR-werkplan (2025–2030) noemt matrassen onder de prioritaire producten",
            "Volgende stap — voorbereidende studie en gedelegeerde handeling voor matrassen",
            "Rond 2030/2031 — indicatieve toepassing van de eisen voor matrassen (de gedelegeerde handeling bepaalt de feitelijke datum, doorgaans ten minste 18 maanden na vaststelling)",
          ],
        },
        {
          id: "dpp",
          h2: "Digitaal Productpaspoort: welke data u gereed moet hebben",
          bullets: [
            "Unieke productidentificatie per model of batch",
            "Materiaalsamenstelling / stuklijst",
            "Informatie over zorgwekkende stoffen",
            "Demontage- en end-of-life-instructies",
            "Conformiteitsdocumentatie (bijv. brandtests)",
          ],
        },
        {
          id: "design",
          h2: "Hoe de circulaire opbouw u voorbereidt",
          paras: [
            "Ontwerpkeuzes die nu worden gemaakt, bepalen later de kosten van compliance. Een constructie uit twee materialen zonder permanente verbindingen vereenvoudigt demontage-instructies, de beoordeling van recyclebaarheid en DPP-data. Zij kan niet vooruitlopen op eisen die nog niet zijn vastgesteld, maar neemt de lastigste problemen weg: verlijmde composieten uit meerdere materialen en PU-schuim.",
          ],
        },
      ],
      faq: [
        { q: "Gelden de ESPR-eisen voor matrassen nu al?", a: "Nee. De ESPR is van kracht, maar matrasspecifieke eisen gelden pas nadat een gedelegeerde handeling voor matrassen is vastgesteld en de toepassingsdatum daarvan is bereikt." },
        { q: "Wanneer wordt het Digitaal Productpaspoort verplicht voor matrassen?", a: "Wanneer de gedelegeerde handeling voor matrassen dit vereist en van toepassing wordt. De sector gaat in de planning doorgaans uit van rond 2030/2031; de wettelijke datum wordt in de handeling vastgelegd." },
        { q: "Geldt de ESPR ook voor producten die B2B worden verkocht?", a: "De ESPR geldt voor producten die in de EU in de handel worden gebracht, inclusief producten die business-to-business worden verkocht." },
        { q: "Garandeert een circulaire constructie ESPR-conformiteit?", a: "Geen enkele constructie kan conformiteit garanderen met eisen die nog niet zijn gepubliceerd. De circulaire opbouw is ontworpen om aan te sluiten bij de vastgelegde ESPR-prioriteiten: recyclebaarheid, afwezigheid van moeilijk scheidbare composieten en transparante materiaaldata." },
      ],
    },
    logistics: LOGISTICS["nl-nl"],
    about: ABOUT["nl-nl"],
    rfq: {
      metaTitle: "Volumeofferte aanvragen — circulaire matrassen (vanaf 20 stuks)",
      metaDescription:
        "Vraag een volumeofferte of technisch specificatieblad aan voor circulaire private label-matrassen. Uitsluitend B2B, vanaf 20 stuks; private label vanaf 500 stuks.",
      breadcrumb: "Offerte aanvragen",
      h1: "Vraag een volumeofferte of technisch specificatieblad aan",
      lead:
        "Laat ons uw volume, doelmarkt en brandveiligheidsnorm weten. Wij antwoorden met een technische specificatie en offerte. Uitsluitend B2B — vanaf 20 stuks onder ons Loop-label, private label vanaf 500 stuks.",
      facts: [
        { label: "Minimale bestelling", value: "20 stuks (private label 500)" },
        { label: "Wie kan aanvragen", value: "Uitsluitend bedrijven" },
        { label: "U ontvangt", value: "Specificatieblad + offerte" },
      ],
      sections: [],
      faq: [
        { q: "Kunnen we minder dan 500 stuks bestellen?", a: "Ja, vanaf 20 stuks per order. Onder 500 stuks dragen de matrassen ons Loop-label; private label met uw eigen merk begint bij 500 stuks." },
        { q: "Welke informatie versnelt de offerte?", a: "Volume per maat, doelmarkt(en), vereiste brandveiligheidsnorm, comfortprofiel en voorkeur voor verpakking." },
      ],
    },
  },
  form: {
    requestType: "Ik wil graag",
    requestTypes: [
      { value: "quote", label: "Een volumeofferte" },
      { value: "spec-sheet", label: "Een technisch specificatieblad" },
    ],
    company: "Bedrijfsnaam",
    name: "Uw naam",
    email: "Zakelijk e-mailadres",
    emailHint: "Gebruik uw zakelijke e-mailadres.",
    country: "Land",
    industry: "Sector",
    industries: [
      { value: "hospitality", label: "Hospitality / hotelgroep" },
      { value: "retail", label: "Retail / beddenmerk" },
      { value: "institutional", label: "Institutioneel / studentenhuisvesting" },
      { value: "cruise", label: "Cruise / maritiem" },
      { value: "distributor", label: "Distributeur / groothandel" },
      { value: "other", label: "Anders" },
    ],
    volume: "Geschat ordervolume (stuks)",
    volumeHint: "Minimaal 20 stuks (ons Loop-label). Private label vanaf 500 stuks.",
    volumeError: "De minimale bestelhoeveelheid is 20 stuks.",
    market: "Doelmarkt",
    markets: [
      { value: "eu", label: "Europese Unie" },
      { value: "uk", label: "Verenigd Koninkrijk" },
      { value: "north-america", label: "Noord-Amerika" },
      { value: "middle-east", label: "Midden-Oosten" },
      { value: "apac", label: "Azië-Pacific" },
      { value: "other", label: "Anders / meerdere" },
    ],
    fireStandard: "Brandveiligheidsnorm",
    fireStandards: [
      { value: "en-597", label: "EN 597-1 / EN 597-2" },
      { value: "bs-7177", label: "BS 7177 (incl. Crib 5 waar vereist)" },
      { value: "other", label: "Anders (specificeer in opmerkingen)" },
      { value: "unknown", label: "Nog niet bepaald" },
    ],
    sizes: "Maten",
    sizesPlaceholder: "bijv. 90×200 cm: 1.200 stuks; 160×200 cm: 800 stuks",
    notes: "Opmerkingen",
    notesPlaceholder: "Comfortprofiel, verpakking, planning, afroepen onder raamovereenkomst…",
    consent: "Ik ga ermee akkoord dat mijn gegevens worden gebruikt om op deze aanvraag te reageren.",
    submit: "Aanvraag versturen",
    sending: "Bezig met versturen…",
    success: "Dank u. Uw aanvraag is ontvangen; wij reageren per e-mail.",
    error: "Er is iets misgegaan. Controleer de velden en probeer het opnieuw.",
    required: "verplicht",
    select: "Selecteer…",
  },
};

export default nl;
