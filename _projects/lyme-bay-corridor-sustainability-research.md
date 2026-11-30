---
title: "Lyme Bay Corridor Sustainability Research"
subtitle: "Devon & Dorset — Spatial mapping, static comparative tables, and environmental horticulture context."
---

## Overview

An ongoing spatial mapping and sustainability research project looking across the Lyme Bay corridor spanning parts of Devon and Dorset. The aim is to pair clear maps with structured, static comparative report sections so readers can see spatial context alongside key figures and changes over time.

## Spatial & Research Focus

* **Geographic framing:** Exploring coastal and inland transitions across the Devon/Dorset Lyme Bay corridor
* **Mapping & GIS:** Building clean map layers, corridor context views, and organized attribute notes
* **Static comparative reporting:** Pairing maps with concise tables on population, employment, and change over time

## Static Comparative Report Template

Using static Markdown tables alongside map images keeps pages fast and readable on GitHub Pages while letting you compare sub-areas side by side:

| Corridor / Sub-Area | Population Context | Employment Context | Key Change Over Time | Source &amp; Notes |
| :--- | :--- | :--- | :--- | :--- |
| *Sub-area A (e.g. coastal zone)* | *Add figure / trend* | *Add sector / employment note* | *Add multi-year change* | *Add source &amp; date* |
| *Sub-area B (e.g. inland/adjacent zone)* | *Add figure / trend* | *Add sector / employment note* | *Add multi-year change* | *Add source &amp; date* |
| *Corridor / Reference Benchmark* | *Add comparison* | *Add comparison* | *Add comparison* | *Add source &amp; date* |

*(Replace placeholder rows with verified figures from official sources such as ONS data or local statistics once finalized, and note any boundary differences between GIS layers and statistical areas.)*

## Maps & Visual Outputs

Place exported map images (such as PNG or JPG) in `assets/maps/` and link them using standard Markdown:

<img src="{{ '/assets/maps/lyme-bay-corridor-framework.png' | relative_url }}" alt="Lyme Bay Corridor spatial and comparative framework diagram" class="map-preview">

*(Placeholder visual included so you can verify image rendering on `http://127.0.0.1:4000/nwsitetest/`; replace with your exported map image in `assets/maps/` and add a short caption with data sources and extent notes.)*
