// Generated from src/validate.ts — do not edit directly.
import fs from "node:fs";
import path from "node:path";

                                   
                     
                     
                   
 

export function validateSuite(repoRoot        )                   {
  const errors           = [];
  const pluginPath = path.join(repoRoot, "plugin.json");

  if (!fs.existsSync(pluginPath)) {
    errors.push("Missing plugin.json at repository root.");
  } else {
    const plugin = JSON.parse(fs.readFileSync(pluginPath, "utf8"))     
                    
                       
                    
     ;
    if (!plugin.name || !plugin.version) {
      errors.push("plugin.json is missing required `name` or `version` fields.");
    }
    if (plugin.logo && !fs.existsSync(path.join(repoRoot, plugin.logo))) {
      errors.push(`plugin.json logo does not exist: ${plugin.logo}`);
    }
  }

  for (const jsonName of ["hooks.json", "glama.json"]) {
    const jf = path.join(repoRoot, jsonName);
    if (fs.existsSync(jf)) {
      try {
        JSON.parse(fs.readFileSync(jf, "utf8"));
      } catch (err) {
        errors.push(`Invalid JSON in ${jsonName}: ${(err         ).message}`);
      }
    }
  }

  let brandCount = 0;
  const brandCatalogPath = path.join(repoRoot, "assets", "brand-catalog.json");
  const brandBundlePath = path.join(repoRoot, "assets", "awesome-design-md.br");
  if (!fs.existsSync(brandCatalogPath)) {
    errors.push("Missing assets/brand-catalog.json (134 awesome-design-md brand index).");
  } else {
    try {
      const cat = JSON.parse(fs.readFileSync(brandCatalogPath, "utf8"))     
                       
                           
       ;
      brandCount = Array.isArray(cat.brands) ? cat.brands.length : 0;
      if (brandCount === 0) {
        errors.push("assets/brand-catalog.json contains 0 brands.");
      }
    } catch (err) {
      errors.push(`Invalid JSON in assets/brand-catalog.json: ${(err         ).message}`);
    }
  }
  if (!fs.existsSync(brandBundlePath)) {
    errors.push("Missing assets/awesome-design-md.br compressed offline DESIGN.md archive.");
  }

  const skillsDir = path.join(repoRoot, "skills");
  if (!fs.existsSync(skillsDir)) {
    errors.push("Missing skills/ directory.");
    return { skillCount: 0, brandCount, errors };
  }

  const skillFolders = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory());

  for (const folder of skillFolders) {
    const skillDir = path.join(skillsDir, folder.name);
    const skillMd = path.join(skillDir, "SKILL.md");

    if (!fs.existsSync(skillMd)) {
      errors.push(`Missing SKILL.md in skills/${folder.name}`);
      continue;
    }

    const raw = fs.readFileSync(skillMd, "utf8").replace(/^\uFEFF/, "");
    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fmMatch) {
      errors.push(`Invalid or missing YAML frontmatter in skills/${folder.name}/SKILL.md`);
    } else {
      const fm = fmMatch[1];
      if (!/^name:\s*\S+/m.test(fm)) {
        errors.push(`Missing 'name' in frontmatter of skills/${folder.name}/SKILL.md`);
      }
      if (!/^description:\s*/m.test(fm)) {
        errors.push(`Missing 'description' in frontmatter of skills/${folder.name}/SKILL.md`);
      }
    }

    const linkRegex = /\]\((\.\.?\/[^)#\s]+)\)/g;
    let m                        ;
    while ((m = linkRegex.exec(raw)) !== null) {
      const resolved = path.resolve(skillDir, m[1]);
      if (!fs.existsSync(resolved)) {
        errors.push(
          `Broken relative link in skills/${folder.name}/SKILL.md -> ${m[1]}`
        );
      }
    }
  }

  return { skillCount: skillFolders.length, brandCount, errors };
}
