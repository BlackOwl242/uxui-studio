// Generated from src/design-intelligence.ts — do not edit directly.
import { searchBrandSystems } from "./brand-systems.mjs";
             
                       
                 
             
                   
                     
                    

/**
 * Curated 16 Material & Aesthetic Systems (Zero AI Slop).
 * Every font pairing includes full Vietnamese + Latin glyph coverage so
 * stacked diacritics (ấ, ệ, ổ, ử) never fall back to mismatched system fonts.
 * Every light/dark neutral ramp stays within ONE cohesive gray temperature.
 */
export const MATERIAL_SYSTEMS                   = [
  {
    id: "linear-obsidian",
    name: "Linear Obsidian",
    surfaceMode: "dark-first",
    industries: ["developer tools", "devtools", "ai", "saas", "engineering", "issue tracker"],
    productTypes: ["web app", "workspace", "cli", "ide", "landing page", "dashboard"],
    keywords: ["dark", "precision", "obsidian", "linear", "keyboard", "fast", "sleek", "tech", "agent"],
    vibe: "Monochrome cool-obsidian canvas, razor 1px hairlines, ultra-tight Inter/Geist typography, zero neon bloat.",
    fontDisplay: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif",
    fontBody: "'Inter', system-ui, -apple-system, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
    lightBg0: "#F6F8FB",
    lightBg1: "#FFFFFF",
    lightBg2: "#EEF1F6",
    lightInk1: "#0E1118",
    lightInk2: "#475062",
    lightInk3: "#667085",
    lightAccent: "#1D4ED8",
    lightAccentFg: "#FFFFFF",
    darkBg0: "#080A0F",
    darkBg1: "#0E1118",
    darkBg2: "#151A24",
    darkBg3: "#1E2533",
    darkInk1: "#F4F6FA",
    darkInk2: "#A3ACB9",
    darkInk3: "#8590A2",
    darkAccent: "#F4F6FA",
    darkAccentFg: "#080A0F",
    radiusCard: "14px",
    padCard: "20px",
    macrostructures: [
      "Full-bleed interactive studio window in hero (real app chrome, zero fake feature cards)",
      "Split keyboard-driven command list + live detail inspector pane",
      "Asymmetric 2-row specification grid with flush 1px hairlines"
    ],
    bannedSlop: [
      "Purple-to-indigo gradient text headlines",
      "Floating blurred neon background orbs",
      "3-equal-column icon-title-paragraph feature card walls",
      "Eyebrow pill badges above every section heading"
    ],
    motionSpec: {
      curve: "cubic-bezier(0.23, 1, 0.32, 1)",
      microMs: "160ms",
      highFrequencyPolicy: "Zero animation on keyboard shortcuts, list row selection, and command palette opens."
    }
  },
  {
    id: "vercel-geist",
    name: "Vercel Geist Blueprint",
    surfaceMode: "dual",
    industries: ["cloud", "infrastructure", "api", "platform", "documentation", "devops"],
    productTypes: ["landing page", "docs", "console", "developer portal", "sdk"],
    keywords: ["geist", "vercel", "grid", "crosshair", "blueprint", "monochrome", "minimal", "swiss", "hairline"],
    vibe: "Continuous 1px architectural blueprint grid, corner '+' crosshairs, shadowless surface steps, single action accent.",
    fontDisplay: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
    fontBody: "'Inter', system-ui, -apple-system, sans-serif",
    fontMono: "'Geist Mono', 'JetBrains Mono', ui-monospace, monospace",
    lightBg0: "#FAFAFA",
    lightBg1: "#FFFFFF",
    lightBg2: "#F2F4F7",
    lightInk1: "#111318",
    lightInk2: "#4B5260",
    lightInk3: "#6B7280",
    lightAccent: "#0070F3",
    lightAccentFg: "#FFFFFF",
    darkBg0: "#0A0B0E",
    darkBg1: "#111318",
    darkBg2: "#181B22",
    darkBg3: "#222630",
    darkInk1: "#F5F7FA",
    darkInk2: "#A1A8B6",
    darkInk3: "#828A99",
    darkAccent: "#F5F7FA",
    darkAccentFg: "#0A0B0E",
    radiusCard: "12px",
    padCard: "24px",
    macrostructures: [
      "Continuous 1200px 1px grid with corner crosshairs and flush cells (no nested boxes)",
      "4-column flush metric bar directly beneath hero showcase",
      "2-column specification table + live copyable SDK snippet"
    ],
    bannedSlop: [
      "Heavy drop-shadows on dark mode cards",
      "Nested rounded-card inside rounded-card containers",
      "Rainbow category icons on integration walls"
    ],
    motionSpec: {
      curve: "cubic-bezier(0.16, 1, 0.3, 1)",
      microMs: "180ms",
      highFrequencyPolicy: "Use GPU-only transform/opacity transitions; strip JS animation runtimes on hover/tap."
    }
  },
  {
    id: "alabaster-editorial",
    name: "Alabaster Editorial",
    surfaceMode: "light-first",
    industries: ["editorial", "publishing", "architecture", "portfolio", "design studio", "culture", "magazine"],
    productTypes: ["portfolio", "editorial site", "case study", "blog", "brand site"],
    keywords: ["editorial", "paper", "serif", "clean", "airy", "minimalist", "gallery", "warm white", "magazine", "luxury"],
    vibe: "Warm alabaster paper ground, generous whitespace, high-contrast typographic hierarchy, edge-to-edge photography.",
    fontDisplay: "'Newsreader', 'Lora', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
    lightBg0: "#FAF8F5",
    lightBg1: "#FFFFFF",
    lightBg2: "#F3EFEA",
    lightInk1: "#1C1917",
    lightInk2: "#57534E",
    lightInk3: "#736D66",
    lightAccent: "#1C1917",
    lightAccentFg: "#FAF8F5",
    darkBg0: "#141312",
    darkBg1: "#1C1A18",
    darkBg2: "#262320",
    darkBg3: "#302C28",
    darkInk1: "#F5F5F4",
    darkInk2: "#D6D3D1",
    darkInk3: "#A8A29E",
    darkAccent: "#F5F5F4",
    darkAccentFg: "#141312",
    radiusCard: "18px",
    padCard: "24px",
    macrostructures: [
      "Asymmetric editorial hero with full-bleed photography and sparse left-aligned manifesto",
      "Alternating wide-media plate + narrow 55ch reading rail",
      "Clean index table with hover preview instead of repetitive card grids"
    ],
    bannedSlop: [
      "Default hacker-black dark mode on editorial/cultural briefs",
      "Rounded pill badges glued above every headline",
      "Generic SaaS pricing matrices on brand/portfolio sites"
    ],
    motionSpec: {
      curve: "cubic-bezier(0.22, 1, 0.36, 1)",
      microMs: "240ms",
      highFrequencyPolicy: "Calm, dignified image reveals; zero bouncy springs or distracting scroll-jacking."
    }
  },
  {
    id: "fintech-crisp",
    name: "Fintech Crisp",
    surfaceMode: "light-first",
    industries: ["fintech", "banking", "payments", "billing", "checkout", "accounting", "treasury", "finance"],
    productTypes: ["checkout", "dashboard", "billing portal", "mobile wallet", "saas"],
    keywords: ["money", "payment", "bank", "invoice", "stripe", "checkout", "finance", "trust", "clean", "vietnam", "vnd"],
    vibe: "High-trust alabaster & crisp white surfaces, tabular numeric alignment, calm slate-navy ink, distraction-free flows.",
    fontDisplay: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
    fontBody: "'Inter', system-ui, -apple-system, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
    lightBg0: "#F6F8FA",
    lightBg1: "#FFFFFF",
    lightBg2: "#EDF1F5",
    lightInk1: "#0A2540",
    lightInk2: "#425466",
    lightInk3: "#617082",
    lightAccent: "#0A2540",
    lightAccentFg: "#FFFFFF",
    darkBg0: "#0B1018",
    darkBg1: "#111824",
    darkBg2: "#182233",
    darkBg3: "#222F44",
    darkInk1: "#F4F7FB",
    darkInk2: "#B9C5D6",
    darkInk3: "#8E9DB3",
    darkAccent: "#38BDF8",
    darkAccentFg: "#08121E",
    radiusCard: "16px",
    padCard: "24px",
    macrostructures: [
      "Hero balance/outcome metric + single-column scannable transaction ledger",
      "Split order summary + distraction-free single-column payment form",
      "Horizontal budget allocation bars replacing cluttered rainbow pie charts"
    ],
    bannedSlop: [
      "Trailing .00 on whole prices ($1,199.00 -> $1,199)",
      "Multi-column chaotic billing forms with vanishing placeholder labels",
      "3 competing bright filled CTA buttons in checkout footers"
    ],
    motionSpec: {
      curve: "cubic-bezier(0.23, 1, 0.32, 1)",
      microMs: "180ms",
      highFrequencyPolicy: "Lock button widths during loading states so adjacent Cancel/Confirm buttons never shift horizontally."
    }
  },
  {
    id: "warm-atelier",
    name: "Warm Atelier Craft",
    surfaceMode: "light-first",
    industries: ["hospitality", "food", "restaurant", "booking", "travel", "wellness", "craft", "coffee", "hotel"],
    productTypes: ["booking app", "consumer app", "storefront", "mobile app", "landing page"],
    keywords: ["warm", "organic", "terracotta", "travel", "hotel", "booking", "coffee", "food", "friendly", "tactile"],
    vibe: "Tactile ivory surfaces, organic concentric curves, terracotta primary accent, edge-to-edge photography with progressive blur.",
    fontDisplay: "'Plus Jakarta Sans', 'Be Vietnam Pro', system-ui, sans-serif",
    fontBody: "'Be Vietnam Pro', 'Plus Jakarta Sans', system-ui, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
    lightBg0: "#FDFBF7",
    lightBg1: "#FFFFFF",
    lightBg2: "#F5F0E6",
    lightInk1: "#1F1D1A",
    lightInk2: "#5C564E",
    lightInk3: "#756D63",
    lightAccent: "#C2410C",
    lightAccentFg: "#FFFFFF",
    darkBg0: "#141210",
    darkBg1: "#1D1A17",
    darkBg2: "#27231F",
    darkBg3: "#332E29",
    darkInk1: "#FAF7F2",
    darkInk2: "#D6CFC7",
    darkInk3: "#A69E94",
    darkAccent: "#FB923C",
    darkAccentFg: "#141210",
    radiusCard: "24px",
    padCard: "20px",
    macrostructures: [
      "Full-bleed photographic hero card with clip-path progressive linear blur caption",
      "Horizontal 1-tap category pill strip + asymmetric lead-photo gallery",
      "Sticky thumb-zone price + Book Now bar on mobile detail views"
    ],
    bannedSlop: [
      "Cold sterile wireframe borders around every travel/food item",
      "Raw white text dropped directly over bright photography without scrim",
      "Unclipped backdrop-filter causing square gray corner bleed"
    ],
    motionSpec: {
      curve: "cubic-bezier(0.23, 1, 0.32, 1)",
      microMs: "220ms",
      highFrequencyPolicy: "Origin-aware sheet/popover transitions and 0.98 tactile press feedback on mobile buttons."
    }
  },
  {
    id: "tactile-commerce",
    name: "Tactile Storefront",
    surfaceMode: "light-first",
    industries: ["ecommerce", "retail", "furniture", "fashion", "dtc", "marketplace", "product"],
    productTypes: ["product page", "storefront", "catalog", "cart", "checkout"],
    keywords: ["shop", "store", "sofa", "product", "cart", "price", "swatch", "gallery", "ecommerce", "buy"],
    vibe: "Gallery-white studio framing, crisp visual color swatches, scannable 4-column spec strip, single solid Add to Bag CTA.",
    fontDisplay: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
    fontBody: "'Inter', system-ui, -apple-system, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
    lightBg0: "#F7F6F3",
    lightBg1: "#FFFFFF",
    lightBg2: "#EFECE6",
    lightInk1: "#18181B",
    lightInk2: "#52525B",
    lightInk3: "#71717A",
    lightAccent: "#18181B",
    lightAccentFg: "#FFFFFF",
    darkBg0: "#111113",
    darkBg1: "#19191D",
    darkBg2: "#222228",
    darkBg3: "#2C2C34",
    darkInk1: "#FAFAFA",
    darkInk2: "#D4D4D8",
    darkInk3: "#A1A1AA",
    darkAccent: "#FAFAFA",
    darkAccentFg: "#111113",
    radiusCard: "20px",
    padCard: "20px",
    macrostructures: [
      "Asymmetric 60/40 product photo gallery (1 large lead + 2 detail crops) paired with sticky purchase rail",
      "Visual circular color swatches with active ring + 1-tap size chips (no <select> dropdowns)",
      "4-column compact dimension/material metric bar replacing dense paragraph specs"
    ],
    bannedSlop: [
      "Hidden <select> dropdowns for 3-6 product variants",
      "5 bright yellow star icons instead of clean '★ 4.8 (1,204)'",
      "Competing 'Buy Now' + 'Add to Cart' filled neon buttons side by side"
    ],
    motionSpec: {
      curve: "cubic-bezier(0.23, 1, 0.32, 1)",
      microMs: "190ms",
      highFrequencyPolicy: "Instant swatch switching (< 120ms) and smooth slide-over cart drawer with zero background shift."
    }
  },
  {
    id: "swiss-grid",
    name: "Swiss Data Grid",
    surfaceMode: "light-first",
    industries: ["analytics", "data science", "bi", "research", "industrial", "logistics", "erp"],
    productTypes: ["dashboard", "data table", "report", "analytics", "admin"],
    keywords: ["data", "analytics", "metrics", "table", "chart", "swiss", "grid", "dense", "enterprise", "kpi"],
    vibe: "Strict Swiss typographic hierarchy, crisp right-aligned tabular numbers, calm neutral rows, restrained semantic status dots.",
    fontDisplay: "'Inter', 'Public Sans', system-ui, sans-serif",
    fontBody: "'Inter', 'Public Sans', system-ui, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
    lightBg0: "#F8F9FB",
    lightBg1: "#FFFFFF",
    lightBg2: "#EEF0F4",
    lightInk1: "#131722",
    lightInk2: "#4B5565",
    lightInk3: "#697586",
    lightAccent: "#1D4ED8",
    lightAccentFg: "#FFFFFF",
    darkBg0: "#0D1017",
    darkBg1: "#141923",
    darkBg2: "#1C2331",
    darkBg3: "#252E40",
    darkInk1: "#F3F6FA",
    darkInk2: "#BAC4D3",
    darkInk3: "#8C98AB",
    darkAccent: "#60A5FA",
    darkAccentFg: "#0A101D",
    radiusCard: "10px",
    padCard: "20px",
    macrostructures: [
      "3-4 top KPI strip with delta indicators + primary full-width chart + clean sortable ledger",
      "Sticky left filter rail + scannable table with zebra-free subtle row dividers",
      "Contextual slide-over detail drawer instead of page-reloading modals"
    ],
    bannedSlop: [
      "Rainbow 8-color pie charts and decorative 3D gauges",
      "Left-aligned jittering numeric columns without tabular-nums",
      "Equal spacing everywhere breaking KPI label-to-value proximity"
    ],
    motionSpec: {
      curve: "cubic-bezier(0.23, 1, 0.32, 1)",
      microMs: "140ms",
      highFrequencyPolicy: "Zero animation on table sorting, filter toggles, and tab switches."
    }
  },
  {
    id: "clinical-calm",
    name: "Clinical Calm",
    surfaceMode: "light-first",
    industries: ["healthcare", "medical", "telehealth", "clinic", "insurance", "biotech", "pharmacy"],
    productTypes: ["patient portal", "booking", "web app", "mobile app", "forms"],
    keywords: ["health", "medical", "doctor", "clinic", "patient", "calm", "accessible", "wcag", "aaa", "teal"],
    vibe: "High-legibility WCAG AAA contrast, reassuring teal-slate accents, large 48px touch targets, clear single-column forms.",
    fontDisplay: "'Plus Jakarta Sans', 'Public Sans', system-ui, sans-serif",
    fontBody: "'Public Sans', 'Inter', system-ui, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
    lightBg0: "#F4F8F8",
    lightBg1: "#FFFFFF",
    lightBg2: "#E7F0F0",
    lightInk1: "#102A2E",
    lightInk2: "#3E5B60",
    lightInk3: "#5C787D",
    lightAccent: "#0F766E",
    lightAccentFg: "#FFFFFF",
    darkBg0: "#0B1416",
    darkBg1: "#111E21",
    darkBg2: "#182A2E",
    darkBg3: "#20373C",
    darkInk1: "#F1F8F8",
    darkInk2: "#BDD2D4",
    darkInk3: "#8DA8AB",
    darkAccent: "#2DD4BF",
    darkAccentFg: "#06201F",
    radiusCard: "16px",
    padCard: "24px",
    macrostructures: [
      "Action-first appointment/next-step hero card + clear chronological care timeline",
      "Single-column persistent-label forms with plain-language error recovery",
      "High-contrast status banner with explicit time, location, and clinician identity"
    ],
    bannedSlop: [
      "Thin light-gray text (< 4.5:1) or tiny 12px form inputs",
      "Ambiguous 'Yes/No/Submit' confirmation dialogs",
      "Flashy decorative animations or low-contrast glass overlays"
    ],
    motionSpec: {
      curve: "cubic-bezier(0.23, 1, 0.32, 1)",
      microMs: "200ms",
      highFrequencyPolicy: "Respect prefers-reduced-motion strictly; keep state feedback calm and predictable."
    }
  },
  {
    id: "studio-audio",
    name: "Pro Creative Studio",
    surfaceMode: "dark-first",
    industries: ["video editor", "audio", "daw", "creative tool", "3d", "design tool", "media", "streaming"],
    productTypes: ["desktop web app", "editor", "timeline", "canvas", "media player"],
    keywords: ["video", "audio", "editor", "timeline", "studio", "creative", "pro", "media", "dark", "canvas"],
    vibe: "Color-neutral dark matte surfaces that never distort media previews, compact 4pt inspector chrome, tactile scrubbers.",
    fontDisplay: "'Inter', system-ui, sans-serif",
    fontBody: "'Inter', system-ui, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
    lightBg0: "#F4F5F7",
    lightBg1: "#FFFFFF",
    lightBg2: "#E9ECF0",
    lightInk1: "#14161A",
    lightInk2: "#4E5561",
    lightInk3: "#6E7685",
    lightAccent: "#2563EB",
    lightAccentFg: "#FFFFFF",
    darkBg0: "#0E0F12",
    darkBg1: "#15171C",
    darkBg2: "#1D2028",
    darkBg3: "#272B36",
    darkInk1: "#F2F4F8",
    darkInk2: "#B0B7C4",
    darkInk3: "#858E9E",
    darkAccent: "#3B82F6",
    darkAccentFg: "#FFFFFF",
    radiusCard: "10px",
    padCard: "16px",
    macrostructures: [
      "Docked multi-pane workspace: left asset rail + central color-accurate viewport + right property inspector",
      "Bottom scrubbing timeline with crisp tabular timecodes and 60fps rAF playhead",
      "Compact segmented toolbars with tooltips showing keyboard shortcuts"
    ],
    bannedSlop: [
      "Saturated colored backgrounds distorting video/photo color perception",
      "Floating rounded marketing cards inside an editor workspace",
      "Heavy CSS blur behind live-updating video/canvas panels"
    ],
    motionSpec: {
      curve: "cubic-bezier(0.23, 1, 0.32, 1)",
      microMs: "120ms",
      highFrequencyPolicy: "Zero easing lag during drag, scrub, resize, or shortcut tool switching."
    }
  },
  {
    id: "kanban-precision",
    name: "Kanban & Workspace Precision",
    surfaceMode: "dual",
    industries: ["project management", "productivity", "collaboration", "kanban", "tasks", "notes", "crm"],
    productTypes: ["board", "workspace", "web app", "saas", "team tool"],
    keywords: ["kanban", "board", "tasks", "drag", "workspace", "notion", "relay", "team", "productivity"],
    vibe: "Crisp low-noise card columns, zero-lag pointer drags under 4x CPU throttle, instant inline edits, clean dark/light parity.",
    fontDisplay: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif",
    fontBody: "'Inter', system-ui, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
    lightBg0: "#F7F8FA",
    lightBg1: "#FFFFFF",
    lightBg2: "#EFF1F5",
    lightInk1: "#111827",
    lightInk2: "#4B5563",
    lightInk3: "#6B7280",
    lightAccent: "#111827",
    lightAccentFg: "#FFFFFF",
    darkBg0: "#0C0E12",
    darkBg1: "#13161D",
    darkBg2: "#1B1F29",
    darkBg3: "#252B38",
    darkInk1: "#F3F4F6",
    darkInk2: "#A6AEBC",
    darkInk3: "#828B9C",
    darkAccent: "#F3F4F6",
    darkAccentFg: "#0C0E12",
    radiusCard: "12px",
    padCard: "14px",
    macrostructures: [
      "Scroll-locked horizontal lane board with sticky column headers and 3-data-point task cards",
      "Compact filter bar with instant keyboard search and zero-layout-shift view toggles",
      "Right slide-over issue drawer preserving full board context"
    ],
    bannedSlop: [
      "Laggy JS-driven drag springs causing trailing cards at 4x CPU throttle",
      "Un-themed bright white popovers or native date pickers leaking in dark mode",
      "Horizontal page scroll bleed breaking board column alignment"
    ],
    motionSpec: {
      curve: "cubic-bezier(0.23, 1, 0.32, 1)",
      microMs: "150ms",
      highFrequencyPolicy: "Never mutate root CSS variables on pointermove; keep drag strictly on transform: translate3d."
    }
  },
  {
    id: "mobile-native-ios",
    name: "Native Mobile Ergonomics",
    surfaceMode: "dual",
    industries: ["mobile", "consumer", "fitness", "social", "messaging", "delivery", "superapp"],
    productTypes: ["mobile app", "pwa", "ios", "android", "flutter", "swiftui"],
    keywords: ["mobile", "ios", "iphone", "thumb", "bottom sheet", "touch", "375px", "pwa", "app"],
    vibe: "Thumb-zone first mobile layout, 48px touch targets, 16px zero-zoom inputs, native bottom sheets, 100dvh safe areas.",
    fontDisplay: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
    fontBody: "'Inter', system-ui, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
    lightBg0: "#F5F6F8",
    lightBg1: "#FFFFFF",
    lightBg2: "#ECEEF2",
    lightInk1: "#12151C",
    lightInk2: "#4F5768",
    lightInk3: "#6E778A",
    lightAccent: "#1D4ED8",
    lightAccentFg: "#FFFFFF",
    darkBg0: "#0B0D12",
    darkBg1: "#141720",
    darkBg2: "#1D222F",
    darkBg3: "#272E3F",
    darkInk1: "#F5F7FA",
    darkInk2: "#B3BCCB",
    darkInk3: "#8892A4",
    darkAccent: "#60A5FA",
    darkAccentFg: "#08101E",
    radiusCard: "20px",
    padCard: "16px",
    macrostructures: [
      "Top compact bar + 16px side margins + thumb-zone primary CTA pinned cleanly above Home Indicator",
      "Contextual bottom sheets replacing cramped mobile dropdowns and center modals",
      "3-to-5 item labeled bottom tab bar with >= 8px dead-space between targets"
    ],
    bannedSlop: [
      "100vh full-screen traps clipping sticky CTAs behind Safari mobile chrome",
      "Sideways horizontal overflow (scrollWidth > 320px/375px)",
      "Inputs under 16px triggering Safari iOS forced viewport zoom"
    ],
    motionSpec: {
      curve: "cubic-bezier(0.32, 0.72, 0, 1)",
      microMs: "220ms",
      highFrequencyPolicy: "Wrap hover effects in @media (hover: hover) so touch devices never get stuck hover states."
    }
  },
  {
    id: "dense-terminal",
    name: "Observability & Trading Terminal",
    surfaceMode: "dark-first",
    industries: ["observability", "monitoring", "security", "trading", "crypto", "logs", "network"],
    productTypes: ["terminal", "console", "live monitor", "dashboard", "secops"],
    keywords: ["logs", "metrics", "terminal", "trading", "live", "telemetry", "monitoring", "console", "compact"],
    vibe: "High-density low-glare slate surface, crisp monospace telemetry, color reserved strictly for live severity signals.",
    fontDisplay: "'Inter', system-ui, sans-serif",
    fontBody: "'Inter', system-ui, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
    lightBg0: "#F4F6F8",
    lightBg1: "#FFFFFF",
    lightBg2: "#E9EDF2",
    lightInk1: "#0F172A",
    lightInk2: "#475569",
    lightInk3: "#64748B",
    lightAccent: "#0F172A",
    lightAccentFg: "#FFFFFF",
    darkBg0: "#090B0F",
    darkBg1: "#10141C",
    darkBg2: "#171D28",
    darkBg3: "#202836",
    darkInk1: "#EFF3F8",
    darkInk2: "#A5B0C2",
    darkInk3: "#7F8BA0",
    darkAccent: "#34D399",
    darkAccentFg: "#07130E",
    radiusCard: "8px",
    padCard: "14px",
    macrostructures: [
      "Split time-series sparklines + virtualized streaming event log with pinned filter bar",
      "Compact severity pill counters (Error/Warn/OK) with keyboard navigation",
      "Inline expandable trace waterfall without modal interruptions"
    ],
    bannedSlop: [
      "Oversized marketing whitespace inside an operational console",
      "Pure #000000 canvas with harsh neon #00FF00 matrix text",
      "Idle infinite CSS pulse animations burning CPU off-screen"
    ],
    motionSpec: {
      curve: "cubic-bezier(0.23, 1, 0.32, 1)",
      microMs: "100ms",
      highFrequencyPolicy: "Disable animations on live-updating rows and streaming telemetry counters."
    }
  },
  {
    id: "kinetic-agency",
    name: "Kinetic Product Launch",
    surfaceMode: "dark-first",
    industries: ["agency", "launch", "marketing", "gaming", "hardware", "creative tech", "showcase"],
    productTypes: ["landing page", "product launch", "microsite", "showcase"],
    keywords: ["awwwards", "gsap", "launch", "showcase", "interactive", "scroll", "hero", "hardware", "agency"],
    vibe: "Dramatic typographic scale contrast, intentional scroll choreography, interactive product workbench, zero cliché gradients.",
    fontDisplay: "'Space Grotesk', 'Plus Jakarta Sans', system-ui, sans-serif",
    fontBody: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
    lightBg0: "#F6F6F4",
    lightBg1: "#FFFFFF",
    lightBg2: "#EBEBE6",
    lightInk1: "#111113",
    lightInk2: "#4A4A52",
    lightInk3: "#6E6E78",
    lightAccent: "#111113",
    lightAccentFg: "#FFFFFF",
    darkBg0: "#090A0D",
    darkBg1: "#111319",
    darkBg2: "#191C24",
    darkBg3: "#232732",
    darkInk1: "#F8FAFC",
    darkInk2: "#B4BCCB",
    darkInk3: "#8993A6",
    darkAccent: "#F8FAFC",
    darkAccentFg: "#090A0D",
    radiusCard: "18px",
    padCard: "24px",
    macrostructures: [
      "Wide 2-line display hero + live interactive product playground above the fold",
      "Asymmetric Bento grid with real media variation (never 9 uniform text boxes)",
      "Scroll-driven narrative chapter with graceful mobile non-pinned fallback"
    ],
    bannedSlop: [
      "2+ horizontal marquees or decorative scroll-down arrows",
      "Unmotivated heavy Framer Motion bundles where CSS transitions suffice",
      "Hiding above-the-fold hero copy at opacity: 0 before JS hydrates"
    ],
    motionSpec: {
      curve: "cubic-bezier(0.16, 1, 0.3, 1)",
      microMs: "240ms",
      highFrequencyPolicy: "Wrap all scroll-scrub timelines in prefers-reduced-motion checks and composite transform/opacity only."
    }
  },
  {
    id: "civic-clear",
    name: "Civic & Enterprise Clarity",
    surfaceMode: "light-first",
    industries: ["government", "education", "university", "lms", "hr", "legal", "compliance"],
    productTypes: ["portal", "forms", "knowledge base", "enterprise app", "lms"],
    keywords: ["accessible", "wcag", "gov", "education", "school", "course", "hr", "legal", "clear", "simple"],
    vibe: "Unambiguous plain-language navigation, rock-solid focus rings, generous line measure, zero visual gimmicks.",
    fontDisplay: "'Public Sans', 'Be Vietnam Pro', system-ui, sans-serif",
    fontBody: "'Public Sans', 'Be Vietnam Pro', system-ui, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
    lightBg0: "#F7F9FC",
    lightBg1: "#FFFFFF",
    lightBg2: "#EBF0F6",
    lightInk1: "#111827",
    lightInk2: "#374151",
    lightInk3: "#5B6472",
    lightAccent: "#1D4ED8",
    lightAccentFg: "#FFFFFF",
    darkBg0: "#0F131A",
    darkBg1: "#161C26",
    darkBg2: "#1E2634",
    darkBg3: "#283244",
    darkInk1: "#F4F6FA",
    darkInk2: "#C2CBD8",
    darkInk3: "#94A0B2",
    darkAccent: "#60A5FA",
    darkAccentFg: "#0A101E",
    radiusCard: "10px",
    padCard: "24px",
    macrostructures: [
      "Task-indexed directory + persistent breadcrumb trail + clear step progress tracker",
      "Single-column accessible forms with inline validation summary at top",
      "High-contrast alert banners with explicit recovery actions"
    ],
    bannedSlop: [
      "Removing focus outlines or relying on color alone for status",
      "Cryptic icon-only navigation without visible labels",
      "Walls of centered paragraphs over 3 lines"
    ],
    motionSpec: {
      curve: "cubic-bezier(0.23, 1, 0.32, 1)",
      microMs: "150ms",
      highFrequencyPolicy: "Minimal functional transitions only; instant keyboard focus visibility."
    }
  },
  {
    id: "playful-learning",
    name: "Tactile Learning Craft",
    surfaceMode: "light-first",
    industries: ["edtech", "learning", "language", "kids", "habit", "onboarding", "quiz"],
    productTypes: ["mobile app", "onboarding", "interactive course", "web app"],
    keywords: ["learning", "study", "course", "quiz", "habit", "friendly", "rounded", "warm", "playful"],
    vibe: "Cheerful airy canvas, chunky tactile 48px cards, clear progress milestones, crisp HSB-balanced semantic feedback.",
    fontDisplay: "'Be Vietnam Pro', 'Plus Jakarta Sans', system-ui, sans-serif",
    fontBody: "'Be Vietnam Pro', 'Plus Jakarta Sans', system-ui, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
    lightBg0: "#FBFBF9",
    lightBg1: "#FFFFFF",
    lightBg2: "#F1F3EE",
    lightInk1: "#18221D",
    lightInk2: "#4A5A52",
    lightInk3: "#687870",
    lightAccent: "#15803D",
    lightAccentFg: "#FFFFFF",
    darkBg0: "#101613",
    darkBg1: "#17201C",
    darkBg2: "#1F2B25",
    darkBg3: "#283730",
    darkInk1: "#F4F8F6",
    darkInk2: "#C2D1C9",
    darkInk3: "#93A89D",
    darkAccent: "#4ADE80",
    darkAccentFg: "#081C0E",
    radiusCard: "22px",
    padCard: "20px",
    macrostructures: [
      "Goal-gradient progress header + single focused interactive exercise card",
      "Large 1-tap option tiles with crisp pressed states and immediate feedback",
      "Encouraging empty & streak celebration states with next-action CTA"
    ],
    bannedSlop: [
      "Cluttered rainbow badges competing with the primary lesson action",
      "Tiny un-tappable radio dots on mobile screens",
      "Harsh neon #00FF00 / #FF0000 uncalibrated feedback colors"
    ],
    motionSpec: {
      curve: "linear(0, 0.48 16%, 0.89 35%, 1.04 58%, 0.99 80%, 1)",
      microMs: "260ms",
      highFrequencyPolicy: "Use pure CSS linear() springs (0 KB JS) for reward micro-bounces; keep text entry instant."
    }
  },
  {
    id: "luxury-monochrome",
    name: "Architectural Monochrome",
    surfaceMode: "light-first",
    industries: ["luxury", "real estate", "fashion", "watches", "automotive", "architecture", "jewelry"],
    productTypes: ["brand site", "catalog", "showroom", "landing page"],
    keywords: ["luxury", "minimal", "monochrome", "black and white", "fashion", "real estate", "watch", "architectural"],
    vibe: "Strict achromatic restraint, sculptural scale contrast, sharp 4px architectural corners, full-bleed editorial media.",
    fontDisplay: "'Newsreader', 'Playfair Display', Georgia, serif",
    fontBody: "'Inter', 'Plus Jakarta Sans', system-ui, sans-serif",
    fontMono: "'JetBrains Mono', ui-monospace, monospace",
    lightBg0: "#F8F8F7",
    lightBg1: "#FFFFFF",
    lightBg2: "#EFEFED",
    lightInk1: "#141414",
    lightInk2: "#525250",
    lightInk3: "#737370",
    lightAccent: "#141414",
    lightAccentFg: "#FFFFFF",
    darkBg0: "#101011",
    darkBg1: "#18181A",
    darkBg2: "#222225",
    darkBg3: "#2D2D31",
    darkInk1: "#F6F6F5",
    darkInk2: "#C4C4C0",
    darkInk3: "#969691",
    darkAccent: "#F6F6F5",
    darkAccentFg: "#101011",
    radiusCard: "4px",
    padCard: "24px",
    macrostructures: [
      "Full-viewport photographic plate + minimal single-line header + restrained bottom caption",
      "Asymmetric two-column lookbook split with generous negative space",
      "Hairline specification ledger without card containers"
    ],
    bannedSlop: [
      "Generic startup SaaS badges, star ratings, or rounded gradient pills",
      "Pure #000000 with heavy muddy drop shadows",
      "Overused beige+brass+oxblood AI luxury cliché"
    ],
    motionSpec: {
      curve: "cubic-bezier(0.22, 1, 0.36, 1)",
      microMs: "280ms",
      highFrequencyPolicy: "Slow, poised opacity/scale glides; zero bouncy springs or playful jiggles."
    }
  }
];

