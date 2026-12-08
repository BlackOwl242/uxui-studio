import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  compileBrandTokensCss,
  installBrandSkills,
  listBrandCategories,
  listBrandSystems,
  loadBrandCatalog,
  readBrandDesignMd,
  resolveBrandCategory,
  resolveBrandSystem,
  searchBrandSystems
} from "../dist/brand-systems.mjs";
import { recommendDesignSystem } from "../dist/design-intelligence.mjs";
import { initProject } from "../dist/init.mjs";
import { runStaticAudit } from "../dist/static-audit.mjs";

test("awesome-design-md catalog exposes all 134 brands and decompresses every DESIGN.md offline", () => {
  const catalog = loadBrandCatalog();
  assert.equal(catalog.count, 134);
  assert.equal(catalog.brands.length, 134);
  assert.equal(catalog.license, "MIT");
  assert.ok(catalog.categories.length >= 11);

  for (const b of catalog.brands) {
    const loaded = readBrandDesignMd(b.slug);
    assert.equal(loaded.brand.slug, b.slug);
    assert.ok(
      loaded.markdown.length > 2000,
      `Expected full DESIGN.md for ${b.slug}, got ${loaded.markdown.length} chars`
    );
  }
});

test("alias resolver and BM25 search find real-world brands accurately across domains & filters", () => {
  assert.equal(resolveBrandSystem("linear")?.slug, "linear.app");
  assert.equal(resolveBrandSystem("cal.com")?.slug, "cal");
  assert.equal(resolveBrandSystem("tailwind")?.slug, "tailwindcss");
  assert.equal(resolveBrandSystem("xai")?.slug, "x.ai");
  assert.equal(resolveBrandSystem("saint laurent")?.slug, "ysl");
  assert.equal(resolveBrandSystem("runway")?.slug, "runwayml");
  assert.equal(resolveBrandSystem("square")?.slug, "squareup");
  assert.equal(resolveBrandSystem("dell")?.slug, "dell-1996");
  assert.equal(resolveBrandSystem("nintendo")?.slug, "nintendo-2001");

  const linearSearch = searchBrandSystems("linear", { topK: 3 });
  assert.equal(linearSearch[0].brand.slug, "linear.app");

  const fintech = searchBrandSystems("fintech payments stripe", { topK: 5 });
  assert.ok(
    fintech.some((m) => m.brand.slug === "stripe"),
    `Expected stripe in fintech payments search, got ${fintech.map((m) => m.brand.slug).join(", ")}`
  );

  const darkAuto = listBrandSystems({ category: "automotive", surfaceMode: "dark-first" });
  assert.ok(darkAuto.length >= 2);
  assert.ok(darkAuto.every((b) => b.surfaceMode === "dark-first"));

  // Design Intelligence recommend also surfaces Top 5 matched brandReferences
  const rec = recommendDesignSystem("dark developer issue tracker linear");
  assert.equal(rec.directions.length, 3);
  assert.ok(rec.brandReferences && rec.brandReferences.length === 5);
  assert.equal(rec.brandReferences[0].brand.slug, "linear.app");
});

