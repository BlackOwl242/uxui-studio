import fs from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC_DIR = path.join(ROOT, "src");
const DIST_DIR = path.join(ROOT, "dist");

fs.rmSync(DIST_DIR, { recursive: true, force: true });
fs.mkdirSync(DIST_DIR, { recursive: true });

for (const entry of fs.readdirSync(SRC_DIR, { withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".ts")) continue;
  const tsCode = fs.readFileSync(path.join(SRC_DIR, entry.name), "utf8");
  const jsCode = stripTypeScriptTypes(tsCode, { mode: "strip" }).replace(
    /(from\s+["']\.\/[^"']+)\.ts(["'])/g,
    "$1.mjs$2"
  );

  const outName = entry.name.replace(/\.ts$/, ".mjs");
  const banner =
    outName === "cli.mjs"
      ? "#!/usr/bin/env node\n// Generated from src/cli.ts — do not edit directly.\n"
      : "// Generated from src/" + entry.name + " — do not edit directly.\n";

  fs.writeFileSync(path.join(DIST_DIR, outName), banner + jsCode, "utf8");
}

// Write thin backward-compatible skill scanner wrapper
const skillShim = `#!/usr/bin/env node
// Generated wrapper — delegates to dist/cli.mjs audit
import { runCli } from "../../../dist/cli.mjs";

runCli(["audit", ...process.argv.slice(2)]).then((code) => {
  process.exitCode = code;
});
`;
const shimPath = path.join(
  ROOT,
  "skills",
  "uxui-clean-polish-qa",
  "scripts",
  "audit_ui_tokens.mjs"
);
fs.writeFileSync(shimPath, skillShim, "utf8");

console.log("Built src/*.ts -> dist/*.mjs and updated skill audit wrapper.");
