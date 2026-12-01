// Generated from src/hook-guard.ts — do not edit directly.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { runStaticAudit } from "./static-audit.mjs";
                                               

                                
                          
                            
               
                             
                               
 

                                 
                                 
                  
 

const UI_EXTS = new Set([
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

function getModifiedUiFiles(cwd        )           {
  if (!fs.existsSync(cwd)) return [];
  const res = spawnSync("git", ["status", "--porcelain", "-uall"], {
    cwd,
    encoding: "utf8",
    timeout: 4000
  });
  if (res.status !== 0 || !res.stdout) return [];

  const files           = [];
  for (const rawLine of res.stdout.split(/\r?\n/)) {
    if (rawLine.length < 4) continue;
    const status = rawLine.slice(0, 2);
    if (status.includes("D")) continue;
    let relPath = rawLine.slice(3).trim();
    if (relPath.includes(" -> ")) {
      relPath = relPath.split(" -> ").pop() .trim();
    }
    relPath = relPath.replace(/^"|"$/g, "");
    const ext = path.extname(relPath).toLowerCase();
    if (!UI_EXTS.has(ext)) continue;
    const abs = path.resolve(cwd, relPath);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) {
      files.push(abs);
    }
  }
  return files;
}

export function evaluateStopHook(
  rawStdin        ,
  explicitFiles           
)                 {
  let payload                = {};
  if (rawStdin.trim()) {
    try {
      payload = JSON.parse(rawStdin)                 ;
    } catch {
      return { decision: "allow" };
    }
  }

  // Mandatory loop-prevention guard per Antigravity Stop hook contract
  if (payload.continuationActive === true) {
    return { decision: "allow" };
  }
  if (payload.terminationReason && payload.terminationReason !== "NO_TOOL_CALL") {
    return { decision: "allow" };
  }

  const targetCwd =
    payload.cwd ||
    (Array.isArray(payload.workspacePaths) && payload.workspacePaths[0]) ||
    process.cwd();

  const candidates = explicitFiles ?? getModifiedUiFiles(targetCwd);
  if (candidates.length === 0) {
    return { decision: "allow" };
  }

  const errors                 = [];
  for (const file of candidates.slice(0, 30)) {
    try {
      const report = runStaticAudit(file, targetCwd);
      for (const f of report.findings) {
        if (f.severity === "ERROR") errors.push(f);
      }
    } catch {
      // ignore unreadable transient files
    }
  }

  if (errors.length === 0) {
    return { decision: "allow" };
  }

  const summary = errors
    .slice(0, 5)
    .map((e) => `- ${e.location}:${e.line ?? 1} [${e.id}] ${e.message} Fix: ${e.fix}`)
    .join("\n");

  return {
    decision: "continue",
    reason: `[uxui-studio Auto-Guard] Detected ${errors.length} ERROR-severity UI accessibility/design issue(s) in modified files:\n${summary}\nPlease fix these before completing the turn.`
  };
}

export async function runStopHookCli()                  {
  const chunks           = [];
  for await (const chunk of process.stdin) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  const out = evaluateStopHook(raw);
  process.stdout.write(JSON.stringify(out) + "\n");
  return 0;
}
