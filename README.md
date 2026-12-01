<p align="center">
  <img src="./assets/hero-banner.jpg" alt="UX/UI Studio — Deterministic Product Design & Frontend Engineering Suite" width="100%" />
</p>

<h1 align="center">UX/UI Studio — <code>/uxui</code></h1>

<p align="center">
  <strong>Deterministic Product Design &amp; Frontend Engineering Skill Suite for AI Coding Agents</strong><br/>
  Replace generic "AI-slop" interfaces with mathematical spacing, concentric geometry, calibrated Three-Ink &amp; Dark Mode color systems, multi-state completeness, and automated UI QA.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-6366F1?style=flat-square" alt="Version 1.0.0" />
  <img src="https://img.shields.io/badge/skills-10%20modules-8B5CF6?style=flat-square" alt="10 Modules" />
  <img src="https://img.shields.io/badge/specs-142%20topics%20%C2%B7%201%2C010%20rules-0EA5E9?style=flat-square" alt="142 Topics" />
  <img src="https://img.shields.io/badge/i18n-EN%20%C2%B7%20VI%20%C2%B7%20CJK%20%C2%B7%20EU%20%C2%B7%20RTL-10B981?style=flat-square" alt="i18n Ready" />
  <img src="https://img.shields.io/badge/dependencies-zero-F59E0B?style=flat-square" alt="Zero Dependencies" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-94A3B8?style=flat-square" alt="MIT License" /></a>
</p>

<p align="center">
  <a href="#-quick-install">Quick Install</a> ·
  <a href="#-one-master-command-uxui">Master Command <code>/uxui</code></a> ·
  <a href="#-10-skill-architecture">10 Skills</a> ·
  <a href="#-core-ui-mathematics">UI Math</a> ·
  <a href="#-automated-ui-scanner">Static Scanner</a> ·
  <a href="#-tiếng-việt">Tiếng Việt</a>
</p>

---

## Why UX/UI Studio?

Most AI-generated frontends fail in predictable ways: pure `#000000` backgrounds with vibrating `#FF0000` / `#6200EE` accents, pinched nested border-radii, center-aligned paragraphs, disappearing placeholder-only inputs, `12px` mobile inputs that force Safari iOS to zoom, and ambiguous `"Are you sure? [Yes] [No]"` dialogs.

**UX/UI Studio** turns Senior Product Design craft into **deterministic, quantitative engineering rules** across **10 specialized skills** and **1.25 MB of structured specification manuals (142 topics · 1,010 rules)** — loaded via **3-Level Progressive Disclosure** so startup context stays featherlight (`~3 KB`).

<p align="center">
  <img src="./assets/before-after-card.svg" alt="Before vs After UI Engineering Comparison" width="100%" />
</p>

---

## ⚡ Quick Install

### Google Antigravity (App · IDE · CLI)

Install the entire 10-skill plugin bundle with a single command:

```bash
agy plugin install https://github.com/BlackOwl242/uxui-studio
```

### Claude Code / Cursor / Codex / Other Agentic Harnesses

Clone the repository and copy or symlink the `skills/` folders into your workspace or global skills directory:

```bash
git clone https://github.com/BlackOwl242/uxui-studio.git

# Workspace-scoped (.agents/skills/)
mkdir -p .agents/skills && cp -r uxui-studio/skills/* .agents/skills/

# Or Claude Code global skills (~/.claude/skills/)
mkdir -p ~/.claude/skills && cp -r uxui-studio/skills/* ~/.claude/skills/
```

---

## 🎯 One Master Command: `/uxui`

You **never need to call individual sub-skills manually**. Type **`/uxui`** ahead of any prompt (or simply ask naturally — autonomous matching activates relevant modules automatically):

| Command | What It Executes |
|---|---|
| **`/uxui <prompt>`** | **Full 4-Phase Senior Orchestration**: Automatically chains UX Psychology -> Spatial Grid & `8pt` Math -> Typography/Color/Dark Mode -> Component Anatomy, States & 6-Point QA. |
| **`/uxui audit [path]`** | **Heuristic + Automated Codebase QA**: Evaluates visual hierarchy, spacing, contrast, touch targets, and runs `audit_ui_tokens.mjs` against your UI source files. |
| **`/uxui redesign [target]`** | **Structural `Before -> After` Upgrade**: Strips container clutter, promotes hero metrics, replaces clumsy dropdowns with swatches/pills, and fixes visual hierarchy. |
| **`/uxui system [target]`** | **Semantic Token & Component Architecture**: Establishes `Primitive -> Semantic -> Component` tokens (`Light` + `Dark` elevation) and 6-state atomic UI components. |
| **`/uxui copy [target]`** | **`Bad -> Good -> Great` UX Writing**: Rewrites vague buttons, empty states, permissions, 404s, and error messages (`What happened + Why + Next step`) natively in your target language. |

