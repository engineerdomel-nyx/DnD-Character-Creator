import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  BACKGROUND_OPTIONS,
  CLASS_OPTIONS,
  RACE_OPTIONS,
  SUBCLASS_OPTIONS,
} from '../data/characterBuilderData.ts';
import {
  FEAT_OPTIONS,
  getClassProgressionFeatures,
  MULTICLASS_RULES,
} from '../data/levelUpData.ts';
import {
  getPf2eProgressionProfile,
  PF2E_CLASS_OPTIONS,
  PF2E_CLASS_PROGRESSION_PROFILES,
  resolvePf2eRankAtLevel,
} from '../data/pf2eClassesData.ts';
import { PF2E_CONDITIONS_CATALOG } from '../data/pf2eConditionsData.ts';
import type { AbilityKey, CharacterSheet } from '../types/ttrpg.ts';
import { computeFeatAllocation } from './builderWizardLogic.ts';
import {
  buildCharacterFromWizard,
  createInitialBuilderDraft,
} from './characterBuilder.ts';
import {
  applyLevelUp,
  evaluateMulticlassEligibility,
  getLevelUpPreview,
} from './levelUp.ts';
import {
  calculateArmorClass,
  calculateEffectiveSpeed,
  calculateInitiativeBonus,
  calculatePf2eCombatStats,
  calculateSaveBonus,
  calculateSkillBonus,
  calculateSpellcastingStats,
  calculateWeaponAttack,
  getAbilityMod,
  getPf2eConditionEffects,
} from './rulesMath.ts';

function assertPf2eSheetIntegrity(sheet: CharacterSheet, label: string) {
  assert.equal(sheet.system, 'pf2e', `${label}: system mismatch`);
  assert.ok(sheet.level >= 1 && sheet.level <= 20, `${label}: level out of range`);
  assert.ok(Number.isFinite(sheet.hp.max) && sheet.hp.max >= 1, `${label}: invalid max HP ${sheet.hp.max}`);
  assert.ok(Number.isFinite(sheet.hp.current) && sheet.hp.current >= 0, `${label}: invalid current HP`);
  assert.ok(sheet.saves.length === 3, `${label}: PF2e must have Fort/Ref/Will saves`);
  assert.ok(sheet.skills.length >= 18, `${label}: PF2e must have all 18 core skills`);
  assert.ok(sheet.weapons.length >= 1, `${label}: must have at least 1 weapon`);
  assert.ok(sheet.languages && sheet.languages.length >= 1, `${label}: must have languages`);

  const ac = calculateArmorClass(sheet);
  assert.ok(Number.isFinite(ac.standard) && ac.standard >= 5, `${label}: invalid AC ${ac.standard}`);

  const pf2Stats = calculatePf2eCombatStats(sheet);
  assert.ok(Number.isFinite(pf2Stats.perceptionBonus), `${label}: NaN perception`);
  assert.ok(Number.isFinite(pf2Stats.initiativeBonus), `${label}: NaN initiative`);
  assert.ok(Number.isFinite(pf2Stats.classDc) && pf2Stats.classDc >= 10, `${label}: invalid Class DC`);
  assert.ok(Number.isFinite(pf2Stats.effectiveMaxHp) && pf2Stats.effectiveMaxHp >= 1, `${label}: invalid effectiveMaxHp`);
  assert.equal(
    calculateInitiativeBonus(sheet),
    pf2Stats.initiativeBonus,
    `${label}: PF2e Initiative must match Perception Initiative`
  );

  for (const sv of sheet.saves) {
    assert.ok(Number.isFinite(calculateSaveBonus(sheet, sv)), `${label}: NaN save ${sv.id}`);
  }
  for (const sk of sheet.skills) {
    assert.ok(Number.isFinite(calculateSkillBonus(sheet, sk)), `${label}: NaN skill ${sk.id}`);
  }
  for (const w of sheet.weapons) {
    const atk = calculateWeaponAttack(sheet, w);
    assert.ok(Number.isFinite(atk.primaryBonus), `${label}: NaN weapon attack ${w.name}`);
    assert.equal(atk.iterativeBonuses.length, 3, `${label}: PF2e weapon must have 3 MAP attacks`);
  }
  const sp = calculateSpellcastingStats(sheet);
  assert.ok(Number.isFinite(sp.spellAttackBonus) && Number.isFinite(sp.spellSaveDc), `${label}: NaN spell stats`);
  assert.ok(Number.isFinite(calculateEffectiveSpeed(sheet)), `${label}: NaN speed`);
}

