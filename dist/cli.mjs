#!/usr/bin/env node
// Generated from src/cli.ts — do not edit directly.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  compileBrandTokensCss,
  fetchUpstreamBrandDesignMd,
  formatBrandCategoriesMarkdown,
  formatBrandListMarkdown,
  formatBrandSearchMarkdown,
  formatCategoryPickerMarkdown,
  installBrandSkills,
  listBrandCategories,
  listBrandSystems,
  readBrandDesignMd,
  resolveBrandCategory,
  searchBrandSystems
} from "./brand-systems.mjs";
import {
  formatRecommendationMarkdown,
  recommendDesignSystem
} from "./design-intelligence.mjs";
import { runStopHookCli } from "./hook-guard.mjs";
import { initProject, parsePreset } from "./init.mjs";
import {
  detectGlobalAgents,
  installSuite,
  parseAgentList,
  uninstallSuite
} from "./installer.mjs";
import {
  findLocalBrowser,
  isLiveTarget,
  runLiveDomAudit,
  runMatrixAudit
} from "./live-dom-audit.mjs";
import { runMcpServer } from "./mcp-server.mjs";
import { runStaticAudit, toSarifLog } from "./static-audit.mjs";
                                                                                          
import { validateSuite } from "./validate.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const VERSION = "2.2.0";

function printHelp()       {
  console.log(`UX/UI Studio CLI (v${VERSION}) · Anti-Slop Design Intelligence, 134 Brand DESIGN.md Systems & Live CDP Auditing

Usage:
  npx github:BlackOwl242/uxui-studio <command> [options]

Commands:
  recommend <query>       BM25 Design Intelligence: deal 3 calibrated Material Systems + Top 5 Brand DESIGN.md refs (alias: search)
    --top <n>             Number of visual directions to return (default: 3)
    --json                Emit machine-readable JSON recommendation

  brands <subcommand>     Explore & apply 134 real-world DESIGN.md brand systems (VoltAgent/awesome-design-md, offline-first)
    categories            List all 11 brand categories (ai, devtools, backend, saas, design, fintech, ecommerce, media, enterprise, automotive, retro)
    category <name>       List all brands inside a category for interactive selection (supports English & Vietnamese aliases)
    list                  List all 134 brands (--category <name>, --mode dark|light, --json)
    search <query>        BM25 search across all 134 brands (--top <n>, --category <name>, --mode dark|light, --json)
    show <slug>           Print a brand's full DESIGN.md (--tokens for compiled CSS, --remote for latest upstream, --json)
    use <slug>            Scaffold brand DESIGN.md + calibrated uxui-tokens.css (--out <path>, --hooks, --force)
    install-skill <slugs> Generate standalone uxui-brand-<slug>/SKILL.md skill(s) into project (--project, default) or --global

  install                 Install the 12-skill suite into your project or globally
    --global, -g          Install globally into detected coding agents
    --project, -p         Install into current project (.agents/skills, .claude, .cursor)
    --agents <list>       Comma-separated: antigravity,claude,cursor,codex,copilot,windsurf,zed
    --dry-run             Preview target directories without writing files

  uninstall               Remove UX/UI Studio skills (--global or --project)

  init                    Scaffold calibrated uxui-tokens.css (with color-scheme) & DESIGN.md
    --preset <name>       saas | editorial | minimal | warm | or any of 16 Material IDs (e.g. linear-obsidian, fintech-crisp)
    --brand <slug>        Scaffold any of 134 real-world brand DESIGN.md systems (e.g. linear, stripe, vercel, claude, apple, spotify)
    --out <path>          Custom output path for generated CSS tokens
    --hooks               Also create .agents/hooks.json Auto-Guard Stop hook
    --force               Overwrite existing uxui-tokens.css / DESIGN.md

  audit [target]          Audit UI source files OR a live rendered page via headless Chrome CDP
    <dir-or-file>         Static scan (20 rules: tokens, AI tells, dark leaks, motion craft, accessibility)
    <http://url>          Live DOM & WCAG pixel audit (true image/glass contrast, 44pt, radii, Tab focus)
    --live                Render a local .html file in headless Chrome/Edge for live DOM inspection
    --full                Run ALL interactive browser checkers (AI tells, dark leaks, button click shift, 320px drift, 4x CPU lag, Slow 3G)
    --check-ai-tells      Live DOM check for AI copy clichés, gradient text, eyebrow spam, 3-card monotony, font chaos
    --check-dark-leaks    Live dark-mode check for missing color-scheme, bright surface leaks, and invisible dark SVGs
    --check-buttons       Click live buttons via CDP mouse events and measure width/sibling layout shifts
    --check-mobile        Shrink viewport to 320px and detect sideways pixel drift / overflow
    --check-lag           Profile scroll & CSS animations under 4x Chrome CDP CPU throttling
    --check-3g            Reload under Slow 3G network emulation to detect FOUC white flashes & CLS shifts
    --viewport <mode>     mobile (375x812, default) | desktop (1440x900)
    --theme <mode>        light (default) | dark (emulates prefers-color-scheme + .dark)
    --matrix [out.png]    Run 4-state matrix (Mobile/Desktop x Light/Dark) + Quad-Grid Redline PNG
    --annotate [out.png]  Save a 2x Retina visual redline critique PNG (default: uxui-redline.png)
    --screenshot [out.png] Save a clean 2x Retina screenshot PNG (default: uxui-screenshot.png)
    --json                Emit machine-readable JSON report
    --sarif               Emit SARIF 2.1.0 log for GitHub Actions code scanning

  mcp                     Start the zero-dependency Model Context Protocol (MCP) server (11 tools over stdio)
  doctor                  Check detected AI agents, local browser for live DOM audits, 134-brand catalog, and suite integrity
  validate                Validate plugin.json, hooks.json, 134-brand archive, all SKILL.md manifests, and links
  sync                    Validate and sync into local Google Antigravity (~/.gemini/config/plugins/uxui-studio)
`);
}

