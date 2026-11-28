import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BACKGROUND_OPTIONS,
  CLASS_OPTIONS,
  RACE_OPTIONS,
  SUBCLASS_OPTIONS,
} from '../data/characterBuilderData';
import {
  DND5E_2024_CONDITIONS_CATALOG,
  DND5E_2024_EXHAUSTION_TIERS,
  DND5E_2024_QUICK_CONDITION_NAMES,
} from '../data/dnd55eConditionsData';
import {
  FEAT_OPTIONS,
  FIGHTING_STYLE_OPTIONS,
  WEAPON_MASTERY_OPTIONS,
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
  calculate5e2024CombatStats,
  calculateArmorClass,
  calculateEffectiveSpeed,
  calculateInitiativeBonus,
  calculateSaveBonus,
  calculateSkillBonus,
  calculateWeaponAttack,
  get5eProficiencyBonus,
  getAbilityMod,
} from './rulesMath';
import { computeEditionSpellSlots } from './spellSlotTables';
import type { AbilityKey, CharacterSheet } from '../types/ttrpg';

const getClassesForSystem = (sys: '5e-2024') => CLASS_OPTIONS.filter((c) => c.system === sys);
const getRacesForSystem = (sys: '5e-2024') => RACE_OPTIONS.filter((r) => r.system === sys);
const getBackgroundsForSystem = (sys: '5e-2024') => BACKGROUND_OPTIONS.filter((b) => b.system === sys);
const getFeatsForSystem = (sys: '5e-2024') => FEAT_OPTIONS.filter((f) => f.systems.includes(sys));
const getSpellsForSystem = (sys: '5e-2024') => ALL_SPELLS_CATALOG.filter((s) => s.system === sys);
const getSubclassesForClass = (classId: string) => SUBCLASS_OPTIONS.filter((s) => s.classId === classId);

const ALL_ABILITIES: AbilityKey[] = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

function makeAutoLevelUpSelection(
  char: CharacterSheet,
  classId: string,
  options: {
    preferredSubclassId?: string;
    avoidConBoost?: boolean;
    preferEpicBoonAt19?: boolean;
  } = {}
): { preview: ReturnType<typeof getLevelUpPreview>; selection: LevelUpSelection } {
  const preview = getLevelUpPreview(char, classId, false);
  const choiceKinds = new Set(preview.choiceFeatures.map((f) => f.choiceKind));

  const hasSubclass = choiceKinds.has('subclass');
  const hasAsi = choiceKinds.has('asi-feat');
  const hasFightingStyle = choiceKinds.has('fighting-style');
  const hasWeaponMastery = choiceKinds.has('weapon-mastery');
  const hasSpells = choiceKinds.has('spells');

  let subclassId: string | undefined;
  if (hasSubclass) {
    const subs = getSubclassesForClass(classId);
    subclassId =
      options.preferredSubclassId && subs.some((s) => s.id === options.preferredSubclassId)
        ? options.preferredSubclassId
        : subs[0]?.id;
  }

  let asiOrFeatMode: 'asi' | 'feat' | undefined;
  let asiPrimary: AbilityKey | undefined;
  let asiSecondary: AbilityKey | undefined;
  let selectedFeatId: string | undefined;

  if (hasAsi) {
    if (options.preferEpicBoonAt19 && preview.newClassLevel === 19) {
      const epicBoon = getFeatsForSystem('5e-2024').find((f) =>
        f.name.toLowerCase().includes('epic boon')
      );
      if (epicBoon) {
        asiOrFeatMode = 'feat';
        selectedFeatId = epicBoon.id;
      }
    }
    if (!asiOrFeatMode) {
      asiOrFeatMode = 'asi';
      const order: AbilityKey[] = options.avoidConBoost
        ? ['str', 'dex', 'int', 'wis', 'cha']
        : ['str', 'dex', 'int', 'wis', 'cha', 'con'];
      const best =
        order.find((ab) => char.abilities[ab] <= 18) ??
        order.find((ab) => char.abilities[ab] < 20) ??
        'str';
      if (char.abilities[best] <= 18) {
        asiPrimary = best;
        asiSecondary = best;
      } else {
        asiPrimary = best;
        asiSecondary = order.find((ab) => ab !== best && char.abilities[ab] < 20) ?? best;
      }
    }
  }

  const selectedFightingStyleId = hasFightingStyle
    ? FIGHTING_STYLE_OPTIONS[0]?.id
    : undefined;

  const selectedWeaponMasteryIds = hasWeaponMastery
    ? WEAPON_MASTERY_OPTIONS.slice(0, 1).map((m) => m.id)
    : undefined;

  let spellsToAdd: string[] | undefined;
  if (hasSpells) {
    const known = new Set(char.spells.map((s) => s.name.toLowerCase()));
    const maxSlot = preview.newSpellSlots.reduce((m, s) => Math.max(m, s.level), 1);
    const eligible = getSpellsForSystem('5e-2024').filter(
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
      asiOrFeatMode,
      asiPrimary,
      asiSecondary,
      selectedFeatId,
      selectedFightingStyleId,
      selectedWeaponMasteryIds,
      spellsToAdd,
    },
  };
}

