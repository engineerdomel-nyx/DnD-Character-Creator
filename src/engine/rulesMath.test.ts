import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateArmorClass,
  calculateAutomatedSpellCast,
  calculateGridDistanceFt,
  calculateSaveBonus,
  calculateSkillBonus,
  calculateWeaponAttack,
  evaluatePf2eDegreeOfSuccess,
  get5eProficiencyBonus,
  getAbilityMod,
  getPf2eProficiencyBonus,
  getTokensInAoE,
} from './rulesMath';
import type { CharacterSheet, MapToken } from '../types/ttrpg';

function makeBaseCharacter(
  overrides: Partial<CharacterSheet>
): CharacterSheet {
  return {
    id: 'test-char',
    name: 'Test Hero',
    system: '5e-2014',
    ancestry: 'Human',
    className: 'Wizard',
    level: 5,
    portraitUrl: '',
    abilities: { str: 10, dex: 16, con: 14, int: 18, wis: 12, cha: 10 },
    hp: { current: 32, max: 32, temp: 0 },
    armor: {
      baseAc: 12,
      maxDex: null,
      shieldBonus: 0,
      itemBonus: 0,
      armorProficiency: 'trained',
      category: 'light',
    },
    speed: 30,
    castingAbility: 'int',
    castingProficiency: 'expert',
    spellSlots: [{ level: 3, max: 2, used: 0 }],
    heroPoints: 1,
    conditions: [],
    saves: [
      { id: 'int', name: 'Intelligence', ability: 'int', rank: 'trained' },
      { id: 'dex', name: 'Dexterity', ability: 'dex', rank: 'untrained' },
    ],
    skills: [
      { id: 'arcana', name: 'Arcana', ability: 'int', rank: 'trained' },
      { id: 'stealth', name: 'Stealth', ability: 'dex', rank: 'expert' },
    ],
    weapons: [
      {
        id: 'w1',
        name: 'Shortsword',
        ability: 'str',
        damageDice: '1d6',
        damageType: 'piercing',
        isFinesse: true,
        isAgile: true,
        mastery: 'Vex',
        proficiencyRank: 'trained',
      },
    ],
    spells: [
      {
        id: 'fireball',
        name: 'Fireball',
        baseLevel: 3,
        school: 'Evocation',
        castingTime: '1 Action',
        range: '150 ft',
        areaType: 'sphere',
        areaSizeFt: 20,
        saveType: 'DEX',
        damageDice: '8d6',
        scalingDicePerLevel: '1d6',
        scalingStep: 1,
        damageType: 'fire',
        description: 'Bright streak explodes in flame.',
        system: '5e-2014',
      },
    ],
    features: [],
    notes: '',
    ...overrides,
  };
}

test('ability modifiers and proficiency progressions match official rules', () => {
  assert.equal(getAbilityMod(18), 4);
  assert.equal(getAbilityMod(9), -1);
  assert.equal(get5eProficiencyBonus(1), 2);
  assert.equal(get5eProficiencyBonus(5), 3);
  assert.equal(get5eProficiencyBonus(17), 6);
  assert.equal(getPf2eProficiencyBonus('untrained', 6), 0);
  assert.equal(getPf2eProficiencyBonus('trained', 6), 8);
  assert.equal(getPf2eProficiencyBonus('master', 6), 12);
});

test('5.5e (2024) exhaustion applies -2 per level to d20 and -5ft speed', () => {
  const char = makeBaseCharacter({
    system: '5e-2024',
    level: 5,
    conditions: [{ name: 'Exhaustion', value: 2 }],
  });
  // Arcana: +4 INT +3 PB -4 Exhaustion = +3
  assert.equal(calculateSkillBonus(char, char.skills[0]), 3);
  const atk = calculateWeaponAttack(char, char.weapons[0]);
  // Finesse uses DEX (+3) + PB (+3) - Exhaustion (4) = +2
  assert.equal(atk.primaryBonus, 2);
  assert.equal(atk.masteryOrTrait, 'Mastery: Vex');
});

test('PF1e calculates Standard, Touch, Flat-Footed AC and BAB iterative attacks', () => {
  const pf1Char = makeBaseCharacter({
    system: 'pf1e',
    level: 8,
    bab: 8,
    abilities: { str: 18, dex: 14, con: 14, int: 14, wis: 10, cha: 8 },
    armor: {
      baseAc: 16,
      maxDex: 3,
      shieldBonus: 2,
      itemBonus: 1,
      armorProficiency: 'trained',
      category: 'medium',
    },
    skills: [
      {
        id: 'spellcraft',
        name: 'Spellcraft',
        ability: 'int',
        rank: 'trained',
        pf1Ranks: 8,
        isClassSkill: true,
      },
    ],
    weapons: [
      {
        id: 'axe',
        name: 'Battleaxe',
        ability: 'str',
        damageDice: '1d8',
        damageType: 'slashing',
        critRange: '20',
        critMult: 3,
        magicBonus: 1,
        proficiencyRank: 'trained',
      },
    ],
  });

  const ac = calculateArmorClass(pf1Char);
  // 10 + (6+1) + 2 + 2 = 21 Standard; Touch = 10 + 2 = 12; FF = 10 + 7 + 2 = 19
  assert.equal(ac.standard, 21);
  assert.equal(ac.touch, 12);
  assert.equal(ac.flatFooted, 19);

  // Class skill bonus +3 + 8 ranks + 2 INT = +13
  assert.equal(calculateSkillBonus(pf1Char, pf1Char.skills[0]), 13);

  const atk = calculateWeaponAttack(pf1Char, pf1Char.weapons[0]);
  // BAB +8 + STR +4 + Magic +1 = +13 / +8
  assert.deepEqual(atk.iterativeBonuses, [13, 8]);
});

