import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { findLocalBrowser, runLiveDomAudit, runMatrixAudit } from "../dist/live-dom-audit.mjs";

const HAS_BROWSER = Boolean(findLocalBrowser());

test(
  "live-dom-audit catches TRUE_PIXEL_CONTRAST over bright gradients & frosted glass, and passes dark scrims",
  { skip: !HAS_BROWSER },
  async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "uxui-pixel-test-"));
    try {
      const badHero = path.join(tmpDir, "bad-hero.html");
      fs.writeFileSync(
        badHero,
        `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
        <body style="margin:0;background:#FFFFFF;font-family:system-ui">
          <div style="padding:32px;background:linear-gradient(135deg,#FFFFFF,#F1F5F9)">
            <h1 id="grad-title" style="color:#FFFFFF;font-size:28px;margin:0">Unreadable white over bright gradient</h1>
          </div>
          <div style="padding:24px;background:#F8FAFC">
            <div style="padding:20px;border-radius:16px;background:rgba(255,255,255,0.25);backdrop-filter:blur(12px)">
              <p id="glass-copy" style="color:#F8FAFC;font-size:16px;margin:0">White text on frosted glass over white page</p>
            </div>
          </div>
        </body></html>`,
        "utf8"
      );

      const badRes = await runLiveDomAudit(badHero, {
        viewport: "mobile",
        cwd: tmpDir,
        checkKeyboardFocus: false
      });
      const pixelHits = badRes.findings.filter(
        (f: { id: string }) => f.id === "TRUE_PIXEL_CONTRAST"
      );
      assert.ok(
        pixelHits.length >= 2,
        `Expected >= 2 TRUE_PIXEL_CONTRAST findings, got ${pixelHits.length}`
      );

      const goodHero = path.join(tmpDir, "good-hero.html");
      fs.writeFileSync(
        goodHero,
        `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
        <body style="margin:0;background:#09090B;font-family:system-ui">
          <div style="padding:32px;background:linear-gradient(180deg,rgba(9,9,11,0.88),rgba(9,9,11,0.96))">
            <h1 style="color:#F8FAFC;font-size:28px;line-height:1.3;margin:0">Readable white over calibrated dark scrim</h1>
          </div>
        </body></html>`,
        "utf8"
      );

      const goodRes = await runLiveDomAudit(goodHero, {
        viewport: "mobile",
        cwd: tmpDir,
        checkKeyboardFocus: false
      });
      assert.equal(goodRes.findings.length, 0);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  }
);

test(
  "live-dom-audit catches GRAY_SOUP_DETECTED, PROXIMITY_VIOLATION, ALIGNMENT_DRIFT, and MISSING_KEYBOARD_FOCUS",
  { skip: !HAS_BROWSER },
  async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "uxui-geom-test-"));
    try {
      const page = path.join(tmpDir, "geom.html");
      fs.writeFileSync(
        page,
        `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
        <body style="margin:20px;background:#FFFFFF;font-family:system-ui">
          <!-- 9 mixed pure + cool + warm grays -->
          <div style="display:flex;flex-wrap:wrap;gap:4px">
            <span style="padding:4px;background:#444444;color:#FFFFFF">A</span>
            <span style="padding:4px;background:#555555;color:#FFFFFF">B</span>
            <span style="padding:4px;background:#666666;color:#FFFFFF">C</span>
            <span style="padding:4px;background:#475569;color:#FFFFFF">D</span>
            <span style="padding:4px;background:#64748B;color:#FFFFFF">E</span>
            <span style="padding:4px;background:#94A3B8;color:#0F172A">F</span>
            <span style="padding:4px;background:#57534E;color:#FFFFFF">G</span>
            <span style="padding:4px;background:#78716C;color:#FFFFFF">H</span>
            <span style="padding:4px;background:#A8A29E;color:#0F172A">I</span>
          </div>

          <!-- Proximity violation: padding 6px < inner gap 24px -->
          <div id="bad-card" style="margin-top:16px;padding:6px;border-radius:16px;border:1px solid #CBD5E1;display:flex;flex-direction:column;gap:24px">
            <div style="color:#0F172A">Row 1</div>
            <div style="color:#0F172A">Row 2</div>
          </div>

          <!-- Alignment drift (2px offset) + missing keyboard focus ring -->
          <div style="margin-top:16px;display:flex;align-items:flex-start;gap:16px">
            <button id="no-ring" type="button" style="min-height:48px;min-width:120px;padding:12px 20px;border:0;border-radius:10px;background:#0F172A;color:#FFFFFF;outline:none">Save action</button>
            <button id="drifted" type="button" style="margin-top:2px;min-height:48px;min-width:120px;padding:12px 20px;border:1px solid #CBD5E1;border-radius:10px;background:#FFFFFF;color:#0F172A">Cancel</button>
          </div>
        </body></html>`,
        "utf8"
      );

      const report = await runLiveDomAudit(page, {
        viewport: "desktop",
        cwd: tmpDir,
        checkKeyboardFocus: true
      });
      const ids = new Set(report.findings.map((f: { id: string }) => f.id));

      assert.ok(ids.has("GRAY_SOUP_DETECTED"), "Should flag GRAY_SOUP_DETECTED");
      assert.ok(ids.has("PROXIMITY_VIOLATION"), "Should flag PROXIMITY_VIOLATION");
      assert.ok(ids.has("ALIGNMENT_DRIFT"), "Should flag ALIGNMENT_DRIFT");
      assert.ok(ids.has("MISSING_KEYBOARD_FOCUS"), "Should flag MISSING_KEYBOARD_FOCUS");
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  }
);

test(
  "runMatrixAudit inspects all 4 viewport/theme states, catches dark-only regressions, and renders Quad-Grid PNG",
  { skip: !HAS_BROWSER },
  async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "uxui-matrix-test-"));
    try {
      const htmlPath = path.join(tmpDir, "dark-bug.html");
      fs.writeFileSync(
        htmlPath,
        `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
        <style>
          body { margin: 24px; background: #FFFFFF; color: #0F172A; font-family: system-ui; }
          @media (prefers-color-scheme: dark) {
            body { background: #121215; color: #27272A; } /* Broken dark-mode contrast! */
          }
        </style></head>
        <body><p>Theme-sensitive body copy that vanishes in dark mode.</p></body></html>`,
        "utf8"
      );

      const quadPng = path.join(tmpDir, "quad.png");
      const matrix = await runMatrixAudit(htmlPath, {
        cwd: tmpDir,
        quadImagePath: quadPng
      });

      assert.equal(matrix.cells.length, 4);
      const mobileLight = matrix.cells.find((c: { cell: string }) => c.cell === "mobile-light")!;
      const mobileDark = matrix.cells.find((c: { cell: string }) => c.cell === "mobile-dark")!;

      assert.equal(mobileLight.findings.length, 0);
      assert.ok(
        mobileDark.findings.some((f: { id: string }) => f.id === "WCAG_LOW_CONTRAST"),
        "Dark mode cell should catch WCAG_LOW_CONTRAST"
      );

      assert.ok(fs.existsSync(quadPng), "Quad-Grid PNG should be written");
      const buf = fs.readFileSync(quadPng);
      assert.equal(buf[0], 0x89);
      assert.equal(buf[1], 0x50);
      assert.equal(buf[2], 0x4e);
      assert.equal(buf[3], 0x47);
      assert.ok(buf.length > 10000, "Quad-Grid PNG should have substantial image payload");
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  }
);
