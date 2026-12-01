<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.svg" />
    <img alt="UX/UI Studio — Product Design & UI Engineering for Agents" src="./assets/hero-dark.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/release-v1.0.0-27272A?style=flat-square&labelColor=09090B" alt="Release v1.0.0" />
  <img src="https://img.shields.io/badge/modules-10%20skills-27272A?style=flat-square&labelColor=09090B" alt="10 Skills" />
  <img src="https://img.shields.io/badge/corpus-142%20topics%20%C2%B7%201%2C010%20rules-27272A?style=flat-square&labelColor=09090B" alt="142 Topics · 1,010 Rules" />
  <img src="https://img.shields.io/badge/i18n-EN%20%C2%B7%20VI%20%C2%B7%20CJK%20%C2%B7%20EU%20%C2%B7%20RTL-27272A?style=flat-square&labelColor=09090B" alt="i18n Support" />
  <img src="https://img.shields.io/badge/dependencies-0-27272A?style=flat-square&labelColor=09090B" alt="Zero Dependencies" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-27272A?style=flat-square&labelColor=09090B" alt="MIT License" /></a>
</p>

<p align="center">
  <a href="#supported-ecosystem">Supported Ecosystem</a> ·
  <a href="#installation">Installation</a> ·
  <a href="#master-command-uxui"><code>/uxui</code> Command</a> ·
  <a href="#specification-delta--ui-mathematics">UI Mathematics</a> ·
  <a href="#architecture--module-index">10 Modules</a> ·
  <a href="#static-ui-scanner">Static Scanner</a> ·
  <a href="#tiếng-việt">Tiếng Việt</a>
</p>

---

## Overview

Uncalibrated AI-generated interfaces exhibit recurring structural defects: pure `#000000` backgrounds paired with oversaturated neon accents, non-concentric nested border radii, center-aligned multi-line paragraphs, placeholder-only inputs set below `16px` (triggering forced iOS viewport zoom), uncalibrated gray soup, and ambiguous `"Are you sure? [Yes] [No]"` confirmation dialogs.

**UX/UI Studio** codifies Senior Product Design and Frontend Engineering standards into **10 modular skills** backed by **1.25 MB of structured engineering specifications (`142` topics · `1,010` deterministic rules)** and a zero-dependency static token scanner. A 3-level progressive disclosure architecture keeps idle context overhead under `~3 KB`, loading deep domain specifications only when required.

---

## Supported Ecosystem

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/ecosystem-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/ecosystem-light.svg" />
    <img alt="Supported AI Coding Agents, Design Software, and Frontend/Mobile Frameworks" src="./assets/ecosystem-dark.svg" width="100%" />
  </picture>
</p>

| Layer | Supported Tools & Platforms | Integration Surface |
|---|---|---|
| **AI Coding Agents & IDEs** | Google Antigravity, Claude Code, Cursor, OpenAI Codex, GitHub Copilot, VS Code, Windsurf, Zed | Native `plugin.json` bundle, `/uxui` slash orchestrator, `.agents/skills/`, `.claude/skills/`, `.cursor` workspace skills |
| **Design & Prototyping** | Figma, Framer, Storybook, Penpot | 3-tier `Primitive -> Semantic -> Component` W3C tokens, Auto Layout `8pt` mapping, progressive blur/glow specs, 6-state Storybook QA |
| **Web Frameworks & Systems** | React, Next.js, Vue.js, Nuxt, Svelte, Astro, Tailwind CSS (`v3`/`v4`), shadcn/ui, Radix UI, Vanilla HTML/CSS | Semantic CSS variables, ARIA accessibility contracts, optical sizing, static token auditing (`.tsx`, `.jsx`, `.vue`, `.svelte`, `.astro`, `.css`) |
| **Native Mobile** | Flutter, SwiftUI (iOS), Jetpack Compose (Android) | `375×812pt` iOS safe zones, `44×44pt` HIG / `48×48dp` Material hit targets, `.dart` / `.swift` / `.kt` static auditing |

