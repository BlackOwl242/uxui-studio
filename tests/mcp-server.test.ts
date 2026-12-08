import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI_PATH = path.join(REPO_ROOT, "dist", "cli.mjs");

function runMcpExchange(stdinPayload: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const proc = spawn(process.execPath, [CLI_PATH, "mcp"], {
      cwd: REPO_ROOT,
      stdio: ["pipe", "pipe", "pipe"]
    });
    let stdout = "";
    proc.stdout.on("data", (c: Buffer) => {
      stdout += c.toString("utf8");
    });
    proc.on("error", reject);
    proc.on("close", () => resolve(stdout));
    proc.stdin.write(stdinPayload);
    proc.stdin.end();
  });
}

test("MCP server handles newline-delimited JSON-RPC, exposes 11 tools including category picker & brand DESIGN.md tools, and blocks path traversal", async () => {
  const reqs = [
    JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: { protocolVersion: "2024-11-05" }
    }),
    JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
    JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list" }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "uxui_list_skills", arguments: {} }
    }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: { name: "uxui_read_skill", arguments: { skill: "../../package.json" } }
    }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 5,
      method: "tools/call",
      params: { name: "uxui_search_brands", arguments: { query: "linear", topK: 3 } }
    }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 6,
      method: "tools/call",
      params: { name: "uxui_get_brand_design_md", arguments: { brand: "linear", includeTokensCss: true } }
    }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 7,
      method: "tools/call",
      params: { name: "uxui_list_brand_categories", arguments: { category: "tài chính" } }
    })
  ].join("\n") + "\n";

  const rawOut = await runMcpExchange(reqs);
  const lines = rawOut
    .trim()
    .split(/\r?\n/)
    .map((l) => JSON.parse(l));

  assert.equal(lines.length, 7);
  assert.equal(lines[0].result.serverInfo.version, "2.2.0");

  const toolNames = lines[1].result.tools.map((t: { name: string }) => t.name);
  assert.deepEqual(toolNames, [
    "uxui_recommend_system",
    "uxui_list_brand_categories",
    "uxui_search_brands",
    "uxui_get_brand_design_md",
    "uxui_apply_brand",
    "uxui_init_contract",
    "uxui_audit_live",
    "uxui_audit_matrix",
    "uxui_audit_static",
    "uxui_list_skills",
    "uxui_read_skill"
  ]);

  const skills = JSON.parse(lines[2].result.content[0].text) as Array<{
    name: string;
    description: string;
  }>;
  assert.equal(skills.length, 12);
  assert.ok(skills.every((s) => s.description.length > 20));

  // Path traversal attempt must return isError: true
  assert.equal(lines[3].result.isError, true);

  // Brand search + full DESIGN.md retrieval
  const searchRes = JSON.parse(lines[4].result.content[0].text) as {
    matches: Array<{ brand: { slug: string } }>;
  };
  assert.equal(searchRes.matches[0].brand.slug, "linear.app");

  const brandDoc = JSON.parse(lines[5].result.content[0].text) as {
    brand: { slug: string };
    markdown: string;
    tokensCss: string;
  };
  assert.equal(brandDoc.brand.slug, "linear.app");
  assert.ok(brandDoc.markdown.includes("#5e6ad2"));
  assert.match(brandDoc.tokensCss, /color-scheme:\s*dark;/);

  // Vietnamese category lookup returns all 13 fintech brands
  const catRes = JSON.parse(lines[6].result.content[0].text) as {
    category: { id: string };
    count: number;
    brands: Array<{ slug: string }>;
  };
  assert.equal(catRes.category.id, "fintech");
  assert.equal(catRes.count, 13);
  assert.ok(catRes.brands.some((b) => b.slug === "stripe"));
});

test("MCP server also supports Content-Length framed JSON-RPC", async () => {
  const body = JSON.stringify({ jsonrpc: "2.0", id: 99, method: "ping" });
  const framed = `Content-Length: ${Buffer.byteLength(body, "utf8")}\r\n\r\n${body}`;
  const out = await runMcpExchange(framed);
  assert.match(out, /^Content-Length:\s*\d+\r\n\r\n/);
  const jsonPart = out.split("\r\n\r\n")[1];
  assert.equal(JSON.parse(jsonPart).id, 99);
});
