# Siteprofiel: CircularMattresses.com

Laatst gecontroleerd: 2026-12-30. Bijwerken bij elke wijziging in aanbod, doelgroep, verdienmodel of databronnen.
Zekerheid per punt: **zeker** (staat in code of live site), **waarschijnlijk** (afgeleid uit meerdere bronnen), **aanname** (niet bevestigd; corrigeren als het niet klopt).

> Deze repository is **publiek** (github.com/bylderdotcom/circularmattresses). Zet hier geen vertrouwelijke partnerafspraken, prijzen, marges, namen van contactpersonen of inhoud uit de Lunesta-dealroom of het speelboek. Die horen in privé-notities.

Scope: deze repository bedient één website. De andere repositories in dezelfde werkomgeving (lunesta.one, benned.com) zijn aparte sites met een eigen repository en vallen buiten dit profiel. (zeker: elk een eigen repo en README)

## 1. Domein, talen en landen

| Punt | Waarde | Bron | Zekerheid |
|---|---|---|---|
| Domein | https://www.circularmattresses.com (apex stuurt 308 door naar www) | `.env.example` (NEXT_PUBLIC_SITE_URL), live site | zeker |
| Talen | Engels op `/`, Duits `/de-de/`, Frans `/fr-fr/`, Nederlands `/nl-nl/` | `lib/i18n.ts`, `proxy.ts` | zeker |
| Pagina's | 48 URL's in de sitemap: 9 kernpagina's × 4 talen + 12 landingspagina's | live `/sitemap.xml`, `lib/landing/index.ts` | zeker |
| Landen in focus | NL, BE, DE, FR (landingspagina's en outreach); daarna ES/PT, IE, Scandinavië, GR | `lib/landing/*`, `reports/Doelmarkten circulaire matrassen.md`, outreach-agent | waarschijnlijk |
| Bewust geen eigen pagina's | VK, Scandinavië, zorg als apart segment | afspraak gebruiker (dec 2026) | zeker |
| Levering | Europa over de weg (1-5 dagen), overzee per container via Rotterdam/Antwerpen | `content/logistics.ts`, `/logistics/` | zeker |

## 2. Merk en belofte

| Punt | Waarde | Bron | Zekerheid |
|---|---|---|---|
| Belofte in één zin | Circulaire matrassen voor zakelijke inkopers: stalen pocketveren en polyester zonder PU-schuim en zonder permanente lijm, die aan het einde van hun leven weer uit elkaar klikken; gemaakt in Nederland, vanaf 20 stuks of onder eigen merk vanaf 500. | home h1/lead (`content/en.ts`), `public/llms.txt` | zeker |
| Merknamen | Site: CircularMattresses.com. Productlijn: Loop (Loop Fresh, Loop Cloud, Loop Nature). | `lib/range.ts`, `content/*.ts` | zeker |
| Exploitant | Lunesta B.V., Strijen (KvK 98367250) | `lib/company.ts`, footer | zeker |
| Toon en beeld | Licht, warm, Scandinavisch; inkt-schetsen op papierkleur; logo A (lus-teken + Fraunces) | commitgeschiedenis 20-12-2026, `lib/media.ts` | zeker |
| Afzender in outreach | Karst, namens CircularMattresses.com | `lib/werkplek/messages.ts` | zeker |
| Er is geen CLAUDE.md | Merk en strategie staan verspreid in code, `llms.txt`, rapporten en gesprekken | repository | zeker |

## 3. Doelgroep en hun belangrijkste vragen

Doelgroepen (bron: navigatie, landingspagina's, Werkplek-segmenten; **zeker**):
1. Hotels en hotelgroepen, serviced apartments, projectinrichters
2. Vakantieparken, campings, glamping
3. Studentenhuisvesting en huisvesters van arbeidsmigranten (NL), Monteurunterkünfte en Studentenwohnheime (DE)
4. Retailers, webshops en matrasmerken die private label willen (vanaf 500)
5. Inkooporganisaties en distributeurs

Belangrijkste vragen (bron: FAQ's in `content/*.ts` en `lib/landing/*`; **waarschijnlijk**: de FAQ's zijn door ons opgesteld, niet gemeten uit zoekdata of gesprekken):
- Wat is de minimale afname, en mag die over maten verdeeld worden?
- Zit er PU-schuim of lijm in? Wat betekent "circulair" precies?
- Aan welke brandnorm voldoet hij (EN 597, BS 7177/Crib 5)?
- Is de tijk afneembaar en wasbaar?
- Hoe snel en hoe (gefaseerd) wordt er geleverd?
- Wat gebeurt er aan het einde van de levensduur; is er terugname?
- Kan hij onder ons eigen merk; zien klanten uw merk?
- Wat betekenen de nieuwe regels (NL matrasafspraken 1-11-2026, Ecomaison FR, ESPR/DPP) voor ons?

## 4. Verdienmodel en belangrijkste conversie

| Punt | Waarde | Bron | Zekerheid |
|---|---|---|---|
| Verdienmodel | Marge per verkochte matras in B2B-orders: Loop-label vanaf 20 stuks, private label vanaf 500, raamcontracten met afroepen bij 20.000+/jaar | `lib/specs.ts`, staffeltabel in `content/*.ts` | zeker (model); prijzen en marges staan nergens in de repo |
| Geen consumentenverkoop | Alleen zakelijk | site-breed, `llms.txt` | zeker |
| Belangrijkste conversie | Offerte- of specificatieaanvraag via e-mail naar hello@circularmattresses.com of WhatsApp +31 6 3911 6037 (alleen berichten) vanaf `/request-quote/` en de CTA's | `app/[locale]/request-quote/`, `lib/company.ts` | zeker |
| Formulier | Het RFQ-formulier en de mail-API zijn verwijderd (20-12-2026); de README en `.env.example` beschrijven ze nog | commit "Remove unused RFQ form…", `README.md`, `.env.example` | zeker (tegenstrijdigheid, zie §9) |
| Tweede conversie | Reactie op outreach (Werkplek-status "reactie", "aanvraag", "order") | `lib/werkplek/types.ts` | zeker |

## 5. De drie sterkste concurrenten

Gevonden met zoekopdrachten op "circular mattress private label manufacturer Europe", "recyclable mattress hotels glue-free foam-free" en "circulaire matras zakelijk hotel leverancier demontabel" (30-12-2026), aangevuld met `reports/Doelmarkten circulaire matrassen.md`.

| # | Concurrent | Waarom sterk | Verschil met ons | Bron | Zekerheid |
|---|---|---|---|---|---|
| 1 | Auping (Evolve), Deventer NL; zakelijk ook via verhuurpartner KeyPro | Mono-polyester + staal, geen schuim, gemaakt in NL, sterk merk; huur per maand voor hotels | Eigen merk; geen bewijs van private label | [KeyPro](https://www.keypro.nl/en/?p=27062), [Textile World](https://www.textileworld.com/textile-world/2018/12/royal-auping-dsm-niaga-achieve-breakthrough-for-fully-recyclable-mattress/) | waarschijnlijk |
| 2 | MATR, Wenen AT | Gericht op 4- en 5-sterrenhotels, staal + polyester, scheidbare click-lijm, klanten in AT en DE | Eigen merk, hotelfocus; levert in DE, onze grootste open markt | [New European Bauhaus](https://prizes.new-european-bauhaus.europa.eu/node/363795) | waarschijnlijk |
| 3 | Harrison Spinks, Leeds UK | Schuim- en lijmvrij sinds 2019, eigen demontagefabriek, levert al private label (John Lewis) | Sterk in het VK, waar wij bewust niet op inzetten | `reports/Doelmarkten circulaire matrassen.md` (Furniture News) | waarschijnlijk |

Ook relevant: SWISSFEEL (wasbare hotelmatrassen met terugname, CH/DE/AT), Hypnos Contract Beds (UK, schuimvrij). ([Green Pearls](https://www.greenpearls.com/companies/swissfeel-washable-circular-hotel-mattresses-from-switzerland/), [Hypnos](https://www.hypnosbeds.com/httpwwwhypnoscontractbedscom-1))
Let op: concurrenten noemen we nooit op de site (vergelijkende reclame, de-brandingregel); de inkoopgids vergelijkt op criteria. (zeker: afspraak gebruiker)

## 6. Unieke data, kennis en functies

| Punt | Status | Bron | Zekerheid |
|---|---|---|---|
| Gepubliceerde MOQ (20 / 500) en staffel | Heeft bijna geen concurrent zichtbaar online | site, zoekresultaten | waarschijnlijk |
| Regelgeving per land, met bron en controledatum (NL 1-11-2026, Ecomaison FR) | Aanwezig op landingspagina's | `lib/landing/*` | zeker |
| `llms.txt` en JSON-LD voor AI-antwoordmachines | Aanwezig | `public/llms.txt`, `lib/jsonld.tsx` | zeker |
| Werkplek met 100 leads, outreachreeksen en status | Aanwezig; groeit wekelijks via de outreach-agent | Vercel Blob, `/api/werkplek/agent/` | zeker |
| Kan opgebouwd worden | Brandtestrapporten per order, stuklijsten/DPP-data per model, inzamel- en terugnamecijfers, levensduur- en hygiënedata uit hotels, antwoordpercentages per segment en land | — | aanname |

## 7. Databronnen

| Bron | Beschikbaar | Wat het geeft | Zekerheid |
|---|---|---|---|
| Repository (code, content, commits) | ja | alle copy, feiten (`lib/specs.ts`), routes | zeker |
| Live site + sitemap | ja | 48 URL's, metadata | zeker |
| Vercel (deploys, runtime-logs) | ja, via koppeling | builds, fouten, logs | zeker |
| Vercel-firewallinstellingen | nee, koppeling heeft geen toegang | — | zeker |
| Werkplek-data (Vercel Blob, privé) | ja, via agent-API en Werkplek | leads, status, reacties | zeker |
| Google Search Console | sitemap ingediend door Daniël; geen toegang voor Claude | zoektermen, vertoningen, klikken | zeker (gesprek 28-12-2026) |
| Webanalytics (GA, Vercel Web Analytics, Plausible) | **ontbreekt**: geen analytics in de code | bezoekers, conversiepad | zeker |
| Zoekwoordtool / zoekvolumes | **ontbreekt** | volumes per term | zeker |
| CRM / offerte- en orderdata | **ontbreekt** buiten de Werkplek; prijzen en marges niet in de repo | omzet, conversie naar order | zeker |
| Onderzoeksrapporten | ja | `reports/`, `research_notes/` (doelmarkten, Zuid-Korea) | zeker |

## 8. Gevoelige onderwerpen, claims en partnerafspraken

Claims (bron: commits "Qualify glue claims", landingspagina-afspraken; **zeker**):
- Nooit "lijmvrij"/"glue-free": wel "0% permanente lijm, omkeerbare click-unclick".
- "100% circulair ontwerp" alleen voor staal + polyester; latex: "80% circulair, 20% recyclebaar". Geen "volledig recyclebaar".
- Geen "verplicht in 2030"; geen verplicht DPP voor matrassen vanaf 2027 beweren; ecodesign-eisen voor matrassen pas verwacht rond 2029.
- Geen CSRD-argument voor middelgrote inkopers.
- Niet schrijven of Lunesta bijdrageplichtig is onder de NL-regeling of bij Ecomaison; geen tarieven noemen.
- Geen garantie, CO2-cijfers, certificaten of prijzen verzinnen.
- Regelgevingsfeiten altijd met gecontroleerde officiële bron.
- Variantentelling (X/Y/I × zacht/medium/stevig) alleen in `lib/range.ts`; verwacht te veranderen rond maart 2027.

Merk en beeld (bron: `DEBRANDING.md`, afspraken; **zeker**):
- Geen merknamen, logo's of beelden van andere matrasfabrikanten op de site, ook niet bewerkt.
- Concurrenten niet bij naam noemen op de site.

Contact en outreach (bron: `lib/company.ts`, Werkplek; **zeker**):
- WhatsApp alleen berichten, geen telefoongesprekken.
- Outreach: alleen openbare algemene bedrijfsadressen in NL/BE/FR met afmeldzin; geen ongevraagde mail in Duitsland.
- Leads: alleen openbare bedrijfsgegevens, geen privé-adressen of persoonsnamen.

Partnerafspraken (**aanname**: inhoud bewust niet in deze publieke repo):
- Productie gebeurt in Nederland op een robotgestuurde lijn; Lunesta B.V. is exploitant en verkoper, niet per se de fabriek. Wees voorzichtig met "fabrikant"/"fabricant"/"manufacturer" (staat nog ter toetsing op de EN-landingspagina).
- Afspraken met de productiepartner, prijzen en marges staan buiten deze repository.

Openstaande toetsingen (bron: landingspagina-oplevering 26-12-2026; **zeker**):
- Status bij Ecomaison (aansluiting/IDU) en of het tarief voor directe verkoop aan hotels voor ons geldt.
- Termen "kreislauffähig" (DE) en "pensé pour le recyclage" (FR).
- "ESPR & DPP-ready" in de meta-description van de homepage: claim ter toetsing.

## 9. Tegenstrijdigheden tussen bronnen

| Onderwerp | Wat de ene bron zegt | Wat code/live site zegt | Wat geldt |
|---|---|---|---|
| Offerteformulier | README en `.env.example`: RFQ-formulier met SMTP, `app/api/rfq/route.ts`, MOQ ≥ 500 | Formulier en API verwijderd; aanvraag via e-mail/WhatsApp; MOQ 20 | code en live site |
| Illustratielabel | `DEBRANDING.md` §5 en `lib/media.ts`-commentaar: zichtbaar "Illustratie"-bijschrift | Label verwijderd (commit 20-12-2026); beelden zijn nu inktschetsen | live site; documentatie bijwerken |
| Ongebrand leveren | `llms.txt` en FAQ: "supplied unbranded and finished under the buyer's brand" | Onder 500 stuks dragen matrassen ons Loop-label | code (`lib/specs.ts`, staffel); `llms.txt`-zin aanscherpen |
| Wie de site runt | `llms.txt` en About-pagina: "two brothers from the bedding trade" | Bron is de publieke site lunesta.one (`content/about.ts`) | consistent; geen tegenstrijdigheid |