function assertValid55eSheet(char: CharacterSheet, label: string, expectedLevel: number) {
  assert.equal(char.system, '5e-2024', `${label}: wrong system`);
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
  assert.equal(char.saves.length, 6, `${label}: 5e-2024 must have all 6 saving throws`);
  for (const sv of char.saves) {
    const saveVal = calculateSaveBonus(char, sv);
    assert.ok(Number.isFinite(saveVal), `${label}: invalid save ${sv.id}=${saveVal}`);
  }
  const ac = calculateArmorClass(char);
  assert.ok(Number.isFinite(ac.standard) && ac.standard >= 10, `${label}: invalid AC=${ac.standard}`);
  assert.equal(char.skills.length, 18, `${label}: 5e-2024 must have all 18 skills`);
  for (const sk of char.skills) {
    const bonus = calculateSkillBonus(char, sk);
    assert.ok(Number.isFinite(bonus), `${label}: invalid skill ${sk.name}=${bonus}`);
  }
  const combat = calculate5e2024CombatStats(char);
  assert.equal(
    combat.proficiencyBonus,
    get5eProficiencyBonus(expectedLevel),
    `${label}: PB mismatch`
  );
  assert.equal(
    combat.carryCapacityLb,
    Math.max(15, char.abilities.str * 15),
    `${label}: carry cap mismatch`
  );
}

test('5e-2024 Catalog completeness & authentic PHB 2024 progressions (L1–L20)', () => {
  const classes = getClassesForSystem('5e-2024');
  const races = getRacesForSystem('5e-2024');
  const backgrounds = getBackgroundsForSystem('5e-2024');
  const feats = getFeatsForSystem('5e-2024');
  const spells = getSpellsForSystem('5e-2024');

  assert.equal(classes.length, 13, 'Expected all 13 official 5.5e (2024) classes');
  assert.equal(races.length, 58, 'Expected all 58 official 5.5e (2024) species');
  assert.equal(backgrounds.length, 133, 'Expected all 133 official 5.5e (2024) backgrounds');
  assert.equal(feats.length, 68, 'Expected all 68 official 5.5e (2024) feats');
  assert.equal(spells.length, 95, 'Expected all 95 5.5e (2024) spells');
  assert.equal(DND5E_2024_CONDITIONS_CATALOG.length, 16, 'Expected 15 PHB 2024 conditions + Concentration');
  assert.equal(Object.keys(DND5E_2024_EXHAUSTION_TIERS).length, 6, 'Expected 6 2024 Exhaustion tiers');
  assert.ok(DND5E_2024_QUICK_CONDITION_NAMES.length >= 10);

  // Epic Boons present
  const epicBoons = feats.filter((f) => f.name.toLowerCase().includes('epic boon'));
  assert.equal(epicBoons.length, 7, 'Expected all 7 official 2024 Epic Boon feats');

  // Spells span cantrips (0) through 9th level
  const levels = new Set(spells.map((s) => s.baseLevel));
  for (let l = 0; l <= 9; l += 1) {
    assert.ok(levels.has(l), `Missing 5e-2024 spells at level ${l}`);
  }

  // Every 2024 background grants >= 2 skills AND an Origin Feat
  for (const bg of backgrounds) {
    assert.ok(bg.trainedSkills.length >= 2, `2024 Background ${bg.name} has < 2 skills`);
    assert.ok(Boolean(bg.originFeat), `2024 Background ${bg.name} missing Origin Feat`);
  }

  // Every 2024 class has 2 saves, ALL subclasses unlock at Level 3, and Level 19 grants an Epic Boon Feat
  let totalSubclasses = 0;
  for (const cls of classes) {
    assert.equal(Object.keys(cls.saveProficiencies).length, 2, `${cls.name} must have 2 saving throws`);
    const subs = getSubclassesForClass(cls.id);
    assert.ok(subs.length >= 4, `${cls.name} should have multiple subclasses`);
    totalSubclasses += subs.length;

    for (const sub of subs) {
      assert.equal(
        sub.unlockLevel,
        3,
        `2024 ${cls.name} subclass ${sub.name} must unlock at Level 3 (got L${sub.unlockLevel})`
      );
    }

    const lvl3Feats = getClassProgressionFeatures(cls.id, '5e-2024', 3);
    assert.ok(
      lvl3Feats.some((f) => f.choiceKind === 'subclass'),
      `2024 ${cls.name} must have subclass choice at Level 3`
    );

    const lvl19Feats = getClassProgressionFeatures(cls.id, '5e-2024', 19);
    assert.ok(
      lvl19Feats.some((f) => f.choiceKind === 'asi-feat' && /epic boon/i.test(f.name)),
      `2024 ${cls.name} must have Epic Boon Feat at Level 19`
    );
  }
  assert.equal(totalSubclasses, 127, 'Expected all 127 official 5.5e (2024) subclasses');

  // Spot-check signature 2024 class features
  assert.ok(
    getClassProgressionFeatures('5e24-paladin', '5e-2024', 1).some((f) => /weapon mastery/i.test(f.name)),
    '2024 Paladin gets Weapon Mastery at L1'
  );
  assert.ok(
    getClassProgressionFeatures('5e24-bard', '5e-2024', 2).some((f) => /expertise/i.test(f.name)),
    '2024 Bard gets Expertise at L2'
  );
  assert.ok(
    getClassProgressionFeatures('5e24-ranger', '5e-2024', 6).some((f) => /roving/i.test(f.name)),
    '2024 Ranger gets Roving (+10 ft Speed) at L6'
  );
  assert.ok(
    getClassProgressionFeatures('5e24-monk', '5e-2024', 14).some((f) => /disciplined survivor/i.test(f.name)),
    '2024 Monk gets Disciplined Survivor at L14'
  );
  assert.ok(
    getClassProgressionFeatures('5e24-monk', '5e-2024', 20).some((f) => /body and mind/i.test(f.name)),
    '2024 Monk gets Body and Mind at L20'
  );
  assert.ok(
    getClassProgressionFeatures('5e24-rogue', '5e-2024', 7).some((f) => /reliable talent/i.test(f.name)),
    '2024 Rogue gets Reliable Talent at L7'
  );
});

