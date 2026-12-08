<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.png" />
    <img alt="UX/UI Studio: Give your coding agent a senior designer's eye" src="./assets/hero-dark.png" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="https://github.com/BlackOwl242/uxui-studio/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/BlackOwl242/uxui-studio/ci.yml?branch=main&style=flat-square&label=ci&labelColor=09090B" alt="CI Status" /></a>
  <a href="https://blackowl242.github.io/uxui-studio/"><img src="https://img.shields.io/badge/showcase-live%20demo-10B981?style=flat-square&labelColor=09090B" alt="Live Showcase" /></a>
  <a href="https://glama.ai/mcp/servers/BlackOwl242/uxui-studio"><img src="https://glama.ai/mcp/servers/BlackOwl242/uxui-studio/badges/score.svg" alt="BlackOwl242/uxui-studio MCP server" /></a>
  <img src="https://img.shields.io/badge/release-v2.2.0-27272A?style=flat-square&labelColor=09090B" alt="v2.2.0" />
  <img src="https://img.shields.io/badge/typescript-strict-27272A?style=flat-square&labelColor=09090B" alt="TypeScript" />
  <img src="https://img.shields.io/badge/MCP-11%20stdio%20tools-27272A?style=flat-square&labelColor=09090B" alt="MCP Server" />
  <img src="https://img.shields.io/badge/brands-134%20DESIGN.md-27272A?style=flat-square&labelColor=09090B" alt="134 Brand DESIGN.md" />
  <img src="https://img.shields.io/badge/skills-12-27272A?style=flat-square&labelColor=09090B" alt="12 skills" />
  <img src="https://img.shields.io/badge/rules-1%2C010%20across%20142%20topics-27272A?style=flat-square&labelColor=09090B" alt="1,010 rules" />
  <img src="https://img.shields.io/badge/dependencies-0-27272A?style=flat-square&labelColor=09090B" alt="Zero dependencies" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-27272A?style=flat-square&labelColor=09090B" alt="MIT License" /></a>
</p>

<p align="center">
  <a href="#why-this-exists">Why this exists</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#brand-design-md-library">134 Brand DESIGN.md</a> ·
  <a href="#what-it-catches">Live Redline</a> ·
  <a href="#installation">Install &amp; MCP</a> ·
  <a href="#github-action">GitHub Action</a> ·
  <a href="#whats-inside">12 skills</a> ·
  <a href="#tiếng-việt">Tiếng Việt</a>
</p>

---

## Why this exists

Ask a coding agent for a settings page, a checkout flow, or a confirmation modal with no design guidance. The TypeScript compiles, the tests pass, and you still end up fixing the same twenty things by hand at midnight:

- Cards nested inside cards inside cards, with a `24px` inner corner pinched up against a `24px` outer corner.
- A purple-to-indigo badge floating above a centered four-line paragraph in low-contrast gray.
- A `14px` input with no label (just a placeholder that vanishes on click) that forces Safari on iOS to zoom the whole page.
- Nine slightly different shades of gray competing on one screen, and dark mode built by dumping black drop shadows onto `#000000`.
- A destructive dialog that asks *"Are you sure?"* with `[Yes]` and `[No]` given the exact same visual weight.

Experienced product designers don't fix those by "making it pop." They work from concrete numbers and habits: concentric corner math (`R_outer = R_inner + padding`), one filled primary button per view, left-aligned body copy capped around `65ch`, three deliberate ink weights, dark surfaces that step up in lightness as they come closer to you, and `44pt` hit targets in the thumb zone.

**UX/UI Studio** gives your coding agent that eye. One command (`/uxui`), ten focused skills underneath, `1,010` concrete rules across `142` product design topics, and a zero-dependency static linter that checks your UI files before you open the browser.

