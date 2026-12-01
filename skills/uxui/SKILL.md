---
name: uxui
description: >-
  Master UX/UI command (/uxui) and end-to-end Senior Product Design & Frontend Engineering orchestrator. Automatically routes and chains all specialist UX/UI modules across UX psychology laws, 4/8/12 grids, 4pt/8pt spacing, concentric radii, typography, Three-Ink & Dark Mode color systems, buttons/cards/icons, navigation & UI patterns, forms/empty/loading states, UX writing, Figma effects, design systems, and 6-point QA polish. Also triggered explicitly by /uxui.
---

# `/uxui` — Master UX/UI Orchestrator & Command Router

## Overview
Acts as the **single master entry point (`/uxui`)** for the entire UX/UI Studio skill suite. Users never need to invoke individual sub-skills manually: whenever `/uxui` is invoked (or any broad UI/UX design, frontend build, redesign, or review task begins), inspect the task surface and **automatically load the matching specialist skill(s)** from the routing table below before designing or editing code.

---

## Sub-Command Shortcuts (Optional)

- **`/uxui` (with any design/build prompt)**: Full 4-Phase Senior Orchestration — automatically chains the relevant specialist skills below.
- **`/uxui audit [target]`**: Load `../uxui-clean-polish-qa/SKILL.md` + run static source checks (`audit <dir>`) AND/OR live headless browser pixel checks (`audit <http://localhost:port>` or `audit <file.html> --live`) to measure real `44pt` touch boxes, WCAG contrast ratios, concentric radii, and overflow.
- **`/uxui redesign [target]`**: Load `../uxui-redesign-figma-systems/SKILL.md` + `../uxui-clean-polish-qa/SKILL.md` to execute a structural `Before -> After` transformation.
- **`/uxui system [target]`**: Load `../uxui-redesign-figma-systems/SKILL.md` + `../uxui-typography-and-color/SKILL.md` + `../uxui-components-buttons-cards/SKILL.md` to architect Semantic Design Tokens and core components.
- **`/uxui copy [target]`**: Load `../uxui-forms-states-uxwriting/SKILL.md` to rewrite labels, buttons, empty states, dialogs, and error messages (`Bad -> Good -> Great`).

---

## Automatic Specialist Routing Table

Read the `SKILL.md` (and on-demand `references/*.md` when deep specs or examples are needed) for every domain touched by the user's request:

| Surface / Design Domain | Specialist Skill to Load | Deep Specification Manual (`references/`) |
|---|---|---|
| UX psychology, 14 UX laws, multi-state thinking, UI component taxonomy | `../uxui-laws-and-psychology/SKILL.md` | `module-01-laws-and-glossary.md` |
| Responsive 4/8/12 grids, `4pt/8pt` spacing, iOS/Mobile pixel specs, containers, image layouts, Hero sections | `../uxui-grid-layout-spacing/SKILL.md` | `module-02-grids-layouts-spacing.md` |
| Font pairing, Modular Type Scale, left-alignment, Three-Ink text colors, `60-30-10` palettes, Dark Mode elevation | `../uxui-typography-and-color/SKILL.md` | `module-03-typography.md` · `module-04-color-and-dark-mode.md` |
| Button anatomy/sizes/states, `44×44pt` touch targets, Segmented Controls, Icon consistency, UI Cards | `../uxui-components-buttons-cards/SKILL.md` | `module-05-core-components.md` |
| Topbars, Mega Menus, SaaS Sidebars, Bottom Tab Bars, Search UX, Pattern choices (Modal vs Sheet, Grid vs Carousel, Dropdown vs Radio) | `../uxui-navigation-and-patterns/SKILL.md` | `module-06-navigation-search-patterns.md` |
| Single-column Forms, Input Field specs, Settings screens, Empty States, Loading Skeletons, UX Writing (`Bad -> Good -> Great`) | `../uxui-forms-states-uxwriting/SKILL.md` | `module-07-forms-and-states.md` · `module-08-ux-writing.md` |
| Clean UI polish, Do's & Don'ts, Squint Test, pre-handoff QA audit, automated codebase token scanner | `../uxui-clean-polish-qa/SKILL.md` | `module-09-clean-ui-qa-checklist.md` |
| Full `Before vs After` screen redesigns, Figma blur/glow/3D glass recipes, Design Systems, 2026 UI styles | `../uxui-redesign-figma-systems/SKILL.md` | `module-10-redesign-case-studies.md` · `module-11-figma-systems-trends.md` |
| Senior UX/UI Portfolio, outcome-driven Case Studies, Free vs Paid tool stacks, 150+ resource websites | `../uxui-portfolio-and-resources/SKILL.md` | `module-12-portfolio-and-resources.md` |

For consolidated cross-domain mathematical formulas and master specification matrices, load [master-cheatsheet-and-index.md](./references/master-cheatsheet-and-index.md).

---

## Mandatory 4-Phase Senior Execution Workflow

### Phase 1: State Matrix & Pattern Architecture (Before Styling)
1. **Design Every State**: Enumerate `Empty` (`Context + Direction + Primary CTA`), `Loading` (`Skeleton <3s`, `Progress % >3s`, `Optimistic UI` for micro-taps), `Populated` (tested with realistic messy data, never `Lorem ipsum`), `Error` (`What happened + Why + Recovery CTA`), and `Success`.
2. **Select the Right Structural Pattern**:
   - `<= 5` mutually exclusive options -> **Radio / Cards / Segmented Control** (never hide behind a Dropdown).
   - Compare items simultaneously -> **Grid**; sequential discovery -> **Carousel** (with `15–20%` next-card peek).
   - Blocking destructive decision -> **Modal**; contextual mobile multi-option menu -> **Bottom Sheet**.

