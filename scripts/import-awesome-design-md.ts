import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC_REPO = process.argv[2];

if (!SRC_REPO || !fs.existsSync(path.join(SRC_REPO, "design-md"))) {
  console.error(
    "Usage: node --experimental-strip-types scripts/import-awesome-design-md.ts <path-to-awesome-design-md>"
  );
  process.exit(1);
}

interface BrandTokens {
  canvas: string;
  surface1: string;
  surface2: string;
  ink: string;
  inkMuted: string;
  primary: string;
  onPrimary: string;
  hairline: string;
  fontDisplay: string;
  fontBody: string;
  fontMono: string;
  radiusCard: string;
  radiusControl: string;
  radiusPill: string;
  spaceCard: string;
  spaceSection: string;
  palette: Array<{ name: string; hex: string }>;
}

interface BrandCatalogEntry {
  slug: string;
  aliases: string[];
  name: string;
  category: string;
  summary: string;
  surfaceMode: "dark-first" | "light-first" | "dual";
  hasFrontmatter: boolean;
  byteLength: number;
  upstreamUrl: string;
  tokens: BrandTokens;
  keywords: string[];
}

function normalizeHex(raw: string): string | null {
  const m = raw.trim().match(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
  if (!m) return null;
  let h = m[1].toLowerCase();
  if (h.length === 3) {
    h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  }
  return `#${h}`;
}

function relativeLuminance(hex: string): number {
  const h = normalizeHex(hex) ?? "#ffffff";
  const r = parseInt(h.slice(1, 3), 16) / 255;
  const g = parseInt(h.slice(3, 5), 16) / 255;
  const b = parseInt(h.slice(5, 7), 16) / 255;
  const toLin = (c: number): number =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
}

function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

function pickOnColor(bgHex: string): string {
  const darkContrast = contrastRatio(bgHex, "#111318");
  const lightContrast = contrastRatio(bgHex, "#ffffff");
  return lightContrast >= darkContrast ? "#ffffff" : "#111318";
}

function parseReadmeCatalog(readmePath: string): Map<
  string,
  { name: string; category: string; summary: string }
> {
  const map = new Map<string, { name: string; category: string; summary: string }>();
  if (!fs.existsSync(readmePath)) return map;
  const lines = fs.readFileSync(readmePath, "utf8").split(/\r?\n/);
  let currentCategory = "General";
  for (const line of lines) {
    const catMatch = line.match(/^###\s+(.+?)\s*$/);
    if (catMatch) {
      currentCategory = catMatch[1].trim();
      continue;
    }
    const itemMatch = line.match(
      /^-\s+\[\*\*(.+?)\*\*\]\(https:\/\/getdesign\.md\/([^/]+)\/design-md\)\s*-\s*(.+)$/
    );
    if (itemMatch) {
      map.set(itemMatch[2].trim(), {
        name: itemMatch[1].trim(),
        category: currentCategory,
        summary: itemMatch[3].trim()
      });
    }
  }
  return map;
}

function parseFrontmatterBlocks(fm: string): {
  description: string;
  colors: Record<string, string>;
  typography: Record<string, Record<string, string>>;
  rounded: Record<string, string>;
  spacing: Record<string, string>;
} {
  let description = "";
  const colors: Record<string, string> = {};
  const typography: Record<string, Record<string, string>> = {};
  const rounded: Record<string, string> = {};
  const spacing: Record<string, string> = {};

  const descMatch = fm.match(/^description:\s*["']?([\s\S]*?)["']?\r?\n(?:\r?\n|[a-zA-Z_-]+:)/m);
  if (descMatch) {
    description = descMatch[1].replace(/\s+/g, " ").replace(/^["']|["']$/g, "").trim();
  }

  const lines = fm.split(/\r?\n/);
  let section = "";
  let currentTypoKey = "";

  for (const line of lines) {
    if (/^[a-zA-Z0-9_-]+:\s*$/.test(line)) {
      section = line.replace(/:.*/, "").trim();
      currentTypoKey = "";
      continue;
    }
    if (/^[a-zA-Z0-9_-]+:\s+\S/.test(line)) {
      section = "";
      currentTypoKey = "";
      continue;
    }

    if (section === "colors") {
      const m = line.match(/^\s+([a-zA-Z0-9_-]+):\s*["']?(#[0-9a-fA-F]{3,8})["']?/);
      if (m) {
        const hex = normalizeHex(m[2]);
        if (hex) colors[m[1].toLowerCase()] = hex;
      }
    } else if (section === "rounded") {
      const m = line.match(/^\s+([a-zA-Z0-9_-]+):\s*["']?([^"'\s#]+)["']?/);
      if (m) rounded[m[1].toLowerCase()] = m[2];
    } else if (section === "spacing") {
      const m = line.match(/^\s+([a-zA-Z0-9_-]+):\s*["']?([^"'\s#]+)["']?/);
      if (m) spacing[m[1].toLowerCase()] = m[2];
    } else if (section === "typography") {
      const sub = line.match(/^  ([a-zA-Z0-9_-]+):\s*$/);
      if (sub) {
        currentTypoKey = sub[1].toLowerCase();
        typography[currentTypoKey] = {};
      } else if (currentTypoKey) {
        const kv = line.match(/^    ([a-zA-Z0-9_-]+):\s*(.+)$/);
        if (kv) {
          typography[currentTypoKey][kv[1]] = kv[2].trim().replace(/^["']|["']$/g, "");
        }
      }
    }
  }

  return { description, colors, typography, rounded, spacing };
}

function firstColor(colors: Record<string, string>, keys: string[]): string | undefined {
  for (const k of keys) {
    if (colors[k]) return colors[k];
  }
  for (const k of keys) {
    const found = Object.entries(colors).find(([ck]) => ck.includes(k));
    if (found) return found[1];
  }
  return undefined;
}

function extractTokensFromMarkdownOnly(raw: string): {
  summary: string;
  tokens: BrandTokens;
} {
  const pMatch = raw.match(/##\s*1\.[^\n]*\r?\n+([^\n#][^\n]+)/);
  const summary = pMatch ? pMatch[1].replace(/\*\*/g, "").trim().slice(0, 220) : "";

  const colorSection = raw.match(/##\s*2\.[\s\S]*?(?=\r?\n##\s*3\.|$)/)?.[0] ?? raw;
  const namedColors: Array<{
    name: string;
    hex: string;
    context: string;
    subsection: string;
  }> = [];
  const seenHex = new Set<string>();
  let currentSub = "general";

  for (const line of colorSection.split(/\r?\n/)) {
    const subM = line.match(/^###\s+(.+)$/);
    if (subM) {
      currentSub = subM[1].toLowerCase().trim();
      continue;
    }
    const hexMatch = line.match(/`?(#[0-9a-fA-F]{6})`?/);
    if (!hexMatch) continue;
    const hex = normalizeHex(hexMatch[1]);
    if (!hex) continue;
    const labelMatch = line.match(/\*\*(.+?)\*\*/);
    const name = labelMatch ? labelMatch[1].trim() : `token-${namedColors.length + 1}`;
    namedColors.push({ name, hex, context: line.toLowerCase(), subsection: currentSub });
    seenHex.add(hex);
  }

  const surfaceEntries = namedColors.filter((c) => /surface|background/.test(c.subsection));
  const textEntries = namedColors.filter((c) => /text|neutral/.test(c.subsection));
  const primaryEntries = namedColors.filter((c) => /primary|accent|brand/.test(c.subsection));

  const darkCue =
    /\b(dark|near-black|jet-black|cathedral of darkness|nocturnal|cinematic|near-black cocoon)\b/i.test(
      summary
    ) && !/\bwhite backgrounds?\b|\bcreamy\b|\bwarm.*cream\b|\bputty-cream\b/i.test(summary);

  // 1. Canvas: prefer explicit "page canvas / page background / deepest background / primary surface"
  const canvas =
    namedColors.find((c) =>
      /(?:page canvas|primary page canvas|page background|primary canvas|deepest background|default page background|default dark surface|dominant surface|primary surface|dominant background)/.test(
        c.context
      )
    )?.hex ??
    surfaceEntries[0]?.hex ??
    (darkCue
      ? namedColors.find((c) => relativeLuminance(c.hex) < 0.08)?.hex ?? "#121214"
      : namedColors.find((c) => relativeLuminance(c.hex) > 0.78)?.hex ?? "#ffffff");

  const isDarkCanvas = relativeLuminance(canvas) < 0.25;

  // 2. Elevated surfaces
  const surface1 =
    surfaceEntries.find(
      (c) =>
        c.hex !== canvas &&
        (isDarkCanvas ? relativeLuminance(c.hex) < 0.28 : relativeLuminance(c.hex) > 0.7)
    )?.hex ??
    namedColors.find(
      (c) =>
        c.hex !== canvas &&
        /card|elevated|surface|lifted|ash|container/.test(c.context) &&
        (isDarkCanvas ? relativeLuminance(c.hex) < 0.28 : relativeLuminance(c.hex) > 0.7)
    )?.hex ??
    (isDarkCanvas ? "#1a1b1f" : "#f6f7f9");

  const surface2 =
    surfaceEntries.find(
      (c) =>
        c.hex !== canvas &&
        c.hex !== surface1 &&
        (isDarkCanvas ? relativeLuminance(c.hex) < 0.35 : relativeLuminance(c.hex) > 0.65)
    )?.hex ?? (isDarkCanvas ? "#24262c" : "#eceef2");

  // 3. Ink: must achieve >= 4.5 contrast on canvas (prefer explicit primary text anywhere first)
  const ink =
    namedColors.find(
      (c) =>
        /(?:primary text|primary heading|headline and body|body text on dark|--text-base)/.test(
          c.context
        ) && contrastRatio(canvas, c.hex) >= 6.0
    )?.hex ??
    textEntries.find(
      (c) =>
        /primary|headline|heading|base text|--text-base|ink/.test(c.context) &&
        contrastRatio(canvas, c.hex) >= 4.5
    )?.hex ??
    textEntries.find((c) => contrastRatio(canvas, c.hex) >= 4.5)?.hex ??
    (isDarkCanvas ? "#f5f5f7" : "#141416");

  const inkMuted =
    textEntries.find(
      (c) =>
        c.hex !== ink &&
        /secondary|muted|silver|subtext|body|graphite|slate/.test(c.context) &&
        contrastRatio(canvas, c.hex) >= 3.5
    )?.hex ??
    textEntries.find((c) => c.hex !== ink && contrastRatio(canvas, c.hex) >= 3.5)?.hex ??
    (isDarkCanvas ? "#a8acb5" : "#525763");

  // 4. Primary brand accent: prefer explicit CTA/brand accent that contrasts with canvas
  const primary =
    primaryEntries.find(
      (c) =>
        c.hex !== canvas &&
        !/never as a ui color/.test(c.context) &&
        /cta|accent|brand green|signature|button|primary brand/.test(c.context) &&
        contrastRatio(canvas, c.hex) >= 1.8
    )?.hex ??
    primaryEntries.find(
      (c) =>
        c.hex !== canvas &&
        !/never as a ui color/.test(c.context) &&
        contrastRatio(canvas, c.hex) >= 1.8
    )?.hex ??
    namedColors.find((c) => c.hex !== canvas && contrastRatio(canvas, c.hex) >= 3.0)?.hex ??
    ink;

  const hairline =
    namedColors.find((c) => /border|hairline|divider|separator|frame/.test(c.context))?.hex ??
    (isDarkCanvas ? "#2c2f36" : "#e2e5ea");

  // 5. Fonts from Section 3 (strictly inside ### Font Family / ### Font Families)
  const typoSection = raw.match(/##\s*3\.[\s\S]*?(?=\r?\n##\s*4\.|$)/)?.[0] ?? "";
  const fontSub =
    typoSection.match(/###\s*Font\s*Famil(?:y|ies)[\s\S]*?(?=\r?\n###\s+|$)/i)?.[0] ?? typoSection;
  const cleanFontName = (rawFont: string): string =>
    rawFont
      .split(",")[0]
      .replace(/^["'`]+|["'`]+$/g, "")
      .replace(/\s*\(.*\)$/, "")
      .trim();

  const fontBulletLines = fontSub
    .split(/\r?\n/)
    .filter((l) => /^-\s+\*\*/.test(l) && !/no italic|no opentype|loading fallback|fallback stack/i.test(l));

  const extractFontFromLine = (line: string): string | null => {
    const bt = line.match(/`([^`]+)`/);
    if (bt) {
      const candidate = cleanFontName(bt[1]);
      if (candidate && /^[A-Za-z]/.test(candidate) && !/^(?:text-|font-|letter|line|cv\d|ss\d)/i.test(candidate)) {
        return candidate;
      }
    }
    const bold = line.match(/^-\s+\*\*([^*]+)\*\*\s*(?:\([^)]+\))?\s*[—-]/);
    if (bold) {
      const candidate = cleanFontName(bold[1]);
      if (candidate && /^[A-Za-z]/.test(candidate) && !/^(?:display|body|primary|secondary|title|ui|fallback|font)/i.test(candidate)) {
        return candidate;
      }
    }
    return null;
  };

  const extractedFonts = fontBulletLines
    .map(extractFontFromLine)
    .filter((x): x is string => Boolean(x));

  const fontDisplay = extractedFonts[0] || "Inter";
  const fontBody = extractedFonts[1] || fontDisplay || "Inter";
  const fontMono =
    extractedFonts.find((f) => /mono|code|courier|consolas/i.test(f)) || "JetBrains Mono";

  const radMatches = [...raw.matchAll(/radius[:\s]+`?(\d+px)`?/gi)].map((m) => m[1]);
  const radiusCard =
    radMatches.find((r) => parseInt(r, 10) >= 4 && parseInt(r, 10) <= 32) ?? "12px";

  const uniquePalette: Array<{ name: string; hex: string }> = [];
  const palSeen = new Set<string>();
  for (const c of namedColors) {
    if (palSeen.has(c.hex)) continue;
    palSeen.add(c.hex);
    uniquePalette.push({ name: c.name, hex: c.hex });
    if (uniquePalette.length >= 8) break;
  }

  return {
    summary,
    tokens: {
      canvas,
      surface1,
      surface2,
      ink,
      inkMuted,
      primary,
      onPrimary: pickOnColor(primary),
      hairline,
      fontDisplay,
      fontBody,
      fontMono,
      radiusCard,
      radiusControl: "8px",
      radiusPill: "9999px",
      spaceCard: "24px",
      spaceSection: "80px",
      palette: uniquePalette
    }
  };
}

function buildAliases(slug: string, name: string): string[] {
  const set = new Set<string>();
  const add = (v: string): void => {
    const clean = v.trim().toLowerCase();
    if (clean && clean !== slug) set.add(clean);
  };

  add(name.toLowerCase());
  add(name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
  add(name.toLowerCase().replace(/[^a-z0-9]+/g, ""));

  if (slug.includes(".")) {
    add(slug.split(".")[0]);
    add(slug.replace(/\./g, ""));
    add(slug.replace(/\./g, "-"));
  }

  const manual: Record<string, string[]> = {
    "linear.app": ["linear"],
    "cal": ["cal.com", "calcom"],
    "tailwindcss": ["tailwind", "tw"],
    "ysl": ["saint-laurent", "saint laurent", "yves-saint-laurent"],
    "squareup": ["square"],
    "runwayml": ["runway"],
    "theverge": ["the-verge", "verge"],
    "monday": ["monday.com"],
    "dell-1996": ["dell", "retro-dell", "1996"],
    "nintendo-2001": ["nintendo", "retro-nintendo", "2001", "y2k"],
    "x.ai": ["xai", "grok"],
    "mistral.ai": ["mistral"],
    "opencode.ai": ["opencode"],
    "together.ai": ["together"],
    "bmw-m": ["bmwm"],
    "character": ["character.ai", "characterai"],
    "aljazeera": ["al-jazeera"]
  };

  for (const m of manual[slug] ?? []) add(m);
  return Array.from(set);
}

function extractKeywords(
  slug: string,
  name: string,
  category: string,
  summary: string,
  surfaceMode: string,
  tokens: BrandTokens
): string[] {
  const raw = `${slug} ${name} ${category} ${summary} ${surfaceMode} ${tokens.fontDisplay} ${tokens.fontBody}`;
  const stop = new Set([
    "the",
    "and",
    "for",
    "with",
    "from",
    "that",
    "this",
    "into",
    "over",
    "built",
    "uses",
    "used",
    "design",
    "system",
    "website",
    "page",
    "pages"
  ]);
  const toks = raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !stop.has(t));
  return Array.from(new Set(toks)).slice(0, 32);
}

const readmeMeta = parseReadmeCatalog(path.join(SRC_REPO, "README.md"));
const designRoot = path.join(SRC_REPO, "design-md");
const slugs = fs
  .readdirSync(designRoot, { withFileTypes: true })
  .filter((d) => d.isDirectory() && fs.existsSync(path.join(designRoot, d.name, "DESIGN.md")))
  .map((d) => d.name)
  .sort((a, b) => a.localeCompare(b));

const catalog: BrandCatalogEntry[] = [];
const rawBundle: Record<string, string> = {};

const EXTRA_META: Record<string, { name: string; category: string; summary: string }> = {
  slack: {
    name: "Slack",
    category: "Productivity & SaaS",
    summary:
      "Team messaging workspace. Aubergine purple primary chrome, crisp white message stream, rounded pill controls, and dense sidebar channels."
  }
};

for (const slug of slugs) {
  const mdPath = path.join(designRoot, slug, "DESIGN.md");
  const rawMd = fs.readFileSync(mdPath, "utf8");
  rawBundle[slug] = rawMd;

  const meta = readmeMeta.get(slug) ?? EXTRA_META[slug] ?? {
    name: slug.charAt(0).toUpperCase() + slug.slice(1),
    category: "General",
    summary: ""
  };

  const fmMatch = rawMd.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  let tokens: BrandTokens;
  let summary = meta.summary;
  let hasFrontmatter = false;

  if (fmMatch) {
    hasFrontmatter = true;
    const parsed = parseFrontmatterBlocks(fmMatch[1]);
    if (!summary && parsed.description) {
      summary = parsed.description.slice(0, 220);
    }

    const c = parsed.colors;
    const summaryDark =
      /\b(dark-first|near-black|void-black|cinema-black|obsidian|night|dark theme|dark interface|dark ui|dark dashboard|dark-native|dark emerald|dark chrome|midnight-navy|ink-violet)\b/i.test(
        `${summary} ${parsed.description}`
      );

    let canvas = firstColor(c, [
      "canvas",
      summaryDark ? "canvas-night" : "canvas-light",
      summaryDark ? "surface-canvas-dark" : "surface-canvas-light",
      summaryDark ? "surface-dark" : "surface",
      "canvas-light",
      "canvas-night",
      "surface-canvas-light",
      "surface-canvas-dark",
      "surface-soft",
      "surface",
      "bg"
    ]);
    if (!canvas) {
      // Binance / PlayStation / Revolut fallback
      if (summaryDark && c["ink"] && relativeLuminance(c["ink"]) < 0.08) {
        canvas = c["ink"];
      } else {
        canvas = summaryDark ? "#111318" : "#ffffff";
      }
    }

    const isDark = relativeLuminance(canvas) < 0.25;
    const surface1 =
      firstColor(c, [
        "surface-1",
        "surface-card",
        "canvas-soft",
        "surface-soft",
        "surface",
        isDark ? "canvas-night-elevated" : "canvas-cream",
        isDark ? "surface-elevated-dark" : "canvas-soft-2"
      ]) ?? (isDark ? "#17191f" : "#f6f7f9");

    const surface2 =
      firstColor(c, [
        "surface-2",
        "canvas-soft-2",
        "surface-elevated",
        "surface-subtle",
        "stone"
      ]) ?? (isDark ? "#20232b" : "#eef0f4");

    let ink = firstColor(c, ["ink", "on-dark", "body", "text"]) ?? (isDark ? "#f4f6fa" : "#14161a");
    if (contrastRatio(canvas, ink) < 3.0) {
      // e.g. binance where ink is dark while canvas is dark -> pick light body/on-dark
      ink =
        firstColor(c, ["on-dark", "body", "on-primary", "inverse-canvas"]) ??
        (isDark ? "#f4f6fa" : "#14161a");
      if (contrastRatio(canvas, ink) < 3.0) {
        ink = isDark ? "#f4f6fa" : "#14161a";
      }
    }

    let inkMuted =
      firstColor(c, ["ink-muted", "ink-secondary", "body", "muted", "mute", "ink-subtle", "ash"]) ??
      (isDark ? "#a3acb9" : "#4b5563");
    if (contrastRatio(canvas, inkMuted) < 3.0) {
      inkMuted = isDark ? "#a3acb9" : "#4b5563";
    }

    let primary = firstColor(c, ["primary", "accent", "brand"]) ?? (isDark ? "#f4f6fa" : "#14161a");
    if (contrastRatio(canvas, primary) < 1.35 && isDark) {
      primary =
        Object.entries(c).find(
          ([k, hex]) =>
            /accent|violet|lime|green|emerald|blue|cyan|pink|brand|cta/.test(k) &&
            contrastRatio(canvas, hex) >= 2.2
        )?.[1] ??
        firstColor(c, ["on-dark", "inverse-canvas", "on-primary"]) ??
        ink;
    }
    let onPrimary = firstColor(c, ["on-primary"]) ?? pickOnColor(primary);
    if (contrastRatio(primary, onPrimary) < 3.0) {
      onPrimary = pickOnColor(primary);
    }

    const hairline =
      firstColor(c, [
        isDark ? "hairline-on-dark" : "hairline-on-light",
        "hairline",
        "hairline-soft",
        "border"
      ]) ?? (isDark ? "#2a2e38" : "#e5e7eb");

    const typoEntries = Object.entries(parsed.typography);
    const displayTypo =
      typoEntries.find(([k]) => /display|hero|h1|title/.test(k))?.[1] ?? typoEntries[0]?.[1];
    const bodyTypo =
      typoEntries.find(([k]) => /^body$|body-md|body-sm|text|paragraph/.test(k))?.[1] ??
      displayTypo;
    const monoTypo = typoEntries.find(([k]) => /mono|code/.test(k))?.[1];

    const cleanFont = (f?: string, fallback = "Inter"): string => {
      if (!f) return fallback;
      const first = f.split(",")[0].replace(/^["']|["']$/g, "").trim();
      return first || fallback;
    };

    const palette = Object.entries(c)
      .filter(([, hex]) => Boolean(hex))
      .reduce<Array<{ name: string; hex: string }>>((acc, [k, hex]) => {
        if (!acc.some((x) => x.hex === hex)) acc.push({ name: k, hex });
        return acc;
      }, [])
      .slice(0, 8);

    tokens = {
      canvas,
      surface1,
      surface2,
      ink,
      inkMuted,
      primary,
      onPrimary,
      hairline,
      fontDisplay: cleanFont(displayTypo?.fontFamily, "Inter"),
      fontBody: cleanFont(bodyTypo?.fontFamily, "Inter"),
      fontMono: cleanFont(monoTypo?.fontFamily, "JetBrains Mono"),
      radiusCard: parsed.rounded["lg"] ?? parsed.rounded["card"] ?? parsed.rounded["md"] ?? "12px",
      radiusControl: parsed.rounded["md"] ?? parsed.rounded["sm"] ?? "8px",
      radiusPill: parsed.rounded["pill"] ?? parsed.rounded["full"] ?? "9999px",
      spaceCard: parsed.spacing["lg"] ?? parsed.spacing["xl"] ?? "24px",
      spaceSection: parsed.spacing["section"] ?? parsed.spacing["xxl"] ?? "80px",
      palette
    };
  } else {
    const extracted = extractTokensFromMarkdownOnly(rawMd);
    if (!summary) summary = extracted.summary;
    tokens = extracted.tokens;
  }

  const canvasLum = relativeLuminance(tokens.canvas);
  const surfaceMode: "dark-first" | "light-first" | "dual" =
    canvasLum < 0.25 ? "dark-first" : "light-first";

  const aliases = buildAliases(slug, meta.name);
  const keywords = extractKeywords(slug, meta.name, meta.category, summary, surfaceMode, tokens);

  catalog.push({
    slug,
    aliases,
    name: meta.name,
    category: meta.category,
    summary,
    surfaceMode,
    hasFrontmatter,
    byteLength: Buffer.byteLength(rawMd, "utf8"),
    upstreamUrl: `https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/${slug}/DESIGN.md`,
    tokens,
    keywords
  });
}

const assetsDir = path.join(ROOT, "assets");
fs.mkdirSync(assetsDir, { recursive: true });

const catalogPayload = {
  source: "VoltAgent/awesome-design-md",
  sourceUrl: "https://github.com/VoltAgent/awesome-design-md",
  license: "MIT",
  count: catalog.length,
  categories: Array.from(new Set(catalog.map((b) => b.category))),
  brands: catalog
};

const catalogPath = path.join(assetsDir, "brand-catalog.json");
fs.writeFileSync(catalogPath, JSON.stringify(catalogPayload, null, 2) + "\n", "utf8");

const bundleBuffer = Buffer.from(JSON.stringify(rawBundle), "utf8");
const compressed = zlib.brotliCompressSync(bundleBuffer, {
  params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 }
});
const bundlePath = path.join(assetsDir, "awesome-design-md.br");
fs.writeFileSync(bundlePath, compressed);

const licenseSrc = path.join(SRC_REPO, "LICENSE");
const licenseDst = path.join(assetsDir, "AWESOME-DESIGN-MD-LICENSE.txt");
if (fs.existsSync(licenseSrc)) {
  fs.copyFileSync(licenseSrc, licenseDst);
}

const darkCount = catalog.filter((b) => b.surfaceMode === "dark-first").length;
const lightCount = catalog.filter((b) => b.surfaceMode === "light-first").length;

console.log(
  `Imported ${catalog.length} brands across ${catalogPayload.categories.length} categories ` +
    `(${darkCount} dark-first, ${lightCount} light-first).`
);
console.log(
  `  - ${path.relative(ROOT, catalogPath)}: ${Math.round(fs.statSync(catalogPath).size / 1024)} KB`
);
console.log(
  `  - ${path.relative(ROOT, bundlePath)}: ${Math.round(compressed.length / 1024)} KB (brotli of ${Math.round(bundleBuffer.length / 1024)} KB)`
);
console.log(`  - ${path.relative(ROOT, licenseDst)}: MIT attribution written.`);