function stepPf2eToLevel20(
  lvl1: CharacterSheet,
  classId: string,
  keyAbility: AbilityKey
): CharacterSheet {
  const pf2Feats = FEAT_OPTIONS.filter((f) => f.systems.includes('pf2e'));
  const boostOrder: AbilityKey[] = Array.from(
    new Set<AbilityKey>([keyAbility, 'con', 'dex', 'wis', 'str', 'int', 'cha'])
  ).slice(0, 4);

  let curr = lvl1;
  for (let nextLvl = 2; nextLvl <= 20; nextLvl++) {
    const prevHp = curr.hp.max;
    const prevConMod = getAbilityMod(curr.abilities.con);
    const preview = getLevelUpPreview(curr, classId, false);
    assert.equal(preview.newTotalLevel, nextLvl, `${classId}: preview level mismatch at L${nextLvl}`);

    const featPick = pf2Feats[(nextLvl - 2) % pf2Feats.length]?.id;
    curr = applyLevelUp(curr, {
      targetClassId: classId,
      isNewClass: false,
      hpMode: 'fixed',
      asiOrFeatMode: 'feat',
      selectedFeatId: preview.choiceFeatures.some((f) => f.choiceKind === 'asi-feat')
        ? featPick
        : undefined,
      pf2eAbilityBoosts: nextLvl % 5 === 0 ? boostOrder : undefined,
    });

    assert.equal(curr.level, nextLvl, `${classId}: post-level-up level mismatch`);
    const newConMod = getAbilityMod(curr.abilities.con);
    if (newConMod >= prevConMod) {
      assert.ok(
        curr.hp.max > prevHp,
        `${classId}: PF2e HP must strictly increase at L${nextLvl} (${prevHp} -> ${curr.hp.max})`
      );
    }
  }
  return curr;
}

describe('Pathfinder 2e Remaster Complete Ruleset & Roster Audit', () => {
  it('includes all 27 official PF2e classes, Level-1 subclasses for every class, 53 ancestries, 24 backgrounds, and 42 conditions', () => {
    const pf2eClasses = CLASS_OPTIONS.filter((c) => c.system === 'pf2e');
    const pf2eRaces = RACE_OPTIONS.filter((r) => r.system === 'pf2e');
    const pf2eBackgrounds = BACKGROUND_OPTIONS.filter((b) => b.system === 'pf2e');
    const pf2eSubclasses = SUBCLASS_OPTIONS.filter((s) => s.system === 'pf2e');

    assert.equal(pf2eClasses.length, 27, 'Expected all 27 official PF2e classes');
    assert.equal(PF2E_CLASS_OPTIONS.length, 27);
    assert.ok(pf2eRaces.length >= 53, `Expected >= 53 PF2e ancestries, got ${pf2eRaces.length}`);
    assert.ok(pf2eBackgrounds.length >= 24, `Expected >= 24 PF2e backgrounds, got ${pf2eBackgrounds.length}`);
    assert.equal(PF2E_CONDITIONS_CATALOG.length, 42, 'Expected all 42 official PF2e Remaster conditions');

    // Unique ID checks
    assert.equal(new Set(pf2eClasses.map((c) => c.id)).size, pf2eClasses.length, 'Duplicate PF2e class ID');
    assert.equal(new Set(pf2eRaces.map((r) => r.id)).size, pf2eRaces.length, 'Duplicate PF2e ancestry ID');
    assert.equal(new Set(pf2eBackgrounds.map((b) => b.id)).size, pf2eBackgrounds.length, 'Duplicate PF2e background ID');
    assert.equal(new Set(PF2E_CONDITIONS_CATALOG.map((c) => c.id)).size, 42, 'Duplicate PF2e condition ID');

    // Every PF2e class has a progression profile, multiclass dedication rule, and >=2 Level-1 subclasses
    for (const cls of pf2eClasses) {
      assert.ok(
        PF2E_CLASS_PROGRESSION_PROFILES[cls.id],
        `Missing PF2E_CLASS_PROGRESSION_PROFILES entry for ${cls.id}`
      );
      assert.ok(
        MULTICLASS_RULES[cls.id],
        `Missing MULTICLASS_RULES dedication entry for ${cls.id}`
      );
      const classSubs = pf2eSubclasses.filter((s) => s.classId === cls.id);
      assert.ok(
        classSubs.length >= 2,
        `PF2e class ${cls.id} should have >=2 official subclasses, got ${classSubs.length}`
      );
      assert.ok(
        classSubs.every((s) => s.unlockLevel === 1),
        `PF2e class ${cls.id} subclasses should unlock at Level 1`
      );
    }

    // Every PF2e ancestry has official ancestryHp & speed
    for (const race of pf2eRaces) {
      assert.ok(
        typeof race.ancestryHp === 'number' && [6, 8, 10, 12].includes(race.ancestryHp),
        `PF2e ancestry ${race.id} has invalid ancestryHp: ${race.ancestryHp}`
      );
      assert.ok(race.speed >= 5 && race.speed <= 40, `PF2e ancestry ${race.id} speed out of range: ${race.speed}`);
    }
  });

  it('prevents cross-edition bleed across all 27 PF2e classes across Levels 1–20', () => {
    const forbidden = [
      'Second Wind',
      'Action Surge',
      'Extra Attack',
      'Cunning Action',
      'Jack of All Trades',
      'Sorcery Points',
      'Aura of Protection',
      'Indomitable',
      'Base Attack Bonus',
    ];
    for (const cls of PF2E_CLASS_OPTIONS) {
      for (let lvl = 1; lvl <= 20; lvl++) {
        const feats = getClassProgressionFeatures(cls.id, 'pf2e', lvl);
        for (const f of feats) {
          for (const bad of forbidden) {
            assert.ok(
              !f.name.includes(bad) && !f.summary.includes(bad),
              `PF2e ${cls.id} L${lvl} leaked "${bad}" in "${f.name}"`
            );
          }
          if (cls.id !== 'pf2e-fighter') {
            assert.ok(
              !f.name.includes('Weapon Mastery') && !f.summary.includes('Weapon Mastery'),
              `Non-Fighter PF2e ${cls.id} L${lvl} leaked "Weapon Mastery" in "${f.name}"`
            );
          }
        }
      }
    }
  });
});

