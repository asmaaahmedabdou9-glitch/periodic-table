# Element data audit & teacher review sheet | ورقة تدقيق بيانات العناصر ومراجعة المعلم

**Status / الحالة:** Step 7 first-pass inventory. This is a review worksheet, not a certification that all 118 records have been individually checked against every external database.
**Repository file / ملف البيانات:** `data.js` (main snapshot inspected for this sheet).
**Scope / النطاق:** 118 records; identity, bilingual labels, stored atomic-weight notation, melting point (`mp`), boiling point (`bp`), density (`d`), and explicit uncertainty/alternate-value markers.

## Method / المنهج

- The dataset has 118 element records with atomic numbers in sequential order; no duplicate symbols or out-of-range group numbers were found in the structural inventory.
- The `mw` string is retained as entered in the project. Do not treat its numeric display helper `m` as the authoritative standard atomic weight for intervals or radioactive elements.
- The official CIAAW 2024 table is the primary comparison target for standard atomic weights. The CIAAW table explicitly has no standard atomic weight (dash) for a number of radioactive elements; the project's bracketed values for those records represent mass numbers of selected nuclides, not standard atomic weights.
- A spot-check against the CIAAW 2024 changes for zirconium, gadolinium, and lutetium matches the dataset notation: Zr 91.222(3), Gd 157.249(2), Lu 174.966 69(5). This spot-check does not claim a full element-by-element independent verification.
- The project’s own element-page note says melting point, boiling point and density were compared with the `mendeleev` database, but not directly checked against those references yet. NIST and PubChem are suggested cross-check destinations; coverage and reported conditions may differ.
- Missing/null values are left missing in the worksheet; they are not interpreted as zero. Values marked uncertain or alternate need a teacher to choose/annotate the preferred source and conditions.

## Inventory / ملخص الجرد الأولي

- 118 entries / ١١٨ سجلًا.
- No missing English or Arabic element names / لا توجد أسماء إنجليزية أو عربية مفقودة.
- Atomic-weight notation is populated for all entries / صيغة الكتلة الذرية موجودة لكل العناصر.
- Missing melting point: 20 records (Z=2 and Z=100–118) / درجات انصهار مفقودة.
- Missing boiling point: 19 records (Z=100–118) / درجات غليان مفقودة.
- Missing density: 19 records (Z=100–118) / كثافات مفقودة.
- Explicit uncertainty markers are present for: At (85), Fr (87), Ra (88), Pa (91), Np (93), Am (95), Cm (96), Bk (97), Cf (98), Es (99).
- Alternate values are stored for 17 elements; review them against the condition/source notes before selecting one.

## Teacher review table / جدول مراجعة المعلم

Values are copied from the current dataset snapshot, not independently validated in this table. “Review pending” means compare against an authoritative source and record conditions, citation, and the reviewer’s decision.

