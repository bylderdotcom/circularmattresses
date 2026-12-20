import type { Dictionary } from "./types";
import { LOGISTICS, LOGISTICS_NAV } from "./logistics";
import { ABOUT, ABOUT_NAV } from "./about";

const de: Dictionary = {
  nav: {
    home: "Startseite",
    specifications: "Spezifikationen",
    privateLabel: "Eigenmarke / Private Label",
    industries: "Branchen",
    hospitality: "Hotellerie",
    retail: "Handelsmarken",
    espr: "EU-ESPR & DPP",
    logistics: LOGISTICS_NAV["de-de"],
    about: ABOUT_NAV["de-de"],
    rfq: "Angebot anfragen",
    menu: "Menü",
    language: "Sprache",
  },
  common: {
    skipToContent: "Zum Inhalt springen",
    keyFacts: "Eckdaten",
    faqTitle: "FAQ zu Einkauf & Compliance",
    ctaQuote: "Mengenangebot anfragen",
    ctaSpecSheet: "Technisches Datenblatt",
    moqBadge: "Ab 20 Stück · Private Label ab 500",
    learnMore: "Mehr erfahren",
    footerTagline:
      "Private-Label- und OEM-Lieferung zirkulärer Matratzen: Ausführungen aus Stahl und Polyester sowie eine Ausführung mit Naturlatex. Ausschließlich B2B: ab 20 Stück unter unserem Loop-Label, Private Label ab 500 Stück. Hergestellt in den Niederlanden.",
    footerDisclaimer:
      "Die Spezifikationen sind Richtwerte und werden je Auftrag in der technischen Spezifikation und im Angebot bestätigt. Die Brandschutzkonformität wird nach der für den jeweiligen Auftrag festgelegten Norm geprüft.",
    crossSectionTitle: "Aufbau im Querschnitt",
    crossSectionCaption:
      "Schematischer Querschnitt des zirkulären Aufbaus. Anzahl der Lagen, Federzonierung und Höhen werden gemäß Ihrer Private-Label-Spezifikation konfiguriert.",
    crossSectionLayers: [
      { name: "Abnehmbarer Bezug", detail: "Polyester-Strickbezug mit Reißverschluss; waschbare Oberbezug-Optionen; Ihr Stoff und Ihr Label." },
      { name: "Polyester-Komfortschicht", detail: "Komfortschicht aus Polyesterfaser / 3D-Gewirke. Kein PU-Schaum." },
      { name: "Click-Unclick-Verbindung", detail: "Lösbare mechanische Verbindungen ersetzen dauerhaften Klebstoff zwischen den Lagen." },
      { name: "Taschenfederkern aus Stahl", detail: "Einzeln eingetaschte Stahlfedern, zonierbar für Festigkeit und Stützkraft." },
      { name: "Polyester-Unterlage & Umrandung", detail: "Unterlage und Umrandung aus Polyester; trennbar in den Polyester-Stoffstrom." },
    ],
    mattressAlt: "Neutrale zirkuläre Private-Label-Matratze aus Stahl-Taschenfederkern und Polyester",
    crossSectionAlt:
      "Querschnittsdiagramm einer zirkulären Matratze: abnehmbarer Polyesterbezug, Polyester-Komfortschicht, Click-Unclick-Verbindungslage, Taschenfederkern aus Stahl, Polyester-Unterlage",
    notFoundTitle: "Seite nicht gefunden",
    notFoundBody: "Die angeforderte Seite existiert nicht. Nutzen Sie die Navigation oder fragen Sie ein Mengenangebot an.",
  },
  comparison: {
    title: "Zirkulär aus Stahl & Polyester vs. konventioneller verklebter PU-Schaum",
    caption: "Konstruktionsvergleich: zirkuläre Matratze aus Stahl und Polyester vs. konventionelle verklebte PU-Schaummatratze",
    headers: ["Kriterium", "Zirkulär aus Stahl & Polyester", "Konventioneller verklebter PU-Schaum"],
    rows: [
      ["Kernmaterialien", "Stahl-Taschenfedern + Polyesterlagen", "Polyurethanschaum, oft mit gemischten Textilien und Federn"],
      ["PU-Schaumanteil", "0 %", "Hauptmaterial für Komfortschicht und/oder Kern"],
      ["Dauerhafter Klebstoff", "0 % – lösbare Click-Unclick-Verbindung", "Lagen in der Regel miteinander verklebt"],
      ["Demontage am Lebensende", "Lagen lassen sich lösen; Stahl und Polyester sortenrein trennbar", "Verklebte Lagen schwer trennbar; häufig geschreddert"],
      ["Entsorgungsweg am Lebensende", "Ausgelegt für geschlossenes Matratze-zu-Matratze-Recycling", "Häufig Verbrennung, Deponie oder Downcycling"],
      ["Luftzirkulation", "Offener Federkern und 3D-Gewirke aus Polyester ermöglichen Durchlüftung", "Geschlossene Schaumstrukturen begrenzen den Luftaustausch"],
      ["Hygiene / Service", "Abnehmbarer Bezug; waschbare Oberbezug-Optionen", "Oft fest angebrachte Bezüge"],
      ["Materialdaten für den DPP", "Kurze Stückliste, monomaterielle Lagen", "Komplexe Zusammensetzungen aus mehreren Materialien"],
      ["Produktion", "Robotergestützte Montage in den Niederlanden (EU)", "Je nach Hersteller und Herkunftsland unterschiedlich"],
    ],
  },
  tiers: {
    title: "Bestellstufen",
    caption: "Bestellstufen nach Volumen: unser Loop-Label und Private Label",
    headers: ["", "Loop-Label", "Launch", "Programm", "Rahmenvertrag"],
    rows: [
      ["Volumen", "20–499 Stück", "500–4.999 Stück", "5.000–19.999 Stück", "20.000+ Stück / Jahr (Abrufe)"],
      ["Markenlabels, Etiketten & Verpackungsdruck", "Unser Loop-Label (keine eigene Marke)", "Inklusive", "Inklusive", "Inklusive"],
      ["Bezugsstoff", "Standard-Loop-Bezug", "Kuratierte Auswahl, Ihre Farbe & Ihr Label", "Individuelle Stoffauswahl", "Vollständig individuell / gemeinsam entwickelt"],
      ["Festigkeit & Zonierung", "Standardprofile X/Y/I × weich, mittel, fest", "Standard-Komfortprofile", "Individuelle Zonierung je Modell", "Entwicklung von Sortimenten mit mehreren Modellen"],
      ["Abmessungen", "Standardgrößen", "Regionale Standardgrößen", "Standard- + Sondergrößen", "Jede Größe innerhalb der technischen Grenzen"],
      ["Brandschutzprüfung", "Auf Anfrage je Auftrag", "Eine Norm je Auftrag", "Mehrere Märkte", "Programm für mehrere Märkte"],
      ["Material- & DPP-Datenpaket", "Stückliste", "Stückliste", "Stückliste + Recyclinganleitung", "Stückliste + strukturierte DPP-fähige Daten"],
    ],
    note: "Der Leistungsumfang der Stufen ist ein Richtwert. Endgültiger Umfang, Lieferzeit und Preise werden in Ihrem Angebot bestätigt. Unter 500 Stück tragen die Matratzen unser Loop-Label; Ihre eigene Marke ist ab 500 Stück möglich.",
  },
  cta: {
    title: "Bereit, Ihr zirkuläres Private-Label-Sortiment zu spezifizieren?",
    body: "Nennen Sie uns Volumen, Zielmarkt und Brandschutznorm. Sie erhalten eine technische Spezifikation und ein Mengenangebot. Ab 20 Stück unter unserem Loop-Label; Private Label ab 500 Stück.",
  },
  industriesTitle: "Wen wir beliefern",
  industryCards: [
    { title: "Hotellerie & Objektgeschäft", body: "Hotelgruppen und Objekteinkäufer, die Matratzen in großem Umfang durch ein verwertbares, servicefreundliches Produkt ersetzen.", route: "hospitality" },
    { title: "Handels- & Bettwarenmarken", body: "Marken, die eine zirkuläre Matratzenlinie unter eigenem Label einführen, ohne die Konstruktion selbst zu entwickeln.", route: "retail" },
    { title: "Institutionen & Kreuzfahrt", body: "Studierendenwohnheime, gesundheitsnahes Wohnen und Kreuzfahrtflotten mit hohem Volumen und häufigem Austausch von Bettwaren.", route: "privateLabel" },
    { title: "Nachhaltigkeit & Compliance", body: "Teams, die Produktdaten und Designentscheidungen im Vorfeld der EU-ESPR und des Digitalen Produktpasses vorbereiten.", route: "espr" },
  ],
  pages: {
    home: {
      metaTitle: "Zirkuläre Private-Label-Matratzen | CircularMattresses.com",
      metaDescription:
        "B2B-Private-Label- & OEM-Matratzen: Taschenfederkern aus Stahl + Polyester, 0 % PU-Schaum, 0 % Dauerklebstoff, lösbare Verbindung. ESPR- & DPP-fähig. Ab 20 Stück; Private Label ab 500.",
      breadcrumb: "Startseite",
      h1: "Zirkuläre Private-Label-Matratzen für Großabnehmer",
      lead:
        "Ein zirkuläres Sortiment auf einem zonierten Taschenfederkern aus Stahl: zwei Ausführungen nur aus Stahl und Polyester, ohne PU-Schaum und ohne dauerhaften Klebstoff, dazu eine Ausführung mit Naturlatex. Die Lagen werden zusammengeklickt und am Lebensende wieder gelöst. Erhältlich unter unserem Loop-Label ab 20 Stück oder unter Ihrer Marke ab 500 Stück.",
      facts: [
        { label: "Mindestbestellmenge", value: "20 Stück (Private Label 500)" },
        { label: "Materialien", value: "Stahl + Polyester (Latex-Ausführung optional)" },
        { label: "PU-Schaum / dauerhafter Klebstoff", value: "0 % / 0 %" },
        { label: "Verbindung", value: "Lösbare Click-Unclick-Verbindung" },
        { label: "Modell", value: "Ausschließlich B2B-Private-Label / OEM" },
        { label: "Regulatorischer Fokus", value: "EU-ESPR & Digitaler Produktpass" },
        { label: "Produktion", value: "Niederlande (EU), robotergestützte Montage" },
      ],
      sections: [
        {
          id: "architecture",
          h2: "Eine Matratzenkonstruktion, die auf Demontage ausgelegt ist",
          paras: [
            "Konventionelle Matratzen verbinden Schaum, Textilien und Federn mit Klebstoff, was eine saubere Trennung praktisch unmöglich macht. Die zirkuläre Konstruktion verwendet nur zwei Materialfamilien – Stahl und Polyester –, verbunden durch lösbare mechanische Verbindungen.",
            "Am Lebensende werden die Lagen gelöst. Die Stahlfedern gehen ins Stahlrecycling; die Polyesterlagen bilden einen sauberen Stoffstrom, der als Rohstoff für neue Matratzenkomponenten zurückgeführt werden soll.",
          ],
        },
        {
          id: "private-label",
          h2: "Ihre Marke, unsere zirkuläre Konstruktion",
          paras: [
            "Wir liefern die bewährte zirkuläre Konstruktion neutral und konfigurieren sie nach Ihrer Spezifikation: Bezugsstoff, Labels, Festigkeitszonierung, Abmessungen, Verpackung und regionale Brandschutznorm.",
          ],
          bullets: [
            "Ausschließlich B2B – kein Verkauf an Endverbraucher",
            "Ab 20 Stück je Auftrag unter unserem Loop-Label; Private Label ab 500 Stück",
            "Technische Spezifikation und Materialdaten je Auftrag",
          ],
        },
        {
          id: "production",
          h2: "Hergestellt in den Niederlanden auf einer robotergestützten Montagelinie",
          paras: [
            "Jede Matratze wird in den Niederlanden auf einer automatisierten, robotergestützten Montagelinie gefertigt. Jede Einheit durchläuft dieselbe programmierte Aufbaufolge – so wird jede Einheit eines Auftrags nach derselben Spezifikation montiert.",
          ],
          bullets: [
            "Wiederholbarer Aufbau: identische Lagenfolge und Click-Verbindungen bei jeder Einheit",
            "Gleichbleibende Abmessungen und Festigkeit innerhalb der Toleranzen Ihrer technischen Spezifikation",
            "Produktion in der EU: Ursprungszeugnis auf Anfrage und kurze Lieferwege zu europäischen Märkten",
          ],
        },
      ],
      faq: [
        { q: "Wie hoch ist die Mindestbestellmenge?", a: "20 Stück je Auftrag unter unserem Loop-Label. Private Label (Ihre Marke, Labels und Verpackung) ab 500 Stück je Auftrag. Wir verkaufen nicht an Endverbraucher." },
        { q: "Enthält die Matratze PU-Schaum oder Klebstoff?", a: "Die beiden Ausführungen aus Stahl und Polyester enthalten 0 % Polyurethanschaum und 0 % dauerhaften Klebstoff; ihre Lagen sind mit lösbaren Click-Unclick-Verbindungen verbunden. Die Latex-Ausführung hat zusätzlich eine Komfortschicht aus Naturlatex; ihre vollständige Zusammensetzung steht im technischen Datenblatt." },
        { q: "Aus welchen Materialien besteht die Matratze?", a: "Aus Stahl-Taschenfedern sowie Komfort-, 3D-Gewirke-, Unter- und Bezugslagen aus Polyester. Die Latex-Ausführung hat zusätzlich eine Komfortschicht aus Naturlatex." },
        { q: "Kann die Matratze unsere eigene Marke tragen?", a: "Ja. Das Produkt wird neutral geliefert und mit Ihren Labels, Ihrem Bezug, Ihrer Verpackung und Ihren Modellnamen ausgestattet." },
        { q: "Ist das Produkt auf die EU-ESPR und den Digitalen Produktpass vorbereitet?", a: "Das Design greift die Prioritäten der ESPR auf: kurze Stückliste, keine dauerhaften Verklebungen und trennbare monomaterielle Lagen. Jeder Auftrag umfasst Materialdaten, die in einen DPP einfließen können. Die endgültigen ESPR-Anforderungen an Matratzen hängen vom künftigen delegierten Rechtsakt ab." },
        { q: "Wo werden die Matratzen hergestellt?", a: "In den Niederlanden, auf einer automatisierten, robotergestützten Montagelinie. Ein Ursprungszeugnis ist auf Anfrage erhältlich." },
      ],
    },
    specifications: {
      metaTitle: "Technische Spezifikationen & Querschnitt – zirkuläre Matratze",
      metaDescription:
        "Querschnitt und Spezifikationen: Taschenfederkern aus Stahl, Polyesterlagen, lösbare Click-Unclick-Verbindung, 0 % PU-Schaum, 0 % Dauerklebstoff, abnehmbarer Bezug.",
      breadcrumb: "Spezifikationen",
      h1: "Technische Spezifikationen & Querschnitt",
      lead:
        "Aufschlüsselung der zirkulären Konstruktion aus Stahl und Polyester, Lage für Lage. Alle Maß- und Komfortparameter werden je Private-Label-Auftrag konfiguriert und im technischen Datenblatt bestätigt.",
      facts: [
        { label: "Kern", value: "Taschenfederkern aus Stahl, zonierbar" },
        { label: "Komfort & Bezug", value: "Polyesterfaser, 3D-Gewirke, Strickbezug" },
        { label: "PU-Schaum", value: "0 %" },
        { label: "Dauerhafter Klebstoff", value: "0 %" },
        { label: "Verbindung der Lagen", value: "Lösbare Click-Unclick-Verbindung" },
        { label: "Brandschutznormen (je Auftrag)", value: "EN 597-1/-2, BS 7177, weitere auf Anfrage" },
        { label: "Produktion", value: "Niederlande, robotergestützte Montage" },
      ],
      sections: [
        {
          id: "steel",
          h2: "Taschenfederkern aus Stahl",
          paras: [
            "Einzeln eingetaschte Stahlfedern sorgen für punktelastische Unterstützung. Zonierung (z. B. Schulter-, Lenden- und Beinzone), Federanzahl und Kernhöhe werden je Modell festgelegt.",
          ],
        },
        {
          id: "polyester",
          h2: "Komfort- und Textillagen aus Polyester",
          paras: [
            "Der Komfort entsteht aus Polyesterfaser und 3D-Abstandsgewirken statt aus Schaum. Da alle Textillagen zur Polyesterfamilie gehören, entstehen am Lebensende keine Mischfaserströme.",
          ],
        },
        {
          id: "bonding",
          h2: "Lösbare Click-Unclick-Verbindung",
          paras: [
            "Die Lagen sind mechanisch verbunden, nicht verklebt. Die Verbindungen halten die Konstruktion im Gebrauch zusammen und lassen sich für Demontage, Reparatur oder Recycling lösen.",
          ],
        },
        {
          id: "ventilation",
          h2: "Belüftung und Hygiene",
          bullets: [
            "Der offene Federkern lässt Luft durch die Matratze zirkulieren",
            "3D-Gewirke aus Polyester sind offen strukturiert, anders als geschlossener Schaum",
            "Abnehmbarer Bezug mit Reißverschluss; waschbare Oberbezug-Optionen für den Objektbereich",
          ],
        },
        {
          id: "production",
          h2: "Produktion & Konsistenz",
          bullets: [
            "Hergestellt in den Niederlanden (EU)",
            "Automatisierte, robotergestützte Montagelinie",
            "Dieselbe programmierte Aufbaufolge für jede Einheit eines Auftrags",
            "Toleranzen für Abmessungen und Festigkeit werden je Auftrag in der technischen Spezifikation festgelegt",
          ],
        },
      ],
      faq: [
        { q: "Welche Matratzengrößen sind verfügbar?", a: "Standardgrößen für EU, UK und USA sowie Sondermaße innerhalb der technischen Grenzen. Die Größen werden je Auftrag im Datenblatt festgelegt." },
        { q: "Wie wird die Festigkeit konfiguriert?", a: "Über Drahtstärke der Federn, Federzonierung und den Aufbau der Polyester-Komfortschicht. Festigkeitsprofile werden je Modell vereinbart und vor der Serienproduktion bemustert." },
        { q: "Welche Brandschutznormen können erfüllt werden?", a: "Die Konstruktion wird je Auftrag nach der geforderten Norm spezifiziert und geprüft, z. B. EN 597-1 und EN 597-2 (EU), BS 7177 einschließlich Crib 5, sofern die Gefährdungskategorie dies erfordert (UK). Weitere Normen auf Anfrage." },
        { q: "Ist der Bezug abnehmbar und waschbar?", a: "Der Bezug ist per Reißverschluss abnehmbar. Waschbare Oberbezug-Optionen sind für Hotellerie und institutionelle Nutzung erhältlich." },
        { q: "Stellen Sie ein technisches Datenblatt bereit?", a: "Ja. Fordern Sie es per E-Mail an hello@circularmattresses.com an; es enthält Lagenaufbau, Materialien, Abmessungen und Prüfnormen für Ihre Konfiguration." },
      ],
    },
    privateLabel: {
      metaTitle: "Zirkuläre Private-Label-Matratzen – OEM, MOQ 500 Stück",
      metaDescription:
        "Unser Private-Label-Programm: Bezug, Labels, Festigkeitszonen, Größen, Verpackung und Brandschutznorm auf zirkulärer Basis aus Stahl & Polyester. MOQ 500.",
      breadcrumb: "Eigenmarke / Private Label",
      h1: "Private-Label-Programm (MOQ ab 500)",
      lead:
        "Führen Sie ein zirkuläres Matratzensortiment unter Ihrer eigenen Marke ein, ohne die Konstruktion selbst zu entwickeln. Sie definieren Marke, Markt und Komfort; wir entwickeln und produzieren die zirkuläre Konstruktion.",
      facts: [
        { label: "Mindestbestellmenge", value: "500 Stück je Auftrag" },
        { label: "Anpassbar", value: "Bezug, Labels, Zonen, Größen, Verpackung" },
        { label: "Brandschutznorm", value: "Je Zielmarkt" },
        { label: "Gelieferte Daten", value: "Stückliste & Recyclinganleitung" },
      ],
      sections: [
        {
          id: "process",
          h2: "So läuft das Programm ab",
          bullets: [
            "1. Anfrage – Volumen, Markt, Brandschutznorm, Größen und Zielkomfort",
            "2. Technische Spezifikation und Angebot",
            "3. Prototypmuster mit Ihrem Bezug und Ihren Labels",
            "4. Freigabe und Brandschutzprüfung für Ihren Markt",
            "5. Serienproduktion und Lieferung in vereinbarten Abrufen",
          ],
        },
        {
          id: "custom",
          h2: "Was Sie anpassen können",
          bullets: [
            "Bezugsstoff, Farbe und Steppmuster (auf Polyesterbasis)",
            "Markenlabels, Pflichtetiketten, Anhänger und Modellnamen",
            "Festigkeitsprofile und Federzonierung",
            "Abmessungen und Höhen je Region",
            "Verpackung: flach oder rollverpackt, sofern die Konstruktion es zulässt, mit Ihrem Markenaufdruck",
            "Regionale Brandschutznorm je Markt",
          ],
        },
      ],
      faq: [
        { q: "Können wir mit weniger als 500 Stück beginnen?", a: "Ja. Ab 20 Stück liefern wir dieselbe Ausführung unter unserem Loop-Label, zum Beispiel für einen Markttest oder einen Pilotstandort. Ihre eigene Marke, Labels und Verpackung sind ab 500 Stück je Auftrag möglich." },
        { q: "Kann die MOQ von 500 Stück auf mehrere Größen aufgeteilt werden?", a: "Ja, ein Auftrag kann mehrere Größen innerhalb einer Konstruktion kombinieren. Die Aufteilungsregeln werden im Angebot bestätigt." },
        { q: "Sehen unsere Kunden Ihre Marke?", a: "Nein. Das Produkt wird vollständig neutral geliefert und ausschließlich mit Ihrer Marke ausgestattet." },
        { q: "Gehören uns die Modellnamen und Designs?", a: "Ihre Markenelemente, Namen und Bezugsdesigns bleiben Ihr Eigentum. Die zugrunde liegende zirkuläre Konstruktion wird im Rahmen des Liefervertrags bereitgestellt." },
        { q: "Können wir vor einer verbindlichen Bestellung Muster anfordern?", a: "Ja. Prototypmuster in Ihrer Konfiguration sind vor der Serienproduktion Teil des Programms." },
        { q: "Darf auf unserer Verpackung „Hergestellt in den Niederlanden“ stehen?", a: "Die Matratzen werden in den Niederlanden hergestellt; ein Ursprungszeugnis ist je Auftrag erhältlich. Prüfen Sie vor dem Druck die Vorschriften zur Ursprungskennzeichnung Ihrer Absatzmärkte." },
      ],
    },
    hospitality: {
      metaTitle: "Zirkuläre Hotelmatratzen – Mengenlieferung für Hotellerie",
      metaDescription:
        "Zirkuläre Matratzen für Hotelgruppen und Objekteinkauf: Stahl & Polyester, 0 % PU-Schaum, abnehmbarer waschbarer Bezug, Brandschutznormen, ab 20 Stück.",
      breadcrumb: "Hotellerie",
      h1: "Mengenlieferung für Hotellerie & Objektgeschäft",
      lead:
        "Zirkuläre Matratzen für Hotelgruppen, Serviced Apartments und Objekteinrichtungen: servicefreundlich im Gebrauch, trennbar am Lebensende und nach den Brandschutznormen für den Objektbereich spezifiziert.",
      facts: [
        { label: "Mindestbestellmenge", value: "20 Stück (Private Label 500)" },
        { label: "Brandschutznormen Objektbereich", value: "EN 597-1/-2, BS 7177 (je Auftrag)" },
        { label: "Bezug", value: "Abnehmbar; waschbare Oberbezug-Optionen" },
        { label: "Lebensende", value: "Lösen → Stoffströme Stahl + Polyester" },
      ],
      sections: [
        {
          id: "why",
          h2: "Warum sich der Hoteleinkauf für zirkuläre Matratzen entscheidet",
          bullets: [
            "Austauschzyklen liefern verwertbares Material statt Sperrmüll",
            "Abnehmbare Bezüge unterstützen Hygieneroutinen und verlängern die Nutzungsdauer",
            "Materialdaten unterstützen Scope-3-Berichterstattung und ESG-Offenlegungen",
            "Eine Spezifikation lässt sich über mehrere Häuser und Märkte ausrollen",
          ],
        },
        {
          id: "rollout",
          h2: "Rollouts über mehrere Häuser",
          paras: [
            "Rahmenverträge ermöglichen gestaffelte Abrufe je Haus oder Renovierungsphase, mit fester Spezifikation und einheitlichem Gästeerlebnis im gesamten Portfolio.",
          ],
        },
      ],
      faq: [
        { q: "Können Sie für ein Renovierungsprogramm in Phasen liefern?", a: "Ja. Rahmenaufträge ermöglichen terminierte Abrufe; die Mindestmenge (20 Stück, bzw. 500 Stück für Private Label) gilt je Auftrag oder Rahmenvertrag, wie im Angebot vereinbart." },
        { q: "Welche Brandschutznorm gilt für Hotels?", a: "Das hängt vom Land ab. Im Vereinigten Königreich BS 7177 mit der vom Betrieb festgelegten Gefährdungskategorie; in der EU üblicherweise EN 597-1/-2 zuzüglich nationaler Vorschriften. Wir prüfen nach der von Ihnen vorgegebenen Norm." },
        { q: "Ist die Matratze mit unseren vorhandenen Bettunterbauten kompatibel?", a: "Abmessungen und Höhen werden je Auftrag passend zu Ihren Unterbauten und Toppern konfiguriert." },
        { q: "Was geschieht mit den Matratzen am Lebensende?", a: "Sie sind darauf ausgelegt, gelöst und in Stahl und Polyester getrennt zu werden. Die Rücknahmelogistik am Lebensende kann je Vertrag besprochen werden." },
      ],
    },
    retail: {
      metaTitle: "Zirkuläre Private-Label-Matratzen für Handels- & Bettenmarken",
      metaDescription:
        "Zirkuläre Matratzenlinie unter Ihrer Marke: Stahl & Polyester, 0 % PU-Schaum, 0 % Dauerklebstoff, lösbare Verbindung. Private Label ab 500 Stück, ESPR-/DPP-fähig.",
      breadcrumb: "Handelsmarken",
      h1: "Handels- & Bettwarenmarken mit zirkulären Linien",
      lead:
        "Ergänzen Sie Ihr Sortiment um eine glaubwürdige zirkuläre Matratze – mit einer Konstruktion, die anhand ihrer Materialzusammensetzung überprüfbar ist (Stahl und Polyester, kein Schaum, kein Klebstoff), und einem Datenpaket, das Ihre Produktaussagen belegt.",
      facts: [
        { label: "Mindestbestellmenge", value: "20 Stück (Private Label 500)" },
        { label: "Marke", value: "Ausschließlich Ihre (vollständig neutrale Lieferung)" },
        { label: "Belege für Aussagen", value: "Stückliste je Modell" },
        { label: "Sortiment", value: "Vom Einzelmodell bis zur Linie mit mehreren Modellen" },
        { label: "Herkunft", value: "Hergestellt in den Niederlanden" },
      ],
      sections: [
        {
          id: "claims",
          h2: "Produktaussagen, die Sie belegen können",
          paras: [
            "Die EU-Vorgaben für Umweltaussagen werden verschärft. Aussagen wie „0 % PU-Schaum“ und „kein dauerhafter Klebstoff“ sind anhand der Stückliste überprüfbar, die wir je Modell liefern. Aussagen zur Recyclingfähigkeit sollten sich auf den tatsächlich verfügbaren Recyclingweg in Ihren Absatzmärkten beziehen.",
          ],
        },
        {
          id: "range",
          h2: "Ein Sortiment aufbauen, nicht nur eine einzelne SKU",
          bullets: [
            "Komfortstufen über Federzonierung und den Aufbau der Polyester-Komfortschicht",
            "Bezugs- und Steppvarianten je Stufe",
            "Marktspezifische Größen und Brandschutznormen auf Basis einer Konstruktion",
          ],
        },
      ],
      faq: [
        { q: "Können wir die Matratze unter unserer Marke online direkt an Endverbraucher verkaufen?", a: "Ja, Ihre Marke kann an Endverbraucher verkaufen. Wir beliefern Sie ausschließlich in großen Mengen (B2B, Private Label ab 500 Stück)." },
        { q: "Kann die Matratze für den E-Commerce rollverpackt werden?", a: "Das Verpackungsformat hängt von der endgültigen Konstruktion ab und wird in der technischen Spezifikation bestätigt." },
        { q: "Welche Dokumentation erhalten wir für Marketingaussagen?", a: "Eine Stückliste je Modell sowie, je nach Stufe, Recyclinganleitungen und strukturierte Daten, die sich für einen Digitalen Produktpass eignen." },
        { q: "Können wir mehrere Komfortstufen anbieten?", a: "Ja. Festigkeitsstufen entstehen über die Federzonierung und den Aufbau der Polyester-Komfortschicht." },
      ],
    },
    espr: {
      metaTitle: "EU-ESPR & Digitaler Produktpass für Matratzen – Leitfaden",
      metaDescription:
        "Was die Ökodesign-Verordnung für nachhaltige Produkte (ESPR) und der Digitale Produktpass für Matratzeneinkäufer bedeuten und wie zirkuläres Design vorbereitet.",
      breadcrumb: "EU-ESPR & DPP",
      h1: "EU-ESPR & Digitaler Produktpass: Vorbereitung für Matratzen",
      lead:
        "Die EU-Ökodesign-Verordnung für nachhaltige Produkte (ESPR) wird produktspezifische Anforderungen an Haltbarkeit, Recyclingfähigkeit und Information festlegen. Matratzen stehen auf der Prioritätenliste der Kommission. Dieser Leitfaden fasst zusammen, worauf sich Einkäufer vorbereiten sollten.",
      facts: [
        { label: "Verordnung", value: "ESPR – Regulation (EU) 2024/1781" },
        { label: "In Kraft seit", value: "18. Juli 2024" },
        { label: "Matratzen", value: "Prioritäres Produkt im Arbeitsplan 2025–2030" },
        { label: "Voraussichtliche Anwendung", value: "Etwa 2030/2031 (abhängig vom delegierten Rechtsakt)" },
        { label: "Digitaler Produktpass (DPP)", value: "Erforderlich, sofern der delegierte Rechtsakt ihn vorschreibt" },
      ],
      sections: [
        {
          id: "what",
          h2: "Was die ESPR ist",
          paras: [
            "Die ESPR ist eine Rahmenverordnung. Sie gilt für eine Produktgruppe, sobald die Kommission einen delegierten Rechtsakt mit Anforderungen für diese Gruppe erlässt. Solche Anforderungen können Haltbarkeit, Reparierbarkeit, Rezyklatanteil, Recyclingfähigkeit, das Vorhandensein besorgniserregender Stoffe und Produktinformationen über einen Digitalen Produktpass umfassen.",
          ],
        },
        {
          id: "timeline",
          h2: "Zeitlicher Rahmen",
          bullets: [
            "Juli 2024 – Die ESPR tritt in Kraft",
            "April 2025 – Der erste ESPR-Arbeitsplan (2025–2030) nennt Matratzen unter den prioritären Produkten",
            "Als Nächstes – Vorbereitungsstudie und delegierter Rechtsakt für Matratzen",
            "Etwa 2030/2031 – voraussichtliche Anwendung der Anforderungen an Matratzen (das tatsächliche Datum legt der delegierte Rechtsakt fest, in der Regel mindestens 18 Monate nach Erlass)",
          ],
        },
        {
          id: "dpp",
          h2: "Digitaler Produktpass: welche Daten Sie bereithalten sollten",
          bullets: [
            "Eindeutige Produktkennung je Modell oder Charge",
            "Materialzusammensetzung / Stückliste",
            "Angaben zu besorgniserregenden Stoffen",
            "Demontage- und Entsorgungsanleitung",
            "Konformitätsnachweise (z. B. Brandschutzprüfungen)",
          ],
        },
        {
          id: "design",
          h2: "Wie die zirkuläre Konstruktion Sie vorbereitet",
          paras: [
            "Designentscheidungen von heute bestimmen die Compliance-Kosten von morgen. Eine Konstruktion aus zwei Materialien ohne dauerhafte Verklebung vereinfacht Demontageanleitungen, die Bewertung der Recyclingfähigkeit und die DPP-Daten. Sie kann Anforderungen, die noch nicht erlassen sind, nicht vorwegnehmen, beseitigt aber die größten Probleme: verklebte Mehrmaterialverbunde und PU-Schaum.",
          ],
        },
      ],
      faq: [
        { q: "Gelten die ESPR-Anforderungen an Matratzen bereits heute?", a: "Nein. Die ESPR ist in Kraft, matratzenspezifische Anforderungen gelten jedoch erst, wenn ein delegierter Rechtsakt für Matratzen erlassen und dessen Anwendungsdatum erreicht ist." },
        { q: "Wann wird der Digitale Produktpass für Matratzen verpflichtend?", a: "Sobald der delegierte Rechtsakt für Matratzen ihn vorschreibt und anwendbar ist. Die Branchenplanung geht häufig von etwa 2030/2031 aus; das rechtsverbindliche Datum wird im Rechtsakt festgelegt." },
        { q: "Gilt die ESPR auch für Produkte, die im B2B-Geschäft verkauft werden?", a: "Die ESPR gilt für Produkte, die auf dem EU-Markt in Verkehr gebracht werden, einschließlich solcher, die zwischen Unternehmen verkauft werden." },
        { q: "Garantiert eine zirkuläre Konstruktion die ESPR-Konformität?", a: "Keine Konstruktion kann die Einhaltung von Anforderungen garantieren, die noch nicht veröffentlicht sind. Die zirkuläre Konstruktion ist auf die dokumentierten ESPR-Prioritäten ausgerichtet: Recyclingfähigkeit, Verzicht auf schwer trennbare Verbundmaterialien und transparente Materialdaten." },
      ],
    },
    logistics: LOGISTICS["de-de"],
    about: ABOUT["de-de"],
    rfq: {
      metaTitle: "Mengenangebot anfragen – zirkuläre Matratzen (ab 20 Stück)",
      metaDescription:
        "Fordern Sie ein Mengenangebot oder ein technisches Datenblatt für zirkuläre Private-Label-Matratzen an. Ausschließlich B2B, ab 20 Stück; Private Label ab 500 Stück.",
      breadcrumb: "Angebot anfragen",
      h1: "Mengenangebot oder technisches Datenblatt anfragen",
      lead:
        "Nennen Sie uns Volumen, Zielmarkt und Brandschutznorm. Sie erhalten eine technische Spezifikation und ein Angebot. Ausschließlich B2B – ab 20 Stück unter unserem Loop-Label, Private Label ab 500 Stück.",
      facts: [
        { label: "Mindestbestellmenge", value: "20 Stück (Private Label 500)" },
        { label: "Anfrageberechtigt", value: "Ausschließlich Unternehmen" },
        { label: "Sie erhalten", value: "Datenblatt + Angebot" },
      ],
      sections: [],
      faq: [
        { q: "Können wir weniger als 500 Stück bestellen?", a: "Ja, ab 20 Stück je Auftrag. Unter 500 Stück tragen die Matratzen unser Loop-Label; Private Label mit Ihrer eigenen Marke ab 500 Stück." },
        { q: "Welche Angaben beschleunigen das Angebot?", a: "Volumen je Größe, Zielmarkt bzw. Zielmärkte, geforderte Brandschutznorm, Komfortprofil und gewünschte Verpackung." },
      ],
    },
  },
  form: {
    requestType: "Ich möchte",
    requestTypes: [
      { value: "quote", label: "Ein Mengenangebot" },
      { value: "spec-sheet", label: "Ein technisches Datenblatt" },
    ],
    company: "Firmenname",
    name: "Ihr Name",
    email: "Geschäftliche E-Mail-Adresse",
    emailHint: "Bitte verwenden Sie Ihre Firmen-E-Mail-Adresse.",
    country: "Land",
    industry: "Branche",
    industries: [
      { value: "hospitality", label: "Hotellerie / Hotelgruppe" },
      { value: "retail", label: "Handel / Bettwarenmarke" },
      { value: "institutional", label: "Institutionen / Studierendenwohnheime" },
      { value: "cruise", label: "Kreuzfahrt / Schifffahrt" },
      { value: "distributor", label: "Distributor / Großhändler" },
      { value: "other", label: "Sonstige" },
    ],
    volume: "Geschätztes Bestellvolumen (Stück)",
    volumeHint: "Mindestens 20 Stück (unser Loop-Label). Private Label ab 500 Stück.",
    volumeError: "Die Mindestbestellmenge beträgt 20 Stück.",
    market: "Zielmarkt",
    markets: [
      { value: "eu", label: "Europäische Union" },
      { value: "uk", label: "Vereinigtes Königreich" },
      { value: "north-america", label: "Nordamerika" },
      { value: "middle-east", label: "Naher Osten" },
      { value: "apac", label: "Asien-Pazifik" },
      { value: "other", label: "Sonstige / mehrere" },
    ],
    fireStandard: "Brandschutznorm",
    fireStandards: [
      { value: "en-597", label: "EN 597-1 / EN 597-2" },
      { value: "bs-7177", label: "BS 7177 (inkl. Crib 5, sofern erforderlich)" },
      { value: "other", label: "Sonstige (bitte unter Anmerkungen angeben)" },
      { value: "unknown", label: "Noch nicht festgelegt" },
    ],
    sizes: "Größen",
    sizesPlaceholder: "z. B. 90×200 cm: 1.200 Stück; 160×200 cm: 800 Stück",
    notes: "Anmerkungen",
    notesPlaceholder: "Komfortprofil, Verpackung, Zeitplan, Abrufe im Rahmenvertrag…",
    consent: "Ich bin damit einverstanden, dass meine Angaben zur Beantwortung dieser Anfrage verwendet werden.",
    submit: "Anfrage senden",
    sending: "Wird gesendet…",
    success: "Vielen Dank. Ihre Anfrage ist eingegangen; wir antworten per E-Mail.",
    error: "Etwas ist schiefgelaufen. Bitte prüfen Sie die Felder und versuchen Sie es erneut.",
    required: "Pflichtfeld",
    select: "Bitte wählen…",
  },
};

export default de;
