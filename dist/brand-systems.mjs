// Generated from src/brand-systems.ts — do not edit directly.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";
             
          
               
                    
                       
                  
                    

const ASSETS_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "assets");
const CATALOG_PATH = path.join(ASSETS_DIR, "brand-catalog.json");
const BUNDLE_PATH = path.join(ASSETS_DIR, "awesome-design-md.br");
const UPSTREAM_RAW_BASE =
  "https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md";

let cachedCatalog                      = null;
let cachedBundle                                = null;

export function loadBrandCatalog()               {
  if (cachedCatalog) return cachedCatalog;
  if (!fs.existsSync(CATALOG_PATH)) {
    throw new Error(`Brand catalog not found at ${CATALOG_PATH}`);
  }
  cachedCatalog = JSON.parse(fs.readFileSync(CATALOG_PATH, "utf8"))                ;
  return cachedCatalog;
}

function loadRawBundle()                         {
  if (cachedBundle) return cachedBundle;
  if (!fs.existsSync(BUNDLE_PATH)) {
    throw new Error(`Compressed brand DESIGN.md archive not found at ${BUNDLE_PATH}`);
  }
  const compressed = fs.readFileSync(BUNDLE_PATH);
  const jsonText = zlib.brotliDecompressSync(compressed).toString("utf8");
  cachedBundle = JSON.parse(jsonText)                          ;
  return cachedBundle;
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

function normalizeLookup(raw        )         {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^@/, "")
    .replace(/\s+/g, "-");
}

export function resolveBrandSystem(slugOrAlias        )                                {
  const catalog = loadBrandCatalog();
  const raw = slugOrAlias.trim().toLowerCase();
  const norm = normalizeLookup(slugOrAlias);
  const compact = raw.replace(/[^a-z0-9]+/g, "");

  return catalog.brands.find(
    (b) =>
      b.slug === raw ||
      b.slug === norm ||
      b.aliases.includes(raw) ||
      b.aliases.includes(norm) ||
      b.name.toLowerCase() === raw ||
      b.name.toLowerCase().replace(/[^a-z0-9]+/g, "") === compact
  );
}

                                   
             
               
                    
 

export const BRAND_CATEGORY_DEFS                     = [
  {
    id: "ai",
    name: "AI & LLM Platforms",
    aliases: ["ai", "llm", "ai-llm", "chatbot", "agent", "tri tue nhan tao", "ai platforms"]
  },
  {
    id: "devtools",
    name: "Developer Tools & IDEs",
    aliases: ["devtools", "dev", "ide", "developer", "developer tools", "code", "lap trinh", "cong cu lap trinh"]
  },
  {
    id: "backend",
    name: "Backend, Database & DevOps",
    aliases: ["backend", "database", "db", "devops", "cloud", "infra", "data", "analytics", "co so du lieu", "du lieu"]
  },
  {
    id: "saas",
    name: "Productivity & SaaS",
    aliases: ["saas", "productivity", "workspace", "docs", "nang suat", "van phong", "quan ly cong viec"]
  },
  {
    id: "design",
    name: "Design & Creative Tools",
    aliases: ["design", "creative", "agency", "thiet ke", "sang tao", "do hoa"]
  },
  {
    id: "fintech",
    name: "Fintech & Crypto",
    aliases: ["fintech", "finance", "crypto", "banking", "bank", "payment", "payments", "tai chinh", "thanh toan", "ngan hang", "vi dien tu"]
  },
  {
    id: "ecommerce",
    name: "E-commerce & Retail",
    aliases: ["ecommerce", "e-commerce", "retail", "shop", "store", "storefront", "thuong mai", "thuong mai dien tu", "ban le", "thoi trang"]
  },
  {
    id: "media",
    name: "Media & Consumer Tech",
    aliases: ["media", "consumer", "consumer tech", "hardware", "music", "news", "social", "entertainment", "giai tri", "tin tuc", "cong nghe", "am nhac"]
  },
  {
    id: "enterprise",
    name: "Enterprise & Consulting",
    aliases: ["enterprise", "consulting", "b2b", "corporate", "doanh nghiep", "tu van"]
  },
  {
    id: "automotive",
    name: "Automotive",
    aliases: ["automotive", "auto", "car", "cars", "ev", "xe", "xe hoi", "o to", "oto"]
  },
  {
    id: "retro",
    name: "Retro Web · DESIGN.md Nostalgia",
    aliases: ["retro", "vintage", "90s", "y2k", "nostalgia", "retro web", "co dien"]
  }
];

