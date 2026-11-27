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
  getDiceFormulaStats,
  getPf2eProficiencyBonus,
  getTokensInAoE,
  parseCritRangeMin,
  parseDiceFormula,
  rollDamageFormula,
  rollDiceFormula,
  rollWeaponDamage,
} from './rulesMath';
import type { CharacterSheet, MapToken, WeaponEntry } from '../types/ttrpg';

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

test('Multi-dice parser accurately parses +2 Flaming Greataxe (1d12+1d6+6) and complex expressions', () => {
  const p1 = parseDiceFormula('1d12+1d6+6');
  assert.equal(p1.isValid, true);
  assert.deepEqual(p1.terms, [
    { sign: 1, count: 1, sides: 12 },
    { sign: 1, count: 1, sides: 6 },
  ]);
  assert.equal(p1.flatBonus, 6);

  // Spaced formula with trailing damage types & implicit count "d12"
  const p2 = parseDiceFormula('d12 + 1d6 + 6 slashing + fire');
  assert.equal(p2.isValid, true);
  assert.deepEqual(p2.terms, [
    { sign: 1, count: 1, sides: 12 },
    { sign: 1, count: 1, sides: 6 },
  ]);
  assert.equal(p2.flatBonus, 6);

  // Parenthetical versatile notes are ignored, multiple flat bonuses combine
  const p3 = parseDiceFormula('1d8+1 + 1d6 (1d10 versatile)');
  assert.equal(p3.isValid, true);
  assert.deepEqual(p3.terms, [
    { sign: 1, count: 1, sides: 8 },
    { sign: 1, count: 1, sides: 6 },
  ]);
  assert.equal(p3.flatBonus, 1);

  const stats = getDiceFormulaStats('1d12+1d6+6');
  assert.deepEqual(stats, { min: 8, avg: 16, max: 24 });

  // Roll 1,000 times and guarantee minimum is NEVER below 8 and max NEVER exceeds 24
  for (let i = 0; i < 1000; i++) {
    const r = rollDiceFormula('1d12+1d6+6');
    assert.equal(r.rolls.length, 2);
    assert.equal(r.flatBonus, 6);
    assert.ok(r.total >= 8 && r.total <= 24, `Unexpected total ${r.total} for 1d12+1d6+6`);
  }
});

