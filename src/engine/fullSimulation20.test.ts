import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  BACKGROUND_OPTIONS,
  CLASS_OPTIONS,
  RACE_OPTIONS,
  SUBCLASS_OPTIONS,
} from '../data/characterBuilderData.ts';
import {
  PF1E_ALL_CONDITION_NAMES,
  PF1E_CONDITION_COMPENDIUM_ENTRIES,
  PF1E_CONDITIONS_CATALOG,
} from '../data/pf1eConditionsData.ts';
import {
  buildCharacterFromWizard,
  createInitialBuilderDraft,
} from './characterBuilder.ts';
import { rollCryptoD20, rollCryptoDie } from './diceRandom.ts';
import { applyLevelUp, getLevelUpPreview } from './levelUp.ts';
import {
  calculateArmorClass,
  calculateEffectiveSpeed,
  calculateInitiativeBonus,
  calculatePf1eCombatStats,
  calculateSaveBonus,
  calculateSkillBonus,
  calculateSpellcastingStats,
  calculateWeaponAttack,
} from './rulesMath.ts';
import type { CharacterSheet, GameSystem } from '../types/ttrpg.ts';

function assertSheetIntegrity(sheet: CharacterSheet, label: string) {
  assert.ok(sheet.hp.max >= 1 && Number.isFinite(sheet.hp.max), `${label}: invalid max HP ${sheet.hp.max}`);
  assert.ok(sheet.hp.current >= 0 && sheet.hp.current <= sheet.hp.max, `${label}: invalid current HP`);
  const ac = calculateArmorClass(sheet);
  assert.ok(Number.isFinite(ac.standard) && ac.standard >= 5 && ac.standard <= 65, `${label}: invalid AC ${ac.standard}`);
  assert.ok(sheet.saves.length >= 3, `${label}: missing saves`);
  for (const sv of sheet.saves) {
    const val = calculateSaveBonus(sheet, sv);
    assert.ok(Number.isFinite(val), `${label}: NaN save ${sv.name}`);
  }
  assert.ok(sheet.skills.length >= 16, `${label}: incomplete skills (${sheet.skills.length})`);
  for (const sk of sheet.skills) {
    const val = calculateSkillBonus(sheet, sk);
    assert.ok(Number.isFinite(val), `${label}: NaN skill ${sk.name}`);
  }
  for (const w of sheet.weapons) {
    const atk = calculateWeaponAttack(sheet, w);
    assert.ok(Number.isFinite(atk.primaryBonus), `${label}: NaN weapon attack ${w.name}`);
    assert.ok(Number.isFinite(atk.damageMod), `${label}: NaN weapon damage ${w.name}`);
  }
  const spellStats = calculateSpellcastingStats(sheet);
  assert.ok(Number.isFinite(spellStats.spellAttackBonus), `${label}: NaN spell attack`);
  assert.ok(Number.isFinite(spellStats.spellSaveDc), `${label}: NaN spell DC`);
  assert.ok(Number.isFinite(calculateInitiativeBonus(sheet)), `${label}: NaN initiative`);
  assert.ok(calculateEffectiveSpeed(sheet) >= 5, `${label}: invalid speed`);
  assert.ok((sheet.languages?.length ?? 0) >= 1, `${label}: missing languages`);
  if (sheet.system === 'pf1e') {
    assert.equal(sheet.subclassName, undefined, `${label}: PF1e must not have subclassName`);
    for (const cl of sheet.classLevels ?? []) {
      assert.equal(cl.subclassId, undefined, `${label}: PF1e classLevel must not have subclassId`);
      assert.equal(cl.subclassName, undefined, `${label}: PF1e classLevel must not have subclassName`);
    }
    const pf1Stats = calculatePf1eCombatStats(sheet);
    assert.ok(Number.isFinite(pf1Stats.cmb), `${label}: NaN PF1e CMB`);
    assert.ok(Number.isFinite(pf1Stats.cmd), `${label}: NaN PF1e CMD`);
    assert.ok(Number.isFinite(pf1Stats.concentrationBonus), `${label}: NaN PF1e Concentration`);
    assert.ok(pf1Stats.bab >= 0 && pf1Stats.bab <= 20, `${label}: invalid PF1e BAB ${pf1Stats.bab}`);
  }
}

