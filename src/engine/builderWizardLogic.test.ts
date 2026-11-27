import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLASS_OPTIONS,
  RACE_OPTIONS,
  SUBCLASS_OPTIONS,
} from '../data/characterBuilderData.ts';
import {
  computeEditionSkillPreview,
  computeFeatAllocation,
  getEditionSkillCatalog,
  getLevelGatedClassFeatures,
  getVisibleBuilderTabs,
  groupSpellsByLevel,
  isCharacterSpellcaster,
} from './builderWizardLogic.ts';
import {
  buildCharacterFromWizard,
  createInitialBuilderDraft,
  hydrateDraftFromCharacter,
} from './characterBuilder.ts';

test('isCharacterSpellcaster hides Spells tab for non-casters and unlocks for full/half/subclass casters', () => {
  const fighter14 = CLASS_OPTIONS.find((c) => c.id === '5e14-fighter')!;
  const champion14 = SUBCLASS_OPTIONS.find((s) => s.id === 'sub-5e14-champion');
  const eldritchKnight14 = SUBCLASS_OPTIONS.find(
    (s) => s.id === 'sub-5e14-eldritch-knight'
  )!;
  const wizard24 = CLASS_OPTIONS.find((c) => c.id === '5e24-wizard')!;
  const pf1Fighter = CLASS_OPTIONS.find((c) => c.id === 'pf1e-fighter')!;
  const pf1Magus = CLASS_OPTIONS.find((c) => c.id === 'pf1e-magus')!;

  assert.equal(
    isCharacterSpellcaster({ cls: fighter14, subclass: champion14, level: 5 }),
    false
  );
  // Eldritch Knight unlocks at Level 3 — NOT a spellcaster at Level 2!
  assert.equal(
    isCharacterSpellcaster({ cls: fighter14, subclass: eldritchKnight14, level: 2 }),
    false
  );
  assert.equal(
    isCharacterSpellcaster({ cls: fighter14, subclass: eldritchKnight14, level: 3 }),
    true
  );
  // Magic Initiate origin feat unlocks spellcasting
  assert.equal(
    isCharacterSpellcaster({
      cls: fighter14,
      subclass: champion14,
      level: 1,
      resolvedOriginFeat: 'Magic Initiate (Wizard)',
    }),
    true
  );
  assert.equal(isCharacterSpellcaster({ cls: wizard24, level: 1 }), true);
  assert.equal(isCharacterSpellcaster({ cls: pf1Fighter, level: 5 }), false);
  assert.equal(isCharacterSpellcaster({ cls: pf1Magus, level: 1 }), true);
});

test('getEditionSkillCatalog and computeEditionSkillPreview accurately apply PF1e +3 class skill bonus, 5e PB, and PF2e TEML', () => {
  assert.equal(getEditionSkillCatalog('5e-2014').length, 18);
  assert.equal(getEditionSkillCatalog('5e-2024').length, 18);
  assert.ok(getEditionSkillCatalog('pf1e').length >= 35);
  assert.equal(getEditionSkillCatalog('pf2e').length, 18);

  const abilities = { str: 16, dex: 14, con: 14, int: 16, wis: 12, cha: 10 };

  // PF1e trained Class Skill: +3 INT + 1 rank + 3 class skill = +7
  const pf1Class = computeEditionSkillPreview({
    ability: 'int',
    isClassSkill: true,
    isTrained: true,
    isExpert: false,
    abilities,
    level: 1,
    system: 'pf1e',
  });
  assert.equal(pf1Class.classSkillBonus, 3);
  assert.equal(pf1Class.total, 7);

  // PF1e trained NON-class skill: +3 INT + 1 rank + 0 class skill = +4
  const pf1NonClass = computeEditionSkillPreview({
    ability: 'int',
    isClassSkill: false,
    isTrained: true,
    isExpert: false,
    abilities,
    level: 1,
    system: 'pf1e',
  });
  assert.equal(pf1NonClass.classSkillBonus, 0);
  assert.equal(pf1NonClass.total, 4);

  // PF1e UNTRAINED Class Skill: does NOT get +3 until trained
  const pf1Untrained = computeEditionSkillPreview({
    ability: 'int',
    isClassSkill: true,
    isTrained: false,
    isExpert: false,
    abilities,
    level: 1,
    system: 'pf1e',
  });
  assert.equal(pf1Untrained.classSkillBonus, 0);
  assert.equal(pf1Untrained.total, 3);

  // 5e Level 5 Proficient (+3 PB) & Expertise (+6)
  const dnd5eProf = computeEditionSkillPreview({
    ability: 'str',
    isClassSkill: true,
    isTrained: true,
    isExpert: false,
    abilities,
    level: 5,
    system: '5e-2024',
  });
  assert.equal(dnd5eProf.total, 6); // +3 STR + 3 PB

  // PF2e Level 2 Trained (+4) & Expert (+6)
  const pf2eTrained = computeEditionSkillPreview({
    ability: 'wis',
    isClassSkill: true,
    isTrained: true,
    isExpert: false,
    abilities,
    level: 2,
    system: 'pf2e',
  });
  assert.equal(pf2eTrained.total, 5); // +1 WIS + (2+2)
});

