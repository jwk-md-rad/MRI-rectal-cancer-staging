# MRI rectumcarcinoom stap voor stap

Leesprotocol voor MRI bij rectumcarcinoom (primaire staging en restaging na (chemo)radiatie), bedoeld voor AIOS en fellows op een derde scherm naast PACS.

- Kader: ESGAR 2026 (deel I en II) is leidend, aangevuld met de CRC-richtlijn (FMS), radiologyassistant.nl en de RadReference-kaart van Jip Prince. Waar TNM 9.1 (UICC-9.1.2027) of de CRC-richtlijn afwijkt, staat dat expliciet naast ESGAR.
- Eén zelfstandig HTML-bestand (`index.html`) met ingesloten beelden; bronvermelding staat bij elk beeld en op de laatste stap.
- Gebruik: pijltjestoetsen voor stappen, `,` en `.` voor beelden, klik op een beeld om te vergroten.

## Aanpassen

`index.html` wordt gebouwd; pas hem niet rechtstreeks aan.

- `src/data.js`: alle inhoud (stappen, criteria, onderschriften, bronnen).
- `src/img/`: beelden, bestandsnaam = id in `FIGS`.
- `src/app.js`, `src/style.css`, `src/template.html`: werking en vormgeving.
- `DESIGN.md`: de vormgeving en de redenen erachter. Lees dit voor je iets aan het uiterlijk verandert; controleer met `npx -y -p @google/design.md@0.5.0 designmd lint DESIGN.md`.
- `python3 build.py` maakt `index.html` opnieuw en controleert of elk beeld een onderschrift heeft en gebruikt wordt.

Het lettertype Atkinson Hyperlegible is ingesloten (SIL Open Font License, zie `src/fonts/`).