function stepToLevel20(
  initial: CharacterSheet,
  classId: string,
  keyAbility: 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha'
): CharacterSheet {
  let current = initial;
  const subOpt =
    current.system === 'pf1e'
      ? undefined
      : SUBCLASS_OPTIONS.find((s) => s.classId === classId);

  for (let targetLvl = 2; targetLvl <= 20; targetLvl++) {
    const prevHp = current.hp.max;
    const prevAbilities = { ...current.abilities };
    const preview = getLevelUpPreview(current, classId, false);
    assert.equal(preview.newTotalLevel, targetLvl, `${classId}: preview level mismatch at ${targetLvl}`);
    const hasAsiChoice = preview.choiceFeatures.some((f) => f.choiceKind === 'asi-feat');
    const hasSubclassChoice = preview.choiceFeatures.some((f) => f.choiceKind === 'subclass');

    current = applyLevelUp(current, {
      targetClassId: classId,
      isNewClass: false,
      hpMode: 'fixed',
      subclassId: hasSubclassChoice ? subOpt?.id : undefined,
      asiOrFeatMode: hasAsiChoice ? 'asi' : undefined,
      asiPrimary: hasAsiChoice ? keyAbility : undefined,
      asiSecondary: hasAsiChoice ? keyAbility : undefined,
    });

    assert.equal(current.level, targetLvl, `${classId}: failed to reach level ${targetLvl}`);
    assert.ok(
      current.hp.max >= prevHp,
      `${classId} L${targetLvl}: HP decreased (${prevHp} -> ${current.hp.max})`
    );
    for (const ab of ['str', 'dex', 'con', 'int', 'wis', 'cha'] as const) {
      assert.ok(
        current.abilities[ab] >= prevAbilities[ab],
        `${classId} L${targetLvl}: ${ab} decreased (${prevAbilities[ab]} -> ${current.abilities[ab]})`
      );
    }
    assertSheetIntegrity(current, `${current.system}/${classId}/L${targetLvl}`);
  }
  return current;
}

