import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { STARTING_GOLD_BY_CLASS } from './characterBuilderData.ts';
import { ALL_CLASS_OPTIONS } from './classesData.ts';
import { ALL_RACE_OPTIONS } from './racesData.ts';
import { ALL_SUBCLASS_OPTIONS } from './subclassesData.ts';
import { PF1E_CLASS_OPTIONS } from './pf1eClassesData.ts';
import { RAW_OFFICIAL_RULEBOOKS } from './sourcebooksData.ts';
import {
  getClassProgressionFeatures,
  MULTICLASS_RULES,
} from './levelUpData.ts';
import {
  getRaceAbilityModifierSummary,
  isCharacterSpellcaster,
} from '../engine/builderWizardLogic.ts';
import {
  buildCharacterFromWizard,
  type CharacterWizardDraft,
} from '../engine/characterBuilder.ts';
import {
  computeBackgroundDrawRect,
  computeScaledDimensions,
  validateMapBackgroundFile,
} from '../utils/mapBackgroundLoader.ts';

function makePf1eDraft(
  classId: string,
  level = 1,
  overrides: Partial<CharacterWizardDraft> = {}
): CharacterWizardDraft {
  return {
    system: 'pf1e',
    name: 'Test Pathfinder Hero',
    age: '25',
    height: '5 ft 10 in',
    weight: '170 lbs',
    alignment: 'Neutral Good',
    backgroundId: '',
    deity: 'Desna',
    homeland: 'Varisia',
    favoredClassBonus: 'hp',
    raceId: 'pf1e-human',
    classId,
    level,
    abilityMethod: 'standard-array',
    baseAbilities: { str: 14, dex: 14, con: 14, int: 12, wis: 14, cha: 14 },
    ...overrides,
  };
}

