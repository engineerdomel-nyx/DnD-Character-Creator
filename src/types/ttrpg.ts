export type GameSystem = '5e-2014' | '5e-2024' | 'pf1e' | 'pf2e';

export type AbilityKey = 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha';

export type ProficiencyRank =
  | 'untrained'
  | 'trained'
  | 'expert'
  | 'master'
  | 'legendary';

export interface AbilityScores {
  str: number;
  dex: number;
  con: number;
  int: number;
  wis: number;
  cha: number;
}

export interface ConditionState {
  name: string;
  value?: number;
}

export interface SkillEntry {
  id: string;
  name: string;
  ability: AbilityKey;
  rank: ProficiencyRank;
  pf1Ranks?: number;
  isClassSkill?: boolean;
  miscBonus?: number;
}

export interface SaveEntry {
  id: string;
  name: string;
  ability: AbilityKey;
  rank: ProficiencyRank;
  baseSave?: number;
  miscBonus?: number;
}

export interface WeaponEntry {
  id: string;
  name: string;
  ability: AbilityKey;
  damageDice: string;
  damageType: string;
  isFinesse?: boolean;
  isRanged?: boolean;
  isAgile?: boolean;
  mastery?: string;
  critRange?: string;
  critMult?: number;
  magicBonus?: number;
  proficiencyRank: ProficiencyRank;
}

export interface SpellEntry {
  id: string;
  name: string;
  baseLevel: number;
  school: string;
  castingTime: string;
  range: string;
  areaType?: 'sphere' | 'cone' | 'line' | 'cube' | 'single';
  areaSizeFt?: number;
  saveType?:
    | 'STR'
    | 'DEX'
    | 'CON'
    | 'INT'
    | 'WIS'
    | 'CHA'
    | 'Fortitude'
    | 'Reflex'
    | 'Will'
    | 'Attack';
  damageDice?: string;
  scalingDicePerLevel?: string;
  scalingStep?: number;
  damageType?: string;
  healingDice?: string;
  concentration?: boolean;
  sustained?: boolean;
  ritual?: boolean;
  sourceBook?: string;
  bookId?: string;
  classes?: string[];
  description: string;
  system: GameSystem;
}

export interface SpellSlotState {
  level: number;
  max: number;
  used: number;
}

export interface CharacterBuilderPreferences {
  hpMode: 'fixed' | 'rolled';
  advancement: 'milestone' | 'xp';
  encumbrance: 'standard' | 'ignore-coin';
  allowHomebrew: boolean;
  enabledBookIds?: string[];
}

export interface CharacterInventoryItem {
  id: string;
  name: string;
  category: 'armor' | 'shield' | 'weapon' | 'gear';
  costGp: number;
  quantity: number;
  weightLb?: number;
  equipped?: boolean;
  attuned?: boolean;
  summary?: string;
  source?: 'starting-package' | 'creation' | 'catalog' | 'shop' | 'custom' | 'loot';
  armorStats?: {
    baseAc: number;
    maxDex: number | null;
    itemBonus: number;
    armorCategory: 'unarmored' | 'light' | 'medium' | 'heavy';
  };
  shieldBonus?: number;
  weaponStats?: Omit<WeaponEntry, 'id' | 'name' | 'proficiencyRank'>;
}

export interface CharacterBuilderConfig {
  preferences: CharacterBuilderPreferences;
  raceId: string;
  classId: string;
  subclassId?: string;
  backgroundId: string;
  abilityMethod: 'standard-array' | 'rolled' | 'point-buy' | 'manual';
  baseAbilities: AbilityScores;
  bgPrimaryAbility?: AbilityKey;
  bgSecondaryAbility?: AbilityKey;
  bgTertiaryAbility?: AbilityKey;
  bgAbilitySpread?: '2-1' | '1-1-1';
  customOriginFeat?: string;
  humanBonusAbility?: AbilityKey;
  selectedSkillIds: string[];
  expertiseSkillIds: string[];
  selectedLanguages: string[];
  equipmentMode: 'package' | 'gold';
  startingGoldBudget: number;
  purchasedItemIds: string[];
  customInventory?: CharacterInventoryItem[];
  equippedArmorId?: string;
  equippedShield?: boolean;
  selectedSpellNames: string[];
  selectedFeats?: string[];
  selectedClassChoices?: Record<string, string>;
  customHpByLevel?: Record<number, number>;
}