---

## 🧩 Visual System & 3-Level Progressive Disclosure

<p align="center">
  <img src="./assets/system-bento-showcase.jpg" alt="UX/UI Studio System Bento Overview" width="100%" />
</p>

<p align="center">
  <img src="./assets/architecture-flow.svg" alt="3-Level Progressive Disclosure Architecture" width="100%" />
</p>

---

## 📦 10-Skill Architecture

| # | Skill Identifier | Focus Area & Enforced Standards | Deep Reference Manual |
|---:|---|---|---|
| 1 | [`uxui`](./skills/uxui/SKILL.md) | **Master Command (`/uxui`) & 4-Phase Router**: End-to-end orchestration and master formula index | `master-cheatsheet-and-index.md` |
| 2 | [`uxui-laws-and-psychology`](./skills/uxui-laws-and-psychology/SKILL.md) | **14 UX Psychology Laws & Multi-State Mindset**: Fitts, Hick, Jakob, Miller (`7±2`), Proximity, Von Restorff, Peak-End, Tesler, Doherty (`<400ms`) + `Empty/Loading/Error/Success` state matrix | `module-01-laws-and-glossary.md` *(15 topics)* |
| 3 | [`uxui-grid-layout-spacing`](./skills/uxui-grid-layout-spacing/SKILL.md) | **Grids, Spatial Math & Mobile/iOS Redlines**: `4 / 8 / 12` column grids, `4pt/8pt` rhythm, concentric radii, `375×812pt` safe zones, anti-over-containerization, bento image layouts & 15 Hero archetypes | `module-02-grids-layouts-spacing.md` *(13 topics)* |
| 4 | [`uxui-typography-and-color`](./skills/uxui-typography-and-color/SKILL.md) | **Typography, Three-Ink Hierarchy & Dark Mode**: Left-aligned readability, 7 vetted UI Google Fonts, `i18n` diacritics/CJK/RTL, Three-Ink neutrals, `60-30-10` rule & `#121212 -> #383838` Dark Mode elevation | `module-03-typography.md` · `module-04-color-and-dark-mode.md` *(15 topics)* |
| 5 | [`uxui-components-buttons-cards`](./skills/uxui-components-buttons-cards/SKILL.md) | **Buttons, Touch Targets, Segmented Controls, Icons & Cards**: `S/M/L` button specs (`2:1` padding, 1 filled CTA, 6 states), `44×44pt` Thumb Zone hit-boxes, 5-size Segmented Control & 6 Icon laws | `module-05-core-components.md` *(14 topics)* |
| 6 | [`uxui-navigation-and-patterns`](./skills/uxui-navigation-and-patterns/SKILL.md) | **Navigation, Search UX & Pattern Matrices**: Topbar (`<=6–8`), Mega Menu, Collapsible SaaS Sidebar, iOS Bottom Tab Bar (`3–5`), 6-rule Search UX & `Carousel vs Grid` / `Modal vs Sheet` / `Radio vs Dropdown` | `module-06-navigation-search-patterns.md` *(12 topics)* |
| 7 | [`uxui-forms-states-uxwriting`](./skills/uxui-forms-states-uxwriting/SKILL.md) | **Forms, Inputs, Empty/Loading States & UX Copy**: Single-column forms, `>=16px` input text, `#79747E` borders, `(Optional)` vs `*`, `Context + Direction + Action` empty states, Skeletons/Optimistic UI & multilingual `Bad -> Good -> Great` copy | `module-07-forms-and-states.md` · `module-08-ux-writing.md` *(13 topics)* |
| 8 | [`uxui-clean-polish-qa`](./skills/uxui-clean-polish-qa/SKILL.md) | **Clean UI Golden Rules & 6-Point Pre-Ship QA**: 35 `Do vs Don't` teardowns, Squint Test, Gray Count, hairline vs muddy shadow rules & zero-dependency static UI scanner | `module-09-clean-ui-qa-checklist.md` *(35 topics)* |
| 9 | [`uxui-redesign-figma-systems`](./skills/uxui-redesign-figma-systems/SKILL.md) | **Before/After Redesigns, Design Systems & Figma Effects**: 7 full product redesign case studies, 5-step Semantic Token architecture, 2026 visual styles & Figma AI Glow / Progressive Blur / 3D Glass recipes | `module-10-redesign-case-studies.md` · `module-11-figma-systems-trends.md` *(17 topics)* |
| 10 | [`uxui-portfolio-and-resources`](./skills/uxui-portfolio-and-resources/SKILL.md) | **Senior Portfolio, Case Studies & 150+ Tools**: Outcome-driven Senior UX case study blueprint, Free vs Paid tool comparisons & curated directory of 150+ inspiration, font, color, icon, 3D & mockup sites | `module-12-portfolio-and-resources.md` *(8 topics)* |

