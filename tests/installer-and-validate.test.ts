import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { installSuite, uninstallSuite } from "../dist/installer.mjs";
import { validateSuite } from "../dist/validate.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("validateSuite passes on repository root and catches broken manifests", () => {
  const valid = validateSuite(REPO_ROOT);
  assert.equal(valid.skillCount, 12);
  assert.equal(valid.brandCount, 134);
  assert.deepEqual(valid.errors, []);

  const brokenDir = fs.mkdtempSync(path.join(os.tmpdir(), "uxui-broken-suite-"));
  try {
    fs.writeFileSync(path.join(brokenDir, "plugin.json"), '{"name":"x"}', "utf8");
    fs.mkdirSync(path.join(brokenDir, "skills", "bad-skill"), { recursive: true });
    fs.writeFileSync(
      path.join(brokenDir, "skills", "bad-skill", "SKILL.md"),
      "---\nname: bad-skill\ndescription: test\n---\nBroken [ref](./missing.md)\n",
      "utf8"
    );
    const badRes = validateSuite(brokenDir);
    assert.ok(badRes.errors.length >= 2);
  } finally {
    fs.rmSync(brokenDir, { recursive: true, force: true });
  }
});

test("installSuite and uninstallSuite manage all 10 skills cleanly in project scope", () => {
  const projDir = fs.mkdtempSync(path.join(os.tmpdir(), "uxui-proj-install-"));
  try {
    fs.mkdirSync(path.join(projDir, ".claude"));
    fs.mkdirSync(path.join(projDir, ".cursor"));

    const installed = installSuite(REPO_ROOT, {
      scope: "project",
      cwd: projDir
    });
    assert.equal(installed.length, 3);

    for (const sub of [".agents/skills/uxui/SKILL.md", ".claude/skills/uxui/SKILL.md", ".cursor/skills/uxui/SKILL.md"]) {
      assert.ok(fs.existsSync(path.join(projDir, sub)), `Expected ${sub} to exist`);
    }

    const removed = uninstallSuite(REPO_ROOT, {
      scope: "project",
      cwd: projDir
    });
    assert.equal(removed.length, 36); // 12 skills x 3 agent roots
    assert.ok(!fs.existsSync(path.join(projDir, ".claude", "skills", "uxui")));
  } finally {
    fs.rmSync(projDir, { recursive: true, force: true });
  }
});