| Without `/uxui` | With `/uxui` |
|---|---|
| ![Storefront built without /uxui: centered purple pill badge, nested card borders, ALL CAPS heading, .00 price, hidden select dropdown, competing purple buttons, and three identical icon-tile cards](./assets/without-uxui.png) | ![Storefront built with /uxui: asymmetric editorial layout, full-bleed lead sofa photo with two material detail crops, 1-tap upholstery swatches, 4-column dimension strip, single primary CTA, and concrete delivery window](./assets/with-uxui.png) |

Same brief: a furniture storefront page for the `Calder 3-Seat Sofa`. Left to itself, an unguided build reaches for the familiar template: a centered purple pill badge, cards nested inside cards, `ALL CAPS` title, `.00` price clutter, five fabric colors hidden inside a `<select>` dropdown, two competing purple buttons, and three identical icon-tile boxes underneath. With `/uxui`, a lead gallery photo is paired with two material detail crops, fabric colors become 1-tap visual swatches, dimensions split into a scannable 4-column strip, `Add to bag` stands alone as the primary action, and delivery states a concrete window (`Arrives Dec 3–6`).

---

## How it works

You don't need to memorize ten skill names. Put `/uxui` in front of what you're already asking your agent to do:

```text
/uxui build a team billing page with plan switching and invoice history
/uxui brand linear build a dark developer pricing page and verify 0 CDP issues
/uxui recommend "fintech checkout dark mode"
/uxui audit src/components
/uxui redesign src/features/checkout
/uxui system apps/web
/uxui copy src/auth
```

Or skip the slash command altogether. Because each skill has scoped routing triggers, touching a navbar, form, design token file, or empty state automatically pulls in the matching playbook.

| Mode | When to reach for it |
|---|---|
| `/uxui <request>` | Building a new screen or component from scratch. Chains BM25 Material/Brand locking, UX psychology and state planning, `8pt` grid layout, typography and color tokens, motion craft, and live CDP verification. |
| `/uxui-brand-systems [category or brand]` | Dedicated 12th specialist skill for **134 real-world brand `DESIGN.md` systems** across 11 categories. Passing a category (`fintech`, `ai`, `devtools`, `ecommerce`, `ô tô`, `retro`...) proposes all brands in that category for you to pick before coding. |
| `/uxui recommend <query>` | Dealing **3 calibrated Material Systems** + **Top 5 matched real-world brands** + 5 Form Questions + Anti-Slop Reflex Gates before writing code. |
| `/uxui audit [path]` | Reviewing existing UI. Scores hierarchy, spacing, contrast, and hit targets, then runs 20 static rules and interactive Chrome CDP checks (`--full` / `--matrix`). |
| `/uxui redesign [target]` | Cleaning up a cluttered screen. Strips redundant card borders, promotes what matters, fixes form flow, and tightens alignment. |
| `/uxui system [target]` | Setting up `Primitive -> Semantic -> Component` tokens (`Light` + `Dark` surface elevation) and six-state atomic components. |
| `/uxui copy [target]` | Fixing vague labels, empty states, 404s, permission prompts, and error messages (`what happened + why + next step`) in your target language. |

Narrow targets produce sharper work: `/uxui redesign the pricing cards` will always beat *"redesign my whole app."*

---

## Brand DESIGN.md Library (134 Real-World Systems)

Integrated directly from **[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)** (MIT License), UX/UI Studio bundles all **134 analyzed brand `DESIGN.md` systems** across 11 categories (`AI & LLM Platforms`, `Developer Tools & IDEs`, `Backend & DevOps`, `Productivity & SaaS`, `Design & Creative`, `Fintech & Crypto`, `E-commerce & Retail`, `Media & Consumer Tech`, `Enterprise & Consulting`, `Automotive`, and `Retro Web`) in a `680 KB` offline-first Brotli archive (zero npm dependencies):

