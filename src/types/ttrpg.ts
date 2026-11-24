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
  equipped?: boolean;
  summary?: string;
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
  equippedArmorId?: string;
  equippedShield?: boolean;
  selectedSpellNames: string[];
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
  name: string;
  system: GameSystem;
  ancestry: string;
  className: string;
  subclassName?: string;
  classLevels?: CharacterClassLevel[];
  feats?: string[];
  level: number;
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

export interface MapToken {
  id: string;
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
  system: GameSystem;
  label: string;
  formula: string;
  rolls: number[];
  total: number;
  outcome?: string;
  details?: string;
}

export interface CombatRoomState {
  roomId: string;
  name: string;
  system: GameSystem;
  gridCols: number;
  gridRows: number;
  round: number;
  activeTurnIndex: number;
  tokens: MapToken[];
  terrain: Record<string, TerrainType>;
  fog: Record<string, boolean>;
  aoeTemplates: AoETemplate[];
  rollLog: CombatRollEvent[];
  connectedUsers: { id: string; name: string; role: 'GM' | 'Player'; color: string }[];
}

export type CompendiumCategory =
  | 'Spells'
  | 'Classes'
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
  levelOrCr: string;
  summary: string;
  mechanicsText: string;
  damageDice?: string;
  saveOrAc?: string;
  upvotes: number;
  createdAt: string;
}

export interface CampaignPlayer {
  id: string;
  playerName: string;
  characterId?: string;
  characterName?: string;
  joinedAt: string;
}

export interface Campaign {
  id: string;
  name: string;
  system: GameSystem;
  dmName: string;
  description: string;
  inviteCode: string;
  roomId: string;
  status: 'Active' | 'Preparing' | 'Paused';
  players: CampaignPlayer[];
  createdAt: string;
}
