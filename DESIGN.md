---
version: alpha
name: MRI rectumcarcinoom leesprotocol
description: Donker leesprotocol op het derde scherm naast PACS. Neutraal grijs, één lettertype, bronnen in een eigen kolom.
colors:
  primary: "#2B6C9B"
  primary-hover: "#235A82"
  on-primary: "#FFFFFF"
  primary-text: "#86BFE6"
  finding: "#F0A63A"
  viewport: "#000000"
  surface: "#141516"
  surface-raised: "#1F2122"
  surface-hover: "#2B2E30"
  line: "#383C3F"
  ink: "#E4E6E7"
  ink-muted: "#A6ABAF"
typography:
  title:
    fontFamily: Atkinson Hyperlegible
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.15
  category:
    fontFamily: Atkinson Hyperlegible
    fontSize: 19px
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: Atkinson Hyperlegible
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.45
  body-strong:
    fontFamily: Atkinson Hyperlegible
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.35
  small:
    fontFamily: Atkinson Hyperlegible
    fontSize: 14.5px
    fontWeight: 400
    lineHeight: 1.4
rounded:
  none: 0px
  control: 3px
spacing:
  xs: 4px
  sm: 8px
  md: 14px
  lg: 28px
  source-column: 128px
motion:
  state-change:
    duration: 80ms
    timingFunction: linear
components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  image-viewport:
    backgroundColor: "{colors.viewport}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  step-title:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  step-tab:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.small}"
  step-tab-current:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  step-tab-marker:
    backgroundColor: "{colors.primary-text}"
    height: 3px
  action:
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
  category-row:
    textColor: "{colors.ink}"
    typography: "{typography.category}"
  category-row-finding:
    textColor: "{colors.finding}"
    typography: "{typography.category}"
  divider:
    backgroundColor: "{colors.line}"
    height: 1px
  source-link:
    textColor: "{colors.primary-text}"
    typography: "{typography.small}"
    width: "{spacing.source-column}"
  warning:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: 14px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.control}"
    padding: 14px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: 14px
  button-secondary-hover:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.ink}"
---

# MRI rectumcarcinoom leesprotocol

## Overview

Een AIOS of fellow beoordeelt een rectum-MRI op twee PACS-schermen en heeft dit protocol open op het derde. Die lezer kijkt steeds een paar seconden opzij: wat is de volgende handeling, welke grens geldt, hoe ziet dat eruit. De pagina hoort bij de werkplek en gedraagt zich als een PACS-venster: donker, stil, vlak en direct.

Een beslissing van de lezer moet herleidbaar zijn. Daarom heeft elke regel een vaste plek voor de bron, net als de kantlijn van een richtlijn.

## Colors

De grijzen zijn neutraal, zonder blauwe zweem. Naast een T2-beeld beïnvloedt een getinte rand hoe je grijswaarden ziet.

