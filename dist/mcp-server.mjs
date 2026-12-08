// Generated from src/mcp-server.ts — do not edit directly.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  compileBrandTokensCss,
  listBrandCategories,
  listBrandSystems,
  readBrandDesignMd,
  resolveBrandCategory,
  searchBrandSystems
} from "./brand-systems.mjs";
import { recommendDesignSystem } from "./design-intelligence.mjs";
import { initProject, parsePreset } from "./init.mjs";
import { runLiveDomAudit, runMatrixAudit } from "./live-dom-audit.mjs";
import { runStaticAudit } from "./static-audit.mjs";
                                            

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILLS_DIR = path.join(REPO_ROOT, "skills");

                          
                 
                              
                 
                                   
 

const MCP_TOOLS = [
  {
    name: "uxui_recommend_system",
    description:
      "Run local zero-dependency BM25 Design Intelligence over 16 curated Material Systems + 134 real-world brand DESIGN.md references (VoltAgent/awesome-design-md) to recommend 3 distinct visual directions, calibrated Light/Dark tokens (Vietnamese-safe fonts), anti-slop Reflex Gates, macrostructures, and motion curves BEFORE writing UI code.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Product type, industry, and desired aesthetic (e.g. 'fintech billing checkout dark mode' or 'luxury furniture ecommerce')"
        },
        topK: {
          type: "number",
          description: "Number of distinct visual directions to return (default: 3)"
        }
      },
      required: ["query"]
    }
  },
  {
    name: "uxui_list_brand_categories",
    description:
      "List all 11 VoltAgent/awesome-design-md brand categories (ai, devtools, backend, saas, design, fintech, ecommerce, media, enterprise, automotive, retro) OR when given a category name/alias (English or Vietnamese, e.g. 'fintech', 'ô tô', 'ai', 'bán lẻ'), return EVERY brand/product inside that category so the user can choose one before generating UI.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: "Optional category ID, name, or Vietnamese/English alias (e.g. 'fintech', 'ai', 'devtools', 'saas', 'ecommerce', 'automotive', 'ô tô', 'retro')"
        },
        surfaceMode: {
          type: "string",
          enum: ["dark-first", "light-first"],
          description: "Optional surface polarity filter when listing brands in a category"
        }
      }
    }
  },
  {
    name: "uxui_search_brands",
    description:
      "Search or browse all 134 real-world brand DESIGN.md systems (Linear, Stripe, Vercel, Anthropic, Claude, Apple, Airbnb, Notion, Raycast, Spotify, Figma, Supabase, Cursor, etc.) from VoltAgent/awesome-design-md offline via BM25.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Optional brand name, industry, or aesthetic query (omit or pass empty string to list brands)"
        },
        category: {
          type: "string",
          description: "Optional category filter (e.g. 'AI & LLM Platforms', 'Developer Tools', 'Fintech', 'E-commerce', 'Automotive', 'Retro')"
        },
        surfaceMode: {
          type: "string",
          enum: ["dark-first", "light-first"],
          description: "Optional surface polarity filter"
        },
        topK: {
          type: "number",
          description: "Maximum number of results to return (default: 10)"
        }
      }
    }
  },
  {
    name: "uxui_get_brand_design_md",
    description:
      "Read the complete authentic DESIGN.md specification, extracted tokens, and optional compiled uxui-tokens.css for any of the 134 real-world brands (supports aliases like 'linear', 'stripe', 'cal.com', 'tailwind', 'claude').",
    inputSchema: {
      type: "object",
      properties: {
        brand: {
          type: "string",
          description: "Brand slug or alias (e.g. 'linear', 'stripe', 'vercel', 'claude', 'apple', 'airbnb', 'spotify')"
        },
        includeTokensCss: {
          type: "boolean",
          description: "Also include compiled light/dark uxui-tokens.css calibrated for WCAG AA & Vietnamese font safety"
        }
      },
      required: ["brand"]
    }
  },
  {
    name: "uxui_apply_brand",
    description:
      "Scaffold one of the 134 awesome-design-md brand systems directly into the project: writes full DESIGN.md (with UX/UI Studio Anti-Slop verification header), calibrated dual-theme uxui-tokens.css, and optional Stop-Hook Auto-Guard.",
    inputSchema: {
      type: "object",
      properties: {
        brand: {
          type: "string",
          description: "Brand slug or alias (e.g. 'linear', 'stripe', 'vercel', 'claude', 'notion', 'airbnb')"
        },
        tokensOut: {
          type: "string",
          description: "Optional custom output path for uxui-tokens.css"
        },
        withHooks: {
          type: "boolean",
          description: "Also create .agents/hooks.json Auto-Guard Stop hook"
        },
        force: {
          type: "boolean",
          description: "Overwrite existing DESIGN.md / uxui-tokens.css if present"
        }
      },
      required: ["brand"]
    }
  },
  {
    name: "uxui_init_contract",
    description:
      "Scaffold calibrated light/dark uxui-tokens.css (including color-scheme: dark), DESIGN.md anti-slop contract (from a 16-Material preset OR any of 134 real-world brands), and optional .agents/hooks.json Stop-Hook Auto-Guard into a project.",
    inputSchema: {
      type: "object",
      properties: {
        preset: {
          type: "string",
          description: "Preset or Material ID (e.g. 'saas', 'editorial', 'minimal', 'warm', 'linear-obsidian', 'vercel-geist', 'fintech-crisp')"
        },
        brand: {
          type: "string",
          description: "Optional real-world brand slug/alias from awesome-design-md (e.g. 'linear', 'stripe', 'vercel', 'claude'); overrides preset when provided"
        },
        withHooks: {
          type: "boolean",
          description: "Also create .agents/hooks.json Auto-Guard Stop hook"
        },
        force: {
          type: "boolean",
          description: "Overwrite existing uxui-tokens.css / DESIGN.md if present"
        }
      }
    }
  },
  {
    name: "uxui_audit_live",
    description:
      "Render a live URL or local HTML file in headless Chromium over CDP and measure real 44x44pt touch targets, true pixel WCAG contrast, concentric radii, AI tells, dark-mode leaks, button click layout shifts, 320px mobile drift, 4x CPU lag, and Slow-3G FOUC flashes. Returns structured Before/After receipt.",
    inputSchema: {
      type: "object",
      properties: {
        target: {
          type: "string",
          description: "HTTP(S) URL (e.g. http://localhost:3000) or path to a local .html file"
        },
        viewport: {
          type: "string",
          enum: ["mobile", "desktop"],
          description: "Viewport preset: mobile (375x812 @ 2x) or desktop (1440x900 @ 2x)"
        },
        theme: {
          type: "string",
          enum: ["light", "dark"],
          description: "Color scheme preset: light (default) or dark"
        },
        fullChecks: {
          type: "boolean",
          description: "Run all 6 interactive checks (AI tells, dark leaks, button click shift, 320px drift, 4x CPU lag, Slow 3G)"
        },
        checkAiTells: { type: "boolean" },
        checkDarkLeaks: { type: "boolean" },
        checkButtons: { type: "boolean" },
        checkMobile: { type: "boolean" },
        checkLag: { type: "boolean" },
        checkSlow3g: { type: "boolean" },
        annotatePath: {
          type: "string",
          description:
            "Optional file path to save a 2x Retina visual redline PNG with numbered callout boxes"
        },
        screenshotPath: {
          type: "string",
          description: "Optional file path to save a clean unannotated 2x Retina PNG screenshot"
        }
      },
      required: ["target"]
    }
  },
  {
    name: "uxui_audit_matrix",
    description:
      "Run a single-session 4-state Chromium CDP matrix audit (Mobile Light, Mobile Dark, Desktop Light, Desktop Dark + Tab focus check + optional full interactive checks) and generate a 2x Retina Quad-Grid comparison PNG.",
    inputSchema: {
      type: "object",
      properties: {
        target: {
          type: "string",
          description: "HTTP(S) URL or path to a local .html file"
        },
        fullChecks: {
          type: "boolean",
          description: "Also run AI tells, dark-mode leaks, button click shift, and 320px drift inside the matrix sweep"
        },
        quadImagePath: {
          type: "string",
          description: "Optional output path for the 4-state Quad-Grid comparison PNG"
        }
      },
      required: ["target"]
    }
  },
  {
    name: "uxui_audit_static",
    description:
      "Fast 20-rule static scan of UI source files (.tsx, .jsx, .vue, .svelte, .astro, .html, .css, .scss, .dart, .swift, .kt) for tokens, accessibility, AI-slop clichés, dark-mode white leaks, ease-in/duration motion slop, and Framer Motion micro-overhead.",
    inputSchema: {
      type: "object",
      properties: {
        target: {
          type: "string",
          description: "Directory or file path to scan (defaults to current working directory)"
        }
      }
    }
  },
  {
    name: "uxui_list_skills",
    description:
      "List all 12 UX/UI Studio specialist design, brand system & motion engineering skills, their descriptions, and available reference manuals.",
    inputSchema: {
      type: "object",
      properties: {}
    }
  },
  {
    name: "uxui_read_skill",
    description:
      "Read the full Senior Product Design & Frontend Engineering specification for a UX/UI Studio skill or one of its reference manuals.",
    inputSchema: {
      type: "object",
      properties: {
        skill: {
          type: "string",
          description:
            "Skill folder name (e.g. 'uxui', 'uxui-motion-and-craft', 'uxui-grid-layout-spacing', 'uxui-clean-polish-qa')"
        },
        reference: {
          type: "string",
          description: "Optional markdown filename inside the skill's references/ folder"
        }
      },
      required: ["skill"]
    }
  }
];

