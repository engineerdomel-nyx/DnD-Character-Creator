import test from 'node:test';
import assert from 'node:assert/strict';
import { CLASS_OPTIONS } from '../data/characterBuilderData';
import { SEED_CHARACTERS } from '../data/seedCharacters';
import {
  applyLevelUp,
  computeCombinedSpellSlots,
  evaluateMulticlassEligibility,
  getCharacterClassLevels,
  getLevelUpPreview,
} from './levelUp';

test('Continue current class (5e Wizard 7 -> 8) detects ASI/Feat & Spell choices and applies Tough + Spell swap', () => {
  const seraphina = SEED_CHARACTERS.find((c) => c.id === 'char-seraphina-5e14')!;
  const levels = getCharacterClassLevels(seraphina);
  assert.equal(levels.length, 1);
  assert.equal(levels[0].classId, '5e14-wizard');
  assert.equal(levels[0].level, 7);

  const preview = getLevelUpPreview(seraphina, '5e14-wizard', false);
  assert.equal(preview.newTotalLevel, 8);
  assert.equal(preview.newClassLevel, 8);
  assert.equal(preview.fixedHpGain, 6); // avg d6 (4) + CON (+2)
  assert.ok(preview.choiceFeatures.some((f) => f.choiceKind === 'asi-feat'));
  assert.ok(preview.choiceFeatures.some((f) => f.choiceKind === 'spells'));
  // 8th-level Wizard gets 2 fourth-level spell slots (up from 1)
  assert.equal(preview.newSpellSlots.find((s) => s.level === 4)?.max, 2);

  const leveled = applyLevelUp(seraphina, {
    targetClassId: '5e14-wizard',
    isNewClass: false,
    hpMode: 'fixed',
    asiOrFeatMode: 'feat',
    selectedFeatId: 'feat-tough',
    spellsToAdd: ['Shield'],
    spellToRemoveName: 'Ice Storm',
  });

  assert.equal(leveled.level, 8);
  // 44 + 6 (level HP) + 16 (Tough: +2 * 8 levels) = 66
  assert.equal(leveled.hp.max, 66);
  assert.ok(leveled.feats?.includes('Tough'));
  assert.ok(leveled.spells.some((s) => s.name === 'Shield'));
  assert.ok(!leveled.spells.some((s) => s.name === 'Ice Storm'));
});

test('Multiclassing into a new class (5.5e Paladin 5 -> Paladin 5 / Fighter 1) checks prereqs, adds choices & updates Hit Dice', () => {
  const kaelen = SEED_CHARACTERS.find((c) => c.id === 'char-kaelen-5e24')!;
  const fighter24 = CLASS_OPTIONS.find((c) => c.id === '5e24-fighter')!;
  const wizard24 = CLASS_OPTIONS.find((c) => c.id === '5e24-wizard')!;

  const fighterCheck = evaluateMulticlassEligibility(kaelen, fighter24);
  assert.equal(fighterCheck.prereqMet, true); // Kaelen STR 18 >= 13
  assert.equal(fighterCheck.alreadyHasClass, false);

  const wizardCheck = evaluateMulticlassEligibility(kaelen, wizard24);
  assert.equal(wizardCheck.prereqMet, false); // Kaelen INT 10 < 13

  const preview = getLevelUpPreview(kaelen, '5e24-fighter', true);
  assert.equal(preview.newTotalLevel, 6);
  assert.equal(preview.newClassLevel, 1);
  assert.equal(preview.hitDiceLabelBefore, '5d10');
  assert.equal(preview.hitDiceLabelAfter, '6d10');
  assert.ok(preview.choiceFeatures.some((f) => f.choiceKind === 'fighting-style'));
  assert.ok(preview.choiceFeatures.some((f) => f.choiceKind === 'weapon-mastery'));

  const multiclassed = applyLevelUp(kaelen, {
    targetClassId: '5e24-fighter',
    isNewClass: true,
    hpMode: 'rolled',
    rolledHitDieValue: 9,
    selectedFightingStyleId: 'fs-defense',
    selectedWeaponMasteryIds: ['wm-sap', 'wm-topple'],
  });

  assert.equal(multiclassed.level, 6);
  assert.equal(multiclassed.classLevels?.length, 2);
  assert.ok(multiclassed.className.includes('Paladin'));
  assert.ok(multiclassed.className.includes('Fighter'));
  assert.equal(multiclassed.hp.max, kaelen.hp.max + 9 + 3); // rolled 9 + CON +3 (Kaelen CON 16)
  assert.equal(multiclassed.armor.itemBonus, kaelen.armor.itemBonus + 1); // Defense style
  assert.ok(multiclassed.features.some((f) => f.name.includes('Second Wind')));
});

