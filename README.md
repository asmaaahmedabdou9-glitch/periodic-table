# Element Museum — English / Arabic Periodic Table

An interactive, static learning website for exploring all 118 chemical elements in English and Arabic.

[![HTML5](https://img.shields.io/badge/HTML5-static-orange?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-inline-blue?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-yellow?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Browser smoke tests](https://github.com/asmaaahmedabdou9-glitch/periodic-table/actions/workflows/browser-smoke.yml/badge.svg)](https://github.com/asmaaahmedabdou9-glitch/periodic-table/actions/workflows/browser-smoke.yml)

## About | نبذة

**English:** Element Museum is a bilingual periodic table for students and teachers. Explore element names, symbols, selected properties, a simplified atom model, and a short quiz. It runs directly in a browser without a database, account, or application build step.

**العربية:** **متحف العناصر** جدول دوري تفاعلي ثنائي اللغة للطلاب والمعلمين. يتيح استكشاف أسماء العناصر ورموزها وبعض خصائصها، وتجربة نموذج مبسط للذرة واختبار قصير. يعمل مباشرةً في المتصفح دون قاعدة بيانات أو تسجيل دخول أو خطوات بناء.

## Live demo

[**Open the GitHub Pages demo**](https://asmaaahmedabdou9-glitch.github.io/periodic-table/)

> GitHub Pages is enabled for this repository. I could not independently verify the deployed page's availability during this README update; if the link does not open, confirm the published URL under the repository's Pages settings.

## Features

- Periodic table containing all 118 elements.
- English and Arabic interface with right-to-left layout for Arabic.
- Search by element name, symbol, or atomic number.
- Temperature slider for exploring displayed element states.
- Element pages with ten sections: Overview, Images, Atom, Properties, Uses, Industry, History, Facts, Safety, and Learn more.
- Previous/next element navigation.
- Simplified atom-shell visualization, rotatable using pointer input or keyboard arrows.
- Atom builder for protons, neutrons, and electrons, including mass-number arithmetic.
- Multiple-choice quiz: Easy (elements 1–20), Medium (1–54), and Hard (all 118).
- Dark theme toggle and system dark-mode preference.
- Presentation mode and “Fit table” control.
- Locally stored abstract SVG educational illustrations.

## Technologies

- **HTML5** — page structure.
- **CSS3** — inline styles, responsive layout, theme colors, and reduced-motion support.
- **Vanilla JavaScript** — rendering and interactions; no framework.
- **JavaScript data file** — element records and bilingual details in `data.js`.
- **SVG** — local artwork in `assets/element-art/`.
- **Google Fonts** — Baloo Bhaijaan 2 and IBM Plex Sans Arabic.

The project is static: no package manager, app dependencies, build pipeline, database, or login. Google Fonts are fetched externally and may fall back if unavailable.

## Run locally

1. Install Python 3.
2. Clone the repository and change into its directory:

   ```bash
   git clone https://github.com/asmaaahmedabdou9-glitch/periodic-table.git
   cd periodic-table
   ```

3. Start a local static server:

   ```bash
   python -m http.server 8000
   ```

   If needed, use `python3 -m http.server 8000`.

4. Open [http://localhost:8000](http://localhost:8000) in your browser.

## Data, image credits, and licenses

### Element data
- [Bowserinator / Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON) — identified by the project as the main element-data source, under **CC BY-SA 3.0**. The dataset is modified, including Arabic names and supplemental content.
- [mendeleev](https://github.com/lmmentel/mendeleev) — comparison source for selected melting-point, boiling-point, and density values.
- Element pages also link to [PubChem](https://pubchem.ncbi.nlm.nih.gov/), [NIST](https://www.nist.gov/), and [IUPAC](https://iupac.org/what-we-do/periodic-table-of-elements/). These links do not mean every displayed value has been directly verified against those references.

### Artwork and fonts
- The current element gallery uses project-generated abstract SVG illustrations, not photographs or images of physical samples. Attribution and metadata are recorded in `images/credits.json`; no third-party license is asserted for the project artwork.
- The page references Baloo Bhaijaan 2 and IBM Plex Sans Arabic via Google Fonts. See the respective font-family pages for their licensing details: [Baloo Bhaijaan 2](https://fonts.google.com/specimen/Baloo+Bhaijaan+2) and [IBM Plex Sans Arabic](https://fonts.google.com/specimen/IBM+Plex+Sans+Arabic).

No Wikimedia Commons photos are currently included or claimed. The repository's overall license is not stated here because no root license file was found during the audit; refer to individual data/artwork credits above.

## Known limitations

- Educational descriptions are drafts and need teacher review.
- Data is not yet comprehensively verified directly against primary references; some values are marked predicted or unconfirmed.
- The atom illustration is a simplified shell model, not a scale-accurate or quantum-mechanical simulation.
- Abstract illustrations are used instead of physical-sample photos.
- Google Fonts require an internet connection for the preferred font files.
- Automated browser smoke checks are not a full manual assessment of every browser, device, feature, or assistive technology.
- No genuine presentation screenshots are included in this README; screenshots should only be added after capture from the real site.

## Author

**Asmaa**

---

Educational use only. For scientific work, confirm information with authoritative references and a qualified teacher.