```bash
# Browse all 11 categories or pick a product inside a category (supports English & Vietnamese aliases)
npx github:BlackOwl242/uxui-studio brands categories
npx github:BlackOwl242/uxui-studio brands category fintech
npx github:BlackOwl242/uxui-studio brands "ô tô"

# Local BM25 search across all 134 brand systems
npx github:BlackOwl242/uxui-studio brands search "dark developer issue tracker"

# Print a brand's full DESIGN.md (or compiled calibrated CSS tokens)
npx github:BlackOwl242/uxui-studio brands show linear
npx github:BlackOwl242/uxui-studio brands show stripe --tokens

# One-command scaffold: full DESIGN.md + calibrated Light/Dark uxui-tokens.css + Stop hook
npx github:BlackOwl242/uxui-studio brands use linear --hooks

# Optional: generate standalone per-project /uxui-brand-<slug> slash skill without bloating global skills
npx github:BlackOwl242/uxui-studio brands install-skill linear stripe --project
```

Every scaffolded brand preserves the authentic `DESIGN.md` grammar (including YAML frontmatter for Google Stitch compatibility) while auto-compiling a zero-warning `uxui-tokens.css` with `color-scheme: light/dark`, OLED-safe pure-hex calibration, Vietnamese/Latin font fallback safety, and Emil Kowalski `--ease-ui` motion curves.

---

## What it catches

Most prompt snippets stop at *"use clean modern styling."* UX/UI Studio gives your agent hard constraints it can verify:

- **Geometry that lines up optically.** Nested corners follow `R_outer = R_inner + padding`. Spacing runs on `8n px` (`8, 16, 24, 32, 48, 64px`) with `4px` optical steps for tight icon-and-label pairs, keeping internal padding smaller than external gaps so related items stay grouped. Mobile layouts respect `375×812pt` safe zones and the bottom Home Indicator.
- **All six states, never just the populated screenshot.** Every interactive control accounts for `default`, `hover`, `focus-visible`, `active`, `loading`, and `disabled`. Data views ship with real empty states (`what this space is + why it's empty + one clear action`), skeleton loaders, and recovery paths when requests fail.
- **Dark mode built on surface luminance.** No pure `#000000` canvas, no neon accents vibrating on OLED, and no heavy black shadows on dark cards. Depth comes from progressive lighter surfaces (`#121212` base -> `#1E1E1E` card -> `#2C2C2C` floating menu) paired with desaturated accents.
- **Typography that holds up outside English.** Body copy stays left-aligned at `45–75ch` (`1.4–1.6` line-height) with Three-Ink contrast (`#1F2328` / `#59636E` / `#818B98` on light). Line-height and container width leave room for stacked Vietnamese diacritics (`ệ`, `ử`, `ẫ`), `+35%` German/French text expansion, CJK rhythm, and logical CSS properties (`ps-*`, `pe-*`) for RTL.
- **Static + Live Browser DOM auditing (zero npm dependencies).** Static source scans catch bad hex values, missing `focus-visible` rings, `100vh` mobile traps, and sub-`16px` inputs across React, Vue, Svelte, Astro, CSS, Flutter, SwiftUI, and Compose. Point the same CLI at a running dev server (`localhost:3000`) and it attaches to your local Chrome or Edge over DevTools Protocol to measure real rendered pixels: `44×44pt` hit boxes, computed WCAG 2.1 contrast ratios, pinched nested border radii, unlabeled inputs, horizontal overflow, and cramped Vietnamese diacritic line-heights:

```bash
npx github:BlackOwl242/uxui-studio recommend "fintech checkout dark"           # BM25: deal 3 calibrated Material Systems + Top 5 Brand DESIGN.md refs
npx github:BlackOwl242/uxui-studio brands search "editorial warm serif"        # BM25 search across 134 real-world brand DESIGN.md systems
npx github:BlackOwl242/uxui-studio brands use linear --hooks                   # scaffold Linear DESIGN.md + calibrated Light/Dark uxui-tokens.css
npx github:BlackOwl242/uxui-studio init --preset linear-obsidian --hooks       # scaffold uxui-tokens.css (with color-scheme), DESIGN.md & Stop hook
npx github:BlackOwl242/uxui-studio audit ./src                                 # 20-rule static Anti-Slop, Dark-Leak & Motion Craft scan
npx github:BlackOwl242/uxui-studio audit http://localhost:3000 --full          # live interactive CDP: AI tells, dark leaks, button shift, 320px drift, 4x CPU lag, Slow 3G
npx github:BlackOwl242/uxui-studio audit http://localhost:3000 --matrix        # 4-state Light/Dark x Mobile/Desktop Quad-Grid PNG
npx github:BlackOwl242/uxui-studio audit ./src --sarif > ui.sarif              # GitHub Actions code scanning
```