| Z | Symbol | English | العربية | Atomic-weight field (`mw`) | mp | bp | Density (`d`) | Review flags / ملاحظات |
|---:|:---:|---|---|---|---:|---:|---:|---|
| 1 | H | Hydrogen | هيدروجين | [1.00784, 1.00811] | 13.99 | 20.271 | 0.08988 | cross-check pending |
| 2 | He | Helium | هيليوم | 4.002602(2) | — | 4.222 | 0.1786 | mp? |
| 3 | Li | Lithium | ليثيوم | [6.938, 6.997] | 453.65 | 1603 | 0.534 | cross-check pending |
| 4 | Be | Beryllium | بيريليوم | 9.0121831(5) | 1560 | 2742 | 1.85 | cross-check pending |
| 5 | B | Boron | بورون | [10.806, 10.821] | 2349 | 4200 | 2.08 | alt values |
| 6 | C | Carbon | كربون | [12.0096, 12.0116] | 3915 | 3915 | 1.821 | alt values |
| 7 | N | Nitrogen | نيتروجين | [14.00643, 14.00728] | 63.15 | 77.355 | 1.251 | cross-check pending |
| 8 | O | Oxygen | أكسجين | [15.99903, 15.99977] | 54.36 | 90.188 | 1.429 | cross-check pending |
| 9 | F | Fluorine | فلور | 18.998403162(5) | 53.48 | 85.03 | 1.696 | cross-check pending |
| 10 | Ne | Neon | نيون | 20.1797(6) | 24.56 | 27.104 | 0.9002 | cross-check pending |
| 11 | Na | Sodium | صوديوم | 22.98976928(2) | 370.944 | 1156.09 | 0.968 | cross-check pending |
| 12 | Mg | Magnesium | مغنيسيوم | [24.304, 24.307] | 923 | 1363 | 1.738 | cross-check pending |
| 13 | Al | Aluminium | ألومنيوم | 26.9815384(3) | 933.47 | 2743 | 2.7 | cross-check pending |
| 14 | Si | Silicon | سيليكون | [28.084, 28.086] | 1687 | 3538 | 2.329 | cross-check pending |
| 15 | P | Phosphorus | فوسفور | 30.973761998(5) | 317.3 | 553.7 | 1.823 | cross-check pending |
| 16 | S | Sulfur | كبريت | [32.059, 32.076] | 388.36 | 717.8 | 2.07 | cross-check pending |
| 17 | Cl | Chlorine | كلور | [35.446, 35.457] | 171.6 | 239.11 | 3.2 | cross-check pending |
| 18 | Ar | Argon | أرغون | [39.792, 39.963] | 83.81 | 87.302 | 1.784 | cross-check pending |
| 19 | K | Potassium | بوتاسيوم | 39.0983(1) | 336.7 | 1032 | 0.862 | cross-check pending |
| 20 | Ca | Calcium | كالسيوم | 40.078(4) | 1115 | 1757 | 1.55 | cross-check pending |
| 21 | Sc | Scandium | سكانديوم | 44.955907(4) | 1814 | 3109 | 2.985 | cross-check pending |
| 22 | Ti | Titanium | تيتانيوم | 47.867(1) | 1941 | 3560 | 4.506 | cross-check pending |
| 23 | V | Vanadium | فاناديوم | 50.9415(1) | 2183 | 3680 | 6 | cross-check pending |
| 24 | Cr | Chromium | كروم | 51.9961(6) | 2180 | 2944 | 7.19 | cross-check pending |
| 25 | Mn | Manganese | منغنيز | 54.938043(2) | 1519 | 2334 | 7.21 | cross-check pending |
| 26 | Fe | Iron | حديد | 55.845(2) | 1811 | 3134 | 7.874 | cross-check pending |
| 27 | Co | Cobalt | كوبالت | 58.933194(3) | 1768 | 3200 | 8.9 | cross-check pending |
| 28 | Ni | Nickel | نيكل | 58.6934(4) | 1728 | 3003 | 8.908 | alt values |
| 29 | Cu | Copper | نحاس | 63.546(3) | 1357.77 | 2835 | 8.96 | cross-check pending |
| 30 | Zn | Zinc | خارصين | 65.38(2) | 692.68 | 1180 | 7.14 | cross-check pending |
| 31 | Ga | Gallium | غاليوم | 69.723(1) | 302.9146 | 2673 | 5.91 | alt values |
| 32 | Ge | Germanium | جرمانيوم | 72.630(8) | 1211.4 | 3106 | 5.323 | cross-check pending |
| 33 | As | Arsenic | زرنيخ | 74.921595(6) | 887 | 887 | 5.727 | cross-check pending |
| 34 | Se | Selenium | سيلينيوم | 78.971(8) | 494 | 958 | 4.81 | cross-check pending |
| 35 | Br | Bromine | بروم | [79.901, 79.907] | 265.8 | 332 | 3.1028 | cross-check pending |
| 36 | Kr | Krypton | كريبتون | 83.798(2) | 115.78 | 119.93 | 3.749 | cross-check pending |
| 37 | Rb | Rubidium | روبيديوم | 85.4678(3) | 312.45 | 961 | 1.532 | cross-check pending |
| 38 | Sr | Strontium | سترونشيوم | 87.62(1) | 1050 | 1650 | 2.64 | cross-check pending |
| 39 | Y | Yttrium | إتريوم | 88.905838(2) | 1799 | 3203 | 4.472 | alt values |
| 40 | Zr | Zirconium | زركونيوم | 91.222(3) | 2128 | 4650 | 6.52 | cross-check pending |
| 41 | Nb | Niobium | نيوبيوم | 92.90637(1) | 2750 | 5017 | 8.57 | cross-check pending |
| 42 | Mo | Molybdenum | موليبدنوم | 95.95(1) | 2896 | 4912 | 10.28 | cross-check pending |
| 43 | Tc | Technetium | تكنيشيوم | [97] | 2430 | 4538 | 11 | cross-check pending |
| 44 | Ru | Ruthenium | روثينيوم | 101.07(2) | 2607 | 4423 | 12.45 | cross-check pending |
| 45 | Rh | Rhodium | روديوم | 102.90549(2) | 2237 | 3968 | 12.41 | cross-check pending |
| 46 | Pd | Palladium | بالاديوم | 106.42(1) | 1828.05 | 3236 | 12.023 | cross-check pending |
| 47 | Ag | Silver | فضة | 107.8682(2) | 1234.93 | 2435 | 10.49 | cross-check pending |
| 48 | Cd | Cadmium | كادميوم | 112.414(4) | 594.22 | 1040 | 8.65 | cross-check pending |
| 49 | In | Indium | إنديوم | 114.818(1) | 429.7485 | 2345 | 7.31 | cross-check pending |
| 50 | Sn | Tin | قصدير | 118.710(7) | 505.08 | 2875 | 7.365 | cross-check pending |
| 51 | Sb | Antimony | أنتيمون | 121.760(1) | 903.78 | 1908 | 6.697 | alt values |
| 52 | Te | Tellurium | تيلوريوم | 127.60(3) | 722.66 | 1261 | 6.24 | cross-check pending |
| 53 | I | Iodine | يود | 126.90447(3) | 386.85 | 457.4 | 4.933 | cross-check pending |
| 54 | Xe | Xenon | زينون | 131.293(6) | 161.4 | 165.051 | 5.894 | cross-check pending |
| 55 | Cs | Cesium | سيزيوم | 132.90545196(6) | 301.7 | 944 | 1.93 | cross-check pending |
| 56 | Ba | Barium | باريوم | 137.327(7) | 1000 | 2118 | 3.51 | cross-check pending |
| 57 | La | Lanthanum | لانثانوم | 138.90547(7) | 1193 | 3737 | 6.162 | cross-check pending |
| 58 | Ce | Cerium | سيريوم | 140.116(1) | 1068 | 3716 | 6.77 | cross-check pending |
| 59 | Pr | Praseodymium | براسيوديميوم | 140.90766(1) | 1208 | 3403 | 6.77 | alt values |
| 60 | Nd | Neodymium | نيوديميوم | 144.242(3) | 1297 | 3347 | 7.01 | cross-check pending |
| 61 | Pm | Promethium | بروميثيوم | [145] | 1315 | 3273 | 7.26 | cross-check pending |
| 62 | Sm | Samarium | ساماريوم | 150.36(2) | 1345 | 2173 | 7.52 | alt values |
| 63 | Eu | Europium | يوروبيوم | 151.964(1) | 1099 | 1802 | 5.264 | cross-check pending |
| 64 | Gd | Gadolinium | غادولينيوم | 157.249(2) | 1585 | 3273 | 7.9 | alt values |
| 65 | Tb | Terbium | تيربيوم | 158.925354(7) | 1629 | 3396 | 8.23 | alt values |
| 66 | Dy | Dysprosium | ديسبروسيوم | 162.500(1) | 1680 | 2840 | 8.54 | cross-check pending |
| 67 | Ho | Holmium | هولميوم | 164.930329(5) | 1734 | 2873 | 8.79 | alt values |
| 68 | Er | Erbium | إربيوم | 167.259(3) | 1802 | 3141 | 9.066 | cross-check pending |
| 69 | Tm | Thulium | ثوليوم | 168.934219(5) | 1818 | 2223 | 9.32 | cross-check pending |
| 70 | Yb | Ytterbium | إتيربيوم | 173.045(10) | 1097 | 1469 | 6.9 | cross-check pending |
| 71 | Lu | Lutetium | لوتيتيوم | 174.96669(5) | 1925 | 3675 | 9.841 | cross-check pending |
| 72 | Hf | Hafnium | هافنيوم | 178.486(6) | 2506 | 4876 | 13.31 | cross-check pending |
| 73 | Ta | Tantalum | تانتالوم | 180.94788(2) | 3290 | 5731 | 16.69 | cross-check pending |
| 74 | W | Tungsten | تنغستن | 183.84(1) | 3695 | 6203 | 19.25 | alt values |
| 75 | Re | Rhenium | رينيوم | 186.207(1) | 3459 | 5869 | 21.02 | cross-check pending |
| 76 | Os | Osmium | أوزميوم | 190.23(3) | 3306 | 5285 | 22.59 | cross-check pending |
| 77 | Ir | Iridium | إيريديوم | 192.217(2) | 2719 | 4403 | 22.56 | alt values |
| 78 | Pt | Platinum | بلاتين | 195.084(9) | 2041.4 | 4098 | 21.45 | cross-check pending |
| 79 | Au | Gold | ذهب | 196.966570(4) | 1337.33 | 3243 | 19.3 | alt values |
| 80 | Hg | Mercury | زئبق | 200.592(3) | 234.321 | 629.88 | 13.534 | cross-check pending |
| 81 | Tl | Thallium | ثاليوم | [204.382, 204.385] | 577 | 1746 | 11.85 | cross-check pending |
| 82 | Pb | Lead | رصاص | [206.14, 207.94] | 600.61 | 2022 | 11.34 | cross-check pending |
| 83 | Bi | Bismuth | بزموت | 208.98040(1) | 544.7 | 1837 | 9.78 | cross-check pending |
| 84 | Po | Polonium | بولونيوم | [209] | 527 | 1235 | 9.196 | CIAAW standard weight absent; mass number label |
| 85 | At | Astatine | أستاتين | [210] | 575 | 610 | 6.35 | uncertain: bp,d; alt values; CIAAW standard weight absent; mass number label |
| 86 | Rn | Radon | رادون | [222] | 202 | 211.5 | 9.73 | CIAAW standard weight absent; mass number label |
| 87 | Fr | Francium | فرانسيوم | [223] | 300 | 950 | 1.87 | uncertain: bp; CIAAW standard weight absent; mass number label |
| 88 | Ra | Radium | راديوم | [226] | 1233 | 2010 | 5.5 | uncertain: bp; alt values; CIAAW standard weight absent; mass number label |
| 89 | Ac | Actinium | أكتينيوم | [227] | 1500 | 3500 | 10 | alt values; CIAAW standard weight absent; mass number label |
| 90 | Th | Thorium | ثوريوم | 232.0377(4) | 2023 | 5061 | 11.724 | CIAAW standard weight absent; mass number label |
| 91 | Pa | Protactinium | بروتكتينيوم | 231.03588(1) | 1841 | 4300 | 15.37 | uncertain: bp; CIAAW standard weight absent; mass number label |
| 92 | U | Uranium | يورانيوم | 238.02891(3) | 1405.3 | 4404 | 19.1 | CIAAW standard weight absent; mass number label |
| 93 | Np | Neptunium | نبتونيوم | [237] | 912 | 4447 | 20.45 | uncertain: bp; CIAAW standard weight absent; mass number label |
| 94 | Pu | Plutonium | بلوتونيوم | [244] | 912.5 | 3505 | 19.816 | CIAAW standard weight absent; mass number label |
| 95 | Am | Americium | أمريسيوم | [243] | 1449 | 2880 | 12 | uncertain: bp; CIAAW standard weight absent; mass number label |
| 96 | Cm | Curium | كوريوم | [247] | 1613 | 3383 | 13.51 | uncertain: bp; CIAAW standard weight absent; mass number label |
| 97 | Bk | Berkelium | بركيليوم | [247] | 1259 | 2900 | 14.78 | uncertain: bp; CIAAW standard weight absent; mass number label |
| 98 | Cf | Californium | كاليفورنيوم | [251] | 1173 | 1743 | 15.1 | uncertain: bp; CIAAW standard weight absent; mass number label |
| 99 | Es | Einsteinium | أينشتاينيوم | [252] | 1133 | 1269 | 8.84 | uncertain: bp; CIAAW standard weight absent; mass number label |
| 100 | Fm | Fermium | فيرميوم | [257] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 101 | Md | Mendelevium | مندليفيوم | [258] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 102 | No | Nobelium | نوبليوم | [259] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 103 | Lr | Lawrencium | لورنسيوم | [262] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 104 | Rf | Rutherfordium | رذرفورديوم | [267] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 105 | Db | Dubnium | دوبنيوم | [270] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 106 | Sg | Seaborgium | سيبورغيوم | [269] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 107 | Bh | Bohrium | بوريوم | [270] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 108 | Hs | Hassium | هاسيوم | [270] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 109 | Mt | Meitnerium | مايتنريوم | [278] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 110 | Ds | Darmstadtium | دارمشتاتيوم | [281] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 111 | Rg | Roentgenium | رونتجينيوم | [281] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 112 | Cn | Copernicium | كوبرنيسيوم | [285] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 113 | Nh | Nihonium | نيهونيوم | [286] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 114 | Fl | Flerovium | فليروفيوم | [289] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 115 | Mc | Moscovium | موسكوفيوم | [289] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 116 | Lv | Livermorium | ليفرموريوم | [293] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 117 | Ts | Tennessine | تينيسين | [293] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |
| 118 | Og | Oganesson | أوغانيسون | [294] | — | — | — | mp?; bp?; ρ?; CIAAW standard weight absent; mass number label |