test("all 134 brands compile to calibrated zero-defect uxui-tokens.css passing static audit", () => {
  const catalog = loadBrandCatalog();
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "uxui-134-brands-"));
  try {
    for (const brand of catalog.brands) {
      const css = compileBrandTokensCss(brand);
      assert.match(css, /color-scheme:\s*dark;/);
      assert.match(css, /--ease-ui:/);
      assert.match(css, /--brand-primary:/);

      const cssPath = path.join(tmpDir, `${brand.slug}.css`);
      fs.writeFileSync(cssPath, css, "utf8");
      const audit = runStaticAudit(cssPath, tmpDir);
      assert.equal(
        audit.findings.length,
        0,
        `Compiled CSS for brand ${brand.slug} failed static audit: ${JSON.stringify(audit.findings)}`
      );
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("initProject with --brand preserves YAML frontmatter (linear) and supports markdown-only brands (spotify)", () => {
  const tmpLinear = fs.mkdtempSync(path.join(os.tmpdir(), "uxui-brand-linear-"));
  const tmpSpotify = fs.mkdtempSync(path.join(os.tmpdir(), "uxui-brand-spotify-"));
  try {
    const resLinear = initProject({ cwd: tmpLinear, brand: "linear", withHooks: true });
    assert.equal(resLinear.brandSlug, "linear.app");
    assert.equal(resLinear.brandName, "Linear");
    assert.equal(resLinear.writtenFiles.length, 3);

    const linearMd = fs.readFileSync(path.join(tmpLinear, "DESIGN.md"), "utf8");
    assert.ok(linearMd.startsWith("---\n") || linearMd.startsWith("---\r\n"), "YAML frontmatter must remain at top");
    assert.match(linearMd, /UX\/UI Studio v2\.1 Brand Contract/);
    assert.match(linearMd, /#5e6ad2/i);

    const linearAudit = runStaticAudit(path.join(tmpLinear, "uxui-tokens.css"), tmpLinear);
    assert.equal(linearAudit.findings.length, 0);

    const resSpotify = initProject({ cwd: tmpSpotify, brand: "spotify" });
    assert.equal(resSpotify.brandSlug, "spotify");
    assert.equal(resSpotify.writtenFiles.length, 2);

    const spotifyMd = fs.readFileSync(path.join(tmpSpotify, "DESIGN.md"), "utf8");
    assert.match(spotifyMd, /UX\/UI Studio v2\.1 Brand Contract/);
    assert.match(spotifyMd, /#1ed760/i);

    const spotifyAudit = runStaticAudit(path.join(tmpSpotify, "uxui-tokens.css"), tmpSpotify);
    assert.equal(spotifyAudit.findings.length, 0);
  } finally {
    fs.rmSync(tmpLinear, { recursive: true, force: true });
    fs.rmSync(tmpSpotify, { recursive: true, force: true });
  }
});

test("bilingual category resolver lists all 11 categories and all brands inside a selected category", () => {
  const cats = listBrandCategories();
  assert.equal(cats.length, 11);
  assert.equal(
    cats.reduce((s, c) => s + c.count, 0),
    134
  );

  // English & Vietnamese aliases resolve accurately
  assert.equal(resolveBrandCategory("fintech")?.id, "fintech");
  assert.equal(resolveBrandCategory("tài chính")?.id, "fintech");
  assert.equal(resolveBrandCategory("ô tô")?.id, "automotive");
  assert.equal(resolveBrandCategory("bán lẻ")?.id, "ecommerce");
  assert.equal(resolveBrandCategory("lập trình")?.id, "devtools");
  assert.equal(resolveBrandCategory("retro")?.id, "retro");

  const fintechBrands = listBrandSystems({ category: "tài chính" });
  assert.equal(fintechBrands.length, 13);
  assert.ok(fintechBrands.some((b) => b.slug === "stripe"));

  const autoBrands = listBrandSystems({ category: "ô tô" });
  assert.equal(autoBrands.length, 7);
  assert.ok(autoBrands.some((b) => b.slug === "tesla"));
  assert.ok(autoBrands.some((b) => b.slug === "ferrari"));
});

test("installBrandSkills generates standalone per-project uxui-brand-<slug> skills with valid YAML", () => {
  const tmpProj = fs.mkdtempSync(path.join(os.tmpdir(), "uxui-brand-skill-proj-"));
  try {
    fs.mkdirSync(path.join(tmpProj, ".claude"));
    const installed = installBrandSkills(["linear", "stripe"], {
      scope: "project",
      cwd: tmpProj
    });
    assert.equal(installed.length, 2);
    assert.equal(installed[0].skillName, "uxui-brand-linear-app");
    assert.equal(installed[1].skillName, "uxui-brand-stripe");

    const linearSkillPath = path.join(tmpProj, ".agents", "skills", "uxui-brand-linear-app", "SKILL.md");
    const claudeStripePath = path.join(tmpProj, ".claude", "skills", "uxui-brand-stripe", "SKILL.md");
    assert.ok(fs.existsSync(linearSkillPath));
    assert.ok(fs.existsSync(claudeStripePath));

    const content = fs.readFileSync(linearSkillPath, "utf8");
    assert.match(content, /^---\r?\nname: uxui-brand-linear-app\r?\n/);
    assert.match(content, /#5e6ad2/i);
  } finally {
    fs.rmSync(tmpProj, { recursive: true, force: true });
  }
});