<p align="center">
  <img src="./assets/terminal-demo.svg" alt="Animated terminal loop: live Chromium CDP audit catches 19 pixel defects, /uxui repairs the sheet, and re-audit passes with 0 issues" width="100%" />
</p>

### Visual Redline Critique (`--annotate`)

Pass `--annotate` to draw numbered callout pins directly onto a 2x Retina screenshot over raw Chromium DevTools Protocol (`node:http`, zero npm packages), giving multimodal coding agents exact visual + coordinate feedback:

| Live Redline on Default AI Output (`19` findings) | Rebuilt with `/uxui` (`0` issues · WCAG AA Pass) |
|---|---|
| ![Mobile checkout screen annotated with 6 redline callout pins catching 1.91:1 low contrast, 1.04 clipped Vietnamese line-height, and 34px inputs](./assets/redline-before.png) | ![Rebuilt mobile checkout screen verified at 0 issues across 21 DOM elements](./assets/redline-after.png) |

### 4-State Matrix Inspection (`--matrix`) & True Backdrop Contrast

In `v1.3.0`, `--matrix` sweeps **Mobile Light (`375×812`), Mobile Dark, Desktop Light (`1440×900`), and Desktop Dark** plus real CDP `Tab` focus-ring checks in a single headless Chrome session (`~2.5s`), while two-pass `<canvas>` `p20` backdrop sampling (`TRUE_PIXEL_CONTRAST`) measures actual rendered contrast over photos, gradients, and `backdrop-filter: blur()` glass alongside DOM aesthetic geometry (`GRAY_SOUP_DETECTED`, `PROXIMITY_VIOLATION`, `ALIGNMENT_DRIFT`):

<p align="center">
  <img src="./assets/matrix-showcase.png" alt="4-State Matrix Inspection comparing Mobile Light, Mobile Dark, Desktop Light, and Desktop Dark in a single 2x Retina studio board" width="100%" />
</p>

---

## Supported tools & stacks

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/ecosystem-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/ecosystem-light.svg" />
    <img alt="24 supported AI coding agents, design tools, and UI frameworks" src="./assets/ecosystem-dark.svg" width="100%" />
  </picture>
</p>

Works wherever your agent reads `plugin.json` or `SKILL.md` files: **Google Antigravity**, **Claude Code**, **Cursor**, **OpenAI Codex**, **GitHub Copilot**, **VS Code**, **Windsurf**, and **Zed**, generating and auditing UI across **Figma**, **Framer**, **Storybook**, **Penpot**, **React**, **Next.js**, **Vue**, **Nuxt**, **Svelte**, **Astro**, **Tailwind CSS** (`v3` & `v4`), **shadcn/ui**, **Radix UI**, **Flutter**, **SwiftUI**, and **Jetpack Compose**.

---

## Installation

### One-line install for any coding agent (`npx`)

Auto-detects your project or global setup across **Google Antigravity**, **Claude Code**, **Cursor**, **OpenAI Codex**, **GitHub Copilot**, **VS Code**, **Windsurf**, and **Zed** with zero external dependencies:

```bash
# Install into the current project (.agents/skills, plus .claude / .cursor if present)
npx github:BlackOwl242/uxui-studio install

# Or install globally across every coding agent detected on your machine
npx github:BlackOwl242/uxui-studio install --global
```

Target specific harnesses or verify your environment at any time:

