import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCharacterFromWizard,
  createInitialBuilderDraft,
  getPointBuyCost,
  getTotalPointBuySpent,
  hydrateDraftFromCharacter,
  roll4d6RerollOnesDropLowest,
  type CharacterWizardDraft,
} from './characterBuilder';
import { calculateArmorClass, calculateSkillBonus } from './rulesMath';

test('4d6 reroll 1s and drop lowest produces valid totals and rerolls all 1s', () => {
  // Deterministic sequence per die: die0=1 (rerolled immediately to 6), die1=4, die2=2, die3=5 -> drop 2 -> total 15
  const seq = [0.0, 0.99, 0.55, 0.2, 0.7];
  let idx = 0;
  const mockRng = () => {
    const v = seq[idx % seq.length];
    idx++;
    return v;
  };

  const rolled = roll4d6RerollOnesDropLowest(mockRng, 'test-set');
  assert.deepEqual(rolled.initialDice, [1, 4, 2, 5]);
  assert.deepEqual(rolled.rerolledIndices, [0]);
  assert.deepEqual(rolled.finalDice, [6, 4, 2, 5]);
  assert.equal(rolled.droppedIndex, 2);
  assert.equal(rolled.total, 15);
  assert.ok(rolled.finalDice.every((d) => d >= 2 && d <= 6));
});

test('Point Buy cost calculation matches 5e and PF1e tables', () => {
  assert.equal(getPointBuyCost(8, '5e-2024'), 0);
  assert.equal(getPointBuyCost(15, '5e-2024'), 9);
  assert.equal(
    getTotalPointBuySpent(
      { str: 15, dex: 14, con: 13, int: 12, wis: 10, cha: 8 },
      '5e-2024'
    ),
    27
  );

  assert.equal(getPointBuyCost(7, 'pf1e'), -4);
  assert.equal(getPointBuyCost(18, 'pf1e'), 17);
});

test('buildCharacterFromWizard auto-populates Level 1 D&D 5.5 (2024) Paladin with Origin Feat & Masteries', () => {
  const draft: CharacterWizardDraft = {
    system: '5e-2024',
    name: 'Aldric Stormshield',
    age: '26',
    height: '6 ft 1 in',
    weight: '205 lbs',
    alignment: 'Lawful Good',
    backgroundId: 'bg-5e24-soldier',
    deity: '',
    homeland: '',
    favoredClassBonus: 'hp',
    raceId: '5e24-elf',
    classId: '5e24-paladin',
    level: 1,
    abilityMethod: 'standard-array',
    baseAbilities: { str: 15, dex: 10, con: 14, int: 8, wis: 12, cha: 13 },
    bgPrimaryAbility: 'str',
    bgSecondaryAbility: 'con',
  };

  const char = buildCharacterFromWizard(draft);
  // 15 + 2 (bg) = 17 STR; 14 + 1 (bg) = 15 CON (+2 mod)
  assert.equal(char.abilities.str, 17);
  assert.equal(char.abilities.con, 15);
  // Paladin Lvl 1 HP: d10 (10) + CON (+2) = 12
  assert.equal(char.hp.max, 12);
  // Chain Mail (16) + Shield (2) = 18 AC
  assert.equal(calculateArmorClass(char).standard, 18);
  assert.equal(char.weapons[0].mastery, 'Sap');
  assert.equal(char.spellSlots[0].max, 2);
  assert.equal(char.biographical?.originFeat, 'Savage Attacker');
});

