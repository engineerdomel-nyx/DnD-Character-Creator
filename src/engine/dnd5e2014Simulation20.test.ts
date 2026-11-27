import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BACKGROUND_OPTIONS,
  CLASS_OPTIONS,
  RACE_OPTIONS,
  SUBCLASS_OPTIONS,
} from '../data/characterBuilderData';
import {
  DND5E_2014_CONDITIONS_CATALOG,
  DND5E_2014_EXHAUSTION_TIERS,
  DND5E_2014_QUICK_CONDITION_NAMES,
} from '../data/dnd5eConditionsData';
import {
  FEAT_OPTIONS,
  FIGHTING_STYLE_OPTIONS,
  getClassProgressionFeatures,
} from '../data/levelUpData';
import { ALL_SPELLS_CATALOG } from '../data/spellsData';
import { isCharacterSpellcaster } from './builderWizardLogic';
import {
  buildCharacterFromWizard,
  computeEditionAbilityBonuses,
  createInitialBuilderDraft,
} from './characterBuilder';
import { applyLevelUp, getLevelUpPreview, type LevelUpSelection } from './levelUp';
import {
  calculate5e2014CombatStats,
  calculateArmorClass,
  calculateEffectiveSpeed,
  calculateInitiativeBonus,
  calculateSaveBonus,
  calculateSkillBonus,
  get5eProficiencyBonus,
  getAbilityMod,
} from './rulesMath';
import { computeEditionSpellSlots } from './spellSlotTables';
import type { AbilityKey, CharacterSheet } from '../types/ttrpg';

const getClassesForSystem = (sys: '5e-2014') => CLASS_OPTIONS.filter((c) => c.system === sys);
const getRacesForSystem = (sys: '5e-2014') => RACE_OPTIONS.filter((r) => r.system === sys);
const getBackgroundsForSystem = (sys: '5e-2014') => BACKGROUND_OPTIONS.filter((b) => b.system === sys);
const getFeatsForSystem = (sys: '5e-2014') => FEAT_OPTIONS.filter((f) => f.systems.includes(sys));
const getSpellsForSystem = (sys: '5e-2014') => ALL_SPELLS_CATALOG.filter((s) => s.system === sys);
const getSubclassesForClass = (classId: string) => SUBCLASS_OPTIONS.filter((s) => s.classId === classId);

const ALL_ABILITIES: AbilityKey[] = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

const FORBIDDEN_2024_PATTERNS = [
  /weapon mastery/i,
  /magical cunning/i,
  /divine spark/i,
  /monk's focus/i,
  /cunning strike/i,
  /epic boon/i,
  /heroic inspiration/i,
  /tactical mind/i,
];

function makeAutoLevelUpSelection(
  char: CharacterSheet,
  classId: string,
  options: { preferredSubclassId?: string; avoidConBoost?: boolean } = {}
): { preview: ReturnType<typeof getLevelUpPreview>; selection: LevelUpSelection } {
  const preview = getLevelUpPreview(char, classId, false);
  const choiceKinds = new Set(preview.choiceFeatures.map((f) => f.choiceKind));

  const hasSubclass = choiceKinds.has('subclass');
  const hasAsi = choiceKinds.has('asi-feat');
  const hasFightingStyle = choiceKinds.has('fighting-style');
  const hasSpells = choiceKinds.has('spells');

  let subclassId: string | undefined;
  if (hasSubclass) {
    const subs = getSubclassesForClass(classId);
    subclassId =
      (options.preferredSubclassId && subs.some((s) => s.id === options.preferredSubclassId)
        ? options.preferredSubclassId
        : subs[0]?.id);
  }

  let asiPrimary: AbilityKey | undefined;
  let asiSecondary: AbilityKey | undefined;
  if (hasAsi) {
    const order: AbilityKey[] = options.avoidConBoost
      ? ['str', 'dex', 'int', 'wis', 'cha']
      : ['str', 'dex', 'int', 'wis', 'cha', 'con'];
    const best = order.find((ab) => char.abilities[ab] <= 18) ?? order.find((ab) => char.abilities[ab] < 20) ?? 'str';
    if (char.abilities[best] <= 18) {
      asiPrimary = best;
      asiSecondary = best;
    } else {
      asiPrimary = best;
      asiSecondary = order.find((ab) => ab !== best && char.abilities[ab] < 20) ?? best;
    }
  }

  const selectedFightingStyleId = hasFightingStyle
    ? FIGHTING_STYLE_OPTIONS[0]?.id
    : undefined;

  let spellsToAdd: string[] | undefined;
  if (hasSpells) {
    const known = new Set(char.spells.map((s) => s.name.toLowerCase()));
    const maxSlot = preview.newSpellSlots.reduce((m, s) => Math.max(m, s.level), 1);
    const eligible = getSpellsForSystem('5e-2014').filter(
      (sp) => sp.baseLevel > 0 && sp.baseLevel <= maxSlot && !known.has(sp.name.toLowerCase())
    );
    if (eligible.length > 0) {
      spellsToAdd = [eligible[0].name];
    }
  }

  return {
    preview,
    selection: {
      targetClassId: classId,
      isNewClass: false,
      hpMode: 'fixed',
      subclassId,
      asiOrFeatMode: hasAsi ? 'asi' : undefined,
      asiPrimary,
      asiSecondary,
      selectedFightingStyleId,
      spellsToAdd,
    },
  };
}