### Phase 2: Spatial Math, Grid & Hierarchy
1. Lock responsive grids (`Mobile: 4-col, 16px margin, 16px gutter` · `Tablet: 8-col, 32px margin, 24px gutter` · `Desktop: 12-col, auto margin, 24px gutter`).
2. Enforce strict **`4pt / 8pt` spacing tokens** (`4, 8, 12, 16, 24, 32, 48, 64px`) and **Internal Padding <= External Margin**.
3. Enforce **Concentric Corner Radius** on nested elements: `R_outer = R_inner + Padding` (`24px = 16px + 8px`).
4. Eliminate over-containerization — group with proximity and whitespace before reaching for borders or nested boxes.

### Phase 3: Typography, Color, Materiality & Visual Craft
1. Limit to **1–2 expressive typefaces** (e.g. `Plus Jakarta Sans`, `Inter Tight`, `Geist`, `Bricolage Grotesque`) and **2–3 weights** (`400, 500, 600–700`), body line-height `1.4–1.6`, left-aligned multi-line text, and `Title Case` / `Sentence case` (never multi-word `ALL CAPS`).
2. **Match Surface Palette to Product Soul (Avoid Default Hacker-Black Wireframes)**:
   - Consumer, e-commerce, travel, booking, health, and editorial apps default to **airy tactile light surfaces**: crisp `#FFFFFF` cards over a soft `#F5F6F8` / `#F6F5F2` canvas with whisper-soft diffused elevation (`0 12px 32px -8px rgba(15,23,42,0.07), 0 2px 6px rgba(15,23,42,0.03)`) and borderless soft-fill pills (`#F2F4F7`) instead of harsh `1px` wireframe borders around every element.
   - Dark Mode interfaces (media players, pro studios, sleek fintech) use **progressive surface luminance** (`#121318` -> `#1A1C23` -> `#242731`), subtle `inset 0 1px 0 rgba(255,255,255,0.08)` top specular rims, and frosted `backdrop-filter: blur(20px)` overlays — never pure `#000000` or flat dead gray boxes.
3. **Real Photography & Seamless Progressive Blur (Ban Crude SVG Fake Art)**:
   - **Never** draw crude geometric `<svg>` rectangles/circles to fake product, portrait, food, or architectural photography. Use real, high-resolution, cohesively graded photography (`object-fit: cover`), studio product cutouts on `#F5F5F7` tiles, or pure typographic/data compositions when no imagery applies.
   - Let hero/card photography bleed edge-to-edge inside concentric rounded frames (`24–32px`). When placing text over imagery, apply **seamless progressive linear blur** (`backdrop-filter: blur(24px)` masked with `linear-gradient(to top, black 45%, transparent)`) + smooth dark gradient scrim, with translucent frosted glass icon pills (`<`, `♡`, `Share`, `★ 4.9`).
   - **Prevent Browser `backdrop-filter` Corner Bleed**: In Blink/WebKit, `backdrop-filter` + `mask-image` inside `overflow: hidden; border-radius: R` bleeds square corner artifacts. Always isolate the inner clipped container with `clip-path: inset(0 round <R>)` (keeping `box-shadow` on an outer wrapper) and size bottom-corner buttons concentrically (`R_button = R_card - padding`, never a `999px` pill jammed into a `24–28px` corner).
4. **Component & Conversion Polish**:
   - Enforce **1 Filled Primary CTA per viewport**, `>= 44×44px` tap targets, and verb-first microcopy (`Save changes`, `Buy Now` — never `OK` / `Yes` / `No`).
   - Replace `<select>` dropdowns (`<= 6–8` options) with **visual color swatches** (with outer focus/active ring) and **1-tap pill chips**.
   - Strip `.00` noise on whole prices (`$1,199` not `$1,199.00`), place sale price first (`$55` ~~`$79`~~ + `30% off` pill), collapse 5 yellow stars into `★ 4.8 (1,204)`, and break dense spec paragraphs into scannable 3–4 column metric strips.

### Phase 4: 6-Point Pre-Handoff Verification Gate
1. **Squint Test**: Unmistakable #1 focal CTA and clear visual groups at 50% blur.
2. **Single-Axis Alignment**: Clean vertical left alignment rail (or `inline-start` logical rail in RTL) across headings, cards, inputs, and actions.
3. **Concentric Corners & Rhythm**: Zero pinched corners, zero arbitrary pixel spacing.
4. **Contrast & Dark Mode**: Body text `>= 4.5:1`, input borders `>= 3.0:1`, dark elevation via lighter overlays.
5. **Icon & State Completeness**: Single icon family/stroke, all 6 interactive states (`Default, Hover, Active, Focus, Loading, Disabled`).
6. **Multilingual (`i18n`) & Multi-Stack Check**: Verify UI copy matches the user's target language naturally (VI, EN, JA, KO, ZH, DE, FR, ES, AR...), handles `+35%` text expansion without button/tab clipping, prevents Vietnamese/diacritic line-height clipping, and maps tokens cleanly to the active tech stack (`React/TSX`, `Vue`, `Svelte`, `HTML/CSS`, `Tailwind`, `Flutter/Dart`, `SwiftUI`, `Jetpack Compose`, or `Figma`). For web/mobile codebases, run `node ../uxui-clean-polish-qa/scripts/audit_ui_tokens.mjs <target-path>`.
