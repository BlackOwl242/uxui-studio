#!/usr/bin/env node
/**
 * UX/UI Studio — Automated Frontend UI Token & Ergonomics Scanner
 * Scans CSS / SCSS / HTML / JSX / TSX / Vue / Svelte files for common UI quality violations:
 *  1. Pure black (#000000) or harsh uncalibrated RGB primaries (#ff0000 / #00ff00 / #0000ff / #ffff00 / #ff00ff)
 *  2. Tailwind `bg-black` / `text-black` without opacity modifier
 *  3. Ambiguous button microcopy ("OK", "Yes", "No", "Submit")
 *  4. Center-aligned paragraph `<p className="...text-center...">` readability risk
 *  5. `<input>` with small font-size (`text-xs` / `text-sm` < 16px on mobile triggers iOS Safari viewport zoom)
 */

import fs from "node:fs";
import path from "node:path";

const EXTS = new Set([".tsx", ".jsx", ".ts", ".js", ".vue", ".svelte", ".astro", ".html", ".css", ".scss", ".dart", ".swift", ".kt"]);
const IGNORE_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next", "coverage", ".turbo"]);

const RULES = [
  {
    id: "PURE_HEX_COLOR",
    severity: "WARN",
    regex: /#(?:000000|ff0000|00ff00|0000ff|ffff00|ff00ff)\b/gi,
    hint: "Avoid pure #000000 or pure RGB primaries (#FF0000/#00FF00/#0000FF). Use calibrated Three-Ink neutrals (#1F2328, #121212) and HSB-adjusted semantic colors.",
  },
  {
    id: "TAILWIND_PURE_BLACK",
    severity: "WARN",
    regex: /\b(?:bg-black|text-black)(?!\/)\b/g,
    hint: "Avoid raw `bg-black` / `text-black` without opacity. Prefer surface tokens (`#121212` / `bg-slate-950`) and primary ink (`#1F2328` / `text-slate-900`).",
  },
  {
    id: "VAGUE_BUTTON_COPY",
    severity: "WARN",
    regex: /<button\b[^>]*>\s*(?:OK|Okay|Yes|No|Submit)\s*<\/button>/gi,
    hint: "Avoid generic 'OK/Yes/No/Submit' buttons. Use specific verb + result microcopy (e.g., 'Save changes', 'Delete project', 'Create account').",
  },
  {
    id: "CENTERED_PARAGRAPH",
    severity: "INFO",
    regex: /<p\b[^>]*class(?:Name)?=["'][^"']*\btext-center\b[^"']*["'][^>]*>/gi,
    hint: "Verify `<p>` with `text-center` is <= 2 short lines; left-align paragraphs >= 3 lines for clean eye-tracking.",
  },
  {
    id: "INPUT_UNDER_16PX",
    severity: "WARN",
    regex: /<input\b[^>]*class(?:Name)?=["'][^"']*\b(?:text-xs|text-sm|text-\[(?:1[0-5]|[1-9])px\])\b[^"']*["'][^>]*>/gi,
    hint: "Input text smaller than 16px (`text-xs`/`text-sm`) triggers unwanted Safari iOS viewport zoom and hurts legibility. Use `text-base` (16px) on mobile.",
  },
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
      const match = rule.regex.exec(line);
      if (match) {
        findings.push({
          file: path.relative(process.cwd(), file),
          line: idx + 1,
          severity: rule.severity,
          id: rule.id,
          snippet: line.trim().slice(0, 120),
          hint: rule.hint,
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
