export type LanguageId = 'logic' | 'python' | 'html' | 'javascript' | 'sql';
export type HeroId = 'knight' | 'ranger' | 'mage' | 'engineer';

export type CharacterId = 'kael' | 'nova' | 'bitling' | 'nullvex';
export type CharacterMood = 'normal' | 'happy' | 'surprised' | 'thinking';

export type PetAction = 'idle' | 'run' | 'celebrate' | 'zap' | 'dizzy' | 'levelup';

export interface HiddenTest {
  id: string;
  name: string;
  assertion: string;
  hidden?: boolean;
  passMessage?: string;
  failMessage?: string;
}

export interface LevelNode {
  id: string;
  worldId: number;
  order: number;
  title: string;
  kind: 'lesson' | 'bonus' | 'chest' | 'boss';
  language: LanguageId;
  x: number; // % position on world map (10-90)
  y: number; // % position on world map (15-85)
  connectsTo?: string[];
  xpReward: number;
  coinReward: number;
  gemReward?: number;
  badgeId?: string;
  speaker: CharacterId;
  story: string;
  theory: {
    summary: string;
    exampleTitle: string;
    exampleCode: string;
    keyTakeaways: string[];
  };
  objectives: string[];
  hints: string[];
  starterCode: string;
  solutionCode: string;
  setupSql?: string;
  tests: HiddenTest[];
}

export interface WorldDef {
  id: number;
  code: string;
  name: string;
  subtitle: string;
  themeColor: string;
  accentColor: string;
  backdrop?: string;
  badgeId: string;
  language: LanguageId;
  playable: boolean;
  syllabus: string[];
  bossName: string;
  levels: LevelNode[];
}

export interface TestResult {
  id: string;
  name: string;
  passed: boolean;
  hidden: boolean;
  feedback: string;
}

export interface ExecutionResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  allPassed: boolean;
  testResults: TestResult[];
}

export interface ShopItem {
  id: string;
  name: string;
  category: 'theme' | 'pet-skin' | 'frame' | 'consumable';
  priceCoins: number;
  priceGems?: number;
  description: string;
  previewColor: string;
  value: string;
}

export interface SandboxProject {
  id: string;
  name: string;
  language: LanguageId;
  code: string;
  updatedAt: string;
}

export interface BadgeDef {
  id: string;
  name: string;
  description: string;
  icon: string;
  worldId?: number;
}

export interface PlayerState {
  name: string;
  selectedHeroId?: HeroId;
  xp: number;
  level: number;
  coins: number;
  gems: number;
  streakDays: number;
  lastActiveDate: string;
  completedLevels: string[];
  unlockedBadges: string[];
  ownedItems: string[];
  equippedTheme: string;
  equippedPetSkin: string;
  equippedFrame: string;
  extraHints: number;
  savedCode: Record<string, string>;
  sandboxProjects: SandboxProject[];
  audioMuted: boolean;
  audioVolume: number;
}

export interface RuntimeInfo {
  platform: string;
  nodeVersion: string;
  electronVersion: string;
  pythonCmd: string | null;
  savePath: string;
}

declare global {
  interface Window {
    neonbyte?: {
      isDesktop: boolean;
      platform: string;
      runCode: (payload: {
        language: LanguageId;
        code: string;
        setupSql?: string;
        tests?: HiddenTest[];
      }) => Promise<ExecutionResult>;
      getRuntimeInfo: () => Promise<RuntimeInfo>;
      loadState: () => Promise<PlayerState | null>;
      saveState: (state: PlayerState) => Promise<{ ok: boolean; path?: string; error?: string }>;
      windowControl: (action: 'minimize' | 'maximize' | 'close') => Promise<void>;
    };
  }
}