describe('Exhaustive Every-Race & Every-Class Level 1 → 20 Simulation', () => {
  const systems: GameSystem[] = ['5e-2014', '5e-2024', 'pf1e', 'pf2e'];

  it('every edition has races, classes, and backgrounds', () => {
    for (const sys of systems) {
      assert.ok(RACE_OPTIONS.some((r) => r.system === sys), `${sys}: no races`);
      assert.ok(CLASS_OPTIONS.some((c) => c.system === sys), `${sys}: no classes`);
      assert.ok(BACKGROUND_OPTIONS.some((b) => b.system === sys), `${sys}: no backgrounds`);
    }
  });

  for (const sys of systems) {
    it(`[${sys}] creates & levels EVERY race from Level 1 to Level 20 cleanly`, () => {
      const races = RACE_OPTIONS.filter((r) => r.system === sys);
      const defaultClass = CLASS_OPTIONS.find((c) => c.system === sys)!;
      assert.ok(races.length > 0);

      for (const race of races) {
        const draft = createInitialBuilderDraft(sys);
        draft.name = `Sim ${race.name}`;
        draft.raceId = race.id;
        draft.classId = defaultClass.id;
        draft.level = 1;

        const lvl1 = buildCharacterFromWizard(draft);
        assert.equal(lvl1.level, 1);
        assert.equal(lvl1.biographical?.size, race.size, `${race.id}: size not propagated`);
        assertSheetIntegrity(lvl1, `${sys}/race:${race.id}/L1`);

        const lvl20 = stepToLevel20(lvl1, defaultClass.id, defaultClass.keyAbility);
        assert.equal(lvl20.level, 20);
      }
    });

    it(`[${sys}] creates & levels EVERY class from Level 1 to Level 20 with accurate spell slots & BAB`, () => {
      const classes = CLASS_OPTIONS.filter((c) => c.system === sys);
      const defaultRace = RACE_OPTIONS.find((r) => r.system === sys)!;
      assert.ok(classes.length > 0);

      for (const cls of classes) {
        const draft = createInitialBuilderDraft(sys);
        draft.name = `Sim ${cls.name}`;
        draft.raceId = defaultRace.id;
        draft.classId = cls.id;
        draft.level = 1;

        const lvl1 = buildCharacterFromWizard(draft);
        assertSheetIntegrity(lvl1, `${sys}/class:${cls.id}/L1`);

        // Verify Level-1 slot rules
        if (sys === 'pf1e' && cls.isHalfCaster && (cls.spellUnlockLevel ?? 1) >= 4) {
          assert.equal(lvl1.spellSlots.length, 0, `${cls.id}: PF1e 4-level caster must have 0 slots at L1`);
        }
        if (sys === '5e-2014' && (cls.id === '5e14-paladin' || cls.id === '5e14-ranger')) {
          assert.equal(lvl1.spellSlots.length, 0, `${cls.id}: 5e-2014 Paladin/Ranger unlocks slots at L2`);
        }
        if (sys === '5e-2024' && (cls.id === '5e24-paladin' || cls.id === '5e24-ranger')) {
          assert.equal(lvl1.spellSlots.length, 1, `${cls.id}: 5e-2024 Paladin/Ranger starts with 1st-level slots at L1`);
        }

        // Step L1 -> L20
        const lvl20 = stepToLevel20(lvl1, cls.id, cls.keyAbility);
        assert.equal(lvl20.level, 20);

        // Verify Level-20 spell slot ceilings
        const maxSlotLevel = lvl20.spellSlots.reduce((m, s) => Math.max(m, s.level), 0);
        if (sys === 'pf1e') {
          if (cls.isFullCaster) {
            assert.equal(maxSlotLevel, 9, `${cls.id}: PF1e full caster must reach 9th-level slots at L20`);
          } else if (cls.isHalfCaster && (cls.spellUnlockLevel ?? 1) >= 4) {
            assert.equal(maxSlotLevel, 4, `${cls.id}: PF1e 4-level caster must max at 4th-level slots at L20`);
          } else if (cls.isHalfCaster) {
            assert.equal(maxSlotLevel, 6, `${cls.id}: PF1e 6-level caster must max at 6th-level slots at L20`);
          } else {
            assert.equal(maxSlotLevel, 0, `${cls.id}: PF1e martial must have 0 slots at L20`);
          }
          const expectedBab =
            cls.babProgression === 'full' ? 20 : cls.babProgression === '3/4' ? 15 : 10;
          assert.equal(lvl20.bab, expectedBab, `${cls.id}: PF1e BAB mismatch at L20`);
        } else if (sys === '5e-2014' || sys === '5e-2024') {
          if (cls.id.endsWith('-warlock')) {
            assert.deepEqual(
              lvl20.spellSlots,
              [{ level: 5, max: 4, used: 0 }],
              `${cls.id}: Warlock L20 Pact Magic must be 4×5th-level slots`
            );
          } else if (cls.isFullCaster) {
            assert.equal(maxSlotLevel, 9, `${cls.id}: 5e full caster must reach 9th-level slots at L20`);
          } else if (cls.isHalfCaster) {
            assert.equal(maxSlotLevel, 5, `${cls.id}: 5e half caster must max at 5th-level slots at L20`);
          }
        } else if (sys === 'pf2e') {
          if (cls.isFullCaster) {
            assert.equal(maxSlotLevel, 10, `${cls.id}: PF2e full caster must reach 10th-rank slots at L20`);
          } else if (cls.isHalfCaster) {
            assert.equal(maxSlotLevel, 9, `${cls.id}: PF2e bounded caster (Magus) must reach 9th-rank at L20`);
            assert.equal(lvl20.spellSlots.length, 2, `${cls.id}: PF2e bounded caster keeps 2 highest ranks`);
          }
        }

        // Direct Level-20 build must match stepped L20 spell slots and BAB
        const directDraft = createInitialBuilderDraft(sys);
        directDraft.name = `Direct20 ${cls.name}`;
        directDraft.raceId = defaultRace.id;
        directDraft.classId = cls.id;
        directDraft.level = 20;
        const direct20 = buildCharacterFromWizard(directDraft);
        assertSheetIntegrity(direct20, `${sys}/direct20:${cls.id}`);
        assert.deepEqual(
          direct20.spellSlots,
          lvl20.spellSlots,
          `${cls.id}: direct L20 spellSlots diverged from stepped L1->L20`
        );
        if (sys === 'pf1e') {
          assert.equal(direct20.bab, lvl20.bab, `${cls.id}: direct L20 BAB diverged`);
        }
      }
    });
  }
});