test('5e-2024 Single-class vs Multiclass spell slot tables (PHB 2024 exact)', () => {
  // 2024 Paladin, Ranger, Artificer all start Spellcasting at LEVEL 1 (ceil(lvl/2): L1=2, L2=2, L3=3, L5=4/2, L20=4/3/3/3/2)
  for (const halfId of ['5e24-paladin', '5e24-ranger', '5e24-artificer'] as const) {
    const cls = CLASS_OPTIONS.find((c) => c.id === halfId)!;
    assert.deepEqual(
      computeEditionSpellSlots('5e-2024', [{ classId: cls.id, className: cls.name, level: 1, hitDie: cls.hitDie }]).map((s) => s.max),
      [2],
      `2024 ${cls.name} must have 2×1st-level slots at Level 1`
    );
    assert.deepEqual(
      computeEditionSpellSlots('5e-2024', [{ classId: cls.id, className: cls.name, level: 2, hitDie: cls.hitDie }]).map((s) => s.max),
      [2]
    );
    assert.deepEqual(
      computeEditionSpellSlots('5e-2024', [{ classId: cls.id, className: cls.name, level: 3, hitDie: cls.hitDie }]).map((s) => s.max),
      [3]
    );
    assert.deepEqual(
      computeEditionSpellSlots('5e-2024', [{ classId: cls.id, className: cls.name, level: 5, hitDie: cls.hitDie }]).map((s) => s.max),
      [4, 2]
    );
    assert.deepEqual(
      computeEditionSpellSlots('5e-2024', [{ classId: cls.id, className: cls.name, level: 20, hitDie: cls.hitDie }]).map((s) => s.max),
      [4, 3, 3, 3, 2]
    );
  }

  // 2024 Eldritch Knight / Arcane Trickster (Third-caster: L2=0, L3=2, L4=3, L7=4/2, L19=4/3/3/1, L20=4/3/3/1)
  assert.deepEqual(
    computeEditionSpellSlots('5e-2024', [
      { classId: '5e24-fighter', className: 'Fighter', subclassName: 'Eldritch Knight', level: 2, hitDie: 10 },
    ]),
    []
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2024', [
      { classId: '5e24-fighter', className: 'Fighter', subclassName: 'Eldritch Knight', level: 3, hitDie: 10 },
    ]).map((s) => s.max),
    [2]
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2024', [
      { classId: '5e24-rogue', className: 'Rogue', subclassName: 'Arcane Trickster', level: 7, hitDie: 8 },
    ]).map((s) => s.max),
    [4, 2]
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2024', [
      { classId: '5e24-fighter', className: 'Fighter', subclassName: 'Eldritch Knight', level: 20, hitDie: 10 },
    ]).map((s) => s.max),
    [4, 3, 3, 1]
  );

  // 2024 Full Caster (Wizard L20 = 4/3/3/3/3/2/2/1/1)
  assert.deepEqual(
    computeEditionSpellSlots('5e-2024', [
      { classId: '5e24-wizard', className: 'Wizard', level: 20, hitDie: 6 },
    ]).map((s) => s.max),
    [4, 3, 3, 3, 3, 2, 2, 1, 1]
  );

  // 2024 Warlock Pact Magic (L1: 1×1st, L5: 2×3rd, L11: 3×5th, L17-20: 4×5th)
  assert.deepEqual(
    computeEditionSpellSlots('5e-2024', [
      { classId: '5e24-warlock', className: 'Warlock', level: 1, hitDie: 8 },
    ]).map((s) => ({ l: s.level, m: s.max })),
    [{ l: 1, m: 1 }]
  );
  assert.deepEqual(
    computeEditionSpellSlots('5e-2024', [
      { classId: '5e24-warlock', className: 'Warlock', level: 20, hitDie: 8 },
    ]).map((s) => ({ l: s.level, m: s.max })),
    [{ l: 5, m: 4 }]
  );

  // Builder Spellcaster detection: 2024 Paladin, Ranger, and Artificer ARE spellcasters at Level 1!
  const palCls = CLASS_OPTIONS.find((c) => c.id === '5e24-paladin')!;
  const rngCls = CLASS_OPTIONS.find((c) => c.id === '5e24-ranger')!;
  const artCls = CLASS_OPTIONS.find((c) => c.id === '5e24-artificer')!;
  const ftrCls = CLASS_OPTIONS.find((c) => c.id === '5e24-fighter')!;
  const ekSub = SUBCLASS_OPTIONS.find(
    (s) => s.classId === '5e24-fighter' && s.name.toLowerCase().includes('eldritch knight')
  )!;
  assert.ok(ekSub, 'Expected Eldritch Knight (2024) subclass');
  assert.equal(isCharacterSpellcaster({ cls: palCls, level: 1 }), true);
  assert.equal(isCharacterSpellcaster({ cls: rngCls, level: 1 }), true);
  assert.equal(isCharacterSpellcaster({ cls: artCls, level: 1 }), true);
  assert.equal(isCharacterSpellcaster({ cls: ftrCls, subclass: ekSub, level: 2 }), false);
  assert.equal(isCharacterSpellcaster({ cls: ftrCls, subclass: ekSub, level: 3 }), true);
});