function assertValid5eSheet(char: CharacterSheet, label: string, expectedLevel: number) {
  assert.equal(char.system, '5e-2014', `${label}: wrong system`);
  assert.equal(char.level, expectedLevel, `${label}: expected level ${expectedLevel}`);
  assert.ok(
    Number.isFinite(char.hp.max) && char.hp.max > 0,
    `${label}: invalid hp.max=${char.hp.max}`
  );
  assert.ok(
    Number.isFinite(char.hp.current) && char.hp.current > 0 && char.hp.current <= char.hp.max,
    `${label}: invalid hp.current=${char.hp.current}/${char.hp.max}`
  );
  assert.ok(
    Number.isFinite(char.speed) && char.speed > 0,
    `${label}: invalid speed=${char.speed}`
  );
  for (const ab of ALL_ABILITIES) {
    const score = char.abilities[ab];
    assert.ok(
      Number.isFinite(score) && score >= 1 && score <= 30,
      `${label}: invalid ability ${ab}=${score}`
    );
  }
  assert.equal(char.saves.length, 6, `${label}: 5e-2014 must have all 6 saving throws`);
  for (const sv of char.saves) {
    const saveVal = calculateSaveBonus(char, sv);
    assert.ok(Number.isFinite(saveVal), `${label}: invalid save ${sv.id}=${saveVal}`);
  }
  const ac = calculateArmorClass(char);
  assert.ok(Number.isFinite(ac.standard) && ac.standard >= 10, `${label}: invalid AC=${ac.standard}`);
  assert.equal(char.skills.length, 18, `${label}: 5e-2014 must have all 18 skills`);
  for (const sk of char.skills) {
    const bonus = calculateSkillBonus(char, sk);
    assert.ok(Number.isFinite(bonus), `${label}: invalid skill ${sk.name}=${bonus}`);
  }
  const combat = calculate5e2014CombatStats(char);
  assert.equal(
    combat.proficiencyBonus,
    get5eProficiencyBonus(expectedLevel),
    `${label}: PB mismatch`
  );
  assert.equal(combat.carryCapacityLb, Math.max(15, char.abilities.str * 15), `${label}: carry cap mismatch`);
}

