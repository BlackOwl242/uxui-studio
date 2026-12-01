#!/usr/bin/env node
// Generated from src/cli.ts — do not edit directly.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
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

function printHelp()       {
  console.log(`UX/UI Studio CLI (v1.3.0) — Design craft, tokens & live UI pixel auditing for coding agents

Usage:
  npx github:BlackOwl242/uxui-studio <command> [options]

Commands:
  install                 Install the 10-skill suite into your project or globally
    --global, -g          Install globally into detected coding agents
    --project, -p         Install into current project (.agents/skills, .claude, .cursor)
    --agents <list>       Comma-separated: antigravity,claude,cursor,codex,copilot,windsurf,zed
    --dry-run             Preview target directories without writing files

  uninstall               Remove UX/UI Studio skills (--global or --project)

  init                    Scaffold calibrated uxui-tokens.css & DESIGN.md into your project
    --preset <name>       saas (default) | editorial | minimal | warm
    --out <path>          Custom output path for generated CSS tokens
    --hooks               Also create .agents/hooks.json Auto-Guard Stop hook
    --force               Overwrite existing uxui-tokens.css / DESIGN.md

  audit [target]          Audit UI source files OR a live rendered page via headless browser
    <dir-or-file>         Static scan (.tsx, .jsx, .vue, .svelte, .astro, .css, .dart, .swift, .kt)
    <http://url>          Live DOM & WCAG pixel audit (true image/glass contrast, 44pt, radii, Tab focus)
    --live                Render a local .html file in headless Chrome/Edge for live DOM inspection
    --viewport <mode>     mobile (375x812, default) | desktop (1440x900)
    --theme <mode>        light (default) | dark (emulates prefers-color-scheme + .dark)
    --matrix [out.png]    Run 4-state matrix (Mobile/Desktop x Light/Dark) + Quad-Grid Redline PNG
    --annotate [out.png]  Save a 2x Retina visual redline critique PNG (default: uxui-redline.png)
    --screenshot [out.png] Save a clean 2x Retina screenshot PNG (default: uxui-screenshot.png)
    --json                Emit machine-readable JSON report
    --sarif               Emit SARIF 2.1.0 log for GitHub Actions code scanning

  mcp                     Start the zero-dependency Model Context Protocol (MCP) server over stdio
  doctor                  Check detected AI agents, local browser for live DOM audits, and suite integrity
  validate                Validate plugin.json, hooks.json, all 10 SKILL.md manifests, and links
  sync                    Validate and sync into local Google Antigravity (~/.gemini/config/plugins/uxui-studio)
`);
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
    console.log("1.3.0");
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
    let tokensOut                    ;
    let withHooks = false;
    let force = false;

    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === "--hooks") withHooks = true;
      else if (a === "--force" || a === "-f") force = true;
      else if (a === "--preset" && args[i + 1]) presetRaw = args[++i];
      else if (a.startsWith("--preset=")) presetRaw = a.slice("--preset=".length);
      else if (a === "--out" && args[i + 1]) tokensOut = args[++i];
      else if (a.startsWith("--out=")) tokensOut = a.slice("--out=".length);
    }

    const res = initProject({
      cwd: process.cwd(),
      preset: parsePreset(presetRaw),
      tokensOut,
      withHooks,
      force
    });

    console.log(`[uxui-studio] Initialized '${res.preset}' design contract:`);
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
      `Validated ${res.skillCount} skills: plugin.json, hooks.json, YAML frontmatters, and reference links intact.`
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
    console.log(`  CLI version      : 1.3.0`);
    console.log(`  Node runtime     : ${process.version}`);
    console.log(
      `  Skill manifests  : ${res.errors.length === 0 ? `${res.skillCount}/10 valid` : `${res.errors.length} error(s)`}`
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
      `${dryRun ? "[dry-run] Would install" : "Installed"} UX/UI Studio (${scope} scope):`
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

    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === "--live") forceLive = true;
      else if (a === "--json") outJson = true;
      else if (a === "--sarif") outSarif = true;
      else if (a === "--matrix") {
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
        quadImagePath: annotatePath ?? matrixQuadPath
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
          screenshotPath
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
