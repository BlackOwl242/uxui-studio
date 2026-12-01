#!/usr/bin/env node
/**
 * Validates the UX/UI Studio plugin structure, SKILL.md YAML frontmatter,
 * broken relative links, and reference manual integrity during ongoing development.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let errors = 0;

function fail(msg) {
  console.error(`❌ ${msg}`);
  errors++;
}

// 1. Validate plugin.json
const pluginJsonPath = path.join(ROOT, "plugin.json");
if (!fs.existsSync(pluginJsonPath)) {
  fail("Missing plugin.json at repository root.");
} else {
  const manifest = JSON.parse(fs.readFileSync(pluginJsonPath, "utf8"));
  if (!manifest.name || !manifest.description) {
    fail("plugin.json must define both `name` and `description`.");
  }
  if (manifest.logo && !fs.existsSync(path.join(ROOT, manifest.logo))) {
    fail(`plugin.json logo not found: ${manifest.logo}`);
  }
}

// 2. Validate every skill under skills/
const skillsDir = path.join(ROOT, "skills");
const skillFolders = fs
  .readdirSync(skillsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

for (const folder of skillFolders) {
  const skillMdPath = path.join(skillsDir, folder, "SKILL.md");
  if (!fs.existsSync(skillMdPath)) {
    fail(`Missing SKILL.md in skills/${folder}`);
    continue;
  }
  const content = fs.readFileSync(skillMdPath, "utf8").replace(/^\uFEFF/, "");
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) {
    fail(`skills/${folder}/SKILL.md is missing YAML frontmatter.`);
    continue;
  }
  const fm = fmMatch[1];
  if (!/^name:\s*\S+/m.test(fm)) fail(`skills/${folder}/SKILL.md missing 'name' in frontmatter.`);
  if (!/^description:\s*/m.test(fm)) fail(`skills/${folder}/SKILL.md missing 'description' in frontmatter.`);

  // Check relative markdown links `[label](./references/...)`
  const linkRegex = /\]\((\.\.?\/[^)#]+)\)/g;
  let m;
  while ((m = linkRegex.exec(content)) !== null) {
    const resolved = path.resolve(path.dirname(skillMdPath), m[1]);
    if (!fs.existsSync(resolved)) {
      fail(`Broken relative link in skills/${folder}/SKILL.md -> ${m[1]}`);
    }
  }
}

if (errors > 0) {
  console.error(`\nValidation failed with ${errors} error(s).`);
  process.exit(1);
}
console.log(`✅ UX/UI Studio validated cleanly: ${skillFolders.length} skills checked, all frontmatter & links intact.`);
