// Generated from src/static-audit.ts — do not edit directly.
import fs from "node:fs";
import path from "node:path";
                                                                      

                      
             
                     
                                     
                
                  
              
 

const SUPPORTED_EXTS = new Set([
  ".tsx",
  ".jsx",
  ".vue",
  ".svelte",
  ".astro",
  ".html",
  ".css",
  ".scss",
  ".dart",
  ".swift",
  ".kt"
]);

const IGNORE_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  ".next",
  "coverage",
  ".turbo",
  ".svelte-kit",
  ".nuxt"
]);

export const STATIC_RULES               = [
  // --- Original 10 Core Token & Accessibility Rules ---
  {
    id: "PURE_HEX_COLOR",
    severity: "WARN",
    category: "accessibility",
    regex: /#(?:000000|ff0000|00ff00|0000ff|ffff00|ff00ff)\b/gi,
    message: "Pure #000000 or uncalibrated RGB primary hex detected.",
    fix: "Use calibrated Three-Ink neutrals (#1F2328 light, #121212 dark) and HSB-balanced semantic tokens."
  },
  {
    id: "TAILWIND_PURE_BLACK",
    severity: "WARN",
    category: "accessibility",
    regex: /\b(?:bg-black|text-black)(?!\/)\b/g,
    message: "Raw Tailwind `bg-black` or `text-black` without opacity modifier.",
    fix: "Prefer surface tokens (`bg-zinc-950` / `#121212`) and primary ink (`text-slate-900` / `#0F172A`)."
  },
  {
    id: "MUDDY_DROP_SHADOW",
    severity: "WARN",
    category: "geometry",
    regex: /(?:box-shadow|boxShadow)\s*:[^;\n}]*rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\.[3-9]\d*\s*\)/gi,
    message: "High-opacity pure-black drop shadow (>= 0.30 alpha) creates muddy elevation.",
    fix: "Use diffused ambient elevation (`0 12px 32px -8px rgba(15, 23, 42, 0.07)`) or a subtle 1px hairline."
  },
  {
    id: "FOCUS_RING_REMOVED",
    severity: "ERROR",
    category: "accessibility",
    regex: /\b(?:outline-none|outline:\s*none)\b(?![^"';\n]*(?:focus-visible|focus:ring))/gi,
    message: "Focus outline removed without a visible keyboard replacement (WCAG 2.4.7).",
    fix: "Pair `outline-none` with `focus-visible:ring-2` or an explicit `:focus-visible` outline."
  },
  {
    id: "MOBILE_100VH_TRAP",
    severity: "INFO",
    category: "mobile",
    regex: /\b(?:h-screen|min-h-screen|100vh)\b/g,
    message: "Static `100vh` / `h-screen` jumps or clips sticky CTAs behind mobile browser chrome.",
    fix: "Use `100dvh` (`min-h-[100dvh]` / `min-h-dvh`) for stable mobile viewport height."
  },
  {
    id: "VAGUE_BUTTON_COPY",
    severity: "WARN",
    category: "ai-slop",
    regex: /<button\b[^>]*>\s*(?:OK|Okay|Yes|No|Submit)\s*<\/button>/gi,
    message: "Ambiguous button label ('OK', 'Yes', 'No', 'Submit') increases misclick risk.",
    fix: "Use explicit verb + object microcopy (e.g., 'Save changes', 'Delete workspace', 'Keep project')."
  },
  {
    id: "CENTERED_PARAGRAPH",
    severity: "INFO",
    category: "geometry",
    regex: /<p\b[^>]*class(?:Name)?=["'][^"']*\btext-center\b[^"']*["'][^>]*>/gi,
    message: "Center-aligned `<p>` block detected.",
    fix: "Keep centered copy <= 2 short lines; left-align paragraphs >= 3 lines at 45-75ch."
  },
  {
    id: "INPUT_UNDER_16PX",
    severity: "WARN",
    category: "mobile",
    regex: /<input\b[^>]*class(?:Name)?=["'][^"']*\b(?:text-xs|text-sm|text-\[(?:1[0-5]|[1-9])px\])\b[^"']*["'][^>]*>/gi,
    message: "Input text smaller than 16px triggers forced Safari iOS viewport zoom on focus.",
    fix: "Set mobile `<input>` font-size to `>= 16px` (`text-base`)."
  },
  {
    id: "IMAGE_MISSING_ALT",
    severity: "WARN",
    category: "accessibility",
    regex: /<img\b(?![^>]*\balt=)[^>]*>/gi,
    message: "`<img>` element is missing an `alt` attribute.",
    fix: "Provide descriptive `alt` text for content photos, or `alt=\"\"` for purely decorative imagery."
  },
  {
    id: "PRICE_TRAILING_ZEROS",
    severity: "INFO",
    category: "ai-slop",
    regex: /\$\d{1,3}(?:,\d{3})*\.00\b/g,
    message: "Whole-dollar display price includes trailing `.00` visual noise.",
    fix: "Trim `.00` on whole prices (`$1,199` instead of `$1,199.00`) for cleaner visual scanning."
  },

  // --- v2.0 Anti-Slop Reflex Gates, Dark Leaks & Motion Craft Rules ---
  {
    id: "AI_SLOP_COPY",
    severity: "WARN",
    category: "ai-slop",
    regex: /\b(?:elevate your (?:workflow|modern|experience|business)|revolutionize (?:your|the way)|seamless (?:ai )?collaboration|supercharge your productivity|unlock the (?:full )?power of|next-generation (?:ai )?platform|transform the way you)\b/gi,
    message: "Clichéd AI marketing filler copy detected ('Elevate your workflow', 'Seamless...', etc.).",
    fix: "Replace buzzwords with concrete product outcomes and specific user actions (e.g., 'Tasks, due dates, and one board for your team.')."
  },
  {
    id: "AI_GRADIENT_TEXT",
    severity: "WARN",
    category: "ai-slop",
    regex: /(?:bg-clip-text[^"'\n]*(?:from-(?:purple|indigo|violet|fuchsia)-|to-(?:purple|indigo|pink|fuchsia)-)|(?:from-(?:purple|indigo|violet|fuchsia)-|to-(?:purple|indigo|pink|fuchsia)-)[^"'\n]*bg-clip-text)/gi,
    message: "Generic purple/indigo gradient text-clip headline is a classic AI-slop tell.",
    fix: "Use crisp solid monochrome display typography with optical weight/tracking hierarchy."
  },
  {
    id: "DECORATIVE_BLUR_BLOB",
    severity: "WARN",
    category: "ai-slop",
    regex: /(?:blur-3xl|blur-\[(?:[89]\d|[1-9]\d{2})px\])[^"'\n]*(?:rounded-full|bg-(?:purple|indigo|violet|pink|fuchsia)-)|(?:bg-(?:purple|indigo|violet|pink|fuchsia)-[^"'\n]*blur-3xl)/gi,
    message: "Decorative blurred neon background orb detected (AI-slop filler & GPU fill-rate tax).",
    fix: "Remove floating blur orbs; use clean 1px hairlines, tonal surface elevation, or purposeful studio lighting."
  },
  {
    id: "ANIMATION_EASE_IN_ENTRANCE",
    severity: "WARN",
    category: "motion",
    regex: /\b(?:ease-in(?!-out)|transition-timing-function\s*:\s*ease-in(?!-out)|animation-timing-function\s*:\s*ease-in(?!-out)|ease\s*:\s*["']easeIn["'])\b/g,
    message: "`ease-in` timing curve on UI transitions feels sluggish and unresponsive on entrances.",
    fix: "Use `ease-out` or a crisp exponential curve (`cubic-bezier(0.23, 1, 0.32, 1)`) for entering/interactive elements."
  },
  {
    id: "ANIMATION_DURATION_SLOP",
    severity: "WARN",
    category: "motion",
    regex: /(?:\bduration-(?:700|1000|\[(?:[6-9]\d{2}|[1-9]\d{3})ms\])\b|transition[^;\n}]*(?<![0-9.])(?:[6-9]\d{2}ms|[1-9]\d{3}ms|0\.[6-9]\d*s|[1-9](?:\.\d+)?s)\b)/gi,
    message: "Sluggish UI micro-transition duration (>= 600ms) violates the sub-300ms responsiveness bar.",
    fix: "Keep micro-interactions between 120ms and 260ms (`duration-150` / `duration-200`)."
  },
  {
    id: "TRANSITION_ALL_ANTIPATTERN",
    severity: "WARN",
    category: "performance",
    regex: /\b(?:transition-all|transition\s*:\s*all\b)/gi,
    message: "`transition: all` animates unintended layout properties and causes frame drops under load.",
    fix: "Transition only explicit GPU-composited properties (`transition: transform 180ms, opacity 180ms` or `transition-colors`)."
  },
  {
    id: "HTML_OVERFLOW_HIDDEN_LOCK",
    severity: "WARN",
    category: "performance",
    regex: /(?:html\s*\{[^}]*overflow\s*:\s*hidden|document\.documentElement\.style\.overflow\s*=\s*["']hidden["'])/gi,
    message: "Setting `overflow: hidden` on `<html>` causes scrollbar layout jumps and modal freeze lag.",
    fix: "Use `overflow-x: clip` for horizontal clipping and `scrollbar-gutter: stable` for modal scroll locks."
  }
];

function collectFiles(targetPath        , acc           = [], isRoot = true)           {
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) {
    if (isRoot || SUPPORTED_EXTS.has(path.extname(targetPath).toLowerCase())) {
      acc.push(targetPath);
    }
    return acc;
  }
  for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    collectFiles(path.join(targetPath, entry.name), acc, false);
  }
  return acc;
}

/**
 * File-level multi-line static checks (Dark leaks, Framer Motion micro-overhead, Eyebrow spam).
 */
function runFileLevelChecks(rel        , content        , lines          , findings                )       {
  const hasIgnoreAll = content.includes("uxui-ignore-file");
  if (hasIgnoreAll) return;

  // 1. DARK_MODE_HARDCODED_WHITE: file uses dark mode but has un-themed bg-white without dark:bg-*
  const fileUsesDark = /\bdark:|\bprefers-color-scheme:\s*dark\b|\.dark\b/.test(content);
  if (fileUsesDark) {
    lines.forEach((line, idx) => {
      if (line.includes("uxui-ignore")) return;
      if (/\bbg-white\b/.test(line) && !/\bdark:bg-/.test(line)) {
        findings.push({
          id: "DARK_MODE_HARDCODED_WHITE",
          severity: "WARN",
          category: "dark-leaks",
          source: "static",
          location: rel,
          line: idx + 1,
          snippet: line.trim().slice(0, 120),
          message: "Hardcoded `bg-white` in a dark-mode component without a `dark:bg-*` override causes blinding white leaks.",
          fix: "Pair `bg-white` with a calibrated dark surface (`dark:bg-[#141822]` / `bg-[var(--bg-surface-1)]`)."
        });
      }
    });

    // 2. MISSING_COLOR_SCHEME_DARK: CSS/HTML declares dark mode but omits color-scheme: dark
    const isStyleOrHtml = rel.endsWith(".css") || rel.endsWith(".scss") || rel.endsWith(".html");
    if (
      isStyleOrHtml &&
      /\bprefers-color-scheme:\s*dark\b|\.(?:dark)\s*\{/.test(content) &&
      !/(?<!prefers-)color-scheme\s*:\s*(?:dark|light\s+dark|dark\s+light)/i.test(content)
    ) {
      findings.push({
        id: "MISSING_COLOR_SCHEME_DARK",
        severity: "INFO",
        category: "dark-leaks",
        source: "static",
        location: rel,
        line: 1,
        message: "Dark-mode stylesheet omits `color-scheme: dark`, leaving native scrollbars, selects, and date pickers bright white.",
        fix: "Add `color-scheme: dark;` inside your dark theme selector (`:root` / `.dark`)."
      });
    }
  }

  // 3. FRAMER_MOTION_MICRO_OVERHEAD: imports framer-motion solely for trivial whileHover/whileTap
  const importsFramer = /from\s+["'](?:framer-motion|motion\/react)["']/.test(content);
  if (importsFramer) {
    const usesMicro = /\b(?:whileHover|whileTap)\s*=/.test(content);
    const usesHeavyApis =
      /\b(?:AnimatePresence|useScroll|useTransform|useSpring|useMotionValue|layoutId|drag=|Reorder)\b/.test(
        content
      );
    if (usesMicro && !usesHeavyApis) {
      const importLine = Math.max(
        1,
        lines.findIndex((l) => /framer-motion|motion\/react/.test(l)) + 1
      );
      findings.push({
        id: "FRAMER_MOTION_MICRO_OVERHEAD",
        severity: "INFO",
        category: "performance",
        source: "static",
        location: rel,
        line: importLine,
        snippet: lines[importLine - 1]?.trim().slice(0, 120),
        message: "Framer Motion (+36-50 KB JS) imported only for simple `whileHover`/`whileTap` states.",
        fix: "Replace trivial hover/tap motion with zero-JS GPU-composited CSS `transition` and `linear()` spring timing."
      });
    }
  }
}

export function runStaticAudit(targetPath        , cwd = process.cwd())              {
  const started = Date.now();
  const resolved = path.resolve(cwd, targetPath);
  if (!fs.existsSync(resolved)) {
    throw new Error(`Target path does not exist: ${targetPath}`);
  }

  const files = collectFiles(resolved);
  const findings                 = [];

  for (const file of files) {
    const rel = path.relative(cwd, file).replace(/\\/g, "/") || path.basename(file);
    const content = fs.readFileSync(file, "utf8");
    const lines = content.split(/\r?\n/);

    lines.forEach((line, idx) => {
      if (line.includes("uxui-ignore")) return;
      for (const rule of STATIC_RULES) {
        rule.regex.lastIndex = 0;
        if (rule.regex.exec(line)) {
          findings.push({
            id: rule.id,
            severity: rule.severity,
            category: rule.category,
            source: "static",
            location: rel,
            line: idx + 1,
            snippet: line.trim().slice(0, 120),
            message: rule.message,
            fix: rule.fix
          });
        }
      }
    });

    runFileLevelChecks(rel, content, lines, findings);
  }

  return {
    target: targetPath,
    mode: "static",
    scannedCount: files.length,
    durationMs: Date.now() - started,
    findings
  };
}

export function toSarifLog(report             )         {
  const rulesMap = new Map                                                      ();
  for (const f of report.findings) {
    if (!rulesMap.has(f.id)) {
      rulesMap.set(f.id, { id: f.id, message: f.message, fix: f.fix });
    }
  }

  return {
    version: "2.1.0",
    $schema: "https://json.schemastore.org/sarif-2.1.0.json",
    runs: [
      {
        tool: {
          driver: {
            name: "UX/UI Studio",
            version: "2.2.0",
            informationUri: "https://github.com/BlackOwl242/uxui-studio",
            rules: Array.from(rulesMap.values()).map((r) => ({
              id: r.id,
              shortDescription: { text: r.message },
              help: { text: r.fix }
            }))
          }
        },
        results: report.findings.map((f) => ({
          ruleId: f.id,
          level: f.severity === "ERROR" ? "error" : f.severity === "WARN" ? "warning" : "note",
          message: {
            text: `${f.message}${f.measured ? ` (${f.measured})` : ""} Fix: ${f.fix}`
          },
          locations: [
            {
              physicalLocation: {
                artifactLocation: { uri: f.location },
                region: { startLine: f.line ?? 1 }
              }
            }
          ]
        }))
      }
    ]
  };
}
