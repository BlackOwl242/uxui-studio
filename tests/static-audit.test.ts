import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { runStaticAudit, toSarifLog } from "../dist/static-audit.mjs";

test("static-audit detects all 10 UI anti-pattern rules and respects uxui-ignore", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "uxui-static-test-"));
  try {
    const sampleTsx = path.join(tmpDir, "BadScreen.tsx");
    fs.writeFileSync(
      sampleTsx,
      [
        'export function BadScreen() {',
        '  return (',
        '    <div className="min-h-screen bg-black" style={{ color: "#000000", boxShadow: "0 10px 30px rgba(0,0,0,0.45)" }}>',
        '      <p className="text-center">Long centered copy</p>',
        '      <img src="/hero.jpg" />',
        '      <input className="text-xs outline-none" placeholder="Email" />',
        '      <span>$1,299.00</span>',
        '      <button>Submit</button>',
        '      <button className="outline-none"> Ignored </button> {/* uxui-ignore */}',
        '    </div>',
        '  );',
        '}'
      ].join("\n"),
      "utf8"
    );

    // Backend .ts file in directory should be ignored during directory walk
    fs.writeFileSync(
      path.join(tmpDir, "backend.ts"),
      'export const HEX = "#000000";\n',
      "utf8"
    );

    const report = runStaticAudit(tmpDir, tmpDir);
    assert.equal(report.scannedCount, 1);

    const ids = new Set(report.findings.map((f: { id: string }) => f.id));
    for (const expected of [
      "PURE_HEX_COLOR",
      "TAILWIND_PURE_BLACK",
      "MUDDY_DROP_SHADOW",
      "FOCUS_RING_REMOVED",
      "MOBILE_100VH_TRAP",
      "VAGUE_BUTTON_COPY",
      "CENTERED_PARAGRAPH",
      "INPUT_UNDER_16PX",
      "IMAGE_MISSING_ALT",
      "PRICE_TRAILING_ZEROS"
    ]) {
      assert.ok(ids.has(expected), `Expected rule ${expected} to trigger`);
    }

    // Line 9 has uxui-ignore so FOCUS_RING_REMOVED should only fire once (on line 6)
    const focusHits = report.findings.filter(
      (f: { id: string }) => f.id === "FOCUS_RING_REMOVED"
    );
    assert.equal(focusHits.length, 1);
    assert.equal(focusHits[0].line, 6);

    // SARIF 2.1.0 output check
    const sarif = toSarifLog(report) as {
      version: string;
      runs: Array<{ results: unknown[]; tool: { driver: { version: string } } }>;
    };
    assert.equal(sarif.version, "2.1.0");
    assert.equal(sarif.runs[0].tool.driver.version, "2.0.0");
    assert.equal(sarif.runs[0].results.length, report.findings.length);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("static-audit v2.0 detects all 10 Anti-Slop Reflex, Dark-Leak, and Motion Craft rules", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "uxui-static-v2-"));
  try {
    const slopTsx = path.join(tmpDir, "SlopLanding.tsx");
    fs.writeFileSync(
      slopTsx,
      [
        'import { motion } from "framer-motion";',
        'export function SlopLanding() {',
        '  return (',
        '    <section className="dark:bg-slate-950 relative">',
        '      <div className="absolute rounded-full bg-purple-500/30 blur-3xl" />',
        '      <h1 className="bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">',
        '        Elevate your workflow with seamless AI collaboration',
        '      </h1>',
        '      <div className="bg-white p-6 transition-all duration-700 ease-in">',
        '        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Start</motion.button>',
        '      </div>',
        '    </section>',
        '  );',
        '}'
      ].join("\n"),
      "utf8"
    );

    const badCss = path.join(tmpDir, "bad-dark.css");
    fs.writeFileSync(
      badCss,
      `html { overflow: hidden; }\n@media (prefers-color-scheme: dark) { body { background: #121215; } }\n`,
      "utf8"
    );

    const report = runStaticAudit(tmpDir, tmpDir);
    const ids = new Set(report.findings.map((f: { id: string }) => f.id));

    for (const expected of [
      "AI_SLOP_COPY",
      "AI_GRADIENT_TEXT",
      "DECORATIVE_BLUR_BLOB",
      "DARK_MODE_HARDCODED_WHITE",
      "MISSING_COLOR_SCHEME_DARK",
      "ANIMATION_EASE_IN_ENTRANCE",
      "ANIMATION_DURATION_SLOP",
      "TRANSITION_ALL_ANTIPATTERN",
      "FRAMER_MOTION_MICRO_OVERHEAD",
      "HTML_OVERFLOW_HIDDEN_LOCK"
    ]) {
      assert.ok(ids.has(expected), `Expected v2.0 static rule ${expected} to trigger`);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