export interface CharacterClassLevel {
  classId: string;
  className: string;
  subclassId?: string;
  subclassName?: string;
  level: number;
  hitDie: number;
  isPrimary?: boolean;
}

export interface CharacterSheet {
  id: string;
  ownerUid?: string;
  name: string;
  system: GameSystem;
  campaignId?: string;
  ancestry: string;
  className: string;
  subclassName?: string;
  classLevels?: CharacterClassLevel[];
  feats?: string[];
  level: number;
  experiencePoints?: number;
  portraitUrl: string;
  abilities: AbilityScores;
  hp: {
    current: number;
    max: number;
    temp: number;
  };
  armor: {
    baseAc: number;
    maxDex: number | null;
    shieldBonus: number;
    shieldRaised?: boolean;
    itemBonus: number;
    armorProficiency: ProficiencyRank;
    category: 'unarmored' | 'light' | 'medium' | 'heavy';
  };
  speed: number;
  bab?: number;
  castingAbility: AbilityKey;
  castingProficiency: ProficiencyRank;
  spellSlots: SpellSlotState[];
  focusPoints?: { current: number; max: number };
  heroPoints: number;
  conditions: ConditionState[];
  saves: SaveEntry[];
  skills: SkillEntry[];
  weapons: WeaponEntry[];
  spells: SpellEntry[];
  features: { name: string; source: string; summary: string }[];
  notes: string;
  languages?: string[];
  goldPieces?: number;
  inventory?: CharacterInventoryItem[];
  builderConfig?: CharacterBuilderConfig;
  biographical?: {
    age?: string;
    height?: string;
    weight?: string;
    alignment?: string;
    background?: string;
    originFeat?: string;
    deity?: string;
    homeland?: string;
    size?: string;
    favoredClassBonus?: 'hp' | 'skill';
  };
}

export type TerrainType =
  | 'none'
  | 'wall'
  | 'door'
  | 'locked-door'
  | 'pillar'
  | 'tree'
  | 'boulder'
  | 'pit'
  | 'difficult'
  | 'water'
  | 'hazard';

export type MonsterSize =
  | 'Tiny'
  | 'Small'
  | 'Medium'
  | 'Large'
  | 'Huge'
  | 'Gargantuan';

export type CreatureType =
  | 'Aberration'
  | 'Beast'
  | 'Celestial'
  | 'Construct'
  | 'Dragon'
  | 'Elemental'
  | 'Fey'
  | 'Fiend'
  | 'Giant'
  | 'Humanoid'
  | 'Monstrosity'
  | 'Ooze'
  | 'Plant'
  | 'Undead';

export interface MonsterCodexEntry {
  id: string;
  name: string;
  system: GameSystem;
  sourceBook: string;
  crOrLevel: string;
  crSort: number;
  creatureType: CreatureType;
  size: MonsterSize;
  sizeSquares: number;
  ac: number;
  hpMax: number;
  initMod: number;
  speed: string;
  color: string;
  summary: string;
  actionsSummary: string;
  tags: string[];
}

export interface StagedMonsterEntry {
  monsterId: string;
  name: string;
  system: GameSystem;
  sourceBook: string;
  crOrLevel: string;
  creatureType: CreatureType | string;
  entryKind?: 'creature' | 'npc';
  npcRole?: NpcRoleCategory;
  size: MonsterSize;
  sizeSquares: number;
  ac: number;
  hpMax: number;
  initMod: number;
  speed: string;
  color: string;
  summary: string;
  actionsSummary: string;
  quantity: number;
}

export type NpcRoleCategory =
  | 'Guard & Soldier'
  | 'Criminal & Outlaw'
  | 'Spellcaster'
  | 'Clergy & Cult'
  | 'Noble & Civilian'
  | 'Mercenary & Warrior'
  | 'Guild & Adventurer';