test('5e Multiclass combined spell slots stack Full + Half casters accurately', () => {
  const slots2014 = computeCombinedSpellSlots('5e-2014', [
    { classId: '5e14-wizard', className: 'Wizard', level: 3, hitDie: 6 },
    { classId: '5e14-cleric', className: 'Cleric', level: 2, hitDie: 8 },
  ]);
  // Combined caster level 5 => 4 / 3 / 2
  assert.deepEqual(
    slots2014.map((s) => s.max),
    [4, 3, 2]
  );

  const slots2024 = computeCombinedSpellSlots('5e-2024', [
    { classId: '5e24-paladin', className: 'Paladin (2024)', level: 5, hitDie: 10 },
    { classId: '5e24-wizard', className: 'Wizard (2024)', level: 1, hitDie: 6 },
  ]);
  // 2024 rounds half-caster up: ceil(5/2) = 3 + 1 = caster level 4 => 4 / 3
  assert.deepEqual(
    slots2024.map((s) => s.max),
    [4, 3]
  );
});

test('PF1e Multiclass stacks BAB and Base Saves; PF2e Multiclass applies Archetype Dedication', () => {
  const varek = SEED_CHARACTERS.find((c) => c.id === 'char-varek-pf1e')!;
  const pf1Multi = applyLevelUp(varek, {
    targetClassId: 'pf1e-fighter',
    isNewClass: true,
    hpMode: 'fixed',
    asiOrFeatMode: 'feat',
    selectedFeatId: 'feat-power-attack',
  });
  assert.equal(pf1Multi.level, varek.level + 1);
  // Magus 8 (BAB 6) + Fighter 1 (BAB 1) = 7
  assert.equal(pf1Multi.bab, 7);
  // Fort: Magus 8 (6) + Fighter 1 (2) = 8
  assert.equal(pf1Multi.saves.find((s) => s.id === 'fort')?.baseSave, 8);

  const lyra = SEED_CHARACTERS.find((c) => c.id === 'char-lyra-pf2e')!;
  const pf2Multi = applyLevelUp(lyra, {
    targetClassId: 'pf2e-wizard',
    isNewClass: true,
    hpMode: 'fixed',
    spellsToAdd: ['Electric Arc'],
  });
  assert.equal(pf2Multi.level, lyra.level + 1);
  assert.ok(pf2Multi.features.some((f) => f.name.includes('Dedication')));
  assert.ok(pf2Multi.spells.some((s) => s.name === 'Electric Arc'));
});

