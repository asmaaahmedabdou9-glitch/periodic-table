# Phase 1 — Photos (elements 1–20): audit and preparation

## Baseline (main)

- Static GitHub Pages site; repository currently contains `index.html`, `data.js`, and `README.md`.
- `data.js` contains data for all 118 elements and currently stores photo metadata in each element's `img` field.
- Element detail rendering is in `index.html`; photo sources are presently remote rather than local optimized WebP assets.
- The element detail data includes bilingual use text for elements 1–20.
- Existing UI includes English/Arabic switching, RTL page direction while the periodic table grid is LTR, search, temperature control, element detail hash routes, atom model, quiz, presentation mode, theme toggle, and reduced-motion CSS.
- No changes have been made to `main`.

## Phase 1 acceptance checklist

For each of elements 1–20:

- [ ] Select a photo that accurately depicts the element in its natural appearance or explicitly record that no suitable photograph is available.
- [ ] Verify the license and creator on the image's own source page before reuse.
- [ ] Download a local WebP copy optimized to less than 100 KB.
- [ ] Add English and Arabic alt text and captions.
- [ ] Record element number, asset path, original file page, creator, license, license URL, and caption in `images/credits.json`.
- [ ] Include up to three accurately described real-world uses in both languages.
- [ ] Lazy-load the local image and make its attribution visible on the element page.

## Test checklist

- [ ] English and Arabic at 360px wide.
- [ ] English and Arabic at desktop width.
- [ ] Keyboard focus and navigation through the image gallery.
- [ ] Image loading, captions, alt text, and visible credits.
- [ ] Confirm each WebP file is below 100 KB.
- [ ] Confirm the periodic-table grid remains LTR when the interface is Arabic.

## Verification notes

This document records the repository baseline and proposed checks only. It does not certify any individual image's licensing, visual accuracy, or optimized file size. The live website could not be browser-tested from the current environment; screenshots and viewport testing remain outstanding. Asset work must use the exact file page for each image and preserve all applicable attribution and license terms.