## Suggested review checklist / قائمة المراجعة المقترحة

For each reviewed record, mark the following:

- [ ] Identity and spelling: English name, Arabic name, symbol, atomic number.
- [ ] Atomic-weight notation: CIAAW standard atomic weight interval/uncertainty, or bracketed nuclide mass number where no standard atomic weight is assigned.
- [ ] Physical properties: source, temperature/pressure/phase context, units, and any alternative values.
- [ ] Classification and electron configuration: compare with IUPAC/PubChem and flag convention-dependent group-3 or predicted superheavy-element entries.
- [ ] Element-page prose: review safety and educational wording separately; do not assume this data table validates prose.
- [ ] Citation: write down exact source URL and access date; leave unresolved values visibly unknown rather than guessing.

## Primary references / المراجع الأساسية

- [CIAAW — Standard Atomic Weights 2024](https://www.ciaaw.org/atomic-weights.htm) — primary reference for standard atomic weights and their intervals/uncertainties.
- [IUPAC — Periodic Table of Elements](https://iupac.org/what-we-do/periodic-table-of-elements/) — periodic-table conventions and abridged weight reference (page notes its 2022 release).
- [NIST Chemistry WebBook, SRD 69](https://webbook.nist.gov/chemistry/) — evaluated/compiled thermochemical and thermophysical data; element-specific coverage varies.
- [NIST Atomic Weights and Isotopic Compositions](https://physics.nist.gov/cgi-bin/Compositions/stand_alone.pl) — isotope composition and atomic-weight reference; link by element symbol in the website.
- [PubChem Periodic Table](https://pubchem.ncbi.nlm.nih.gov/periodic-table/) and [PubChem Element page documentation](https://pubchem.ncbi.nlm.nih.gov/docs/periodic-table-element-pages) — aggregated element properties with source attribution on individual pages.
- [mendeleev database](https://github.com/lmmentel/mendeleev) — comparison source named by the project for selected melting/boiling/density values.

## Review outcome / نتيجة المراجعة

**No broad data rewrite is proposed in this step.** This worksheet makes review status and omissions explicit while preserving the static app’s data. After a teacher confirms corrections and source/conditions, changes can be applied to `data.js` in a separate focused PR.
