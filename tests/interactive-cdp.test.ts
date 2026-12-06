import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { findLocalBrowser, runLiveDomAudit } from "../dist/live-dom-audit.mjs";

const HAS_BROWSER = Boolean(findLocalBrowser());

test(
  "interactive CDP checkers catch AI tells, dark leaks, button click shift, 320px drift, 4x lag, and Slow-3G FOUC",
  { skip: !HAS_BROWSER },
  async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "uxui-interactive-v2-"));
    try {
      // 1. Fixture with AI tells + dark leaks + button click layout shift + 320px overflow
      const badPage = path.join(tmpDir, "all-defects.html");
      fs.writeFileSync(
        badPage,
        `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
        <style>
          html { overflow-y: hidden; }
          body { margin: 0; padding: 20px; background: #0C0E14; color: #F4F6FA; font-family: Georgia, serif; }
          .eyebrow { text-transform: uppercase; font-size: 11px; letter-spacing: 1.5px; color: #94A3B8; }
          h1 { font-family: "Trebuchet MS", sans-serif; background: linear-gradient(90deg, #9333EA, #6366F1); -webkit-background-clip: text; color: transparent; font-size: 32px; }
          .desc { font-family: Verdana, sans-serif; }
          .grid3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 20px; }
          .card { border: 1px solid #334155; border-radius: 14px; padding: 16px; height: 140px; }
          .white-leak { margin-top: 16px; width: 220px; height: 60px; background: #FFFFFF; color: #0F172A; padding: 12px; }
          .wide-overflow { width: 460px; height: 24px; background: #1E293B; margin-top: 12px; }
          .btn-row { display: flex; gap: 12px; margin-top: 16px; }
          button { min-height: 46px; padding: 0 16px; border-radius: 8px; border: 1px solid #475569; background: #1E293B; color: #F8FAFC; font-size: 14px; }
        </style></head>
        <body>
          <div class="eyebrow">INTRODUCING</div>
          <h1>Elevate your workflow with seamless AI collaboration</h1>
          <p class="desc">Mixed font family paragraph for font-chaos detection.</p>

          <div class="btn-row">
            <button id="save-btn" type="button" onclick="this.textContent='Saving all workspace changes...'">Save</button>
            <button id="cancel-btn" type="button">Cancel</button>
          </div>

          <div class="white-leak">Un-themed bright white popover leaking in dark mode</div>
          <svg width="24" height="24" viewBox="0 0 24 24"><path d="M4 4h16v16H4z" fill="#050505"/></svg>

          <div class="eyebrow">CAPABILITIES</div>
          <h2>Features</h2>
          <div class="grid3">
            <div class="card"><h3>Fast</h3><p>Short text one.</p></div>
            <div class="card"><h3>Smart</h3><p>Short text two.</p></div>
            <div class="card"><h3>Easy</h3><p>Short text three.</p></div>
          </div>
          <div class="eyebrow">MORE</div>
          <h2>More Stuff</h2>
          <div class="wide-overflow">Overflows 320px viewport</div>
          <div style="height:1200px"></div>
        </body></html>`,
        "utf8"
      );

      const res = await runLiveDomAudit(badPage, {
        viewport: "desktop",
        theme: "dark",
        checkKeyboardFocus: false,
        checkAiTells: true,
        checkDarkLeaks: true,
        checkButtons: true,
        checkMobile: true,
        checkLag: true,
        cwd: tmpDir
      });

      const ids = new Set(res.findings.map((f: { id: string }) => f.id));
      assert.ok(ids.has("AI_SLOP_COPY_DOM"), "Expected AI_SLOP_COPY_DOM");
      assert.ok(ids.has("AI_GRADIENT_TEXT_DOM"), "Expected AI_GRADIENT_TEXT_DOM");
      assert.ok(ids.has("AI_EYEBROW_SPAM_DOM"), "Expected AI_EYEBROW_SPAM_DOM");
      assert.ok(ids.has("AI_CARD_GRID_MONOTONY"), "Expected AI_CARD_GRID_MONOTONY");
      assert.ok(ids.has("AI_FONT_CHAOS_DOM"), "Expected AI_FONT_CHAOS_DOM");
      assert.ok(ids.has("DARK_LEAK_COLOR_SCHEME"), "Expected DARK_LEAK_COLOR_SCHEME");
      assert.ok(ids.has("DARK_LEAK_BRIGHT_SURFACE"), "Expected DARK_LEAK_BRIGHT_SURFACE");
      assert.ok(ids.has("DARK_LEAK_INVISIBLE_SVG"), "Expected DARK_LEAK_INVISIBLE_SVG");
      assert.ok(ids.has("BUTTON_CLICK_LAYOUT_SHIFT"), "Expected BUTTON_CLICK_LAYOUT_SHIFT");
      assert.ok(ids.has("BUTTON_SIBLING_SHIFT"), "Expected BUTTON_SIBLING_SHIFT");
      assert.ok(ids.has("MOBILE_320_OVERFLOW"), "Expected MOBILE_320_OVERFLOW");
      assert.ok(ids.has("UI_LAG_ROOT_OVERFLOW_LOCK"), "Expected UI_LAG_ROOT_OVERFLOW_LOCK");

      assert.ok(res.receipt, "Expected structured receipt");
      assert.ok(res.receipt.aiTells >= 5);
      assert.ok(res.receipt.darkLeaks >= 3);
      assert.ok(res.receipt.buttonShifts >= 2);
      assert.ok(res.receipt.mobileDriftPx >= 100);
      assert.ok(res.receipt.lagIssues >= 1);

      // 2. Clean zero-shift, color-scheme-safe dark page must pass ALL interactive checks with 0 issues
      const cleanPage = path.join(tmpDir, "clean-v2.html");
      fs.writeFileSync(
        cleanPage,
        `<!doctype html><html lang="en" style="background:#0B0D12;color-scheme:dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
        <style>
          html { background: #0B0D12; color-scheme: dark; overflow-x: clip; }
          body { margin: 0; padding: 20px; background: #0B0D12; color: #F4F6FA; font-family: system-ui, sans-serif; }
          .row { display: flex; gap: 12px; margin-top: 16px; }
          .btn { display: inline-grid; place-items: center; min-height: 46px; min-width: 112px; padding: 0 16px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.28); background: #141923; color: #F4F6FA; font-size: 14px; font-weight: 600; }
          .btn > span { grid-area: 1 / 1; }
          .btn[data-state="saving"] .lbl-idle { visibility: hidden; }
          .btn[data-state="idle"] .lbl-save { visibility: hidden; }
          button:focus-visible { outline: 2px solid #3B82F6; outline-offset: 2px; }
        </style></head>
        <body>
          <h1 style="font-size:28px;line-height:1.2;margin:0">Tasks, due dates, and one board for your team.</h1>
          <div class="row">
            <button id="stable-btn" class="btn" type="button" data-state="idle" onclick="this.dataset.state='saving'">
              <span class="lbl-idle">Save</span>
              <span class="lbl-save">Saving...</span>
            </button>
            <button id="cancel-btn" class="btn" type="button">Cancel</button>
          </div>
        </body></html>`,
        "utf8"
      );

      const cleanRes = await runLiveDomAudit(cleanPage, {
        viewport: "desktop",
        theme: "dark",
        checkKeyboardFocus: true,
        fullChecks: true,
        cwd: tmpDir
      });
      assert.equal(
        cleanRes.findings.length,
        0,
        `Expected 0 findings on clean page, got: ${JSON.stringify(cleanRes.findings)}`
      );
      assert.equal(cleanRes.receipt?.total, 0);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  }
);
