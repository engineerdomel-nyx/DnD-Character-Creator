import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_CHARACTERS } from '../data/seedCharacters.ts';
import { SUBCLASS_OPTIONS } from '../data/characterBuilderData.ts';
import { getEditionSkillCatalog } from './builderWizardLogic.ts';
import {
  buildCharacterFromWizard,
  createInitialBuilderDraft,
} from './characterBuilder.ts';
import {
  ensureCompleteEditionSkills,
  getExpectedOfficialSkillCount,
  hydrateCharacterSheet,
} from './editionSkills.ts';
import { getLevelUpPreview } from './levelUp.ts';
import type { CharacterSheet } from '../types/ttrpg.ts';

const OFFICIAL_5E_SKILLS = [
  'Acrobatics',
  'Animal Handling',
  'Arcana',
  'Athletics',
  'Deception',
  'History',
  'Insight',
  'Intimidation',
  'Investigation',
  'Medicine',
  'Nature',
  'Perception',
  'Performance',
  'Persuasion',
  'Religion',
  'Sleight of Hand',
  'Stealth',
  'Survival',
];

const OFFICIAL_PF1E_CORE_SKILLS = [
  'Acrobatics',
  'Appraise',
  'Bluff',
  'Climb',
  'Craft',
  'Diplomacy',
  'Disable Device',
  'Disguise',
  'Escape Artist',
  'Fly',
  'Handle Animal',
  'Heal',
  'Intimidate',
  'Knowledge (Arcana)',
  'Knowledge (Dungeoneering)',
  'Knowledge (Engineering)',
  'Knowledge (Geography)',
  'Knowledge (History)',
  'Knowledge (Local)',
  'Knowledge (Nature)',
  'Knowledge (Nobility)',
  'Knowledge (Planes)',
  'Knowledge (Religion)',
  'Linguistics',
  'Perception',
  'Perform',
  'Profession',
  'Ride',
  'Sense Motive',
  'Sleight of Hand',
  'Spellcraft',
  'Stealth',
  'Survival',
  'Swim',
  'Use Magic Device',
];

const OFFICIAL_PF2E_SKILLS = [
  'Acrobatics',
  'Arcana',
  'Athletics',
  'Crafting',
  'Deception',
  'Diplomacy',
  'Intimidation',
  'Lore',
  'Medicine',
  'Nature',
  'Occultism',
  'Perception',
  'Performance',
  'Religion',
  'Society',
  'Stealth',
  'Survival',
  'Thievery',
];

test('Edition skill catalogs contain 100% of official skills for 5e, 5.5e, PF1e, and PF2e', () => {
  const s5e14 = getEditionSkillCatalog('5e-2014').map((s) => s.name);
  const s5e24 = getEditionSkillCatalog('5e-2024').map((s) => s.name);
  const sPf1e = getEditionSkillCatalog('pf1e').map((s) => s.name);
  const sPf2e = getEditionSkillCatalog('pf2e').map((s) => s.name);

  assert.deepEqual(s5e14, OFFICIAL_5E_SKILLS);
  assert.deepEqual(s5e24, OFFICIAL_5E_SKILLS);
  assert.equal(getExpectedOfficialSkillCount('5e-2014'), 18);
  assert.equal(getExpectedOfficialSkillCount('5e-2024'), 18);

  for (const name of OFFICIAL_PF1E_CORE_SKILLS) {
    assert.ok(sPf1e.includes(name), `PF1e catalog missing core skill: ${name}`);
  }
  assert.ok(sPf1e.length >= 35, `Expected >= 35 PF1e skills, got ${sPf1e.length}`);

  for (const name of OFFICIAL_PF2E_SKILLS) {
    assert.ok(sPf2e.includes(name), `PF2e catalog missing official skill: ${name}`);
  }
  assert.equal(sPf2e.length, 18);
});