function listAvailableSkills()         
               
                      
                       
   {
  if (!fs.existsSync(SKILLS_DIR)) return [];
  const entries = fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name));

  return entries.map((dir) => {
    const skillMd = path.join(SKILLS_DIR, dir.name, "SKILL.md");
    let description = "";
    if (fs.existsSync(skillMd)) {
      const raw = fs.readFileSync(skillMd, "utf8");
      const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      if (fm) {
        const lines = fm[1].split(/\r?\n/);
        for (let i = 0; i < lines.length; i++) {
          const m = lines[i].match(/^description:\s*(.*)$/);
          if (m) {
            const val = m[1].trim();
            if (val === ">" || val === ">-" || val === "|" || val === "|-") {
              const folded           = [];
              for (let j = i + 1; j < lines.length && /^\s+/.test(lines[j]); j++) {
                folded.push(lines[j].trim());
              }
              description = folded.join(" ");
            } else {
              description = val.replace(/^["']|["']$/g, "");
            }
            break;
          }
        }
      }
    }
    const refDir = path.join(SKILLS_DIR, dir.name, "references");
    const references = fs.existsSync(refDir)
      ? fs.readdirSync(refDir).filter((f) => f.endsWith(".md"))
      : [];
    return { name: dir.name, description, references };
  });
}

function safeResolveInside(base        , sub        )         {
  const resolved = path.resolve(base, sub);
  const rel = path.relative(base, resolved);
  if (rel.startsWith("..") || path.isAbsolute(rel)) {
    throw new Error("Invalid path outside skill directory.");
  }
  return resolved;
}

async function handleToolCall(
  name        ,
  args                         
)                                                                                 {
  try {
    if (name === "uxui_recommend_system") {
      const query = String(args.query || "").trim();
      if (!query) throw new Error("Missing required parameter: query");
      const topK = typeof args.topK === "number" ? args.topK : 3;
      const rec = recommendDesignSystem(query, topK);
      return {
        content: [{ type: "text", text: JSON.stringify(rec, null, 2) }]
      };
    }

    if (name === "uxui_list_brand_categories") {
      const catArg = typeof args.category === "string" ? args.category.trim() : "";
      const surfaceMode =
        args.surfaceMode === "dark-first" || args.surfaceMode === "light-first"
          ? args.surfaceMode
          : undefined;

      if (!catArg) {
        const categories = listBrandCategories();
        return {
          content: [{ type: "text", text: JSON.stringify({ count: categories.length, categories }, null, 2) }]
        };
      }

      const def = resolveBrandCategory(catArg);
      if (!def) {
        const available = listBrandCategories().map((c) => `${c.id} (${c.name})`);
        throw new Error(`Unknown brand category "${catArg}". Available: ${available.join(", ")}`);
      }
      const brands = listBrandSystems({ category: def.id, surfaceMode });
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ category: def, count: brands.length, brands }, null, 2)
          }
        ]
      };
    }

    if (name === "uxui_search_brands") {
      const query = typeof args.query === "string" ? args.query.trim() : "";
      const category =
        typeof args.category === "string" && args.category.trim()
          ? args.category.trim()
          : undefined;
      const surfaceMode =
        args.surfaceMode === "dark-first" || args.surfaceMode === "light-first"
          ? args.surfaceMode
          : undefined;
      const topK = typeof args.topK === "number" ? args.topK : 10;

      if (!query) {
        const brands = listBrandSystems({ category, surfaceMode }).slice(0, topK);
        return {
          content: [{ type: "text", text: JSON.stringify({ count: brands.length, brands }, null, 2) }]
        };
      }
      const matchedCat = !category ? resolveBrandCategory(query) : undefined;
      if (matchedCat) {
        const brands = listBrandSystems({ category: matchedCat.id, surfaceMode });
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  query,
                  matchedCategory: matchedCat,
                  instruction: "Present all brands in this category to the user so they can pick one.",
                  count: brands.length,
                  brands
                },
                null,
                2
              )
            }
          ]
        };
      }
      const matches = searchBrandSystems(query, { category, surfaceMode, topK });
      return {
        content: [{ type: "text", text: JSON.stringify({ query, matches }, null, 2) }]
      };
    }

    if (name === "uxui_get_brand_design_md") {
      const brandArg = String(args.brand || "").trim();
      if (!brandArg) throw new Error("Missing required parameter: brand");
      const { brand, markdown } = readBrandDesignMd(brandArg);
      const payload                          = { brand, markdown };
      if (args.includeTokensCss) {
        payload.tokensCss = compileBrandTokensCss(brand);
      }
      return {
        content: [{ type: "text", text: JSON.stringify(payload, null, 2) }]
      };
    }

    if (name === "uxui_apply_brand") {
      const brandArg = String(args.brand || "").trim();
      if (!brandArg) throw new Error("Missing required parameter: brand");
      const tokensOut =
        typeof args.tokensOut === "string" && args.tokensOut.trim()
          ? args.tokensOut.trim()
          : undefined;
      const res = initProject({
        cwd: process.cwd(),
        brand: brandArg,
        tokensOut,
        withHooks: Boolean(args.withHooks),
        force: Boolean(args.force)
      });
      return {
        content: [{ type: "text", text: JSON.stringify(res, null, 2) }]
      };
    }

    if (name === "uxui_init_contract") {
      const brandArg = typeof args.brand === "string" ? args.brand.trim() : "";
      const res = brandArg
        ? initProject({
            cwd: process.cwd(),
            brand: brandArg,
            withHooks: Boolean(args.withHooks),
            force: Boolean(args.force)
          })
        : initProject({
            cwd: process.cwd(),
            preset: parsePreset(typeof args.preset === "string" ? args.preset : "saas"),
            withHooks: Boolean(args.withHooks),
            force: Boolean(args.force)
          });
      return {
        content: [{ type: "text", text: JSON.stringify(res, null, 2) }]
      };
    }

    if (name === "uxui_audit_live") {
      const target = String(args.target || "").trim();
      if (!target) throw new Error("Missing required parameter: target");
      const viewport = args.viewport === "desktop" ? "desktop" : "mobile";
      const theme            = args.theme === "dark" ? "dark" : "light";
      const annotatePath =
        typeof args.annotatePath === "string" && args.annotatePath.trim()
          ? args.annotatePath.trim()
          : undefined;
      const screenshotPath =
        typeof args.screenshotPath === "string" && args.screenshotPath.trim()
          ? args.screenshotPath.trim()
          : undefined;

      const report = await runLiveDomAudit(target, {
        viewport,
        theme,
        fullChecks: Boolean(args.fullChecks),
        checkAiTells: Boolean(args.checkAiTells),
        checkDarkLeaks: Boolean(args.checkDarkLeaks),
        checkButtons: Boolean(args.checkButtons),
        checkMobile: Boolean(args.checkMobile),
        checkLag: Boolean(args.checkLag),
        checkSlow3g: Boolean(args.checkSlow3g),
        cwd: process.cwd(),
        annotatePath,
        screenshotPath
      });
      return {
        content: [{ type: "text", text: JSON.stringify(report, null, 2) }]
      };
    }

    if (name === "uxui_audit_matrix") {
      const target = String(args.target || "").trim();
      if (!target) throw new Error("Missing required parameter: target");
      const quadImagePath =
        typeof args.quadImagePath === "string" && args.quadImagePath.trim()
          ? args.quadImagePath.trim()
          : undefined;

      const report = await runMatrixAudit(target, {
        cwd: process.cwd(),
        fullChecks: Boolean(args.fullChecks),
        quadImagePath
      });
      return {
        content: [{ type: "text", text: JSON.stringify(report, null, 2) }]
      };
    }

    if (name === "uxui_audit_static") {
      const target = typeof args.target === "string" && args.target.trim() ? args.target.trim() : ".";
      const report = runStaticAudit(target, process.cwd());
      return {
        content: [{ type: "text", text: JSON.stringify(report, null, 2) }]
      };
    }

    if (name === "uxui_list_skills") {
      return {
        content: [{ type: "text", text: JSON.stringify(listAvailableSkills(), null, 2) }]
      };
    }

    if (name === "uxui_read_skill") {
      const skill = String(args.skill || "").trim();
      if (!skill) throw new Error("Missing required parameter: skill");
      const skillRoot = safeResolveInside(SKILLS_DIR, skill);
      const filePath =
        typeof args.reference === "string" && args.reference.trim()
          ? safeResolveInside(path.join(skillRoot, "references"), args.reference.trim())
          : path.join(skillRoot, "SKILL.md");

      if (!fs.existsSync(filePath)) {
        throw new Error(`Skill file not found: ${path.relative(REPO_ROOT, filePath)}`);
      }
      return {
        content: [{ type: "text", text: fs.readFileSync(filePath, "utf8") }]
      };
    }

    throw new Error(`Unknown tool: ${name}`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      isError: true,
      content: [{ type: "text", text: `Error: ${msg}` }]
    };
  }
}