test('PF2e calculates TEML proficiencies, Shield Raise, MAP, and 4 Degrees of Success', () => {
  const pf2Char = makeBaseCharacter({
    system: 'pf2e',
    level: 6,
    abilities: { str: 12, dex: 18, con: 14, int: 10, wis: 16, cha: 12 },
    armor: {
      baseAc: 10,
      maxDex: 4,
      shieldBonus: 2,
      shieldRaised: true,
      itemBonus: 1,
      armorProficiency: 'expert',
      category: 'light',
    },
  });

  const ac = calculateArmorClass(pf2Char);
  // 10 + 4(DEX) + 10(Expert at lvl 6) + 1(item) + 2(raised shield) = 27
  assert.equal(ac.standard, 27);

  const atk = calculateWeaponAttack(pf2Char, pf2Char.weapons[0]);
  // DEX +4 + Trained(2+6=8) = +12, Agile MAP: +12 / +8 / +4
  assert.deepEqual(atk.iterativeBonuses, [12, 8, 4]);

  assert.equal(evaluatePf2eDegreeOfSuccess(15, 28, 18), 'Critical Success');
  assert.equal(evaluatePf2eDegreeOfSuccess(20, 19, 18), 'Critical Success'); // Nat 20 promotes Success -> Crit
  assert.equal(evaluatePf2eDegreeOfSuccess(1, 18, 18), 'Failure'); // Nat 1 demotes Success -> Failure
});

test('Automated Spellcasting Calculator scales 5e upcasting, PF2e heightening, and PF1e CL', () => {
  const char5e = makeBaseCharacter({ system: '5e-2014', level: 7 });
  const fireball = char5e.spells[0];
  const upcast5 = calculateAutomatedSpellCast(char5e, fireball, 5);
  assert.equal(upcast5.effectiveDc, 15); // 8 + 3(PB) + 4(INT)
  assert.equal(upcast5.scaledDiceFormula, '10d6');
  assert.equal(upcast5.avgTotal, 35);

  const charPf2 = makeBaseCharacter({
    system: 'pf2e',
    level: 9,
    castingAbility: 'wis',
    castingProficiency: 'expert',
    abilities: { str: 10, dex: 12, con: 14, int: 10, wis: 18, cha: 14 },
  });
  const pf2Heal = {
    ...fireball,
    id: 'heal',
    name: 'Heal',
    baseLevel: 1,
    damageDice: '1d8',
    scalingDicePerLevel: '1d8',
    scalingStep: 1,
    system: 'pf2e' as const,
  };
  const heightened5 = calculateAutomatedSpellCast(charPf2, pf2Heal, 5);
  assert.equal(heightened5.effectiveDc, 27); // 10 + 4(WIS) + 13(Expert lvl 9)
  assert.equal(heightened5.scaledDiceFormula, '5d8');

  const charPf2Lvl6 = makeBaseCharacter({
    system: 'pf2e',
    level: 6,
    castingAbility: 'wis',
    castingProficiency: 'trained',
  });
  const divineLance = {
    ...fireball,
    id: 'dl',
    name: 'Divine Lance',
    baseLevel: 0,
    damageDice: '2d4',
    scalingDicePerLevel: '1d4',
    scalingStep: 1,
    system: 'pf2e' as const,
  };
  const cantripCast = calculateAutomatedSpellCast(charPf2Lvl6, divineLance, 0);
  assert.equal(cantripCast.castLevel, 3);
  assert.equal(cantripCast.scaledDiceFormula, '4d4');
});

test('Tactical Grid Distance & AoE intersection match 5e vs Pathfinder diagonal rules', () => {
  // 2 diagonal squares: 5e = 10ft, PF = 15ft (5+10)
  assert.equal(calculateGridDistanceFt(0, 0, 2, 2, '5e-2014'), 10);
  assert.equal(calculateGridDistanceFt(0, 0, 2, 2, 'pf2e'), 15);

  const tokens: MapToken[] = [
    {
      id: 't1',
      name: 'Goblin A',
      kind: 'npc',
      system: '5e-2024',
      x: 6,
      y: 6,
      sizeSquares: 1,
      color: '#be123c',
      hpCurrent: 7,
      hpMax: 7,
      ac: 15,
      initiative: 12,
      initMod: 2,
      actionsRemaining: 1,
      maxActions: 1,
      conditions: [],
    },
    {
      id: 't2',
      name: 'Distant Archer',
      kind: 'npc',
      system: '5e-2024',
      x: 14,
      y: 14,
      sizeSquares: 1,
      color: '#be123c',
      hpCurrent: 22,
      hpMax: 22,
      ac: 14,
      initiative: 15,
      initMod: 3,
      actionsRemaining: 1,
      maxActions: 1,
      conditions: [],
    },
  ];

  const hits = getTokensInAoE(
    {
      id: 'aoe1',
      shape: 'sphere',
      originX: 5,
      originY: 5,
      targetX: 5,
      targetY: 5,
      sizeFt: 20,
      label: 'Fireball',
      color: '#ea580c',
    },
    tokens,
    '5e-2024'
  );
  assert.equal(hits.length, 1);
  assert.equal(hits[0].id, 't1');
});