function formatReceiptLine(receipt              )         {
  return (
    `  Receipt    : AI Tells ${receipt.aiTells} | Dark Leaks ${receipt.darkLeaks} | ` +
    `Button Shifts ${receipt.buttonShifts} | Mobile Drift ${receipt.mobileDriftPx}px | ` +
    `4x Lag ${receipt.lagIssues} | Slow-3G ${receipt.slow3gIssues} | WCAG/Geom ${receipt.wcagAndGeometry}`
  );
}

function formatHumanReport(report             )       {
  const modeLabel =
    report.mode === "live-dom"
      ? `Live Browser DOM (${report.viewport?.name ?? "mobile"} · ${report.theme ?? "light"})`
      : "Static Source Scan";
  const unit = report.mode === "live-dom" ? "DOM element(s)" : "UI file(s)";

  console.log(
    `[uxui-studio] ${modeLabel} · ${report.scannedCount} ${unit} inspected in ${report.durationMs}ms`
  );
  if (report.receipt) {
    console.log(formatReceiptLine(report.receipt));
  }
  if (report.screenshotPath) {
    console.log(`  Screenshot : ${report.screenshotPath}`);
  }
  if (report.annotatedPath) {
    console.log(`  Redline PNG: ${report.annotatedPath}`);
  }

  if (report.findings.length === 0) {
    console.log("Clean pass: 0 UX/UI issues found.");
    return;
  }

  console.log(`Found ${report.findings.length} UX/UI finding(s):\n`);
  for (const f of report.findings.slice(0, 100)) {
    const where =
      f.source === "live-dom"
        ? `${f.selector ?? f.location}${f.measured ? ` [${f.measured}]` : ""}`
        : `${f.location}:${f.line ?? 1}`;
    console.log(`  [${f.severity}] ${f.id} -> ${where}`);
    console.log(`    Issue: ${f.message}`);
    if (f.snippet) console.log(`    Node : ${f.snippet}`);
    console.log(`    Fix  : ${f.fix}\n`);
  }
  if (report.findings.length > 100) {
    console.log(`  ...and ${report.findings.length - 100} more finding(s).`);
  }
}