- **Viewport (#000000):** alleen achter MRI-beelden. Geen verloop of gloed achter een beeld: dat lijkt op signaal.
- **Surface (#141516) en raised (#1F2122):** leesblad, en de balken plus het blok "Let op".
- **Primary (#2B6C9B) en primary-text (#86BFE6):** alles wat je kunt aanklikken en de plek waar je bent. Nooit voor een medische categorie.
- **Finding (#F0A63A):** alleen een uitkomst die verdacht, betrokken of positief is, zoals MRF+, EMVI+ en cN+. Nooit voor knoppen, kopjes, nummers of selectie. Oranje op het scherm betekent dus altijd een bevinding.
- **Ink-muted (#A6ABAF):** toelichting en bijschrift. Criteria zelf staan in ink.

Er is geen groen. Een afgeronde stap krijgt een vinkje; groen zou lezen als "geen afwijkingen".

## Typography

Atkinson Hyperlegible is het enige lettertype. Het is ontworpen om 1, l en I en 0 en O uit elkaar te houden, en dat telt bij cT1, M1c1 en "≤ 1 mm" op een scherm dat schuin naast je staat.

Hiërarchie komt van grootte en gewicht, er zijn maar twee gewichten. Categorienamen (cT3b, MRF+) zijn groter dan de lopende tekst, want daar zoekt het oog naar. Niets is kleiner dan 14 px.

## Layout

Het scherm past zonder scrollen van de pagina zelf: links het leesblad, rechts het beeld, elk de helft. Alleen het leesblad scrolt.

Het leesblad heeft één raster: handeling of categorie links, criterium in het midden, bron rechts in een vaste kolom van 128 px. Regels worden gescheiden door een lijn van 1 px. De T-diepte staat naast elkaar van a naar d, zodat je de toenemende diepte van links naar rechts leest.

Het beeld krijgt alle ruimte. Bladerknoppen staan in de bijschriftregel en niet naast het beeld, waar ze breedte kosten.

Onder 1000 px breedte komt het beeld onder het leesblad en scrolt de pagina. Dat is een vangnet, geen ontwerp voor de telefoon.

## Elevation & Depth

Geen schaduw en geen gloed. Een vlak onderscheidt zich door een stap in grijs of door een lijn.

## Shapes

Vlakken, beelden en tabellen hebben rechte hoeken, zoals de hangings op de PACS-schermen ernaast. Alleen knoppen hebben 3 px, zodat je ziet dat je erop kunt klikken.

## Motion & Micro-interaction

Een nieuwe stap staat er meteen. De lezer loopt soms met de pijltjestoets door vijf stappen, en een animatie houdt dan de criteria tegen. Alleen de hoverkleur verandert in 80 ms.

## Voice & Content Strategy

- Handelingen in de gebiedende wijs: "Meet de kortste afstand tot de MRF". Of als vraag die je met ja of nee beantwoordt.
- Criteria zo kort als in de richtlijn, met teken en eenheid: "≤ 1 mm", "> 5–15 mm".
- Nederlands, met gangbare Engelse termen waar de kliniek die gebruikt. "Peritoneale omslagplooi" en "uitgangs-MRI" voluit.
- ESGAR 2026 staat voorop. Waar TNM 9.1 of de CRC-richtlijn afwijkt, staan beide naast elkaar.
- Geen welkomsttekst, geen uitleg over de pagina zelf. De startpagina laat de keuze zien en de stappen.

## Components

- **Stappenbalk:** genummerde tabs met de volledige stapnaam, zo nodig op twee regels. De huidige stap heeft een blauwe lijn erboven, een afgeronde stap een vinkje.
- **Handelingen:** genummerde lijst. Het nummer is een gewoon cijfer.
- **Categorietabel:** naam, criterium, bron. Een verdachte uitkomst heeft een oranje naam en een blokje ervoor, zodat het verschil ook zonder kleur te zien is.
- **Vergelijking:** twee kolommen met ESGAR links en de afwijkende bron rechts, daaronder in vet wat je doet.
- **Let op:** het enige gevulde blok op het leesblad. Eén per stap.
- **Bron:** een gewone link in de bronkolom. Geen label of badge.
- **Hoofdknop:** één per scherm, "Beoordeeld".

## Do's and Don'ts

- Do: zet een nieuwe regel altijd in het raster, met de bron rechts.
- Do: controleer elke stap op 1600 × 1000 en kijk of het beeld het grootste vlak is.
- Do: laat medische tekst ongemoeid als je alleen de vorm wijzigt.
- Don't: gebruik oranje voor iets anders dan een bevinding.
- Don't: zet series, opties of stapnamen in afgeronde labels. Ze lijken dan aanklikbaar.
- Don't: gebruik selectievakjes. Er valt op deze pagina niets in te vullen.
- Don't: geef een vlak een gekleurde zijrand, een verloop of een schaduw.
- Don't: herhaal het stapnummer als versiering.
