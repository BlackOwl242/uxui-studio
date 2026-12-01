export type Severity = "ERROR" | "WARN" | "INFO";

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface AuditFinding {
  id: string;
  severity: Severity;
  source: "static" | "live-dom";
  location: string;
  line?: number;
  selector?: string;
  measured?: string;
  snippet?: string;
  rect?: BoundingBox;
  message: string;
  fix: string;
}

export interface LiveAuditOptions {
  viewport?: "mobile" | "desktop";
  cwd?: string;
  screenshotPath?: string;
  annotatePath?: string;
}

export interface AuditReport {
  target: string;
  mode: "static" | "live-dom";
  viewport?: { width: number; height: number; name: string };
  scannedCount: number;
  durationMs: number;
  screenshotPath?: string;
  annotatedPath?: string;
  findings: AuditFinding[];
}

export type AgentId =
  | "antigravity"
  | "claude"
  | "cursor"
  | "codex"
  | "copilot"
  | "windsurf"
  | "zed";

export interface InstallOptions {
  scope: "project" | "global";
  cwd: string;
  agents?: AgentId[];
  dryRun?: boolean;
}

export interface InstalledTarget {
  agent: AgentId;
  label: string;
  destination: string;
  mode: "plugin" | "skills";
}