```bash
npx github:BlackOwl242/uxui-studio install --global --agents claude,cursor,codex
npx github:BlackOwl242/uxui-studio doctor
```

### Native Antigravity CLI & `skills.sh`

```bash
# Google Antigravity native plugin CLI
agy plugin install https://github.com/BlackOwl242/uxui-studio

# Or via the skills.sh ecosystem
npx skills add BlackOwl242/uxui-studio
```

### Zero-Dependency MCP Server (`uxui-studio mcp`)

Expose 11 MCP tools (`uxui_recommend_system`, `uxui_list_brand_categories`, `uxui_search_brands`, `uxui_get_brand_design_md`, `uxui_apply_brand`, `uxui_init_contract`, `uxui_audit_live`, `uxui_audit_matrix`, `uxui_audit_static`, `uxui_list_skills`, `uxui_read_skill`) directly to any MCP-compatible agent over `stdio` so it locks a calibrated Material System or one of 134 real-world Brand `DESIGN.md` systems first and verifies its own live `localhost` renders automatically until every counter hits `0`:

```bash
# Claude Code
claude mcp add uxui-studio -- npx -y github:BlackOwl242/uxui-studio mcp
```

Or add to `mcp_config.json` / `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "uxui-studio": {
      "command": "npx",
      "args": ["-y", "github:BlackOwl242/uxui-studio", "mcp"]
    }
  }
}
```

#### Try & Inspect on Glama

You can also view the **[BlackOwl242/uxui-studio MCP server listing on Glama](https://glama.ai/mcp/servers/BlackOwl242/uxui-studio)** to:

- browse all 11 server tools (`uxui_recommend_system`, `uxui_list_brand_categories`, `uxui_search_brands`, `uxui_get_brand_design_md`, `uxui_apply_brand`, `uxui_init_contract`, `uxui_audit_live`, `uxui_audit_matrix`, `uxui_audit_static`, `uxui_list_skills`, `uxui_read_skill`) and check its quality score
- test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)

---

## GitHub Action

Gate pull requests against WCAG contrast regressions, removed focus rings, cramped hit targets, and pinched radii with [`action.yml`](./action.yml):

```yaml
- name: Audit UI & Accessibility
  uses: BlackOwl242/uxui-studio@v1
  with:
    target: ./src
    sarif-file: uxui-results.sarif
```

For live rendered checks against a preview server or built HTML page:

```yaml
- name: Live Chromium Redline Check
  uses: BlackOwl242/uxui-studio@v1
  with:
    target: http://localhost:3000
    live: "true"
    viewport: "mobile"
    annotate-file: artifacts/uxui-redline.png
```

---

## What's inside

Dumping a megabyte of design rules into a system prompt wrecks both latency and instruction following. UX/UI Studio splits the knowledge into three layers: `~3 KB` of YAML headers at startup, `4–6 KB` when a skill activates, and `1.25 MB` of deep reference manuals pulled in only for the specific problem in front of your agent.