describe('Pathfinder 1e Complete Class Roster & Edition Isolation', () => {
  const pf1eClasses = ALL_CLASS_OPTIONS.filter((c) => c.system === 'pf1e');
  const pf2eClasses = ALL_CLASS_OPTIONS.filter((c) => c.system === 'pf2e');
  const pf1eBookIds = new Set(
    RAW_OFFICIAL_RULEBOOKS.filter((b) => b.system === 'pf1e').map((b) => b.id)
  );

  it('contains all 44 official Pathfinder 1e classes across CRB, APG, UM, UC, ACG, Unchained, OA, UI, and UW', () => {
    assert.equal(PF1E_CLASS_OPTIONS.length, 44);
    assert.equal(pf1eClasses.length, 44);

    const expectedNames = [
      // Core Rulebook (11)
      'Barbarian',
      'Bard',
      'Cleric',
      'Druid',
      'Fighter',
      'Monk',
      'Paladin',
      'Ranger',
      'Rogue',
      'Sorcerer',
      'Wizard',
      // APG (7)
      'Alchemist',
      'Antipaladin',
      'Cavalier',
      'Inquisitor',
      'Oracle',
      'Summoner',
      'Witch',
      // UM (1)
      'Magus',
      // UC (3)
      'Gunslinger',
      'Ninja',
      'Samurai',
      // ACG (10)
      'Arcanist',
      'Bloodrager',
      'Brawler',
      'Hunter',
      'Investigator',
      'Shaman',
      'Skald',
      'Slayer',
      'Swashbuckler',
      'Warpriest',
      // Pathfinder Unchained (4)
      'Barbarian (Unchained)',
      'Monk (Unchained)',
      'Rogue (Unchained)',
      'Summoner (Unchained)',
      // Occult Adventures (6)
      'Kineticist',
      'Medium',
      'Mesmerist',
      'Occultist',
      'Psychic',
      'Spiritualist',
      // Ultimate Intrigue (1)
      'Vigilante',
      // Ultimate Wilderness (1)
      'Shifter',
    ];

    const actualNames = new Set(
      pf1eClasses.map((c) => c.name.replace(/\s*\(PF1e\)$/, ''))
    );
    for (const name of expectedNames) {
      assert.ok(actualNames.has(name), `Missing PF1e class: ${name}`);
    }
  });

  it('has valid PF1e bookIds, BAB, saves, starting gold, multiclass rules, and zero subclasses for every PF1e class', () => {
    for (const cls of pf1eClasses) {
      assert.ok(
        cls.bookId && pf1eBookIds.has(cls.bookId),
        `${cls.id} has invalid PF1e bookId: ${cls.bookId}`
      );
      assert.ok(
        cls.babProgression === 'full' ||
          cls.babProgression === '3/4' ||
          cls.babProgression === '1/2',
        `${cls.id} missing valid babProgression: ${cls.babProgression}`
      );
      assert.ok(
        Array.isArray(cls.goodSavesPf1) && cls.goodSavesPf1.length >= 1,
        `${cls.id} missing goodSavesPf1`
      );
      assert.ok(
        STARTING_GOLD_BY_CLASS[cls.id],
        `${cls.id} missing STARTING_GOLD_BY_CLASS entry`
      );
      assert.ok(
        MULTICLASS_RULES[cls.id],
        `${cls.id} missing MULTICLASS_RULES entry`
      );
      const subs = ALL_SUBCLASS_OPTIONS.filter(
        (s) => s.system === 'pf1e' && s.classId === cls.id
      );
      assert.equal(
        subs.length,
        0,
        `${cls.id} expected 0 PF1e subclasses (PF1e does not have subclasses), found ${subs.length}`
      );
    }
  });

  it('fixes PF1e class skill inconsistencies (Fighter/Wizard/Magus do NOT have Perception; Barbarian/Rogue/Ranger/Alchemist DO)', () => {
    const byId = new Map(pf1eClasses.map((c) => [c.id, c]));

    for (const noPercId of ['pf1e-fighter', 'pf1e-wizard', 'pf1e-magus']) {
      const cls = byId.get(noPercId)!;
      assert.ok(
        !cls.classSkills.some((s) => s.id === 'perception'),
        `${noPercId} should NOT have Perception as a class skill in PF1e RAW`
      );
    }

    for (const hasPercId of [
      'pf1e-barbarian',
      'pf1e-rogue',
      'pf1e-ranger',
      'pf1e-druid',
      'pf1e-monk',
      'pf1e-alchemist',
      'pf1e-inquisitor',
      'pf1e-kineticist',
    ]) {
      const cls = byId.get(hasPercId)!;
      assert.ok(
        cls.classSkills.some((s) => s.id === 'perception'),
        `${hasPercId} MUST have Perception as a class skill in PF1e RAW`
      );
    }

    // Verify buildCharacterFromWizard no longer hardcodes Perception as non-class skill
    const draft = makePf1eDraft('pf1e-rogue', 1, {
      selectedSkillIds: ['perception', 'stealth'],
    });
    const built = buildCharacterFromWizard(draft);
    const perc = built.skills.find((s) => s.id === 'perception');
    assert.ok(perc, 'Built PF1e Rogue should include Perception');
    assert.equal(perc.isClassSkill, true, 'PF1e Rogue Perception must be isClassSkill=true');
  });

  it('prevents cross-edition feature bleed across all PF1e and PF2e classes (levels 1-10)', () => {
    const forbiddenInPf1e = [
      'Second Wind',
      'Action Surge',
      'Reckless Attack',
      'Extra Attack',
      'Bonus Action',
      'Weapon Mastery',
      'Fighting Style',
      'Cunning Action',
      'Jack of All Trades',
      'Sorcery Points',
      'Aura of Protection',
      'Indomitable',
      'Channel Elements',
      'Kinetic Impulses',
      'Arcane Cascade (PF2e)',
      'Hunt Prey',
      'Exploit Vulnerability',
    ];

    for (const cls of pf1eClasses) {
      for (let lvl = 1; lvl <= 10; lvl++) {
        const feats = getClassProgressionFeatures(cls.id, 'pf1e', lvl);
        for (const f of feats) {
          for (const bad of forbiddenInPf1e) {
            if (
              bad === 'Weapon Mastery' &&
              cls.id === 'pf1e-brawler' &&
              f.name.includes('Close Weapon Mastery')
            ) {
              continue;
            }
            assert.ok(
              !f.name.includes(bad) && !f.summary.includes(bad),
              `PF1e ${cls.name} Lvl ${lvl} leaked "${bad}" in feature "${f.name}": ${f.summary}`
            );
          }
        }
      }
    }

    const forbiddenInPf2e = [
      'Second Wind',
      'Action Surge',
      'Extra Attack',
      'Weapon Mastery',
      'Cunning Action',
      'Jack of All Trades',
      'Sorcery Points',
      'Aura of Protection',
      'Indomitable',
    ];

    for (const cls of pf2eClasses) {
      for (let lvl = 1; lvl <= 10; lvl++) {
        const feats = getClassProgressionFeatures(cls.id, 'pf2e', lvl);
        for (const f of feats) {
          for (const bad of forbiddenInPf2e) {
            if (
              bad === 'Weapon Mastery' &&
              cls.id === 'pf2e-fighter' &&
              f.name.includes('Fighter Weapon Mastery')
            ) {
              continue;
            }
            assert.ok(
              !f.name.includes(bad) && !f.summary.includes(bad),
              `PF2e ${cls.name} Lvl ${lvl} leaked "${bad}" in feature "${f.name}": ${f.summary}`
            );
          }
        }
      }
    }
  });

  it('gates PF1e 4-level casters (Paladin, Ranger, Bloodrager, Antipaladin) to unlock spellcasting at Level 4, while Medium gets 0-level knacks at Lvl 1 and 1st-level slots at Lvl 4', () => {
    const byId = new Map(pf1eClasses.map((c) => [c.id, c]));
    for (const id of [
      'pf1e-paladin',
      'pf1e-ranger',
      'pf1e-bloodrager',
      'pf1e-antipaladin',
    ]) {
      const cls = byId.get(id)!;
      assert.equal(cls.spellUnlockLevel, 4, `${id} should have spellUnlockLevel=4`);
      assert.equal(
        isCharacterSpellcaster({ cls, level: 1 }),
        false,
        `${id} should not cast spells at Level 1`
      );
      assert.equal(
        isCharacterSpellcaster({ cls, level: 3 }),
        false,
        `${id} should not cast spells at Level 3`
      );
      assert.equal(
        isCharacterSpellcaster({ cls, level: 4 }),
        true,
        `${id} should unlock spells at Level 4`
      );

      const sheetLvl1 = buildCharacterFromWizard(makePf1eDraft(id, 1));
      assert.equal(sheetLvl1.spellSlots.length, 0, `${id} Lvl 1 should have 0 spell slots`);

      const sheetLvl4 = buildCharacterFromWizard(makePf1eDraft(id, 4));
      assert.ok(sheetLvl4.spellSlots.length >= 1, `${id} Lvl 4 should have Level 1 spell slots`);
    }

    // PF1e Medium casts 0-level knacks at Level 1 and unlocks 1st-level slots at Level 4 (Occult Adventures RAW)
    const medium = byId.get('pf1e-medium')!;
    assert.equal(medium.spellUnlockLevel, 4);
    assert.equal(buildCharacterFromWizard(makePf1eDraft('pf1e-medium', 1)).spellSlots.length, 0);
    assert.ok(buildCharacterFromWizard(makePf1eDraft('pf1e-medium', 4)).spellSlots.length >= 1);
  });
});