export interface NpcCodexEntry {
  id: string;
  name: string;
  system: GameSystem;
  sourceBook: string;
  crOrLevel: string;
  crSort: number;
  role: NpcRoleCategory;
  disposition: 'Friendly' | 'Neutral' | 'Hostile';
  size: MonsterSize;
  sizeSquares: number;
  ac: number;
  hpMax: number;
  initMod: number;
  speed: string | number;
  color: string;
  summary: string;
  actionsSummary: string;
  tags: string[];
}

export type MapBackgroundFit = 'stretch' | 'contain' | 'cover';

export interface CustomMapGrid {
  id: string;
  label: string;
  x: number; // left origin in primary-grid square units
  y: number; // top origin in primary-grid square units
  cols: number; // columns in this custom grid (2..36)
  rows: number; // rows in this custom grid (2..30)
  cellScale: number; // square size relative to primary grid (0.5..2.5, default 1)
  color: string; // hex color for custom grid lines
  opacity?: number; // 0.2..1, default 0.8
  visible?: boolean; // default true
}

export interface TacticalMap {
  id: string;
  ownerUid?: string;
  name: string;
  description: string;
  gridCols: number;
  gridRows: number;
  terrain: Record<string, TerrainType>;
  fog?: Record<string, boolean>;
  campaignId?: string;
  visibleToPlayers?: boolean;
  stagedMonsters?: StagedMonsterEntry[];
  backgroundImageUrl?: string;
  backgroundFileName?: string;
  backgroundFileType?: 'image' | 'pdf';
  backgroundOpacity?: number;
  backgroundFit?: MapBackgroundFit;
  backgroundOffsetX?: number;
  backgroundOffsetY?: number;
  backgroundScale?: number;
  customGrids?: CustomMapGrid[];
  updatedAt?: string;
}

export interface MapToken {
  id: string;
  characterId?: string;
  name: string;
  kind: 'pc' | 'npc' | 'hazard';
  system: GameSystem;
  x: number;
  y: number;
  sizeSquares: number;
  color: string;
  hpCurrent: number;
  hpMax: number;
  ac: number;
  initiative: number;
  initMod: number;
  actionsRemaining: number;
  maxActions: number;
  bonusActionUsed?: boolean;
  reactionUsed?: boolean;
  conditions: ConditionState[];
  portraitUrl?: string;
  ownerName?: string;
  ownerUid?: string;
}

export interface AoETemplate {
  id: string;
  shape: 'sphere' | 'cone' | 'line' | 'cube';
  originX: number;
  originY: number;
  targetX: number;
  targetY: number;
  sizeFt: number;
  label: string;
  color: string;
}

export interface CombatRollEvent {
  id: string;
  timestamp: string;
  actorName: string;
  actorUid?: string;
  serverVerified?: boolean;
  system: GameSystem;
  label: string;
  formula: string;
  rolls: number[];
  total: number;
  outcome?: string;
  details?: string;
}

export interface ConnectedRoomUser {
  id: string;
  uid?: string;
  name: string;
  role: 'GM' | 'Player';
  color: string;
  characterId?: string;
  status?: 'online' | 'reconnecting';
}

export interface CombatRoomState {
  roomId: string;
  ownerUid?: string;
  campaignId?: string;
  stateVersion?: number;
  name: string;
  activeMapId?: string;
  playersCanViewMap?: boolean;
  system: GameSystem;
  gridCols: number;
  gridRows: number;
  round: number;
  activeTurnIndex: number;
  tokens: MapToken[];
  terrain: Record<string, TerrainType>;
  fog: Record<string, boolean>;
  aoeTemplates: AoETemplate[];
  backgroundImageUrl?: string;
  backgroundFileName?: string;
  backgroundFileType?: 'image' | 'pdf';
  backgroundOpacity?: number;
  backgroundFit?: MapBackgroundFit;
  backgroundOffsetX?: number;
  backgroundOffsetY?: number;
  backgroundScale?: number;
  customGrids?: CustomMapGrid[];
  rollLog: CombatRollEvent[];
  connectedUsers: ConnectedRoomUser[];
  onDeckMonsters?: StagedMonsterEntry[];
}