describe('Pathfinder 2e Level 1 -> 20 Exhaustive Simulations', () => {
  it('simulates ALL 53 PF2e ancestries from Level 1 to Level 20 with exact Ancestry+Class HP parity', () => {
    const pf2eRaces = RACE_OPTIONS.filter((r) => r.system === 'pf2e');
    const fighter = CLASS_OPTIONS.find((c) => c.id === 'pf2e-fighter')!;
    const warriorBg = BACKGROUND_OPTIONS.find((b) => b.id === 'bg-pf2e-warrior')!;

    for (const race of pf2eRaces) {
      const draft = createInitialBuilderDraft('pf2e');
      draft.name = `Sim ${race.name}`;
      draft.raceId = race.id;
      draft.classId = fighter.id;
      draft.backgroundId = warriorBg.id;
      draft.level = 1;

      const lvl1 = buildCharacterFromWizard(draft);
      assertPf2eSheetIntegrity(lvl1, `race:${race.id}/L1`);
      const expectedLvl1Hp =
        (race.ancestryHp ?? 8) + Math.max(1, fighter.hitDie + getAbilityMod(lvl1.abilities.con));
      assert.equal(lvl1.hp.max, expectedLvl1Hp, `${race.id}: L1 HP mismatch`);

      const lvl20 = stepPf2eToLevel20(lvl1, fighter.id, fighter.keyAbility);
      assertPf2eSheetIntegrity(lvl20, `race:${race.id}/L20`);
      assert.equal(lvl20.level, 20);
      assert.equal(lvl20.weapons[0].proficiencyRank, 'legendary', `${race.id} Fighter L20 must be Legendary weapons`);
    }
  });

  it('simulates ALL 27 PF2e classes and EVERY PF2e subclass from Level 1 to Level 20 verifying TEML scaling, 4-Boosts, Feats, Spell Slots, and Multiclass Dedications', () => {
    const pf2eClasses = CLASS_OPTIONS.filter((c) => c.system === 'pf2e');
    const human = RACE_OPTIONS.find((r) => r.id === 'pf2e-human')!;
    const bg = BACKGROUND_OPTIONS.find((b) => b.system === 'pf2e')!;

    for (const cls of pf2eClasses) {
      const profile = getPf2eProgressionProfile(cls.id);
      const subs = SUBCLASS_OPTIONS.filter((s) => s.system === 'pf2e' && s.classId === cls.id);

      // Verify Feat Allocation honors Level 1 Class Feat rule
      const alloc1 = computeFeatAllocation({ system: 'pf2e', race: human, cls, level: 1 });
      const hasL1ClassFeat = alloc1.standaloneSlots.some((s) => s.slotKey === 'pf2e-class-1');
      assert.equal(
        hasL1ClassFeat,
        Boolean(profile.grantsLevel1ClassFeat),
        `${cls.id}: Level 1 Class Feat slot mismatch`
      );

      for (const sub of subs) {
        const draft = createInitialBuilderDraft('pf2e');
        draft.name = `${cls.name} — ${sub.name}`;
        draft.raceId = human.id;
        draft.classId = cls.id;
        draft.subclassId = sub.id;
        draft.backgroundId = bg.id;
        draft.level = 1;

        const lvl1 = buildCharacterFromWizard(draft);
        assertPf2eSheetIntegrity(lvl1, `${cls.id}/${sub.id}/L1`);
        assert.equal(lvl1.subclassName, sub.name, `${cls.id}: subclass not applied at L1`);

        const lvl20 = stepPf2eToLevel20(lvl1, cls.id, cls.keyAbility);
        assertPf2eSheetIntegrity(lvl20, `${cls.id}/${sub.id}/L20`);

        // Verify Level-20 TEML proficiency ranks match official profile
        assert.equal(
          lvl20.armor.armorProficiency,
          resolvePf2eRankAtLevel(profile.armor, 20, 'trained'),
          `${cls.id}: L20 armor proficiency mismatch`
        );
        assert.equal(
          lvl20.weapons[0].proficiencyRank,
          resolvePf2eRankAtLevel(profile.weapon, 20, 'trained'),
          `${cls.id}: L20 weapon proficiency mismatch`
        );
        const fort = lvl20.saves.find((s) => s.id === 'fort')!;
        const ref = lvl20.saves.find((s) => s.id === 'ref')!;
        const will = lvl20.saves.find((s) => s.id === 'will')!;
        assert.equal(fort.rank, resolvePf2eRankAtLevel(profile.saves.fort, 20, 'trained'), `${cls.id}: L20 Fort mismatch`);
        assert.equal(ref.rank, resolvePf2eRankAtLevel(profile.saves.ref, 20, 'trained'), `${cls.id}: L20 Ref mismatch`);
        assert.equal(will.rank, resolvePf2eRankAtLevel(profile.saves.will, 20, 'trained'), `${cls.id}: L20 Will mismatch`);

        const perc = lvl20.skills.find((s) => s.id === 'perception')!;
        assert.equal(
          perc.rank,
          resolvePf2eRankAtLevel(profile.perception, 20, 'trained'),
          `${cls.id}: L20 Perception rank mismatch`
        );

        if (profile.spellcastingMode !== 'none') {
          assert.equal(
            lvl20.castingProficiency,
            resolvePf2eRankAtLevel(profile.casting, 20, 'untrained'),
            `${cls.id}: L20 casting proficiency mismatch`
          );
        }

        // Verify exact Level-20 Spell Slots by spellcastingMode
        if (profile.spellcastingMode === 'full-3') {
          assert.equal(lvl20.spellSlots.length, 10, `${cls.id}: full-3 must have ranks 1-10 at L20`);
          assert.equal(lvl20.spellSlots[0].max, 3, `${cls.id}: full-3 rank 1 should have 3 slots`);
          assert.equal(lvl20.spellSlots[9].max, 1, `${cls.id}: full-3 rank 10 should have 1 slot`);
        } else if (profile.spellcastingMode === 'full-4') {
          assert.equal(lvl20.spellSlots.length, 10, `${cls.id}: full-4 must have ranks 1-10 at L20`);
          assert.equal(lvl20.spellSlots[0].max, 4, `${cls.id}: full-4 rank 1 should have 4 slots`);
          assert.equal(lvl20.spellSlots[9].max, 1, `${cls.id}: full-4 rank 10 should have 1 slot`);
        } else if (profile.spellcastingMode === 'psychic-2') {
          assert.equal(lvl20.spellSlots.length, 10, `${cls.id}: psychic-2 must have ranks 1-10 at L20`);
          assert.equal(lvl20.spellSlots[0].max, 2, `${cls.id}: psychic-2 rank 1 should have 2 slots`);
          assert.equal(lvl20.spellSlots[9].max, 1, `${cls.id}: psychic-2 rank 10 should have 1 slot`);
        } else if (profile.spellcastingMode === 'bounded') {
          assert.deepEqual(
            lvl20.spellSlots.map((s) => [s.level, s.max]),
            [
              [8, 2],
              [9, 2],
            ],
            `${cls.id}: bounded caster at L20 must have 2×R8 and 2×R9`
          );
        } else {
          assert.equal(lvl20.spellSlots.length, 0, `${cls.id}: non-slot class must have 0 spell slots at L20`);
        }

        // Direct Level-20 build parity check (once per class on first subclass)
        if (sub.id === subs[0].id) {
          const directDraft = createInitialBuilderDraft('pf2e');
          directDraft.name = `Direct20 ${cls.name}`;
          directDraft.raceId = human.id;
          directDraft.classId = cls.id;
          directDraft.subclassId = sub.id;
          directDraft.backgroundId = bg.id;
          directDraft.level = 20;
          const direct20 = buildCharacterFromWizard(directDraft);
          assertPf2eSheetIntegrity(direct20, `${cls.id}/direct20`);
          assert.deepEqual(direct20.spellSlots, lvl20.spellSlots, `${cls.id}: direct20 spellSlots diverged`);
          assert.equal(direct20.armor.armorProficiency, lvl20.armor.armorProficiency, `${cls.id}: direct20 armor rank diverged`);
          assert.equal(direct20.weapons[0].proficiencyRank, lvl20.weapons[0].proficiencyRank, `${cls.id}: direct20 weapon rank diverged`);
        }
      }

      // Multiclass Archetype Dedication eligibility & application check (using a L19 char with all stats 18)
      const highStatChar: CharacterSheet = {
        ...buildCharacterFromWizard({
          ...createInitialBuilderDraft('pf2e'),
          name: 'Dedication Tester',
          raceId: human.id,
          classId: cls.id === 'pf2e-fighter' ? 'pf2e-cleric' : 'pf2e-fighter',
          level: 1,
        }),
        abilities: { str: 18, dex: 18, con: 18, int: 18, wis: 18, cha: 18 },
      };
      const mcCheck = evaluateMulticlassEligibility(highStatChar, cls);
      assert.equal(mcCheck.prereqMet, true, `${cls.id}: Dedication prereq should be met with 18 all stats`);
      const afterDed = applyLevelUp(highStatChar, {
        targetClassId: cls.id,
        isNewClass: true,
        hpMode: 'fixed',
      });
      assert.equal(afterDed.level, 2);
      assert.ok(
        afterDed.features.some((f) => f.name.includes('Dedication')),
        `${cls.id}: PF2e multiclassing must grant Dedication feature`
      );
    }
  });

  it('runs FULL CARTESIAN simulation across ALL 53 PF2e ancestries × ALL 27 PF2e classes (1,431 builds) from Level 1 to Level 20', () => {
    const pf2eRaces = RACE_OPTIONS.filter((r) => r.system === 'pf2e');
    const pf2eClasses = CLASS_OPTIONS.filter((c) => c.system === 'pf2e');
    const pf2eBgs = BACKGROUND_OPTIONS.filter((b) => b.system === 'pf2e');
    let totalBuilds = 0;

    for (let rIdx = 0; rIdx < pf2eRaces.length; rIdx++) {
      const race = pf2eRaces[rIdx];
      const bg = pf2eBgs[rIdx % pf2eBgs.length];
      for (const cls of pf2eClasses) {
        const draft = createInitialBuilderDraft('pf2e');
        draft.name = `${race.id}-${cls.id}`;
        draft.raceId = race.id;
        draft.classId = cls.id;
        draft.backgroundId = bg.id;
        draft.level = 1;

        const lvl1 = buildCharacterFromWizard(draft);
        let curr = lvl1;
        for (let nextLvl = 2; nextLvl <= 20; nextLvl++) {
          const boostList: AbilityKey[] | undefined =
            nextLvl % 5 === 0
              ? Array.from(new Set<AbilityKey>([cls.keyAbility, 'con', 'dex', 'wis', 'str'])).slice(0, 4)
              : undefined;
          curr = applyLevelUp(curr, {
            targetClassId: cls.id,
            isNewClass: false,
            hpMode: 'fixed',
            pf2eAbilityBoosts: boostList,
          });
        }

        assert.equal(curr.level, 20, `${race.id}×${cls.id}: failed to reach L20`);
        assert.ok(Number.isFinite(curr.hp.max) && curr.hp.max > lvl1.hp.max, `${race.id}×${cls.id}: invalid HP progression`);
        const ac = calculateArmorClass(curr);
        assert.ok(Number.isFinite(ac.standard) && ac.standard >= 20, `${race.id}×${cls.id}: L20 AC too low (${ac.standard})`);
        const stats = calculatePf2eCombatStats(curr);
        assert.ok(Number.isFinite(stats.classDc) && stats.classDc >= 25, `${race.id}×${cls.id}: L20 Class DC invalid`);
        totalBuilds++;
      }
    }

    assert.equal(totalBuilds, pf2eRaces.length * pf2eClasses.length);
    assert.ok(totalBuilds >= 1431, `Expected >= 1,431 simulated L1->L20 PF2e builds, ran ${totalBuilds}`);
  });
});