test('buildCharacterFromWizard auto-populates Level 1 PF1e Magus and PF2e Cleric accurately', () => {
  const pf1Draft: CharacterWizardDraft = {
    system: 'pf1e',
    name: 'Korgan Runehammer',
    age: '68',
    height: '4 ft 5 in',
    weight: '185 lbs',
    alignment: 'Neutral Good',
    backgroundId: '',
    deity: 'Torag',
    homeland: 'Five Kings Mountains',
    favoredClassBonus: 'hp',
    raceId: 'pf1e-dwarf',
    classId: 'pf1e-magus',
    level: 1,
    abilityMethod: 'point-buy',
    baseAbilities: { str: 14, dex: 12, con: 14, int: 16, wis: 10, cha: 10 },
  };
  const pf1Char = buildCharacterFromWizard(pf1Draft);
  // Dwarf +2 CON -> 16 (+3), +2 WIS, -2 CHA; Magus d8 + 3 CON + 1 FCB = 12 HP
  assert.equal(pf1Char.abilities.con, 16);
  assert.equal(pf1Char.hp.max, 12);
  assert.equal(pf1Char.bab, 0); // 3/4 BAB at lvl 1
  assert.equal(pf1Char.saves[0].baseSave, 2); // Good Fort
  // Spellcraft: 1 rank + 3 class skill + 3 INT = +7
  const spellcraft = pf1Char.skills.find((s) => s.id === 'spellcraft');
  assert.ok(spellcraft, 'PF1e Magus should have Spellcraft');
  assert.equal(calculateSkillBonus(pf1Char, spellcraft), 7);

  const pf2Draft: CharacterWizardDraft = {
    system: 'pf2e',
    name: 'Sera Dawnlight',
    age: '24',
    height: '5 ft 7 in',
    weight: '140 lbs',
    alignment: 'Neutral Good',
    backgroundId: 'bg-pf2e-acolyte',
    deity: 'Sarenrae',
    homeland: 'Absalom',
    favoredClassBonus: 'hp',
    raceId: 'pf2e-human',
    classId: 'pf2e-cleric',
    level: 1,
    abilityMethod: 'standard-array',
    baseAbilities: { str: 10, dex: 12, con: 14, int: 10, wis: 14, cha: 12 },
  };
  const pf2Char = buildCharacterFromWizard(pf2Draft);
  // WIS: 14 + 2 (bg) + 2 (Cleric key ability) = 18 (+4)
  assert.equal(pf2Char.abilities.wis, 18);
  // HP: Human (8) + Cleric (8) + CON (+2) = 18 HP
  assert.equal(pf2Char.hp.max, 18);
  assert.equal(pf2Char.focusPoints?.max, 1);
  assert.ok(pf2Char.spells.length >= 2);
});

test('D&D Beyond builder supports Subclass unlock, Rolled HP per level, Starting Gold shop, and Edit/Level Up hydration', () => {
  const draft: CharacterWizardDraft = {
    system: '5e-2024',
    name: 'Lyra Silverbow',
    age: '22',
    height: '5 ft 6 in',
    weight: '132 lbs',
    alignment: 'Chaotic Good',
    backgroundId: 'bg-5e24-criminal',
    deity: '',
    homeland: '',
    favoredClassBonus: 'hp',
    raceId: '5e24-elf',
    classId: '5e24-rogue',
    subclassId: 'sub-5e24-soulknife',
    level: 3,
    abilityMethod: 'standard-array',
    baseAbilities: { str: 8, dex: 15, con: 14, int: 12, wis: 10, cha: 13 },
    bgPrimaryAbility: 'dex',
    bgSecondaryAbility: 'con',
    preferences: {
      hpMode: 'rolled',
      advancement: 'milestone',
      encumbrance: 'standard',
      allowHomebrew: true,
    },
    customHpByLevel: { 2: 7, 3: 6 },
    selectedSkillIds: ['stealth', 'perception', 'acrobatics'],
    expertiseSkillIds: ['stealth', 'perception'],
    selectedLanguages: ['Common', 'Elvish', 'Sylvan'],
    equipmentMode: 'gold',
    startingGoldBudget: 110,
    purchasedItemIds: ['eq-studded', 'eq-rapier', 'eq-thieves-tools'],
    equippedArmorId: 'eq-studded',
    equippedShield: false,
    selectedSpellNames: ['True Strike (2024)'],
  };

  const built = buildCharacterFromWizard(draft);
  // Subclass unlocks at Lvl 3
  assert.equal(built.subclassName, 'Soulknife (2024)');
  assert.ok(built.features.some((f) => f.name === 'Psychic Blades'));
  // DEX 15 + 2 (bg) = 17 (+3), CON 14 + 1 = 15 (+2)
  // Rolled HP: Lvl1(8+2=10) + Lvl2(7+2=9) + Lvl3(6+2=8) = 27
  assert.equal(built.hp.max, 27);
  // Studded Leather (12) + DEX (+3) = 15 AC
  assert.equal(calculateArmorClass(built).standard, 15);
  // Gold: 110 - (45 + 25 + 25) = 15 gp
  assert.equal(built.goldPieces, 15);
  assert.deepEqual(built.languages, ['Common', 'Elvish', 'Sylvan']);
  assert.equal(built.weapons[0].name, 'Rapier');
  assert.equal(built.weapons[0].mastery, 'Vex');

  // Reopen in Edit / Level Up mode and bump to Level 4
  const hydrated = hydrateDraftFromCharacter(built);
  assert.equal(hydrated.editingCharacterId, built.id);
  assert.equal(hydrated.equipmentMode, 'gold');
  assert.equal(hydrated.subclassId, 'sub-5e24-soulknife');
  const leveledUp = buildCharacterFromWizard(
    { ...hydrated, level: 4, customHpByLevel: { ...hydrated.customHpByLevel, 4: 8 } },
    { previousSheet: built }
  );
  assert.equal(leveledUp.id, built.id);
  assert.equal(leveledUp.level, 4);
  // 27 + (8 + 2 CON) = 37
  assert.equal(leveledUp.hp.max, 37);
});