test('Level-Up Intelligence increases expand language cap in real-time and clamp excess language additions', async () => {
  const { computeLevelUpLanguageStatus } = await import('./levelUp');
  const seraphina = SEED_CHARACTERS.find((c) => c.id === 'char-seraphina-5e14')!;
  // Give Seraphina a full starting language set at INT 18 (+4): High Elf (2+1) + 4 INT = 7 max
  const fullLangSeraphina = {
    ...seraphina,
    languages: [
      'Common',
      'Elvish',
      'Draconic',
      'Celestial',
      'Infernal',
      'Primordial',
      'Sylvan',
    ],
  };

  // Before INT increase: 7/7 known, 0 new slots
  const beforeStatus = computeLevelUpLanguageStatus(fullLangSeraphina, 18);
  assert.equal(beforeStatus.currentCap.totalMaxLanguages, 7);
  assert.equal(beforeStatus.availableNewSlots, 0);

  // Increasing INT 18 -> 20 (+4 -> +5) unlocks +1 new language slot immediately
  const afterStatus = computeLevelUpLanguageStatus(fullLangSeraphina, 20);
  assert.equal(afterStatus.projectedCap.totalMaxLanguages, 8);
  assert.equal(afterStatus.capDelta, 1);
  assert.equal(afterStatus.availableNewSlots, 1);

  // Applying ASI +2 INT with 2 requested languages must accept only 1 (enforcing the live cap of 8)
  const leveledWithInt = applyLevelUp(fullLangSeraphina, {
    targetClassId: '5e14-wizard',
    isNewClass: false,
    hpMode: 'fixed',
    asiOrFeatMode: 'asi',
    asiPrimary: 'int',
    asiSecondary: 'int',
    languagesToAdd: ['Abyssal', 'Undercommon'],
  });
  assert.equal(leveledWithInt.abilities.int, 20);
  assert.equal(leveledWithInt.languages?.length, 8);
  assert.ok(leveledWithInt.languages?.includes('Abyssal'));
  assert.ok(!leveledWithInt.languages?.includes('Undercommon'));

  // If ASI is switched away from INT (to CON), cap stays 7 and extra language is NOT added
  const leveledWithCon = applyLevelUp(fullLangSeraphina, {
    targetClassId: '5e14-wizard',
    isNewClass: false,
    hpMode: 'fixed',
    asiOrFeatMode: 'asi',
    asiPrimary: 'con',
    asiSecondary: 'con',
    languagesToAdd: ['Abyssal'],
  });
  assert.equal(leveledWithCon.abilities.int, 18);
  assert.equal(leveledWithCon.languages?.length, 7);
  assert.ok(!leveledWithCon.languages?.includes('Abyssal'));

  // Live manual INT adjustment (+2) on PF2e Cleric (INT 12 -> 14, +1 -> +2) raises cap to 2 Ancestry + 2 INT = 4
  const lyra = SEED_CHARACTERS.find((c) => c.id === 'char-lyra-pf2e')!;
  const lyraFull = { ...lyra, languages: ['Common', 'Elven'] };
  const pf2WithIntEdit = applyLevelUp(lyraFull, {
    targetClassId: 'pf2e-cleric',
    isNewClass: false,
    hpMode: 'fixed',
    manualAbilityDeltas: { int: 2 },
    languagesToAdd: ['Draconic', 'Fey', 'Jotun'],
  });
  assert.equal(pf2WithIntEdit.abilities.int, lyra.abilities.int + 2);
  assert.equal(pf2WithIntEdit.languages?.length, 4);
  assert.ok(pf2WithIntEdit.languages?.includes('Draconic'));
  assert.ok(pf2WithIntEdit.languages?.includes('Fey'));
  assert.ok(!pf2WithIntEdit.languages?.includes('Jotun'));
});

