---
name: uxui-clean-polish-qa
description: >-
  Audit, polish, and fix "cheap" or "amateur" UI designs using the 6-Point Pre-Handoff QA Gate, Clean & Minimal UI Golden Rules, Do's & Don'ts checklists, and an automated UI token scanner script. Use when reviewing UI quality, fixing cluttered or off-looking screens, running pre-handoff design QA, or auditing React/Tailwind/CSS codebases for UI anti-patterns.
---

# Clean UI Golden Rules, Do's & Don'ts & Pre-Handoff QA Gate

## Overview
Diagnoses and fixes every visual flaw that makes an interface feel "cheap", cluttered, or amateurish — turning good layouts into crisp, agency-grade product interfaces.

For all **35 unabridged Do's & Don'ts and Clean UI lessons**, read [module-09-clean-ui-qa-checklist.md](./references/module-09-clean-ui-qa-checklist.md).

---

## 1. Why UI Feels "Cheap" — Top 7 Root Causes & Instant Fixes

| Cheap UI Symptom (`Don't ❌`) | Senior Clean UI Fix (`Do ✅`) |
|---|---|
| **1. Too Many Font Sizes & Weights** (`7+` random px values on one screen) | Collapse to **4 sizes max** on a view (Title, Section Head, Body `16px`, Meta `13px`) and **2 weights** (`Regular 400` + `Semibold 600`) in **1 font family**. |
| **2. Muddy Drop Shadows** (`0 4px 10px rgba(0,0,0,0.3)`) | Replace with a **`1px` subtle hairline border** (`#E5E7EB` / `rgba(0,0,0,0.06)`) OR ultra-diffused low-opacity shadow (`0 8px 24px -4px rgba(15,23,42,0.06)`). Never combine thick dark borders AND heavy shadows! |
| **3. Rainbow Accent Soup** (`5+` competing bright colors) | Enforce **1 brand accent** (`10%`), keep `90%` of the canvas in calm neutrals (`#F8FAFC`, `#FFFFFF`, Three-Ink grays), and reserve red/amber/green strictly for semantic status. |
| **4. Equal Spacing Everywhere** (everything spaced `16px` apart) | Apply **Proximity Grouping**: tight `4–8px` inside related pairs, `12–16px` between sibling items, `24–32px+` between distinct sections. |
| **5. Almost-Aligned Edges** (title at `16px`, card at `20px`, button at `18px`) | Snap every left and right edge to a **single shared grid rail**. Add a `1px` subtle inner border (`rgba(0,0,0,0.08)`) on user avatars so light photos don't bleed into white backgrounds. |
| **6. Pinched Nested Corners** (card `16px` radius + inner image `16px` radius) | Apply `R_inner = R_outer - Padding` (`24px` outer - `8px` pad = `16px` inner). |
| **7. Decorative Background Blobs & Clutter** | Delete random floating shapes, unnecessary divider lines, and redundant helper icons; let generous whitespace carry the composition. |
| **8. Sterile "Developer Wireframe" Boxiness** (`1px` gray borders around every chip, card, and sub-box) | Group with whitespace, soft surface fills (`#F3F4F6`), and diffused ambient elevation (`0 12px 32px -8px rgba(15,23,42,0.07)`). Reserve borders for text inputs and subtle structural dividers. |
| **9. Amateur Fake SVG Illustrations** (drawing `<rect>`/`<circle>` programmer art instead of real media) | Use real high-resolution photography (`object-fit: cover`) with edge-to-edge crops and progressive linear blur captions, or keep cards purely typographic. |
| **10. E-Commerce & Price Noise** (`ALL CAPS` titles, `$1,199.00`, `★★★★★` yellow clutter, hidden `<select>` variants) | Use `Title Case`, clean `$1,199` whole prices, monochrome `★ 4.8 (1,204)`, visual color swatches, and 1-tap filter/size pills. |

---

## 2. The 6-Point Pre-Handoff / Pre-Ship QA Gate

Run every screen and component through these 6 checks before declaring UI work done:

1. **The Squint Test**: Blur the screen (or squint at 50% zoom). You should immediately spot **1 unmistakable focal point** (Primary CTA + Hero/Title) and clear visual groups. If everything blurs into uniform gray soup, increase contrast on the primary element and mute secondary chrome.
2. **Count Your Grays**: Audit neutral hex values — consolidate stray grays into **3 text inks + 2 surface/border tokens**.
3. **Check Text Over Images**: Never place raw white text directly over bright/busy photography without a smooth linear scrim (`linear-gradient(to top, rgba(0,0,0,0.75), transparent)`) or progressive frosted blur layer ensuring `>= 4.5:1` contrast across every pixel.
4. **Match Native Platform Ergonomics**: Respect `375px` mobile widths, `44×44px` hit areas, `>= 16px` form text, and `34px` bottom safe zones; avoid spamming modals or premature push-notification prompts.
5. **Flip to Dark Mode**: Verify zero pure `#000000` backgrounds, zero invisible black shadows, zero vibrating saturated `#6200EE` accents, and crisp `8–12%` white surface elevation.
6. **Search for Leftover / Robotic Copy**: Eliminate `"Lorem ipsum"`, `"Test 1"`, `"Submit"`, `"OK"`, `ALL CAPS` paragraphs, and raw error codes.

---

## 3. Static Source & Live Browser DOM Auditor

UX/UI Studio includes both a **static source scanner** and a **zero-dependency headless Chromium CDP inspector** (`dist/cli.mjs`):

```bash
# 1. Static source scan (.tsx, .jsx, .vue, .svelte, .astro, .html, .css, .dart, .swift, .kt)
npx uxui-studio audit ./src

# 2. Live Browser DOM & WCAG Pixel Audit against a running dev server or HTML file
#    Measures real getBoundingClientRect() 44x44pt hit areas, computed WCAG contrast,
#    concentric nested radii (R_outer = R_inner + padding), missing labels, and diacritic clipping!
npx uxui-studio audit http://localhost:3000 --annotate uxui-redline.png
npx uxui-studio audit ./index.html --live --viewport mobile --annotate

# 3. Export SARIF 2.1.0 for GitHub Actions PR code scanning
npx uxui-studio audit ./src --sarif > uxui.sarif
```

Review every flagged item and fix root tokens or layout constraints cleanly.