export type CompendiumCategory =
  | 'Spells'
  | 'Classes'
  | 'Species & Ancestries'
  | 'Backgrounds'
  | 'Feats & Masteries'
  | 'Monsters'
  | 'Conditions'
  | 'Core Rules'
  | 'Equipment';

export interface CompendiumEntry {
  id: string;
  title: string;
  system: GameSystem;
  category: CompendiumCategory;
  sourceBook: string;
  bookId?: string;
  levelOrCr?: string;
  summary: string;
  mechanics: string[];
  tags: string[];
  spellTemplate?: Omit<SpellEntry, 'id'>;
  monsterTemplate?: {
    name: string;
    hpMax: number;
    ac: number;
    initMod: number;
    sizeSquares: number;
    color: string;
  };
}

export interface EditionComparisonItem {
  id: string;
  topic: string;
  category: string;
  editions: Record<
    GameSystem,
    {
      title: string;
      ruleSummary: string;
      keyFormula: string;
    }
  >;
}

export type HomebrewCategory =
  | 'Weapon'
  | 'Armor'
  | 'Magic Weapon'
  | 'Magic Armor'
  | 'Spell'
  | 'Feat'
  | 'Class'
  | 'Subclass';

export interface HomebrewEntry {
  id: string;
  title: string;
  system: GameSystem;
  category: HomebrewCategory;
  author: string;
  authorUid?: string;
  levelOrCr: string;
  summary: string;
  mechanicsText: string;
  damageDice?: string;
  saveOrAc?: string;
  itemProperties?: Record<string, string>;
  upvotes: number;
  upvotedBy?: string[];
  createdAt: string;
}

export type CampaignSourceType = 'module' | 'homebrew';

export interface CampaignModuleBook {
  volumeNumber: number;
  title: string;
  levelRange: string;
  summary: string;
  keyLocations?: string[];
  completed?: boolean;
}

export type MapFolioLayoutPreset =
  | 'dungeon-vault'
  | 'city-street'
  | 'fortress-keep'
  | 'wilderness-camp'
  | 'cavern-lair'
  | 'sanctum-temple'
  | 'ship-deck'
  | 'dungeon'
  | 'crypt'
  | 'keep'
  | 'temple'
  | 'cavern'
  | 'ship'
  | 'urban'
  | 'arena'
  | 'wilderness';

export interface CampaignMapFolioMap {
  id?: string;
  name: string;
  theme?: string;
  gridCols: number;
  gridRows: number;
  description: string;
  layoutPreset: MapFolioLayoutPreset;
}

export interface CampaignMapFolio {
  id: string;
  title: string;
  publisher?: string;
  description: string;
  maps: CampaignMapFolioMap[];
}

export interface CampaignModuleEntry {
  id: string;
  title: string;
  publisher: string;
  setting: string;
  levelRange: string;
  supportedSystems: GameSystem[];
  summary: string;
  tags: string[];
  year?: number;
  books?: CampaignModuleBook[];
  mapFolios?: CampaignMapFolio[];
}

export interface CampaignPlayer {
  id: string;
  userId?: string;
  playerName: string;
  characterId?: string;
  characterName?: string;
  joinedAt: string;
}

export type ExperienceProgression =
  | 'standard'
  | 'slow'
  | 'medium'
  | 'fast'
  | 'milestone';

export interface Campaign {
  id: string;
  name: string;
  system: GameSystem;
  dmUid?: string;
  dmName: string;
  description: string;
  inviteCode: string;
  roomId: string;
  status: 'Active' | 'Preparing' | 'Paused';
  experienceProgression?: ExperienceProgression;
  campaignType?: CampaignSourceType;
  moduleId?: string;
  moduleTitle?: string;
  modulePublisher?: string;
  moduleLevelRange?: string;
  moduleSupportedSystems?: GameSystem[];
  moduleBooks?: CampaignModuleBook[];
  moduleMapFolios?: CampaignMapFolio[];
  players: CampaignPlayer[];
  onDeckMonsters?: StagedMonsterEntry[];
  createdAt: string;
}