test('5e-2024 Species & Background rules (Background +2/+1 & +1/+1/+1, Dwarf Toughness, Goliath 35 ft, Tortle AC 17, Warforged +1 AC)', () => {
  // 2024 Background Ability Score Increases (+2/+1 and +1/+1/+1 within official background ability pool)
  const nobleBg = BACKGROUND_OPTIONS.find(
    (b) => b.system === '5e-2024' && b.name.toLowerCase().includes('noble')
  )!;
  assert.ok(nobleBg && nobleBg.abilityOptions.length === 3, 'Expected Noble background with 3 ability options');
  const [abA, abB, abC] = nobleBg.abilityOptions;

  const bgDraft21 = createInitialBuilderDraft('5e-2024');
  bgDraft21.backgroundId = nobleBg.id;
  bgDraft21.bgAbilitySpread = '2-1';
  bgDraft21.bgPrimaryAbility = abA;
  bgDraft21.bgSecondaryAbility = abB;
  const bonuses21 = computeEditionAbilityBonuses(bgDraft21);
  assert.equal(bonuses21[abA], 2);
  assert.equal(bonuses21[abB], 1);
  assert.equal(
    ALL_ABILITIES.reduce((s, k) => s + bonuses21[k], 0),
    3,
    '2024 Background +2/+1 must total +3'
  );

  const bgDraft111 = createInitialBuilderDraft('5e-2024');
  bgDraft111.backgroundId = nobleBg.id;
  bgDraft111.bgAbilitySpread = '1-1-1';
  const bonuses111 = computeEditionAbilityBonuses(bgDraft111);
  assert.equal(bonuses111[abA], 1);
  assert.equal(bonuses111[abB], 1);
  assert.equal(bonuses111[abC], 1);

  // 2024 Dwarf Dwarven Toughness (+1 HP/level -> +20 HP over Human at L20)
  const dwarfDraft = createInitialBuilderDraft('5e-2024');
  dwarfDraft.raceId = '5e24-dwarf';
  dwarfDraft.classId = '5e24-fighter';
  dwarfDraft.backgroundId = 'bg-5e24-soldier';
  dwarfDraft.level = 20;
  const dwarfL20 = buildCharacterFromWizard(dwarfDraft);

  const humanDraft = createInitialBuilderDraft('5e-2024');
  humanDraft.raceId = '5e24-human';
  humanDraft.classId = '5e24-fighter';
  humanDraft.backgroundId = 'bg-5e24-soldier';
  humanDraft.level = 20;
  const humanL20 = buildCharacterFromWizard(humanDraft);
  assert.equal(dwarfL20.hp.max - humanL20.hp.max, 20, '2024 Dwarf should have +20 HP over Human at Level 20');

  // 2024 Goliath (35 ft base speed)
  const goliathDraft = createInitialBuilderDraft('5e-2024');
  goliathDraft.raceId = '5e24-goliath';
  goliathDraft.classId = '5e24-fighter';
  const goliath = buildCharacterFromWizard(goliathDraft);
  assert.equal(goliath.speed, 35, '2024 Goliath must have 35 ft base speed');

  // Tortle Natural Armor (AC 17 unarmored)
  const tortleRace = getRacesForSystem('5e-2024').find((r) => r.name.toLowerCase().includes('tortle'));
  assert.ok(tortleRace, 'Expected Tortle in 5e-2024 species');
  const tortleDraft = createInitialBuilderDraft('5e-2024');
  tortleDraft.raceId = tortleRace.id;
  tortleDraft.classId = '5e24-wizard';
  const tortle = buildCharacterFromWizard(tortleDraft);
  tortle.armor = { ...tortle.armor, category: 'unarmored', baseAc: 10, shieldBonus: 0, itemBonus: 0 };
  assert.equal(calculateArmorClass(tortle).standard, 17, 'Tortle unarmored AC must be 17');

  // Warforged Integrated Protection (+1 AC)
  const wfRace = getRacesForSystem('5e-2024').find((r) => r.name.toLowerCase().includes('warforged'));
  assert.ok(wfRace, 'Expected Warforged in 5e-2024 species');
  const wfDraft = createInitialBuilderDraft('5e-2024');
  wfDraft.raceId = wfRace.id;
  wfDraft.classId = '5e24-fighter';
  const wf = buildCharacterFromWizard(wfDraft);
  wf.armor = { ...wf.armor, category: 'heavy', baseAc: 16, maxDex: 0, shieldBonus: 0, itemBonus: 0 };
  wf.features = wf.features.filter((f) => !f.name.toLowerCase().includes('fighting style: defense'));
  assert.equal(calculateArmorClass(wf).standard, 17, 'Warforged in Chain Mail (16) must have AC 17');
});