test('5e & 5.5e Origin Backgrounds cover all official sources with +1/+1/+1 spread, Tough HP, and 2014→2024 compat', () => {
  // 5.5e (2024) Farmer with +1/+1/+1 spread (STR, CON, WIS) & Tough (+2 HP/level)
  const farmerDraft: CharacterWizardDraft = {
    system: '5e-2024',
    name: 'Bram Wheatfield',
    age: '29',
    height: '5 ft 11 in',
    weight: '185 lbs',
    alignment: 'Neutral Good',
    backgroundId: 'bg-5e24-farmer',
    deity: '',
    homeland: '',
    favoredClassBonus: 'hp',
    raceId: '5e24-human',
    classId: '5e24-fighter',
    level: 2,
    abilityMethod: 'standard-array',
    baseAbilities: { str: 15, dex: 12, con: 13, int: 8, wis: 14, cha: 10 },
    bgAbilitySpread: '1-1-1',
  };
  const farmer = buildCharacterFromWizard(farmerDraft);
  assert.equal(farmer.abilities.str, 16);
  assert.equal(farmer.abilities.con, 14); // +2 mod
  assert.equal(farmer.abilities.wis, 15);
  assert.equal(farmer.biographical?.originFeat, 'Tough');
  // Fighter Lvl 2 fixed HP: (10+2) + (6+2) + Tough (2*2=4) = 24
  assert.equal(farmer.hp.max, 24);
  assert.ok(farmer.skills.some((s) => s.id === 'animal-handling' && s.rank === 'trained'));
  assert.ok(farmer.skills.some((s) => s.id === 'nature' && s.rank === 'trained'));

  // 5.5e (2024) Forgotten Realms: Heroes of Faerun (Harper) & Eberron: Forge of the Artificer (Cannith Heir)
  const harper = buildCharacterFromWizard({
    ...farmerDraft,
    backgroundId: 'bg-5e24-frhof-harper',
    bgAbilitySpread: '2-1',
    bgPrimaryAbility: 'cha',
    bgSecondaryAbility: 'dex',
  });
  assert.equal(harper.biographical?.originFeat, 'Harper Agent');
  assert.equal(harper.abilities.cha, 12);
  assert.equal(harper.abilities.dex, 13);

  const cannith = buildCharacterFromWizard({
    ...farmerDraft,
    backgroundId: 'bg-5e24-efota-cannith-heir',
    bgAbilitySpread: '2-1',
    bgPrimaryAbility: 'int',
    bgSecondaryAbility: 'str',
  });
  assert.equal(cannith.biographical?.originFeat, 'Mark of Making');

  // 2014 -> 2024 Backward-Compatibility (Folk Hero converted to 2024 with Lucky Origin Feat)
  const compatHero = buildCharacterFromWizard({
    ...farmerDraft,
    backgroundId: 'bg-5e24-compat-folk-hero',
    bgAbilitySpread: '2-1',
    bgPrimaryAbility: 'str',
    bgSecondaryAbility: 'con',
    customOriginFeat: 'Lucky',
  });
  assert.equal(compatHero.biographical?.originFeat, 'Lucky');
  assert.equal(compatHero.abilities.str, 17);
  assert.equal(compatHero.abilities.con, 14);
});

