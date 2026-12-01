export type Severity = "ERROR" | "WARN" | "INFO";
export type ThemeMode = "light" | "dark";
export type PresetName = "saas" | "editorial" | "minimal" | "warm";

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
  theme?: ThemeMode;
  viewportName?: string;
  message: string;
  fix: string;
}

export interface LiveAuditOptions {
  viewport?: "mobile" | "desktop";
  theme?: ThemeMode;
  checkKeyboardFocus?: boolean;
  cwd?: string;
  screenshotPath?: string;
  annotatePath?: string;
}

export interface MatrixAuditOptions {
  cwd?: string;
  quadImagePath?: string;
}

export interface AuditReport {
  target: string;
  mode: "static" | "live-dom";
  viewport?: { width: number; height: number; name: string };
  theme?: ThemeMode;
  scannedCount: number;
  durationMs: number;
  screenshotPath?: string;
  annotatedPath?: string;
  findings: AuditFinding[];
}

export interface MatrixCellReport {
  cell: "mobile-light" | "mobile-dark" | "desktop-light" | "desktop-dark";
  viewport: { width: number; height: number; name: string };
  theme: ThemeMode;
  scannedCount: number;
  findings: AuditFinding[];
}

export interface MatrixAuditReport {
  target: string;
  mode: "matrix";
  durationMs: number;
  totalFindings: number;
  errorCount: number;
  warnCount: number;
  quadImagePath?: string;
  cells: MatrixCellReport[];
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
