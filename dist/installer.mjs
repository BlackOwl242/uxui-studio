// Generated from src/installer.ts — do not edit directly.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
                                                                           

const ALL_AGENTS            = [
  "antigravity",
  "claude",
  "cursor",
  "codex",
  "copilot",
  "windsurf",
  "zed"
];

const AGENT_LABELS                          = {
  antigravity: "Google Antigravity",
  claude: "Claude Code",
  cursor: "Cursor",
  codex: "OpenAI Codex",
  copilot: "GitHub Copilot",
  windsurf: "Windsurf",
  zed: "Zed"
};

const SKIP_REPO_DIRS = new Set([".git", ".github", "node_modules", "tests", "docs"]);

function copyDirRecursive(src        , dst        , skip = SKIP_REPO_DIRS)       {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDirRecursive(s, d, skip);
    else fs.copyFileSync(s, d);
  }
}

export function detectGlobalAgents()            {
  const home = os.homedir();
  const detected            = [];
  if (
    fs.existsSync(path.join(home, ".gemini", "antigravity")) ||
    fs.existsSync(path.join(home, ".gemini", "config"))
  ) {
    detected.push("antigravity");
  }
  if (fs.existsSync(path.join(home, ".claude"))) detected.push("claude");
  if (fs.existsSync(path.join(home, ".cursor"))) detected.push("cursor");
  if (fs.existsSync(path.join(home, ".codex"))) detected.push("codex");
  if (
    fs.existsSync(path.join(home, ".codeium", "windsurf")) ||
    fs.existsSync(path.join(home, ".windsurf"))
  ) {
    detected.push("windsurf");
  }
  return detected;
}

export function parseAgentList(raw         )                        {
  if (!raw) return undefined;
  const items = raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  const valid            = [];
  for (const item of items) {
    if ((ALL_AGENTS            ).includes(item)) {
      valid.push(item           );
    } else {
      throw new Error(
        `Unknown agent "${item}". Supported: ${ALL_AGENTS.join(", ")}`
      );
    }
  }
  return valid;
}

function copySkillsInto(repoRoot        , skillsTargetRoot        , dryRun = false)       {
  const skillsSrc = path.join(repoRoot, "skills");
  if (!dryRun) fs.mkdirSync(skillsTargetRoot, { recursive: true });
  for (const entry of fs.readdirSync(skillsSrc, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const srcSkill = path.join(skillsSrc, entry.name);
    const dstSkill = path.join(skillsTargetRoot, entry.name);
    if (!dryRun) {
      fs.rmSync(dstSkill, { recursive: true, force: true });
      copyDirRecursive(srcSkill, dstSkill);
    }
  }
}

export function installSuite(repoRoot        , opts                )                    {
  const home = os.homedir();
  const results                    = [];
  const writtenDirs = new Set        ();

  if (opts.scope === "global") {
    const agents =
      opts.agents && opts.agents.length > 0
        ? opts.agents
        : (() => {
            const det = detectGlobalAgents();
            return det.length > 0 ? det : (["codex"]             );
          })();

    for (const agent of agents) {
      if (agent === "antigravity") {
        const dst = path.join(home, ".gemini", "config", "plugins", "uxui-studio");
        if (!opts.dryRun) {
          fs.rmSync(dst, { recursive: true, force: true });
          copyDirRecursive(repoRoot, dst);
        }
        results.push({
          agent,
          label: AGENT_LABELS[agent],
          destination: dst,
          mode: "plugin"
        });
        continue;
      }

      const dirMap                                                  = {
        claude: path.join(home, ".claude", "skills"),
        cursor: path.join(home, ".cursor", "skills"),
        codex: path.join(home, ".agents", "skills"),
        copilot: path.join(home, ".agents", "skills"),
        windsurf: path.join(home, ".codeium", "windsurf", "skills"),
        zed: path.join(home, ".agents", "skills")
      };

      const dst = dirMap[agent];
      if (!writtenDirs.has(dst)) {
        copySkillsInto(repoRoot, dst, opts.dryRun);
        writtenDirs.add(dst);
      }
      results.push({
        agent,
        label: AGENT_LABELS[agent],
        destination: dst,
        mode: "skills"
      });
    }
    return results;
  }

  // Project-scoped installation
  const agents =
    opts.agents && opts.agents.length > 0
      ? opts.agents
      : (() => {
          const projectAgents            = ["codex"]; // .agents/skills universal standard
          if (fs.existsSync(path.join(opts.cwd, ".claude"))) projectAgents.push("claude");
          if (fs.existsSync(path.join(opts.cwd, ".cursor"))) projectAgents.push("cursor");
          return projectAgents;
        })();

  for (const agent of agents) {
    const dst =
      agent === "claude"
        ? path.join(opts.cwd, ".claude", "skills")
        : agent === "cursor"
          ? path.join(opts.cwd, ".cursor", "skills")
          : path.join(opts.cwd, ".agents", "skills");

    if (!writtenDirs.has(dst)) {
      copySkillsInto(repoRoot, dst, opts.dryRun);
      writtenDirs.add(dst);
    }
    results.push({
      agent,
      label:
        agent === "codex" && !opts.agents
          ? "Universal Workspace (.agents/skills)"
          : AGENT_LABELS[agent],
      destination: dst,
      mode: "skills"
    });
  }

  return results;
}

export function uninstallSuite(repoRoot        , opts                )           {
  const home = os.homedir();
  const skillNames = fs
    .readdirSync(path.join(repoRoot, "skills"), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  const removed           = [];
  const candidateSkillRoots =
    opts.scope === "global"
      ? [
          path.join(home, ".claude", "skills"),
          path.join(home, ".cursor", "skills"),
          path.join(home, ".agents", "skills"),
          path.join(home, ".codeium", "windsurf", "skills")
        ]
      : [
          path.join(opts.cwd, ".agents", "skills"),
          path.join(opts.cwd, ".claude", "skills"),
          path.join(opts.cwd, ".cursor", "skills")
        ];

  if (opts.scope === "global") {
    const agPlugin = path.join(home, ".gemini", "config", "plugins", "uxui-studio");
    if (fs.existsSync(agPlugin)) {
      if (!opts.dryRun) fs.rmSync(agPlugin, { recursive: true, force: true });
      removed.push(agPlugin);
    }
  }

  for (const root of candidateSkillRoots) {
    if (!fs.existsSync(root)) continue;
    for (const sName of skillNames) {
      const p = path.join(root, sName);
      if (fs.existsSync(p)) {
        if (!opts.dryRun) fs.rmSync(p, { recursive: true, force: true });
        removed.push(p);
      }
    }
  }

  return removed;
}