test('Level-1 class skill caps and Expertise caps are strictly enforced across all 4 editions', async () => {
  const { computeLevel1SkillCap } = await import('./characterBuilder');

  // 1. D&D 5e (2014) Fighter: max 2 class skills + 2 background skills (Soldier: Athletics, Intimidation)
  const fighter14Cap = computeLevel1SkillCap({
    system: '5e-2014',
    classId: '5e14-fighter',
    raceId: '5e14-human',
    backgroundId: 'bg-5e14-soldier',
    intScore: 10,
  });
  assert.equal(fighter14Cap.maxClassSkillPicks, 2);
  assert.equal(fighter14Cap.maxExpertise, 0);

  const fighter14 = buildCharacterFromWizard({
    system: '5e-2014',
    name: 'Garrick Ironwall',
    age: '28',
    height: '6 ft 0 in',
    weight: '195 lbs',
    alignment: 'Lawful Neutral',
    backgroundId: 'bg-5e14-soldier',
    deity: '',
    homeland: '',
    favoredClassBonus: 'hp',
    raceId: '5e14-human',
    classId: '5e14-fighter',
    level: 1,
    abilityMethod: 'standard-array',
    baseAbilities: { str: 15, dex: 14, con: 13, int: 10, wis: 12, cha: 8 },
    // Attempt to select 6 class skills + 2 expertise -> must clamp to 2 class skills (+2 bg = 4 total) & 0 expertise
    selectedSkillIds: [
      'perception',
      'survival',
      'acrobatics',
      'history',
      'insight',
      'animal-handling',
    ],
    expertiseSkillIds: ['athletics', 'perception'],
  });
  const fighterTrainedIds = fighter14.skills
    .filter((s) => s.rank !== 'untrained')
    .map((s) => s.id);
  assert.equal(fighterTrainedIds.length, 4); // 2 Soldier bg + 2 Fighter picks
  assert.ok(fighterTrainedIds.includes('athletics'));
  assert.ok(fighterTrainedIds.includes('intimidation'));
  assert.ok(fighterTrainedIds.includes('perception'));
  assert.ok(fighterTrainedIds.includes('survival'));
  assert.equal(
    fighter14.skills.filter((s) => s.rank === 'expert').length,
    0
  );

  // 2. D&D 5.5e (2024) Rogue: 4 class skill picks & 2 Expertise picks
  const rogue24Cap = computeLevel1SkillCap({
    system: '5e-2024',
    classId: '5e24-rogue',
    raceId: '5e24-human',
    backgroundId: 'bg-5e24-criminal',
    intScore: 12,
  });
  assert.equal(rogue24Cap.maxClassSkillPicks, 4);
  assert.equal(rogue24Cap.maxExpertise, 2);

  // 3. Pathfinder 1e Fighter (Human + FCB 'skill' + INT 14 (+2)) => 2 base + 2 INT + 1 Human + 1 FCB = 6 ranks
  const pf1CapHigh = computeLevel1SkillCap({
    system: 'pf1e',
    classId: 'pf1e-fighter',
    raceId: 'pf1e-human',
    intScore: 14,
    favoredClassBonus: 'skill',
  });
  assert.equal(pf1CapHigh.maxClassSkillPicks, 6);

  // PF1e Dwarf Fighter with INT 8 (-1) and FCB 'hp' => max(1, 2 - 1) = 1 rank
  const pf1CapLow = computeLevel1SkillCap({
    system: 'pf1e',
    classId: 'pf1e-fighter',
    raceId: 'pf1e-dwarf',
    intScore: 8,
    favoredClassBonus: 'hp',
  });
  assert.equal(pf1CapLow.maxClassSkillPicks, 1);

  // 4. Pathfinder 2e Wizard with INT 18 (+4) => 2 base + 4 INT = 6 selectable trained skills (Arcana & Perception locked auto)
  const pf2WizCap = computeLevel1SkillCap({
    system: 'pf2e',
    classId: 'pf2e-wizard',
    raceId: 'pf2e-elf',
    backgroundId: 'bg-pf2e-scholar',
    intScore: 18,
  });
  assert.equal(pf2WizCap.maxClassSkillPicks, 6);
  assert.ok(pf2WizCap.autoClassSkillIds.includes('arcana'));
  assert.ok(pf2WizCap.autoClassSkillIds.includes('perception'));
});

