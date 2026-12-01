#!/usr/bin/env node
/**
 * UX/UI Studio — Zero-Dependency Frontend UI Token, Materiality & Ergonomics Scanner
 * Scans React/Next (.tsx/.jsx), Vue, Svelte, Astro, HTML/CSS/SCSS, Flutter (.dart),
 * SwiftUI (.swift), and Jetpack Compose (.kt) for deterministic UX/UI anti-patterns.
 */

import fs from "node:fs";
import path from "node:path";

const EXTS = new Set([
  ".tsx", ".jsx", ".ts", ".js", ".vue", ".svelte", ".astro",
  ".html", ".css", ".scss", ".dart", ".swift", ".kt"
]);
const IGNORE_DIRS = new Set([
  "node_modules", ".git", "dist", "build", ".next", "coverage", ".turbo"
]);

const RULES = [
  {
    id: "PURE_HEX_COLOR",
    severity: "WARN",
    regex: /#(?:000000|ff0000|00ff00|0000ff|ffff00|ff00ff)\b/gi,
    hint: "Avoid pure #000000 or raw RGB primaries (#FF0000/#00FF00/#0000FF). Use calibrated Three-Ink neutrals (#1F2328, #121212) and HSB-balanced semantic tokens."
  },
  {
    id: "TAILWIND_PURE_BLACK",
    severity: "WARN",
    regex: /\b(?:bg-black|text-black)(?!\/)\b/g,
    hint: "Avoid raw `bg-black` / `text-black` without opacity. Prefer elevated dark surfaces (`#121212` / `bg-zinc-950`) and primary ink (`#1F2328` / `text-zinc-900`)."
  },
  {
    id: "MUDDY_DROP_SHADOW",
    severity: "WARN",
    regex: /box-shadow\s*:[^;]*rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\.[3-9]\d*\s*\)/gi,
    hint: "Heavy pure-black drop shadows (>= 0.30 alpha) make light UI look muddy and cheap. Use diffused ambient shadows (`0 12px 32px -8px rgba(15,23,42,0.07)`)."
  },
  {
    id: "FOCUS_RING_REMOVED",
    severity: "WARN",
    regex: /\b(?:outline-none|outline:\s*none)\b(?![^"';\n]*(?:focus-visible|focus:ring))/gi,
    hint: "Removing focus outlines without a `focus-visible` ring breaks keyboard accessibility (WCAG 2.4.7)."
  },
  {
    id: "MOBILE_100VH_TRAP",
    severity: "INFO",
    regex: /\b(?:h-screen|min-h-screen|100vh)\b/g,
    hint: "Prefer `100dvh` / `min-h-[100dvh]` over `100vh`/`h-screen` so mobile browser toolbars (iOS Safari) do not clip sticky bottom CTAs."
  },
  {
    id: "VAGUE_BUTTON_COPY",
    severity: "WARN",
    regex: /<button\b[^>]*>\s*(?:OK|Okay|Yes|No|Submit|Cancel\s*\/\s*OK)\s*<\/button>/gi,
    hint: "Replace generic 'OK/Yes/No/Submit' labels with explicit verb + object microcopy (e.g., 'Save changes', 'Delete workspace', 'Keep editing')."
  },
  {
    id: "CENTERED_PARAGRAPH",
    severity: "INFO",
    regex: /<p\b[^>]*class(?:Name)?=["'][^"']*\btext-center\b[^"']*["'][^>]*>/gi,
    hint: "Keep `text-center` paragraphs <= 2 short lines; left-align body copy >= 3 lines at 45-75ch for effortless scanning."
  },
  {
    id: "INPUT_UNDER_16PX",
    severity: "WARN",
    regex: /<input\b[^>]*class(?:Name)?=["'][^"']*\b(?:text-xs|text-sm|text-\[(?:1[0-5]|[1-9])px\])\b[^"']*["'][^>]*>/gi,
    hint: "Input font-size < 16px (`text-xs`/`text-sm`) triggers forced Safari iOS viewport zoom on focus. Use `>= 16px` (`text-base`)."
  },
  {
    id: "IMAGE_MISSING_ALT",
    severity: "WARN",
    regex: /<img\b(?![^>]*\balt=)[^>]*>/gi,
    hint: "Every `<img>` needs an `alt` attribute (descriptive text for content photos, or `alt=\"\"` for decorative media)."
  },
  {
    id: "PRICE_TRAILING_ZEROS",
    severity: "INFO",
    regex: /\$\d{1,3}(?:,\d{3})*\.00\b/g,
    hint: "For cleaner e-commerce/pricing hierarchy, strip unnecessary `.00` decimals on whole-dollar display prices (`$1,199` instead of `$1,199.00`)."
  }
];

function collectFiles(targetPath, acc = []) {
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) {
    if (EXTS.has(path.extname(targetPath).toLowerCase())) acc.push(targetPath);
    return acc;
  }
  for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    collectFiles(path.join(targetPath, entry.name), acc);
  }
  return acc;
}

const target = process.argv[2] || ".";
if (!fs.existsSync(target)) {
  console.error(`Target path does not exist: ${target}`);
  process.exit(1);
}

const files = collectFiles(path.resolve(target));
const findings = [];

for (const file of files) {
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, idx) => {
    for (const rule of RULES) {
      rule.regex.lastIndex = 0;
      if (rule.regex.exec(line)) {
        findings.push({
          file: path.relative(process.cwd(), file),
          line: idx + 1,
          severity: rule.severity,
          id: rule.id,
          snippet: line.trim().slice(0, 120),
          hint: rule.hint
        });
      }
    }
  });
}

console.log(`Scanned ${files.length} UI file(s). Found ${findings.length} UX/UI check item(s).`);
for (const f of findings.slice(0, 100)) {
  console.log(`[${f.severity}] ${f.file}:${f.line} (${f.id}) -> ${f.snippet}`);
  console.log(`   Fix: ${f.hint}`);
}
if (findings.length > 100) {
  console.log(`...and ${findings.length - 100} additional item(s).`);
}