function stripAccents(raw        )         {
  return raw
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function resolveBrandCategory(rawInput        )                               {
  const norm = stripAccents(rawInput);
  if (!norm) return undefined;
  const compact = norm.replace(/\s+/g, "");
  return BRAND_CATEGORY_DEFS.find((def) => {
    if (def.id === norm || def.id === compact) return true;
    const defNameNorm = stripAccents(def.name);
    if (defNameNorm === norm || defNameNorm.includes(norm)) return true;
    return def.aliases.some((a) => {
      const an = stripAccents(a);
      return an === norm || an.replace(/\s+/g, "") === compact;
    });
  });
}

export function listBrandCategories()                         {
  const catalog = loadBrandCatalog();
  return BRAND_CATEGORY_DEFS.map((def) => {
    const items = catalog.brands.filter((b) => b.category === def.name);
    return {
      id: def.id,
      name: def.name,
      aliases: def.aliases,
      count: items.length,
      darkCount: items.filter((b) => b.surfaceMode === "dark-first").length,
      lightCount: items.filter((b) => b.surfaceMode === "light-first").length,
      sampleBrands: items.slice(0, 5).map((b) => ({
        slug: b.slug,
        name: b.name,
        primary: b.tokens.primary,
        surfaceMode: b.surfaceMode
      }))
    };
  });
}

                                     
                    
                                             
 

export function listBrandSystems(opts                     = {})                      {
  const catalog = loadBrandCatalog();
  const resolvedCat = opts.category ? resolveBrandCategory(opts.category) : undefined;
  return catalog.brands.filter((b) => {
    if (opts.surfaceMode && b.surfaceMode !== opts.surfaceMode) return false;
    if (opts.category) {
      if (resolvedCat) {
        if (b.category !== resolvedCat.name) return false;
      } else {
        const needle = stripAccents(opts.category);
        if (!stripAccents(b.category).includes(needle)) return false;
      }
    }
    return true;
  });
}

                                                                
                
 

/**
 * Zero-dependency BM25 search across all 134 VoltAgent/awesome-design-md brands.
 */
export function searchBrandSystems(
  query        ,
  opts                     = {}
)                     {
  const pool = listBrandSystems(opts);
  const topK = Math.max(1, Math.min(opts.topK ?? 8, pool.length || 1));
  const cleanQuery = query.trim().toLowerCase();
  const qTerms = Array.from(new Set(tokenize(query)));

  if (!cleanQuery || qTerms.length === 0) {
    return pool.slice(0, topK).map((brand) => ({ score: 1, brand, matchedTerms: [] }));
  }

  const docs = pool.map((b) => {
    const tokens = [
      ...tokenize(b.slug),
      ...tokenize(b.slug),
      ...tokenize(b.name),
      ...tokenize(b.name),
      ...tokenize(b.name),
      ...b.aliases.flatMap((a) => [...tokenize(a), ...tokenize(a)]),
      ...tokenize(b.category),
      ...tokenize(b.category),
      ...b.keywords,
      ...tokenize(b.summary),
      ...tokenize(b.surfaceMode),
      ...tokenize(b.tokens.fontDisplay)
    ];
    const tf = new Map                ();
    for (const t of tokens) tf.set(t, (tf.get(t) || 0) + 1);
    return { brand: b, tf, len: tokens.length };
  });

  const avgdl = docs.reduce((s, d) => s + d.len, 0) / Math.max(1, docs.length);
  const N = docs.length;
  const k1 = 1.5;
  const bParam = 0.75;

  const df = new Map                ();
  for (const term of qTerms) {
    let count = 0;
    for (const d of docs) {
      const exact = (d.tf.get(term) || 0) > 0;
      const prefix =
        !exact &&
        term.length >= 4 &&
        Array.from(d.tf.keys()).some(
          (k) => k.length >= 4 && (k.startsWith(term) || term.startsWith(k))
        );
      if (exact || prefix) count++;
    }
    df.set(term, count);
  }

  const ranked = docs.map((d) => {
    let score = 0;
    const matchedTerms           = [];

    // Direct exact brand name / slug / alias boost
    if (
      d.brand.slug === cleanQuery ||
      d.brand.name.toLowerCase() === cleanQuery ||
      d.brand.aliases.includes(cleanQuery)
    ) {
      score += 25;
      matchedTerms.push(cleanQuery);
    }

    for (const term of qTerms) {
      let f = d.tf.get(term) || 0;
      if (f === 0 && term.length >= 4) {
        const partialHits = Array.from(d.tf.keys()).filter(
          (k) => k.length >= 4 && (k.startsWith(term) || term.startsWith(k))
        ).length;
        if (partialHits > 0) f = 0.7 * Math.min(2, partialHits);
      }
      if (f === 0) continue;
      if (!matchedTerms.includes(term)) matchedTerms.push(term);
      const nq = df.get(term) || 0;
      const idf = Math.log((N - nq + 0.5) / (nq + 0.5) + 1);
      score += idf * ((f * (k1 + 1)) / (f + k1 * (1 - bParam + (bParam * d.len) / avgdl)));
    }

    return {
      score: Math.round(score * 100) / 100,
      brand: d.brand,
      matchedTerms
    };
  });

  ranked.sort((a, b) => b.score - a.score || a.brand.name.localeCompare(b.brand.name));

  const nonZero = ranked.filter((r) => r.score > 0);
  return (nonZero.length > 0 ? nonZero : ranked).slice(0, topK);
}

export function readBrandDesignMd(slugOrAlias        )   
                           
                   
  {
  const brand = resolveBrandSystem(slugOrAlias);
  if (!brand) {
    const suggestions = searchBrandSystems(slugOrAlias, { topK: 5 })
      .map((r) => r.brand.slug)
      .join(", ");
    throw new Error(
      `Unknown brand "${slugOrAlias}". Try one of 134 awesome-design-md brands (closest matches: ${suggestions}).`
    );
  }
  const bundle = loadRawBundle();
  const markdown = bundle[brand.slug];
  if (!markdown) {
    throw new Error(`DESIGN.md content missing in offline archive for brand "${brand.slug}".`);
  }
  return { brand, markdown };
}

export async function fetchUpstreamBrandDesignMd(slugOrAlias        )           
                           
                   
                                        
   {
  const resolved = resolveBrandSystem(slugOrAlias);
  if (!resolved) {
    throw new Error(`Unknown brand "${slugOrAlias}". Run 'uxui-studio brands list' to browse all 134 brands.`);
  }
  const url = `${UPSTREAM_RAW_BASE}/${resolved.slug}/DESIGN.md`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (res.ok) {
      const text = await res.text();
      if (text.trim().length > 200) {
        return { brand: resolved, markdown: text, source: "remote" };
      }
    }
  } catch {
    // Graceful fallback to offline bundle
  }
  const offline = readBrandDesignMd(resolved.slug);
  return { ...offline, source: "offline-fallback" };
}

