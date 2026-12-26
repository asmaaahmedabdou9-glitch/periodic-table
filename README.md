# Element Museum — English / Arabic Periodic Table

An interactive, browser-based periodic table for exploring the 118 chemical elements in English and Arabic.

[![HTML5](https://img.shields.io/badge/HTML5-static-orange?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-inline-blue?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-yellow?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Browser smoke tests](https://github.com/asmaaahmedabdou9-glitch/periodic-table/actions/workflows/browser-smoke.yml/badge.svg)](https://github.com/asmaaahmedabdou9-glitch/periodic-table/actions/workflows/browser-smoke.yml)

## نبذة بالعربية

**متحف العناصر** هو جدول دوري تفاعلي باللغة العربية والإنجليزية. يتيح استكشاف العناصر الـ118، والبحث بالاسم أو الرمز أو العدد الذري، ومشاهدة بعض الخصائص، وتجربة نموذج مبسط للذرة واختبار قصير. يعمل مباشرة في المتصفح دون قاعدة بيانات أو تسجيل دخول.

## Live demo

**Live demo URL: pending confirmation.** Please share the public website URL so it can be added here. The repository's README currently contains only a generic GitHub Pages setup example, and I could not confirm the project's deployed address.

## Screenshots

Screenshots have not been added yet. **Please upload screenshots** of:
- The periodic table on a laptop.
- An element details page.
- The Arabic (right-to-left) interface.
- The atom builder or quiz, if you would like those shown.

No screenshot links are included until you provide the images.

## Features

- Displays all 118 elements in the periodic-table layout.
- English and Arabic interface, including right-to-left direction for Arabic.
- Search by element name, symbol, or atomic number.
- Temperature slider to explore the displayed physical state.
- Element detail pages with ten tabs: Overview, Images, Atom, Properties, Uses, Industry, History, Facts, Safety, and Learn more.
- Previous/next element navigation.
- Simplified atom visualization; it can be rotated with pointer gestures or keyboard arrow keys.
- Atom builder controls for protons, neutrons, and electrons, with mass-number arithmetic.
- Multiple-choice quiz with Easy (1–20), Medium (1–54), and Hard (all 118) levels.
- Dark theme toggle and support for the operating system's dark-mode preference.
- Presentation mode and a Fit Table control.
- Local abstract SVG artwork for elements; these illustrations are not photographs of physical samples.

## Who is it for?

- Students exploring element names, symbols, categories, and selected properties.
- Teachers who want a bilingual visual aid for classroom discussion.
- Learners who want to practice element symbols and atomic numbers with a short quiz.

The site is an educational aid, not a substitute for a teacher, textbook, or authoritative scientific reference.

## Technologies

- **HTML5** — page structure.
- **CSS3** — inline styles, responsive layout, color themes, and reduced-motion rules.
- **Vanilla JavaScript** — interface behavior and rendering; no application framework.
- **Static JavaScript data** — element information is loaded from `data.js`.
- **SVG** — local abstract educational artwork in `assets/element-art/`.
- **Google Fonts** — Baloo Bhaijaan 2 and IBM Plex Sans Arabic are referenced by the page.

There is no package manifest, build step, database, or login system in the repository. The page does request its fonts from Google Fonts; therefore, those fonts may require an internet connection.

## Project structure

```text
periodic-table/
├── index.html                    # App shell, inline CSS, and JavaScript
├── data.js                       # Element dataset and bilingual detail text
├── assets/
│   └── element-art/              # Local SVG illustrations
├── images/
│   └── credits.json              # Artwork credits, license notes, captions, and alt text
├── docs/
│   └── phase-1-audit.md          # Repository audit notes
├── tests/
│   └── browser-smoke.mjs          # Playwright Chromium smoke tests
├── .github/
│   └── workflows/
│       └── browser-smoke.yml      # GitHub Actions browser-test workflow
└── README.md
```

## Run locally

The project is static. You do not need to install app dependencies or build the site.

1. Install Python 3 if it is not already available.
2. Clone the repository and enter its folder:

   ```bash
   git clone https://github.com/asmaaahmedabdou9-glitch/periodic-table.git
   cd periodic-table
   ```

3. Start a local static web server:

   ```bash
   python -m http.server 8000
   ```

   On some systems, use `python3 -m http.server 8000`.

4. Open [http://localhost:8000](http://localhost:8000) in your browser.

## Data sources, artwork credits, and licenses

### Element data

- [Bowserinator / Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON) — the repository README identifies this as the source for element data, under **Creative Commons Attribution-ShareAlike 3.0 (CC BY-SA 3.0)**. The project's data is modified, including Arabic names and additional text.
- [mendeleev](https://github.com/lmmentel/mendeleev) — used as a comparison source for selected melting-point, boiling-point, and density values.

The application also links to [PubChem](https://pubchem.ncbi.nlm.nih.gov/), [NIST](https://www.nist.gov/), and [IUPAC](https://iupac.org/what-we-do/periodic-table-of-elements/) from element pages as references. Those links should not be interpreted as proof that every displayed value has been verified directly against those sources.

### Artwork

The current gallery art is project-generated abstract educational SVG artwork, stored locally under `assets/element-art/`. It is not photography or a depiction of physical samples. The project records the creator as “Project-generated artwork for this repository” and states that **no third-party license is asserted** for these illustrations. Artwork metadata, captions, alt text, and license notes are recorded in `images/credits.json`.

No Wikimedia Commons photographs are currently claimed in this README.

## Accessibility

The code includes several accessibility-oriented features:

- English/Arabic language and page direction are set on the document.
- Element tiles are buttons with accessible names; arrow keys move through the table grid.
- Detail tabs use tab and tab-panel roles, with selected-state attributes.
- The atom model can receive keyboard focus and supports arrow-key rotation.
- Buttons and inputs have touch-friendly minimum sizing in the CSS.
- Visible focus outlines are provided.
- The CSS honors `prefers-reduced-motion`.

**Accessibility has not been formally certified.** Screen-reader behavior, keyboard-only use across every view, and contrast should be reviewed manually with assistive technology.

## Known limitations and verification status

- **Teacher review is still needed.** Element descriptions and educational text are identified in the app as drafts for teacher review; this README does not claim the content has been reviewed by a chemistry teacher.
- The README and app notes say the source data has not yet been checked directly against the linked references. Some values are marked as predicted or unconfirmed in the dataset.
- The atom display is a simplified shell model, not a scale-accurate or quantum-mechanical simulation. The atom-builder text also notes that not every proton/neutron/electron combination exists in nature.
- The gallery uses abstract illustrations, not physical-element photographs.
- Google Fonts are loaded externally; the page may display fallback fonts if the font service is unavailable.
- Browser smoke tests are automated checks, not a complete manual test of all features, devices, browsers, or assistive technologies.

## Future plans

These are possible next steps, not completed features:

- Add the confirmed live-demo URL and presentation screenshots.
- Review educational descriptions and scientific values with a qualified teacher and authoritative references.
- If desired, add selected Wikimedia Commons photos after checking the individual file page, author, and license.
- Expand manual accessibility testing in English and Arabic, including screen readers.
- Continue improving phone and laptop layout based on real-device testing.

## Author

**Asmaa**

---

If you spot an error or have a suggestion, please open an issue or submit a pull request.