test('getLevelGatedClassFeatures strictly gates choices and subclass features to character level', () => {
  const fighter24 = CLASS_OPTIONS.find((c) => c.id === '5e24-fighter')!;
  const battleMaster = SUBCLASS_OPTIONS.find((s) => s.id === 'sub-5e24-battlemaster')!;

  const lvl1 = getLevelGatedClassFeatures({
    cls: fighter24,
    subclass: battleMaster,
    level: 1,
  });
  assert.equal(lvl1.asiFeatLevelsUnlocked.length, 0);
  assert.ok(lvl1.unlockedChoices.every((c) => c.unlockLevel <= 1));
  assert.ok(lvl1.lockedUpcomingFeatures.some((f) => f.level === 2 || f.level === 3));
  assert.ok(lvl1.unlockedFeatures.every((f) => f.level <= 1));

  const lvl6 = getLevelGatedClassFeatures({
    cls: fighter24,
    subclass: battleMaster,
    level: 6,
  });
  assert.deepEqual(lvl6.asiFeatLevelsUnlocked, [4, 6]);
  assert.ok(lvl6.unlockedFeatures.some((f) => f.isSubclass));
  assert.ok(lvl6.unlockedChoices.every((c) => c.unlockLevel <= 6));
});

test('computeFeatAllocation disregards Feats tab when feats belong to Class Feature levels, and enables it for PF1e/PF2e/Variant Human/2024 Human', () => {
  const fighter14 = CLASS_OPTIONS.find((c) => c.id === '5e14-fighter')!;
  const human14 = RACE_OPTIONS.find((r) => r.id === '5e14-human')!;
  const elf24 = RACE_OPTIONS.find((r) => r.id === '5e24-elf')!;
  const human24 = RACE_OPTIONS.find((r) => r.id === '5e24-human')!;
  const fighter24 = CLASS_OPTIONS.find((c) => c.id === '5e24-fighter')!;
  const pf1Fighter = CLASS_OPTIONS.find((c) => c.id === 'pf1e-fighter')!;
  const pf1Human = RACE_OPTIONS.find((r) => r.id === 'pf1e-human')!;
  const pf2Cleric = CLASS_OPTIONS.find((c) => c.id === 'pf2e-cleric')!;
  const pf2Elf = RACE_OPTIONS.find((r) => r.id === 'pf2e-elf')!;

  // 5e-2014 standard Human Fighter: all feats are part of Class levels -> hide Feats tab
  const alloc5e14 = computeFeatAllocation({
    system: '5e-2014',
    race: human14,
    cls: fighter14,
    level: 4,
  });
  assert.equal(alloc5e14.showFeatsTab, false);
  assert.deepEqual(alloc5e14.classFeatureFeatLevels, [4]);

  // 5e-2024 Elf Fighter: General feats are part of Class levels -> hide Feats tab
  const alloc5e24Elf = computeFeatAllocation({
    system: '5e-2024',
    race: elf24,
    cls: fighter24,
    level: 4,
  });
  assert.equal(alloc5e24Elf.showFeatsTab, false);

  // 5e-2024 Human Fighter: Versatile trait grants 1 standalone Origin Feat
  const alloc5e24Human = computeFeatAllocation({
    system: '5e-2024',
    race: human24,
    cls: fighter24,
    level: 1,
  });
  assert.equal(alloc5e24Human.showFeatsTab, true);
  assert.equal(alloc5e24Human.standaloneSlots.length, 1);

  // PF1e Human Fighter Lvl 3: Lvl 1, Lvl 3, Human Bonus, Fighter Bonus Lvl 1 & 2 = 5 feats
  const allocPf1 = computeFeatAllocation({
    system: 'pf1e',
    race: pf1Human,
    cls: pf1Fighter,
    level: 3,
  });
  assert.equal(allocPf1.showFeatsTab, true);
  assert.equal(allocPf1.standaloneSlots.length, 5);

  // PF2e Elf Cleric Lvl 2: Ancestry Lvl 1 + Class Lvl 2 = 2 feats
  const allocPf2 = computeFeatAllocation({
    system: 'pf2e',
    race: pf2Elf,
    cls: pf2Cleric,
    level: 2,
  });
  assert.equal(allocPf2.showFeatsTab, true);
  assert.equal(allocPf2.standaloneSlots.length, 2);
});