describe('Cryptographic Dice Engine & Pathfinder 1e Complete Ruleset', () => {
  it('rollCryptoD20 and rollCryptoDie produce unbiased uniform values across full range', () => {
    const d20Counts = new Array(21).fill(0);
    const N = 10000;
    for (let i = 0; i < N; i++) {
      const r = rollCryptoD20();
      assert.ok(Number.isInteger(r) && r >= 1 && r <= 20, `d20 out of range: ${r}`);
      d20Counts[r]++;
    }
    const expected = N / 20;
    let chiSq = 0;
    for (let face = 1; face <= 20; face++) {
      assert.ok(d20Counts[face] > 0, `d20 face ${face} never rolled`);
      chiSq += ((d20Counts[face] - expected) ** 2) / expected;
    }
    // 19 degrees of freedom: p < 0.0001 threshold is ~50; uniform crypto RNG stays well below 60
    assert.ok(chiSq < 60, `d20 distribution looks biased (chiSq=${chiSq.toFixed(2)})`);

    const d6Seen = new Set<number>();
    for (let i = 0; i < 600; i++) {
      const r = rollCryptoDie(6);
      assert.ok(r >= 1 && r <= 6);
      d6Seen.add(r);
    }
    assert.equal(d6Seen.size, 6);
  });

  it('includes all 34 official PF1e conditions + Compendium entries and calculates full mechanical penalties', () => {
    assert.ok(PF1E_CONDITIONS_CATALOG.length >= 34, `Expected >= 34 PF1e conditions, got ${PF1E_CONDITIONS_CATALOG.length}`);
    assert.ok(PF1E_ALL_CONDITION_NAMES.includes('Blinded'));
    assert.ok(PF1E_ALL_CONDITION_NAMES.includes('Staggered'));
    assert.ok(PF1E_ALL_CONDITION_NAMES.includes('Nauseated'));
    assert.ok(PF1E_ALL_CONDITION_NAMES.includes('Energy Drained'));
    assert.ok(PF1E_ALL_CONDITION_NAMES.includes('Exhausted'));
    assert.ok(PF1E_CONDITION_COMPENDIUM_ENTRIES.length >= 34);

    const draft = createInitialBuilderDraft('pf1e');
    draft.name = 'Valeros Audit';
    draft.raceId = 'pf1e-halfling'; // Small size (+1 AC/Atk, -1 CMB/CMD)
    draft.classId = 'pf1e-fighter';
    draft.level = 5;
    const baseSheet = buildCharacterFromWizard(draft);

    const baseStats = calculatePf1eCombatStats(baseSheet);
    const baseAc = calculateArmorClass(baseSheet);
    const baseAtk = calculateWeaponAttack(baseSheet, baseSheet.weapons[0]);
    const baseFort = calculateSaveBonus(baseSheet, baseSheet.saves[0]);

    assert.equal(baseStats.sizeModAcAtk, 1, 'Small PF1e character should have +1 size mod');
    assert.ok(baseStats.armorCheckPenalty < 0, 'Armored PF1e Fighter should have negative Armor Check Penalty');
    assert.ok(baseStats.arcaneSpellFailure > 0, 'Armored PF1e Fighter should have Arcane Spell Failure %');
    assert.ok(baseAc.touch! <= baseAc.standard, 'Touch AC should be <= Total AC');
    assert.ok(baseAc.flatFooted! <= baseAc.standard, 'Flat-Footed AC should be <= Total AC');

    // Apply Shaken + Sickened + Blinded
    const debuffed: CharacterSheet = {
      ...baseSheet,
      conditions: [
        { name: 'Shaken' },
        { name: 'Sickened' },
        { name: 'Blinded' },
      ],
    };
    const debuffedAc = calculateArmorClass(debuffed);
    const debuffedAtk = calculateWeaponAttack(debuffed, debuffed.weapons[0]);
    const debuffedFort = calculateSaveBonus(debuffed, debuffed.saves[0]);

    assert.equal(debuffedAtk.primaryBonus, baseAtk.primaryBonus - 4, 'Shaken (-2) + Sickened (-2) = -4 attack');
    assert.equal(debuffedAtk.damageMod, baseAtk.damageMod - 2, 'Sickened applies -2 weapon damage');
    assert.equal(debuffedFort, baseFort - 4, 'Shaken (-2) + Sickened (-2) = -4 saves');
    assert.ok(debuffedAc.standard <= baseAc.standard - 2, 'Blinded imposes -2 AC and denies Dex');

    // Apply Hasted
    const hasted: CharacterSheet = {
      ...baseSheet,
      conditions: [{ name: 'Hasted' }],
    };
    assert.equal(calculateArmorClass(hasted).standard, baseAc.standard + 1, 'Hasted adds +1 dodge AC');
    assert.equal(
      calculateEffectiveSpeed(hasted),
      baseSheet.speed + 20, // Halfling 20 ft base -> Hasted adds +30 capped at 2× base (40 ft)
      'Hasted adds +30 ft speed capped at 2× base'
    );

    // Apply Energy Drained (value 2 => -2 all d20 rolls)
    const drained: CharacterSheet = {
      ...baseSheet,
      conditions: [{ name: 'Energy Drained', value: 2 }],
    };
    assert.equal(
      calculateSaveBonus(drained, drained.saves[0]),
      baseFort - 2,
      '2 negative levels should subtract 2 from saves'
    );
  });
});