function formatMatrixReport(report                   )       {
  console.log(
    `[uxui-studio] 4-State Matrix Audit · completed in ${report.durationMs}ms`
  );
  if (report.receipt) {
    console.log(formatReceiptLine(report.receipt));
  }
  if (report.quadImagePath) {
    console.log(`  Quad-Grid PNG: ${report.quadImagePath}`);
  }
  for (const c of report.cells) {
    const status =
      c.findings.length === 0 ? "0 issues (Pass)" : `${c.findings.length} finding(s)`;
    console.log(`  - ${c.cell.padEnd(14)} (${c.scannedCount} nodes): ${status}`);
  }
  if (report.totalFindings === 0) {
    console.log("\nClean pass: 0 UX/UI issues across all 4 viewport/theme states.");
    return;
  }
  console.log(
    `\nTotal: ${report.totalFindings} finding(s) (${report.errorCount} error, ${report.warnCount} warn)\n`
  );
  for (const c of report.cells) {
    for (const f of c.findings.slice(0, 25)) {
      console.log(
        `  [${c.cell}] [${f.severity}] ${f.id} -> ${f.selector ?? f.location}${f.measured ? ` [${f.measured}]` : ""}`
      );
      console.log(`    Fix: ${f.fix}`);
    }
  }
}

export async function runCli(argv          )                  {
  const args = [...argv];
  const cmd = args.shift() || "help";

  if (cmd === "help" || cmd === "--help" || cmd === "-h") {
    printHelp();
    return 0;
  }

  if (cmd === "--version" || cmd === "-v") {
    console.log(VERSION);
    return 0;
  }

  if (cmd === "recommend" || cmd === "search") {
    let outJson = false;
    let topK = 3;
    const queryParts           = [];

    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === "--json") outJson = true;
      else if (a === "--top" && args[i + 1]) topK = Number(args[++i]) || 3;
      else if (a.startsWith("--top=")) topK = Number(a.slice("--top=".length)) || 3;
      else if (!a.startsWith("-")) queryParts.push(a);
    }

    const query = queryParts.join(" ").trim() || "saas dashboard";
    const rec = recommendDesignSystem(query, topK);
    if (outJson) {
      console.log(JSON.stringify(rec, null, 2));
    } else {
      console.log(formatRecommendationMarkdown(rec));
    }
    return 0;
  }

  if (cmd === "brands" || cmd === "brand" || cmd === "design-md") {
    const sub = args.shift() || "categories";
    let outJson = false;
    let outTokens = false;
    let useRemote = false;
    let withHooks = false;
    let force = false;
    let dryRun = false;
    let scope                       = "project";
    let agentsRaw                    ;
    let topK = 8;
    let category                    ;
    let surfaceMode                                          ;
    let tokensOut                    ;
    const positional           = [];

    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === "--json") outJson = true;
      else if (a === "--tokens") outTokens = true;
      else if (a === "--remote") useRemote = true;
      else if (a === "--hooks") withHooks = true;
      else if (a === "--force" || a === "-f") force = true;
      else if (a === "--dry-run") dryRun = true;
      else if (a === "--global" || a === "-g") scope = "global";
      else if (a === "--project" || a === "-p") scope = "project";
      else if (a === "--agents" && args[i + 1]) agentsRaw = args[++i];
      else if (a.startsWith("--agents=")) agentsRaw = a.slice("--agents=".length);
      else if (a === "--top" && args[i + 1]) topK = Number(args[++i]) || 8;
      else if (a.startsWith("--top=")) topK = Number(a.slice("--top=".length)) || 8;
      else if (a === "--category" && args[i + 1]) category = args[++i];
      else if (a.startsWith("--category=")) category = a.slice("--category=".length);
      else if (a === "--mode" && args[i + 1]) {
        const m = args[++i].toLowerCase();
        surfaceMode = m.startsWith("dark") ? "dark-first" : m.startsWith("light") ? "light-first" : undefined;
      } else if (a.startsWith("--mode=")) {
        const m = a.slice("--mode=".length).toLowerCase();
        surfaceMode = m.startsWith("dark") ? "dark-first" : m.startsWith("light") ? "light-first" : undefined;
      } else if (a === "--out" && args[i + 1]) tokensOut = args[++i];
      else if (a.startsWith("--out=")) tokensOut = a.slice("--out=".length);
      else if (!a.startsWith("-")) positional.push(a);
    }

    if (sub === "categories" || sub === "cats") {
      const cats = listBrandCategories();
      if (outJson) {
        console.log(JSON.stringify({ count: cats.length, categories: cats }, null, 2));
      } else {
        console.log(formatBrandCategoriesMarkdown());
      }
      return 0;
    }

    if (sub === "category" || sub === "cat") {
      const catQuery = positional.join(" ").trim() || category || "";
      if (!catQuery) {
        console.log(formatBrandCategoriesMarkdown());
        return 0;
      }
      const def = resolveBrandCategory(catQuery);
      if (!def) {
        const available = listBrandCategories()
          .map((c) => c.id)
          .join(", ");
        throw new Error(`Unknown brand category "${catQuery}". Available categories: ${available}`);
      }
      const brands = listBrandSystems({ category: def.id, surfaceMode });
      if (outJson) {
        console.log(JSON.stringify({ category: def, count: brands.length, brands }, null, 2));
      } else {
        console.log(formatCategoryPickerMarkdown(def, brands));
      }
      return 0;
    }

    if (sub === "install-skill" || sub === "export-skill") {
      if (positional.length === 0) {
        throw new Error(
          "Usage: uxui-studio brands install-skill <slug1> [slug2...] [--project | --global] [--agents <list>]"
        );
      }
      const installed = installBrandSkills(positional, {
        scope,
        cwd: process.cwd(),
        agents: parseAgentList(agentsRaw),
        dryRun
      });
      if (outJson) {
        console.log(JSON.stringify({ scope, dryRun, installed }, null, 2));
      } else {
        console.log(
          `${dryRun ? "[dry-run] Would generate" : "Generated"} ${installed.length} standalone brand skill(s) (${scope} scope):`
        );
        for (const item of installed) {
          for (const p of item.writtenPaths) {
            console.log(`  + /${item.skillName} (${item.brandName}) -> ${p}`);
          }
        }
      }
      return 0;
    }

    if (sub === "list") {
      const brands = listBrandSystems({ category, surfaceMode });
      if (outJson) {
        console.log(JSON.stringify({ count: brands.length, brands }, null, 2));
      } else {
        console.log(formatBrandListMarkdown(brands, { category, surfaceMode }));
      }
      return 0;
    }

    if (sub === "search") {
      const query = positional.join(" ").trim();
      const matches = searchBrandSystems(query, { topK, category, surfaceMode });
      if (outJson) {
        console.log(JSON.stringify({ query, matches }, null, 2));
      } else {
        console.log(formatBrandSearchMarkdown(query || "all", matches));
      }
      return 0;
    }

    if (sub === "show" || sub === "get") {
      const slug = positional[0];
      if (!slug) {
        throw new Error("Usage: uxui-studio brands show <slug> [--tokens] [--remote] [--json]");
      }
      const loaded = useRemote
        ? await fetchUpstreamBrandDesignMd(slug)
        : { ...readBrandDesignMd(slug), source: "offline"          };
      if (outJson) {
        console.log(
          JSON.stringify(
            {
              source: loaded.source,
              brand: loaded.brand,
              tokensCss: outTokens ? compileBrandTokensCss(loaded.brand) : undefined,
              markdown: loaded.markdown
            },
            null,
            2
          )
        );
      } else if (outTokens) {
        console.log(compileBrandTokensCss(loaded.brand));
      } else {
        console.log(loaded.markdown);
      }
      return 0;
    }

    if (sub === "use" || sub === "apply" || sub === "init") {
      const slug = positional[0];
      if (!slug) {
        throw new Error("Usage: uxui-studio brands use <slug> [--out <tokens.css>] [--hooks] [--force]");
      }
      const res = initProject({
        cwd: process.cwd(),
        brand: slug,
        tokensOut,
        withHooks,
        force
      });
      console.log(
        `[uxui-studio] Initialized '${res.brandName}' (${res.brandSlug}) DESIGN.md & calibrated tokens:`
      );
      for (const w of res.writtenFiles) console.log(`  + Created ${w}`);
      for (const s of res.skippedFiles) {
        console.log(`  = Skipped existing ${s} (pass --force to overwrite)`);
      }
      return 0;
    }

    // Smart auto-detection: if user types a category name (e.g. `brands fintech` or `brands "ô tô"`), present all products in that category to pick!
    const fallbackQuery = [sub, ...positional].join(" ").trim();
    const matchedCat = resolveBrandCategory(fallbackQuery);
    if (matchedCat) {
      const brands = listBrandSystems({ category: matchedCat.id, surfaceMode });
      if (outJson) {
        console.log(JSON.stringify({ category: matchedCat, count: brands.length, brands }, null, 2));
      } else {
        console.log(formatCategoryPickerMarkdown(matchedCat, brands));
      }
      return 0;
    }

    const matches = searchBrandSystems(fallbackQuery, { topK, category, surfaceMode });
    if (outJson) {
      console.log(JSON.stringify({ query: fallbackQuery, matches }, null, 2));
    } else {
      console.log(formatBrandSearchMarkdown(fallbackQuery, matches));
    }
    return 0;
  }

  if (cmd === "mcp") {
    return runMcpServer();
  }

  if (cmd === "hook-stop") {
    return runStopHookCli();
  }

  if (cmd === "init") {
    let presetRaw                    ;
    let brandRaw                    ;
    let tokensOut                    ;
    let withHooks = false;
    let force = false;

    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === "--hooks") withHooks = true;
      else if (a === "--force" || a === "-f") force = true;
      else if (a === "--preset" && args[i + 1]) presetRaw = args[++i];
      else if (a.startsWith("--preset=")) presetRaw = a.slice("--preset=".length);
      else if (a === "--brand" && args[i + 1]) brandRaw = args[++i];
      else if (a.startsWith("--brand=")) brandRaw = a.slice("--brand=".length);
      else if (a === "--out" && args[i + 1]) tokensOut = args[++i];
      else if (a.startsWith("--out=")) tokensOut = a.slice("--out=".length);
    }

    const res = brandRaw
      ? initProject({
          cwd: process.cwd(),
          brand: brandRaw,
          tokensOut,
          withHooks,
          force
        })
      : initProject({
          cwd: process.cwd(),
          preset: parsePreset(presetRaw),
          tokensOut,
          withHooks,
          force
        });

    if (res.brandSlug) {
      console.log(
        `[uxui-studio] Initialized brand '${res.brandName}' (${res.brandSlug}) DESIGN.md contract:`
      );
    } else {
      console.log(`[uxui-studio] Initialized '${res.preset}' (${res.materialId}) design contract:`);
    }
    for (const w of res.writtenFiles) console.log(`  + Created ${w}`);
    for (const s of res.skippedFiles) {
      console.log(`  = Skipped existing ${s} (pass --force to overwrite)`);
    }
    return 0;
  }

  if (cmd === "validate") {
    const res = validateSuite(REPO_ROOT);
    if (res.errors.length > 0) {
      console.error("Validation failed:");
      for (const e of res.errors) console.error(`  - ${e}`);
      return 1;
    }
    console.log(
      `Validated ${res.skillCount} skills & ${res.brandCount} brand DESIGN.md systems: plugin.json, hooks.json, archive, YAML frontmatters, and reference links intact.`
    );
    return 0;
  }

  if (cmd === "sync") {
    const res = validateSuite(REPO_ROOT);
    if (res.errors.length > 0) {
      for (const e of res.errors) console.error(`  - ${e}`);
      return 1;
    }
    const installed = installSuite(REPO_ROOT, {
      scope: "global",
      cwd: process.cwd(),
      agents: ["antigravity"]
    });
    console.log(
      `Validated ${res.skillCount} skills and synced plugin -> ${installed[0].destination}`
    );
    return 0;
  }

  if (cmd === "doctor") {
    const res = validateSuite(REPO_ROOT);
    const detected = detectGlobalAgents();
    const browser = findLocalBrowser();
    console.log("UX/UI Studio Environment Check");
    console.log(`  CLI version      : ${VERSION}`);
    console.log(`  Node runtime     : ${process.version}`);
    console.log(
      `  Skill manifests  : ${res.errors.length === 0 ? `${res.skillCount} valid` : `${res.errors.length} error(s)`}`
    );
    console.log(
      `  Brand DESIGN.md  : ${res.brandCount} systems (VoltAgent/awesome-design-md, offline-first)`
    );
    console.log(
      `  Detected agents  : ${detected.length > 0 ? detected.join(", ") : "none in home dir (use --project)"}`
    );
    console.log(
      `  Headless browser : ${browser ?? "not found (set CHROME_PATH for live URL audits)"}`
    );
    return res.errors.length === 0 ? 0 : 1;
  }

  if (cmd === "install") {
    let scope                       = "project";
    let agentsRaw                    ;
    let dryRun = false;

    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === "--global" || a === "-g") scope = "global";
      else if (a === "--project" || a === "-p") scope = "project";
      else if (a === "--dry-run") dryRun = true;
      else if (a === "--agents" && args[i + 1]) agentsRaw = args[++i];
      else if (a.startsWith("--agents=")) agentsRaw = a.slice("--agents=".length);
    }

    const targets = installSuite(REPO_ROOT, {
      scope,
      cwd: process.cwd(),
      agents: parseAgentList(agentsRaw),
      dryRun
    });

    console.log(
      `${dryRun ? "[dry-run] Would install" : "Installed"} UX/UI Studio v${VERSION} (${scope} scope):`
    );
    for (const t of targets) {
      console.log(`  - ${t.label} (${t.mode}) -> ${t.destination}`);
    }
    console.log("\nReload your coding agent and type `/uxui` to start.");
    return 0;
  }

  if (cmd === "uninstall") {
    const isGlobal = args.includes("--global") || args.includes("-g");
    const removed = uninstallSuite(REPO_ROOT, {
      scope: isGlobal ? "global" : "project",
      cwd: process.cwd(),
      dryRun: args.includes("--dry-run")
    });
    if (removed.length === 0) {
      console.log("No UX/UI Studio installation found in the selected scope.");
    } else {
      console.log(`Removed ${removed.length} path(s):`);
      for (const r of removed) console.log(`  - ${r}`);
    }
    return 0;
  }

  if (cmd === "audit") {
    let target = ".";
    let forceLive = false;
    let viewport                       = "mobile";
    let theme            = "light";
    let outJson = false;
    let outSarif = false;
    let annotatePath                    ;
    let screenshotPath                    ;
    let matrixMode = false;
    let matrixQuadPath                    ;
    let fullChecks = false;
    let checkAiTells = false;
    let checkDarkLeaks = false;
    let checkButtons = false;
    let checkMobile = false;
    let checkLag = false;
    let checkSlow3g = false;

    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === "--live") forceLive = true;
      else if (a === "--json") outJson = true;
      else if (a === "--sarif") outSarif = true;
      else if (a === "--full") {
        fullChecks = true;
        forceLive = true;
      } else if (a === "--check-ai-tells") {
        checkAiTells = true;
        forceLive = true;
      } else if (a === "--check-dark-leaks") {
        checkDarkLeaks = true;
        forceLive = true;
      } else if (a === "--check-buttons") {
        checkButtons = true;
        forceLive = true;
      } else if (a === "--check-mobile") {
        checkMobile = true;
        forceLive = true;
      } else if (a === "--check-lag") {
        checkLag = true;
        forceLive = true;
      } else if (a === "--check-3g") {
        checkSlow3g = true;
        forceLive = true;
      } else if (a === "--matrix") {
        matrixMode = true;
        forceLive = true;
        const next = args[i + 1];
        if (next && !next.startsWith("-") && !isLiveTarget(next) && next.toLowerCase().endsWith(".png")) {
          matrixQuadPath = args[++i];
        } else {
          matrixQuadPath = "uxui-matrix.png";
        }
      } else if (a.startsWith("--matrix=")) {
        matrixMode = true;
        forceLive = true;
        matrixQuadPath = a.slice("--matrix=".length) || "uxui-matrix.png";
      } else if (a === "--annotate") {
        forceLive = true;
        const next = args[i + 1];
        if (next && !next.startsWith("-") && !isLiveTarget(next) && next.toLowerCase().endsWith(".png")) {
          annotatePath = args[++i];
        } else {
          annotatePath = "uxui-redline.png";
        }
      } else if (a.startsWith("--annotate=")) {
        forceLive = true;
        annotatePath = a.slice("--annotate=".length) || "uxui-redline.png";
      } else if (a === "--screenshot") {
        forceLive = true;
        const next = args[i + 1];
        if (next && !next.startsWith("-") && !isLiveTarget(next) && next.toLowerCase().endsWith(".png")) {
          screenshotPath = args[++i];
        } else {
          screenshotPath = "uxui-screenshot.png";
        }
      } else if (a.startsWith("--screenshot=")) {
        forceLive = true;
        screenshotPath = a.slice("--screenshot=".length) || "uxui-screenshot.png";
      } else if (a === "--viewport" && args[i + 1]) {
        const v = args[++i];
        viewport = v === "desktop" ? "desktop" : "mobile";
      } else if (a.startsWith("--viewport=")) {
        viewport = a.split("=")[1] === "desktop" ? "desktop" : "mobile";
      } else if (a === "--theme" && args[i + 1]) {
        const t = args[++i];
        theme = t === "dark" ? "dark" : "light";
      } else if (a.startsWith("--theme=")) {
        theme = a.split("=")[1] === "dark" ? "dark" : "light";
      } else if (!a.startsWith("-")) {
        target = a;
      }
    }

    if (matrixMode) {
      const mReport = await runMatrixAudit(target, {
        cwd: process.cwd(),
        quadImagePath: annotatePath ?? matrixQuadPath,
        fullChecks,
        checkAiTells,
        checkDarkLeaks,
        checkButtons,
        checkMobile,
        checkLag,
        checkSlow3g
      });
      if (outSarif) {
        const synthetic              = {
          target: mReport.target,
          mode: "live-dom",
          scannedCount: mReport.cells.reduce((s, c) => s + c.scannedCount, 0),
          durationMs: mReport.durationMs,
          findings: mReport.cells.flatMap((c) => c.findings)
        };
        console.log(JSON.stringify(toSarifLog(synthetic), null, 2));
      } else if (outJson) {
        console.log(JSON.stringify(mReport, null, 2));
      } else {
        formatMatrixReport(mReport);
      }
      return mReport.errorCount > 0 ? 2 : 0;
    }

    const useLive =
      forceLive ||
      isLiveTarget(target) ||
      (target.toLowerCase().endsWith(".html") &&
        fs.existsSync(path.resolve(process.cwd(), target)) &&
        forceLive);

    const report = useLive
      ? await runLiveDomAudit(target, {
          viewport,
          theme,
          cwd: process.cwd(),
          annotatePath,
          screenshotPath,
          fullChecks,
          checkAiTells,
          checkDarkLeaks,
          checkButtons,
          checkMobile,
          checkLag,
          checkSlow3g
        })
      : runStaticAudit(target, process.cwd());

    if (outSarif) {
      console.log(JSON.stringify(toSarifLog(report), null, 2));
    } else if (outJson) {
      console.log(JSON.stringify(report, null, 2));
    } else {
      formatHumanReport(report);
    }

    return report.findings.some((f) => f.severity === "ERROR") ? 2 : 0;
  }

  console.error(`Unknown command: ${cmd}\n`);
  printHelp();
  return 1;
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : "";
const selfPath = path.resolve(fileURLToPath(import.meta.url));
if (invokedPath === selfPath) {
  runCli(process.argv.slice(2))
    .then((code) => {
      process.exitCode = code;
    })
    .catch((err         ) => {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`[uxui-studio] Error: ${msg}`);
      process.exitCode = 1;
    });
}