test('5e-2014 Catalog completeness & zero 2024 cross-edition bleed', () => {
  const classes = getClassesForSystem('5e-2014');
  const races = getRacesForSystem('5e-2014');
  const backgrounds = getBackgroundsForSystem('5e-2014');
  const feats = getFeatsForSystem('5e-2014');
  const spells = getSpellsForSystem('5e-2014');

  assert.equal(classes.length, 13, 'Expected all 13 official 5e (2014) classes');
  assert.equal(races.length, 70, 'Expected all 70 official 5e (2014) races');
  assert.equal(backgrounds.length, 81, 'Expected all 81 official 5e (2014) backgrounds');
  assert.equal(feats.length, 63, 'Expected all 63 official 5e (2014) feats');
  assert.equal(spells.length, 126, 'Expected all 126 5e (2014) spells');
  assert.equal(DND5E_2014_CONDITIONS_CATALOG.length, 16, 'Expected 15 PHB conditions + Concentration');
  assert.equal(Object.keys(DND5E_2014_EXHAUSTION_TIERS).length, 6, 'Expected 6 Exhaustion tiers');
  assert.ok(DND5E_2014_QUICK_CONDITION_NAMES.length >= 10);

  // Verify spells span cantrips (0) through 9th level
  const levels = new Set(spells.map((s) => s.baseLevel));
  for (let l = 0; l <= 9; l += 1) {
    assert.ok(levels.has(l), `Missing 5e-2014 spells at level ${l}`);
  }

  // Verify all backgrounds grant at least 2 skills
  for (const bg of backgrounds) {
    assert.ok(bg.trainedSkills.length >= 2, `Background ${bg.name} has < 2 skills`);
  }

  // Verify all 13 classes have 2 saves, authentic subclass unlock levels, and zero 2024 progression bleed
  let totalSubclasses = 0;
  for (const cls of classes) {
    assert.equal(Object.keys(cls.saveProficiencies).length, 2, `${cls.name} must have 2 saving throws`);
    const subs = getSubclassesForClass(cls.id);
    assert.ok(subs.length >= 4, `${cls.name} should have multiple subclasses`);
    totalSubclasses += subs.length;

    const expectedUnlock =
      cls.name === 'Cleric' || cls.name === 'Sorcerer' || cls.name === 'Warlock'
        ? 1
        : cls.name === 'Druid' || cls.name === 'Wizard'
          ? 2
          : 3;
    for (const sub of subs) {
      assert.equal(
        sub.unlockLevel,
        expectedUnlock,
        `2014 ${cls.name} subclass ${sub.name} should unlock at L${expectedUnlock}, got L${sub.unlockLevel}`
      );
    }

    for (let lvl = 1; lvl <= 20; lvl += 1) {
      const featsAtLvl = getClassProgressionFeatures(cls.id, '5e-2014', lvl);
      for (const f of featsAtLvl) {
        for (const pat of FORBIDDEN_2024_PATTERNS) {
          assert.ok(
            !pat.test(f.name) && !pat.test(f.summary),
            `2024 feature bleed detected in 5e-2014 ${cls.name} L${lvl}: ${f.name} — ${f.summary}`
          );
        }
      }
      if (cls.name === 'Bard' && lvl === 2) {
        assert.ok(
          !featsAtLvl.some((f) => /expertise/i.test(f.name)),
          '2014 Bard should NOT get Expertise at Level 2'
        );
      }
    }
  }
  assert.equal(totalSubclasses, 118, 'Expected all 118 official 5e (2014) subclasses');
});