test('Intelligence-based language caps respond dynamically across all 4 editions and trim excess optional languages when INT drops', async () => {
  const { computeLanguageCap, enforceLanguageCap } = await import(
    './characterBuilder'
  );

  // PF1e Human: Common (1) + max(0, INT mod)
  const pf1Int10 = computeLanguageCap({
    system: 'pf1e',
    intScore: 10,
    raceId: 'pf1e-human',
  });
  assert.equal(pf1Int10.totalMaxLanguages, 1);

  const pf1Int14 = computeLanguageCap({
    system: 'pf1e',
    intScore: 14,
    raceId: 'pf1e-human',
  });
  assert.equal(pf1Int14.totalMaxLanguages, 3);

  // Dropping INT from 14 back to 10 trims Draconic & Elven while keeping fixed Common
  assert.deepEqual(
    enforceLanguageCap(
      ['Common', 'Draconic', 'Elven'],
      pf1Int10.fixedLanguages,
      pf1Int10.totalMaxLanguages
    ),
    ['Common']
  );

  // PF2e Elf: Common + Elven (2) + max(0, INT mod)
  const pf2Int16 = computeLanguageCap({
    system: 'pf2e',
    intScore: 16,
    raceId: 'pf2e-elf',
  });
  assert.equal(pf2Int16.totalMaxLanguages, 5);
  const pf2Int8 = computeLanguageCap({
    system: 'pf2e',
    intScore: 8,
    raceId: 'pf2e-elf',
  });
  assert.equal(pf2Int8.totalMaxLanguages, 2); // negative INT never removes ancestry languages

  // 5e (2014) High Elf (Common, Elvish + 1 Extra) + Sage (2 Bg) + INT 14 (+2) = 7 max
  const dnd14Cap = computeLanguageCap({
    system: '5e-2014',
    intScore: 14,
    raceId: '5e14-high-elf',
    backgroundId: 'bg-5e14-sage',
  });
  assert.equal(dnd14Cap.totalMaxLanguages, 7);

  // 5.5e (2024) Human: 3 Base (Common + 2 Standard) + INT mod
  const dnd24Int10 = computeLanguageCap({
    system: '5e-2024',
    intScore: 10,
    raceId: '5e24-human',
  });
  assert.equal(dnd24Int10.totalMaxLanguages, 3);

  const dnd24Int16 = computeLanguageCap({
    system: '5e-2024',
    intScore: 16,
    raceId: '5e24-human',
  });
  assert.equal(dnd24Int16.totalMaxLanguages, 6);

  // buildCharacterFromWizard enforces language cap if too many languages are passed
  const built = buildCharacterFromWizard({
    system: '5e-2024',
    name: 'Talia Lexicon',
    age: '23',
    height: '5 ft 6 in',
    weight: '130 lbs',
    alignment: 'Neutral Good',
    backgroundId: 'bg-5e24-sage',
    deity: '',
    homeland: '',
    favoredClassBonus: 'hp',
    raceId: '5e24-human',
    classId: '5e24-wizard',
    level: 1,
    abilityMethod: 'manual',
    baseAbilities: { str: 8, dex: 12, con: 12, int: 10, wis: 10, cha: 10 },
    bgPrimaryAbility: 'wis',
    bgSecondaryAbility: 'con',
    selectedLanguages: [
      'Common',
      'Elvish',
      'Draconic',
      'Infernal',
      'Celestial',
      'Sylvan',
    ],
  });
  // INT 10 (+0) => 5.5e cap is 3
  assert.deepEqual(built.languages, ['Common', 'Elvish', 'Draconic']);
});

