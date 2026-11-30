---
layout: page
title: "Style Guide (Full Reference)"
eyebrow: "Internal Design Reference"
subtitle: "Cards, map backgrounds, duotone boxes, buttons, color tokens, and logo states for nwsitetest."
permalink: /style-guide/
sitemap: false
noindex: true
---

## 1. Toggle & Logo Behavior

* **Storage key:** `nw_custom_styling_enabled` (`"true"` or `"false"`, defaulting to `OFF`).
* **Root hook:** Adds or removes `nw-custom-style-active` on `<html>` and updates `#nw-style-toggle`.
* **Logo swap:** Switches `.brand-logo` between `wheelerenv_logo_sage.webp` (light/default) and `wheelerenv_logo_green.webp` (custom forest theme).

## 2. Color & Contrast Tokens

| Role | Custom Styling: OFF | Custom Styling: ON | Usage Rule |
| :--- | :--- | :--- | :--- |
| **Header & Footer** | `#f4f6f3` surface with `#18261f` ink | `#102a1f` surface with `#f4f8f5` ink | Keep high contrast on links and text |
| **Hero Banner** | `#e9efe9` surface with `#14221a` ink | `#102a1f` to `#1b4332` with `#f4f8f5` ink | Avoid light text on light surfaces |
| **Page Header** | `#e9efe9` surface with `#14221a` ink | `#e8efe9` surface with `#13221a` ink | Use dark ink on soft sage surfaces |
| **Cards & Boxes** | `#ffffff` with `#14221a` ink | `#f8fbf8` with `#13221a` ink | Clear borders and readable body text |

## 3. Cards & Callout Boxes

<div class="nw-grid">
  <div class="nw-card">
    <h3>Standard Card Box</h3>
    <p>Used for grouped summaries, service highlights, and structured notes across content pages.</p>
  </div>
  <div class="nw-card">
    <h3>Secondary Card Box</h3>
    <p>Keeps spacing, borders, and dark text consistent when toggling custom styling on or off.</p>
  </div>
</div>

<div class="nw-callout-box">
  <h3>Highlighted Callout Box</h3>
  <p>Use for key takeaways, methodology notes, or important site-specific reminders.</p>
</div>

## 4. Map Grid Background & Duotone Box

<div class="bg-map-subtle" style="padding: 1.5rem; border-radius: 6px; border: 1px solid #c7d5ca; margin: 1.25rem 0;">
  <h3>Subtle Map Grid Surface (<code>.bg-map-subtle</code>)</h3>
  <p>Provides a light spatial grid backdrop suited to environmental data, site mapping, and project overviews.</p>
  <div class="duotone-box">
    <h3>Duotone Feature Box (<code>.duotone-box</code>)</h3>
    <p>Pairs a forest-tinted overlay with light text so overlaid headings and copy stay legible.</p>
  </div>
</div>

## 5. Buttons & Actions

<div class="btn-row">
  <a class="btn btn-primary" href="{{ '/services/' | relative_url }}">Primary Action</a>
  <a class="btn btn-secondary" href="{{ '/projects/' | relative_url }}">Secondary Action</a>
</div>