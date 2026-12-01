export type Severity = "ERROR" | "WARN" | "INFO";

export interface AuditFinding {
  id: string;
  severity: Severity;
  source: "static" | "live-dom";
  location: string;
  line?: number;
  selector?: string;
  measured?: string;
  snippet?: string;
  message: string;
  fix: string;
}

export interface AuditReport {
  target: string;
  mode: "static" | "live-dom";
  viewport?: { width: number; height: number; name: string };
  scannedCount: number;
  durationMs: number;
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