test('All official classes & non-core subclasses (Oaths, Barbarian Paths, EFotA Artificer, PF2e expansions) build and index accurately', async () => {
  const { CLASS_OPTIONS, SUBCLASS_OPTIONS } = await import(
    '../data/characterBuilderData'
  );
  const { COMPENDIUM_ENTRIES, OFFICIAL_RULEBOOKS } = await import(
    '../data/compendiumData'
  );

  // Roster breadth across all 4 editions
  assert.equal(CLASS_OPTIONS.filter((c) => c.system === '5e-2014').length, 13);
  assert.equal(CLASS_OPTIONS.filter((c) => c.system === '5e-2024').length, 13);
  assert.ok(CLASS_OPTIONS.filter((c) => c.system === 'pf1e').length >= 7);
  assert.ok(CLASS_OPTIONS.filter((c) => c.system === 'pf2e').length >= 7);
  assert.ok(SUBCLASS_OPTIONS.length >= 250);

  // 1. D&D 5e (2014) Barbarian — Path of the Giant (Bigby Presents: Glory of the Giants)
  const giantBarb = buildCharacterFromWizard({
    system: '5e-2014',
    name: 'Torvald Stonehurler',
    age: '31',
    height: '7 ft 2 in',
    weight: '290 lbs',
    alignment: 'Chaotic Good',
    backgroundId: 'bg-5e14-bgg-giant-foundling',
    deity: '',
    homeland: '',
    favoredClassBonus: 'hp',
    raceId: '5e14-human',
    classId: '5e14-barbarian',
    subclassId: 'sub-5e14-giant',
    level: 3,
    abilityMethod: 'standard-array',
    baseAbilities: { str: 15, dex: 13, con: 14, int: 8, wis: 12, cha: 10 },
  });
  assert.equal(giantBarb.subclassName, 'Path of the Giant');
  assert.ok(giantBarb.features.some((f) => f.name === 'Giant’s Havoc'));
  // d12 hit die, CON 14+1(Human)=15 (+2): Lvl1 (12+2) + Lvl2 (7+2) + Lvl3 (7+2) = 32
  assert.equal(giantBarb.hp.max, 32);

  // 2. D&D 5e (2014) Paladin — Oath of Conquest (Xanathar's Guide to Everything)
  const conquestPaladin = buildCharacterFromWizard({
    system: '5e-2014',
    name: 'Mordecai Ironcrown',
    age: '35',
    height: '6 ft 3 in',
    weight: '220 lbs',
    alignment: 'Lawful Evil',
    backgroundId: 'bg-5e14-soldier',
    deity: '',
    homeland: '',
    favoredClassBonus: 'hp',
    raceId: '5e14-human',
    classId: '5e14-paladin',
    subclassId: 'sub-5e14-conquest',
    level: 3,
    abilityMethod: 'standard-array',
    baseAbilities: { str: 15, dex: 10, con: 14, int: 8, wis: 12, cha: 13 },
  });
  assert.equal(conquestPaladin.subclassName, 'Oath of Conquest');
  assert.ok(
    conquestPaladin.features.some((f) => f.name.includes('Conquering Presence'))
  );

  // 3. D&D 5.5e (2024) Paladin — Oath of the Noble Genies (Forgotten Realms: Heroes of Faerun)
  const geniePaladin = buildCharacterFromWizard({
    system: '5e-2024',
    name: 'Zara al-Calim',
    age: '27',
    height: '5 ft 9 in',
    weight: '150 lbs',
    alignment: 'Neutral Good',
    backgroundId: 'bg-5e24-frhof-genie-touched',
    deity: '',
    homeland: '',
    favoredClassBonus: 'hp',
    raceId: '5e24-human',
    classId: '5e24-paladin',
    subclassId: 'sub-5e24-noble-genies',
    level: 3,
    abilityMethod: 'standard-array',
    baseAbilities: { str: 15, dex: 10, con: 14, int: 8, wis: 12, cha: 13 },
    bgPrimaryAbility: 'cha',
    bgSecondaryAbility: 'str',
  });
  assert.equal(geniePaladin.subclassName, 'Oath of the Noble Genies');
  assert.ok(
    geniePaladin.features.some((f) => f.name.includes('Elemental Smite'))
  );

  // 4. D&D 5.5e (2024) Backward-Compat Barbarian (Path of the Giant via 2014→2024 Compat) & EFotA Artificer (Cartographer)
  const compatGiant = buildCharacterFromWizard({
    system: '5e-2024',
    name: 'Brynja Skycleaver',
    age: '26',
    height: '6 ft 8 in',
    weight: '245 lbs',
    alignment: 'Chaotic Good',
    backgroundId: 'bg-5e24-soldier',
    deity: '',
    homeland: '',
    favoredClassBonus: 'hp',
    raceId: '5e24-human',
    classId: '5e24-barbarian',
    subclassId: 'sub-5e24-compat-giant',
    level: 3,
    abilityMethod: 'standard-array',
    baseAbilities: { str: 15, dex: 13, con: 14, int: 8, wis: 12, cha: 10 },
    bgPrimaryAbility: 'str',
    bgSecondaryAbility: 'con',
  });
  assert.ok(compatGiant.subclassName?.includes('Path of the Giant'));

  const cartographer = buildCharacterFromWizard({
    system: '5e-2024',
    name: 'Orin Chartwright',
    age: '30',
    height: '5 ft 8 in',
    weight: '155 lbs',
    alignment: 'Neutral Good',
    backgroundId: 'bg-5e24-efota-cannith-heir',
    deity: '',
    homeland: '',
    favoredClassBonus: 'hp',
    raceId: '5e24-human',
    classId: '5e24-artificer',
    subclassId: 'sub-5e24-cartographer',
    level: 3,
    abilityMethod: 'standard-array',
    baseAbilities: { str: 8, dex: 14, con: 13, int: 15, wis: 12, cha: 10 },
    bgPrimaryAbility: 'int',
    bgSecondaryAbility: 'con',
  });
  assert.equal(cartographer.subclassName, 'Cartographer (2024)');
  assert.ok(
    cartographer.features.some((f) => f.name.includes('Adventurer’s Atlas'))
  );

  // 5. Pathfinder 2e Remaster Player Core 2: Barbarian (Dragon Instinct) & Champion (Justice Cause)
  const pf2Barb = buildCharacterFromWizard({
    system: 'pf2e',
    name: 'Ragna Wyrmfury',
    age: '25',
    height: '6 ft 0 in',
    weight: '190 lbs',
    alignment: 'Chaotic Good',
    backgroundId: 'bg-pf2e-warrior',
    deity: 'Gorum',
    homeland: 'Irrisen',
    favoredClassBonus: 'hp',
    raceId: 'pf2e-human',
    classId: 'pf2e-barbarian',
    subclassId: 'sub-pf2e-dragon-instinct',
    level: 1,
    abilityMethod: 'standard-array',
    baseAbilities: { str: 14, dex: 12, con: 14, int: 10, wis: 10, cha: 12 },
  });
  assert.equal(pf2Barb.subclassName, 'Dragon Instinct');
  assert.ok(pf2Barb.features.some((f) => f.name === 'Draconic Rage'));

  // 6. Compendium & Official Rulebooks index all newly added classes & subclasses
  assert.ok(
    COMPENDIUM_ENTRIES.some(
      (e) => e.id === 'comp-sub-5e14-conquest' && e.category === 'Classes'
    )
  );
  assert.ok(
    COMPENDIUM_ENTRIES.some(
      (e) => e.id === 'comp-sub-5e24-noble-genies' && e.bookId === 'rb-55e-frhof'
    )
  );
  const xgteBook = OFFICIAL_RULEBOOKS.find((b) => b.id === 'rb-5e14-xgte')!;
  assert.ok(xgteBook.entryCount >= 30);
});