export async function runMcpServer()                  {
  let useContentLength = false;

  const sendResponse = (payload        )       => {
    const json = JSON.stringify(payload);
    if (useContentLength) {
      const byteLen = Buffer.byteLength(json, "utf8");
      process.stdout.write(`Content-Length: ${byteLen}\r\n\r\n${json}`);
    } else {
      process.stdout.write(json + "\n");
    }
  };

  const dispatch = async (req                )                => {
    if (req.id === undefined || req.id === null) {
      return;
    }

    try {
      if (req.method === "initialize") {
        const requested = String(req.params?.protocolVersion || "2024-11-05");
        const supported = ["2025-03-26", "2024-11-05"];
        const protocolVersion = supported.includes(requested) ? requested : "2024-11-05";
        sendResponse({
          jsonrpc: "2.0",
          id: req.id,
          result: {
            protocolVersion,
            capabilities: { tools: {} },
            serverInfo: {
              name: "uxui-studio",
              version: "2.2.0"
            }
          }
        });
        return;
      }

      if (req.method === "ping") {
        sendResponse({ jsonrpc: "2.0", id: req.id, result: {} });
        return;
      }

      if (req.method === "tools/list") {
        sendResponse({
          jsonrpc: "2.0",
          id: req.id,
          result: { tools: MCP_TOOLS }
        });
        return;
      }

      if (req.method === "tools/call") {
        const params = (req.params || {})     
                        
                                              
         ;
        const result = await handleToolCall(String(params.name || ""), params.arguments || {});
        sendResponse({
          jsonrpc: "2.0",
          id: req.id,
          result
        });
        return;
      }

      sendResponse({
        jsonrpc: "2.0",
        id: req.id,
        error: { code: -32601, message: `Method not found: ${req.method}` }
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      sendResponse({
        jsonrpc: "2.0",
        id: req.id,
        error: { code: -32603, message: msg }
      });
    }
  };

  return new Promise        ((resolve) => {
    let rawBuf = Buffer.alloc(0);

    process.stdin.on("data", (chunk        ) => {
      rawBuf = Buffer.concat([rawBuf, chunk]);

      while (rawBuf.length > 0) {
        const preview = rawBuf.subarray(0, Math.min(32, rawBuf.length)).toString("utf8");
        if (/^Content-Length:/i.test(preview)) {
          useContentLength = true;
          const headerEnd = rawBuf.indexOf("\r\n\r\n");
          if (headerEnd === -1) return;
          const header = rawBuf.subarray(0, headerEnd).toString("utf8");
          const m = header.match(/Content-Length:\s*(\d+)/i);
          if (!m) {
            rawBuf = rawBuf.subarray(headerEnd + 4);
            continue;
          }
          const bodyLen = Number(m[1]);
          if (rawBuf.length < headerEnd + 4 + bodyLen) return;
          const body = rawBuf.subarray(headerEnd + 4, headerEnd + 4 + bodyLen).toString("utf8");
          rawBuf = rawBuf.subarray(headerEnd + 4 + bodyLen);
          try {
            void dispatch(JSON.parse(body)                  );
          } catch {
            // ignore malformed frame
          }
        } else {
          const nlIdx = rawBuf.indexOf(0x0a);
          if (nlIdx === -1) return;
          const line = rawBuf.subarray(0, nlIdx).toString("utf8").trim();
          rawBuf = rawBuf.subarray(nlIdx + 1);
          if (!line) continue;
          try {
            void dispatch(JSON.parse(line)                  );
          } catch {
            // ignore malformed line
          }
        }
      }
    });

    process.stdin.on("end", () => resolve(0));
  });
}