---

## Installation

### Google Antigravity (App · IDE · CLI)

Install the complete 10-skill plugin directly from GitHub:

```bash
agy plugin install https://github.com/BlackOwl242/uxui-studio
```

### Claude Code

```bash
git clone https://github.com/BlackOwl242/uxui-studio.git
mkdir -p ~/.claude/skills && cp -r uxui-studio/skills/* ~/.claude/skills/
```

### Cursor / OpenAI Codex / VS Code / Windsurf / Zed

Install into your project workspace (`.agents/skills/`) so any agentic IDE or CLI harness discovers the `SKILL.md` manifests automatically:

```bash
git clone https://github.com/BlackOwl242/uxui-studio.git
mkdir -p .agents/skills && cp -r uxui-studio/skills/* .agents/skills/
```

---

## Master Command: `/uxui`

You do not need to invoke sub-skills individually. Prefix any task with **`/uxui`** (or describe a UI task naturally — autonomous skill matching routes to the relevant modules automatically):

| Command | Execution Pipeline |
|---|---|
| **`/uxui <prompt>`** | **End-to-End 4-Phase Orchestration**: Chains UX Psychology & State Matrix -> `4/8/12` Grid & `8pt` Spatial Math -> Typography, Three-Ink & Dark Mode Tokens -> Component Anatomy & 6-Point QA Gate. |
| **`/uxui audit [path]`** | **Heuristic + Static Codebase Audit**: Evaluates hierarchy, spacing rhythm, contrast, and hit areas while running `audit_ui_tokens.mjs` against your UI directory. |
| **`/uxui redesign [target]`** | **Structural Before/After Upgrade**: Eliminates nested container clutter, establishes focal hierarchy, upgrades form ergonomics, and calibrates surface tokens. |
| **`/uxui system [target]`** | **Design System Architecture**: Defines `Primitive -> Semantic -> Component` tokens (`Light` + `Dark` elevation) and 6-state atomic UI components (`Default`, `Hover`, `Focus`, `Active`, `Loading`, `Disabled`). |
| **`/uxui copy [target]`** | **UX Microcopy Calibration**: Rewrites ambiguous labels, empty states, permissions, 404s, and error messages (`What happened + Why + Next step`) natively in your target locale. |

---

## Specification Delta & UI Mathematics

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/spec-comparison-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/spec-comparison-light.svg" />
    <img alt="Engineering Delta: Uncalibrated Agent Output vs Calibrated with /uxui" src="./assets/spec-comparison-dark.svg" width="100%" />
  </picture>
</p>

Every screen generated or audited under `/uxui` enforces quantitative invariants:

1. **Concentric Corner Radius**: `R_outer = R_inner + Padding` *(e.g., `20px` outer container with `10px` padding requires a `10px` inner radius)*.
2. **Spatial Grid Rhythm**: `Spacing = 8n px` (`8, 16, 24, 32, 48, 64px`) with `4px` optical micro-steps for icon/label pairs, strictly preserving `Internal Padding <= External Margin`.
3. **Typographic Measure & Rhythm**: Body copy `line-height = 1.4–1.6` (`45–75ch` line length, strictly left-aligned for `>= 3` lines); display headings `line-height = 1.1–1.25`; modular scale ratios `1.200` / `1.250` / `1.333`.
4. **Control & Segmented Sizing**: `Total Height = Icon Size + 2 × Vertical Padding` across standardized tiers (`24, 28, 32, 40, 48px`).
5. **Three-Ink & Dark Elevation**: `60% Neutral Canvas + 30% Secondary Surface + 10% Brand Accent`; Light inks `#1F2328` / `#59636E` / `#818B98`; Dark Mode elevation via progressive surface luminance (`0dp #121212` -> `24dp #383838`) rather than heavy drop shadows.
6. **WCAG Contrast**: `>= 4.5:1` body text (`>= 7:1` AAA), `>= 3.0:1` large text and interactive input/control borders (`#79747E` on `#FFFFFF`).
7. **Ergonomic Hit Targets**: `>= 44×44pt` (Apple HIG) / `>= 48×48dp` (Material) with `>= 8px` inter-target clearance.