test('getVisibleBuilderTabs conditionally omits Spells and Feats and numbers remaining steps sequentially', () => {
  const nonCasterNoFeats = getVisibleBuilderTabs({
    isSpellcaster: false,
    showFeatsTab: false,
  });
  assert.deepEqual(
    nonCasterNoFeats.map((t) => t.id),
    ['species-class', 'abilities', 'details', 'equipment', 'skills', 'review']
  );
  assert.deepEqual(
    nonCasterNoFeats.map((t) => t.stepNumber),
    [1, 2, 3, 4, 5, 6]
  );

  const casterWithFeats = getVisibleBuilderTabs({
    isSpellcaster: true,
    showFeatsTab: true,
  });
  assert.deepEqual(
    casterWithFeats.map((t) => t.id),
    [
      'species-class',
      'abilities',
      'details',
      'equipment',
      'spells',
      'skills',
      'feats',
      'review',
    ]
  );
  assert.equal(casterWithFeats.length, 8);
});

test('groupSpellsByLevel groups cantrips (0) and leveled spells cleanly', () => {
  const grouped = groupSpellsByLevel(
    [
      { name: 'Fireball', baseLevel: 3 },
      { name: 'Fire Bolt', baseLevel: 0 },
      { name: 'Shield', baseLevel: 1 },
      { name: 'Mage Hand', baseLevel: 0 },
      { name: 'Magic Missile', baseLevel: 1 },
    ],
    '5e-2024'
  );
  assert.equal(grouped.length, 3);
  assert.equal(grouped[0].level, 0);
  assert.equal(grouped[0].label, 'Level 0 — Cantrips');
  assert.deepEqual(
    grouped[0].spells.map((s) => s.name),
    ['Fire Bolt', 'Mage Hand']
  );
  assert.equal(grouped[1].level, 1);
  assert.equal(grouped[2].level, 3);
});

test('buildCharacterFromWizard persists selectedFeats and selectedClassChoices and includes full edition skills', () => {
  const draft = createInitialBuilderDraft('pf1e');
  draft.name = 'Valeros Testblade';
  draft.raceId = 'pf1e-human';
  draft.classId = 'pf1e-fighter';
  draft.level = 1;
  draft.selectedFeats = ['feat-power-attack', 'feat-pf1e-toughness'];

  const built = buildCharacterFromWizard(draft);
  assert.ok(built.skills.length >= 30, 'PF1e sheet should include full edition skill list');
  assert.ok(built.feats?.includes('Power Attack'));
  assert.ok(built.feats?.includes('Toughness (PF1e)'));

  const hydrated = hydrateDraftFromCharacter(built);
  assert.deepEqual(hydrated.selectedFeats, ['feat-power-attack', 'feat-pf1e-toughness']);
});