test('All official races/species/ancestries exist across all 4 editions with unique IDs and accurate mechanics', async () => {
  const { RACE_OPTIONS } = await import('../data/characterBuilderData');
  const ids = new Set(RACE_OPTIONS.map((r) => r.id));
  assert.equal(ids.size, RACE_OPTIONS.length, 'Every race/species ID must be unique');

  const count5e14 = RACE_OPTIONS.filter((r) => r.system === '5e-2014').length;
  const count5e24 = RACE_OPTIONS.filter((r) => r.system === '5e-2024').length;
  const countPf1e = RACE_OPTIONS.filter((r) => r.system === 'pf1e').length;
  const countPf2e = RACE_OPTIONS.filter((r) => r.system === 'pf2e').length;

  assert.ok(count5e14 >= 50, `Expected >=50 5e-2014 races, got ${count5e14}`);
  assert.ok(count5e24 >= 50, `Expected >=50 5e-2024 species, got ${count5e24}`);
  assert.ok(countPf1e >= 45, `Expected >=45 PF1e races, got ${countPf1e}`);
  assert.ok(countPf2e >= 40, `Expected >=40 PF2e ancestries, got ${countPf2e}`);

  // 5e-2024 Goliath
  const goliathDraft = createInitialBuilderDraft('5e-2024');
  goliathDraft.name = 'Thokk Frostpeak';
  goliathDraft.raceId = '5e24-goliath';
  const goliath = buildCharacterFromWizard(goliathDraft);
  assert.equal(goliath.ancestry, 'Goliath (2024)');
  assert.equal(goliath.speed, 35);

  // PF1e Half-Elf flexible +2 racial bonus
  const halfElfDraft = createInitialBuilderDraft('pf1e');
  halfElfDraft.name = 'Aeloria';
  halfElfDraft.raceId = 'pf1e-half-elf';
  halfElfDraft.humanBonusAbility = 'cha';
  halfElfDraft.baseAbilities = { str: 10, dex: 12, con: 12, int: 10, wis: 10, cha: 14 };
  const halfElf = buildCharacterFromWizard(halfElfDraft);
  assert.equal(halfElf.abilities.cha, 16);

  // PF2e Leshy
  const leshyDraft = createInitialBuilderDraft('pf2e');
  leshyDraft.name = 'Bramble';
  leshyDraft.raceId = 'pf2e-leshy';
  const leshy = buildCharacterFromWizard(leshyDraft);
  assert.equal(leshy.ancestry, 'Leshy (PF2e)');
  assert.equal(leshy.biographical?.size, 'Small');
});