test('5e-2014 Single-class vs Multiclass spell slot tables (PHB exact)', () => {
  // Single-class Paladin / Ranger (PHB p.83 / p.90): L1=0, L2=2, L3=3, L5=4/2, L20=4/3/3/3/2
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [{ classId: '5e14-paladin', className: 'Paladin', level: 1, hitDie: 10 }]),
    []
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [{ classId: '5e14-paladin', className: 'Paladin', level: 2, hitDie: 10 }]).map((s) => s.max),
    [2]
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [{ classId: '5e14-paladin', className: 'Paladin', level: 3, hitDie: 10 }]).map((s) => s.max),
    [3]
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [{ classId: '5e14-ranger', className: 'Ranger', level: 5, hitDie: 10 }]).map((s) => s.max),
    [4, 2]
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [{ classId: '5e14-paladin', className: 'Paladin', level: 20, hitDie: 10 }]).map((s) => s.max),
    [4, 3, 3, 3, 2]
  );

  // Multiclass Paladin 3 / Wizard 2 -> floor(3/2) + 2 = 3rd-level caster -> [4, 2]
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [
      { classId: '5e14-paladin', className: 'Paladin', level: 3, hitDie: 10 },
      { classId: '5e14-wizard', className: 'Wizard', level: 2, hitDie: 6 },
    ]).map((s) => s.max),
    [4, 2]
  );

  // Single-class Artificer (TCoE p.10): L1=2, L20=4/3/3/3/2
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [{ classId: '5e14-artificer', className: 'Artificer', level: 1, hitDie: 8 }]).map((s) => s.max),
    [2]
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [{ classId: '5e14-artificer', className: 'Artificer', level: 20, hitDie: 8 }]).map((s) => s.max),
    [4, 3, 3, 3, 2]
  );

  // Single-class Eldritch Knight / Arcane Trickster (PHB p.75 / p.98)
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [
      { classId: '5e14-fighter', className: 'Fighter', subclassName: 'Eldritch Knight', level: 2, hitDie: 10 },
    ]),
    []
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [
      { classId: '5e14-fighter', className: 'Fighter', subclassName: 'Eldritch Knight', level: 3, hitDie: 10 },
    ]).map((s) => s.max),
    [2]
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [
      { classId: '5e14-fighter', className: 'Fighter', subclassName: 'Eldritch Knight', level: 4, hitDie: 10 },
    ]).map((s) => s.max),
    [3]
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [
      { classId: '5e14-rogue', className: 'Rogue', subclassName: 'Arcane Trickster', level: 7, hitDie: 8 },
    ]).map((s) => s.max),
    [4, 2]
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [
      { classId: '5e14-fighter', className: 'Fighter', subclassName: 'Eldritch Knight', level: 19, hitDie: 10 },
    ]).map((s) => s.max),
    [4, 3, 3, 1]
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [
      { classId: '5e14-fighter', className: 'Fighter', subclassName: 'Eldritch Knight', level: 20, hitDie: 10 },
    ]).map((s) => s.max),
    [4, 3, 3, 1]
  );

  // Multiclass Eldritch Knight 6 / Wizard 2 -> floor(6/3) + 2 = 4th-level caster -> [4, 3]
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [
      { classId: '5e14-fighter', className: 'Fighter', subclassName: 'Eldritch Knight', level: 6, hitDie: 10 },
      { classId: '5e14-wizard', className: 'Wizard', level: 2, hitDie: 6 },
    ]).map((s) => s.max),
    [4, 3]
  );

  // Warlock Pact Magic
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [{ classId: '5e14-warlock', className: 'Warlock', level: 1, hitDie: 8 }]),
    [{ level: 1, max: 1, used: 0 }]
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [{ classId: '5e14-warlock', className: 'Warlock', level: 11, hitDie: 8 }]),
    [{ level: 5, max: 3, used: 0 }]
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2014', [{ classId: '5e14-warlock', className: 'Warlock', level: 17, hitDie: 8 }]),
    [{ level: 5, max: 4, used: 0 }]
  );
});

