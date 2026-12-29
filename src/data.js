/* Inhoud van het leesprotocol. ESGAR 2026 is leidend; TNM 9.1 en de CRC-richtlijn staan ernaast waar ze afwijken.
   Regels en tegels: [titel, tekst, ...bronnen]. Beelden: zie FIGS. */
const VERSION="29 december 2026";
const FMS="https://richtlijnendatabase.nl/richtlijn/colorectaal_carcinoom_crc/";
const ESGAR="ESGAR Rectal Imaging Guideline Group (chairs Lambregts DMJ, Maas M, Beets-Tan RGH) — MRI to guide clinical management of rectal cancer: updated ESGAR consensus recommendations, ";
const SRC={
 esgar1:{label:"ESGAR '26 I",full:ESGAR+"PART I primary staging. Eur Radiol 2026;36(6):4592–4607 (CC BY 4.0)",url:"https://doi.org/10.1007/s00330-025-12274-w"},
 esgar2:{label:"ESGAR '26 II",full:ESGAR+"PART II restaging and response evaluation. Eur Radiol 2026;36(6):4608–4621 (CC BY 4.0)",url:"https://doi.org/10.1007/s00330-025-12275-9"},
 esgar18:{label:"ESGAR '18",full:"Beets-Tan RGH, Lambregts DMJ, et al. — MRI for clinical management of rectal cancer: updated recommendations from the 2016 ESGAR consensus meeting. Eur Radiol 2018;28:1465–1475",url:"https://doi.org/10.1007/s00330-017-5026-2"},
 tnm:{label:"TNM 9.1",full:"Brierley JD, Van Eycken LJ, O'Sullivan B, et al. — UICC TNM 9th Edition Updates: Cancers of the Colon and Rectum. Int J Cancer 2026 (UICC-9.1.2027)",url:"https://doi.org/10.1002/ijc.70767"},
 crc:{label:"CRC",full:"Richtlijnendatabase CRC — Locoregionale stadiëring rectumcarcinoom (FMS, 2025)",url:FMS+"diagnostiek_bij_crc/locoregionale_stadi_ring_rectumcarcinoom.html"},
 crccolon:{label:"CRC coloncarcinoom",full:"Richtlijnendatabase CRC — Locoregionale stadiëring coloncarcinoom (FMS, 13-03-2026)",url:FMS+"diagnostiek_bij_crc/locoregionale_stadiering_coloncarcinoom.html"},
 crclg:{label:"CRC lokaal gevorderd",full:"Richtlijnendatabase CRC — Neoadjuvante of inductietherapie bij het lokaal gevorderd rectumcarcinoom (FMS, 23-09-2025)",url:FMS+"primaire_behandeling_rectumcarcinoom_bij_crc/neoadjuvante_of_inductietherapie_bij_het_lokaal_gevorderd_rectumcarcinoom.html"},
 crcre:{label:"CRC restadiëring",full:"Richtlijnendatabase CRC — Restadiëring na neoadjuvante therapie voor rectumcarcinoom (FMS, 23-09-2025)",url:FMS+"primaire_behandeling_rectumcarcinoom_bij_crc/restadi_ring_na_neoadjuvante_therapie_voor_rectumcarcinoom.html"},
 crcww:{label:"CRC watchful waiting",full:"Richtlijnendatabase CRC — Watchful waiting na neoadjuvante therapie met resectie als aanvankelijke intentie (FMS, 01-12-2020)",url:FMS+"primaire_behandeling_rectumcarcinoom_bij_crc/watchful_waiting_na_neoadjuvante_therapie_met_resectie_als_aanvankelijke_intentie_bij_crc.html"},
 ra:{label:"RA",full:"van Loenhout R, Zijta F, Lahaye M, Beets-Tan R, Smithuis R — Rectal Cancer MR staging. The Radiology Assistant",url:"https://radiologyassistant.nl/abdomen/rectum/rectal-cancer-mr-staging"},
 jip:{label:"Jip",full:"Prince J — RadReference, kaart Rectumcarcinoom (MRI-stadiëring)",url:"https://radreference.jfprince.com/card/rectum-mri-staging"},
 ajr:{label:"AJR '25",full:"Khasawneh H, Khatri G, Sheedy SP, et al. — MRI for Rectal Cancer: Updates and Controversies (AJR Expert Panel Narrative Review). AJR 2025;224(6):e2431523",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC12210418/"},
 nvvr:{label:"NVvR syllabus '20",full:"Lambregts DMJ, Maas M, Beets-Tan RGH, Beets G — MRI diagnostiek bij rectumcarcinomen in het kader van de watch-and-wait behandeling: handleiding en teaching syllabus (NVvR / AVL-NKI, 2020)",url:"https://www.avl.nl/media/4342/handleiding_en_teaching_syllabus_mri_radiologie.pdf"},
 opra:{label:"OPRA (KJR '26)",full:"Kim HY, Jang JK, Gollub MJ — MRI after total neoadjuvant therapy in rectal cancer: treatment-oriented response assessment and reporting for watch-and-wait management. Korean J Radiol 2026;27:652–659",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC13333229/"},
 sar:{label:"SAR '23",full:"Lee S, Kassam Z, Baheti AD, et al. — Rectal cancer lexicon 2023: revised and updated consensus statement from the Society of Abdominal Radiology Colorectal and Anal Cancer Disease-Focused Panel. Abdom Radiol 2023;48:2792–2806",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10444656/"},
 cus23:{label:"Custers '23",full:"Custers PA, Geubels BM, Beets GL, et al. — Defining near-complete response following (chemo)radiotherapy for rectal cancer: systematic review. Br J Surg 2023;110:43–49",url:"https://cris.maastrichtuniversity.nl/ws/files/114572537/Beets_2022_Defining_near_complete_response_following.pdf"},
 cus24:{label:"Custers '24",full:"Custers PA, Beets GL, Bach SP, et al. — An international expert-based consensus on the definition of a clinical near-complete response after neoadjuvant (chemo)radiotherapy for rectal cancer. Dis Colon Rectum 2024;67:782–795",url:"https://pubmed.ncbi.nlm.nih.gov/38701503/"},
 viktil:{label:"Viktil '25",full:"Viktil E, Hanekamp BA, Nesbakken A, et al. — MRI of early rectal cancer; bisacodyl micro-enema increases submucosal width, reader confidence, and tumor conspicuity. Abdom Radiol 2025;50(6):2401–2410 (CC BY 4.0)",url:"https://doi.org/10.1007/s00261-024-04701-1"},
 lam22:{label:"Lambregts '22",full:"Lambregts DMJ, Bogveradze N, Blomqvist LK, et al. — Current controversies in TNM for the radiological staging of rectal cancer and how to deal with them: results of a global online survey and multidisciplinary expert consensus. Eur Radiol 2022;32(7):4991–5003 (CC BY 4.0)",url:"https://doi.org/10.1007/s00330-022-08591-z"},
 ogura:{label:"Ogura '19",full:"Ogura A, Konishi T, Beets GL, et al. (Lateral Node Study Consortium) — Lateral nodal features on restaging MRI associated with lateral local recurrence in low rectal cancer. JAMA Surg 2019;154(9):e192172",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6613303/"},
 smith:{label:"Smith '08",full:"Smith NJ, Barbachano Y, Norman AR, et al. — Prognostic significance of MRI-detected EMVI in rectal cancer. Br J Surg 2008;95:229–236",url:"https://doi.org/10.1002/bjs.5917"},
 lund:{label:"Lundström '26 (CC BY)",full:"Lundström S, Täckström S, Wiklund P, et al. — Tumor deposits on MRI in rectal cancer: detection and differentiation from lymph nodes with histopathological correlation. Eur Radiol 2026;36(8):6428–6437 (CC BY 4.0)",url:"https://doi.org/10.1007/s00330-026-12467-x"},
 lam19:{label:"Lambregts '19 (CC BY)",full:"Lambregts DMJ, Boellaard TN, Beets-Tan RGH — Response evaluation after neoadjuvant treatment for rectal cancer using modern MR imaging: a pictorial review. Insights Imaging 2019;10:15 (CC BY 4.0)",url:"https://doi.org/10.1186/s13244-019-0706-x"},
 lam17:{label:"Lambregts '17",full:"Lambregts DMJ, et al. — Diffusion-weighted MRI to assess response to chemoradiotherapy in rectal cancer: main interpretation pitfalls and their use for teaching. Eur Radiol 2017;27:4445–4454",url:"https://doi.org/10.1007/s00330-017-4830-z"},
 bog:{label:"Bogveradze '23 (CC BY)",full:"Bogveradze N, Lambregts DMJ, et al. — MRI anatomy of the rectum: key concepts important for rectal cancer staging and treatment planning. Insights Imaging 2023;14:13 (CC BY 4.0)",url:"https://doi.org/10.1186/s13244-022-01348-8"},
 san:{label:"Santiago '20 (CC BY)",full:"Santiago I, Figueiredo N, Parés O, Matos C — MRI of rectal cancer: relevant anatomy and staging key points. Insights Imaging 2020;11:100 (CC BY 4.0)",url:"https://doi.org/10.1186/s13244-020-00890-7"},
 kim:{label:"Kim '23 (CC BY)",full:"Kim TH, Firat C, Thompson HM, et al. — Extramural Venous Invasion and Tumor Deposit at Diffusion-weighted MRI in Patients after Neoadjuvant Treatment for Rectal Cancer. Radiology 2023;308(2):e230079 (CC BY 4.0)",url:"https://doi.org/10.1148/radiol.230079"},
 zhu:{label:"Zhu '22 (CC BY)",full:"Zhu et al. — Synthetic MRI in Rectal Carcinoma. Front Oncol 2022;12:682003 (CC BY 4.0)",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9190242/"},
 lunder:{label:"Lunder '26 (CC BY)",full:"Lunder et al. — MRI versus histopathology in EMVI detection for rectal cancer. Eur Radiol 2026 (CC BY 4.0)",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC13574916/"}
};

/* id: [titel, onderschrift, ...bronnen] */
const EMVI04="0 geen nodulaire uitbreiding, geen vaten bij de tumor · 1 minimale stranding, niet bij vaten · 2 stranding bij vat van normaal kaliber, geen tumorsignaal · 3 intermediair (tumor)signaal in licht verwijd vat (EMVI+) · 4 duidelijk irregulaire/nodulaire expansie door tumor (EMVI+).";
const FIGS={
 san4:["Effect van een spasmolyticum","Sagittale T2 vóór (a) en 5 minuten na (b) butylscopolamine: minder peristaltiek, scherpere darmwand.","san"],
 lam1:["Effect van een micro-klysma","Zelfde patiënt zonder (a, b) en met (c, d) micro-klysma. Gas (*) vervormt de DWI; na het klysma is de rectumwand goed te beoordelen.","lam19"],
 crc1:["Sigmoid take-off","Sagittaal (stippellijn) buigt het sigmoïd horizontaal af, axiaal (witte pijlen) naar ventraal. Zwarte pijl: peritoneale omslagplooi.","crc","jip"],
 bogsto:["Sigmoid take-off en anorectale overgang","Sagittaal (a) en axiaal (b): sigmoid take-off (*) waar het sigmoïd horizontaal/ventraal wegbuigt van het sacrum. Stippellijn = anorectale overgang (ARJ), op de lijn tussen de onderrand van het os pubis en van het sacrum.","bog","jip"],
 es1loc:["ESGAR 2026 · lokalisatie, hoogte en lage tumor","Sigmoid take-off als grens; hoogte vanaf ARJ langs het midden van het lumen.","esgar1"],
 bog7:["Anterieure peritoneale omslagplooi","V-vormige plooi (pijl): a: man, boven de vesiculae seminales; b: vrouw, ter hoogte van het cavum Douglasi.","bog"],
 san21:["Mucineuze tumor","Hoog T2-signaal, bijna gelijk aan vet (a–c). Bij twijfel helpen b0 (d) en T1: op T2 lijkt ingroei in de levator (e), op T1 is een vetlaag zichtbaar (f).","san"],
 san15a:["Polypoïde tumor","Polypoïde tumor (blauwe pijl). De rode pijl wijst een mesorectale klier aan (zie cN).","san"],
 san15:["Polypoïde tumor met klieren","a: polypoïde tumor (blauwe pijl) en ronde, licht irregulaire klier in het mesorectum (rode pijl). b: grote, irregulaire en heterogene klier in de obturatorloge.","san"],
 tschema:["Schema · hoe diep groeit de tumor?","Wandlagen in T2-grijswaarden: submucosa en vet hoog signaal, muscularis propria laag, tumor intermediair. Stippellijnen in het vet: 1, 5 en 15 mm buiten de muscularis propria; bij cT1 de submucosa in derden (sm1–3). cT4a = door het peritoneum (boven de peritoneale omslagplooi); cT4b = ingroei in orgaan of bekkenwand. Eigen schema, niet op schaal.","crc","esgar1"],
 bog2:["Rectumwand op T2 · cT1–2","a: normale tweelaagse wand; b: oedemateuze drielaagse wand; c: histologie; d: polypoïde cT1–2 (submucosa niet apart zichtbaar).","bog"],
 bog1:["cT3ab MRF– versus cT3cd MRF+","a: doorgroei < 5 mm, marge > 1 mm. b: brede betrokkenheid MRF (pijlpunten).","bog"],
 bog5:["Anaalkanaal en lage tumor (coronaal)","a: lagen, stippellijn = intersfincterische ruimte. b: cT3a met invasie interne sfincter. c: cT4b in externe sfincter, levator en puborectalis.","bog"],
 bog9:["cT4b","Invasie externe sfincter en bekkenbodem (a), obturatorcompartiment en vagina (b), nauwe relatie plexus sacralis (c).","bog"],
 crc2:["Peritoneale invasie (cT4a) en doorgroei voorbij de MRF (cT4b)","A: tumor ligt tegen een normale omslagplooi (zwarte pijl): géén cT4a. B: nodulaire verdikking van de omslagplooi: cT4a. C: doorgroei voorbij de MRF in een ander compartiment: cT4b.","crc","jip"],
 bog6:["Mesorectale fascie","a: axiaal, dunne hypointense lijn (pijlpunten). b: coronaal, distale versmalling van het mesorectum.","bog"],
 san13:["MRF+ en vrije MRF","a: cT3d groeit links in de MRF (pijl): MRF+. b: vetlaag van 1–2 mm tussen tumor en sfinctercomplex (pijl): vrij.","san"],
 crc3:["EMVI graad 2, 3 en 4","A: graad 4 (EMVI+), B: graad 3 (EMVI+), C: graad 2 (géén EMVI: voorkom overstadiëring).","crc","jip"],
 zhu:["Schema · EMVI-graad 0–4 (A–E)","A–E = graad "+EMVI04,"zhu","jip"],
 lunder:["MRI-reeks · EMVI-graad 0–4","Van links naar rechts graad "+EMVI04,"lunder","jip"],
 bog11:["Geen EMVI versus EMVI+","a: dun vat met laag signaal en normale contour (geen EMVI). b: tumorsignaal in verbreed vat met verstoorde contour (EMVI+).","bog"],
 lund2:["Tumordepositie versus kliermetastase","a, b: TD van 10 mm met spiculae (T2 en histologie). c, d: kliermetastase van 10 mm met centraal hoog signaal door mucine.","lund"],
 san17:["TD in continuïteit met een vene","a, b: zeer irregulaire laesie die een vene onderbreekt en erin doorgroeit. b, c: aangrenzende ronde, heterogene klier (geel). d: levermetastasen op DWI (groen).","san"],
 lund3:["Valkuilen: TD of klier?","a, b: irregulaire nodus met comet-tail, gelezen als TD, maar histologisch een kliermetastase. c, d: klier van 4 mm, gelezen als benigne, met toch een kleine metastase.","lund"],
 es1n:["ESGAR 2026 · stapsgewijze klierbeoordeling","Stap 1: grootte en morfologie per klier (mesorectaal, lateraal, TD). Stap 2: weeg cT, EMVI en aantal klieren mee. Stap 3: zeker cN0 · mogelijk cN+ · zeker cN+.","esgar1"],
 bog12:["Klierstations op MRI","Oranje mesorectaal (Mes), groen obturator (O), geel intern iliacaal (II), blauw extern iliacaal (EI); caudaal (b), midden (c), craniaal (d).","bog"],
 jip21:["Schema · centrale klier (N) versus para-aortaal (M1)","Klier aan de oorsprong van de a. mesenterica inferior, vóór de aorta = N. Klier naast de aorta of langs a. iliaca communis/externa = M1.","jip","crccolon"],
 jip8:["Schema 1/4 · Hoog bekken (onder bifurcatie)","Laterale rand van hoofdstam IIA/IIV scheidt obturator (groen) van intern iliacaal (blauw).","jip","ogura"],
 jip9:["Schema 2/4 · Midden bekken (IOM / blaas)","Obturator tussen IOM en IIA/IIV. Valkuil: langwerpige klier direct dorsaal van distale EIV negeren.","jip","ogura"],
 jip10:["Schema 3/4 · Overgang (foramen infrapiriforme)","A. iliaca interna verlaat het bekken achter de m. coccygeus als a. pudenda interna = ondergrens intern iliacaal.","jip","ogura"],
 jip11:["Schema 4/4 · Laag bekken (onder m. coccygeus)","Geen intern iliacaal gebied meer: hele laterale zone langs het mesorectum is obturator (groen).","jip","ogura"],
 lam6:["Uitgebreide klier- en peritoneale metastasen","Zegelringcelcarcinoom. a: grote bekkenklieren (cirkels). b, c: diffuse infiltratie van mesorectaal en mesosigmoïdaal vet (pijlen). d: para-aortale klieren (cirkels) en peritoneale metastasen (pijlen) op CT.","lam19"],
 es1tpl:["ESGAR 2026 · verslagsjabloon primaire staging","Het volledige sjabloon. Let op: ESGAR groepeert cT1-2, cT3ab en cT3cd.","esgar1"],
 lam9:["Valkuil: susceptibiliteitsartefact","a: tumor vóór behandeling. b, c: gas in het rectum geeft een kunstmatig hoog DWI-signaal over het tumorbed (pijlpunten).","lam19"],
 lam2:["Patronen van fibrose","Vóór (a–c) en na (d–f) chemoradiatie: circulaire fibrose over de volle wand (d), klein focaal litteken (e) en fibrose met spiculae (f).","lam19"],
 bog13:["Voor en na chemoradiatie","Boven cT1–2, onder cT4b (blaas): tumor kleiner en grotendeels hypointens na CRT = fibrose. Resttumor in fibrose is lastig te beoordelen.","bog"],
 lam5:["Mucineuze tumor vóór en na chemoradiatie","Volume en signaal nauwelijks veranderd (a, b). MRI onderscheidt mucine met en zonder tumorcellen niet; hier histologisch ypT3N2.","lam19"],
 lam10:["Resttumor op DWI","Boven: focaal hoog signaal aan de binnenrand van de fibrose (c) = ypT2-rest. Onder: kleine haardjes verspreid in irregulaire fibrose (f) = ypT3-rest.","lam19"],
 lam7:["Valkuil: T2-shine-through","Boven: stervormig signaal in het lumen (*) = vocht, complete respons. Onder: U-vormig signaal aan de binnenrand van de fibrose (pijlpunten) = ypT2-rest.","lam19"],
 lam8:["Valkuil: laag ADC door fibrose","Fibrose (pijlen) is donker op de ADC-map (c), maar óók laag op de b1000 (b): geen diffusierestrictie. Complete respons.","lam19"],
 es2resp:["ESGAR 2026 · luminale respons","(Bijna) complete respons · kleine resttumor · grote resttumor, en de gevolgen voor verdere stadiëring.","esgar2"],
 jip22:["Voorbeeld · goede respons","A: vóór behandeling, wandverdikking voorwand distaal rectum. B: na CRT normale wand, zonder fibrose of rest. C: geen verhoogd signaal op b1000.","nvvr","jip"],
 jip23:["Voorbeeld · intermediaire respons","A, B: cT3b, 8–12 uur, MRF+ op 12 uur. C: na CRT vrij homogene, licht irregulaire fibrose. D: focus van diffusierestrictie op b1000 = beperkte rest, maximaal ycT3b.","nvvr","jip"],
 jip24:["Voorbeeld · slechte respons","A–C: grote tumor voorwand midrectum. D–F: na CRT kleiner, maar nog een solide massa op T2 (pijlen) met hoog signaal op b1000 (cirkel), nauwelijks fibrose.","nvvr","jip"],
 lam4:["ycMRF: vrij of betrokken","Boven: tumor losgekomen van de MRF, alleen dunne stranding (b) = histologisch vrij. Onder: resttumor en fibrose liggen breed tegen de MRF (d, 1–4 uur) = betrokken.","lam19"],
 lam3:["Sfincters vóór en na chemoradiatie","a: tumor groeit in de interne sfincter (pijlen). b: rest boven de anorectale overgang (omlijnd), sfincter vrij.","lam19"],
 kim4:["ycEMVI: deels respons, deels verdacht","Vóór (A, B) en na behandeling (C–F). Witte pijl: geen restrictie, histologisch celvrij mucine. Gele pijl: DWI verdacht voor vitale tumor.","kim"],
 kim5:["ycEMVI+ met restrictie","Vóór (A) en na behandeling (B–D): EMVI en TD deels in regressie, maar duidelijk hoog op DWI (C) en laag op ADC (D). Histologisch vitale TD (E).","kim"],
 es2n:["ESGAR 2026 · ycN en tumordeposities","Herbeoordeel klieren en TD die op de uitgangs-MRI verdacht waren; correleer met de respons van de primaire tumor; ycN0 · mogelijk ycN+ · ycN+.","esgar2"],
 lam11:["Klieren verdwenen na chemoradiatie","Vóór (a, b) meerdere klieren, op DWI makkelijker te vinden. Na (c, d) geen klieren meer op T2 en DWI: ypN0.","lam19"],
 es2tpl:["ESGAR 2026 · verslagsjabloon restaging","Het volledige sjabloon voor het verslag na neoadjuvante behandeling.","esgar2"]
};

const PRIMARY=[
{id:"tech",t:"Techniek",seq:["Sag T2","Ax T2 ⟂ tumor","Cor T2 (laag)","DWI","Groot FOV"],figs:["san4","lam1"],
 one:"Is het onderzoek diagnostisch? Zonder goede schuin-axiale T2 zijn T, MRF en EMVI niet betrouwbaar.",
 do:[
  ["Controleer de angulatie","Ax T2 loodrecht op de tumoras · cor T2 parallel aan de tumoras · lage tumor: cor T2 ∥ anaalkanaal","esgar1"],
  ["Controleer T2","2D in 3 richtingen, coupedikte ≤ 3 mm, resolutie in het vlak < 1 × 1 mm","esgar1"],
  ["Controleer DWI","b ≥ 800 met ADC-map, in hetzelfde vlak als ax T2. ADC visueel beoordelen, niet meten","esgar1"],
  ["Controleer het groot FOV","Aortabifurcatie/promontorium tot en met de onderrand van het anaalkanaal, inclusief liezen","esgar1"],
  ["Vermeld beperkingen","Artefacten · onjuiste angulatie"]],
 warn:[
  ["DWI alleen samen met T2 beoordelen. Niet gebruiken voor cT, MRF, EMVI of het karakteriseren van klieren","esgar1"]],
 info:[
  ["Voorbereiding","Geen rectale vulling; micro-klysma optioneel; spasmolyticum vooral bij een hogere tumor of dunnedarmlissen laag in het bekken","esgar1"],
  ["Contrast","Niet nodig","esgar1"]]},

{id:"loc",t:"Lokalisatie",seq:["Sag T2","Ax T2"],figs:["crc1","bogsto","es1loc","bog7"],
 do:[
  ["Zoek de sigmoid take-off","Punt waar het sigmoïd van het sacrum wegbuigt: sag naar horizontaal, ax naar ventraal","esgar1"],
  ["Zoek de anorectale overgang (ARJ)","Cor: bovenrand van de m. puborectalis. Sag: lijn tussen de onderrand van het os pubis en van het sacrum","bog"],
  ["Meet de afstand van de ARJ tot de onderrand van de tumor","In cm, met een of meer rechte lijnen door het midden van het lumen","esgar1"],
  ["Waar ligt de tumor ten opzichte van de peritoneale omslagplooi?","Volledig eronder · deels onder, deels boven · volledig erboven","esgar1"]],
 tilesH:"Benoem rectum of sigmoïd, proximaal of distaal",
 tiles:[
  ["Rectum","onderrand op of onder sigmoid take-off, ook als de tumor erboven doorloopt",0,"esgar1"],
  ["Sigmoïd","onderrand boven sigmoid take-off",0,"esgar1"],
  ["Proximaal rectum","onderrand > 5 cm van ARJ; ESGAR noemt dit 'mid-hoog'",0,"crc","esgar1"],
  ["Distaal rectum","onderrand ≤ 5 cm van ARJ",0,"crc","esgar1"]],
 warn:[
  ["Vermijd de term 'rectosigmoïd': er zijn maar twee uitkomsten, rectum of sigmoïd","crc","esgar1"]]},

{id:"tum",t:"Tumorbeschrijving",seq:["Sag T2","Ax T2"],figs:["san21","san15a"],
 do:[
  ["Meet de lengte","In cm, op sag T2"],
  ["Kies de vorm","Polypoïd · deels circulair · volledig circulair","esgar1"],
  ["Deels circulair? Noteer de klokposities","Van … tot … uur","esgar1"],
  ["Kies de samenstelling","Solide (intermediair T2-signaal) · mucineus (hoog T2-signaal) · gemengd","esgar1"]]},

{id:"t",t:"cT-categorie",seq:["Ax T2 ⟂ tumor","Cor T2 (laag)"],figs:["tschema","bog2","bog1","es1loc","bog5","bog9","crc2"],
 do:[
  ["Is de muscularis propria intact?","Intact: cT1 of cT2 · doorbroken: cT3 of hoger"],
  ["Meet de extramurale invasiediepte","In mm, vanaf de buitenrand van de muscularis propria; bepaalt cT3a–d","ra"],
  ["Tumor op of boven de peritoneale omslagplooi: ingroei in het peritoneum?","Nodulaire verdikking of tumorsignaal in het peritoneum = cT4a. Alleen contact is géén cT4a","crc","ajr"],
  ["Lage tumor: welke sfincterlagen zijn betrokken?","Interne sfincter en intersfincterische ruimte tellen niet mee voor cT. Externe sfincter, m. puborectalis of m. levator ani = cT4b. Beschrijf lagen, zijde en craniocaudale uitbreiding; zet 'anal+' in de conclusie","esgar1","lam22"]],
 tilesH:"Kies de cT-categorie",
 tgroups:[
  {h:"cT1",d:"submucosa; muscularis propria intact",src:["ra"],tiles:[["sm1","bovenste derde submucosa",0],["sm2","middelste derde",0],["sm3","diepste derde",0]],n:["Kikuchi-indeling in derden van de submucosa. Endorectale echo heeft hiervoor de voorkeur","viktil","esgar1"]},
  {h:"cT2",d:"in muscularis propria; buitenrand intact",src:["ra"]},
  {h:"cT3",d:"door de muscularis propria in het mesorectale vet",src:["crc"],tiles:[["cT3a","< 1 mm",0],["cT3b","1–5 mm",0],["cT3c","> 5–15 mm",0],["cT3d","> 15 mm",0]]},
  {h:"cT4",d:"ingroei in peritoneum of naburige structuur",tiles:[["cT4a","peritoneum of peritoneale omslagplooi",0,"esgar1"],["cT4b","ander orgaan of andere darmlis, bekkenbodem, bekkenzijwand, externe sfincter, bot, vaten, zenuwen, vet buiten het mesorectum",0,"esgar1"]]}],
 warn:[
  ["Tumor tot in de MRF, zonder ingroei in een orgaan of andere structuur = cT3 MRF+, geen cT4","esgar1"],
  ["Dunne donkere spiculae in het vet kunnen desmoplasie zijn, de belangrijkste oorzaak van overstadiëring","ra"],
  ["Vermeld bij cT4a en cT4b de MRF-status óók apart: cT4a is niet automatisch MRF+","crc"]],
 note:["Bewuste afwijking van ESGAR 2026, dat cT1-2, cT3ab (≤ 5 mm) en cT3cd (> 5 mm) samen rapporteert. Hier apart; cT1 en cT2 zijn op MRI beperkt te onderscheiden.","esgar1","crc"]},

{id:"mrf",t:"MRF",seq:["Ax T2"],figs:["bog6","san13","bog1"],
 do:[
  ["Volg de mesorectale fascie (MRF) rondom"],
  ["Meet de kortste afstand tot de MRF","In mm"],
  ["Benoem de oorzaak","Tumor · EMVI · tumordepositie (TD) · irregulaire klier","esgar1"],
  ["Noteer de klokpositie"]],
 tilesH:"Kies MRF– of MRF+",
 tiles:[
  ["MRF–","kortste afstand > 1 mm",0,"esgar1","crc"],
  ["MRF+","kortste afstand ≤ 1 mm vanaf tumor, EMVI, TD of irregulaire klier",1,"esgar1","crc"],
  ["Gladde klier","telt niet mee, ook niet als hij vergroot is en ≤ 1 mm van de MRF ligt",0,"esgar1"]],
 legend:["vrij","betrokken"],
 warn:[
  ["De categorie 'bedreigd' (1–2 mm) wordt niet meer gebruikt","esgar1"],
  ["Onder de peritoneale omslagplooi omgeeft de MRF het rectum rondom. Erboven ligt anterieur peritoneum: doorgroei daar is cT4a, geen MRF+. Lateraal en posterieur kan dezelfde tumor wel MRF+ zijn","esgar1","ajr"]]},

{id:"emvi",t:"EMVI",seq:["Ax T2","Sag T2"],figs:["crc3","zhu","lunder","bog11"],
 one:"EMVI = tumor in een vene buiten de muscularis propria. Alleen graad 3–4 is EMVI+.",
 do:[
  ["Volg de venen vanuit de tumor"],
  ["Zit er tumorsignaal in het vat?","Intermediair signaal in plaats van flow void"],
  ["Is het vat verbreed of irregulair?"]],
 tilesH:"Kies EMVI– of EMVI+",
 tiles:[
  ["EMVI– (graad 0–2)","0 geen nodulaire uitbreiding, geen vaten bij de tumor · 1 minimale stranding, niet bij vaten · 2 stranding bij vat van normaal kaliber, geen tumorsignaal",0,"smith"],
  ["EMVI+ (graad 3–4)","3 tumorsignaal in een licht verwijd vat · 4 duidelijk irregulaire of nodulaire expansie van het vat door tumor",1,"esgar1","smith"]],
 warn:[
  ["EMVI+ op ≤ 1 mm van de MRF = ook MRF+","crc"],
  ["EMVI+ maakt de tumor lokaal gevorderd (zie Verslag)","crclg"]]},

{id:"td",t:"Tumordeposities",seq:["Ax T2","Sag T2"],figs:["lund2","san17","lund3"],
 one:"Onregelmatige nodulus in het mesorectum, langs een vene en los van de tumor.",
 do:[
  ["Zoek onregelmatige noduli, los van de primaire tumor","Zonder klierkenmerken: geen ovale vorm of kapsel","esgar1"],
  ["Ligt de nodulus in of langs een vene?","TD: in continuïteit met een vene, loopt in 2 vlakken spits uit in het vat (comet-tail). Een klier ligt los naast het vat","esgar1","jip"],
  ["Noteer aantal, grootte en locatie","Beschrijf TD apart van de klieren","esgar1"]],
 diff:{"h":"Tumordeposities: ESGAR 2026 en TNM 9.1 verschillen","a":["ESGAR 2026 (leidend)","TD tellen mee met de klieren voor cN. De CRC-richtlijn doet dit ook","esgar1","crc"],"b":["TNM 9.1","TD = aparte descriptor (TD0/TD1), telt niet mee voor N, wel voor het stadium","tnm"],"n":"Alleen TD, geen verdachte klieren? ESGAR: cN+. TNM 9.1: N0 TD1. Volg ESGAR, beschrijf TD apart en benoem het verschil."},
 warn:[
  ["MRI onderscheidt TD en klier niet betrouwbaar, vooral ≤ 5 mm; ook een kliermetastase kan een comet-tail tonen. Beide tellen mee voor cN","esgar1","lund"],
  ["Gebruik N1c niet meer voor 'alleen TD' (TNM 8). In TNM 9.1 betekent N1c: 3 positieve klieren","tnm"],
  ["TD op ≤ 1 mm van de MRF = MRF+","esgar1"]]},

{id:"cn",t:"cN-categorie",seq:["Ax T2","DWI (alleen opsporen)"],figs:["es1n","bog12","san15","jip21"],
 one:"Beoordeel per klier en kom tot één uitkomst voor de patiënt. TD en laterale klieren (stap 9) tellen mee.",
 do:[
  ["Zoek alle klieren en TD","Heel mesorectum en langs a. rectalis superior"],
  ["Meet per klier de korte as","Op T2"],
  ["Scoor per klier de 3 criteria","Rond · irregulaire rand · heterogeen signaal","esgar1"],
  ["Is de klier verdacht?","Combineer korte as en criteria: zie de tabel hieronder"],
  ["Weeg andere risicofactoren mee","Hogere cT · EMVI · meer verdachte klieren","esgar1"],
  ["Noteer de hoogste verdachte klier","De meest craniale"]],
 tilesH:"Stap 4 · Is de mesorectale klier verdacht?",
 tiles:[
  ["< 5 mm","verdacht bij 3 van 3 criteria",0,"esgar1"],
  ["5–9 mm","verdacht bij ≥ 2 van 3 criteria",0,"esgar1"],
  ["≥ 9 mm","altijd verdacht",1,"esgar1"],
  ["Mucineus","altijd verdacht",1,"esgar1","crc"]],
 legend:["verdacht afhankelijk van criteria","altijd verdacht"],
 outcome:{"h":"Kies de cN-categorie","src":"esgar1","tiles":[["Zeker cN0","geen verdachte mesorectale of laterale klieren, geen TD"],["Mogelijk cN+","twijfel; weeg cT, EMVI en aantal klieren mee",1],["Zeker cN+","duidelijk verdachte klier(en) en/of TD",1]]},
 diff:{"h":"Klier < 5 mm: CRC en ESGAR verschillen","a":["ESGAR 2018 / 2026 (leidend)","Verdacht bij alle 3 criteria (rond, irregulair, heterogeen)","esgar18","esgar1"],"b":["CRC-richtlijn","Benigne, tenzij mucineus","crc"],"n":"Kleine klier met alle 3 criteria: volg ESGAR (verdacht). Benoem in het verslag dat de CRC-richtlijn hem benigne noemt."},
 warn:[
  ["Klier aan de oorsprong van de a. mesenterica inferior (AMI), vóór de aorta = N. Naast de aorta = M1","crccolon"]],
 info:[
  ["Regionaal (N)","Mesorectaal · presacraal · langs a. rectalis superior en a. mesenterica inferior (AMI) · a. iliaca interna · obturator · liesklieren alleen bij ingroei onder de linea dentata","tnm","esgar1"],
  ["cNx","Alleen bij technisch onbeoordeelbare MRI","ajr"]]},

{id:"lpln",t:"Laterale klieren",seq:["Ax T2","Cor T2"],figs:["jip8","jip9","jip10","jip11","bog12","san15"],diffLast:1,
 one:"Klieren in de obturatorloge en langs de a. iliaca interna tellen mee voor cN en worden ook apart gemeld.",
 do:[
  ["Zoek obturatorklieren","Lateraal van de hoofdstam van de a./v. iliaca interna (IIA/IIV)"],
  ["Zoek intern iliacale klieren","Mediaal van en langs die hoofdstam, tot het foramen infrapiriforme"],
  ["Meet de korte as en beoordeel de morfologie"],
  ["Meld apart","Aantal · zijde · compartiment · mm"]],
 tilesH:"Is de laterale klier verdacht?",
 tiles:[
  ["≥ 7 mm of mucineus","verdacht; in obturatorloge of langs a. iliaca interna = regionaal (cN), ook in TNM 9.1",1,"esgar1","crc","tnm"],
  ["5–7 mm","verdacht bij maligne morfologie: rond, heterogeen, verlies van de vethilus of irregulaire rand",0,"esgar1"]],
 legend:["verdacht bij maligne morfologie","verdacht"],
 diff:{"h":"Liesklieren: ESGAR 2026 en TNM 9.1 verschillen","a":["ESGAR 2026 (leidend)","N alleen als de tumor het anaalkanaal onder de linea dentata ingroeit, anders M1","esgar1"],"b":["TNM 9.1","N bij 'laag rectumcarcinoom', zonder grens","tnm"],"n":"Distale tumor boven de linea dentata: ESGAR = M1, TNM 9.1 = N. Volg hier ESGAR en benoem het verschil in het verslag."},
 warn:[
  ["Langwerpige klier direct dorsaal van de distale v. iliaca externa = benigne","esgar1","ogura"],
  ["Verdachte klier langs a./v. iliaca externa of communis = M1, geen laterale klier","esgar1"],
  ["De linea dentata is op MRI niet zichtbaar en ligt meestal 1–2 cm onder de ARJ","bog"]]},

{id:"m",t:"cM en overige bevindingen",seq:["Groot FOV","Alle series"],figs:["jip21","lam6"],
 do:[
  ["Beoordeel botten, peritoneum en ovaria"],
  ["Zoek klieren buiten het regionale gebied","A. iliaca externa · a. iliaca communis · para-aortaal · liesklieren, tenzij ingroei onder de linea dentata","esgar1","crccolon"],
  ["Bepaal de definitieve cM-categorie op CT thorax-abdomen"]],
 tilesH:"M-categorie volgens TNM 9.1",
 tiles:[
  ["M1a","1 orgaan of locatie, geen peritoneum",0,"tnm"],
  ["M1b","≥ 2 organen of locaties, geen peritoneum",0,"tnm"],
  ["M1c1","alleen peritoneaal",0,"tnm"],
  ["M1c2","peritoneaal + andere locaties",0,"tnm"]],
 warn:[
  ["Klier vóór de aorta aan de oorsprong van de AMI = regionaal (N); naast de aorta = M1","ra","crccolon"]],
 note:["ESGAR 2026 deelt cM niet verder in. Gebruik de indeling van TNM 9.1 en vermeld dat erbij.","esgar1"]},

{id:"rep",t:"Verslag",figs:["es1tpl","refs"],
 tilesH:"Lokaal gevorderd = ten minste één van",
 tiles:[
  ["cT4b","doorgroei in orgaan of structuur",1],
  ["MRF+","≤ 1 mm",1],
  ["Laterale klier","verdacht (≥ 7 mm)",1],
  ["EMVI+","graad 3–4",1],
  ["TD","tumordepositie(s)",1]],
 repH:"Moet in het verslag",
 rep:["Kwaliteit van het onderzoek","Onderrand ten opzichte van de sigmoid take-off; afstand tot de ARJ; ligging ten opzichte van de peritoneale omslagplooi","Lengte, vorm, klokposities, samenstelling (solide, mucineus, gemengd)","cT met invasiediepte in mm; bij cT4b: welke structuur","Lage tumor: betrokken sfincterlagen, zijde, craniocaudale uitbreiding; 'anal+'","MRF: afstand, oorzaak, klokpositie (ook bij cT4)","EMVI: ja of nee","Tumordeposities, apart: aantal, grootte, locatie","Klieren: aantal en grootte verdachte klieren, hoogste klier; cN met mate van zekerheid","Laterale klieren: aantal, zijde, compartiment, mm","Niet-regionale klieren en overige bevindingen","Conclusie volgens ESGAR: locatie, cTNM, MRF, EMVI, TD (ook apart), laterale klieren; benoem waar TNM 9.1 afwijkt"],
 note:["Definitie van de CRC-richtlijn.","crclg"],
 tnm:[
  ["TD = aparte descriptor; TD1 verhoogt het stadium","Verschilt: TD tellen mee voor cN en worden apart beschreven","x"],
  ["Liesklieren regionaal bij laag rectumcarcinoom (grens niet gedefinieerd)","Verschilt: alleen regionaal bij ingroei onder de linea dentata, anders cM","x"],
  ["Obturatorklieren regionaal","Gelijk: regionaal (cN)","ok"],
  ["M1c gesplitst in M1c1 (alleen peritoneaal) en M1c2 (peritoneaal + elders)","Geen onderverdeling van cM","na"]]}
];

const RESTAGE=[
{id:"rtech",t:"Techniek en vergelijking",seq:["Zelfde protocol","DWI (verplicht)","Uitgangs-MRI ernaast"],figs:["lam1","lam9"],
 one:"Beoordeel altijd naast de uitgangs-MRI.",
 do:[
  ["Leg de uitgangs-MRI ernaast","Zoek het oorspronkelijke tumorbed op"],
  ["Controleer ax T2","Zelfde angulatie als de uitgangs-MRI"],
  ["Controleer DWI","Verplicht: b ≥ 800 met ADC-map, in hetzelfde vlak als ax T2","esgar2"],
  ["Micro-klysma vooraf gegeven?","Aanbevolen: minder susceptibiliteitsartefact op DWI","esgar2"]],
 info:[
  ["Timing","6–8 weken na chemoradiatie · 10–12 weken na kort schema radiotherapie · 3 weken na de laatste kuur systemische therapie. Lokaal of studieprotocol gaat voor","crcre"],
  ["Stadium","ycTNM","esgar2"]]},

{id:"rt2",t:"T2: fibrose of resttumor",seq:["Ax T2","Sag T2"],figs:["lam2","jip22","jip24","bog13","lam5"],
 one:"Laag signaal past bij fibrose, intermediair signaal is verdacht voor resttumor.",
 do:[
  ["Welk T2-signaal heeft het tumorbed?","Laag: fibrose · intermediair: tumor · hoog: mucine of oedeem"],
  ["Is er een normale tweelaagse wand?","Suggestief voor complete respons","esgar2"],
  ["Is de fibrose homogeen?","Homogeen laag signaal, zonder massa of haard met intermediair signaal: (bijna) complete respons","esgar2"],
  ["Meet de restafwijking, inclusief fibrose","Afstand tot ARJ · lengte · klokpositie · geschatte tumorrest daarbinnen","esgar2"]],
 warn:[
  ["Primair mucineus: hogere kans op resttumor (minder fibrose, DWI beperkt, mucine met of zonder tumorcellen niet te onderscheiden); watch-and-wait zeldzaam, altijd MDO","esgar2"],
  ["Mucineuze degeneratie van een primair solide tumor is geen teken van slechte respons; vermeld het wel","esgar2"]]},

{id:"rdwi",t:"DWI",seq:["DWI b ≥ 800","ADC","Ax T2"],figs:["lam10","lam7","lam8","lam9"],
 one:"Focale diffusierestrictie in het tumorbed is verdacht: hoog op hoge b-waarde én laag op ADC.",
 do:[
  ["Zoek focaal hoog signaal op hoge b-waarde","Passend bij het tumorbed op T2"],
  ["Controleer de ADC-map op dezelfde plek","Laag: restrictie · hoog: T2-shine-through"],
  ["Beoordeel T2 en DWI samen","Let ook op de vorm van het signaal; combineer met endoscopie","esgar2"]],
 warnH:"Valkuilen",
 warn:[
  ["Ontsteking of ulceratie kan ook hoog signaal geven","esgar2"],
  ["T2-shine-through: vocht in het lumen geeft stervormig signaal, hoog op ADC","lam19"],
  ["Laag ADC door fibrose: donker op ADC én op hoge b-waarde past bij fibrose, niet bij tumor","lam19","lam17"],
  ["Susceptibiliteit: gas in het rectum geeft vals hoog signaal langs de wand","lam19"]]},

{id:"rresp",t:"Responscategorie",seq:["T2 + DWI"],figs:["es2resp","jip22","jip23","jip24","lam10"],
 one:"Watch-and-wait alleen in het MDO, samen met rectaal toucher en endoscopie.",
 do:[
  ["Combineer T2 en DWI","Kies één responscategorie hieronder"],
  ["Twijfel of bijna complete respons?","Tweede restaging (MRI + endoscopie) na nog eens 6–12 weken. CRC-richtlijn: na nogmaals 6 weken","esgar2","crcww"]],
 tilesH:"Kies de responscategorie",
 tiles:[
  ["Complete respons","normale tweelaagse wand of homogene fibrose, geen focale restrictie",0,"esgar2"],
  ["Bijna complete respons","overwegend homogene fibrose, met of zonder kleine haardjes restrictie",0,"esgar2"],
  ["Kleine resttumor","heterogene fibrose met intermediair signaal, met of zonder focale restrictie",0,"esgar2"],
  ["Grote resttumor","solide massa met diffusierestrictie",1,"esgar2"]],
 legend:["mogelijk orgaansparing, mits geen evidente ycN+","radicale resectie waarschijnlijk (ook bij evidente ycN+)"],
 warn:[
  ["De zichtbare respons op MRI en endoscopie loopt achter op de histologische respons: kleine restafwijkingen kunnen tumorvrij zijn","esgar2"],
  ["mrTRG is alleen een grove maat (goede of slechte respons) en herkent een complete respons niet betrouwbaar. Geen onderdeel van het ESGAR-verslag","esgar2"]],
 extraH:"Bijna complete respons: geen eenduidige definitie. Volg ESGAR; elders lees je:",
 extra:[
  ["CRC-richtlijn","Minimale restafwijkingen bij rectaal toucher, endoscopie en MRI, zonder evident pathologische klieren","crcww"],
  ["OPRA-studie","T2: vooral fibrose met 1–2 puntvormige foci intermediair signaal. DWI: duidelijke regressie. Restklier ≥ 5 mm toegestaan","opra"],
  ["SAR-lexicon","Intermediair T2-signaal bijna volledig verdwenen; diffusierestrictie duidelijk maar onvolledig in regressie","sar"],
  ["Review (23 studies)","Wisselend: heterogene of irregulaire fibrose, klein DWI-focus, ycT2 of mrTRG 1–2","cus23"],
  ["Expertconsensus","Tijdelijke categorie, alleen in de eerste 6 maanden. Weeg de klierstatus mee","cus24"]]},

{id:"rt",t:"ycT en ycMRF",seq:["Ax T2","Cor T2 (laag)"],figs:["lam4","lam3","es2resp"],
 one:"Alleen bij resttumor: schat de maximale uitbreiding, inclusief fibrose.",
 do:[
  ["(Bijna) complete respons?","Geen ycT vermelden; ga door naar klieren en TD","esgar2"],
  ["Resttumor: schat de maximale ycT","ycT1-2 · ycT3ab · ycT3cd · ycT4a · ycT4b","esgar2"],
  ["Benadruk wat de behandeling bepaalt","Kleine resttumor: ycMRF en ycEMVI. Grote resttumor: ook ycT4 en sfincters","esgar2"],
  ["Lage tumor: sfincterlagen betrokken, door tumor of door fibrose?","Interne sfincter · intersfincterische ruimte · externe sfincter (= ycT4b)","esgar2"],
  ["Bepaal de ycMRF","Noteer oorzaak en klokpositie"]],
 tilesH:"Kies de ycMRF",
 tiles:[
  ["ycMRF–","weer vet zichtbaar tussen tumor en MRF, afstand > 1 mm",0,"esgar2"],
  ["Twijfel","persisterende stranding tot in de MRF; alleen dunne stranding past meestal bij een vrije MRF",0,"esgar2"],
  ["ycMRF+","≤ 1 mm van resttumor, fibrose met mogelijke resttumor, ycEMVI, TD of irregulaire klier",1,"esgar2"]],
 warn:[
  ["DWI is voor wel of geen resttumor, niet voor de ycT-categorie. DWI kan ycMRF+ bevestigen","esgar2"],
  ["Fibrose geeft vaak overstadiëring, vooral bij ypT0–2","crcre"]]},

{id:"remvi",t:"ycEMVI",seq:["Ax T2","DWI"],figs:["kim4","kim5","bog11"],
 one:"Alleen bij resttumor. Zelfde gradering als op de uitgangs-MRI: graad 3–4 = ycEMVI+.",
 do:[
  ["Zoek de EMVI van de uitgangs-MRI op"],
  ["Is het vat nu dun, met laag signaal?","Past bij respons"],
  ["Nog verbreed met tumorsignaal?","DWI kan ycEMVI+ bevestigen","esgar2"]],
 tilesH:"Kies ycEMVI– of ycEMVI+",
 tiles:[
  ["ycEMVI–","geen EMVI op de uitgangs-MRI, of verdwenen",0,"esgar2"],
  ["ycEMVI+","persisterend tumorsignaal op de plek van de primaire EMVI",1,"esgar2"]]},

{id:"rn",t:"ycN, TD en laterale klieren",seq:["Ax T2"],figs:["es2n","lam11","bog12"],
 do:[
  ["Herbeoordeel de klieren en TD die op de uitgangs-MRI verdacht waren"],
  ["Mesorectaal: welke verdachte klieren zijn nog ≥ 5 mm?","Pas de grens van 5 mm (korte as) niet te strikt toe bij een luminale (bijna) complete respons: bij ypT0 heeft ~7% ypN+. Twijfel: herhaal MRI na 6–12 weken (test of time)","esgar2"],
  ["TD: beschrijf de verandering in grootte en morfologie","Tellen mee voor ycN","esgar2"],
  ["Lateraal: beschrijf de verandering in grootte en morfologie","Geen afkapwaarde na behandeling; beslissing in het MDO","esgar2"]],
 tilesH:"Kies de ycN-categorie",
 tiles:[
  ["ycN0","eerder verdachte klieren en TD verdwenen of genormaliseerd; mesorectaal < 5 mm",0,"esgar2"],
  ["Mogelijk ycN+","mesorectale restklier ≥ 5 mm of mucineus, of twijfelachtige rest van TD; weeg de tumorrespons mee",1,"esgar2"],
  ["ycN+","evident maligne restklier(en) en/of TD",1,"esgar2"]],
 legend:["niet verdacht","verdacht"],
 info:[
  ["Lateraal recidief","Klier primair ≥ 7 mm en na behandeling > 4 mm: 52% intern iliacaal, 10% obturator (5 jaar). Krimp tot ≤ 4 mm: geen laterale recidieven (3 jaar)","ogura"]]},

{id:"rrep",t:"Verslag",figs:["es2tpl","refs"],
 one:"Checklist voor het restagingverslag.",
 repH:"Moet in het verslag",
 rep:["Vergelijking met de uitgangs-MRI (datum)","Responscategorie: (bijna) complete / kleine / grote resttumor","Restafwijking inclusief fibrose: afstand tot ARJ, lengte, klokpositie; geschatte tumorrest daarbinnen","Mucineuze component: rest van een mucineuze tumor, of mucineuze degeneratie","ycT als maximale schatting (alleen bij resttumor)","Lage tumor: betrokken sfincterlagen, door tumor of fibrose","ycMRF (oorzaak, klokpositie) en ycEMVI","ycN met mate van zekerheid; TD apart (aantal, grootte)","Laterale en niet-regionale klieren: vóór en na (mm)","Overige bevindingen: nieuwe klieren (extern iliacaal/lies), bot, peritoneum","Conclusie: responscategorie, eventuele resttumor in ycTNM, ycMRF, ycEMVI, TD en laterale klieren"]}
];