test('Edited character creation items persist through buildCharacterFromWizard and hydrateDraftFromCharacter', async () => {
  const { hydrateDraftFromCharacter } = await import('./characterBuilder');
  const draft = createInitialBuilderDraft('5e-2024');
  draft.name = 'Kaelen Edited';
  draft.classId = '5e24-fighter';
  draft.customGoldPieces = 75;
  draft.customInventory = [
    {
      id: 'edit-plate',
      name: 'Runed Plate Armor',
      category: 'armor',
      costGp: 1500,
      quantity: 1,
      weightLb: 65,
      equipped: true,
      summary: 'AC 18 Heavy Armor',
      source: 'creation',
      armorStats: {
        baseAc: 18,
        maxDex: 0,
        itemBonus: 6,
        armorCategory: 'heavy',
      },
    },
    {
      id: 'edit-sword',
      name: 'Starlight Greatsword',
      category: 'weapon',
      costGp: 50,
      quantity: 1,
      weightLb: 6,
      equipped: true,
      summary: '2d6+1 radiant · Graze',
      source: 'creation',
      weaponStats: {
        ability: 'str',
        damageDice: '2d6',
        damageType: 'radiant',
        magicBonus: 1,
        mastery: 'Graze',
      },
    },
  ];

  const built = buildCharacterFromWizard(draft);
  assert.equal(built.goldPieces, 75);
  assert.equal(built.armor.baseAc, 18);
  assert.equal(built.weapons[0].name, 'Starlight Greatsword');
  assert.equal(built.weapons[0].magicBonus, 1);

  const rehydrated = hydrateDraftFromCharacter(built);
  assert.equal(rehydrated.customInventory?.length, 2);
  assert.equal(rehydrated.customInventory?.[0].name, 'Runed Plate Armor');
  assert.equal(rehydrated.customGoldPieces, 75);
});