test('5e-2014 Level 1 Paladin/Ranger spell gating & Variant Human / Custom Lineage / Hill Dwarf vs Mountain Dwarf rules', () => {
  const classes = getClassesForSystem('5e-2014');
  const paladin = classes.find((c) => c.name === 'Paladin')!;
  const ranger = classes.find((c) => c.name === 'Ranger')!;
  const artificer = classes.find((c) => c.name === 'Artificer')!;

  assert.equal(isCharacterSpellcaster({ cls: paladin, level: 1 }), false, 'L1 2014 Paladin is not yet a spellcaster');
  assert.equal(isCharacterSpellcaster({ cls: paladin, level: 2 }), true, 'L2 2014 Paladin unlocks spellcasting');
  assert.equal(isCharacterSpellcaster({ cls: ranger, level: 1 }), false, 'L1 2014 Ranger is not yet a spellcaster');
  assert.equal(isCharacterSpellcaster({ cls: ranger, level: 2 }), true, 'L2 2014 Ranger unlocks spellcasting');
  assert.equal(isCharacterSpellcaster({ cls: artificer, level: 1 }), true, 'L1 2014 Artificer casts at Level 1');

  const palDraft = createInitialBuilderDraft('5e-2014');
  palDraft.classId = paladin.id;
  palDraft.level = 1;
  const palL1 = buildCharacterFromWizard(palDraft);
  assert.equal(palL1.spellSlots.length, 0, 'L1 Paladin starts with 0 spell slots');
  assert.equal(palL1.spells.length, 0, 'L1 Paladin starts with 0 spells');

  // Variant Human +1/+1 vs Custom Lineage +2
  const vhBonuses = computeEditionAbilityBonuses({
    system: '5e-2014',
    raceId: '5e14-variant-human',
    classId: paladin.id,
    backgroundId: palDraft.backgroundId,
    bgPrimaryAbility: 'str',
    bgSecondaryAbility: 'cha',
  });
  assert.equal(vhBonuses.str, 1);
  assert.equal(vhBonuses.cha, 1);
  assert.equal(vhBonuses.con, 0);

  const clBonuses = computeEditionAbilityBonuses({
    system: '5e-2014',
    raceId: '5e14-custom-lineage',
    classId: paladin.id,
    backgroundId: palDraft.backgroundId,
    humanBonusAbility: 'wis',
  });
  assert.equal(clBonuses.wis, 2);
  assert.equal(clBonuses.str, 0);

  // Hill Dwarf (+1 HP/lvl) vs Mountain Dwarf (no Dwarven Toughness) from L1 -> L20
  const fighter = classes.find((c) => c.name === 'Fighter')!;
  const makeDwarf = (raceId: string) => {
    const d = createInitialBuilderDraft('5e-2014');
    d.raceId = raceId;
    d.classId = fighter.id;
    d.baseAbilities = { str: 14, dex: 12, con: 14, int: 10, wis: 10, cha: 10 };
    let c = buildCharacterFromWizard(d);
    for (let lvl = 2; lvl <= 20; lvl += 1) {
      const { selection } = makeAutoLevelUpSelection(c, fighter.id, { avoidConBoost: true });
      c = applyLevelUp(c, selection);
    }
    return c;
  };
  const hillL20 = makeDwarf('5e14-hill-dwarf');
  const mountainL20 = makeDwarf('5e14-mountain-dwarf');
  assert.equal(hillL20.abilities.con, mountainL20.abilities.con, 'Both dwarves have identical CON');
  assert.equal(
    hillL20.hp.max - mountainL20.hp.max,
    20,
    'Hill Dwarf must have exactly +20 HP over Mountain Dwarf at L20 (Dwarven Toughness)'
  );
});