test('5e-2024 All 13 Classes & ALL 127 Subclasses L1 → L20 Simulation + 2024 Capstones & Rules Parity', () => {
  const classes = getClassesForSystem('5e-2024');
  let simulatedSubclasses = 0;

  for (const cls of classes) {
    const subs = getSubclassesForClass(cls.id);
    for (const sub of subs) {
      const draft = createInitialBuilderDraft('5e-2024');
      draft.raceId = '5e24-human';
      draft.classId = cls.id;
      draft.backgroundId = '5e24-bg-acolyte';
      draft.level = 1;
      let char = buildCharacterFromWizard(draft);
      assertValid55eSheet(char, `${cls.name}/${sub.name} L1`, 1);

      let asiCount = 0;
      let subclassUnlockedAt = 0;
      let epicBoonUnlockedAt = 0;

      for (let targetLvl = 2; targetLvl <= 20; targetLvl += 1) {
        const { preview, selection } = makeAutoLevelUpSelection(char, cls.id, {
          preferredSubclassId: sub.id,
          preferEpicBoonAt19: targetLvl === 19,
        });
        assert.equal(preview.newTotalLevel, targetLvl);

        if (preview.choiceFeatures.some((f) => f.choiceKind === 'subclass')) {
          subclassUnlockedAt = targetLvl;
        }
        if (preview.choiceFeatures.some((f) => f.choiceKind === 'asi-feat')) {
          asiCount += 1;
          if (preview.choiceFeatures.some((f) => /epic boon/i.test(f.name))) {
            epicBoonUnlockedAt = targetLvl;
          }
        }

        const prevHp = char.hp.max;
        char = applyLevelUp(char, selection);
        assertValid55eSheet(char, `${cls.name}/${sub.name} L${targetLvl}`, targetLvl);
        assert.ok(
          char.hp.max > prevHp,
          `${cls.name}/${sub.name}: HP did not grow from L${targetLvl - 1} (${prevHp}) to L${targetLvl} (${char.hp.max})`
        );
      }

      // Every 2024 subclass unlocks at Level 3 & every class gets Epic Boon at Level 19
      assert.equal(subclassUnlockedAt, 3, `${cls.name}/${sub.name}: subclass must unlock at L3`);
      assert.equal(epicBoonUnlockedAt, 19, `${cls.name}/${sub.name}: Epic Boon must unlock at L19`);
      assert.equal(char.subclassName, sub.name, `${cls.name}/${sub.name}: subclassName mismatch`);

      // Verify exact ASI/Feat cadence (including Level 19 Epic Boon): Fighter 7, Rogue 6, Standard 5
      const expectedAsiCount = cls.id === '5e24-fighter' ? 7 : cls.id === '5e24-rogue' ? 6 : 5;
      assert.equal(
        asiCount,
        expectedAsiCount,
        `${cls.name}/${sub.name}: expected ${expectedAsiCount} ASI/Feat/Boon milestones, got ${asiCount}`
      );

      // Verify subclass-specific spells for Eldritch Knight & Arcane Trickster
      if (
        sub.name.toLowerCase().includes('eldritch knight') ||
        sub.name.toLowerCase().includes('arcane trickster')
      ) {
        assert.deepEqual(
          char.spellSlots.map((s) => s.max),
          [4, 3, 3, 1],
          `${sub.name} L20 spell slots must be 4/3/3/1`
        );
      }

      simulatedSubclasses += 1;
    }
  }

  assert.equal(simulatedSubclasses, 127, 'Must simulate all 127 5.5e (2024) subclasses L1→L20');

  // --- Verify 2024 Capstone & Feature Mechanics ---

  // 1. 2024 Barbarian L20 Primal Champion (+4 STR / +4 CON max 25) + Epic Boon cap 30
  const barbDraft = createInitialBuilderDraft('5e-2024');
  barbDraft.raceId = '5e24-human';
  barbDraft.classId = '5e24-barbarian';
  barbDraft.backgroundId = 'bg-5e24-soldier'; // str, dex, con
  barbDraft.baseAbilities = { str: 15, dex: 14, con: 15, int: 8, wis: 10, cha: 10 };
  barbDraft.bgAbilitySpread = '2-1';
  barbDraft.bgPrimaryAbility = 'str';
  barbDraft.bgSecondaryAbility = 'con';
  barbDraft.level = 1;
  let barb = buildCharacterFromWizard(barbDraft);
  // L1: STR 17, CON 16; push STR to 20 and CON to 20 via ASIs, skip Epic Boon STR/CON so L20 Primal Champion pushes both to 24
  for (let lvl = 2; lvl <= 20; lvl += 1) {
    const preview = getLevelUpPreview(barb, '5e24-barbarian', false);
    const hasAsi = preview.choiceFeatures.some((f) => f.choiceKind === 'asi-feat');
    const hasSub = preview.choiceFeatures.some((f) => f.choiceKind === 'subclass');
    barb = applyLevelUp(barb, {
      targetClassId: '5e24-barbarian',
      isNewClass: false,
      hpMode: 'fixed',
      subclassId: hasSub ? getSubclassesForClass('5e24-barbarian')[0].id : undefined,
      asiOrFeatMode: hasAsi ? 'asi' : undefined,
      asiPrimary: lvl === 4 ? 'str' : lvl === 8 ? 'str' : lvl === 12 ? 'con' : lvl === 16 ? 'con' : 'dex',
      asiSecondary: lvl === 4 ? 'str' : lvl === 8 ? 'con' : lvl === 12 ? 'con' : lvl === 16 ? 'con' : 'dex',
    });
  }
  assert.equal(barb.abilities.str, 24, '2024 Barbarian L20 Primal Champion: 20 + 4 = 24 STR');
  assert.equal(barb.abilities.con, 24, '2024 Barbarian L20 Primal Champion: 20 + 4 = 24 CON');
  // Test cap 25 when Epic Boon pushes STR to 21 at L19 -> L20 Primal Champion caps at 25!
  const barb25Draft = createInitialBuilderDraft('5e-2024');
  barb25Draft.raceId = '5e24-human';
  barb25Draft.classId = '5e24-barbarian';
  barb25Draft.backgroundId = 'bg-5e24-acolyte'; // int, wis, cha (so STR/CON stay at 20)
  barb25Draft.baseAbilities = { str: 20, dex: 14, con: 20, int: 8, wis: 10, cha: 10 };
  barb25Draft.bgAbilitySpread = '2-1';
  barb25Draft.bgPrimaryAbility = 'wis';
  barb25Draft.bgSecondaryAbility = 'int';
  barb25Draft.level = 18;
  const barb18 = buildCharacterFromWizard(barb25Draft);
  const strBoon = getFeatsForSystem('5e-2024').find(
    (f) => f.name.toLowerCase().includes('epic boon') && f.abilityBonus?.str
  );
  assert.ok(strBoon, 'Expected an Epic Boon with +1 STR');
  const barbAfterBoon = applyLevelUp(barb18, {
    targetClassId: '5e24-barbarian',
    isNewClass: false,
    hpMode: 'fixed',
    asiOrFeatMode: 'feat',
    selectedFeatId: strBoon.id,
  });
  assert.equal(barbAfterBoon.abilities.str, 21, '2024 Epic Boon feat must allow ability score above 20 (cap 30)');
  const barbAt20 = applyLevelUp(barbAfterBoon, {
    targetClassId: '5e24-barbarian',
    isNewClass: false,
    hpMode: 'fixed',
  });
  assert.equal(barbAt20.abilities.str, 25, '2024 Barbarian L20 Primal Champion caps at 25 (21+4=25)');
  assert.equal(barbAt20.abilities.con, 24, '2024 Barbarian L20 Primal Champion raises CON 20->24');

  // 2. 2024 Monk L14 Disciplined Survivor (all 6 saves) + L20 Body and Mind (+4 DEX / +4 WIS max 25) + Unarmored Movement (+30 ft)
  const monkDraft = createInitialBuilderDraft('5e-2024');
  monkDraft.raceId = '5e24-human';
  monkDraft.classId = '5e24-monk';
  monkDraft.backgroundId = 'bg-5e24-guide'; // dex, con, wis
  monkDraft.baseAbilities = { str: 10, dex: 15, con: 14, int: 10, wis: 15, cha: 8 };
  monkDraft.bgAbilitySpread = '2-1';
  monkDraft.bgPrimaryAbility = 'dex';
  monkDraft.bgSecondaryAbility = 'wis';
  monkDraft.level = 1;
  let monk = buildCharacterFromWizard(monkDraft);
  for (let lvl = 2; lvl <= 20; lvl += 1) {
    const { selection } = makeAutoLevelUpSelection(monk, '5e24-monk', { avoidConBoost: true });
    if (selection.asiOrFeatMode === 'asi') {
      if (lvl === 4) { selection.asiPrimary = 'dex'; selection.asiSecondary = 'dex'; }
      else if (lvl === 8) { selection.asiPrimary = 'dex'; selection.asiSecondary = 'wis'; }
      else if (lvl === 12) { selection.asiPrimary = 'wis'; selection.asiSecondary = 'wis'; }
      else if (lvl === 16) { selection.asiPrimary = 'wis'; selection.asiSecondary = 'wis'; }
    }
    monk = applyLevelUp(monk, selection);
  }
  assert.ok(
    monk.saves.every((sv) => sv.rank === 'trained'),
    '2024 Monk L14+ Disciplined Survivor must grant proficiency in all 6 saving throws'
  );
  assert.equal(monk.abilities.dex, 24, '2024 Monk L20 Body and Mind: 20 + 4 = 24 DEX');
  assert.equal(monk.abilities.wis, 24, '2024 Monk L20 Body and Mind: 20 + 4 = 24 WIS');
  monk.armor = { ...monk.armor, category: 'unarmored', baseAc: 10, shieldBonus: 0, itemBonus: 0 };
  assert.equal(calculateEffectiveSpeed(monk), 60, '2024 Monk L20 Unarmored Movement: 30 + 30 = 60 ft');
  assert.equal(calculateArmorClass(monk).standard, 24, '2024 Monk L20 Unarmored Defense: 10 + 7(DEX) + 7(WIS) = 24');

  // 3. 2024 Rogue L15 Slippery Mind (BOTH WIS and CHA saving throws!)
  const rogueDraft = createInitialBuilderDraft('5e-2024');
  rogueDraft.raceId = '5e24-human';
  rogueDraft.classId = '5e24-rogue';
  rogueDraft.backgroundId = 'bg-5e24-criminal';
  rogueDraft.level = 1;
  let rogue = buildCharacterFromWizard(rogueDraft);
  for (let lvl = 2; lvl <= 15; lvl += 1) {
    const { selection } = makeAutoLevelUpSelection(rogue, '5e24-rogue');
    rogue = applyLevelUp(rogue, selection);
  }
  assert.equal(rogue.saves.find((s) => s.id === 'wis')?.rank, 'trained', '2024 Rogue L15 Slippery Mind grants WIS save');
  assert.equal(rogue.saves.find((s) => s.id === 'cha')?.rank, 'trained', '2024 Rogue L15 Slippery Mind grants CHA save');

  // 4. 2024 Paladin L6 Aura of Protection (+max(1, CHA mod) to all saves)
  const palDraft = createInitialBuilderDraft('5e-2024');
  palDraft.raceId = '5e24-human';
  palDraft.classId = '5e24-paladin';
  palDraft.backgroundId = 'bg-5e24-entertainer'; // str, dex, cha
  palDraft.baseAbilities = { str: 16, dex: 10, con: 14, int: 10, wis: 10, cha: 16 };
  palDraft.bgAbilitySpread = '2-1';
  palDraft.bgPrimaryAbility = 'cha';
  palDraft.bgSecondaryAbility = 'str';
  palDraft.level = 6;
  const palL6 = buildCharacterFromWizard(palDraft);
  // CHA 18 (+4), INT 10 (+0, untrained) -> INT save = +0 + 4(Aura) = +4
  const palIntSave = palL6.saves.find((s) => s.id === 'int')!;
  assert.equal(calculateSaveBonus(palL6, palIntSave), 4, '2024 Paladin L6 Aura of Protection adds +CHA to all saves');

  // 5. 2024 Bard L2 Jack of All Trades applies to unproficient SKILL checks ONLY (NOT Initiative!)
  const bardDraft = createInitialBuilderDraft('5e-2024');
  bardDraft.raceId = '5e24-human';
  bardDraft.classId = '5e24-bard';
  bardDraft.backgroundId = 'bg-5e24-entertainer'; // str, dex, cha
  bardDraft.baseAbilities = { str: 10, dex: 14, con: 12, int: 10, wis: 10, cha: 16 };
  bardDraft.bgAbilitySpread = '2-1';
  bardDraft.bgPrimaryAbility = 'cha';
  bardDraft.bgSecondaryAbility = 'dex';
  bardDraft.level = 5;
  const bardL5 = buildCharacterFromWizard(bardDraft);
  bardL5.feats = []; // ensure no Alert feat
  const unprofSkill = bardL5.skills.find((s) => s.rank === 'untrained')!;
  assert.ok(unprofSkill, 'Expected an untrained skill on Bard');
  // PB at L5 = 3, floor(3/2) = 1
  assert.equal(
    calculateSkillBonus(bardL5, unprofSkill),
    getAbilityMod(bardL5.abilities[unprofSkill.ability]) + 1,
    '2024 Bard L5 Jack of All Trades adds +1 to unproficient skills'
  );
  // DEX = 15 (+2) -> Initiative must be +2 ONLY (NO Jack of All Trades on Initiative in 2024 PHB!)
  assert.equal(
    calculateInitiativeBonus(bardL5),
    getAbilityMod(bardL5.abilities.dex),
    '2024 Bard Jack of All Trades must NOT apply to Initiative'
  );

  // 6. 2024 Ranger L6 Roving (+10 ft Speed when not in heavy armor)
  const rangerDraft = createInitialBuilderDraft('5e-2024');
  rangerDraft.raceId = '5e24-human';
  rangerDraft.classId = '5e24-ranger';
  rangerDraft.backgroundId = 'bg-5e24-guide';
  rangerDraft.level = 6;
  const rangerL6 = buildCharacterFromWizard(rangerDraft);
  rangerL6.armor = { ...rangerL6.armor, category: 'medium' };
  assert.equal(calculateEffectiveSpeed(rangerL6), 40, '2024 Ranger L6 Roving grants +10 ft Speed in non-heavy armor');
  rangerL6.armor = { ...rangerL6.armor, category: 'heavy' };
  assert.equal(calculateEffectiveSpeed(rangerL6), 30, '2024 Ranger L6 Roving does NOT apply in heavy armor');

  // 7. 2024 Draconic Sorcery: Unarmored AC = 10 + DEX + CHA & HP parity (L1→L20 vs direct L20 build)
  const dracSub = getSubclassesForClass('5e24-sorcerer').find((s) =>
    s.name.toLowerCase().includes('draconic')
  )!;
  assert.ok(dracSub, 'Expected Draconic Sorcery subclass in 5e-2024');
  const sorcDraft = createInitialBuilderDraft('5e-2024');
  sorcDraft.raceId = '5e24-human';
  sorcDraft.classId = '5e24-sorcerer';
  sorcDraft.backgroundId = 'bg-5e24-entertainer'; // str, dex, cha
  sorcDraft.baseAbilities = { str: 8, dex: 14, con: 14, int: 10, wis: 10, cha: 16 };
  sorcDraft.bgAbilitySpread = '2-1';
  sorcDraft.bgPrimaryAbility = 'cha';
  sorcDraft.bgSecondaryAbility = 'dex';
  sorcDraft.level = 1;
  let sorcLeveled = buildCharacterFromWizard(sorcDraft);
  for (let lvl = 2; lvl <= 20; lvl += 1) {
    const { selection } = makeAutoLevelUpSelection(sorcLeveled, '5e24-sorcerer', {
      preferredSubclassId: dracSub.id,
      avoidConBoost: true,
    });
    if (selection.asiOrFeatMode === 'asi') {
      selection.asiPrimary = 'int';
      selection.asiSecondary = 'int';
    }
    sorcLeveled = applyLevelUp(sorcLeveled, selection);
  }
  sorcLeveled.armor = { ...sorcLeveled.armor, category: 'unarmored', baseAc: 10, shieldBonus: 0, itemBonus: 0 };
  // DEX 15 (+2), CHA 18 (+4) -> 2024 Draconic Resilience AC = 10 + 2 + 4 = 16!
  assert.equal(
    calculateArmorClass(sorcLeveled).standard,
    10 + getAbilityMod(sorcLeveled.abilities.dex) + getAbilityMod(sorcLeveled.abilities.cha),
    '2024 Draconic Sorcery AC must be 10 + DEX + CHA'
  );
  // Direct L20 build parity check (CON unchanged at 14 -> +2)
  const sorcDirectDraft = { ...sorcDraft, level: 20, subclassId: dracSub.id };
  const sorcDirect = buildCharacterFromWizard(sorcDirectDraft);
  assert.equal(
    sorcLeveled.hp.max,
    sorcDirect.hp.max,
    `2024 Draconic Sorcery L1→L20 HP (${sorcLeveled.hp.max}) must match direct L20 build HP (${sorcDirect.hp.max})`
  );
});