describe('Pathfinder 2e Remaster 42 Conditions & Non-Stacking Rules Math', () => {
  it('enforces strict PF2e non-stacking status & circumstance penalties across AC, Saves, Skills, Attacks, Spell DC, HP, Speed, and Actions/Turn', () => {
    const draft = createInitialBuilderDraft('pf2e');
    draft.name = 'Conditions Test Paladin';
    draft.raceId = 'pf2e-human';
    draft.classId = 'pf2e-fighter';
    draft.level = 10;
    const baseChar = buildCharacterFromWizard(draft);
    const cleanAc = calculateArmorClass(baseChar).standard;
    const cleanFort = calculateSaveBonus(baseChar, baseChar.saves.find((s) => s.id === 'fort')!);
    const cleanRef = calculateSaveBonus(baseChar, baseChar.saves.find((s) => s.id === 'ref')!);
    const cleanWill = calculateSaveBonus(baseChar, baseChar.saves.find((s) => s.id === 'will')!);
    const cleanAtk = calculateWeaponAttack(baseChar, baseChar.weapons[0]);
    const cleanSpeed = calculateEffectiveSpeed(baseChar);

    // 1. Non-stacking status penalties: Frightened 2 + Sickened 1 => -2 status (NOT -3!)
    const frightSick: CharacterSheet = {
      ...baseChar,
      conditions: [
        { name: 'Frightened', value: 2 },
        { name: 'Sickened', value: 1 },
      ],
    };
    assert.equal(calculateArmorClass(frightSick).standard, cleanAc - 2);
    assert.equal(calculateSaveBonus(frightSick, frightSick.saves.find((s) => s.id === 'fort')!), cleanFort - 2);
    assert.equal(calculateSaveBonus(frightSick, frightSick.saves.find((s) => s.id === 'will')!), cleanWill - 2);

    // 2. Non-stacking circumstance AC penalties: Off-Guard + Prone + Grabbed => -2 AC (NOT -6!), Prone -2 Atk
    const offGuardStack: CharacterSheet = {
      ...baseChar,
      conditions: [
        { name: 'Off-Guard', value: 1 },
        { name: 'Prone', value: 1 },
        { name: 'Grabbed', value: 1 },
      ],
    };
    assert.equal(calculateArmorClass(offGuardStack).standard, cleanAc - 2);
    assert.equal(calculateWeaponAttack(offGuardStack, offGuardStack.weapons[0]).primaryBonus, cleanAtk.primaryBonus - 2);

    // 3. Different penalty types DO stack: Frightened 2 (-2 status) + Off-Guard (-2 circumstance) => -4 AC
    const mixedTypes: CharacterSheet = {
      ...baseChar,
      conditions: [
        { name: 'Frightened', value: 2 },
        { name: 'Off-Guard', value: 1 },
      ],
    };
    assert.equal(calculateArmorClass(mixedTypes).standard, cleanAc - 4);

    // 4. Clumsy 2 + Frightened 1 => Reflex/AC take -2 (max), Fort/Will take -1
    const clumsyFright: CharacterSheet = {
      ...baseChar,
      conditions: [
        { name: 'Clumsy', value: 2 },
        { name: 'Frightened', value: 1 },
      ],
    };
    assert.equal(calculateArmorClass(clumsyFright).standard, cleanAc - 2);
    assert.equal(calculateSaveBonus(clumsyFright, clumsyFright.saves.find((s) => s.id === 'ref')!), cleanRef - 2);
    assert.equal(calculateSaveBonus(clumsyFright, clumsyFright.saves.find((s) => s.id === 'fort')!), cleanFort - 1);

    // 5. Enfeebled 2 => -2 STR melee attack AND -2 STR melee damage
    const enfeebled: CharacterSheet = {
      ...baseChar,
      conditions: [{ name: 'Enfeebled', value: 2 }],
    };
    const enfAtk = calculateWeaponAttack(enfeebled, enfeebled.weapons[0]);
    assert.equal(enfAtk.primaryBonus, cleanAtk.primaryBonus - 2);
    assert.equal(enfAtk.damageMod, cleanAtk.damageMod - 2);

    // 6. Drained 2 at Level 10 => -2 Fortitude AND -20 Effective Max HP
    const drained: CharacterSheet = {
      ...baseChar,
      conditions: [{ name: 'Drained', value: 2 }],
    };
    assert.equal(calculateSaveBonus(drained, drained.saves.find((s) => s.id === 'fort')!), cleanFort - 2);
    const drainedStats = calculatePf2eCombatStats(drained);
    assert.equal(drainedStats.drainedHpLoss, 20);
    assert.equal(drainedStats.effectiveMaxHp, Math.max(1, baseChar.hp.max - 20));

    // 7. Stupefied 2 on Wizard => -2 Spell Attack, -2 Spell DC, -2 Will
    const wizDraft = createInitialBuilderDraft('pf2e');
    wizDraft.name = 'Stupefied Wizard';
    wizDraft.classId = 'pf2e-wizard';
    wizDraft.level = 10;
    const baseWiz = buildCharacterFromWizard(wizDraft);
    const cleanSp = calculateSpellcastingStats(baseWiz);
    const stupWiz: CharacterSheet = {
      ...baseWiz,
      conditions: [{ name: 'Stupefied', value: 2 }],
    };
    const stupSp = calculateSpellcastingStats(stupWiz);
    assert.equal(stupSp.spellAttackBonus, cleanSp.spellAttackBonus - 2);
    assert.equal(stupSp.spellSaveDc, cleanSp.spellSaveDc - 2);

    // 8. Actions/Turn: Slowed 2 + Stunned 1 => max(2,1) = 1 action; + Quickened => 2 actions; Paralyzed => 0 actions
    const slowStun = getPf2eConditionEffects({
      system: 'pf2e',
      level: 10,
      conditions: [
        { name: 'Slowed', value: 2 },
        { name: 'Stunned', value: 1 },
      ],
    });
    assert.equal(slowStun.actionsPerTurn, 1);

    const slowQuick = getPf2eConditionEffects({
      system: 'pf2e',
      level: 10,
      conditions: [
        { name: 'Slowed', value: 2 },
        { name: 'Quickened', value: 1 },
      ],
    });
    assert.equal(slowQuick.actionsPerTurn, 2);

    const para = getPf2eConditionEffects({
      system: 'pf2e',
      level: 10,
      conditions: [{ name: 'Paralyzed', value: 1 }],
    });
    assert.equal(para.actionsPerTurn, 0);

    // 9. Encumbered => Clumsy 1 (-1 AC) + -10 ft speed
    const enc: CharacterSheet = {
      ...baseChar,
      conditions: [{ name: 'Encumbered', value: 1 }],
    };
    assert.equal(calculateArmorClass(enc).standard, cleanAc - 1);
    assert.equal(calculateEffectiveSpeed(enc), Math.max(0, cleanSpeed - 10));

    // 10. Doomed 2 => Max Dying = 2 (4 - 2)
    const doomed: CharacterSheet = {
      ...baseChar,
      conditions: [{ name: 'Doomed', value: 2 }],
    };
    assert.equal(calculatePf2eCombatStats(doomed).maxDying, 2);

    // 11. Sweep ALL 42 PF2e conditions individually — zero NaN or crashes
    for (const cond of PF2E_CONDITIONS_CATALOG) {
      const tested: CharacterSheet = {
        ...baseChar,
        conditions: [{ name: cond.name, value: cond.hasValue ? 2 : 1 }],
      };
      assertPf2eSheetIntegrity(tested, `cond:${cond.id}`);
    }
  });
});