test('5e-2014 All 13 Classes & All 118 Subclasses L1 -> L20 Simulation + Iconic Capstone Verification', () => {
  const classes = getClassesForSystem('5e-2014');
  const humanRace = getRacesForSystem('5e-2014').find((r) => r.id === '5e14-human')!;

  let subclassesSimulated = 0;
  for (const cls of classes) {
    const subs = getSubclassesForClass(cls.id);
    for (const sub of subs) {
      const draft = createInitialBuilderDraft('5e-2014');
      draft.raceId = humanRace.id;
      draft.classId = cls.id;
      if (sub.unlockLevel === 1) {
        draft.subclassId = sub.id;
      }
      draft.level = 1;
      let char = buildCharacterFromWizard(draft);
      assertValid5eSheet(char, `${cls.name} (${sub.name}) L1`, 1);

      let asiCount = 0;
      let ekOrAtSpellUnlockSeen = false;

      for (let targetLvl = 2; targetLvl <= 20; targetLvl += 1) {
        const prevHp = char.hp.max;
        const { preview, selection } = makeAutoLevelUpSelection(char, cls.id, {
          preferredSubclassId: sub.id,
        });
        assert.equal(preview.newTotalLevel, targetLvl);

        if (preview.choiceFeatures.some((f) => f.choiceKind === 'asi-feat')) {
          asiCount += 1;
        }

        if (targetLvl === sub.unlockLevel) {
          assert.ok(
            preview.choiceFeatures.some((f) => f.choiceKind === 'subclass'),
            `${cls.name} (${sub.name}) must offer subclass choice at L${sub.unlockLevel}`
          );
        }

        char = applyLevelUp(char, selection);
        assertValid5eSheet(char, `${cls.name} (${sub.name}) L${targetLvl}`, targetLvl);
        assert.ok(
          char.hp.max > prevHp,
          `${cls.name} (${sub.name}) HP did not grow at L${targetLvl}: ${prevHp} -> ${char.hp.max}`
        );

        if (
          (sub.name === 'Eldritch Knight' || sub.name === 'Arcane Trickster') &&
          targetLvl === 3
        ) {
          ekOrAtSpellUnlockSeen = char.spellSlots.length > 0 && char.spellSlots[0].max === 2;
        }
      }

      // Verify exact ASI counts
      const expectedAsi = cls.name === 'Fighter' ? 7 : cls.name === 'Rogue' ? 6 : 5;
      assert.equal(asiCount, expectedAsi, `${cls.name} (${sub.name}) ASI count mismatch`);

      // Verify subclass was applied
      assert.equal(char.subclassName, sub.name, `${cls.name} subclassName not persisted`);

      // Verify Eldritch Knight / Arcane Trickster L3 unlock & L20 4/3/3/1 slots
      if (sub.name === 'Eldritch Knight' || sub.name === 'Arcane Trickster') {
        assert.ok(ekOrAtSpellUnlockSeen, `${sub.name} failed to unlock 2x1st slots at L3`);
        assert.deepEqual(
          char.spellSlots.map((s) => s.max),
          [4, 3, 3, 1],
          `${sub.name} L20 slots must be [4,3,3,1]`
        );
      }

      // Verify Barbarian L20 Primal Champion (+4 STR, +4 CON, cap 24)
      if (cls.name === 'Barbarian') {
        assert.ok(char.abilities.str >= 20 && char.abilities.str <= 24, `Barbarian L20 STR=${char.abilities.str}`);
        assert.ok(char.abilities.con >= 18 && char.abilities.con <= 24, `Barbarian L20 CON=${char.abilities.con}`);
        assert.ok(
          char.features.some((f) => /primal champion/i.test(f.name)),
          'Barbarian L20 missing Primal Champion feature'
        );
      }

      // Verify Monk L14 Diamond Soul (all 6 saving throws trained)
      if (cls.name === 'Monk') {
        for (const sv of char.saves) {
          assert.equal(
            sv.rank,
            'trained',
            `Monk (${sub.name}) L20 missing Diamond Soul save proficiency in ${sv.id}`
          );
        }
      }

      // Verify Rogue L15 Slippery Mind (WIS save trained)
      if (cls.name === 'Rogue') {
        const wisSave = char.saves.find((sv) => sv.ability === 'wis')!;
        assert.equal(
          wisSave.rank,
          'trained',
          `Rogue (${sub.name}) L20 missing Slippery Mind WIS save proficiency`
        );
      }

      // Verify Paladin L6+ Aura of Protection adds +max(1, CHA mod) to all saves
      if (cls.name === 'Paladin') {
        const expectedAura = Math.max(1, getAbilityMod(char.abilities.cha));
        const combat = calculate5e2014CombatStats(char);
        assert.equal(combat.auraOfProtectionBonus, expectedAura, 'Paladin L20 Aura of Protection mismatch');
        const intSave = char.saves.find((sv) => sv.ability === 'int')!;
        const expectedIntSave = getAbilityMod(char.abilities.int) + expectedAura + (intSave.miscBonus ?? 0);
        assert.equal(
          calculateSaveBonus(char, intSave),
          expectedIntSave,
          'Paladin Aura of Protection not applied to untrained INT save'
        );
      }

      // Verify Bard L2+ Jack of All Trades (+floor(PB/2) to unproficient skills)
      if (cls.name === 'Bard') {
        const untrainedSkill = char.skills.find((s) => s.rank === 'untrained');
        if (untrainedSkill) {
          const expected = getAbilityMod(char.abilities[untrainedSkill.ability]) + Math.floor(6 / 2);
          assert.equal(
            calculateSkillBonus(char, untrainedSkill),
            expected,
            `Bard L20 Jack of All Trades mismatch on ${untrainedSkill.name}`
          );
        }
      }

      // Verify Draconic Bloodline Sorcerer unarmored AC = 13 + DEX
      if (cls.name === 'Sorcerer' && sub.name === 'Draconic Bloodline') {
        const unarmored: CharacterSheet = {
          ...char,
          armor: { ...char.armor, category: 'unarmored', baseAc: 10, shieldBonus: 0, itemBonus: 0 },
          inventory: [],
        };
        const ac = calculateArmorClass(unarmored);
        assert.equal(
          ac.standard,
          13 + getAbilityMod(unarmored.abilities.dex),
          'Draconic Resilience AC should be 13 + DEX'
        );
      }

      subclassesSimulated += 1;
    }
  }
  assert.equal(subclassesSimulated, 118, 'All 118 subclasses must complete L1 -> L20');
});