test('5e-2024 Full Cartesian Simulation: All 58 Species × All 13 Classes = 754 Builds L1 → L20', () => {
  const races = getRacesForSystem('5e-2024');
  const classes = getClassesForSystem('5e-2024');
  assert.equal(races.length * classes.length, 754);

  let totalBuilds = 0;
  let totalLevelSteps = 0;

  for (const race of races) {
    for (const cls of classes) {
      const draft = createInitialBuilderDraft('5e-2024');
      draft.raceId = race.id;
      draft.classId = cls.id;
      draft.backgroundId = 'bg-5e24-soldier';
      draft.level = 1;
      let char = buildCharacterFromWizard(draft);
      assertValid55eSheet(char, `${race.name}/${cls.name} L1`, 1);
      totalLevelSteps += 1;

      for (let targetLvl = 2; targetLvl <= 20; targetLvl += 1) {
        const { selection } = makeAutoLevelUpSelection(char, cls.id);
        const prevHp = char.hp.max;
        char = applyLevelUp(char, selection);
        assertValid55eSheet(char, `${race.name}/${cls.name} L${targetLvl}`, targetLvl);
        assert.ok(
          char.hp.max >= prevHp + 1,
          `${race.name}/${cls.name} L${targetLvl}: HP failed to increase (${prevHp} -> ${char.hp.max})`
        );
        totalLevelSteps += 1;
      }
      totalBuilds += 1;
    }
  }

  assert.equal(totalBuilds, 754);
  assert.equal(totalLevelSteps, 754 * 20);
});