| Skill | What your agent learns from it | Reference manual |
|---|---|---|
| [`uxui`](./skills/uxui/SKILL.md) | Master `/uxui` router, 5-phase anti-slop workflow, BM25 Material lock, and core UI math cheatsheet | `master-cheatsheet-and-index.md` |
| [`uxui-brand-systems`](./skills/uxui-brand-systems/SKILL.md) | **134 real-world brand `DESIGN.md` systems** across 11 categories (`VoltAgent/awesome-design-md`), interactive category-to-brand picker, calibrated CSS compiler, and on-demand `uxui-brand-<slug>` project skill generator | `brand-catalog-directory.md` *(134 brands)* |
| [`uxui-motion-and-craft`](./skills/uxui-motion-and-craft/SKILL.md) | Motion engineering (`ease-out`, `<300ms`, zero animation on shortcuts, pure CSS `linear()` springs, zero button click shift) and `/uxui break` stress testing | `motion-and-interaction-craft.md` |
| [`uxui-laws-and-psychology`](./skills/uxui-laws-and-psychology/SKILL.md) | 14 UX laws (Fitts, Hick, Jakob, Miller `7±2`, Proximity, Von Restorff, Peak-End, Tesler, Doherty `<400ms`) and multi-state planning | `module-01-laws-and-glossary.md` *(15 topics)* |
| [`uxui-grid-layout-spacing`](./skills/uxui-grid-layout-spacing/SKILL.md) | `4/8/12` column grids, `8pt` spacing, concentric radii, `375×812pt` iOS safe areas, stripping container clutter, bento grids, and 15 hero layouts | `module-02-grids-layouts-spacing.md` *(13 topics)* |
| [`uxui-typography-and-color`](./skills/uxui-typography-and-color/SKILL.md) | Left-aligned readability, vetted UI fonts, `i18n` diacritic/CJK/RTL rules, Three-Ink hierarchy, `60-30-10` color balance, and `#121212 -> #383838` dark mode | `module-03-typography.md` · `module-04-color-and-dark-mode.md` *(15 topics)* |
| [`uxui-components-buttons-cards`](./skills/uxui-components-buttons-cards/SKILL.md) | `S/M/L` button anatomy (`2:1` padding, one primary CTA, 6 states), `44×44pt` thumb targets, 5-tier segmented controls, 6 icon laws, and clean card density | `module-05-core-components.md` *(14 topics)* |
| [`uxui-navigation-and-patterns`](./skills/uxui-navigation-and-patterns/SKILL.md) | Topbars (`<=6–8` items), mega menus, collapsible SaaS sidebars, mobile tab bars (`3–5`), search UX, and choosing between modals, sheets, grids, carousels, radios, and dropdowns | `module-06-navigation-search-patterns.md` *(12 topics)* |
| [`uxui-forms-states-uxwriting`](./skills/uxui-forms-states-uxwriting/SKILL.md) | Single-column forms, `>=16px` inputs, `#79747E` (`>=3:1`) borders, `(Optional)` vs `*`, empty states, skeletons, optimistic UI, and `Bad -> Good -> Great` UX copy | `module-07-forms-and-states.md` · `module-08-ux-writing.md` *(13 topics)* |
| [`uxui-clean-polish-qa`](./skills/uxui-clean-polish-qa/SKILL.md) | 35 side-by-side `Do vs Don't` UI fixes, the Squint Test, gray-count discipline, hairline vs shadow calibration, and `audit_ui_tokens.mjs` | `module-09-clean-ui-qa-checklist.md` *(35 topics)* |
| [`uxui-redesign-figma-systems`](./skills/uxui-redesign-figma-systems/SKILL.md) | 7 full before/after product redesign teardowns, 3-tier W3C design tokens, modern visual directions, and step-by-step Figma progressive blur, glow, and 3D glass recipes | `module-10-redesign-case-studies.md` · `module-11-figma-systems-trends.md` *(17 topics)* |
| [`uxui-portfolio-and-resources`](./skills/uxui-portfolio-and-resources/SKILL.md) | Outcome-driven senior case study structure, free vs paid design tool matrices, and a curated directory of 150+ typography, color, icon, 3D, and motion sites | `module-12-portfolio-and-resources.md` *(8 topics)* |

---

## Tiếng Việt

Nhờ AI dựng giao diện thì nhanh, nhưng gần như lần nào mở trình duyệt lên bạn cũng phải tự ngồi dọn lại một đống lỗi quen mặt: thẻ lồng trong thẻ ba bốn lớp, góc bo trong cấn vào góc bo ngoài, đoạn văn bốn dòng căn giữa lởm chởm, ô nhập `14px` không có nhãn làm Safari trên iPhone tự phóng to màn hình, chữ tiếng Việt như `ể`, `ệ`, `ẫ` bị xén mất dấu vì `line-height` quá khít, hay hộp thoại xoá dữ liệu chỉ hỏi cụt lủn *"Bạn có chắc không? [Có] [Không]"*.

