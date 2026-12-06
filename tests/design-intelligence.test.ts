import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  formatRecommendationMarkdown,
  MATERIAL_SYSTEMS,
  recommendDesignSystem
} from "../dist/design-intelligence.mjs";
import { initProject, parsePreset } from "../dist/init.mjs";
import { runStaticAudit } from "../dist/static-audit.mjs";

test("BM25 Design Intelligence ranks domain-accurate Material Systems and returns 3 distinct directions", () => {
  assert.equal(MATERIAL_SYSTEMS.length, 16);

  const fintech = recommendDesignSystem("fintech billing checkout invoice stripe");
  assert.equal(fintech.directions.length, 3);
  assert.equal(fintech.directions[0].material.id, "fintech-crisp");
  assert.ok(fintech.directions[0].score > 0);
  assert.equal(fintech.fiveFormQuestions.length, 5);
  assert.ok(fintech.reflexGates.length >= 5);

  const devtools = recommendDesignSystem("dark developer cli issue tracker linear obsidian");
  assert.equal(devtools.directions[0].material.id, "linear-obsidian");

  const kanban = recommendDesignSystem("kanban task board team workspace drag");
  assert.equal(kanban.directions[0].material.id, "kanban-precision");

  const editorial = recommendDesignSystem("warm alabaster editorial portfolio architecture magazine");
  assert.equal(editorial.directions[0].material.id, "alabaster-editorial");

  const md = formatRecommendationMarkdown(fintech);
  assert.match(md, /Fintech Crisp/);
  assert.match(md, /Mandatory Pre-Build Reflex Gates/);
});

test("all 16 Material Systems scaffold valid color-scheme tokens passing static audit with 0 findings", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "uxui-materials-test-"));
  try {
    for (const m of MATERIAL_SYSTEMS) {
      const sub = path.join(tmpDir, m.id);
      fs.mkdirSync(sub, { recursive: true });
      const res = initProject({ cwd: sub, preset: parsePreset(m.id), force: true });
      assert.equal(res.materialId, m.id);

      const cssPath = path.join(sub, "uxui-tokens.css");
      const css = fs.readFileSync(cssPath, "utf8");
      assert.match(css, /color-scheme:\s*dark;/);
      assert.match(css, /--ease-ui:/);

      const audit = runStaticAudit(cssPath, sub);
      assert.equal(audit.findings.length, 0, `Generated CSS for ${m.id} had findings: ${JSON.stringify(audit.findings)}`);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