describe('Racial / Species Ability Modifier Summary', () => {
  it('formats fixed positive and negative racial modifiers for PF1e Dwarf', () => {
    const dwarf = ALL_RACE_OPTIONS.find((r) => r.id === 'pf1e-dwarf')!;
    const summary = getRaceAbilityModifierSummary(dwarf, 'pf1e');
    assert.equal(summary.isBackgroundDriven, false);
    assert.ok(summary.items.some((i) => i.key === 'con' && i.value === 2 && !i.isPenalty));
    assert.ok(summary.items.some((i) => i.key === 'wis' && i.value === 2 && !i.isPenalty));
    assert.ok(summary.items.some((i) => i.key === 'cha' && i.value === -2 && i.isPenalty));
    assert.ok(summary.inlineText.includes('CON +2'));
    assert.ok(summary.inlineText.includes('CHA -2'));
  });

  it('formats flexible +2 Any One Ability for PF1e Human', () => {
    const human = ALL_RACE_OPTIONS.find((r) => r.id === 'pf1e-human')!;
    const summary = getRaceAbilityModifierSummary(human, 'pf1e');
    assert.equal(summary.isBackgroundDriven, false);
    assert.ok(summary.items.some((i) => i.isFlexible === true && i.value === 2));
  });

  it('formats 5e-2024 species as background-driven', () => {
    const species = ALL_RACE_OPTIONS.find((r) => r.system === '5e-2024')!;
    const summary = getRaceAbilityModifierSummary(species, '5e-2024');
    assert.equal(summary.isBackgroundDriven, true);
    assert.ok(summary.inlineText.toLowerCase().includes('background'));
  });

  it('formats PF2e ancestry boosts + flaws + Free Boost', () => {
    const elf = ALL_RACE_OPTIONS.find((r) => r.id === 'pf2e-elf')!;
    const summary = getRaceAbilityModifierSummary(elf, 'pf2e');
    assert.ok(summary.items.some((i) => !i.isPenalty && !i.isFlexible));
    assert.ok(summary.items.some((i) => i.isPenalty));
    assert.ok(summary.items.some((i) => i.isFlexible));
  });
});