test('+2 Flaming Greataxe normal and critical hit damage works accurately across all 4 editions', () => {
  const flamingGreataxe: WeaponEntry = {
    id: 'eq-greataxe-plus2',
    name: '+2 Flaming Greataxe',
    ability: 'str',
    damageDice: '1d12+1d6',
    damageType: 'slashing + fire',
    magicBonus: 2,
    mastery: 'Cleave',
    critRange: '20',
    critMult: 3,
    proficiencyRank: 'trained',
  };

  const minRng = () => 0; // rolls all 1s
  const maxRng = () => 0.9999; // rolls max on every die

  // 1) D&D 5e (2014) & D&D 5.5 (2024): STR 18 (+4) + Magic (+2) = +6 -> 1d12+1d6+6
  for (const sys of ['5e-2014', '5e-2024'] as const) {
    const hero = makeBaseCharacter({
      system: sys,
      abilities: { str: 18, dex: 12, con: 14, int: 10, wis: 10, cha: 10 },
      weapons: [flamingGreataxe],
    });
    const calc = calculateWeaponAttack(hero, flamingGreataxe);
    assert.equal(calc.damageExpression, '1d12+1d6+6');
    assert.equal(calc.critMultiplier, 2);
    assert.equal(calc.critFormulaPreview, '2d12+2d6+6');

    const normalMin = rollWeaponDamage(hero, flamingGreataxe, { isCritical: false, rng: minRng });
    const normalMax = rollWeaponDamage(hero, flamingGreataxe, { isCritical: false, rng: maxRng });
    assert.equal(normalMin.total, 8); // 1 + 1 + 6
    assert.equal(normalMax.total, 24); // 12 + 6 + 6

    // Critical hit doubles ALL dice: 2d12+2d6+6 -> min 10 (1+1+1+1+6), max 42 (12+12+6+6+6)
    const critMin = rollWeaponDamage(hero, flamingGreataxe, { isCritical: true, rng: minRng });
    const critMax = rollWeaponDamage(hero, flamingGreataxe, { isCritical: true, rng: maxRng });
    assert.equal(critMin.formula, '2d12+2d6+6');
    assert.equal(critMin.rolls.length, 4);
    assert.equal(critMin.total, 10);
    assert.equal(critMax.total, 42);

    // Statistical verification across 500 rolls
    for (let i = 0; i < 500; i++) {
      const n = rollWeaponDamage(hero, flamingGreataxe, { isCritical: false });
      assert.ok(n.total >= 8 && n.total <= 24);
      const c = rollWeaponDamage(hero, flamingGreataxe, { isCritical: true });
      assert.equal(c.rolls.length, 4);
      assert.ok(c.total >= 10 && c.total <= 42);
    }
  }

  // 2) Pathfinder 2e: Critical Hit doubles TOTAL damage (dice + flat modifiers) × 2
  const pf2Hero = makeBaseCharacter({
    system: 'pf2e',
    abilities: { str: 18, dex: 12, con: 14, int: 10, wis: 10, cha: 10 },
    weapons: [flamingGreataxe],
  });
  const pf2Calc = calculateWeaponAttack(pf2Hero, flamingGreataxe);
  assert.equal(pf2Calc.damageExpression, '1d12+1d6+6');
  assert.equal(pf2Calc.critFormulaPreview, '(1d12+1d6+6)×2');
  const pf2CritMin = rollWeaponDamage(pf2Hero, flamingGreataxe, { isCritical: true, rng: minRng });
  const pf2CritMax = rollWeaponDamage(pf2Hero, flamingGreataxe, { isCritical: true, rng: maxRng });
  assert.equal(pf2CritMin.formula, '(1d12+1d6+6)×2');
  assert.equal(pf2CritMin.total, 16); // (1 + 1 + 6) * 2
  assert.equal(pf2CritMax.total, 48); // (12 + 6 + 6) * 2

  // 3) Pathfinder 1e: ×3 Greataxe multiplies primary 1d12 and +6 flat mod by 3, bonus 1d6 fire rolls once -> 3d12+1d6+18
  const pf1Hero = makeBaseCharacter({
    system: 'pf1e',
    abilities: { str: 18, dex: 12, con: 14, int: 10, wis: 10, cha: 10 },
    weapons: [flamingGreataxe],
  });
  const pf1Calc = calculateWeaponAttack(pf1Hero, flamingGreataxe);
  assert.equal(pf1Calc.damageExpression, '1d12+1d6+6');
  assert.equal(pf1Calc.critMultiplier, 3);
  assert.equal(pf1Calc.critFormulaPreview, '3d12+1d6+18');
  const pf1CritMin = rollWeaponDamage(pf1Hero, flamingGreataxe, { isCritical: true, rng: minRng });
  const pf1CritMax = rollWeaponDamage(pf1Hero, flamingGreataxe, { isCritical: true, rng: maxRng });
  assert.equal(pf1CritMin.formula, '3d12+1d6+18');
  assert.equal(pf1CritMin.rolls.length, 4);
  assert.equal(pf1CritMin.total, 22); // 1+1+1 + 1 + 18
  assert.equal(pf1CritMax.total, 60); // 12+12+12 + 6 + 18

  // PF1e expanded crit range parsing & standard ×2 weapon
  assert.equal(parseCritRangeMin('19–20'), 19);
  assert.equal(parseCritRangeMin('15-20'), 15);
  assert.equal(parseCritRangeMin('20'), 20);
  const pf1SpellCrit = rollDamageFormula('4d6+2', 'pf1e', { isCritical: true, critMultiplier: 2, rng: minRng });
  assert.equal(pf1SpellCrit.formula, '8d6+4');
  assert.equal(pf1SpellCrit.total, 12);
});