test('5e-2014 Full Cartesian 70 Races × 13 Classes = 910 Builds L1 -> L20 Simulation', () => {
  const races = getRacesForSystem('5e-2014');
  const classes = getClassesForSystem('5e-2014');
  assert.equal(races.length * classes.length, 910);

  let completed = 0;
  for (const race of races) {
    for (const cls of classes) {
      const draft = createInitialBuilderDraft('5e-2014');
      draft.raceId = race.id;
      draft.classId = cls.id;
      draft.level = 1;
      const subs = getSubclassesForClass(cls.id);
      if (subs[0]?.unlockLevel === 1) {
        draft.subclassId = subs[0].id;
      }

      let char = buildCharacterFromWizard(draft);
      assertValid5eSheet(char, `${race.name} ${cls.name} L1`, 1);

      for (let targetLvl = 2; targetLvl <= 20; targetLvl += 1) {
        const { selection } = makeAutoLevelUpSelection(char, cls.id, {
          preferredSubclassId: subs[0]?.id,
        });
        char = applyLevelUp(char, selection);
        assertValid5eSheet(char, `${race.name} ${cls.name} L${targetLvl}`, targetLvl);
      }

      // Verify Tortle AC 17 and Warforged +1 AC
      if (race.id === '5e14-tortle') {
        const unarmored: CharacterSheet = {
          ...char,
          armor: { ...char.armor, category: 'unarmored', baseAc: 10, shieldBonus: 0, itemBonus: 0 },
          inventory: [],
        };
        assert.ok(calculateArmorClass(unarmored).standard >= 17, 'Tortle natural AC must be at least 17');
      }
      if (race.id === '5e14-warforged') {
        const unarmored: CharacterSheet = {
          ...char,
          armor: { ...char.armor, category: 'unarmored', baseAc: 10, shieldBonus: 0, itemBonus: 0 },
          inventory: [],
        };
        const ac = calculateArmorClass(unarmored);
        assert.ok(
          ac.breakdown.includes('Integrated(+1)'),
          `Warforged Integrated Protection +1 AC missing: ${ac.breakdown}`
        );
      }

      completed += 1;
    }
  }
  assert.equal(completed, 910, 'All 910 race × class builds must reach Level 20 cleanly');
});

