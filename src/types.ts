export type Severity = "ERROR" | "WARN" | "INFO";
export type ThemeMode = "light" | "dark";
export type PresetName =
  | "saas"
  | "editorial"
  | "minimal"
  | "warm"
  | "linear-obsidian"
  | "vercel-geist"
  | "alabaster-editorial"
  | "fintech-crisp"
  | "warm-atelier"
  | "swiss-grid"
  | "clinical-calm"
  | "tactile-commerce"
  | "studio-audio"
  | "civic-clear"
  | "kinetic-agency"
  | "mobile-native-ios"
  | "kanban-precision"
  | "dense-terminal"
  | "playful-learning"
  | "luxury-monochrome";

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
  category?:
    | "accessibility"
    | "geometry"
    | "ai-slop"
    | "dark-leaks"
    | "buttons"
    | "mobile"
    | "performance"
    | "motion"
    | "network-3g";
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
  checkAiTells?: boolean;
  checkDarkLeaks?: boolean;
  checkButtons?: boolean;
  checkMobile?: boolean;
  checkLag?: boolean;
  checkSlow3g?: boolean;
  fullChecks?: boolean;
  cwd?: string;
  screenshotPath?: string;
  annotatePath?: string;
}

export interface MatrixAuditOptions {
  cwd?: string;
  quadImagePath?: string;
  checkAiTells?: boolean;
  checkDarkLeaks?: boolean;
  checkButtons?: boolean;
  checkMobile?: boolean;
  checkLag?: boolean;
  checkSlow3g?: boolean;
  fullChecks?: boolean;
}

export interface AuditReceipt {
  aiTells: number;
  darkLeaks: number;
  buttonShifts: number;
  mobileDriftPx: number;
  lagIssues: number;
  slow3gIssues: number;
  wcagAndGeometry: number;
  total: number;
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
  receipt?: AuditReceipt;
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
  receipt?: AuditReceipt;
  cells: MatrixCellReport[];
}

export interface MaterialSystem {
  id: PresetName;
  name: string;
  surfaceMode: "light-first" | "dark-first" | "dual";
  industries: string[];
  productTypes: string[];
  keywords: string[];
  vibe: string;
  fontDisplay: string;
  fontBody: string;
  fontMono: string;
  lightBg0: string;
  lightBg1: string;
  lightBg2: string;
  lightInk1: string;
  lightInk2: string;
  lightInk3: string;
  lightAccent: string;
  lightAccentFg: string;
  darkBg0: string;
  darkBg1: string;
  darkBg2: string;
  darkBg3: string;
  darkInk1: string;
  darkInk2: string;
  darkInk3: string;
  darkAccent: string;
  darkAccentFg: string;
  radiusCard: string;
  padCard: string;
  macrostructures: string[];
  bannedSlop: string[];
  motionSpec: {
    curve: string;
    microMs: string;
    highFrequencyPolicy: string;
  };
}

export interface RankedMaterialMatch {
  score: number;
  material: MaterialSystem;
  matchedTerms: string[];
}

export interface BrandPaletteSwatch {
  name: string;
  hex: string;
}

export interface BrandTokens {
  canvas: string;
  surface1: string;
  surface2: string;
  ink: string;
  inkMuted: string;
  primary: string;
  onPrimary: string;
  hairline: string;
  fontDisplay: string;
  fontBody: string;
  fontMono: string;
  radiusCard: string;
  radiusControl: string;
  radiusPill: string;
  spaceCard: string;
  spaceSection: string;
  palette: BrandPaletteSwatch[];
}

export interface BrandCatalogEntry {
  slug: string;
  aliases: string[];
  name: string;
  category: string;
  summary: string;
  surfaceMode: "dark-first" | "light-first" | "dual";
  hasFrontmatter: boolean;
  byteLength: number;
  upstreamUrl: string;
  tokens: BrandTokens;
  keywords: string[];
}

export interface BrandCategorySummary {
  id: string;
  name: string;
  aliases: string[];
  count: number;
  darkCount: number;
  lightCount: number;
  sampleBrands: Array<{ slug: string; name: string; primary: string; surfaceMode: string }>;
}

export interface BrandCatalog {
  source: string;
  sourceUrl: string;
  license: string;
  count: number;
  categories: string[];
  brands: BrandCatalogEntry[];
}

export interface RankedBrandMatch {
  score: number;
  brand: BrandCatalogEntry;
  matchedTerms: string[];
}

export interface DesignRecommendation {
  query: string;
  directions: RankedMaterialMatch[];
  brandReferences?: RankedBrandMatch[];
  fiveFormQuestions: Array<{ question: string; guidance: string }>;
  reflexGates: string[];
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
