#!/usr/bin/env node
// Generated from src/cli.ts — do not edit directly.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  detectGlobalAgents,
  installSuite,
  parseAgentList,
  uninstallSuite
} from "./installer.mjs";
import { findLocalBrowser, isLiveTarget, runLiveDomAudit } from "./live-dom-audit.mjs";
import { runStaticAudit, toSarifLog } from "./static-audit.mjs";
                                              
import { validateSuite } from "./validate.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function printHelp()       {
  console.log(`UX/UI Studio CLI (v1.1.0) — Design craft & UI auditing for coding agents

Usage:
  npx github:BlackOwl242/uxui-studio <command> [options]

Commands:
  install                 Install the 10-skill suite into your project or globally
    --global, -g          Install globally into detected coding agents
    --project, -p         Install into current project (.agents/skills, .claude, .cursor)
    --agents <list>       Comma-separated: antigravity,claude,cursor,codex,copilot,windsurf,zed
    --dry-run             Preview target directories without writing files

  uninstall               Remove UX/UI Studio skills (--global or --project)

  audit [target]          Audit UI source files OR a live rendered page via headless browser
    <dir-or-file>         Static scan (.tsx, .jsx, .vue, .svelte, .astro, .css, .dart, .swift, .kt)
    <http://url>          Live DOM & WCAG pixel audit (44pt hit areas, real contrast, radii, overflow)
    --live                Render a local .html file in headless Chrome/Edge for live DOM inspection
    --viewport <mode>     mobile (375x812, default) | desktop (1440x900)
    --json                Emit machine-readable JSON report
    --sarif               Emit SARIF 2.1.0 log for GitHub Actions code scanning

  doctor                  Check detected AI agents, local browser for live DOM audits, and suite integrity
  validate                Validate plugin.json, all 10 SKILL.md manifests, and reference links
  sync                    Validate and sync into local Google Antigravity (~/.gemini/config/plugins/uxui-studio)
`);
}

function formatHumanReport(report             )       {
  const modeLabel =
    report.mode === "live-dom"
      ? `Live Browser DOM (${report.viewport?.name ?? "mobile"})`
      : "Static Source Scan";
  const unit = report.mode === "live-dom" ? "DOM element(s)" : "UI file(s)";

  console.log(
    `[uxui-studio] ${modeLabel} · ${report.scannedCount} ${unit} inspected in ${report.durationMs}ms`
  );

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

export async function runCli(argv          )                  {
  const args = [...argv];
  const cmd = args.shift() || "help";

  if (cmd === "help" || cmd === "--help" || cmd === "-h") {
    printHelp();
    return 0;
  }

  if (cmd === "--version" || cmd === "-v") {
    console.log("1.1.0");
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
      `Validated ${res.skillCount} skills: plugin.json, YAML frontmatters, and reference links intact.`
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
    let outJson = false;
    let outSarif = false;

    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === "--live") forceLive = true;
      else if (a === "--json") outJson = true;
      else if (a === "--sarif") outSarif = true;
      else if (a === "--viewport" && args[i + 1]) {
        const v = args[++i];
        viewport = v === "desktop" ? "desktop" : "mobile";
      } else if (a.startsWith("--viewport=")) {
        viewport = a.split("=")[1] === "desktop" ? "desktop" : "mobile";
      } else if (!a.startsWith("-")) {
        target = a;
      }
    }

    const useLive =
      forceLive ||
      isLiveTarget(target) ||
      (target.toLowerCase().endsWith(".html") &&
        fs.existsSync(path.resolve(process.cwd(), target)) &&
        forceLive);

    const report = useLive
      ? await runLiveDomAudit(target, viewport, process.cwd())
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
