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
  {
    id: "PURE_HEX_COLOR",
    severity: "WARN",
    regex: /#(?:000000|ff0000|00ff00|0000ff|ffff00|ff00ff)\b/gi,
    message: "Pure #000000 or uncalibrated RGB primary hex detected.",
    fix: "Use calibrated Three-Ink neutrals (#1F2328 light, #121212 dark) and HSB-balanced semantic tokens."
  },
  {
    id: "TAILWIND_PURE_BLACK",
    severity: "WARN",
    regex: /\b(?:bg-black|text-black)(?!\/)\b/g,
    message: "Raw Tailwind `bg-black` or `text-black` without opacity modifier.",
    fix: "Prefer surface tokens (`bg-zinc-950` / `#121212`) and primary ink (`text-slate-900` / `#0F172A`)."
  },
  {
    id: "MUDDY_DROP_SHADOW",
    severity: "WARN",
    regex: /(?:box-shadow|boxShadow)\s*:[^;\n}]*rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\.[3-9]\d*\s*\)/gi,
    message: "High-opacity pure-black drop shadow (>= 0.30 alpha) creates muddy elevation.",
    fix: "Use diffused ambient elevation (`0 12px 32px -8px rgba(15, 23, 42, 0.07)`) or a subtle 1px hairline."
  },
  {
    id: "FOCUS_RING_REMOVED",
    severity: "ERROR",
    regex: /\b(?:outline-none|outline:\s*none)\b(?![^"';\n]*(?:focus-visible|focus:ring))/gi,
    message: "Focus outline removed without a visible keyboard replacement (WCAG 2.4.7).",
    fix: "Pair `outline-none` with `focus-visible:ring-2` or an explicit `:focus-visible` outline."
  },
  {
    id: "MOBILE_100VH_TRAP",
    severity: "INFO",
    regex: /\b(?:h-screen|min-h-screen|100vh)\b/g,
    message: "Static `100vh` / `h-screen` jumps or clips sticky CTAs behind mobile browser chrome.",
    fix: "Use `100dvh` (`min-h-[100dvh]` / `min-h-dvh`) for stable mobile viewport height."
  },
  {
    id: "VAGUE_BUTTON_COPY",
    severity: "WARN",
    regex: /<button\b[^>]*>\s*(?:OK|Okay|Yes|No|Submit)\s*<\/button>/gi,
    message: "Ambiguous button label ('OK', 'Yes', 'No', 'Submit') increases misclick risk.",
    fix: "Use explicit verb + object microcopy (e.g., 'Save changes', 'Delete workspace', 'Keep project')."
  },
  {
    id: "CENTERED_PARAGRAPH",
    severity: "INFO",
    regex: /<p\b[^>]*class(?:Name)?=["'][^"']*\btext-center\b[^"']*["'][^>]*>/gi,
    message: "Center-aligned `<p>` block detected.",
    fix: "Keep centered copy <= 2 short lines; left-align paragraphs >= 3 lines at 45-75ch."
  },
  {
    id: "INPUT_UNDER_16PX",
    severity: "WARN",
    regex: /<input\b[^>]*class(?:Name)?=["'][^"']*\b(?:text-xs|text-sm|text-\[(?:1[0-5]|[1-9])px\])\b[^"']*["'][^>]*>/gi,
    message: "Input text smaller than 16px triggers forced Safari iOS viewport zoom on focus.",
    fix: "Set mobile `<input>` font-size to `>= 16px` (`text-base`)."
  },
  {
    id: "IMAGE_MISSING_ALT",
    severity: "WARN",
    regex: /<img\b(?![^>]*\balt=)[^>]*>/gi,
    message: "`<img>` element is missing an `alt` attribute.",
    fix: "Provide descriptive `alt` text for content photos, or `alt=\"\"` for purely decorative imagery."
  },
  {
    id: "PRICE_TRAILING_ZEROS",
    severity: "INFO",
    regex: /\$\d{1,3}(?:,\d{3})*\.00\b/g,
    message: "Whole-dollar display price includes trailing `.00` visual noise.",
    fix: "Trim `.00` on whole prices (`$1,199` instead of `$1,199.00`) for cleaner visual scanning."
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
    const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
    lines.forEach((line, idx) => {
      if (line.includes("uxui-ignore")) return;
      for (const rule of STATIC_RULES) {
        rule.regex.lastIndex = 0;
        if (rule.regex.exec(line)) {
          findings.push({
            id: rule.id,
            severity: rule.severity,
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
  const uniqueRuleIds = Array.from(new Set(report.findings.map((f) => f.id)));
  const rules = uniqueRuleIds.map((id) => {
    const sample = report.findings.find((f) => f.id === id) ;
    return {
      id,
      shortDescription: { text: sample.message },
      help: { text: sample.fix },
      defaultConfiguration: {
        level:
          sample.severity === "ERROR"
            ? "error"
            : sample.severity === "WARN"
              ? "warning"
              : "note"
      }
    };
  });

  return {
    $schema: "https://json.schemastore.org/sarif-2.1.0.json",
    version: "2.1.0",
    runs: [
      {
        tool: {
          driver: {
            name: "uxui-studio",
            informationUri: "https://github.com/BlackOwl242/uxui-studio",
            version: "1.3.0",
            rules
          }
        },
        results: report.findings.map((f) => ({
          ruleId: f.id,
          level:
            f.severity === "ERROR"
              ? "error"
              : f.severity === "WARN"
                ? "warning"
                : "note",
          message: {
            text: `${f.message}${f.measured ? ` (${f.measured})` : ""} — Fix: ${f.fix}`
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
