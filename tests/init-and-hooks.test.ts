import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { evaluateStopHook } from "../dist/hook-guard.mjs";
import { initProject, parsePreset } from "../dist/init.mjs";
import { runStaticAudit } from "../dist/static-audit.mjs";

test("initProject scaffolds zero-defect uxui-tokens.css, DESIGN.md, and .agents/hooks.json across all 4 presets", () => {
  for (const preset of ["saas", "editorial", "minimal", "warm"] as const) {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `uxui-init-${preset}-`));
    try {
      assert.equal(parsePreset(preset), preset);
      const res = initProject({ cwd: tmpDir, preset, withHooks: true });
      assert.equal(res.writtenFiles.length, 3);

      const tokensPath = path.join(tmpDir, "uxui-tokens.css");
      const designPath = path.join(tmpDir, "DESIGN.md");
      const hooksPath = path.join(tmpDir, ".agents", "hooks.json");

      assert.ok(fs.existsSync(tokensPath));
      assert.ok(fs.existsSync(designPath));
      assert.ok(fs.existsSync(hooksPath));

      // Generated CSS tokens must pass UX/UI Studio's own static linter with 0 issues
      const audit = runStaticAudit(tokensPath, tmpDir);
      assert.equal(audit.findings.length, 0);

      // Re-running without --force skips existing files cleanly
      const second = initProject({ cwd: tmpDir, preset, withHooks: true });
      assert.equal(second.writtenFiles.length, 0);
      assert.equal(second.skippedFiles.length, 3);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  }
});

test("evaluateStopHook blocks ERROR regressions, allows clean files, and honors continuationActive loop guard", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "uxui-hook-test-"));
  try {
    const brokenFile = path.join(tmpDir, "Broken.tsx");
    fs.writeFileSync(
      brokenFile,
      'export const Btn = () => <button className="outline-none">Save changes</button>;\n',
      "utf8"
    );

    // 1. Dirty UI file with ERROR -> decision: "continue"
    const blockOut = evaluateStopHook(
      JSON.stringify({
        cwd: tmpDir,
        terminationReason: "NO_TOOL_CALL",
        continuationActive: false
      }),
      [brokenFile]
    );
    assert.equal(blockOut.decision, "continue");
    assert.match(blockOut.reason || "", /FOCUS_RING_REMOVED/);

    // 2. Same broken file when continuationActive === true -> decision: "allow" (no infinite loop!)
    const guardOut = evaluateStopHook(
      JSON.stringify({
        cwd: tmpDir,
        terminationReason: "NO_TOOL_CALL",
        continuationActive: true
      }),
      [brokenFile]
    );
    assert.equal(guardOut.decision, "allow");

    // 3. Fixed UI file -> decision: "allow"
    const cleanFile = path.join(tmpDir, "Clean.tsx");
    fs.writeFileSync(
      cleanFile,
      'export const Btn = () => <button className="outline-none focus-visible:ring-2">Save changes</button>;\n',
      "utf8"
    );
    const allowOut = evaluateStopHook(
      JSON.stringify({
        cwd: tmpDir,
        terminationReason: "NO_TOOL_CALL",
        continuationActive: false
      }),
      [cleanFile]
    );
    assert.equal(allowOut.decision, "allow");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
