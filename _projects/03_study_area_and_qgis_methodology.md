---
layout: page
title: "Study Area Justification & QGIS Methodology"
subtitle: "Reconciling Administrative Wards with Whole-Habitat Ecology in EPSG:27700"
crs: "EPSG:27700"
permalink: /projects/lyme-bay-corridor-sustainability-research/study-area-methodology/
---

A core methodological challenge in cross-border spatial research is reconciling **administrative units** (wards and parishes, ideal for demographic, socio-economic, and service-access comparisons) with **ecological and horticultural units** (whole habitat patches, linear features, and catchments, which follow natural systems rather than council boundaries).

## 1. Study Area Definition & Justification

To avoid an arbitrary bounding box, the study area uses an explicit, hub-and-interface rule:

- **Anchor Hub:** Start from **Axminster** as a border market-town hub.
- **Border & Corridor Scope:** Include adjacent wards/parishes spanning the East Devon, Dorset, and Somerset border interfaces alongside a coastal/catchment connection (such as toward Lyme Regis/Charmouth or along a key river valley).
- **Dual Analytical Units:**
  - **Administrative sub-units (wards / civil parishes):** For comparing census/socio-demographic data, transport access (e.g., bus routes/stops), and local authority/LNRS context.
  - **Ecological / functional sub-units (whole habitat patches, woody/linear features, sub-catchments):** For assessing patch size, connectivity, and horticultural feasibility without chopping whole habitats into artificial slivers.

## 2. QGIS Workflow & Spatial Rules

1. **Standardise on British National Grid (`EPSG:27700`):** Set the QGIS project and all vector/raster layers to `EPSG:27700` so areas, lengths, buffers, and distances are measured accurately in metres.
2. **Separate Clipping from Whole-Feature Selection:**
   - Use **clipping** only when calculating exact totals strictly inside a defined study boundary.
   - Use **select-by-location** when retaining whole habitat polygons or whole wards that intersect the study zone so patch shapes, edge lengths, and ward statistics are not artificially distorted.
3. **Measure Whole Habitats First, Aggregate to Wards Second:** Run ecological/structural metrics on whole habitat, woodland, and hedgerow features first, then aggregate summaries by ward/parish (e.g., share of ward area in priority/opportunity layers or linear feature density per ward).
4. **Classify Border-Straddling Features Explicitly:** Tag wards and habitat patches that cross a county or LNRS boundary as **border-straddling** versus **interior** so cross-border policy and data discontinuities become a structured analytical finding.
5. **Audit Data Provenance & Caveats:** Record source authority, publication/snapshot date, CRS, geometry checks, licensing limits, and known mapping caveats (such as under-mapped semi-natural habitats) for every layer before drawing conclusions.

---

Previous: [Borderlands Governance, Transport & Habitat Corridors]({{ "/projects/lyme-bay-corridor-sustainability-research/governance-mobility/" | relative_url }}) · [Project index]({{ "/projects/lyme-bay-corridor-sustainability-research/" | relative_url }}) · Next: [Jekyll Publication & Consultancy Roadmap]({{ "/projects/lyme-bay-corridor-sustainability-research/publication-roadmap/" | relative_url }})
