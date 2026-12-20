# Ayman’s ChemLab

[![Open Ayman’s ChemLab — AQA A-level Chemistry, with illustrated glassware and mint crystals](chemlab-banner.webp)](https://ayzonsmoke.github.io/aymans-chemlab/)

**[Open ChemLab](https://ayzonsmoke.github.io/aymans-chemlab/)** · [Required practicals](https://ayzonsmoke.github.io/aymans-chemlab/#practicals) · [Download the offline edition](https://github.com/ayzonsmoke/aymans-chemlab/raw/refs/heads/main/standalone.html)

An interactive revision lab for AQA A-level Chemistry (7405), built as a companion to [Ayman’s PhyLab](https://github.com/ayzonsmoke/aymans-phylab). Works offline from local files without accounts, third-party assets or a build step.

## Start exploring

Open `index.html` with the CSS, JavaScript and both `chemlab-*.webp` hero sizes beside it. For a portable single file, run `node bundle.cjs` and open `standalone.html`.

- Search **RP9**. With the starting concentrations, record the pH at 12.5, 24.5, 25 and 25.5 cm³. Compare the two weak partners. At 25 cm³, ethanoic acid gives about pH 8.73 and ammonia about 5.28.
- Search **Continuous monitoring**. Record at 0, 30 and 60 s without changing the other settings. Practical analysis fits ln[A] against time. Expect a gradient of −0.02 s⁻¹ and a half-life near 34.7 s.
- Search **3.3.15**. Compare the ethyl ethanoate triplet and quartet, then identify a fresh spectrum from its peak list in Test yourself.
- Use the bookmark for favourites and **Mark complete** to track practice. Readings, notes, settings and progress use local browser storage. Export each table as CSV before clearing site data. Browser profiles, local copies and published sites can have separate storage. Private browsing or storage restrictions can prevent persistence.

## What is included

24 numerical activities and 17 case studies with 68 cases. Search by title, specification number, activity ID or RP number. Deep links use `#lab-1` through `#lab-41`. Each activity has a question generator or identification exercise. Numerical answers use a 1% tolerance with a small absolute floor near zero.

The [AQA topic index](https://www.aqa.org.uk/subjects/chemistry/a-level/chemistry-7405/specification/specification-at-a-glance) provides the 34 headings. Activities sample each heading across [physical](https://www.aqa.org.uk/subjects/chemistry/a-level/chemistry-7405/specification/subject-content/physical-chemistry), [inorganic](https://www.aqa.org.uk/subjects/chemistry/a-level/chemistry-7405/specification/subject-content/inorganic-chemistry) and [organic chemistry](https://www.aqa.org.uk/subjects/chemistry/a-level/chemistry-7405/specification/subject-content/organic-chemistry). The collection does not cover every specification point. For example, the amino acids, proteins and DNA heading is represented by glycine ionisation.

### Practical revision map

The mapping follows [AQA practical assessment](https://www.aqa.org.uk/subjects/chemistry/a-level/chemistry-7405/specification/practical-assessment). AQA also publishes [apparatus guides for RP1–11](https://www.aqa.org.uk/resources/science/as-and-a-level/chemistry-7404-7405/teach/practicals-apparatus-set-up-guides).

| RP | Lab IDs | Focus |
|---|---|---|
|1|5, 6|Volumetric standard and carbonate titration|
|2|2|Heat loss and molar enthalpy|
|3|7|Temperature, fixed endpoints and Arrhenius analysis|
|4|25, 26|Group 2, ammonium and anion evidence|
|5|10|Distillate enrichment and product removal|
|6|28|Functional group observations|
|7|8, 9|Initial rate and continuous monitoring|
|8|3|Half-cell selection and EMF|
|9|1|Two titration curves|
|10|11, 12|Solid recovery, melting range, liquid extraction and purity|
|11|27|Metal ion observations|
|12|4|TLC distances and retention factors|

### Model limits

These are original educational illustrations, calculations and questions. No affiliation with or endorsement by AQA. Supervised laboratory work and assessment are still required. The activities focus on selected observations, calculations and interpretation. They are neither lab protocols nor practical endorsement evidence.

Graph sweeps sample one input with the other settings fixed. Categorical points follow menu order. Long category labels use their one-based menu positions. Only numerical readouts and the plotted curves provide model values. Illustrations, indicator colours, spectra and geometry are schematic. TLC retention factors, extraction and distillation examples are illustrative. The acid–base solver uses ideal activities, additive volumes and fixed 25 °C constants. The rate simulations have no random noise. Practical analysis in labs 4, 7, 8, 9 and 19 uses least squares with matching controls and a single point per distinct independent value.

## Publish on GitHub Pages

1. Create a repository such as `aymans-chemlab`. Upload the extracted source files with `index.html` at the root of the default branch.
2. Under **Settings → Pages**, choose **Deploy from a branch**, the default branch and **/(root)**. Save.
3. Open the site URL shown by GitHub. Check a lab and reload its hash link. See [GitHub’s publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Development checks

- `node test.cjs` checks topic and practical coverage, all model ranges at representative boundaries, case uniqueness, titration monotonicity and reference calculations.
- With Chrome installed, run `npm install --no-save --no-package-lock playwright-core` then `node browser-test.cjs` to exercise the interface in a temporary profile. Run `node bundle.cjs` and `node browser-test.cjs standalone.html` for the bundled version.
- Keep IDs stable when editing `models.js`. Notebook rows store input arrays and recalculate outputs from the model when opened. If changing field order or meaning, migrate stored data or version the storage key in `app.js`.