Designer cứng tay không sửa những chỗ đó bằng cảm tính. Họ làm theo con số và nguyên tắc rõ ràng: góc bo đồng tâm (`R_ngoài = R_trong + padding`), nhịp khoảng cách `8pt`, mỗi màn hình chỉ giữ một nút chính tô đặc, chữ nội dung căn trái trong khoảng `45–75` ký tự với ba sắc độ chữ tách bạch, vùng chạm tối thiểu `44pt`, và chế độ tối nâng lớp bằng độ sáng bề mặt (`#121212` -> `#1E1E1E` -> `#2C2C2C`) thay vì đổ bóng đen lên nền `#000000`.

**UX/UI Studio v2.2** đưa trực tiếp con mắt nghề đó vào coding agent của bạn (**Google Antigravity, Claude Code, Cursor, OpenAI Codex, GitHub Copilot, VS Code, Windsurf, Zed**). Bộ công cụ viết bằng TypeScript thuần không phụ thuộc thư viện ngoài, gồm **12 skill** (nổi bật với `uxui-brand-systems` chọn tương tác theo 11 danh mục và `uxui-motion-and-craft` / `/uxui break`), bộ tìm kiếm **BM25 Design Intelligence** trên **16 hệ chất liệu** kết hợp kho **134 hệ thống `DESIGN.md` thực chiến** từ [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (Linear, Stripe, Vercel, Claude, Apple, Airbnb, Spotify, Supabase, Cursor... nén offline `680 KB`, hỗ trợ sinh skill lẻ `uxui-brand-<slug>` theo từng dự án), **11 công cụ MCP**, **20 cổng phản xạ quét tĩnh** và trình kiểm định tương tác thực tế trên Chrome CDP (`--full` & `--matrix`: đo AI tells, rò nền trắng dark mode, nút giật ngang khi click, tràn ngang `320px`, bóp `4× CPU` bắt lag, giả lập `Slow 3G` bắt FOUC và đo tương phản pixel thật trên kính mờ/ảnh).

### Cài đặt 1 dòng cho mọi công cụ

```bash
# Cài cho dự án hiện tại (.agents/skills, .claude, .cursor)
npx github:BlackOwl242/uxui-studio install

# Cài toàn cục cho mọi AI Agent đang có trên máy (Antigravity, Claude, Cursor, Codex, Windsurf...)
npx github:BlackOwl242/uxui-studio install --global

# Hoặc cài trực tiếp qua Antigravity CLI
agy plugin install https://github.com/BlackOwl242/uxui-studio
```

### Cách gọi

Bạn không cần nhớ tên từng skill lẻ. Gõ `/uxui` trước yêu cầu (hoặc cứ mô tả bình thường, agent sẽ tự khớp skill phù hợp):

```text
/uxui-brand-systems fintech
/uxui-brand-systems linear dựng trang pricing dark mode chuẩn DESIGN.md của Linear và kiểm định về 0 lỗi
/uxui dựng trang thanh toán gói Pro có đổi chu kỳ tháng/năm và lịch sử hoá đơn
/uxui audit src/components
/uxui redesign src/features/checkout
/uxui system apps/web
/uxui copy src/auth
```

---

## Local development

```bash
npm run build                                    # compile src/*.ts -> dist/*.mjs (zero dependencies)
npm run validate                                 # check plugin.json, 11 SKILL.md headers, and links
npm run doctor                                   # inspect detected agents and local headless browser
npm run audit:ui -- ./src                        # static source scan
npm run audit:ui -- http://localhost:3000        # live Chromium CDP pixel & WCAG contrast audit
npm run sync                                     # build, validate, and sync into Google Antigravity
```

## License & Attribution

[MIT](./LICENSE)

Real-world brand `DESIGN.md` collection bundled offline from [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) under the [MIT License](./assets/AWESOME-DESIGN-MD-LICENSE.txt).
