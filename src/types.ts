/* ============================================================
   CCNA Studio — Type System
   All shared interfaces for the application.
   ============================================================ */

// ── CLI Engine Types ──

export type CliMode =
  | 'user_exec'
  | 'privileged_exec'
  | 'global_config'
  | 'if_config'
  | 'line_config'
  | 'router_ospf'
  | 'router_eigrp'
  | 'vlan_config'
  | 'dhcp_pool'
  | 'acl_config';

export interface InterfaceConfig {
  ip: string | null;
  mask: string | null;
  ipv6: string | null;
  shutdown: boolean;
  description: string;
  switchportMode: 'access' | 'trunk' | null;
  accessVlan: number;
  voiceVlan: number | null;
  nativeVlan: number;
  trunkAllowedVlans: string;
  portSecurity: boolean;
  psMax: number;
  psViolation: 'shutdown' | 'restrict' | 'protect';
  psSticky: boolean;
  natInside: boolean;
  natOutside: boolean;
  ospfCost: number | null;
  channelGroup: number | null;
  channelMode: 'active' | 'passive' | 'on' | null;
  speed: string;
  duplex: string;
}

export interface LineConfig {
  execTimeout: string | null;
  loggingSync: boolean;
  loginLocal: boolean;
  transportSsh: boolean;
  password: string | null;
}

export interface OspfConfig {
  processId: number | null;
  routerId: string | null;
  refBw: number;
  passiveDefault: boolean;
  passiveInterfaces: string[];
  noPassiveInterfaces: string[];
  networks: { net: string; wildcard: string; area: string }[];
  defaultOriginate: boolean;
}

export interface DhcpPool {
  network: string | null;
  mask: string | null;
  defaultRouter: string | null;
  dnsServer: string | null;
  domain: string | null;
  lease: string | null;
}

export interface AclEntry {
  action: 'permit' | 'deny';
  protocol: string;
  source: string;
  sourceWild: string;
  dest: string;
  destWild: string;
  port: string | null;
  log: boolean;
}

export interface NatConfig {
  insideSource: {
    type: 'static' | 'dynamic' | 'overload' | null;
    aclOrPool: string | null;
    interfaceName: string | null;
  } | null;
  pools: Record<string, { start: string; end: string; mask: string }>;
}

export interface DeviceConfig {
  hostname: string;
  domainName: string;
  domainLookupDisabled: boolean;
  enableSecret: boolean;
  enableSecretValue: string;
  username: string | null;
  userSecret: string | null;
  sshVersion2: boolean;
  passwordEncryption: boolean;
  ipv6RoutingEnabled: boolean;
  bannerMotd: string | null;
  stpMode: string;
  stpPriority: number;
  interfaces: Record<string, InterfaceConfig>;
  lines: Record<string, LineConfig>;
  ospf: OspfConfig;
  dhcpPools: Record<string, DhcpPool>;
  dhcpExcluded: string[];
  acls: Record<string, AclEntry[]>;
  vlans: Record<string, { name: string }>;
  natConfig: NatConfig;
  netconfEnabled: boolean;
  restconfEnabled: boolean;
  cdpEnabled: boolean;
  lldpEnabled: boolean;
  staticRoutes: { network: string; mask: string; nextHop: string }[];
  defaultRoute: string | null;
}

export interface CliState {
  mode: CliMode;
  hostname: string;
  currentInterface: string | null;
  currentLine: string | null;
  currentAcl: string | null;
  currentDhcpPool: string | null;
  config: DeviceConfig;
  history: string[];
  historyIndex: number;
}

export interface CliResult {
  output: string;
  isError: boolean;
  newState: CliState;
}

// ── Curriculum Data Types ──

export interface ConceptCard {
  id: string;
  title: string;
  highlight: string;
  description: string;
  icon: string;
  deepDive?: string;       // Expanded HTML content
  formula?: string;        // Key formula or rule
  examTip?: string;        // CCNA exam-specific tip
}

export interface LabTask {
  id: string;
  title: string;
  description: string;
  hint: string;
  check: (state: CliState) => boolean;
  xp: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

export interface LessonSection {
  id: string;
  title: string;
  content: string;  // HTML content from curriculum
}

export interface TopologyNode {
  id: string;
  label: string;
  type: 'router' | 'switch' | 'pc' | 'server' | 'cloud' | 'firewall';
  x: number;       // Position percentage (0-100)
  y: number;
  ip?: string;
}

export interface TopologyLink {
  from: string;
  to: string;
  label?: string;
  medium?: string;
  interfaceFrom?: string;
  interfaceTo?: string;
}

export interface TopologyData {
  nodes: TopologyNode[];
  links: TopologyLink[];
}

export interface ModuleData {
  id: number;
  title: string;
  shortName: string;
  icon: string;
  description: string;
  examWeight: string | number;
  ptLabFile: string;
  lessons: LessonSection[];
  conceptCards: ConceptCard[];
  tasks: LabTask[];
  quizQuestions: QuizQuestion[];
  topology: TopologyData;
  autoTypeCommands: string[];
}

// ── Progress Tracking ──

export interface ModuleProgress {
  moduleId: number;
  completedTaskIds: string[];
  quizScores: { questionId: string; correct: boolean }[];
  lastAccessed: number;
  textbookScrollPos: number;
}

export interface AppProgress {
  modules: Record<number, ModuleProgress>;
  totalXp: number;
  currentModuleId: number;
  subnetProblemsCompleted: number;
  subnetProblemsCorrect: number;
  examSimScores: number[];
  lastSaved: number;
}

// ── App State ──

export type ViewMode = 'guided' | 'textbook' | 'quiz' | 'subnet';

export interface AppState {
  activeModuleId: number;
  viewMode: ViewMode;
  cliState: CliState;
  progress: AppProgress;
  sidebarCollapsed: boolean;
}

export const __TYPES_LOADED__ = true;