---

## Architecture & Module Index

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/architecture-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/architecture-light.svg" />
    <img alt="3-Level Progressive Disclosure Architecture" src="./assets/architecture-dark.svg" width="100%" />
  </picture>
</p>

| # | Module | Domain & Enforced Specifications | Reference Manual |
|---:|---|---|---|
| 01 | [`uxui`](./skills/uxui/SKILL.md) | **Master Command (`/uxui`) & 4-Phase Router**: End-to-end orchestration and master formula index | `master-cheatsheet-and-index.md` |
| 02 | [`uxui-laws-and-psychology`](./skills/uxui-laws-and-psychology/SKILL.md) | **14 UX Psychology Laws & Multi-State Matrix**: Fitts, Hick, Jakob, Miller (`7±2`), Proximity, Von Restorff, Peak-End, Tesler, Doherty (`<400ms`) + `Empty / Loading / Error / Success` completeness | `module-01-laws-and-glossary.md` *(15 topics)* |
| 03 | [`uxui-grid-layout-spacing`](./skills/uxui-grid-layout-spacing/SKILL.md) | **Grids, Spatial Math & Mobile Safe Zones**: `4 / 8 / 12` column grids, `4pt/8pt` rhythm, concentric radii, `375×812pt` iOS redlines, anti-over-containerization, bento layouts & 15 Hero archetypes | `module-02-grids-layouts-spacing.md` *(13 topics)* |
| 04 | [`uxui-typography-and-color`](./skills/uxui-typography-and-color/SKILL.md) | **Typography, Three-Ink Hierarchy & Dark Mode**: Left-aligned readability, vetted UI typefaces, `i18n` diacritics/CJK/RTL, `60-30-10` color balance & `#121212 -> #383838` Dark Mode elevation | `module-03-typography.md` · `module-04-color-and-dark-mode.md` *(15 topics)* |
| 05 | [`uxui-components-buttons-cards`](./skills/uxui-components-buttons-cards/SKILL.md) | **Buttons, Touch Targets, Segmented Controls, Icons & Cards**: `S/M/L` button anatomy (`2:1` padding, single filled CTA, 6 states), `44×44pt` Thumb Zone targets, 5-tier Segmented Control & 6 Icon rules | `module-05-core-components.md` *(14 topics)* |
| 06 | [`uxui-navigation-and-patterns`](./skills/uxui-navigation-and-patterns/SKILL.md) | **Navigation, Search UX & Pattern Selection**: Web Topbar (`<=6–8`), Mega Menu, Collapsible SaaS Sidebar, Mobile Tab Bar (`3–5`), 6-rule Search UX & `Carousel vs Grid` / `Modal vs Sheet` / `Radio vs Dropdown` | `module-06-navigation-search-patterns.md` *(12 topics)* |
| 07 | [`uxui-forms-states-uxwriting`](./skills/uxui-forms-states-uxwriting/SKILL.md) | **Forms, Inputs, Empty/Loading States & UX Copy**: Single-column forms, `>=16px` input text, `#79747E` borders, `(Optional)` vs `*`, `Context + Direction + Action` empty states, Skeletons & multilingual UX writing | `module-07-forms-and-states.md` · `module-08-ux-writing.md` *(13 topics)* |
| 08 | [`uxui-clean-polish-qa`](./skills/uxui-clean-polish-qa/SKILL.md) | **Clean UI Rules & 6-Point Pre-Ship QA**: 35 structural `Do vs Don't` teardowns, Squint Test, Gray Count discipline, border vs shadow calibration & static UI token scanner | `module-09-clean-ui-qa-checklist.md` *(35 topics)* |
| 09 | [`uxui-redesign-figma-systems`](./skills/uxui-redesign-figma-systems/SKILL.md) | **Before/After Redesigns, Design Systems & Figma Effects**: 7 end-to-end redesign teardowns, 3-tier Semantic Token architecture, modern visual styles & Figma Progressive Blur / Glow / Glass recipes | `module-10-redesign-case-studies.md` · `module-11-figma-systems-trends.md` *(17 topics)* |
| 10 | [`uxui-portfolio-and-resources`](./skills/uxui-portfolio-and-resources/SKILL.md) | **Case Study Architecture & Design Directory**: Outcome-driven Senior UX case study framework, tooling matrices & curated index of 150+ typography, color, icon, 3D, and motion resources | `module-12-portfolio-and-resources.md` *(8 topics)* |