test('5e-2024 Conditions, 2024 Exhaustion (1–6: -2N d20 & -5N ft Speed), Alert (+PB Init), Bloodied & Concentration', () => {
  const draft = createInitialBuilderDraft('5e-2024');
  draft.raceId = '5e24-human';
  draft.classId = '5e24-fighter';
  draft.backgroundId = 'bg-5e24-soldier';
  draft.baseAbilities = { str: 16, dex: 14, con: 14, int: 10, wis: 12, cha: 10 };
  draft.bgAbilitySpread = '2-1';
  draft.bgPrimaryAbility = 'str';
  draft.bgSecondaryAbility = 'con';
  draft.level = 9; // PB = +4
  const base = buildCharacterFromWizard(draft);
  base.feats = []; // clean baseline
  const baseInit = calculateInitiativeBonus(base); // DEX +2
  assert.equal(baseInit, 2);

  // 1. 2024 Alert Origin Feat grants +PB (NOT flat +5) to Initiative
  const withAlert: CharacterSheet = { ...base, feats: ['Alert'] };
  assert.equal(
    calculateInitiativeBonus(withAlert),
    2 + get5eProficiencyBonus(9), // 2 + 4 = 6
    '2024 Alert feat must grant +PB (+4 at L9) to Initiative'
  );

  // 2. 2024 Exhaustion Tiers 1 through 6: -2*N to ALL D20 Tests (skill, save, attack, init) & -5*N ft Speed; Death at 6
  const baseSkill = calculateSkillBonus(base, base.skills[0]);
  const baseSave = calculateSaveBonus(base, base.saves[0]);
  const baseAtk = calculateWeaponAttack(base, base.weapons[0]).primaryBonus;

  for (let exLvl = 1; exLvl <= 6; exLvl += 1) {
    const exChar: CharacterSheet = {
      ...base,
      conditions: [{ name: 'Exhaustion', value: exLvl }],
    };
    const stats = calculate5e2024CombatStats(exChar);
    assert.equal(stats.conditions.exhaustionLevel, exLvl);
    assert.equal(stats.conditions.d20Penalty, exLvl * 2);
    assert.equal(stats.conditions.speedPenaltyFt, exLvl * 5);
    assert.equal(stats.conditions.isDead, exLvl === 6);
    assert.equal(stats.effectiveSpeed, Math.max(0, base.speed - exLvl * 5));
    assert.equal(calculateSkillBonus(exChar, exChar.skills[0]), baseSkill - exLvl * 2);
    assert.equal(calculateSaveBonus(exChar, exChar.saves[0]), baseSave - exLvl * 2);
    assert.equal(calculateWeaponAttack(exChar, exChar.weapons[0]).primaryBonus, baseAtk - exLvl * 2);
    assert.equal(calculateInitiativeBonus(exChar), baseInit - exLvl * 2);
  }

  // 3. Speed-zero conditions halt movement completely
  for (const condName of ['Grappled', 'Restrained', 'Paralyzed', 'Petrified', 'Stunned', 'Unconscious']) {
    const halted: CharacterSheet = { ...base, conditions: [{ name: condName, value: 1 }] };
    assert.equal(
      calculateEffectiveSpeed(halted),
      0,
      `2024 ${condName} must reduce Effective Speed to 0 ft`
    );
  }

  // 4. Incapacitated / Paralyzed / Stunned / Unconscious break Concentration
  const concentrating: CharacterSheet = {
    ...base,
    conditions: [{ name: 'Concentrating', value: 1 }],
  };
  assert.equal(calculate5e2024CombatStats(concentrating).conditions.isConcentrating, true);

  const brokenConc: CharacterSheet = {
    ...base,
    conditions: [
      { name: 'Concentrating', value: 1 },
      { name: 'Stunned', value: 1 },
    ],
  };
  assert.equal(calculate5e2024CombatStats(brokenConc).conditions.isIncapacitated, true);
  assert.equal(calculate5e2024CombatStats(brokenConc).conditions.isConcentrating, false);

  // 5. Bloodied state (<= floor(maxHp / 2))
  assert.equal(calculate5e2024CombatStats(base).isBloodied, false);
  const bloodiedChar: CharacterSheet = {
    ...base,
    hp: { ...base.hp, current: Math.floor(base.hp.max / 2) },
  };
  assert.equal(calculate5e2024CombatStats(bloodiedChar).isBloodied, true);
});
