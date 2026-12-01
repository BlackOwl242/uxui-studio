#!/usr/bin/env node
/**
 * Validates UX/UI Studio and syncs the standalone repository into
 * `~/.gemini/config/plugins/uxui-studio` so Antigravity picks up changes live.
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TARGET = path.join(os.homedir(), ".gemini", "config", "plugins", "uxui-studio");
const SKIP = new Set([".git", "node_modules"]);

execFileSync(process.execPath, [path.join(ROOT, "scripts", "validate-suite.mjs")], { stdio: "inherit" });

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

fs.rmSync(TARGET, { recursive: true, force: true });
copyDir(ROOT, TARGET);
console.log(`✅ Synced standalone repo -> ${TARGET}`);