---

## 📐 Core UI Mathematics

Every component generated or reviewed under `/uxui` obeys deterministic formulas:

1. **Concentric Corner Radius**: `R_outer = R_inner + Padding` *(e.g. `24px` outer card with `8px` padding -> `16px` inner radius)*.
2. **Spatial Grid Rhythm**: `Spacing = 8n px` (`8, 16, 24, 32, 48, 64px`) with `4px` micro-steps for tight icon/label pairs, enforcing `Internal Padding <= External Margin`.
3. **Typography Scale & Rhythm**: Body `line-height = 1.4–1.6` (`45–75ch` measure, left-aligned for `>= 3` lines); Heading `line-height = 1.1–1.25`; Modular Type Scale ratios `1.200` / `1.250` / `1.333`.
4. **Segmented & Control Height**: `Total Height = Icon Size + 2 × Vertical Padding` (`24, 28, 32, 40, 48px`).
5. **Color Balance & Three Inks**: `60% Neutral Canvas + 30% Surface/Secondary + 10% Primary Brand Accent`; Light inks `#1F2328` / `#59636E` / `#818B98`; Dark Mode elevation via lighter white overlays (`0dp #121212` -> `24dp #383838`) + desaturated accents (`#BB86FC`).
6. **WCAG Contrast**: `>= 4.5:1` normal text (`>= 7:1` AAA), `>= 3.0:1` large text & input/control borders (`#79747E` on `#FFFFFF`).
7. **Ergonomic Touch Targets**: `>= 44×44pt` (iOS HIG) / `>= 48×48dp` (Material) with `>= 8px` separation.

---

## 🔍 Automated UI Scanner & Local Development

UX/UI Studio ships with zero-dependency Node.js scripts supporting **React (`.tsx/.jsx`), Vue, Svelte, Astro, HTML/CSS/SCSS, Tailwind, Flutter (`.dart`), SwiftUI (`.swift`), and Jetpack Compose (`.kt`)**:

```bash
# Scan any file or frontend directory for UX/UI token & ergonomic anti-patterns
npm run audit:ui -- ./src

# Validate plugin.json, all 10 SKILL.md frontmatters, and reference links
npm run validate

# Sync local edits directly into your global Antigravity plugin (~/.gemini/config/plugins/uxui-studio)
npm run sync
```

---

## 🇻🇳 Tiếng Việt

**UX/UI Studio (`/uxui`)** là bộ kỹ năng Thiết kế Sản phẩm & Kỹ thuật Giao diện chuẩn Senior dành cho AI Agent, bao gồm **10 skills chuyên sâu** và **142 chuyên đề quy chuẩn (`1.010` mục chi tiết · song ngữ Anh–Việt)**, hỗ trợ đầy đủ **đa ngôn ngữ giao diện (`i18n`: Tiếng Việt chống cắt dấu chồng, Tiếng Anh, Nhật/Hàn/Trung, Đức/Pháp giãn chữ `+30–50%`, RTL)** và **đa nền tảng lập trình** (Web, Mobile Native, Flutter, Figma).

- **Cài đặt 1 dòng trên Antigravity**:
  ```bash
  agy plugin install https://github.com/BlackOwl242/uxui-studio
  ```
- **Cách sử dụng**: Gõ duy nhất lệnh tổng **`/uxui`** ở đầu câu lệnh (ví dụ: `/uxui Thiết kế màn hình thanh toán SaaS`, `/uxui audit src/components`, `/uxui redesign`, `/uxui system`, `/uxui copy`) — bộ điều phối trung tâm sẽ tự động kích hoạt và phối hợp mọi skill con cần thiết mà không cần gọi lẻ từng skill.

---

## License

Released under the [MIT License](./LICENSE).