test('All SEED_CHARACTERS are hydrated with complete alphabetically-sorted edition skills', () => {
  for (const seed of SEED_CHARACTERS) {
    const expectedCount = getExpectedOfficialSkillCount(seed.system);
    assert.ok(
      seed.skills.length >= expectedCount,
      `${seed.name} (${seed.system}) has only ${seed.skills.length}/${expectedCount} skills`
    );

    const names = seed.skills.map((s) => s.name);
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    assert.deepEqual(names, sorted, `${seed.name} skills should be sorted alphabetically`);
  }

  // Specifically verify 5.5e Kaelen Voss has all 18 official skills and retains trained skills
  const kaelen = SEED_CHARACTERS.find((c) => c.id === 'char-kaelen-5e24');
  assert.ok(kaelen, 'Expected Kaelen Voss 5.5e seed character');
  assert.equal(kaelen.skills.length, 18);
  assert.equal(kaelen.skills.find((s) => s.id === 'athletics')?.rank, 'trained');
  assert.equal(kaelen.skills.find((s) => s.id === 'stealth')?.rank, 'untrained');

  // Verify PF1e Varek Ironfist has no subclass and retains Magus class skills
  const varek = SEED_CHARACTERS.find((c) => c.id === 'char-varek-pf1e');
  assert.ok(varek, 'Expected Varek Ironfist PF1e seed character');
  assert.equal(varek.className, 'Magus');
  assert.equal(varek.subclassName, undefined);
  assert.ok(varek.skills.length >= 35);
  assert.equal(varek.skills.find((s) => s.id === 'spellcraft')?.isClassSkill, true);
  assert.equal(varek.skills.find((s) => s.id === 'spellcraft')?.pf1Ranks, 8);
});

test('ensureCompleteEditionSkills preserves existing ranks, proficiencies, and custom specialized skills', () => {
  const partial55e: CharacterSheet = {
    ...SEED_CHARACTERS.find((c) => c.system === '5e-2024')!,
    skills: [
      { id: 'athletics', name: 'Athletics', ability: 'str', rank: 'expert' },
      { id: 'perception', name: 'Perception', ability: 'wis', rank: 'trained' },
    ],
  };

  const hydrated = ensureCompleteEditionSkills(partial55e);
  assert.equal(hydrated.length, 18);
  assert.equal(hydrated.find((s) => s.id === 'athletics')?.rank, 'expert');
  assert.equal(hydrated.find((s) => s.id === 'perception')?.rank, 'trained');
  assert.equal(hydrated.find((s) => s.id === 'arcana')?.rank, 'untrained');

  // PF2e custom specialized Lore is preserved alongside the core 18 skills
  const partialPf2e: CharacterSheet = {
    ...SEED_CHARACTERS.find((c) => c.system === 'pf2e')!,
    skills: [
      { id: 'medicine', name: 'Medicine', ability: 'wis', rank: 'master' },
      { id: 'lore-warfare', name: 'Lore (Warfare)', ability: 'int', rank: 'trained' },
    ],
  };
  const hydratedPf2e = ensureCompleteEditionSkills(partialPf2e);
  assert.equal(hydratedPf2e.length, 19);
  assert.ok(hydratedPf2e.some((s) => s.id === 'lore'));
  assert.ok(hydratedPf2e.some((s) => s.id === 'lore-warfare' && s.rank === 'trained'));
  assert.equal(hydratedPf2e.find((s) => s.id === 'medicine')?.rank, 'master');
});

test('hydrateCharacterSheet cleans stale PF1e subclass metadata without affecting 5e/5.5e/PF2e', () => {
  const stalePf1e: CharacterSheet = {
    ...SEED_CHARACTERS.find((c) => c.system === 'pf1e')!,
    className: 'Magus (Runeblade)',
    subclassName: 'Kensai',
    builderConfig: {
      ...buildCharacterFromWizard(createInitialBuilderDraft('pf1e')).builderConfig!,
      subclassId: 'sub-pf1e-kensai',
    },
  };

  const cleaned = hydrateCharacterSheet(stalePf1e);
  assert.equal(cleaned.className, 'Magus');
  assert.equal(cleaned.subclassName, undefined);
  assert.equal(cleaned.builderConfig?.subclassId, undefined);

  // PF1e level-up never asks for a subclass choice
  const levelUpPreview = getLevelUpPreview(cleaned, 'pf1e-magus', false);
  assert.equal(
    [...levelUpPreview.unlockedFeatures, ...levelUpPreview.choiceFeatures].some(
      (f) => f.choiceKind === 'subclass'
    ),
    false,
    'PF1e level-up should never emit a subclass choice'
  );

  // Other editions still preserve subclasses
  assert.ok(SUBCLASS_OPTIONS.some((s) => s.system === '5e-2014'));
  assert.ok(SUBCLASS_OPTIONS.some((s) => s.system === '5e-2024'));
  assert.ok(SUBCLASS_OPTIONS.some((s) => s.system === 'pf2e'));
  assert.equal(SUBCLASS_OPTIONS.filter((s) => s.system === 'pf1e').length, 0);
});