describe('Map Background Loader Pure Utilities', () => {
  it('validates supported image and PDF files and rejects unsupported/oversized files', () => {
    assert.deepEqual(
      validateMapBackgroundFile({ name: 'dungeon.png', type: 'image/png', size: 1024 * 500 }),
      { valid: true, fileType: 'image' }
    );
    assert.deepEqual(
      validateMapBackgroundFile({ name: 'castle-floor1.pdf', type: 'application/pdf', size: 2 * 1024 * 1024 }),
      { valid: true, fileType: 'pdf' }
    );
    const badType = validateMapBackgroundFile({ name: 'notes.txt', type: 'text/plain', size: 100 });
    assert.equal(badType.valid, false);
    const tooBig = validateMapBackgroundFile({ name: 'huge.png', type: 'image/png', size: 30 * 1024 * 1024 });
    assert.equal(tooBig.valid, false);
  });

  it('computes stretch, contain, and cover draw rectangles accurately', () => {
    // Source 1600x800 (2:1) into board 800x800 (1:1)
    assert.deepEqual(computeBackgroundDrawRect(1600, 800, 800, 800, 'stretch'), {
      sx: 0,
      sy: 0,
      sw: 1600,
      sh: 800,
      dx: 0,
      dy: 0,
      dw: 800,
      dh: 800,
    });
    assert.deepEqual(computeBackgroundDrawRect(1600, 800, 800, 800, 'contain'), {
      sx: 0,
      sy: 0,
      sw: 1600,
      sh: 800,
      dx: 0,
      dy: 200,
      dw: 800,
      dh: 400,
    });
    const coverRect = computeBackgroundDrawRect(1600, 800, 800, 800, 'cover');
    assert.equal(coverRect.dx, 0);
    assert.equal(coverRect.dy, 0);
    assert.equal(coverRect.dw, 800);
    assert.equal(coverRect.dh, 800);
    assert.equal(coverRect.sx, 400);
    assert.equal(coverRect.sw, 800);
  });

  it('downscales oversized dimensions proportionally while keeping small images untouched', () => {
    assert.deepEqual(computeScaledDimensions(3840, 2160, 1920), { width: 1920, height: 1080 });
    assert.deepEqual(computeScaledDimensions(800, 600, 1920), { width: 800, height: 600 });
  });
});