/**
 * Calibrate raw pure hex (#000000 / uncalibrated RGB primaries) so compiled
 * CSS tokens satisfy UX/UI Studio's PURE_HEX_COLOR & OLED smearing guardrails.
 */
function calibrateHex(hex        , role                                    )         {
  const lower = hex.trim().toLowerCase();
  if (lower === "#000000") {
    if (role === "dark-bg") return "#0a0a0c";
    if (role === "light-ink") return "#141416";
    return "#141416";
  }
  const map                         = {
    "#ff0000": "#e51919",
    "#00ff00": "#16a34a",
    "#0000ff": "#1d4ed8",
    "#ffff00": "#eab308",
    "#ff00ff": "#d946ef"
  };
  return map[lower] ?? lower;
}

function relativeLuminance(hex        )         {
  const h = hex.replace("#", "");
  if (h.length !== 6) return 0.5;
  const toLin = (c        )         =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  const r = toLin(parseInt(h.slice(0, 2), 16) / 255);
  const g = toLin(parseInt(h.slice(2, 4), 16) / 255);
  const b = toLin(parseInt(h.slice(4, 6), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a        , b        )         {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function buildFontStack(primaryFont        , kind                             )         {
  const clean = primaryFont.replace(/['"]/g, "").trim();
  if (kind === "mono") {
    const base = /mono|code|courier/i.test(clean) ? `'${clean}', ` : "";
    return `${base}'JetBrains Mono', ui-monospace, SFMono-Regular, monospace`;
  }
  const isSerif = /serif|copernicus|newsreader|georgia|garamond|times|editorial/i.test(clean);
  if (isSerif) {
    return `'${clean}', 'Newsreader', 'Lora', Georgia, serif`;
  }
  // Always include Vietnamese + Latin safe sans fallbacks right after proprietary brand fonts
  const base =
    clean && !/^(?:inter|system-ui|sans-serif)$/i.test(clean) ? `'${clean}', ` : "";
  return `${base}'Inter', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif`;
}

function clampRadius(raw        , fallback        )         {
  const m = raw.match(/^(\d+(?:\.\d+)?)px$/);
  if (!m) return fallback;
  const n = Number(m[1]);
  if (!Number.isFinite(n) || n < 0) return fallback;
  if (n > 32) return "24px";
  return `${Math.round(n)}px`;
}

function clampPadding(raw        , fallback        )         {
  const m = raw.match(/^(\d+(?:\.\d+)?)px$/);
  if (!m) return fallback;
  const n = Number(m[1]);
  if (!Number.isFinite(n) || n < 12) return fallback;
  if (n > 40) return "32px";
  return `${Math.round(n)}px`;
}

/**
 * Compile any of the 134 awesome-design-md brands into a calibrated, dual-theme,
 * zero-warning uxui-tokens.css file with color-scheme & Vietnamese font safety.
 */
export function compileBrandTokensCss(brand                   )         {
  const t = brand.tokens;
  const isDarkBrand = brand.surfaceMode === "dark-first";

  const fontDisplay = buildFontStack(t.fontDisplay, "display");
  const fontBody = buildFontStack(t.fontBody, "body");
  const fontMono = buildFontStack(t.fontMono, "mono");

  const radiusCard = clampRadius(t.radiusCard, "12px");
  const radiusControl = clampRadius(t.radiusControl, "8px");
  const padCard = clampPadding(t.spaceCard, "24px");

  // Calibrated brand palette ramps for both Light & Dark modes
  const brandPrimary = calibrateHex(t.primary, "accent");
  const brandOnPrimary = calibrateHex(t.onPrimary, "light-ink");

  const lightCanvas = isDarkBrand ? "#f7f8fa" : calibrateHex(t.canvas, "light-ink");
  const lightSurface1 = isDarkBrand ? "#ffffff" : calibrateHex(t.surface1, "light-ink");
  const lightSurface2 = isDarkBrand ? "#eef1f5" : calibrateHex(t.surface2, "light-ink");
  const lightInk1 = isDarkBrand ? "#12151c" : calibrateHex(t.ink, "light-ink");
  const lightInk2 = isDarkBrand ? "#475062" : calibrateHex(t.inkMuted, "light-ink");
  const lightInk3 = "#667085";
  const lightAccent =
    contrastRatio(lightCanvas, brandPrimary) >= 2.4 ? brandPrimary : lightInk1;
  const lightAccentFg =
    contrastRatio(lightAccent, brandOnPrimary) >= 4.5
      ? brandOnPrimary
      : contrastRatio(lightAccent, "#ffffff") >= contrastRatio(lightAccent, "#12151c")
        ? "#ffffff"
        : "#12151c";

  const darkCanvas = isDarkBrand ? calibrateHex(t.canvas, "dark-bg") : "#0c0e13";
  const darkSurface1 = isDarkBrand
    ? calibrateHex(t.surface1 === t.canvas ? "#151820" : t.surface1, "dark-bg")
    : "#141821";
  const darkSurface2 = isDarkBrand
    ? calibrateHex(t.surface2 === t.surface1 ? "#1e222d" : t.surface2, "dark-bg")
    : "#1c222e";
  const darkSurface3 = "#252c3a";
  const darkInk1 = isDarkBrand ? calibrateHex(t.ink, "dark-bg") : "#f4f6fa";
  const darkInk2 = isDarkBrand ? calibrateHex(t.inkMuted, "dark-bg") : "#b0b8c7";
  const darkInk3 = "#8590a2";
  const darkAccent =
    contrastRatio(darkCanvas, brandPrimary) >= 3.0 ? brandPrimary : darkInk1;
  const darkAccentFg =
    contrastRatio(darkAccent, brandOnPrimary) >= 4.5
      ? brandOnPrimary
      : contrastRatio(darkAccent, "#0c0e13") >= contrastRatio(darkAccent, "#ffffff")
        ? "#0c0e13"
        : "#ffffff";

  const rootBlock = isDarkBrand
    ? `  color-scheme: dark;

  /* Native Brand Signature (${brand.name} · ${brand.category}) */
  --brand-primary: ${brandPrimary};
  --brand-on-primary: ${brandOnPrimary};
  --brand-hairline: ${calibrateHex(t.hairline, "dark-bg")};

  /* Typography (Brand display/body + Vietnamese & Latin safe fallbacks) */
  --font-display: ${fontDisplay};
  --font-sans: ${fontBody};
  --font-mono: ${fontMono};

  /* Dark-First Surfaces (Luminance Elevation, calibrated for OLED & WCAG AA) */
  --bg-canvas: ${darkCanvas};
  --bg-surface-1: ${darkSurface1};
  --bg-surface-2: ${darkSurface2};
  --bg-surface-3: ${darkSurface3};
  --border-subtle: rgba(255, 255, 255, 0.09);
  --border-input: rgba(255, 255, 255, 0.24);

  /* Three-Ink Hierarchy */
  --ink-1: ${darkInk1};
  --ink-2: ${darkInk2};
  --ink-3: ${darkInk3};

  /* Primary Action */
  --accent: ${darkAccent};
  --accent-fg: ${darkAccentFg};`
    : `  color-scheme: light;

  /* Native Brand Signature (${brand.name} · ${brand.category}) */
  --brand-primary: ${brandPrimary};
  --brand-on-primary: ${brandOnPrimary};
  --brand-hairline: ${calibrateHex(t.hairline, "light-ink")};

  /* Typography (Brand display/body + Vietnamese & Latin safe fallbacks) */
  --font-display: ${fontDisplay};
  --font-sans: ${fontBody};
  --font-mono: ${fontMono};

  /* Light-First Surfaces */
  --bg-canvas: ${lightCanvas};
  --bg-surface-1: ${lightSurface1};
  --bg-surface-2: ${lightSurface2};
  --border-subtle: rgba(15, 23, 42, 0.09);
  --border-input: #79747e;

  /* Three-Ink Hierarchy */
  --ink-1: ${lightInk1};
  --ink-2: ${lightInk2};
  --ink-3: ${lightInk3};

  /* Primary Action */
  --accent: ${lightAccent};
  --accent-fg: ${lightAccentFg};`;

  return `/* Generated by UX/UI Studio v2.1 (brand: ${brand.slug} -> ${brand.name}) */
/* Source: VoltAgent/awesome-design-md (MIT License) · ${brand.upstreamUrl} */
/* Includes calibrated Light/Dark color-scheme, Three-Ink hierarchy, Concentric Radii & Emil Kowalski motion curve */

:root {
${rootBlock}

  /* 4pt / 8pt Spatial Scale */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;

  /* Concentric Corner Radius Math: R_inner = max(6px, R_outer - padding) */
  --radius-card: ${radiusCard};
  --pad-card: ${padCard};
  --radius-inner: max(6px, calc(var(--radius-card) - var(--pad-card) + 4px));
  --radius-control: ${radiusControl};
  --radius-pill: 9999px;

  /* Motion Craft (sub-300ms ease-out) */
  --ease-ui: cubic-bezier(0.23, 1, 0.32, 1);
  --duration-micro: 180ms;

  /* Ergonomic Hit Target & Subtle Elevation */
  --hit-min: 44px;
  --shadow-card: 0 12px 32px -8px rgba(15, 23, 42, 0.07), 0 2px 6px rgba(15, 23, 42, 0.03);
}

.light,
[data-theme="light"] {
  color-scheme: light;
  --bg-canvas: ${lightCanvas};
  --bg-surface-1: ${lightSurface1};
  --bg-surface-2: ${lightSurface2};
  --border-subtle: rgba(15, 23, 42, 0.09);
  --border-input: #79747e;
  --ink-1: ${lightInk1};
  --ink-2: ${lightInk2};
  --ink-3: ${lightInk3};
  --accent: ${lightAccent};
  --accent-fg: ${lightAccentFg};
  --shadow-card: 0 12px 32px -8px rgba(15, 23, 42, 0.07), 0 2px 6px rgba(15, 23, 42, 0.03);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
    --bg-canvas: ${darkCanvas};
    --bg-surface-1: ${darkSurface1};
    --bg-surface-2: ${darkSurface2};
    --bg-surface-3: ${darkSurface3};
    --border-subtle: rgba(255, 255, 255, 0.09);
    --border-input: rgba(255, 255, 255, 0.24);
    --ink-1: ${darkInk1};
    --ink-2: ${darkInk2};
    --ink-3: ${darkInk3};
    --accent: ${darkAccent};
    --accent-fg: ${darkAccentFg};
    --shadow-card: none;
  }
}

.dark,
[data-theme="dark"] {
  color-scheme: dark;
  --bg-canvas: ${darkCanvas};
  --bg-surface-1: ${darkSurface1};
  --bg-surface-2: ${darkSurface2};
  --bg-surface-3: ${darkSurface3};
  --border-subtle: rgba(255, 255, 255, 0.09);
  --border-input: rgba(255, 255, 255, 0.24);
  --ink-1: ${darkInk1};
  --ink-2: ${darkInk2};
  --ink-3: ${darkInk3};
  --accent: ${darkAccent};
  --accent-fg: ${darkAccentFg};
  --shadow-card: none;
}

/* Accessible Keyboard Focus Ring & iOS Zero-Zoom Inputs */
:where(button, [role="button"], a[href], input, select, textarea):focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

:where(input, select, textarea) {
  min-height: var(--hit-min);
  font-size: 16px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
`;
}

/**
 * Wrap an authentic VoltAgent/awesome-design-md DESIGN.md with UX/UI Studio's
 * Anti-Slop & Chromium CDP verification header while keeping YAML frontmatter intact.
 */
export function composeBrandDesignMd(
  brand                   ,
  rawMd        ,
  tokensRelPath        
)         {
  const banner = [
    `> **UX/UI Studio v2.1 Brand Contract**: \`${brand.name}\` (\`${brand.slug}\` · ${brand.category} · ${brand.surfaceMode})`,
    `> **Compiled Tokens**: \`${tokensRelPath}\` (calibrated \`color-scheme\`, Three-Ink hierarchy, Vietnamese/Latin font fallbacks, \`--ease-ui\`)`,
    `> **Upstream Source**: [VoltAgent/awesome-design-md](${brand.upstreamUrl}) (MIT License)`,
    `> **Mandatory Guardrails**: Enforce WCAG AA >= 4.5:1 contrast, \`>= 44x44px\` touch targets, \`>= 16px\` mobile inputs, \`line-height >= 1.22\` on accented headings, \`ease-out\` \`< 300ms\` motion, zero button click shift, and verify \`0\` issues via \`npx github:BlackOwl242/uxui-studio audit http://localhost:3000 --full\`.`,
    ""
  ].join("\n");

  const fmMatch = rawMd.match(/^(---\r?\n[\s\S]*?\r?\n---\r?\n)/);
  if (fmMatch) {
    return `${fmMatch[1]}\n${banner}\n${rawMd.slice(fmMatch[1].length).trimStart()}`;
  }
  return `${banner}\n${rawMd}`;
}

export function formatBrandListMarkdown(
  brands                     ,
  opts                     = {}
)         {
  const lines           = [];
  const filterNote = [
    opts.category ? `category="${opts.category}"` : "",
    opts.surfaceMode ? `mode="${opts.surfaceMode}"` : ""
  ]
    .filter(Boolean)
    .join(", ");

  lines.push(
    `# UX/UI Studio · Awesome DESIGN.md Library (${brands.length} brand${brands.length === 1 ? "" : "s"}${filterNote ? ` · ${filterNote}` : ""})`
  );
  lines.push(
    `Source: VoltAgent/awesome-design-md (MIT License) · Offline-first compressed archive`
  );
  lines.push("");

  const byCat = new Map                             ();
  for (const b of brands) {
    const arr = byCat.get(b.category) ?? [];
    arr.push(b);
    byCat.set(b.category, arr);
  }

  for (const [cat, items] of byCat.entries()) {
    lines.push(`## ${cat} (${items.length})`);
    for (const b of items) {
      lines.push(
        `- **${b.name}** (\`${b.slug}\`) · \`${b.surfaceMode}\` · canvas \`${b.tokens.canvas}\` / primary \`${b.tokens.primary}\` · ${b.tokens.fontDisplay}`
      );
    }
    lines.push("");
  }

  lines.push(`Apply any brand into your project:`);
  lines.push(`  npx github:BlackOwl242/uxui-studio brands use <slug> --hooks`);
  lines.push(`  npx github:BlackOwl242/uxui-studio brands show <slug>`);
  return lines.join("\n");
}

export function formatBrandCategoriesMarkdown()         {
  const cats = listBrandCategories();
  const total = cats.reduce((s, c) => s + c.count, 0);
  const lines           = [];
  lines.push(`# UX/UI Studio · 11 Brand DESIGN.md Categories (${total} systems)`);
  lines.push("");
  lines.push("| # | Category ID | Category Name | Brands | Dark / Light | Featured Brands |");
  lines.push("|---|---|---|---|---|---|");
  cats.forEach((c, idx) => {
    const featured = c.sampleBrands.map((b) => b.name).join(", ");
    lines.push(
      `| ${idx + 1} | \`${c.id}\` | ${c.name} | ${c.count} | ${c.darkCount}D / ${c.lightCount}L | ${featured} |`
    );
  });
  lines.push("");
  lines.push("Explore all brands inside any category to pick one:");
  lines.push("  npx github:BlackOwl242/uxui-studio brands category fintech");
  lines.push("  npx github:BlackOwl242/uxui-studio brands category ai");
  return lines.join("\n");
}

export function formatCategoryPickerMarkdown(
  def                  ,
  brands                     
)         {
  const lines           = [];
  lines.push(`# ${def.name} (\`${def.id}\`) · ${brands.length} Brand DESIGN.md Systems`);
  lines.push("");
  lines.push("Select a brand below to inspect or apply into your project:");
  lines.push("");
  lines.push("| # | Brand | Slug | Mode | Canvas / Primary | Display Font | Aesthetic Character |");
  lines.push("|---|---|---|---|---|---|---|");
  brands.forEach((b, idx) => {
    const shortSummary = b.summary.length > 96 ? b.summary.slice(0, 93) + "..." : b.summary;
    lines.push(
      `| ${idx + 1} | **${b.name}** | \`${b.slug}\` | \`${b.surfaceMode}\` | \`${b.tokens.canvas}\` / \`${b.tokens.primary}\` | ${b.tokens.fontDisplay} | ${shortSummary} |`
    );
  });
  lines.push("");
  lines.push("Next step (replace `<slug>` with your chosen brand above):");
  lines.push("  npx github:BlackOwl242/uxui-studio brands use <slug> --hooks");
  lines.push("  npx github:BlackOwl242/uxui-studio brands install-skill <slug> --project");
  return lines.join("\n");
}

export function safeBrandSkillName(slug        )         {
  return `uxui-brand-${slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

export function generateBrandSkillMarkdown(brand                   )         {
  const skillName = safeBrandSkillName(brand.slug);
  const swatches = brand.tokens.palette
    .slice(0, 6)
    .map((p) => `- \`${p.name}\`: \`${p.hex}\``)
    .join("\n");

  return `---
name: ${skillName}
description: >-
  Apply the ${brand.name} (${brand.category}) visual design system (${brand.surfaceMode}, canvas ${brand.tokens.canvas}, primary ${brand.tokens.primary}, font ${brand.tokens.fontDisplay}) from VoltAgent/awesome-design-md paired with UX/UI Studio Anti-Slop Reflex Gates and live Chromium CDP verification.
---

# \`/${skillName}\` — ${brand.name} Brand Design System

> Source: [VoltAgent/awesome-design-md](${brand.upstreamUrl}) (MIT License) · Category: **${brand.category}** · Polarity: \`${brand.surfaceMode}\`

## Aesthetic Summary
${brand.summary}

## Core Tokens Snapshot
- **Canvas**: \`${brand.tokens.canvas}\` | **Surface 1**: \`${brand.tokens.surface1}\` | **Surface 2**: \`${brand.tokens.surface2}\`
- **Ink**: \`${brand.tokens.ink}\` | **Muted Ink**: \`${brand.tokens.inkMuted}\` | **Hairline**: \`${brand.tokens.hairline}\`
- **Primary**: \`${brand.tokens.primary}\` | **On Primary**: \`${brand.tokens.onPrimary}\`
- **Typography**: Display \`${brand.tokens.fontDisplay}\` · Body \`${brand.tokens.fontBody}\` · Mono \`${brand.tokens.fontMono}\` (always pair with Vietnamese/Latin-safe fallback \`'Inter', 'Plus Jakarta Sans', system-ui, sans-serif\`)
- **Geometry**: Card Radius \`${brand.tokens.radiusCard}\` · Control Radius \`${brand.tokens.radiusControl}\` · Card Padding \`${brand.tokens.spaceCard}\`

### Brand Swatches
${swatches}

## Execution Workflow
1. **Load full brand grammar** (all 9 sections & component recipes) via MCP \`uxui_get_brand_design_md({ brand: "${brand.slug}", includeTokensCss: true })\` or CLI \`npx github:BlackOwl242/uxui-studio brands show ${brand.slug}\`.
2. **Scaffold contract & calibrated Light/Dark CSS tokens** into the workspace:
   \`\`\`bash
   npx github:BlackOwl242/uxui-studio brands use ${brand.slug} --hooks
   \`\`\`
3. **Apply UX/UI Studio Anti-Slop & Motion Guardrails**: enforce WCAG AA >= 4.5:1 contrast, \`>= 44x44px\` touch targets, \`>= 16px\` mobile inputs, \`line-height >= 1.22\` for Vietnamese/accented headings, \`ease-out\` \`< 300ms\` motion, and \`0px\` button click width shift.
4. **Verify \`0\` issues in headless Chrome CDP** before finishing:
   \`\`\`bash
   npx github:BlackOwl242/uxui-studio audit http://localhost:3000 --full
   \`\`\`
`;
}

                                           
                              
              
                     
                   
 

                                            
               
                    
                    
                         
 

export function installBrandSkills(
  slugs          ,
  opts                          
)                              {
  const home = os.homedir();
  const roots = new Set        ();

  if (opts.scope === "global") {
    const agents = opts.agents && opts.agents.length > 0 ? opts.agents : (["codex"]             );
    for (const a of agents) {
      if (a === "antigravity") {
        roots.add(path.join(home, ".gemini", "config", "skills"));
      } else if (a === "claude") {
        roots.add(path.join(home, ".claude", "skills"));
      } else if (a === "cursor") {
        roots.add(path.join(home, ".cursor", "skills"));
      } else if (a === "windsurf") {
        roots.add(path.join(home, ".codeium", "windsurf", "skills"));
      } else {
        roots.add(path.join(home, ".agents", "skills"));
      }
    }
  } else {
    const agents =
      opts.agents && opts.agents.length > 0
        ? opts.agents
        : (() => {
            const list            = ["codex"];
            if (fs.existsSync(path.join(opts.cwd, ".claude"))) list.push("claude");
            if (fs.existsSync(path.join(opts.cwd, ".cursor"))) list.push("cursor");
            return list;
          })();
    for (const a of agents) {
      if (a === "claude") roots.add(path.join(opts.cwd, ".claude", "skills"));
      else if (a === "cursor") roots.add(path.join(opts.cwd, ".cursor", "skills"));
      else roots.add(path.join(opts.cwd, ".agents", "skills"));
    }
  }

  const results                              = [];
  for (const rawSlug of slugs) {
    const { brand } = readBrandDesignMd(rawSlug);
    const skillName = safeBrandSkillName(brand.slug);
    const content = generateBrandSkillMarkdown(brand);
    const writtenPaths           = [];

    for (const root of roots) {
      const targetFile = path.join(root, skillName, "SKILL.md");
      if (!opts.dryRun) {
        fs.mkdirSync(path.dirname(targetFile), { recursive: true });
        fs.writeFileSync(targetFile, content, "utf8");
      }
      writtenPaths.push(targetFile);
    }

    results.push({
      slug: brand.slug,
      brandName: brand.name,
      skillName,
      writtenPaths
    });
  }
  return results;
}

export function formatBrandSearchMarkdown(
  query        ,
  matches                    
)         {
  const lines           = [];
  lines.push(`# Brand DESIGN.md Search: "${query}" (${matches.length} matches)`);
  lines.push("");
  matches.forEach((m, idx) => {
    const b = m.brand;
    lines.push(
      `### ${idx + 1}. ${b.name} (\`${b.slug}\`) — ${b.category} · ${b.surfaceMode} (BM25 ${m.score})`
    );
    lines.push(`- **Aesthetic**: ${b.summary}`);
    lines.push(
      `- **Tokens**: Canvas \`${b.tokens.canvas}\` · Surface \`${b.tokens.surface1}\` · Ink \`${b.tokens.ink}\` · Primary \`${b.tokens.primary}\` · Font \`${b.tokens.fontDisplay}\``
    );
    lines.push(
      `- **Scaffold**: \`npx github:BlackOwl242/uxui-studio init --brand ${b.slug} --hooks\``
    );
    lines.push("");
  });
  return lines.join("\n");
}