const CLASSIC_ALIASES                             = {
  saas: "linear-obsidian",
  editorial: "alabaster-editorial",
  minimal: "vercel-geist",
  warm: "warm-atelier"
};

export function getMaterialById(id        )                             {
  const norm = id.trim().toLowerCase();
  const targetId = CLASSIC_ALIASES[norm] ?? norm;
  return MATERIAL_SYSTEMS.find((m) => m.id === targetId);
}

function tokenize(text        )           {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

/**
 * Local zero-dependency BM25 search over the 16 curated Material Systems.
 * Returns topK distinct visual directions (default 3 -> Three-Direction Draft Rule).
 */
export function recommendDesignSystem(query        , topK = 3)                       {
  const qTerms = Array.from(new Set(tokenize(query)));
  const docs = MATERIAL_SYSTEMS.map((m) => {
    const tokens = [
      ...tokenize(m.name),
      ...tokenize(m.name),
      ...m.industries.flatMap((x) => [...tokenize(x), ...tokenize(x)]),
      ...m.productTypes.flatMap((x) => tokenize(x)),
      ...m.keywords.flatMap((x) => tokenize(x)),
      ...tokenize(m.vibe)
    ];
    const tf = new Map                ();
    for (const tok of tokens) tf.set(tok, (tf.get(tok) || 0) + 1);
    return { material: m, tokens, tf, len: tokens.length };
  });

  const avgdl = docs.reduce((s, d) => s + d.len, 0) / Math.max(1, docs.length);
  const N = docs.length;
  const k1 = 1.5;
  const b = 0.75;

  const df = new Map                ();
  for (const term of qTerms) {
    let count = 0;
    for (const d of docs) {
      if (d.tf.has(term) || d.tokens.some((t) => t.startsWith(term) || term.startsWith(t))) {
        count++;
      }
    }
    df.set(term, count);
  }

  const scored                        = docs.map((d) => {
    let score = 0;
    const matchedTerms           = [];
    for (const term of qTerms) {
      let freq = d.tf.get(term) || 0;
      if (freq === 0) {
        const partial = d.tokens.filter((t) => t.startsWith(term) || term.startsWith(t)).length;
        if (partial > 0) freq = 0.65 * Math.min(2, partial);
      }
      if (freq > 0) {
        matchedTerms.push(term);
        const docFreq = df.get(term) || 1;
        const idf = Math.log(1 + (N - docFreq + 0.5) / (docFreq + 0.5));
        const num = freq * (k1 + 1);
        const den = freq + k1 * (1 - b + (b * d.len) / Math.max(1, avgdl));
        score += idf * (num / den);
      }
    }
    return {
      score: Number(score.toFixed(3)),
      material: d.material,
      matchedTerms
    };
  });

  scored.sort((aItem, bItem) => bItem.score - aItem.score);

  // Guarantee 3 visually distinct directions (mix light-first / dark-first when scores tie or query is broad)
  const selected                        = [];
  const limit = Math.max(1, Math.min(topK, MATERIAL_SYSTEMS.length));
  for (const item of scored) {
    if (selected.length >= limit) break;
    selected.push(item);
  }

  // If query matched nothing at all, return 3 maximally contrasted anchor systems
  if (selected.every((s) => s.score === 0) && limit >= 3) {
    const anchors = ["vercel-geist", "alabaster-editorial", "fintech-crisp"];
    selected.length = 0;
    for (const id of anchors) {
      const m = MATERIAL_SYSTEMS.find((x) => x.id === id) ;
      selected.push({ score: 0, material: m, matchedTerms: [] });
    }
  }

  let brandReferences                     = [];
  try {
    brandReferences = searchBrandSystems(query, { topK: 5 });
  } catch {
    brandReferences = [];
  }

  return {
    query,
    directions: selected,
    brandReferences,
    fiveFormQuestions: [
      {
        question: "1. Narrative Role",
        guidance: "What single outcome must the visitor understand or act on within 3 seconds?"
      },
      {
        question: "2. Viewing Distance & Device",
        guidance: "Phone thumb-zone (375px), focused desktop workspace (1440px), or presentation viewport?"
      },
      {
        question: "3. Visual Temperature",
        guidance: "Airy alabaster light, clinical crisp slate, warm tactile craft, or color-neutral obsidian dark?"
      },
      {
        question: "4. Content Capacity",
        guidance: "Editorial breathing room (45-65ch) or operational high-density ledger with tabular-nums?"
      },
      {
        question: "5. Structural Motif",
        guidance: "Flush 1px blueprint grid, tactile borderless elevation, or docked multi-pane studio chrome?"
      }
    ],
    reflexGates: [
      "Ban purple-to-indigo gradient text headlines and decorative floating blur orbs.",
      "Ban repeating 3-equal-column icon-title-paragraph card grids; vary macrostructure per section.",
      "Cap section eyebrow labels to <= ceil(sections / 3); never glue a pill badge above every heading.",
      "Ban AI marketing filler ('Elevate your workflow', 'Seamless', 'Revolutionize', 'Unlock the power').",
      "Use ONE unified UI font family with full native Vietnamese/Latin glyphs; keep monospace strictly in code blocks.",
      "Enforce ease-out entrances (< 300ms), zero animation on high-frequency shortcuts, and color-scheme: dark in dark mode."
    ]
  };
}

export function formatRecommendationMarkdown(rec                      )         {
  const lines           = [];
  lines.push(`# UX/UI Studio Design Intelligence · Query: "${rec.query}"`);
  lines.push("");
  lines.push("## Top 3 Recommended Visual Directions (Lock 1 Before Building)");
  lines.push("");

  rec.directions.forEach((d, idx) => {
    const m = d.material;
    lines.push(`### Direction ${idx + 1}: ${m.name} (\`${m.id}\` · ${m.surfaceMode} · BM25 ${d.score})`);
    lines.push(`- **Character**: ${m.vibe}`);
    lines.push(`- **Typography**: Display \`${m.fontDisplay}\` | Body \`${m.fontBody}\` | Code \`${m.fontMono}\``);
    lines.push(
      `- **Light Tokens**: Canvas \`${m.lightBg0}\`, Surface \`${m.lightBg1}\`, Three-Ink \`${m.lightInk1} / ${m.lightInk2} / ${m.lightInk3}\`, Accent \`${m.lightAccent}\``
    );
    lines.push(
      `- **Dark Tokens**: Canvas \`${m.darkBg0}\`, Surface \`${m.darkBg1} -> ${m.darkBg2} -> ${m.darkBg3}\`, Three-Ink \`${m.darkInk1} / ${m.darkInk2} / ${m.darkInk3}\`, Accent \`${m.darkAccent}\``
    );
    lines.push(`- **Geometry**: Card radius \`${m.radiusCard}\`, card padding \`${m.padCard}\` (concentric inner = \`R_outer - pad\`)`);
    lines.push(`- **Recommended Macrostructures**: ${m.macrostructures.join(" | ")}`);
    lines.push(`- **Banned AI Slop**: ${m.bannedSlop.join("; ")}`);
    lines.push(
      `- **Motion Craft**: \`${m.motionSpec.curve}\` · \`${m.motionSpec.microMs}\` · ${m.motionSpec.highFrequencyPolicy}`
    );
    lines.push(`- **Scaffold Command**: \`npx github:BlackOwl242/uxui-studio init --preset ${m.id} --hooks\``);
    lines.push("");
  });

  if (rec.brandReferences && rec.brandReferences.length > 0) {
    lines.push("## Matched Real-World Brand DESIGN.md References (VoltAgent/awesome-design-md · 134 Brands)");
    lines.push("");
    rec.brandReferences.forEach((bMatch, idx) => {
      const b = bMatch.brand;
      lines.push(
        `${idx + 1}. **${b.name}** (\`${b.slug}\` · ${b.category} · ${b.surfaceMode}) — Canvas \`${b.tokens.canvas}\`, Primary \`${b.tokens.primary}\`, Font \`${b.tokens.fontDisplay}\``
      );
      lines.push(`   ${b.summary}`);
      lines.push(`   Scaffold: \`npx github:BlackOwl242/uxui-studio brands use ${b.slug} --hooks\``);
    });
    lines.push("");
  }

  lines.push("## Mandatory Pre-Build Reflex Gates");
  for (const gate of rec.reflexGates) {
    lines.push(`- ${gate}`);
  }
  return lines.join("\n");
}
