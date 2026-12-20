import type { Locale } from "@/lib/i18n";
import type { PageCopy } from "./types";

/**
 * About page. Background from the public lunesta.one site only (two brothers, bedding trade, long-term owners).
 * No names or photos until the founders supply them. Never use deal-room or playbook material here.
 */
export const ABOUT_NAV: Record<Locale, string> = { en: "About us", "de-de": "Über uns", "fr-fr": "À propos", "nl-nl": "Over ons" };

export const ABOUT: Record<Locale, PageCopy> = {
  en: {
    metaTitle: "About Us: Two Brothers from the Bedding Trade | CircularMattresses.com",
    metaDescription: "CircularMattresses.com is run by Lunesta B.V., a Dutch company of two brothers from the bedding trade. Direct contact, open quotations and long-term partnerships.",
    breadcrumb: "About us",
    h1: "Two brothers from the bedding trade",
    lead: "CircularMattresses.com is run by Lunesta B.V. in Strijen, the Netherlands. We are two brothers who come out of the bedding trade: we have stood on shop floors, carried mattresses up staircases and seen what happens to a good product when it is only ever sold on price. This range is our answer to that.",
    facts: [
      { label: "Company", value: "Lunesta B.V., Strijen (NL)" },
      { label: "Who you deal with", value: "The two founders, directly" },
      { label: "Background", value: "The bedding and mattress trade" },
      { label: "Contact", value: "hello@circularmattresses.com · WhatsApp" },
    ],
    sections: [
      { id: "why", h2: "Why circular mattresses", paras: [
        "Most mattresses end their life as a single block of foam, springs and glue that is hard to take apart. We wanted a mattress that a hotel group or a retail brand can sell with a straight face for years: comfortable, made in the Netherlands, and designed so its materials can be separated again.",
        "That is why the range is built on steel springs and polyester layers joined with a reversible click-unclick bond instead of permanent glue, with a natural latex option for buyers who want it.",
      ] },
      { id: "how", h2: "How we work", bullets: [
        "You deal with us directly. Two people, one inbox: there is no layer of account managers between you and the people who decide.",
        "Open quotations. You see what drives the price per unit: build, size, volume, customisation and delivery terms.",
        "A straight answer. If a specification, volume or deadline does not work for us, we say so early and explain why.",
        "Discretion. Brand plans and launch dates stay between us; we sign a confidentiality agreement on request before you share anything.",
      ] },
      { id: "long-term", h2: "Built for the long term", paras: [
        "Lunesta builds and owns companies in sleep and wellbeing for the long run, without a fund or an exit date behind it. For private label buyers that means a supplier that intends to be here for your second and third order, not only the first.",
      ] },
      { id: "production", h2: "Made in the Netherlands", paras: [
        "The mattresses are produced in the Netherlands on an automated, robot-guided assembly line. We take care of specification, private label development, quotation and logistics, so you have one point of contact from first sample to last container.",
      ] },
    ],
    faq: [
      { q: "Who is behind CircularMattresses.com?", a: "Lunesta B.V., a Dutch private company (KvK 98367250) based in Strijen, run by two brothers from the bedding trade." },
      { q: "Do you produce the mattresses yourselves?", a: "The mattresses are produced in the Netherlands on an automated, robot-guided assembly line. We manage specification, private label, quotation and logistics as your single point of contact." },
      { q: "How can I reach you?", a: "By email at hello@circularmattresses.com, via WhatsApp on +31 6 3911 6037, or through the request-for-quote form." },
    ],
  },
  "de-de": {
    metaTitle: "Über uns: Zwei Brüder aus der Bettenbranche | CircularMattresses.com",
    metaDescription: "CircularMattresses.com wird von der Lunesta B.V. betrieben, einem niederländischen Unternehmen zweier Brüder aus der Bettenbranche. Direkter Kontakt, offene Angebote, langfristige Partnerschaften.",
    breadcrumb: "Über uns",
    h1: "Zwei Brüder aus der Bettenbranche",
    lead: "CircularMattresses.com wird von der Lunesta B.V. in Strijen (Niederlande) betrieben. Wir sind zwei Brüder aus der Bettenbranche: Wir haben im Laden gestanden, Matratzen Treppen hinaufgetragen und gesehen, was mit einem guten Produkt passiert, wenn es nur noch über den Preis verkauft wird. Dieses Sortiment ist unsere Antwort darauf.",
    facts: [
      { label: "Unternehmen", value: "Lunesta B.V., Strijen (NL)" },
      { label: "Ihr Ansprechpartner", value: "Direkt die beiden Gründer" },
      { label: "Hintergrund", value: "Betten- und Matratzenbranche" },
      { label: "Kontakt", value: "hello@circularmattresses.com · WhatsApp" },
    ],
    sections: [
      { id: "why", h2: "Warum zirkuläre Matratzen", paras: [
        "Die meisten Matratzen enden als ein Block aus Schaum, Federn und Klebstoff, der sich kaum zerlegen lässt. Wir wollten eine Matratze, die eine Hotelgruppe oder Handelsmarke über Jahre mit gutem Gewissen verkaufen kann: komfortabel, in den Niederlanden hergestellt und so konstruiert, dass sich die Materialien wieder trennen lassen.",
        "Deshalb basiert das Sortiment auf Stahlfedern und Polyesterlagen, die lösbar statt dauerhaft verklebt verbunden werden, mit einer Naturlatex-Option für Käufer, die das wünschen.",
      ] },
      { id: "how", h2: "Wie wir arbeiten", bullets: [
        "Sie sprechen direkt mit uns. Zwei Personen, ein Postfach: keine Ebene von Account-Managern zwischen Ihnen und den Entscheidern.",
        "Offene Angebote. Sie sehen, was den Stückpreis bestimmt: Ausführung, Größe, Menge, Individualisierung und Lieferbedingungen.",
        "Eine klare Antwort. Passt eine Spezifikation, Menge oder Frist nicht, sagen wir das früh und begründen es.",
        "Diskretion. Markenpläne und Launchtermine bleiben unter uns; auf Wunsch unterzeichnen wir vorab eine Vertraulichkeitsvereinbarung.",
      ] },
      { id: "long-term", h2: "Auf lange Sicht angelegt", paras: [
        "Lunesta baut und hält Unternehmen in den Bereichen Schlaf und Wohlbefinden langfristig, ohne Fonds und ohne Exit-Datum. Für Private-Label-Käufer bedeutet das einen Lieferanten, der auch für Ihren zweiten und dritten Auftrag da sein will.",
      ] },
      { id: "production", h2: "Hergestellt in den Niederlanden", paras: [
        "Die Matratzen werden in den Niederlanden auf einer automatisierten, robotergeführten Montagelinie produziert. Wir kümmern uns um Spezifikation, Private-Label-Entwicklung, Angebot und Logistik: ein Ansprechpartner vom ersten Muster bis zum letzten Container.",
      ] },
    ],
    faq: [
      { q: "Wer steht hinter CircularMattresses.com?", a: "Die Lunesta B.V., eine niederländische Gesellschaft (KvK 98367250) mit Sitz in Strijen, geführt von zwei Brüdern aus der Bettenbranche." },
      { q: "Produzieren Sie die Matratzen selbst?", a: "Die Matratzen werden in den Niederlanden auf einer automatisierten, robotergeführten Montagelinie produziert. Wir verantworten Spezifikation, Private Label, Angebot und Logistik als Ihr zentraler Ansprechpartner." },
      { q: "Wie erreiche ich Sie?", a: "Per E-Mail an hello@circularmattresses.com, per WhatsApp unter +31 6 3911 6037 oder über das Anfrageformular." },
    ],
  },
  "fr-fr": {
    metaTitle: "À propos\u202f: deux frères issus de la literie | CircularMattresses.com",
    metaDescription: "CircularMattresses.com est exploité par Lunesta B.V., une société néerlandaise de deux frères issus de la literie. Contact direct, devis transparents, partenariats durables.",
    breadcrumb: "À propos",
    h1: "Deux frères issus de la literie",
    lead: "CircularMattresses.com est exploité par Lunesta B.V., à Strijen (Pays-Bas). Nous sommes deux frères issus du commerce de la literie\u202f: nous avons été en magasin, monté des matelas dans les escaliers et vu ce qui arrive à un bon produit quand il n’est plus vendu que sur le prix. Cette gamme est notre réponse.",
    facts: [
      { label: "Société", value: "Lunesta B.V., Strijen (NL)" },
      { label: "Vos interlocuteurs", value: "Les deux fondateurs, directement" },
      { label: "Parcours", value: "Le commerce de la literie et du matelas" },
      { label: "Contact", value: "hello@circularmattresses.com · WhatsApp" },
    ],
    sections: [
      { id: "why", h2: "Pourquoi des matelas circulaires", paras: [
        "La plupart des matelas finissent comme un bloc de mousse, de ressorts et de colle difficile à démonter. Nous voulions un matelas qu’un groupe hôtelier ou une marque de distribution puisse vendre en toute confiance pendant des années\u202f: confortable, fabriqué aux Pays-Bas et conçu pour que ses matériaux puissent être séparés.",
        "C’est pourquoi la gamme repose sur des ressorts en acier et des couches de polyester assemblées de façon réversible plutôt que collées définitivement, avec une option en latex naturel pour les acheteurs qui le souhaitent.",
      ] },
      { id: "how", h2: "Notre façon de travailler", bullets: [
        "Vous traitez directement avec nous. Deux personnes, une seule boîte mail\u202f: aucun intermédiaire entre vous et ceux qui décident.",
        "Des devis transparents. Vous voyez ce qui détermine le prix unitaire\u202f: version, taille, volume, personnalisation et conditions de livraison.",
        "Une réponse claire. Si une spécification, un volume ou un délai ne nous convient pas, nous le disons tôt et expliquons pourquoi.",
        "Discrétion. Vos projets de marque et dates de lancement restent entre nous\u202f; nous signons un accord de confidentialité sur demande.",
      ] },
      { id: "long-term", h2: "Une vision à long terme", paras: [
        "Lunesta développe et détient des entreprises du sommeil et du bien-être sur le long terme, sans fonds ni date de sortie. Pour un acheteur en marque propre, c’est un fournisseur qui compte être là pour votre deuxième et troisième commande.",
      ] },
      { id: "production", h2: "Fabriqué aux Pays-Bas", paras: [
        "Les matelas sont produits aux Pays-Bas sur une ligne d’assemblage automatisée et guidée par robot. Nous prenons en charge la spécification, le développement en marque propre, le devis et la logistique\u202f: un seul interlocuteur du premier échantillon au dernier conteneur.",
      ] },
    ],
    faq: [
      { q: "Qui est derrière CircularMattresses.com\u202f?", a: "Lunesta B.V., société néerlandaise (KvK 98367250) basée à Strijen, dirigée par deux frères issus de la literie." },
      { q: "Fabriquez-vous les matelas vous-mêmes\u202f?", a: "Les matelas sont produits aux Pays-Bas sur une ligne d’assemblage automatisée et guidée par robot. Nous gérons la spécification, la marque propre, le devis et la logistique en tant qu’interlocuteur unique." },
      { q: "Comment vous joindre\u202f?", a: "Par e-mail à hello@circularmattresses.com, par WhatsApp au +31 6 3911 6037 ou via le formulaire de demande de devis." },
    ],
  },
  "nl-nl": {
    metaTitle: "Over ons: twee broers uit de beddenbranche | CircularMattresses.com",
    metaDescription: "CircularMattresses.com wordt gerund door Lunesta B.V., een Nederlands bedrijf van twee broers uit de beddenbranche. Direct contact, open offertes en langdurige samenwerking.",
    breadcrumb: "Over ons",
    h1: "Twee broers uit de beddenbranche",
    lead: "CircularMattresses.com wordt gerund door Lunesta B.V. in Strijen. Wij zijn twee broers uit de beddenbranche: we hebben op de winkelvloer gestaan, matrassen de trap op gedragen en gezien wat er met een goed product gebeurt als het alleen nog op prijs wordt verkocht. Deze range is ons antwoord daarop.",
    facts: [
      { label: "Bedrijf", value: "Lunesta B.V., Strijen" },
      { label: "Met wie u schakelt", value: "Direct met de twee oprichters" },
      { label: "Achtergrond", value: "De bedden- en matrassenbranche" },
      { label: "Contact", value: "hello@circularmattresses.com · WhatsApp" },
    ],
    sections: [
      { id: "why", h2: "Waarom circulaire matrassen", paras: [
        "De meeste matrassen eindigen als één blok schuim, veren en lijm dat nauwelijks uit elkaar te halen is. Wij wilden een matras die een hotelgroep of retailmerk jarenlang met een gerust hart kan verkopen: comfortabel, gemaakt in Nederland en zo ontworpen dat de materialen weer te scheiden zijn.",
        "Daarom is de range gebouwd op stalen veren en polyesterlagen die omkeerbaar zijn verbonden in plaats van permanent gelijmd, met een natuurlatex-optie voor kopers die dat willen.",
      ] },
      { id: "how", h2: "Hoe wij werken", bullets: [
        "U schakelt direct met ons. Twee mensen, één inbox: geen laag accountmanagers tussen u en de mensen die beslissen.",
        "Open offertes. U ziet wat de prijs per stuk bepaalt: uitvoering, maat, volume, maatwerk en leveringsvoorwaarden.",
        "Een eerlijk antwoord. Past een specificatie, volume of deadline niet, dan zeggen we dat vroeg en leggen we uit waarom.",
        "Discretie. Merkplannen en lanceerdata blijven tussen ons; op verzoek tekenen we vooraf een geheimhoudingsovereenkomst.",
      ] },
      { id: "long-term", h2: "Gebouwd voor de lange termijn", paras: [
        "Lunesta bouwt en bezit bedrijven in slaap en welzijn voor de lange termijn, zonder fonds of exitdatum erachter. Voor private label-kopers betekent dat een leverancier die er ook wil zijn voor uw tweede en derde order, niet alleen de eerste.",
      ] },
      { id: "production", h2: "Gemaakt in Nederland", paras: [
        "De matrassen worden in Nederland geproduceerd op een geautomatiseerde, robotgestuurde assemblagelijn. Wij verzorgen specificatie, private label-ontwikkeling, offerte en logistiek: één aanspreekpunt van eerste sample tot laatste container.",
      ] },
    ],
    faq: [
      { q: "Wie zit er achter CircularMattresses.com?", a: "Lunesta B.V., een Nederlandse besloten vennootschap (KvK 98367250) in Strijen, gerund door twee broers uit de beddenbranche." },
      { q: "Produceren jullie de matrassen zelf?", a: "De matrassen worden in Nederland geproduceerd op een geautomatiseerde, robotgestuurde assemblagelijn. Wij verzorgen specificatie, private label, offerte en logistiek als uw vaste aanspreekpunt." },
      { q: "Hoe bereik ik jullie?", a: "Per e-mail via hello@circularmattresses.com, via WhatsApp op +31 6 3911 6037 of via het offerteformulier." },
    ],
  },
};