---

## Static UI Scanner

`audit_ui_tokens.mjs` runs with zero external dependencies against `.tsx`, `.jsx`, `.vue`, `.svelte`, `.astro`, `.html`, `.css`, `.scss`, `.dart`, `.swift`, and `.kt` source trees:

```bash
# Audit any file or frontend directory for UX/UI token & ergonomic violations
npm run audit:ui -- ./src

# Validate plugin.json, all 10 SKILL.md manifests, and reference manual links
npm run validate

# Sync local changes to your global Antigravity installation (~/.gemini/config/plugins/uxui-studio)
npm run sync
```

---

## Tiếng Việt

**UX/UI Studio (`/uxui`)** là bộ kỹ năng Thiết kế Sản phẩm & Kỹ thuật Giao diện chuẩn Senior dành cho các AI Coding Agent (**Google Antigravity, Claude Code, Cursor, OpenAI Codex, GitHub Copilot, VS Code, Windsurf, Zed**), tích hợp quy chuẩn cho **Figma, Framer, Storybook, Penpot** cùng hệ sinh thái **React, Next.js, Vue, Nuxt, Svelte, Astro, Tailwind CSS, shadcn/ui, Radix UI, Flutter, SwiftUI và Jetpack Compose**.

Bộ tiêu chuẩn bao gồm **10 modules chuyên sâu**, **142 chuyên đề (`1.010` quy tắc định lượng · song ngữ Anh–Việt)** và hỗ trợ trọn vẹn đa ngôn ngữ giao diện (`i18n`: chống cắt dấu chồng Tiếng Việt, CJK, giãn nở độ dài chuỗi tiếng Đức/Pháp `+30–50%`, và bố cục RTL).

### Cài đặt nhanh

```bash
agy plugin install https://github.com/BlackOwl242/uxui-studio
```

### Lệnh điều phối trung tâm

Chỉ cần gõ duy nhất **`/uxui`** ở đầu yêu cầu mà không cần gọi lẻ từng module con:

- `/uxui <yêu cầu>` — Điều phối tự động toàn trình 4 giai đoạn (Tâm lý học UX -> Lưới & Toán học không gian `8pt` -> Chữ, Màu & Dark Mode -> Thành phần 6 trạng thái & QA).
- `/uxui audit [đường_dẫn]` — Kiểm toán giao diện kết hợp trình quét tĩnh `audit_ui_tokens.mjs`.
- `/uxui redesign [mục_tiêu]` — Tái cấu trúc giao diện `Before -> After` dựa trên phân cấp thị giác và giảm nhiễu khung viền.
- `/uxui system [mục_tiêu]` — Xây dựng kiến trúc `Primitive -> Semantic -> Component` tokens (`Light` / `Dark`).
- `/uxui copy [mục_tiêu]` — Chuẩn hóa UX Microcopy, Empty State và thông báo lỗi theo ngôn ngữ đích.

---

## License

Released under the [MIT License](./LICENSE).
