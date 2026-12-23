(() => {
'use strict';
const data = {
 "US": {
  "station": "Washington Dulles",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=72403",
  "months": [
   1.1,
   2.5,
   6.8,
   12.7,
   17.7,
   22.5,
   25.1,
   24.3,
   20.3,
   13.7,
   7.8,
   3.2
  ],
  "rows": [
   [
    "Advice",
    "22.2–25.6",
    "US Department of Energy · O&M guide 3.0",
    "Facility cooling setpoints for energy efficiency, converted from 72–78 °F.",
    "https://www.energy.gov/sites/prod/files/2020/04/f74/omguide_complete_w-eo-disclaimer.pdf#page=198"
   ],
   [
    "Reported setting",
    "23.3",
    "EIA · 2015 RECS",
    "Mean of 74 °F reported for summer when nobody was home, for both central and individual systems.",
    "https://www.eia.gov/todayinenergy/detail.php?id=32112"
   ]
  ]
 },
 "CA": {
  "station": "Toronto City",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/climatview/graph_mkhtml_nrm.php?e=6&k=0&m=3&n=71508&r=1&s=3&y=2021",
  "months": [
   -3.5,
   -2.6,
   1.5,
   7.3,
   14.1,
   19.3,
   22.2,
   21.8,
   18,
   11.1,
   5.1,
   -0.1
  ],
  "rows": [
   [
    "Reported setting",
    "21.3",
    "Statistics Canada · 2025",
    "Mean May–October thermostat setting in households with air conditioning.",
    "https://www150.statcan.gc.ca/n1/daily-quotidien/250708/dq250708a-eng.htm"
   ],
   [
    "Guidance",
    "23–26",
    "Employment and Social Development Canada",
    "Summer office comfort range at 50% relative humidity.",
    "https://www.canada.ca/en/employment-social-development/services/health-safety/reports/thermal-stress-work-place.html"
   ]
  ]
 },
 "BR": {
  "station": "Florianópolis",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/climatview/graph_mkhtml_nrm.php?e=7&k=0&m=3&n=83897&r=0&s=1&y=2025",
  "months": [
   25.3,
   25.4,
   24.6,
   22.6,
   19.6,
   17.6,
   16.7,
   17.5,
   18.7,
   20.7,
   22.4,
   24.3
  ],
  "rows": [
   [
    "Guidance",
    "23–26",
    "ANVISA · RE 9/2003",
    "Historical summer dry-bulb range for air-conditioned collective spaces. Art spaces had separate criteria.",
    "https://antigo.anvisa.gov.br/documents/10181/2718376/RE_09_2003_.pdf/8ccafc91-1437-4695-8e3a-2a97deca4e10#page=4"
   ]
  ]
 },
 "AR": {
  "station": "Buenos Aires Observatory",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=87585",
  "months": [
   24.9,
   23.8,
   22.1,
   18.2,
   15,
   12.2,
   11.2,
   13.3,
   14.8,
   17.8,
   20.8,
   23.4
  ],
  "rows": [
   [
    "Operating rule",
    "24",
    "Decreto 140/2007",
    "Cooling setting specified for national public administration buildings.",
    "https://www.argentina.gob.ar/normativa/nacional/decreto-140-2007-136078/texto"
   ]
  ]
 },
 "CL": {
  "station": "Concepción",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=85682",
  "months": [
   16.8,
   16.2,
   14.9,
   12.5,
   11,
   9.5,
   8.8,
   9.5,
   10.4,
   12,
   14,
   15.8
  ],
  "rows": [
   [
    "Guidance",
    "22–24",
    "Ministerio de Energía · Buen uso del AC",
    "The ministry describes this as a summer comfort range.",
    "https://energia.gob.cl/sites/default/files/buen_uso_de_ac_1.pdf#page=3"
   ],
   [
    "Neutral",
    "19.5–24.6",
    "Building and Environment · 2020",
    "Range of neutrality estimates across cases in 19 offices in Concepción and Santiago.",
    "https://www.sciencedirect.com/science/article/abs/pii/S0360132320305321"
   ],
   [
    "Preference",
    "19.9–24.6",
    "Building and Environment · 2020",
    "Preferred temperatures across the same cases.",
    "https://www.sciencedirect.com/science/article/abs/pii/S0360132320305321"
   ]
  ]
 },
 "CO": {
  "station": "Bogotá El Dorado",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=80222",
  "months": [
   13.2,
   13.7,
   13.9,
   14.2,
   14.1,
   13.8,
   13.4,
   13.4,
   13.5,
   13.4,
   13.6,
   13.4
  ],
  "rows": [
   [
    "Operating rule",
    "22–24",
    "Directiva Presidencial 1/2024 · h",
    "Air-conditioning adjustment in public offices covered by the directive.",
    "https://www.unidadvictimas.gov.co/wp-content/uploads/Documentos/directivas/DIRECTIVA_PRESIDENCIAL_1_2024.pdf#page=3"
   ]
  ]
 },
 "DE": {
  "station": "Berlin Dahlem",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=10381",
  "months": [
   1,
   1.9,
   5,
   10,
   14.2,
   17.4,
   19.5,
   19,
   14.7,
   9.8,
   5.1,
   2
  ],
  "rows": [
   [
    "Workplace limit",
    "≤26",
    "BAuA · ASR A3.5",
    "General indoor air guideline for workrooms. Separate provisions apply when outdoor air exceeds 26 °C.",
    "https://www.baua.de/DE/Angebote/Regelwerk/ASR/pdf/ASR-A3-5.pdf?__blob=publicationFile#page=4"
   ]
  ]
 },
 "GB": {
  "station": "Heathrow",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=03772",
  "months": [
   5.7,
   6,
   8,
   10.5,
   13.7,
   16.8,
   19,
   18.7,
   15.9,
   12.3,
   8.5,
   6.1
  ],
  "rows": [
   [
    "Measured",
    "24.9",
    "Stoops · 2000, table 1",
    "Summer mean in the offices surveyed.",
    "https://www.aceee.org/wp-content/uploads/proceedings-1980-2020/2000/SS00_Panel3_Paper26.pdf"
   ],
   [
    "Neutral",
    "24.2",
    "Stoops · 2000, table 4",
    "Summer temperature estimated to feel neither warm nor cool in the same sample.",
    "https://www.aceee.org/wp-content/uploads/proceedings-1980-2020/2000/SS00_Panel3_Paper26.pdf"
   ],
   [
    "Advice",
    "≥24",
    "DECC · office guide",
    "Recommended office cooling setting.",
    "https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/417410/DECC_advice_guide.pdf#page=11"
   ]
  ]
 },
 "FR": {
  "station": "Orly",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=07149",
  "months": [
   4.6,
   5,
   8.2,
   11.2,
   14.9,
   18.2,
   20.4,
   20.1,
   16.3,
   12.3,
   7.8,
   5.1
  ],
  "rows": [
   [
    "Measured",
    "27.2",
    "Stoops · 2000, table 1",
    "Summer mean in the offices surveyed.",
    "https://www.aceee.org/wp-content/uploads/proceedings-1980-2020/2000/SS00_Panel3_Paper26.pdf"
   ],
   [
    "Neutral",
    "24.7",
    "Stoops · 2000, table 4",
    "Summer temperature estimated to feel neither warm nor cool in the same sample.",
    "https://www.aceee.org/wp-content/uploads/proceedings-1980-2020/2000/SS00_Panel3_Paper26.pdf"
   ],
   [
    "Activation threshold",
    ">26",
    "Code de l’énergie · R241-30",
    "The general rule allows cooling to run only above this indoor temperature. Exceptions apply.",
    "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000031748177/"
   ]
  ]
 },
 "ES": {
  "station": "Madrid Retiro",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=08222",
  "months": [
   6.5,
   8,
   11.3,
   13.6,
   17.5,
   22.7,
   26.1,
   25.7,
   21,
   15.4,
   9.9,
   7
  ],
  "rows": [
   [
    "Operating rule",
    "≥26",
    "RITE · IT 3.8.2",
    "Minimum room air temperature during conventional cooling in covered administrative, commercial and public spaces at 30–70% relative humidity.",
    "https://www.boe.es/buscar/pdf/2007/BOE-A-2007-15820-consolidado.pdf#page=80"
   ]
  ]
 },
 "GR": {
  "station": "Athens Hellinikon",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=16716",
  "months": [
   10.1,
   10.6,
   12.8,
   16.2,
   21.1,
   26.1,
   28.9,
   29,
   24.7,
   20.1,
   15.5,
   11.7
  ],
  "rows": [
   [
    "Measured",
    "28.0",
    "Stoops · 2000, table 1",
    "Summer mean in the offices surveyed.",
    "https://www.aceee.org/wp-content/uploads/proceedings-1980-2020/2000/SS00_Panel3_Paper26.pdf"
   ],
   [
    "Neutral",
    "27.5",
    "Stoops · 2000, table 4",
    "Summer temperature estimated to feel neither warm nor cool in the same sample.",
    "https://www.aceee.org/wp-content/uploads/proceedings-1980-2020/2000/SS00_Panel3_Paper26.pdf"
   ],
   [
    "Operating rule",
    "27",
    "Ministerial decision · 2022",
    "Summer temperature specified for public-sector offices.",
    "https://ypen.gov.gr/wp-content/uploads/2022/07/%CE%A5%CE%91-68315_2022-%CE%A6%CE%95%CE%9A-3424-%CE%9C%CE%AD%CF%84%CF%81%CE%B1-%CE%B3%CE%B9%CE%B1-%CF%84%CE%B7-%CE%B2%CE%B5%CE%BB%CF%84%CE%AF%CF%89%CF%83%CE%B7-%CE%95%CE%9E%CE%95-%CF%83%CF%84%CE%BF-%CE%94%CE%B7%CE%BC%CF%8C%CF%83%CE%B9%CE%BF.pdf#page=3"
   ]
  ]
 },
 "SE": {
  "station": "Stockholm",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/climatview/graph_mkhtml_nrm.php?e=6&k=0&m=12&n=02485&r=0&s=1&y=2020",
  "months": [
   -0.9,
   -1,
   1.7,
   6.4,
   11.5,
   15.9,
   18.8,
   17.8,
   13.2,
   7.7,
   3.6,
   0.7
  ],
  "rows": [
   [
    "Measured",
    "24.0",
    "Stoops · 2000, table 1",
    "Summer mean in the offices surveyed.",
    "https://www.aceee.org/wp-content/uploads/proceedings-1980-2020/2000/SS00_Panel3_Paper26.pdf"
   ],
   [
    "Neutral",
    "23.5",
    "Stoops · 2000, table 4",
    "Summer temperature estimated to feel neither warm nor cool in the same sample.",
    "https://www.aceee.org/wp-content/uploads/proceedings-1980-2020/2000/SS00_Panel3_Paper26.pdf"
   ],
   [
    "Health guidance",
    "≤26",
    "Folkhälsomyndigheten · 2024:10",
    "Summer indoor air benchmark in housing. The guidance distinguishes vulnerable groups and night-time exposure.",
    "https://www.folkhalsomyndigheten.se/contentassets/1c28701a4c8f49cabce85e3bb65695dc/hslf-fs-2024-10.pdf#page=4"
   ]
  ]
 },
 "NL": {
  "station": "De Bilt",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=06260",
  "months": [
   3.6,
   3.9,
   6.5,
   9.9,
   13.4,
   16.2,
   18.3,
   17.9,
   14.7,
   10.9,
   7,
   4.2
  ],
  "rows": [
   [
    "Activation threshold",
    "≥23",
    "Rijksoverheid · CO₂ plan 2022–23",
    "The campaign described cooling in central government offices starting at 23 °C.",
    "https://www.rijksoverheid.nl/site/binaries/site-content/collections/documents/2022/12/01/samenvatting-co2-managementplan-2022-2023/CO2%2BSamenvatting%2Bverantwoordingsrapportage%2BJenV%2B2021.pdf#page=14"
   ]
  ]
 },
 "TR": {
  "station": "Ankara Central",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=17130",
  "months": [
   0.9,
   3,
   6.9,
   11.5,
   16.7,
   20.9,
   24.4,
   24.2,
   19.6,
   13.9,
   7.2,
   2.8
  ],
  "rows": [
   [
    "Design",
    "24–26",
    "Ministry · public building retrofit guide",
    "Summer design example for a public building. Requirements vary by room use.",
    "https://webdosya.csb.gov.tr/db/meslekihizmetler/icerikler/kamu-b-nalarinin-enerj--ver-ml--yen-lemes-ne-yonel-k-rehber-20201014100010.pdf#page=52"
   ]
  ]
 },
 "RS": {
  "station": "Belgrade",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=13274",
  "months": [
   1.9,
   3.8,
   8.3,
   13.5,
   18.2,
   21.8,
   23.7,
   23.8,
   18.6,
   13.3,
   8.1,
   2.9
  ],
  "rows": [
   [
    "Design",
    "26",
    "Ministry · Pravilnik o energetskoj efikasnosti zgrada",
    "Summer indoor air input for housing and offices in the building energy calculation.",
    "https://www.mgsi.gov.rs/sites/default/files/PRAVILNIK%20O%20ENERGETSKOJ%20EFIKASNOSTI%20ZGRADA.pdf"
   ]
  ]
 },
 "MK": {
  "station": "Skopje Zajčev Rid",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=13588",
  "months": [
   0.9,
   4,
   9.2,
   14.1,
   17.8,
   22.3,
   25,
   25.1,
   20.1,
   14.1,
   9,
   2.8
  ],
  "rows": [
   [
    "Teaching example",
    "24–26",
    "Ministry of Education · energy textbook",
    "Illustrative summer thermostat settings in an energy efficiency lesson.",
    "https://www.e-ucebnici.mon.gov.mk/pdf/Energetska%20efikasnost%20i%20sistemi%20za%20greenje%2C%20ventilacija%20i%20klimatizacija%20-%20Web.pdf#page=174"
   ]
  ]
 },
 "BA": {
  "station": "Sarajevo Bjelave",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=14654",
  "months": [
   0.4,
   2.2,
   6,
   10.4,
   14.8,
   18.6,
   20.5,
   20.6,
   15.8,
   11.3,
   6.3,
   1.1
  ],
  "rows": [
   [
    "Advice",
    "≥25",
    "FMERI · energy savings guide",
    "Cooling advice from the Federation of Bosnia and Herzegovina.",
    "https://fmeri.gov.ba/media/2246/smjernice-za-smanjenje-potro%C5%A1nje-energije-i-energenata-u-fbih_bosdocx.pdf#page=5"
   ]
  ]
 },
 "MA": {
  "station": "Rabat–Salé",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/climatview/graph_mkhtml_nrm.php?e=6&k=0&m=12&n=60135&r=0&s=1&y=2020",
  "months": [
   11.9,
   12.8,
   14.6,
   15.9,
   18.5,
   20.8,
   22.5,
   23,
   21.5,
   19.2,
   15.4,
   13.3
  ],
  "rows": [
   [
    "Design",
    "26",
    "AMEE · CVC guide, table 15",
    "Summer dry-bulb calculation condition at 60% relative humidity.",
    "https://amee.ma/sites/default/files/inline-files/guide%20chauffage%20ventilation%20et%20cilmatisation-fr.pdf#page=37"
   ]
  ]
 },
 "TN": {
  "station": "Tunis–Carthage",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=60715",
  "months": [
   12.3,
   12.5,
   14.6,
   17.2,
   20.9,
   25,
   28.1,
   28.7,
   25.7,
   22,
   17.1,
   13.5
  ],
  "rows": [
   [
    "Guidance",
    "26–28",
    "ANME · housing design guide",
    "Comfort range assumed for domestic activity in summer clothing.",
    "https://www.anme.tn/sites/default/files/2025-03/guide-pratique-de-conception-de-logements-economes-en-energie.pdf#page=33"
   ]
  ]
 },
 "AE": {
  "station": "Dubai International",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=41194",
  "months": [
   19.9,
   21.1,
   23.6,
   27.8,
   31.9,
   34,
   35.8,
   36,
   33.7,
   30.4,
   25.9,
   21.9
  ],
  "rows": [
   [
    "Advice",
    "24",
    "Dubai Electricity and Water Authority",
    "Dubai’s recommended summer air-conditioning setting.",
    "https://www.dewa.gov.ae/-/media/Files/General-Tips/Conservation-Booklet_General-Tips_A5_EN_V18.ashx#page=4"
   ]
  ]
 },
 "SA": {
  "station": "Riyadh Observatory",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=40438",
  "months": [
   14.6,
   17.6,
   21.6,
   27.3,
   33.1,
   35.9,
   36.9,
   37,
   33.7,
   28.4,
   21.4,
   16.5
  ],
  "rows": [
   [
    "Advice",
    "24",
    "Saudi Energy Efficiency Center via SPA",
    "The centre recommends this cooling setting in its public campaign.",
    "https://www.spa.gov.sa/1760795"
   ]
  ]
 },
 "QA": {
  "station": "Doha International",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=41170",
  "months": [
   18.2,
   19.3,
   22.5,
   27.4,
   33,
   35.7,
   36.4,
   35.9,
   33.9,
   30.6,
   25.4,
   20.5
  ],
  "rows": [
   [
    "Advice",
    "24–26",
    "Kahramaa · Tarsheed",
    "Recommended air-conditioning settings for saving energy.",
    "https://km.qa/Tarsheed/Pages/TarsheedDetails.aspx?ItemID=2"
   ]
  ]
 },
 "KW": {
  "station": "Kuwait International",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/climatview/graph_mkhtml_nrm.php?e=6&k=0&m=2&n=40582&r=0&s=1&y=2025",
  "months": [
   13.3,
   15.6,
   20.3,
   26.3,
   32.9,
   37.6,
   39.1,
   38.5,
   34.9,
   28.6,
   20.6,
   14.9
  ],
  "rows": [
   [
    "Neutral",
    "25.2",
    "Kuwait · residential field study",
    "Summer operative temperature estimated from residents’ thermal sensation votes.",
    "https://research.kfas.org.kw/en/publications/indoor-thermal-conditions-and-thermal-comfort-in-air-conditioned-/"
   ],
   [
    "Model prediction",
    "23.3",
    "Kuwait · residential field study",
    "Predicted Mean Vote gave a lower estimate of neutrality in the same homes.",
    "https://research.kfas.org.kw/en/publications/indoor-thermal-conditions-and-thermal-comfort-in-air-conditioned-/"
   ]
  ]
 },
 "EG": {
  "station": "Aswan",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=62414",
  "months": [
   16.3,
   18.6,
   22.9,
   27.8,
   32.3,
   34.4,
   35.1,
   35.1,
   32.8,
   29.3,
   22.7,
   17.7
  ],
  "rows": [
   [
    "Policy announcement",
    "≥25",
    "Egyptian cabinet · July 2023",
    "Minimum cooling setting announced during electricity shortages.",
    "https://cabinet.gov.eg/News/Details/65146"
   ]
  ]
 },
 "NG": {
  "station": "Lagos Ikeja",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=65201",
  "months": [
   27.6,
   28.8,
   29.2,
   28.8,
   28.1,
   26.7,
   25.9,
   25.6,
   25.9,
   26.5,
   27.9,
   27.8
  ],
  "rows": [
   [
    "Neutral",
    "26.3",
    "Ogbonna & Harris · 2008",
    "Neutral operative temperature in naturally ventilated homes and teaching spaces in Jos, rounded from 26.27 °C. Lagos has a different climate.",
    "https://www.sciencedirect.com/science/article/pii/S030626190700089X"
   ]
  ]
 },
 "GH": {
  "station": "Kumasi",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/climatview/graph_mkhtml_nrm.php?e=6&k=0&m=3&n=65442&r=1&s=3&y=2021",
  "months": [
   26.9,
   28,
   28.1,
   27.6,
   26.9,
   25.8,
   24.9,
   24.6,
   25.3,
   26,
   26.8,
   26.7
  ],
  "rows": [
   [
    "Neutral",
    "27.4",
    "University of Ghana · library study",
    "Kumasi libraries with air conditioning. The researchers used a Griffiths coefficient of 0.5.",
    "https://pure.ug.edu.gh/en/publications/evaluation-of-thermal-comfort-in-library-buildings-in-the-tropica-3/"
   ],
   [
    "Neutral",
    "30.3",
    "University of Ghana · library study",
    "Naturally ventilated libraries in the same study, using the same coefficient.",
    "https://pure.ug.edu.gh/en/publications/evaluation-of-thermal-comfort-in-library-buildings-in-the-tropica-3/"
   ]
  ]
 },
 "ET": {
  "station": "Jimma",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=63402",
  "months": [
   18.8,
   20,
   21.3,
   21.3,
   21.1,
   20.3,
   19.4,
   19.5,
   20,
   19.8,
   18.9,
   18.2
  ],
  "rows": [
   [
    "Comfort estimate",
    "23.3",
    "Yadeta et al. · 2023",
    "Mean comfort temperature in naturally ventilated homes in Jimma.",
    "https://www.sciencedirect.com/science/article/pii/S0378778823007132"
   ]
  ]
 },
 "KE": {
  "station": "Nairobi Jomo Kenyatta",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=63740",
  "months": [
   20.4,
   21.3,
   21.9,
   20.8,
   20,
   18.6,
   17.7,
   18.4,
   20.1,
   20.8,
   19.9,
   20.5
  ],
  "rows": [
   [
    "Study benchmark",
    "23–26",
    "JKUAT · Nairobi façade study",
    "The authors used this range to assess glazed offices in central Nairobi. It is a comparison criterion.",
    "https://sjess.jkuat.ac.ke/index.php/sjess/article/view/98"
   ]
  ]
 },
 "IN": {
  "station": "New Delhi Safdarjung",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=42182",
  "months": [
   13.9,
   17.6,
   22.9,
   29.1,
   32.7,
   33.3,
   31.5,
   30.4,
   29.6,
   26.2,
   20.5,
   15.6
  ],
  "rows": [
   [
    "Factory default",
    "24",
    "Bureau of Energy Efficiency · 2020",
    "Initial setting for covered star-labelled room air conditioners. Users can change it.",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1598508"
   ],
   [
    "Adaptive model",
    "19.6–28.5",
    "Manu et al. · IMAC, 2016",
    "Neutral temperatures in naturally ventilated offices as the 30-day outdoor mean varied from 12.5 to 31 °C.",
    "https://indiacoolingcoalition.org/wp-content/uploads/2020/12/1-s2.0-S0360132315302171-main.pdf#page=1"
   ],
   [
    "Adaptive model",
    "21.5–28.7",
    "Manu et al. · IMAC, 2016",
    "Mixed-mode office neutrality across 30-day outdoor means of 13 to 38.5 °C.",
    "https://indiacoolingcoalition.org/wp-content/uploads/2020/12/1-s2.0-S0360132315302171-main.pdf#page=1"
   ]
  ]
 },
 "PK": {
  "station": "Islamabad Airport",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/climatview/graph_mkhtml_nrm.php?e=7&k=0&m=3&n=41571&r=1&s=1&y=2025",
  "months": [
   10.4,
   13.3,
   18.2,
   23.8,
   29,
   31.4,
   30,
   29,
   27.4,
   22.9,
   16.5,
   11.7
  ],
  "rows": [
   [
    "Operating criterion",
    "≥26",
    "NEECA · ECBC 2023, §6.10",
    "Summer temperature to maintain under the mechanical systems provision.",
    "https://www.neeca.gov.pk/SiteImage/Downloads/ecbc23%20%282%29.pdf#page=72"
   ]
  ]
 },
 "BD": {
  "station": "Dhaka",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=41923",
  "months": [
   18.2,
   21.7,
   26.2,
   28.4,
   28.5,
   29.2,
   28.9,
   29,
   28.9,
   27.6,
   23.7,
   19.6
  ],
  "rows": [
   [
    "Operating instruction",
    "≥25",
    "Bangladesh Water Development Board · minutes",
    "The board’s meeting record instructs staff to keep AC at or above 25 °C.",
    "https://en.bwdb.gov.bd/archive/pdf/18899.pdf#page=3"
   ]
  ]
 },
 "SG": {
  "station": "Changi",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=48698",
  "months": [
   26.8,
   27.3,
   27.9,
   28.2,
   28.6,
   28.5,
   28.2,
   28.1,
   28,
   27.9,
   27.2,
   26.8
  ],
  "rows": [
   [
    "Design",
    "23–25",
    "BCA · Green Mark",
    "Non-residential design criterion with relative humidity at or below 65%.",
    "https://www1.bca.gov.sg/docs/default-source/docs-corp-buildsg/sustainability/green_mark_nrb_2015_criteria-%281%29.pdf#page=82"
   ],
   [
    "Advice",
    "≥25",
    "Go 25 · 2025",
    "Voluntary campaign encouraging warmer thermostat settings.",
    "https://www.mse.gov.sg/latest-news/launch-of-go25-national-movement/"
   ],
   [
    "Trial setting",
    "24",
    "Kent et al. · 2023",
    "Singapore office trial with fans switched off.",
    "https://www.sciencedirect.com/science/article/pii/S0360132323007011"
   ],
   [
    "Trial setting",
    "26.5",
    "Kent et al. · 2023",
    "The same office with fans running.",
    "https://www.sciencedirect.com/science/article/pii/S0360132323007011"
   ]
  ]
 },
 "MY": {
  "station": "Kuala Lumpur Subang",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/climatview/graph_mkhtml_nrm.php?m=1&n=48647",
  "months": [
   27.3,
   27.7,
   28.1,
   28.1,
   28.5,
   28.4,
   28,
   28,
   27.7,
   27.5,
   27.1,
   27
  ],
  "rows": [
   [
    "Operating rule",
    "≥24",
    "Ministry of Finance · 2012 report",
    "Minimum air-conditioning setting in government offices.",
    "https://www.mof.gov.my/portal/arkib/ekonomi/2012/bab1.pdf#page=9"
   ],
   [
    "Measured",
    "23.1",
    "Md Taib et al. · 2022",
    "Mean air temperature under usual settings in 19 Klang Valley university offices.",
    "https://www.sciencedirect.com/science/article/pii/S2352710222005885"
   ],
   [
    "Comfort estimate",
    "24.6",
    "Md Taib et al. · 2022",
    "Mean comfort temperature estimated in the office experiment.",
    "https://www.sciencedirect.com/science/article/pii/S2352710222005885"
   ],
   [
    "Preference",
    "23.9",
    "Md Taib et al. · 2022",
    "Estimated preferred temperature among the same participants.",
    "https://www.sciencedirect.com/science/article/pii/S2352710222005885"
   ]
  ]
 },
 "TH": {
  "station": "Bangkok Metropolis",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=48455",
  "months": [
   27.6,
   28.7,
   29.8,
   30.8,
   30.5,
   29.8,
   29.3,
   29.1,
   28.7,
   28.5,
   28.4,
   27.4
  ],
  "rows": [
   [
    "Advice",
    "≥26",
    "DEDE · energy tips",
    "Energy-saving recommendation for air-conditioner users.",
    "https://kc.dede.go.th/knowledge-view.aspx?p=345"
   ],
   [
    "Acceptability",
    "26–27.4",
    "Solar Energy · 2005",
    "Highest acceptable mean indoor temperatures in three study zones were 26.0, 27.4 and 26.4 °C. These are three upper estimates from a survey of 1,520 people.",
    "https://www.sciencedirect.com/science/article/pii/S0038092X0400194X"
   ]
  ]
 },
 "ID": {
  "station": "Jakarta Tanjung Priok",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=96741",
  "months": [
   27.9,
   27.8,
   28.4,
   29.1,
   29.3,
   29,
   28.8,
   28.8,
   29.2,
   29.4,
   28.9,
   28.3
  ],
  "rows": [
   [
    "Operating rule",
    "24–27",
    "Permen ESDM 14/2012 · art. 13",
    "Government workrooms at 55–65% relative humidity.",
    "https://peraturan.bpk.go.id/Download/135358/Permen%20ESDM%20Nomor%2014%20Tahun%202012.pdf#page=7"
   ],
   [
    "Operating rule",
    "27–30",
    "Permen ESDM 14/2012 · art. 13",
    "Circulation spaces in the same regulation.",
    "https://peraturan.bpk.go.id/Download/135358/Permen%20ESDM%20Nomor%2014%20Tahun%202012.pdf#page=7"
   ],
   [
    "Comfort estimate",
    "24.7",
    "Bandung office survey · 2015",
    "Griffiths estimate of operative comfort temperature in free-running mode.",
    "https://eprints.utm.my/61826/1/SheikhAhmadZaki2015_ThermalComfortSurveyinOfficeBuildingsinBandung.pdf#page=10"
   ],
   [
    "Comfort estimate",
    "26.3",
    "Bandung office survey · 2015",
    "Operative comfort temperature in cooling mode.",
    "https://eprints.utm.my/61826/1/SheikhAhmadZaki2015_ThermalComfortSurveyinOfficeBuildingsinBandung.pdf#page=10"
   ],
   [
    "Comfort estimate",
    "27.5",
    "Bandung office survey · 2015",
    "Operative comfort temperature in mixed mode.",
    "https://eprints.utm.my/61826/1/SheikhAhmadZaki2015_ThermalComfortSurveyinOfficeBuildingsinBandung.pdf#page=10"
   ]
  ]
 },
 "PH": {
  "station": "Manila",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=98425",
  "months": [
   26.9,
   27.4,
   28.6,
   30.1,
   30.3,
   29.6,
   28.5,
   28.3,
   28.4,
   28.5,
   28.2,
   27.4
  ],
  "rows": [
   [
    "Operating instruction",
    "24",
    "DPWH · special order 140, 2021",
    "Thermostat instruction under the Government Energy Management Program.",
    "https://dpwh.gov.ph/dpwh/sites/default/files/issuances/SO_140_s2021.pdf#page=5"
   ],
   [
    "Measured",
    "23.7",
    "Andamon · 2004",
    "Mean air temperature across the Manila offices surveyed.",
    "https://anzasca.net/wp-content/uploads/2014/08/ANZAScA2004_Andamon.pdf#page=1"
   ]
  ]
 },
 "VN": {
  "station": "Huế",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=48852",
  "months": [
   19.7,
   21,
   23.5,
   26,
   28.3,
   29.4,
   28.8,
   28.5,
   27.2,
   25.5,
   23.8,
   20.6
  ],
  "rows": [
   [
    "Operating instruction",
    "≥26",
    "Chỉ thị 20/CT-TTg · 2023",
    "Cooling mode setting in the electricity-saving directive.",
    "https://app.vass.gov.vn/noidung/vanban/Lists/VanBanPhapLuat/Attachments/413/CT-20-2023.pdf#page=3"
   ]
  ]
 },
 "CN": {
  "station": "Beijing",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=54511",
  "months": [
   -2.8,
   0.6,
   7.5,
   15.1,
   21.3,
   25.3,
   27.2,
   26,
   21.2,
   13.8,
   5.2,
   -1
  ],
  "rows": [
   [
    "Operating rule",
    "≥26",
    "NDRC · public buildings, §46",
    "Summer setting for public buildings under the 2007 policy, subject to exceptions.",
    "https://zfxxgk.ndrc.gov.cn/web/iteminfo.jsp?id=19472"
   ]
  ]
 },
 "JP": {
  "station": "Tokyo",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/climatview/graph_mkhtml_nrm.php?m=1&n=47662",
  "months": [
   5.4,
   6.1,
   9.4,
   14.3,
   18.8,
   21.9,
   25.7,
   26.9,
   23.3,
   18,
   12.5,
   7.7
  ],
  "rows": [
   [
    "Room target",
    "28",
    "Environment Ministry · Cool Biz",
    "Suggested room temperature during cooling. The thermostat may need a different setting.",
    "https://ondankataisaku.env.go.jp/decokatsu/coolbiz/archives/2017/sp/article/action_detail_004.html"
   ]
  ]
 },
 "KR": {
  "station": "Seoul",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=47108",
  "months": [
   -1.9,
   0.7,
   6.1,
   12.6,
   18.3,
   22.7,
   25.3,
   26.1,
   21.7,
   15.1,
   7.5,
   0.2
  ],
  "rows": [
   [
    "Operating rule",
    "≥26",
    "Public institutions · art. 14",
    "Average indoor temperature during cooling. Specified facilities can adopt exceptions.",
    "https://www.law.go.kr/admRulLsInfoP.do?admRulId=38850&efYd=0"
   ],
   [
    "Productivity model",
    "25.15",
    "Applied Energy · 2020",
    "The authors estimated the setting that maximised labour productivity. They used a different criterion from thermal neutrality.",
    "https://www.sciencedirect.com/science/article/pii/S0306261920309417"
   ]
  ]
 },
 "AU": {
  "station": "Melbourne Airport",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=94866",
  "months": [
   20.2,
   20.2,
   18.3,
   15.1,
   12.3,
   10.1,
   9.5,
   10.2,
   12,
   14,
   16.3,
   18.2
  ],
  "rows": [
   [
    "Advice",
    "23–26",
    "Victoria · household energy guide",
    "Residential advice issued by the state of Victoria.",
    "https://www.energy.vic.gov.au/households/save-energy-and-money/top-10-energy-saving-tips/summer-energy-saving-tips"
   ]
  ]
 },
 "NZ": {
  "station": "Auckland Airport",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/climatview/graph_mkhtml_nrm.php?e=6&k=0&m=2&n=93110&r=0&s=1&y=2025",
  "months": [
   19.8,
   20.3,
   18.8,
   16.6,
   14.2,
   12,
   11.1,
   11.7,
   13.1,
   14.5,
   16.1,
   18.3
  ],
  "rows": [
   [
    "Advice",
    "24–25",
    "MBIE · household guidance",
    "The guide gives 24 or 25 °C as examples of higher cooling settings.",
    "https://www.building.govt.nz/assets/Uploads/getting-started/building-for-climate-change/higher-temperature-resilient-home-a3.pdf#page=2"
   ]
  ]
 },
 "BF": {
  "station": "Ouagadougou",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=65503",
  "months": [
   25,
   28.1,
   31.9,
   33.5,
   32.3,
   30.1,
   27.7,
   26.7,
   27.5,
   29.4,
   28.3,
   25.7
  ],
  "rows": [
   [
    "Neutral",
    "26–30.3",
    "Bouda et al. · 2026",
    "Seasonal estimates in eight mixed-mode offices in Ouagadougou.",
    "https://www.sciencedirect.com/science/article/abs/pii/S0378778825015117"
   ]
  ]
 },
 "MX": {
  "station": "Mérida Airport",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=76644",
  "months": [
   23.6,
   24.9,
   26.4,
   28.7,
   29.5,
   28.5,
   28.4,
   28.3,
   27.9,
   26.9,
   25,
   24.1
  ],
  "rows": [
   [
    "Advice",
    "≈24",
    "Mérida · household guide",
    "Municipal advice for hot weather in Mérida.",
    "https://www.merida.gob.mx/sustentable/contenidos/doc/guia-EficienciaEnergeticaHogares.pdf#page=10"
   ]
  ]
 },
 "IT": {
  "station": "Rome Ciampino",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/climatview/graph_mkhtml_nrm.php?e=6&k=0&m=1&n=16239&r=1&s=3&y=2022",
  "months": [
   7.7,
   8.3,
   10.9,
   13.8,
   18,
   22.4,
   25.2,
   25.6,
   21.3,
   17.2,
   12.6,
   8.7
  ],
  "rows": [
   [
    "Operating rule",
    "≥26",
    "DPR 74/2013 · art. 3",
    "Nominal minimum for weighted mean air temperature across cooled rooms. A 2 °C tolerance permits 24 °C.",
    "https://def.giustiziatributaria.gov.it/DocTribFrontend/executePrintArticolo.do?articolo=Articolo+3&codiceOrdinamento=200000300000000&id=%7B14C70864-1F1A-43A1-B2C7-639DC4B19444%7D#page=1"
   ]
  ]
 },
 "PT": {
  "station": "Lisbon Geofísico",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=08535",
  "months": [
   11.6,
   12.3,
   14.5,
   15.8,
   18.3,
   20.9,
   22.6,
   23.2,
   21.5,
   18.6,
   14.7,
   12.4
  ],
  "rows": [
   [
    "Measured",
    "26.3",
    "Stoops · 2000, table 1",
    "Summer mean in the offices surveyed.",
    "https://www.aceee.org/wp-content/uploads/proceedings-1980-2020/2000/SS00_Panel3_Paper26.pdf"
   ],
   [
    "Neutral",
    "25.4",
    "Stoops · 2000, table 4",
    "Summer temperature estimated to feel neither warm nor cool in the same sample.",
    "https://www.aceee.org/wp-content/uploads/proceedings-1980-2020/2000/SS00_Panel3_Paper26.pdf"
   ],
   [
    "Operating rule",
    "≥25",
    "Plano de Poupança de Energia · 2022–23",
    "Summer minimum for cooling equipment in the energy-saving plan.",
    "https://files.dre.pt/1s/2022/09/18700/0000600034.pdf#page=19"
   ]
  ]
 },
 "LK": {
  "station": "Colombo",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=43466",
  "months": [
   27.2,
   27.6,
   28.4,
   28.6,
   28.9,
   28.3,
   28.1,
   28.1,
   27.9,
   27.5,
   27.3,
   27.2
  ],
  "rows": [
   [
    "Design",
    "23.5–26.5",
    "Sri Lanka Sustainable Energy Authority",
    "Residential cooling design condition of 25 ± 1.5 °C dry bulb at 55 ± 5% relative humidity.",
    "https://energy.gov.lk/images/energy-management/residential-building-code.pdf#page=18"
   ]
  ]
 },
 "ZA": {
  "station": "Johannesburg International",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=68368",
  "months": [
   19.7,
   19.8,
   18.3,
   16.1,
   13.4,
   10.7,
   10.3,
   13,
   16.7,
   18,
   18.7,
   19.5
  ],
  "rows": [
   [
    "Advice",
    "23",
    "Eskom · electricity guide",
    "The utility suggests this average summer AC setting.",
    "https://www.eskom.co.za/wp-content/uploads/2021/04/20190927-Use-electricity-smartly-It-can-be-this-easy-for-households-to.pdf#page=1"
   ]
  ]
 },
 "UY": {
  "station": "Carrasco",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=86580",
  "months": [
   22.6,
   22.2,
   20.6,
   17.6,
   14.2,
   11.2,
   10.4,
   11.9,
   13.3,
   15.9,
   18.5,
   21
  ],
  "rows": [
   [
    "Advice",
    "25",
    "MIEM · energy label guide",
    "Recommended summer setting for household air conditioning.",
    "https://www.eficienciaenergetica.gub.uy/documents/20182/56459/folleto_etiquetado.pdf/cffc776c-d484-42ff-8eb9-13d3c059c6da#page=6"
   ]
  ]
 },
 "PE": {
  "station": "Lima Callao",
  "weather": "https://ds.data.jma.go.jp/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=84628",
  "months": [
   22.8,
   23.6,
   23.1,
   21.1,
   19.2,
   17.9,
   17.3,
   16.5,
   16.7,
   17.6,
   19,
   20.8
  ],
  "rows": [
   [
    "Advice",
    "24–26",
    "Osinergmin · energy advice",
    "Suggested settings for adequately insulated spaces.",
    "https://www.gob.pe/institucion/osinergmin/noticias/1337903-osinergmin-promueve-el-uso-eficiente-de-la-energia-ante-el-inicio-de-ola-de-calor"
   ]
  ]
 },
 "AT": {
  "station": "Vienna Hohe Warte",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=11035",
  "months": [
   0.8,
   2.3,
   6.1,
   11.3,
   15.8,
   19.6,
   21.4,
   20.9,
   15.7,
   10.5,
   5.8,
   1.5
  ],
  "rows": [
   [
    "Workplace limit",
    "19–25",
    "Arbeitsinspektion · AStV §28",
    "Air temperature for light physical work. Additional provisions apply in hot weather.",
    "https://www.arbeitsinspektion.gv.at/arbeitsschutz/arbeitsstaette_baustelle/arbeitsstaetten/komm_arbeitsstaette_verordnung.html"
   ]
  ]
 },
 "FI": {
  "station": "Helsinki Kaisaniemi",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/climatview/graph_mkhtml_nrm.php?e=6&k=0&m=12&n=02978&r=0&s=1&y=2020",
  "months": [
   -3.5,
   -3.5,
   -0.5,
   5,
   11.1,
   15.3,
   18.4,
   17.2,
   12.9,
   7.1,
   3.3,
   0.1
  ],
  "rows": [
   [
    "Design",
    "20–27",
    "Decree 1009/2017 · §4",
    "Design range for room temperature outside the heating season.",
    "https://www.finlex.fi/fi/lainsaadanto/2017/1009"
   ]
  ]
 },
 "HK": {
  "station": "Kowloon",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/climatview/graph_mkhtml_nrm.php?m=1&n=45004",
  "months": [
   16.1,
   16.8,
   19.1,
   22.7,
   26,
   28,
   28.6,
   28.4,
   27.6,
   25.3,
   21.9,
   17.8
  ],
  "rows": [
   [
    "Room target",
    "25.5",
    "EMSD · government premises",
    "Summer indoor target adopted for government premises in October 2004.",
    "https://www.emsd.gov.hk/filemanager/conferencepaper/en/upload/22/HKIE_Environment_Annual_Seminar_Paper_25.5_deg_C_and_Human_Comfort.pdf#page=5"
   ]
  ]
 },
 "MO": {
  "station": "Taipa Grande",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/climatview/graph_mkhtml_nrm.php?e=7&k=0&m=9&n=45011&r=1&s=1&y=2026",
  "months": [
   15.2,
   15.8,
   18.5,
   22.2,
   25.7,
   27.8,
   28.4,
   28.3,
   27.5,
   25.2,
   21.3,
   17
  ],
  "rows": [
   [
    "Reported setting",
    "21.6",
    "Macao · 2013 energy survey",
    "Mean restaurant setting.",
    "https://www.fpace.gov.mo/energytopics/ener_ee/ener_ee2013.pdf#page=4"
   ],
   [
    "Reported setting",
    "24.2",
    "Macao · 2013 energy survey",
    "Mean hotel setting.",
    "https://www.fpace.gov.mo/energytopics/ener_ee/ener_ee2013.pdf#page=4"
   ],
   [
    "Reported setting",
    "24.1",
    "Macao · 2013 energy survey",
    "Mean household setting.",
    "https://www.fpace.gov.mo/energytopics/ener_ee/ener_ee2013.pdf#page=4"
   ],
   [
    "Reported setting",
    "23.3",
    "Macao · 2013 energy survey",
    "Mean retail setting.",
    "https://www.fpace.gov.mo/energytopics/ener_ee/ener_ee2013.pdf#page=4"
   ],
   [
    "Reported setting",
    "24",
    "Macao · 2013 energy survey",
    "Mean non-government office setting.",
    "https://www.fpace.gov.mo/energytopics/ener_ee/ener_ee2013.pdf#page=4"
   ]
  ]
 },
 "CY": {
  "station": "Larnaca Airport",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=17609",
  "months": [
   12.1,
   12.4,
   14.5,
   17.7,
   21.9,
   25.6,
   27.9,
   28.4,
   26.1,
   22.7,
   17.9,
   13.9
  ],
  "rows": [
   [
    "Advice",
    "25–26",
    "Cyprus Energy Service",
    "Workplace thermostat advice for summer. The guide also suggests trying higher settings.",
    "https://www.energy.gov.cy/gr/%CF%84%CE%BF%CE%BC%CE%B5%CE%AF%CF%82-%CF%80%CE%BF%CE%BB%CE%B9%CF%84%CE%B9%CE%BA%CE%AE%CF%82/%CE%B5%CE%BD%CE%B5%CF%81%CE%B3%CE%B5%CE%B9%CE%B1%CE%BA%CF%8C-%CE%BA%CE%AD%CE%BD%CF%84%CF%81%CE%BF-%CE%B2%CE%B1%CF%83%CE%B9%CE%BB%CE%B9%CE%BA%CE%BF%CF%8D/en/sections/104/257/gr/%CE%B5%CE%BD%CE%B7%CE%BC%CE%AD%CF%81%CF%89%CF%83%CE%B7/gr/%CE%B5%CE%BD%CE%B7%CE%BC%CE%AD%CF%81%CF%89%CF%83%CE%B7/gr/%CE%B5%CE%BD%CE%B7%CE%BC%CE%AD%CF%81%CF%89%CF%83%CE%B7/%CF%87%CF%81%CE%AE%CF%83%CE%B9%CE%BC%CE%B5%CF%82-%CF%80%CE%BB%CE%B7%CF%81%CE%BF%CF%86%CE%BF%CF%81%CE%AF%CE%B5%CF%82-%CE%B3%CE%B9%CE%B1-%CE%B5%CF%85%CF%81%CF%89%CF%80%CE%B1%CE%AF%CE%BF%CF%85%CF%82-%CF%80%CE%BF%CE%BB%CE%AF%CF%84%CE%B5%CF%82/gr/%CE%B5%CE%BD%CE%B7%CE%BC%CE%AD%CF%81%CF%89%CF%83%CE%B7/%CF%83%CF%85%CE%BC%CE%B2%CE%BF%CF%85%CE%BB%CE%AD%CF%82-%CE%B5%CE%BE%CE%BF%CE%B9%CE%BA%CE%BF%CE%BD%CF%8C%CE%BC%CE%B7%CF%83%CE%B7%CF%82/gr/%CE%B5%CE%BD%CE%B7%CE%BC%CE%AD%CF%81%CF%89%CF%83%CE%B7/%CF%83%CF%85%CE%BC%CE%B2%CE%BF%CF%85%CE%BB%CE%AD%CF%82-%CE%B5%CE%BE%CE%BF%CE%B9%CE%BA%CE%BF%CE%BD%CF%8C%CE%BC%CE%B7%CF%83%CE%B7%CF%82/%CE%BC%CE%AC%CE%B8%CE%B5%CF%84%CE%B5-%CF%80%CF%8E%CF%82-%CE%BC%CE%B5-%CF%80%CE%BF%CE%BB%CF%8D-%CE%B1%CF%80%CE%BB%CE%AC-%CE%BC%CE%AD%CF%84%CF%81%CE%B1-%CE%B8%CE%B1-%CE%B5%CE%BE%CE%BF%CE%B9%CE%BA%CE%BF%CE%BD%CE%BF%CE%BC%CE%AE%CF%83%CE%B5%CF%84%CE%B5-10-15-%CE%B5%CE%BD%CE%AD%CF%81%CE%B3%CE%B5%CE%B9%CE%B1-%CF%83%CF%84%CE%BF%CE%BD-%CF%87%CF%8E%CF%81%CE%BF-%CE%B5%CF%81%CE%B3%CE%B1%CF%83%CE%AF%CE%B1%CF%82"
   ]
  ]
 },
 "NP": {
  "station": "Kathmandu Airport",
  "weather": "https://ds.data.jma.go.jp/gmd/tcc/tcc/products/climate/normal/parts/NrmMonth_e.php?stn=44454",
  "months": [
   10.8,
   13.6,
   17.2,
   20.5,
   22.6,
   24.2,
   24.3,
   24.4,
   23.4,
   20.3,
   15.9,
   11.9
  ],
  "rows": [
   [
    "Measured",
    "24.5",
    "Journal of the Institute of Engineering · fig. 5",
    "Summer mean air temperature on the ground floor of traditional Kathmandu homes.",
    "https://www.nepjol.info/index.php/JIE/article/view/10898/8872#page=6"
   ],
   [
    "Measured",
    "26",
    "Journal of the Institute of Engineering · fig. 5",
    "Summer mean in the attics of the same housing type.",
    "https://www.nepjol.info/index.php/JIE/article/view/10898/8872#page=6"
   ]
  ]
 }
};
const names = new Intl.DisplayNames(['en'],{type:'region'});
const label = k => ({HK:'Hong Kong, China',MO:'Macao, China',TR:'Türkiye'}[k] || names.of(k));
const pick = id => document.getElementById('cool-'+id);
const a=pick('a'), b=pick('b'), time=pick('time');
const months='January February March April May June July August September October November December'.split(' ');
months.forEach((m,i)=>time.add(new Option(m,i)));
const keys=Object.keys(data).sort((x,y)=>label(x).localeCompare(label(y),'en'));
for(const k of keys) for(const select of [a,b]) select.add(new Option(label(k),k));
a.value='FR';
b.value='GR';
const link=(url,src)=>'<a target="_blank" rel="noopener" href="'+url+'">'+src+'</a>';
function draw(){
 const selected=[a.value,b.value];
 const outdoor = selected.map(k=>{
   const d=data[k], i=+time.value;
   const val=i<0?Math.max(...d.months):d.months[i];
   const when=i<0?months.filter((m,j)=>d.months[j]===val).join(' / '):months[i];
   return ['Outdoor mean',val.toFixed(1),'JMA · '+d.station,when+' · 1991–2020',d.weather];
 });
 const low=Math.min(12,4*Math.floor(Math.min(...outdoor.map(r=>+r[1]))/4));
 const pos=n=>100*(n-low)/(40-low)+'%';
 let axis='';
 for(let i=low;i<=40;i+=4)axis+='<span style="left:'+pos(i)+'">'+i+'</span>';
 function row([kind,value,source,note,url],outside=false){
   const [start,end]=value.match(/-?\d+(?:\.\d+)?/g).map(Number);
   const symbol=end?'band':/^[≥>]/.test(value)?'rightward':value.startsWith('≤')?'leftward':'dot';
   return '<div class="cool-row'+(outside?' cool-out':'')+'"><div class="cool-num"><span>'+kind+'</span><strong>'+value.replace('-', '−')+' °C</strong></div>'+
     '<div class="cool-track" aria-hidden="true"><i class="'+symbol+'" style="left:'+pos(start)+';width:'+(end?pos(low+end-start):'0')+'"></i></div>'+
     '<p>'+note+' '+link(url,source)+'</p></div>';
 }
 document.querySelector('.cool-pair').innerHTML=selected.map((k,i)=>
  '<div class="cool-profile"><h3>'+label(k)+'</h3><div class="cool-axis" aria-hidden="true">'+axis+'</div>'+
  row(outdoor[i],true)+data[k].rows.map(r=>row(r)).join('')+'</div>').join('');
}
for(const select of [a,b,time])select.addEventListener('change',draw);
draw();
pick('ui').hidden=false;
})();