test('5e-2014 All 16 Conditions, 6-Tier Exhaustion Math, Movement & Initiative Features', () => {
  const draft = createInitialBuilderDraft('5e-2014');
  const fighter = getClassesForSystem('5e-2014').find((c) => c.name === 'Fighter')!;
  draft.classId = fighter.id;
  draft.level = 5;
  const base = buildCharacterFromWizard(draft);
  const baseSpeed = calculateEffectiveSpeed(base);
  assert.equal(baseSpeed, base.speed);

  // Exhaustion Tier 1: full speed, full Max HP, disadv checks
  const ex1 = { ...base, conditions: [{ name: 'Exhaustion', value: 1 }] };
  const s1 = calculate5e2014CombatStats(ex1);
  assert.equal(s1.conditions.exhaustionLevel, 1);
  assert.equal(s1.conditions.disadvAbilityChecks, true);
  assert.equal(s1.conditions.halfSpeed, false);
  assert.equal(s1.effectiveMaxHp, base.hp.max);

  // Exhaustion Tier 2: speed halved
  const ex2 = { ...base, conditions: [{ name: 'Exhaustion', value: 2 }] };
  const s2 = calculate5e2014CombatStats(ex2);
  assert.equal(s2.conditions.halfSpeed, true);
  assert.equal(s2.effectiveSpeed, Math.floor(baseSpeed / 2));
  assert.equal(calculateEffectiveSpeed(ex2), Math.floor(baseSpeed / 2));

  // Exhaustion Tier 3: disadv attacks & saves
  const ex3 = { ...base, conditions: [{ name: 'Exhaustion', value: 3 }] };
  const s3 = calculate5e2014CombatStats(ex3);
  assert.equal(s3.conditions.disadvAttacks, true);
  assert.equal(s3.conditions.disadvSaves, true);

  // Exhaustion Tier 4: Max HP halved
  const ex4 = { ...base, conditions: [{ name: 'Exhaustion', value: 4 }] };
  const s4 = calculate5e2014CombatStats(ex4);
  assert.equal(s4.conditions.halfMaxHp, true);
  assert.equal(s4.effectiveMaxHp, Math.max(1, Math.floor(base.hp.max / 2)));

  // Exhaustion Tier 5: speed reduced to 0
  const ex5 = { ...base, conditions: [{ name: 'Exhaustion', value: 5 }] };
  const s5 = calculate5e2014CombatStats(ex5);
  assert.equal(s5.conditions.speedZero, true);
  assert.equal(s5.effectiveSpeed, 0);
  assert.equal(calculateEffectiveSpeed(ex5), 0);

  // Exhaustion Tier 6: death
  const ex6 = { ...base, conditions: [{ name: 'Exhaustion', value: 6 }] };
  assert.equal(calculate5e2014CombatStats(ex6).conditions.isDead, true);

  // Speed-zero conditions: Grappled, Restrained, Paralyzed, Petrified, Stunned, Unconscious
  for (const cond of ['Grappled', 'Restrained', 'Paralyzed', 'Petrified', 'Stunned', 'Unconscious']) {
    const afflicted = { ...base, conditions: [{ name: cond }] };
    assert.equal(
      calculateEffectiveSpeed(afflicted),
      0,
      `Condition ${cond} must reduce speed to 0`
    );
  }

  // Incapacitated breaks Concentration
  const concBroken = {
    ...base,
    conditions: [{ name: 'Concentrating' }, { name: 'Stunned' }],
  };
  const cbStats = calculate5e2014CombatStats(concBroken);
  assert.equal(cbStats.conditions.isIncapacitated, true);
  assert.equal(cbStats.conditions.isConcentrating, false);

  // Alert feat grants +5 Initiative in 5e-2014
  const baseInit = calculateInitiativeBonus(base);
  const withAlert: CharacterSheet = {
    ...base,
    feats: [...(base.feats ?? []), 'Alert'],
  };
  assert.equal(calculateInitiativeBonus(withAlert), baseInit + 5, '2014 Alert must add +5 Initiative');

  // Barbarian L5 Fast Movement (+10 ft)
  const barbDraft = createInitialBuilderDraft('5e-2014');
  const barbCls = getClassesForSystem('5e-2014').find((c) => c.name === 'Barbarian')!;
  barbDraft.classId = barbCls.id;
  barbDraft.level = 5;
  const barb5 = buildCharacterFromWizard(barbDraft);
  assert.equal(
    calculateEffectiveSpeed(barb5),
    barb5.speed + 10,
    'Barbarian L5 Fast Movement must add +10 ft when not in heavy armor'
  );

  // Monk L18 Unarmored Movement (+30 ft)
  const monkDraft = createInitialBuilderDraft('5e-2014');
  const monkCls = getClassesForSystem('5e-2014').find((c) => c.name === 'Monk')!;
  monkDraft.classId = monkCls.id;
  monkDraft.level = 18;
  const monk18 = buildCharacterFromWizard(monkDraft);
  const unarmoredMonk18: CharacterSheet = {
    ...monk18,
    armor: { ...monk18.armor, category: 'unarmored', baseAc: 10, shieldBonus: 0, itemBonus: 0 },
    inventory: [],
  };
  assert.equal(
    calculateEffectiveSpeed(unarmoredMonk18),
    unarmoredMonk18.speed + 30,
    'Monk L18 Unarmored Movement must add +30 ft'
  );
});