test('Level Up unlocks non-core Sacred Oaths & Barbarian Paths at Level 3 and supports multiclassing into newly added classes', async () => {
  const { buildCharacterFromWizard } = await import('./characterBuilder');

  // 1. Level 2 -> 3 5.5e Paladin picks non-core Oath of the Noble Genies (FRHoF)
  const lvl2Paladin = buildCharacterFromWizard({
    system: '5e-2024',
    name: 'Cassian Dawnstar',
    age: '25',
    height: '6 ft 0 in',
    weight: '190 lbs',
    alignment: 'Lawful Good',
    backgroundId: 'bg-5e24-soldier',
    deity: '',
    homeland: '',
    favoredClassBonus: 'hp',
    raceId: '5e24-human',
    classId: '5e24-paladin',
    level: 2,
    abilityMethod: 'standard-array',
    baseAbilities: { str: 15, dex: 10, con: 14, int: 12, wis: 8, cha: 13 },
    bgPrimaryAbility: 'str',
    bgSecondaryAbility: 'cha',
  });
  const paladinPreview = getLevelUpPreview(lvl2Paladin, '5e24-paladin', false);
  assert.ok(paladinPreview.choiceFeatures.some((f) => f.choiceKind === 'subclass'));

  const lvl3Paladin = applyLevelUp(lvl2Paladin, {
    targetClassId: '5e24-paladin',
    isNewClass: false,
    hpMode: 'fixed',
    subclassId: 'sub-5e24-noble-genies',
  });
  assert.equal(lvl3Paladin.level, 3);
  assert.equal(lvl3Paladin.subclassName, 'Oath of the Noble Genies');
  assert.ok(
    lvl3Paladin.features.some((f) => f.name.includes('Elemental Smite'))
  );

  // 2. Level 2 -> 3 5e (2014) Barbarian picks non-core Path of the Giant (BGG)
  const lvl2Barb = buildCharacterFromWizard({
    system: '5e-2014',
    name: 'Hakon Froststride',
    age: '29',
    height: '6 ft 9 in',
    weight: '260 lbs',
    alignment: 'Chaotic Neutral',
    backgroundId: 'bg-5e14-outlander',
    deity: '',
    homeland: '',
    favoredClassBonus: 'hp',
    raceId: '5e14-human',
    classId: '5e14-barbarian',
    level: 2,
    abilityMethod: 'standard-array',
    baseAbilities: { str: 15, dex: 13, con: 14, int: 8, wis: 12, cha: 13 },
  });
  const barbPreview = getLevelUpPreview(lvl2Barb, '5e14-barbarian', false);
  assert.ok(barbPreview.choiceFeatures.some((f) => f.choiceKind === 'subclass'));

  const lvl3Barb = applyLevelUp(lvl2Barb, {
    targetClassId: '5e14-barbarian',
    isNewClass: false,
    hpMode: 'fixed',
    subclassId: 'sub-5e14-giant',
  });
  assert.equal(lvl3Barb.subclassName, 'Path of the Giant');
  assert.ok(lvl3Barb.features.some((f) => f.name.includes('Giant’s Havoc')));

  // 3. Multiclassing into newly added classes: Barbarian (CHA 14) -> Warlock 1 (5e14 unlocks Patron at Lvl 1!)
  const warlock14 = CLASS_OPTIONS.find((c) => c.id === '5e14-warlock')!;
  const warlockCheck = evaluateMulticlassEligibility(lvl3Barb, warlock14);
  assert.equal(warlockCheck.prereqMet, true); // STR 16 >= 13 & CHA 14 >= 13
  const warlockMultiPreview = getLevelUpPreview(lvl3Barb, '5e14-warlock', true);
  assert.ok(
    warlockMultiPreview.choiceFeatures.some((f) => f.choiceKind === 'subclass')
  );
  const barbWarlock = applyLevelUp(lvl3Barb, {
    targetClassId: '5e14-warlock',
    isNewClass: true,
    hpMode: 'fixed',
    subclassId: 'sub-5e14-genie',
  });
  assert.equal(barbWarlock.level, 4);
  assert.equal(barbWarlock.classLevels?.length, 2);
  assert.ok(barbWarlock.className.includes('Warlock'));
  assert.ok(barbWarlock.features.some((f) => f.name.includes('Genie’s Vessel')));

  // 4. PF2e Cleric multiclassing into newly added PF2e Champion (Player Core 2)
  const lyra = SEED_CHARACTERS.find((c) => c.id === 'char-lyra-pf2e')!;
  const pf2Champion = CLASS_OPTIONS.find((c) => c.id === 'pf2e-champion')!;
  const champCheck = evaluateMulticlassEligibility(lyra, pf2Champion);
  assert.equal(champCheck.alreadyHasClass, false);
  const lyraChamp = applyLevelUp(lyra, {
    targetClassId: 'pf2e-champion',
    isNewClass: true,
    hpMode: 'fixed',
    subclassId: 'sub-pf2e-justice',
  });
  assert.equal(lyraChamp.level, lyra.level + 1);
  assert.ok(lyraChamp.features.some((f) => f.name.includes('Dedication')));
});
