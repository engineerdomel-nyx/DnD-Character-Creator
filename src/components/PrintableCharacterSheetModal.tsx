import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FileText,
  Maximize2,
  Printer,
  SlidersHorizontal,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CLASS_OPTIONS } from '../data/characterBuilderData';
import {
  calculateArmorClass,
  calculateSaveBonus,
  calculateSkillBonus,
  calculateSpellcastingStats,
  calculateWeaponAttack,
  formatSigned,
  get5eProficiencyBonus,
  getAbilityMod,
  SYSTEM_ABILITY_LABELS,
  SYSTEM_LABELS,
} from '../engine/rulesMath';
import type {
  AbilityKey,
  CharacterSheet,
  GameSystem,
  ProficiencyRank,
  SkillEntry,
} from '../types/ttrpg';

interface PrintableCharacterSheetModalProps {
  isOpen: boolean;
  character: CharacterSheet;
  onClose: () => void;
}

const ABILITY_ORDER: AbilityKey[] = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

const ABILITY_FULL_NAMES: Record<AbilityKey, string> = {
  str: 'Strength',
  dex: 'Dexterity',
  con: 'Constitution',
  int: 'Intelligence',
  wis: 'Wisdom',
  cha: 'Charisma',
};

const LAYOUT_TITLES: Record<GameSystem, string> = {
  '5e-2014': 'D&D 5e (2014) — Classic 3-Column Sheet',
  '5e-2024': 'D&D 5.5e (2024) — Revised Character Sheet',
  pf1e: 'Pathfinder 1e — Core Rulebook Sheet',
  pf2e: 'Pathfinder 2e — Remaster Character Sheet',
};

const STANDARD_5E_SKILLS: { id: string; name: string; ability: AbilityKey }[] = [
  { id: 'acrobatics', name: 'Acrobatics', ability: 'dex' },
  { id: 'animal-handling', name: 'Animal Handling', ability: 'wis' },
  { id: 'arcana', name: 'Arcana', ability: 'int' },
  { id: 'athletics', name: 'Athletics', ability: 'str' },
  { id: 'deception', name: 'Deception', ability: 'cha' },
  { id: 'history', name: 'History', ability: 'int' },
  { id: 'insight', name: 'Insight', ability: 'wis' },
  { id: 'intimidation', name: 'Intimidation', ability: 'cha' },
  { id: 'investigation', name: 'Investigation', ability: 'int' },
  { id: 'medicine', name: 'Medicine', ability: 'wis' },
  { id: 'nature', name: 'Nature', ability: 'int' },
  { id: 'perception', name: 'Perception', ability: 'wis' },
  { id: 'performance', name: 'Performance', ability: 'cha' },
  { id: 'persuasion', name: 'Persuasion', ability: 'cha' },
  { id: 'religion', name: 'Religion', ability: 'int' },
  { id: 'sleight-of-hand', name: 'Sleight of Hand', ability: 'dex' },
  { id: 'stealth', name: 'Stealth', ability: 'dex' },
  { id: 'survival', name: 'Survival', ability: 'wis' },
];

const STANDARD_PF1E_SKILLS: {
  id: string;
  name: string;
  ability: AbilityKey;
  trainedOnly?: boolean;
}[] = [
  { id: 'acrobatics', name: 'Acrobatics', ability: 'dex' },
  { id: 'appraise', name: 'Appraise', ability: 'int' },
  { id: 'bluff', name: 'Bluff', ability: 'cha' },
  { id: 'climb', name: 'Climb', ability: 'str' },
  { id: 'craft', name: 'Craft', ability: 'int' },
  { id: 'diplomacy', name: 'Diplomacy', ability: 'cha' },
  { id: 'disable-device', name: 'Disable Device', ability: 'dex', trainedOnly: true },
  { id: 'disguise', name: 'Disguise', ability: 'cha' },
  { id: 'escape-artist', name: 'Escape Artist', ability: 'dex' },
  { id: 'fly', name: 'Fly', ability: 'dex' },
  { id: 'handle-animal', name: 'Handle Animal', ability: 'cha', trainedOnly: true },
  { id: 'heal', name: 'Heal', ability: 'wis' },
  { id: 'intimidate', name: 'Intimidate', ability: 'cha' },
  { id: 'knowledge-arcana', name: 'Knowledge (Arcana)', ability: 'int', trainedOnly: true },
  { id: 'knowledge-dungeoneering', name: 'Knowledge (Dungeoneering)', ability: 'int', trainedOnly: true },
  { id: 'knowledge-engineering', name: 'Knowledge (Engineering)', ability: 'int', trainedOnly: true },
  { id: 'knowledge-geography', name: 'Knowledge (Geography)', ability: 'int', trainedOnly: true },
  { id: 'knowledge-history', name: 'Knowledge (History)', ability: 'int', trainedOnly: true },
  { id: 'knowledge-local', name: 'Knowledge (Local)', ability: 'int', trainedOnly: true },
  { id: 'knowledge-nature', name: 'Knowledge (Nature)', ability: 'int', trainedOnly: true },
  { id: 'knowledge-nobility', name: 'Knowledge (Nobility)', ability: 'int', trainedOnly: true },
  { id: 'knowledge-planes', name: 'Knowledge (Planes)', ability: 'int', trainedOnly: true },
  { id: 'knowledge-religion', name: 'Knowledge (Religion)', ability: 'int', trainedOnly: true },
  { id: 'linguistics', name: 'Linguistics', ability: 'int', trainedOnly: true },
  { id: 'perception', name: 'Perception', ability: 'wis' },
  { id: 'perform', name: 'Perform', ability: 'cha' },
  { id: 'profession', name: 'Profession', ability: 'wis', trainedOnly: true },
  { id: 'ride', name: 'Ride', ability: 'dex' },
  { id: 'sense-motive', name: 'Sense Motive', ability: 'wis' },
  { id: 'sleight-of-hand', name: 'Sleight of Hand', ability: 'dex', trainedOnly: true },
  { id: 'spellcraft', name: 'Spellcraft', ability: 'int', trainedOnly: true },
  { id: 'stealth', name: 'Stealth', ability: 'dex' },
  { id: 'survival', name: 'Survival', ability: 'wis' },
  { id: 'swim', name: 'Swim', ability: 'str' },
  { id: 'use-magic-device', name: 'Use Magic Device', ability: 'cha', trainedOnly: true },
];

const STANDARD_PF2E_SKILLS: { id: string; name: string; ability: AbilityKey }[] = [
  { id: 'acrobatics', name: 'Acrobatics', ability: 'dex' },
  { id: 'arcana', name: 'Arcana', ability: 'int' },
  { id: 'athletics', name: 'Athletics', ability: 'str' },
  { id: 'crafting', name: 'Crafting', ability: 'int' },
  { id: 'deception', name: 'Deception', ability: 'cha' },
  { id: 'diplomacy', name: 'Diplomacy', ability: 'cha' },
  { id: 'intimidation', name: 'Intimidation', ability: 'cha' },
  { id: 'lore', name: 'Lore (Background)', ability: 'int' },
  { id: 'medicine', name: 'Medicine', ability: 'wis' },
  { id: 'nature', name: 'Nature', ability: 'wis' },
  { id: 'occultism', name: 'Occultism', ability: 'int' },
  { id: 'performance', name: 'Performance', ability: 'cha' },
  { id: 'religion', name: 'Religion', ability: 'wis' },
  { id: 'society', name: 'Society', ability: 'int' },
  { id: 'stealth', name: 'Stealth', ability: 'dex' },
  { id: 'survival', name: 'Survival', ability: 'wis' },
  { id: 'thievery', name: 'Thievery', ability: 'dex' },
];

function getHitDiceLabel(char: CharacterSheet): string {
  if (char.classLevels && char.classLevels.length > 0) {
    return char.classLevels.map((cl) => `${cl.level}d${cl.hitDie}`).join(' + ');
  }
  const match = CLASS_OPTIONS.find(
    (c) =>
      c.system === char.system &&
      char.className.toLowerCase().includes(c.name.replace(/\s*\(.+\)/, '').toLowerCase())
  );
  return `${char.level}d${match?.hitDie ?? 8}`;
}

function resolveFullSkillList(
  char: CharacterSheet,
  standardList: { id: string; name: string; ability: AbilityKey }[]
): SkillEntry[] {
  const byId = new Map<string, SkillEntry>();
  for (const s of char.skills) {
    byId.set(s.id.toLowerCase(), s);
    byId.set(s.name.toLowerCase(), s);
  }
  const merged: SkillEntry[] = standardList.map((std) => {
    const existing =
      byId.get(std.id.toLowerCase()) ?? byId.get(std.name.toLowerCase());
    if (existing) return existing;
    return {
      id: std.id,
      name: std.name,
      ability: std.ability,
      rank: 'untrained',
      pf1Ranks: 0,
      isClassSkill: false,
    };
  });
  // Append any custom or extra character skills (e.g. specific Lore skills)
  const seenIds = new Set(merged.map((m) => m.id.toLowerCase()));
  const seenNames = new Set(merged.map((m) => m.name.toLowerCase()));
  for (const s of char.skills) {
    if (
      !seenIds.has(s.id.toLowerCase()) &&
      !seenNames.has(s.name.toLowerCase()) &&
      s.id !== 'perception'
    ) {
      merged.push(s);
    }
  }
  return merged;
}

function getSaveBonusByKey(
  char: CharacterSheet,
  keyOrName: string,
  fallbackAbility: AbilityKey
): { bonus: number; rank: ProficiencyRank; baseSave: number } {
  const found = char.saves.find(
    (s) =>
      s.id.toLowerCase() === keyOrName.toLowerCase() ||
      s.ability === fallbackAbility && (keyOrName.length === 3) ||
      s.name.toLowerCase().includes(keyOrName.toLowerCase())
  );
  if (found) {
    return {
      bonus: calculateSaveBonus(char, found),
      rank: found.rank,
      baseSave: found.baseSave ?? 0,
    };
  }
  return {
    bonus: getAbilityMod(char.abilities[fallbackAbility]),
    rank: 'untrained',
    baseSave: 0,
  };
}

function TemlBoxes({ rank }: { rank: ProficiencyRank }) {
  const order: { key: ProficiencyRank; letter: string }[] = [
    { key: 'trained', letter: 'T' },
    { key: 'expert', letter: 'E' },
    { key: 'master', letter: 'M' },
    { key: 'legendary', letter: 'L' },
  ];
  const rankIdx: Record<ProficiencyRank, number> = {
    untrained: -1,
    trained: 0,
    expert: 1,
    master: 2,
    legendary: 3,
  };
  const activeIdx = rankIdx[rank];
  return (
    <span className="inline-flex items-center gap-[2px]">
      {order.map((item, idx) => {
        const filled = idx <= activeIdx;
        return (
          <span
            key={item.letter}
            className={`inline-flex items-center justify-center w-3.5 h-3.5 text-[8px] font-bold leading-none border border-slate-800 ${
              filled ? 'bg-slate-900 text-white' : 'bg-white text-slate-400'
            }`}
          >
            {item.letter}
          </span>
        );
      })}
    </span>
  );
}

/* ============================================================================
 * 1. D&D 5e (2014) — OFFICIAL CLASSIC 3-COLUMN CHARACTER SHEET
 * ========================================================================== */
const Dnd5e2014PrintSheet: React.FC<{
  char: CharacterSheet;
  includePage2: boolean;
  blankPlayFields: boolean;
}> = ({ char, includePage2, blankPlayFields }) => {
  const ac = calculateArmorClass(char);
  const pb = get5eProficiencyBonus(char.level);
  const spellStats = calculateSpellcastingStats(char);
  const fullSkills = resolveFullSkillList(char, STANDARD_5E_SKILLS);
  const perceptionSkill = fullSkills.find((s) => s.id === 'perception');
  const passivePerception =
    10 + (perceptionSkill ? calculateSkillBonus(char, perceptionSkill) : getAbilityMod(char.abilities.wis));
  const hitDice = getHitDiceLabel(char);

  const spellsByLevel = useMemo(() => {
    const map = new Map<number, typeof char.spells>();
    for (let i = 0; i <= 9; i++) map.set(i, []);
    for (const sp of char.spells) {
      const bucket = map.get(Math.min(9, Math.max(0, sp.baseLevel))) ?? [];
      bucket.push(sp);
      map.set(sp.baseLevel, bucket);
    }
    return map;
  }, [char.spells]);

  return (
    <div className="space-y-6">
      {/* PAGE 1: CLASSIC 5E 3-COLUMN SHEET */}
      <article className="print-sheet-page bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[10px] leading-tight">
        {/* Classic 5e Header Banner */}
        <div className="grid grid-cols-12 gap-2 border-b-2 border-slate-900 pb-2.5 mb-3">
          <div className="col-span-5 flex flex-col justify-between border-2 border-slate-900 rounded-md px-3 py-2 bg-slate-50/60">
            <div className="font-display text-lg font-bold tracking-tight text-slate-950 truncate">
              {char.name}
            </div>
            <div className="text-[8px] font-semibold uppercase tracking-wider text-slate-600 border-t border-slate-400 pt-0.5 mt-1">
              Character Name
            </div>
          </div>
          <div className="col-span-7 grid grid-cols-3 gap-x-2.5 gap-y-1.5 border border-slate-700 rounded-md px-2.5 py-1.5">
            <div>
              <div className="font-semibold text-[10px] truncate">
                {char.className} {char.subclassName ? `(${char.subclassName})` : ''} · Lvl {char.level}
              </div>
              <div className="text-[7.5px] uppercase tracking-wider text-slate-500 border-t border-slate-300">
                Class &amp; Level
              </div>
            </div>
            <div>
              <div className="font-semibold text-[10px] truncate">
                {char.biographical?.background || '—'}
              </div>
              <div className="text-[7.5px] uppercase tracking-wider text-slate-500 border-t border-slate-300">
                Background
              </div>
            </div>
            <div>
              <div className="font-semibold text-[10px] truncate">
                {blankPlayFields ? '\u00A0' : 'Player'}
              </div>
              <div className="text-[7.5px] uppercase tracking-wider text-slate-500 border-t border-slate-300">
                Player Name
              </div>
            </div>
            <div>
              <div className="font-semibold text-[10px] truncate">
                {char.ancestry}
              </div>
              <div className="text-[7.5px] uppercase tracking-wider text-slate-500 border-t border-slate-300">
                Race
              </div>
            </div>
            <div>
              <div className="font-semibold text-[10px] truncate">
                {char.biographical?.alignment || '—'}
              </div>
              <div className="text-[7.5px] uppercase tracking-wider text-slate-500 border-t border-slate-300">
                Alignment
              </div>
            </div>
            <div>
              <div className="font-mono-tabular font-semibold text-[10px]">
                {char.builderConfig?.preferences.advancement === 'milestone'
                  ? 'Milestone'
                  : blankPlayFields
                    ? '\u00A0'
                    : '—'}
              </div>
              <div className="text-[7.5px] uppercase tracking-wider text-slate-500 border-t border-slate-300">
                Experience Points
              </div>
            </div>
          </div>
        </div>

        {/* Classic 3-Column Body */}
        <div className="grid grid-cols-12 gap-2.5 items-start">
          {/* COLUMN 1: ABILITIES + SAVES + SKILLS + PASSIVE + PROFICIENCIES */}
          <div className="col-span-4 space-y-2">
            <div className="grid grid-cols-12 gap-1.5">
              {/* Vertical 6 Ability Score Shields */}
              <div className="col-span-4 space-y-1.5">
                {ABILITY_ORDER.map((key) => {
                  const score = char.abilities[key];
                  const mod = getAbilityMod(score);
                  return (
                    <div
                      key={key}
                      className="border-2 border-slate-800 rounded-md p-1 text-center bg-slate-50/70"
                    >
                      <div className="text-[7.5px] font-bold uppercase tracking-wider text-slate-700">
                        {SYSTEM_ABILITY_LABELS[key]}
                      </div>
                      <div className="font-mono-tabular text-base font-bold text-slate-950 my-0.5">
                        {formatSigned(mod)}
                      </div>
                      <div className="mx-auto w-8 border border-slate-700 rounded-full bg-white text-[9px] font-mono-tabular font-semibold py-0.5">
                        {score}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Inspiration + PB + Saving Throws + Skills */}
              <div className="col-span-8 space-y-1.5">
                <div className="flex items-center gap-1.5 border border-slate-800 rounded px-1.5 py-1">
                  <span className="w-4 h-4 border border-slate-800 rounded-xs inline-block shrink-0" />
                  <span className="text-[8px] font-bold uppercase tracking-wider">
                    Inspiration
                  </span>
                </div>
                <div className="flex items-center gap-1.5 border border-slate-800 rounded px-1.5 py-1 bg-slate-50">
                  <span className="font-mono-tabular text-xs font-bold w-6 text-center">
                    {formatSigned(pb)}
                  </span>
                  <span className="text-[8px] font-bold uppercase tracking-wider">
                    Proficiency Bonus
                  </span>
                </div>

                {/* Saving Throws Box */}
                <div className="border border-slate-800 rounded p-1.5">
                  <div className="space-y-0.5">
                    {ABILITY_ORDER.map((ab) => {
                      const sv = getSaveBonusByKey(char, ab, ab);
                      const isProf = sv.rank !== 'untrained';
                      return (
                        <div
                          key={ab}
                          className="flex items-center justify-between text-[9px]"
                        >
                          <div className="flex items-center gap-1">
                            <span className="text-[8px]">
                              {isProf ? '●' : '○'}
                            </span>
                            <span className="font-mono-tabular font-semibold w-5 text-right border-b border-slate-400">
                              {formatSigned(sv.bonus)}
                            </span>
                            <span>{ABILITY_FULL_NAMES[ab]}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 mt-1 pt-0.5 border-t border-slate-300">
                    Saving Throws
                  </div>
                </div>

                {/* Classic 18-Skill List */}
                <div className="border border-slate-800 rounded p-1.5">
                  <div className="space-y-[2px]">
                    {fullSkills.slice(0, 18).map((skill) => {
                      const bonus = calculateSkillBonus(char, skill);
                      const marker =
                        skill.rank === 'expert'
                          ? '◎'
                          : skill.rank !== 'untrained'
                            ? '●'
                            : '○';
                      return (
                        <div
                          key={skill.id}
                          className="flex items-center gap-1 text-[8.5px]"
                        >
                          <span className="text-[7.5px] w-2.5">{marker}</span>
                          <span className="font-mono-tabular font-semibold w-5 text-right border-b border-slate-300">
                            {formatSigned(bonus)}
                          </span>
                          <span className="truncate flex-1">{skill.name}</span>
                          <span className="text-[7px] text-slate-500">
                            ({SYSTEM_ABILITY_LABELS[skill.ability]})
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 mt-1 pt-0.5 border-t border-slate-300">
                    Skills (● Prof · ◎ Exp)
                  </div>
                </div>
              </div>
            </div>

            {/* Passive Wisdom (Perception) */}
            <div className="flex items-center gap-2 border-2 border-slate-800 rounded px-2 py-1 bg-slate-50">
              <span className="font-mono-tabular text-sm font-bold w-6 text-center">
                {passivePerception}
              </span>
              <span className="text-[8px] font-bold uppercase tracking-wider">
                Passive Wisdom (Perception)
              </span>
            </div>

            {/* Other Proficiencies & Languages */}
            <div className="border border-slate-800 rounded p-1.5 min-h-[78px] flex flex-col justify-between">
              <div className="space-y-1 text-[8.5px]">
                <div>
                  <span className="font-bold">Armor:</span>{' '}
                  <span className="capitalize">{char.armor.category}</span>
                  {char.armor.shieldBonus > 0 ? ', Shields' : ''}
                </div>
                <div>
                  <span className="font-bold">Languages:</span>{' '}
                  {char.languages?.length ? char.languages.join(', ') : 'Common'}
                </div>
                {char.feats && char.feats.length > 0 && (
                  <div>
                    <span className="font-bold">Feats:</span>{' '}
                    {char.feats.join(', ')}
                  </div>
                )}
              </div>
              <div className="text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 mt-1 pt-0.5 border-t border-slate-300">
                Other Proficiencies &amp; Languages
              </div>
            </div>
          </div>

          {/* COLUMN 2: AC / INIT / SPEED + HP + HIT DICE + DEATH SAVES + ATTACKS + EQUIPMENT */}
          <div className="col-span-4 space-y-2">
            {/* AC / Initiative / Speed Trio */}
            <div className="grid grid-cols-3 gap-1.5">
              <div className="border-2 border-slate-900 rounded-b-xl rounded-t-sm p-1.5 text-center bg-slate-50">
                <div className="font-mono-tabular text-lg font-bold">
                  {ac.standard}
                </div>
                <div className="text-[7px] font-bold uppercase tracking-wider text-slate-600">
                  Armor Class
                </div>
              </div>
              <div className="border-2 border-slate-800 rounded p-1.5 text-center">
                <div className="font-mono-tabular text-lg font-bold">
                  {formatSigned(getAbilityMod(char.abilities.dex))}
                </div>
                <div className="text-[7px] font-bold uppercase tracking-wider text-slate-600">
                  Initiative
                </div>
              </div>
              <div className="border-2 border-slate-800 rounded p-1.5 text-center">
                <div className="font-mono-tabular text-lg font-bold">
                  {char.speed} ft
                </div>
                <div className="text-[7px] font-bold uppercase tracking-wider text-slate-600">
                  Speed
                </div>
              </div>
            </div>

            {/* Hit Points Block */}
            <div className="border-2 border-slate-800 rounded p-2 space-y-1.5 bg-slate-50/40">
              <div className="flex items-center justify-between text-[8.5px] border-b border-slate-300 pb-1">
                <span className="text-slate-600 font-semibold">
                  Hit Point Maximum
                </span>
                <span className="font-mono-tabular font-bold text-xs">
                  {char.hp.max}
                </span>
              </div>
              <div className="h-10 flex items-center justify-center">
                <span className="font-mono-tabular text-xl font-bold text-slate-900">
                  {blankPlayFields ? '' : char.hp.current}
                </span>
              </div>
              <div className="text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 border-t border-slate-300 pt-0.5">
                Current Hit Points
              </div>
            </div>

            <div className="border border-slate-800 rounded p-1.5">
              <div className="h-5 flex items-center justify-center font-mono-tabular text-xs font-semibold">
                {blankPlayFields ? '' : char.hp.temp > 0 ? `+${char.hp.temp}` : '—'}
              </div>
              <div className="text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 border-t border-slate-300 pt-0.5">
                Temporary Hit Points
              </div>
            </div>

            {/* Hit Dice & Death Saves */}
            <div className="grid grid-cols-2 gap-1.5">
              <div className="border border-slate-800 rounded p-1.5 text-center">
                <div className="text-[8px] text-slate-500">
                  Total: <span className="font-mono-tabular font-bold text-slate-900">{hitDice}</span>
                </div>
                <div className="h-5" />
                <div className="text-[7px] font-bold uppercase tracking-wider text-slate-600 border-t border-slate-300 pt-0.5">
                  Hit Dice
                </div>
              </div>
              <div className="border border-slate-800 rounded p-1.5 flex flex-col justify-between">
                <div className="space-y-1 text-[8px]">
                  <div className="flex items-center justify-between">
                    <span>Successes</span>
                    <span className="tracking-widest">○○○</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Failures</span>
                    <span className="tracking-widest">○○○</span>
                  </div>
                </div>
                <div className="text-center text-[7px] font-bold uppercase tracking-wider text-slate-600 border-t border-slate-300 pt-0.5 mt-1">
                  Death Saves
                </div>
              </div>
            </div>

            {/* Attacks & Spellcasting */}
            <div className="border border-slate-800 rounded p-1.5 min-h-[155px] flex flex-col justify-between">
              <div>
                <table className="w-full text-[8.5px] border-collapse">
                  <thead>
                    <tr className="border-b border-slate-400 text-[7px] uppercase text-slate-600">
                      <th className="text-left pb-0.5">Name</th>
                      <th className="text-center pb-0.5 w-12">Atk Bonus</th>
                      <th className="text-left pb-0.5">Damage / Type</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {char.weapons.map((w) => {
                      const calc = calculateWeaponAttack(char, w);
                      return (
                        <tr key={w.id}>
                          <td className="py-1 font-semibold pr-1">{w.name}</td>
                          <td className="py-1 text-center font-mono-tabular font-bold">
                            {formatSigned(calc.iterativeBonuses[0] ?? 0)}
                          </td>
                          <td className="py-1 font-mono-tabular">
                            {calc.damageFormula}
                          </td>
                        </tr>
                      );
                    })}
                    {Array.from({ length: Math.max(0, 3 - char.weapons.length) }).map((_, idx) => (
                      <tr key={`blank-${idx}`}>
                        <td className="py-2">&nbsp;</td>
                        <td className="py-2">&nbsp;</td>
                        <td className="py-2">&nbsp;</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {char.spells.length > 0 && (
                  <div className="mt-2 pt-1.5 border-t border-slate-300 text-[8px] text-slate-700">
                    <span className="font-bold">Spellcasting ({SYSTEM_ABILITY_LABELS[char.castingAbility]}):</span>{' '}
                    Save DC <span className="font-mono-tabular font-bold">{spellStats.spellSaveDc}</span> · Spell Attack{' '}
                    <span className="font-mono-tabular font-bold">{formatSigned(spellStats.spellAttackBonus)}</span>
                  </div>
                )}
              </div>
              <div className="text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 mt-1 pt-0.5 border-t border-slate-300">
                Attacks &amp; Spellcasting
              </div>
            </div>

            {/* Equipment & Coinage */}
            <div className="border border-slate-800 rounded p-1.5 min-h-[145px] flex flex-col justify-between">
              <div className="grid grid-cols-12 gap-1.5 flex-1">
                <div className="col-span-3 space-y-1">
                  {(['CP', 'SP', 'EP', 'GP', 'PP'] as const).map((coin) => (
                    <div
                      key={coin}
                      className="border border-slate-500 rounded px-1 py-0.5 flex items-center justify-between text-[7.5px]"
                    >
                      <span className="font-bold text-slate-500">{coin}</span>
                      <span className="font-mono-tabular font-bold">
                        {coin === 'GP' && typeof char.goldPieces === 'number'
                          ? char.goldPieces
                          : ''}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="col-span-9 text-[8.5px] space-y-0.5 pl-1">
                  {char.inventory && char.inventory.length > 0 ? (
                    char.inventory.map((item) => (
                      <div key={item.id} className="truncate">
                        • {item.name}
                        {item.quantity > 1 ? ` (×${item.quantity})` : ''}
                      </div>
                    ))
                  ) : (
                    <div className="text-slate-500">
                      • Starting class &amp; background gear
                    </div>
                  )}
                </div>
              </div>
              <div className="text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 mt-1 pt-0.5 border-t border-slate-300">
                Equipment
              </div>
            </div>
          </div>

          {/* COLUMN 3: PERSONALITY / IDEALS / BONDS / FLAWS + FEATURES & TRAITS */}
          <div className="col-span-4 space-y-2">
            {/* Classic 4-box RP Stack */}
            <div className="border border-slate-800 rounded p-1.5 space-y-1.5 bg-slate-50/40">
              {[
                { label: 'Personality Traits', val: char.notes ? char.notes.slice(0, 95) : '' },
                { label: 'Ideals', val: char.biographical?.alignment ? `Alignment: ${char.biographical.alignment}` : '' },
                { label: 'Bonds', val: char.biographical?.homeland ? `Homeland: ${char.biographical.homeland}` : '' },
                { label: 'Flaws', val: '' },
              ].map((box) => (
                <div
                  key={box.label}
                  className="border border-slate-500 rounded bg-white p-1.5 min-h-[38px] flex flex-col justify-between"
                >
                  <div className="text-[8.5px] text-slate-800">{box.val || '\u00A0'}</div>
                  <div className="text-center text-[6.5px] font-bold uppercase tracking-wider text-slate-500 border-t border-slate-200 pt-0.5">
                    {box.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Features & Traits */}
            <div className="border border-slate-800 rounded p-2 min-h-[355px] flex flex-col justify-between">
              <div className="space-y-1.5">
                {char.features.slice(0, 11).map((feat, idx) => (
                  <div key={idx} className="text-[8.5px] border-b border-slate-200 pb-1 last:border-b-0">
                    <div className="font-bold text-slate-900">
                      {feat.name}{' '}
                      <span className="font-normal text-slate-500 text-[7.5px]">
                        ({feat.source})
                      </span>
                    </div>
                    <div className="text-slate-700">{feat.summary}</div>
                  </div>
                ))}
              </div>
              <div className="text-center text-[7.5px] font-bold uppercase tracking-wider text-slate-600 mt-1 pt-0.5 border-t border-slate-300">
                Features &amp; Traits
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* PAGE 2: CLASSIC 5E SPELLCASTING SHEET */}
      {includePage2 && (
        <article className="print-sheet-page print-page-break bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[10px] leading-tight">
          <div className="grid grid-cols-12 gap-2 border-b-2 border-slate-900 pb-2.5 mb-3">
            <div className="col-span-5 border-2 border-slate-900 rounded-md px-3 py-2 bg-slate-50">
              <div className="font-display text-base font-bold">{char.className}</div>
              <div className="text-[7.5px] font-semibold uppercase tracking-wider text-slate-600 border-t border-slate-400 pt-0.5 mt-0.5">
                Spellcasting Class
              </div>
            </div>
            <div className="col-span-7 grid grid-cols-3 gap-2">
              <div className="border-2 border-slate-800 rounded px-2 py-1.5 text-center">
                <div className="font-mono-tabular text-sm font-bold">
                  {SYSTEM_ABILITY_LABELS[char.castingAbility]}
                </div>
                <div className="text-[7px] font-bold uppercase text-slate-500">
                  Spellcasting Ability
                </div>
              </div>
              <div className="border-2 border-slate-800 rounded px-2 py-1.5 text-center">
                <div className="font-mono-tabular text-sm font-bold">
                  {spellStats.spellSaveDc}
                </div>
                <div className="text-[7px] font-bold uppercase text-slate-500">
                  Spell Save DC
                </div>
              </div>
              <div className="border-2 border-slate-800 rounded px-2 py-1.5 text-center">
                <div className="font-mono-tabular text-sm font-bold">
                  {formatSigned(spellStats.spellAttackBonus)}
                </div>
                <div className="text-[7px] font-bold uppercase text-slate-500">
                  Spell Attack Bonus
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((lvl) => {
              const slot = char.spellSlots.find((s) => s.level === lvl);
              const list = spellsByLevel.get(lvl) ?? [];
              return (
                <div
                  key={lvl}
                  className="border border-slate-800 rounded p-1.5 print-avoid-break"
                >
                  <div className="flex items-center justify-between border-b border-slate-800 pb-1 mb-1 bg-slate-100 -mx-1.5 -mt-1.5 px-1.5 pt-1 rounded-t">
                    <span className="font-bold text-[9px] uppercase">
                      {lvl === 0 ? '0 · Cantrips' : `Level ${lvl}`}
                    </span>
                    {lvl > 0 && (
                      <span className="font-mono-tabular text-[8px] text-slate-700">
                        Slots: {slot?.max ?? 0} · Used:{' '}
                        {blankPlayFields ? '___' : slot?.used ?? 0}
                      </span>
                    )}
                  </div>
                  <div className="space-y-1 min-h-[78px]">
                    {list.map((sp) => (
                      <div
                        key={sp.id}
                        className="flex items-center justify-between text-[8.5px] border-b border-slate-200 pb-0.5"
                      >
                        <span className="truncate font-medium">
                          {lvl > 0 ? '● ' : ''}
                          {sp.name}
                        </span>
                        <span className="text-[7.5px] text-slate-500 font-mono-tabular shrink-0 ml-1">
                          {sp.castingTime}
                        </span>
                      </div>
                    ))}
                    {Array.from({ length: Math.max(0, 4 - list.length) }).map((_, i) => (
                      <div
                        key={i}
                        className="border-b border-slate-200 h-3.5 text-[8px] text-slate-300"
                      >
                        {lvl > 0 ? '○' : '\u00A0'}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      )}
    </div>
  );
};

/* ============================================================================
 * 2. D&D 5.5e (2024) — OFFICIAL REVISED 2024 CHARACTER SHEET
 * ========================================================================== */
const Dnd5e2024PrintSheet: React.FC<{
  char: CharacterSheet;
  includePage2: boolean;
  blankPlayFields: boolean;
}> = ({ char, includePage2, blankPlayFields }) => {
  const ac = calculateArmorClass(char);
  const pb = get5eProficiencyBonus(char.level);
  const spellStats = calculateSpellcastingStats(char);
  const fullSkills = resolveFullSkillList(char, STANDARD_5E_SKILLS);
  const perceptionSkill = fullSkills.find((s) => s.id === 'perception');
  const passivePerception =
    10 + (perceptionSkill ? calculateSkillBonus(char, perceptionSkill) : getAbilityMod(char.abilities.wis));
  const hitDice = getHitDiceLabel(char);

  const skillsByAbility = useMemo(() => {
    const grouped: Record<AbilityKey, SkillEntry[]> = {
      str: [],
      dex: [],
      con: [],
      int: [],
      wis: [],
      cha: [],
    };
    for (const sk of fullSkills) {
      grouped[sk.ability].push(sk);
    }
    return grouped;
  }, [fullSkills]);

  return (
    <div className="space-y-6">
      {/* PAGE 1: 2024 REVISED SHEET (GROUPED ABILITY+SKILL CARDS + WEAPON MASTERY) */}
      <article className="print-sheet-page bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[10px] leading-tight">
        {/* 2024 Modern Header */}
        <div className="grid grid-cols-12 gap-2.5 border-b-2 border-slate-900 pb-2.5 mb-3 items-stretch">
          <div className="col-span-9 grid grid-cols-12 gap-2">
            <div className="col-span-12 flex items-baseline justify-between border-b border-slate-800 pb-1">
              <div className="font-display text-xl font-bold tracking-tight text-slate-950">
                {char.name}
              </div>
              <div className="text-[8px] font-bold uppercase tracking-widest text-slate-500">
                D&amp;D 5.5e (2024) Character Sheet
              </div>
            </div>
            <div className="col-span-3">
              <div className="font-semibold truncate">{char.biographical?.background || '—'}</div>
              <div className="text-[7px] uppercase tracking-wider text-slate-500 border-t border-slate-300">
                Background
              </div>
            </div>
            <div className="col-span-3">
              <div className="font-semibold truncate">{char.className}</div>
              <div className="text-[7px] uppercase tracking-wider text-slate-500 border-t border-slate-300">
                Class
              </div>
            </div>
            <div className="col-span-3">
              <div className="font-semibold truncate">{char.ancestry}</div>
              <div className="text-[7px] uppercase tracking-wider text-slate-500 border-t border-slate-300">
                Species
              </div>
            </div>
            <div className="col-span-3">
              <div className="font-semibold truncate">{char.subclassName || '—'}</div>
              <div className="text-[7px] uppercase tracking-wider text-slate-500 border-t border-slate-300">
                Subclass
              </div>
            </div>
          </div>

          {/* Right-side Level Crest + XP */}
          <div className="col-span-3 grid grid-cols-2 gap-1.5">
            <div className="border-2 border-slate-900 rounded-lg p-1.5 text-center bg-slate-900 text-white flex flex-col justify-center">
              <div className="text-[7px] uppercase tracking-widest opacity-80">Level</div>
              <div className="font-mono-tabular text-xl font-bold">{char.level}</div>
            </div>
            <div className="border-2 border-slate-800 rounded-lg p-1.5 text-center flex flex-col justify-center">
              <div className="text-[7px] uppercase tracking-wider text-slate-500">XP</div>
              <div className="font-mono-tabular text-xs font-bold mt-0.5">
                {char.builderConfig?.preferences.advancement === 'milestone' ? 'Milestone' : '—'}
              </div>
            </div>
          </div>
        </div>

        {/* 2024 Top Combat Vitals Ribbon */}
        <div className="grid grid-cols-12 gap-2 mb-3">
          <div className="col-span-2 border-2 border-slate-900 rounded-lg p-1.5 text-center bg-slate-50">
            <div className="text-[7px] font-bold uppercase text-slate-600">Armor Class</div>
            <div className="font-mono-tabular text-xl font-bold">{ac.standard}</div>
            <div className="text-[7px] text-slate-500">
              Shield {char.armor.shieldBonus > 0 ? '● Yes' : '○ No'}
            </div>
          </div>
          <div className="col-span-4 border-2 border-slate-800 rounded-lg p-1.5">
            <div className="text-[7px] font-bold uppercase text-slate-600 mb-1">Hit Points</div>
            <div className="grid grid-cols-3 gap-1 text-center">
              <div className="border border-slate-300 rounded py-1">
                <div className="font-mono-tabular text-sm font-bold">
                  {blankPlayFields ? '\u00A0' : char.hp.current}
                </div>
                <div className="text-[6.5px] uppercase text-slate-500">Current</div>
              </div>
              <div className="border border-slate-300 rounded py-1 bg-slate-50">
                <div className="font-mono-tabular text-sm font-bold">{char.hp.max}</div>
                <div className="text-[6.5px] uppercase text-slate-500">Max</div>
              </div>
              <div className="border border-slate-300 rounded py-1">
                <div className="font-mono-tabular text-sm font-bold">
                  {blankPlayFields ? '\u00A0' : char.hp.temp || '—'}
                </div>
                <div className="text-[6.5px] uppercase text-slate-500">Temp</div>
              </div>
            </div>
          </div>
          <div className="col-span-2 border border-slate-800 rounded-lg p-1.5 text-center flex flex-col justify-between">
            <div className="text-[7px] font-bold uppercase text-slate-600">Hit Dice</div>
            <div className="font-mono-tabular text-xs font-bold">{hitDice}</div>
            <div className="text-[6.5px] text-slate-500">Spent: ___</div>
          </div>
          <div className="col-span-2 border border-slate-800 rounded-lg p-1.5 flex flex-col justify-between">
            <div className="text-[7px] font-bold uppercase text-slate-600 text-center">Death Saves</div>
            <div className="text-[7.5px] flex justify-between">
              <span>Pass</span>
              <span className="tracking-widest">○○○</span>
            </div>
            <div className="text-[7.5px] flex justify-between">
              <span>Fail</span>
              <span className="tracking-widest">○○○</span>
            </div>
          </div>
          <div className="col-span-2 border-2 border-slate-800 rounded-lg p-1.5 text-center flex flex-col justify-center bg-slate-50">
            <div className="text-[7px] font-bold uppercase text-slate-600">Heroic Inspiration</div>
            <div className="text-lg leading-none mt-1">
              {char.heroPoints > 0 && !blankPlayFields ? '●' : '○'}
            </div>
          </div>
        </div>

        {/* 2024 Secondary Stat Strip (PB, Initiative, Speed, Size, Passive Perception) */}
        <div className="grid grid-cols-5 gap-2 mb-3">
          {[
            { label: 'Proficiency Bonus', value: formatSigned(pb) },
            { label: 'Initiative', value: formatSigned(getAbilityMod(char.abilities.dex)) },
            { label: 'Speed', value: `${char.speed} ft` },
            { label: 'Size', value: char.biographical?.size || 'Medium' },
            { label: 'Passive Perception', value: String(passivePerception) },
          ].map((item) => (
            <div
              key={item.label}
              className="border border-slate-700 rounded px-2 py-1 flex items-center justify-between bg-slate-50/50"
            >
              <span className="text-[7px] font-bold uppercase text-slate-600">
                {item.label}
              </span>
              <span className="font-mono-tabular text-xs font-bold">{item.value}</span>
            </div>
          ))}
        </div>

        {/* 2024 Main Two-Zone Body: Left = Grouped Ability+Skill Cards, Right = Weapons w/ Mastery + Features + Feats */}
        <div className="grid grid-cols-12 gap-2.5 items-start">
          {/* Left 5 cols: Official 2024 Grouped Ability + Saving Throw + Skills Cards */}
          <div className="col-span-5 grid grid-cols-2 gap-1.5">
            {ABILITY_ORDER.map((ab) => {
              const score = char.abilities[ab];
              const mod = getAbilityMod(score);
              const sv = getSaveBonusByKey(char, ab, ab);
              const abSkills = skillsByAbility[ab];
              return (
                <div
                  key={ab}
                  className="border border-slate-800 rounded-md p-1.5 bg-white"
                >
                  <div className="flex items-center justify-between border-b border-slate-800 pb-1 mb-1">
                    <span className="text-[8px] font-bold uppercase tracking-wider">
                      {ABILITY_FULL_NAMES[ab]}
                    </span>
                    <span className="font-mono-tabular text-[8px] text-slate-500">
                      Score {score}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-1 bg-slate-100 rounded px-1.5 py-0.5">
                    <span className="text-[7.5px] font-semibold uppercase text-slate-600">
                      Modifier
                    </span>
                    <span className="font-mono-tabular text-sm font-bold">
                      {formatSigned(mod)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[8.5px] border-b border-slate-300 pb-0.5 mb-0.5 font-semibold">
                    <span>{sv.rank !== 'untrained' ? '●' : '○'} Saving Throw</span>
                    <span className="font-mono-tabular">{formatSigned(sv.bonus)}</span>
                  </div>
                  <div className="space-y-[2px]">
                    {abSkills.map((sk) => {
                      const bonus = calculateSkillBonus(char, sk);
                      const mark =
                        sk.rank === 'expert'
                          ? '◎'
                          : sk.rank !== 'untrained'
                            ? '●'
                            : '○';
                      return (
                        <div
                          key={sk.id}
                          className="flex items-center justify-between text-[8px]"
                        >
                          <span className="truncate pr-1">
                            {mark} {sk.name}
                          </span>
                          <span className="font-mono-tabular font-semibold">
                            {formatSigned(bonus)}
                          </span>
                        </div>
                      );
                    })}
                    {abSkills.length === 0 && (
                      <div className="text-[7.5px] italic text-slate-400">
                        No associated skills
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Equipment Training & Proficiencies (2024 Armor checkboxes) */}
            <div className="col-span-2 border border-slate-800 rounded-md p-2 space-y-1">
              <div className="text-[7.5px] font-bold uppercase tracking-wider text-slate-700 border-b border-slate-300 pb-0.5">
                Equipment Training &amp; Proficiencies
              </div>
              <div className="flex flex-wrap items-center gap-2.5 text-[8px]">
                <span className="font-semibold">Armor Training:</span>
                {(['light', 'medium', 'heavy'] as const).map((cat) => (
                  <span key={cat} className="capitalize">
                    {char.armor.category === cat ? '■' : '□'} {cat}
                  </span>
                ))}
                <span>{char.armor.shieldBonus > 0 ? '■' : '□'} Shields</span>
              </div>
              <div className="text-[8px]">
                <span className="font-semibold">Languages:</span>{' '}
                {char.languages?.length ? char.languages.join(', ') : 'Common'}
              </div>
            </div>
          </div>

          {/* Right 7 cols: Weapons & Damage Cantrips (w/ Mastery), Class Features, Species Traits, Feats */}
          <div className="col-span-7 space-y-2">
            {/* Weapons & Damage Cantrips Table */}
            <div className="border border-slate-800 rounded-md p-2">
              <div className="text-[8px] font-bold uppercase tracking-wider text-slate-700 border-b border-slate-400 pb-0.5 mb-1">
                Weapons &amp; Damage Cantrips
              </div>
              <table className="w-full text-[8.5px] border-collapse">
                <thead>
                  <tr className="text-[7px] uppercase text-slate-500 border-b border-slate-300">
                    <th className="text-left py-0.5">Name</th>
                    <th className="text-center py-0.5 w-14">Atk / DC</th>
                    <th className="text-left py-0.5">Damage &amp; Type</th>
                    <th className="text-left py-0.5">Mastery / Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {char.weapons.map((w) => {
                    const calc = calculateWeaponAttack(char, w);
                    return (
                      <tr key={w.id}>
                        <td className="py-1 font-semibold pr-1">{w.name}</td>
                        <td className="py-1 text-center font-mono-tabular font-bold">
                          {formatSigned(calc.iterativeBonuses[0] ?? 0)}
                        </td>
                        <td className="py-1 font-mono-tabular">{calc.damageFormula}</td>
                        <td className="py-1 font-medium text-slate-700">
                          {w.mastery ? `Mastery: ${w.mastery}` : calc.masteryOrTrait}
                        </td>
                      </tr>
                    );
                  })}
                  {char.spells
                    .filter((s) => s.baseLevel === 0)
                    .slice(0, 2)
                    .map((cantrip) => (
                      <tr key={cantrip.id}>
                        <td className="py-1 font-semibold pr-1">{cantrip.name}</td>
                        <td className="py-1 text-center font-mono-tabular font-bold">
                          {cantrip.saveType === 'Attack'
                            ? formatSigned(spellStats.spellAttackBonus)
                            : `DC ${spellStats.spellSaveDc}`}
                        </td>
                        <td className="py-1 font-mono-tabular">
                          {cantrip.damageDice ?? 'Effect'} {cantrip.damageType ?? ''}
                        </td>
                        <td className="py-1 text-slate-600">Cantrip · {cantrip.range}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

            {/* Class Features */}
            <div className="border border-slate-800 rounded-md p-2 min-h-[210px]">
              <div className="text-[8px] font-bold uppercase tracking-wider text-slate-700 border-b border-slate-400 pb-0.5 mb-1">
                Class &amp; Subclass Features
              </div>
              <div className="space-y-1">
                {char.features.slice(0, 9).map((f, idx) => (
                  <div key={idx} className="text-[8.5px] border-b border-slate-200 pb-1 last:border-b-0">
                    <span className="font-bold">{f.name}</span>{' '}
                    <span className="text-[7.5px] text-slate-500">({f.source}):</span>{' '}
                    <span className="text-slate-700">{f.summary}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Species Traits & Origin / General Feats */}
            <div className="grid grid-cols-2 gap-2">
              <div className="border border-slate-800 rounded-md p-2 min-h-[95px]">
                <div className="text-[8px] font-bold uppercase tracking-wider text-slate-700 border-b border-slate-300 pb-0.5 mb-1">
                  Species Traits ({char.ancestry})
                </div>
                <div className="text-[8px] text-slate-700 space-y-0.5">
                  <div>• Speed: {char.speed} ft · Size: {char.biographical?.size || 'Medium'}</div>
                  {char.biographical?.alignment && (
                    <div>• Alignment: {char.biographical.alignment}</div>
                  )}
                  {char.notes && <div className="pt-0.5">{char.notes.slice(0, 110)}</div>}
                </div>
              </div>
              <div className="border border-slate-800 rounded-md p-2 min-h-[95px]">
                <div className="text-[8px] font-bold uppercase tracking-wider text-slate-700 border-b border-slate-300 pb-0.5 mb-1">
                  Origin &amp; General Feats
                </div>
                <div className="text-[8px] text-slate-700 space-y-1">
                  {char.biographical?.originFeat && (
                    <div>
                      <span className="font-bold">Origin Feat:</span>{' '}
                      {char.biographical.originFeat}
                    </div>
                  )}
                  {char.feats && char.feats.length > 0 ? (
                    char.feats.map((ft) => <div key={ft}>• {ft}</div>)
                  ) : !char.biographical?.originFeat ? (
                    <div className="text-slate-400 italic">No additional feats</div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* PAGE 2: 2024 SPELLCASTING & EQUIPMENT */}
      {includePage2 && (
        <article className="print-sheet-page print-page-break bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[10px] leading-tight space-y-3">
          <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
            <div>
              <div className="font-display text-base font-bold">{char.name}</div>
              <div className="text-[8px] uppercase tracking-wider text-slate-500">
                2024 Spellcasting &amp; Equipment Sheet
              </div>
            </div>
            <div className="flex items-center gap-3 font-mono-tabular">
              <div className="border border-slate-800 rounded px-2.5 py-1 text-center">
                <div className="text-[7px] uppercase text-slate-500">Ability</div>
                <div className="font-bold">{SYSTEM_ABILITY_LABELS[char.castingAbility]}</div>
              </div>
              <div className="border border-slate-800 rounded px-2.5 py-1 text-center">
                <div className="text-[7px] uppercase text-slate-500">Spell Save DC</div>
                <div className="font-bold">{spellStats.spellSaveDc}</div>
              </div>
              <div className="border border-slate-800 rounded px-2.5 py-1 text-center">
                <div className="text-[7px] uppercase text-slate-500">Spell Attack</div>
                <div className="font-bold">{formatSigned(spellStats.spellAttackBonus)}</div>
              </div>
            </div>
          </div>

          {/* 2024 Compact Spell Slot Bar */}
          <div className="grid grid-cols-9 gap-1">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((lvl) => {
              const slot = char.spellSlots.find((s) => s.level === lvl);
              return (
                <div
                  key={lvl}
                  className="border border-slate-800 rounded p-1 text-center bg-slate-50"
                >
                  <div className="text-[7px] font-bold uppercase text-slate-600">
                    Lvl {lvl}
                  </div>
                  <div className="font-mono-tabular text-xs font-bold">
                    {slot?.max ?? 0}
                  </div>
                  <div className="text-[6.5px] text-slate-500">
                    Exp: {blankPlayFields ? '__' : slot?.used ?? 0}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 2024 Cantrips & Prepared Spells Table */}
          <div className="border border-slate-800 rounded p-2">
            <div className="text-[8px] font-bold uppercase tracking-wider text-slate-700 border-b border-slate-400 pb-0.5 mb-1">
              Cantrips &amp; Prepared Spells
            </div>
            <table className="w-full text-[8.5px] border-collapse">
              <thead>
                <tr className="text-[7px] uppercase text-slate-500 border-b border-slate-300">
                  <th className="text-center py-0.5 w-8">Lvl</th>
                  <th className="text-left py-0.5">Spell Name</th>
                  <th className="text-left py-0.5 w-20">Casting Time</th>
                  <th className="text-left py-0.5 w-16">Range</th>
                  <th className="text-center py-0.5 w-10">Conc</th>
                  <th className="text-left py-0.5">Notes / Effect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {char.spells.map((sp) => (
                  <tr key={sp.id}>
                    <td className="py-1 text-center font-mono-tabular font-bold">
                      {sp.baseLevel === 0 ? 'C' : sp.baseLevel}
                    </td>
                    <td className="py-1 font-semibold pr-2">{sp.name}</td>
                    <td className="py-1">{sp.castingTime}</td>
                    <td className="py-1">{sp.range}</td>
                    <td className="py-1 text-center">{sp.concentration ? '●' : '○'}</td>
                    <td className="py-1 text-slate-700">{sp.description}</td>
                  </tr>
                ))}
                {Array.from({ length: Math.max(0, 6 - char.spells.length) }).map((_, i) => (
                  <tr key={`sp-blank-${i}`}>
                    <td className="py-2">&nbsp;</td>
                    <td className="py-2">&nbsp;</td>
                    <td className="py-2">&nbsp;</td>
                    <td className="py-2">&nbsp;</td>
                    <td className="py-2">&nbsp;</td>
                    <td className="py-2">&nbsp;</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 2024 Equipment & Coins */}
          <div className="border border-slate-800 rounded p-2">
            <div className="flex items-center justify-between border-b border-slate-400 pb-1 mb-1.5">
              <span className="text-[8px] font-bold uppercase tracking-wider text-slate-700">
                Equipment &amp; Treasure
              </span>
              <span className="font-mono-tabular text-[8.5px] font-bold">
                CP: __ · SP: __ · EP: __ · GP: {typeof char.goldPieces === 'number' ? char.goldPieces : '__'} · PP: __
              </span>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[8.5px]">
              {char.inventory && char.inventory.length > 0 ? (
                char.inventory.map((it) => (
                  <div key={it.id} className="flex justify-between border-b border-slate-200 pb-0.5">
                    <span>
                      {it.name}
                      {it.quantity > 1 ? ` ×${it.quantity}` : ''}
                    </span>
                    <span className="font-mono-tabular text-slate-500">
                      {it.costGp} gp
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-slate-500">Starting class &amp; background equipment pack.</div>
              )}
            </div>
          </div>
        </article>
      )}
    </div>
  );
};

/* ============================================================================
 * 3. PATHFINDER 1e — OFFICIAL CLASSIC CORE RULEBOOK SHEET
 * ========================================================================== */
const Pathfinder1ePrintSheet: React.FC<{
  char: CharacterSheet;
  includePage2: boolean;
  blankPlayFields: boolean;
}> = ({ char, includePage2, blankPlayFields }) => {
  const ac = calculateArmorClass(char);
  const bab = char.bab ?? Math.floor(char.level * 0.75);
  const strMod = getAbilityMod(char.abilities.str);
  const dexMod = getAbilityMod(char.abilities.dex);
  const cmb = bab + strMod;
  const cmd = 10 + bab + strMod + dexMod;
  const fullSkills = resolveFullSkillList(char, STANDARD_PF1E_SKILLS);
  const spellStats = calculateSpellcastingStats(char);
  const fort = getSaveBonusByKey(char, 'fort', 'con');
  const ref = getSaveBonusByKey(char, 'ref', 'dex');
  const will = getSaveBonusByKey(char, 'will', 'wis');

  return (
    <div className="space-y-6">
      {/* PAGE 1: PATHFINDER 1E CORE SHEET */}
      <article className="print-sheet-page bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[9.5px] leading-tight">
        {/* Classic PF1e Top Title & Identity Grid */}
        <div className="border-b-2 border-slate-900 pb-2 mb-2.5">
          <div className="flex items-baseline justify-between mb-1.5">
            <div className="font-display text-lg font-bold tracking-tight">
              PATHFINDER 1e · CHARACTER SHEET
            </div>
            <div className="text-[8px] font-semibold uppercase tracking-wider text-slate-600">
              Favored Class: {char.biographical?.favoredClassBonus === 'skill' ? '+1 Skill Rank/Lvl' : '+1 HP/Lvl'}
            </div>
          </div>
          <div className="grid grid-cols-12 gap-x-2 gap-y-1">
            {[
              { label: 'Character Name', val: char.name, span: 'col-span-4' },
              { label: 'Alignment', val: char.biographical?.alignment || '—', span: 'col-span-2' },
              { label: 'Player', val: blankPlayFields ? '' : 'Player', span: 'col-span-2' },
              { label: 'Character Level', val: `${char.className} ${char.level}`, span: 'col-span-4' },
              { label: 'Deity', val: char.biographical?.deity || '—', span: 'col-span-3' },
              { label: 'Homeland', val: char.biographical?.homeland || '—', span: 'col-span-3' },
              { label: 'Race', val: char.ancestry, span: 'col-span-2' },
              { label: 'Size', val: char.biographical?.size || 'Medium', span: 'col-span-1' },
              { label: 'Age', val: char.biographical?.age || '—', span: 'col-span-1' },
              { label: 'Height', val: char.biographical?.height || '—', span: 'col-span-1' },
              { label: 'Weight', val: char.biographical?.weight || '—', span: 'col-span-1' },
            ].map((f) => (
              <div key={f.label} className={f.span}>
                <div className="font-semibold truncate border-b border-slate-800 pb-0.5">
                  {f.val || '\u00A0'}
                </div>
                <div className="text-[6.5px] uppercase tracking-wider text-slate-500">
                  {f.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PF1e 2-Column Classic Split (Left: Abilities, HP, AC, Saves, BAB/CMB/CMD, Weapons | Right: Skills + Languages) */}
        <div className="grid grid-cols-12 gap-2.5 items-start">
          {/* LEFT 7 COLUMNS */}
          <div className="col-span-7 space-y-2">
            {/* Ability Scores + HP/Initiative Row */}
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-7">
                <table className="w-full border-collapse text-[8.5px]">
                  <thead>
                    <tr className="bg-slate-900 text-white text-[6.5px] uppercase">
                      <th className="py-0.5 px-1 text-left">Ability</th>
                      <th className="py-0.5 px-1 text-center">Score</th>
                      <th className="py-0.5 px-1 text-center">Mod</th>
                      <th className="py-0.5 px-1 text-center">Temp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-300 border border-slate-800">
                    {ABILITY_ORDER.map((ab) => (
                      <tr key={ab}>
                        <td className="py-0.5 px-1 font-bold bg-slate-100">
                          {SYSTEM_ABILITY_LABELS[ab]}
                        </td>
                        <td className="py-0.5 px-1 text-center font-mono-tabular font-semibold">
                          {char.abilities[ab]}
                        </td>
                        <td className="py-0.5 px-1 text-center font-mono-tabular font-bold">
                          {formatSigned(getAbilityMod(char.abilities[ab]))}
                        </td>
                        <td className="py-0.5 px-1 text-center font-mono-tabular text-slate-400">
                          ___
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="col-span-5 space-y-1.5">
                <div className="border border-slate-900">
                  <div className="bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 flex justify-between">
                    <span>HP</span>
                    <span>Total: {char.hp.max}</span>
                  </div>
                  <div className="p-1.5 text-center">
                    <div className="font-mono-tabular text-base font-bold">
                      {blankPlayFields ? '\u00A0' : char.hp.current}
                    </div>
                    <div className="text-[6.5px] uppercase text-slate-500 border-t border-slate-300 mt-0.5">
                      Wounds / Current HP
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="border border-slate-800 p-1 text-center">
                    <div className="text-[6.5px] font-bold uppercase bg-slate-900 text-white -mx-1 -mt-1 mb-1 py-0.5">
                      Initiative
                    </div>
                    <div className="font-mono-tabular text-sm font-bold">
                      {formatSigned(dexMod)}
                    </div>
                  </div>
                  <div className="border border-slate-800 p-1 text-center">
                    <div className="text-[6.5px] font-bold uppercase bg-slate-900 text-white -mx-1 -mt-1 mb-1 py-0.5">
                      Speed
                    </div>
                    <div className="font-mono-tabular text-sm font-bold">
                      {char.speed} ft
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Classic PF1e AC Equation + Touch / Flat-Footed */}
            <div className="border border-slate-900 p-1.5 space-y-1.5">
              <div className="flex items-center justify-between gap-1 text-center">
                <div className="bg-slate-900 text-white px-2 py-1 font-bold text-[8px] uppercase">
                  AC
                </div>
                <div className="border-2 border-slate-900 px-2 py-0.5 font-mono-tabular text-sm font-bold">
                  {ac.standard}
                </div>
                <span className="text-[8px] font-bold">= 10 +</span>
                {[
                  { label: 'Armor', val: Math.max(0, char.armor.baseAc - 10) },
                  { label: 'Shield', val: char.armor.shieldBonus },
                  {
                    label: 'Dex',
                    val:
                      char.armor.maxDex !== null
                        ? Math.min(dexMod, char.armor.maxDex)
                        : dexMod,
                  },
                  { label: 'Size', val: 0 },
                  { label: 'Misc/Item', val: char.armor.itemBonus },
                ].map((part) => (
                  <div key={part.label} className="flex-1 border border-slate-400 px-1 py-0.5">
                    <div className="font-mono-tabular font-bold">{part.val}</div>
                    <div className="text-[6px] uppercase text-slate-500">{part.label}</div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center justify-between border border-slate-700 px-2 py-0.5 bg-slate-50">
                  <span className="text-[7.5px] font-bold uppercase">Touch AC</span>
                  <span className="font-mono-tabular font-bold text-xs">{ac.touch}</span>
                </div>
                <div className="flex items-center justify-between border border-slate-700 px-2 py-0.5 bg-slate-50">
                  <span className="text-[7.5px] font-bold uppercase">Flat-Footed AC</span>
                  <span className="font-mono-tabular font-bold text-xs">{ac.flatFooted}</span>
                </div>
              </div>
            </div>

            {/* PF1e Saving Throws Equation Table */}
            <table className="w-full border-collapse text-[8.5px]">
              <thead>
                <tr className="bg-slate-900 text-white text-[6.5px] uppercase">
                  <th className="py-0.5 px-1.5 text-left">Saving Throws</th>
                  <th className="py-0.5 px-1 text-center">Total</th>
                  <th className="py-0.5 px-1 text-center">Base</th>
                  <th className="py-0.5 px-1 text-center">Ability</th>
                  <th className="py-0.5 px-1 text-center">Magic</th>
                  <th className="py-0.5 px-1 text-center">Misc</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-300 border border-slate-900">
                {[
                  { name: 'Fortitude (CON)', data: fort, ab: getAbilityMod(char.abilities.con) },
                  { name: 'Reflex (DEX)', data: ref, ab: getAbilityMod(char.abilities.dex) },
                  { name: 'Will (WIS)', data: will, ab: getAbilityMod(char.abilities.wis) },
                ].map((row) => (
                  <tr key={row.name}>
                    <td className="py-1 px-1.5 font-bold bg-slate-50">{row.name}</td>
                    <td className="py-1 px-1 text-center font-mono-tabular font-bold text-xs">
                      {formatSigned(row.data.bonus)}
                    </td>
                    <td className="py-1 px-1 text-center font-mono-tabular">
                      {formatSigned(row.data.baseSave)}
                    </td>
                    <td className="py-1 px-1 text-center font-mono-tabular">
                      {formatSigned(row.ab)}
                    </td>
                    <td className="py-1 px-1 text-center font-mono-tabular text-slate-400">0</td>
                    <td className="py-1 px-1 text-center font-mono-tabular">
                      {formatSigned(row.data.bonus - row.data.baseSave - row.ab)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* BAB, CMB, CMD Strip */}
            <div className="grid grid-cols-3 gap-1.5">
              <div className="border border-slate-900 p-1 text-center">
                <div className="text-[6.5px] font-bold uppercase bg-slate-900 text-white -mx-1 -mt-1 mb-1 py-0.5">
                  Base Attack Bonus
                </div>
                <div className="font-mono-tabular text-sm font-bold">{formatSigned(bab)}</div>
              </div>
              <div className="border border-slate-900 p-1 text-center">
                <div className="text-[6.5px] font-bold uppercase bg-slate-900 text-white -mx-1 -mt-1 mb-1 py-0.5">
                  CMB (BAB+STR)
                </div>
                <div className="font-mono-tabular text-sm font-bold">{formatSigned(cmb)}</div>
              </div>
              <div className="border border-slate-900 p-1 text-center">
                <div className="text-[6.5px] font-bold uppercase bg-slate-900 text-white -mx-1 -mt-1 mb-1 py-0.5">
                  CMD (10+BAB+STR+DEX)
                </div>
                <div className="font-mono-tabular text-sm font-bold">{cmd}</div>
              </div>
            </div>

            {/* PF1e Classic Weapon Boxes */}
            <div className="space-y-1.5">
              {char.weapons.map((w) => {
                const calc = calculateWeaponAttack(char, w);
                const iteratives = calc.iterativeBonuses.map(formatSigned).join(' / ');
                return (
                  <div key={w.id} className="border border-slate-900">
                    <div className="grid grid-cols-12 bg-slate-900 text-white text-[6.5px] uppercase font-bold px-1.5 py-0.5">
                      <span className="col-span-5">Weapon</span>
                      <span className="col-span-4 text-center">Attack Bonus</span>
                      <span className="col-span-3 text-right">Critical</span>
                    </div>
                    <div className="grid grid-cols-12 px-1.5 py-1 text-[8.5px] border-b border-slate-300">
                      <span className="col-span-5 font-bold">{w.name}</span>
                      <span className="col-span-4 text-center font-mono-tabular font-bold">
                        {iteratives}
                      </span>
                      <span className="col-span-3 text-right font-mono-tabular">
                        {w.critRange ?? '20'}/×{w.critMult ?? 2}
                      </span>
                    </div>
                    <div className="grid grid-cols-12 px-1.5 py-0.5 text-[8px] bg-slate-50">
                      <span className="col-span-4">
                        <span className="text-slate-500">Type:</span> {w.damageType}
                      </span>
                      <span className="col-span-4">
                        <span className="text-slate-500">Range:</span> {w.isRanged ? 'Ranged' : 'Melee'}
                      </span>
                      <span className="col-span-4 text-right font-mono-tabular font-semibold">
                        Dmg: {calc.damageExpression}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Feats & Special Abilities */}
            <div className="border border-slate-900">
              <div className="bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5">
                Feats &amp; Special Abilities
              </div>
              <div className="p-1.5 space-y-1 text-[8px]">
                {char.feats && char.feats.length > 0 && (
                  <div className="border-b border-slate-200 pb-1">
                    <span className="font-bold">Feats:</span> {char.feats.join(' · ')}
                  </div>
                )}
                {char.features.slice(0, 7).map((f, i) => (
                  <div key={i}>
                    <span className="font-bold">{f.name}:</span> {f.summary}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT 5 COLUMNS: PF1e SKILLS TABLE (CS + RANKS + ABILITY + MISC) + LANGUAGES */}
          <div className="col-span-5 space-y-2">
            <table className="w-full border-collapse text-[8px]">
              <thead>
                <tr className="bg-slate-900 text-white text-[6.5px] uppercase">
                  <th className="py-0.5 px-1 text-center w-5">CS</th>
                  <th className="py-0.5 px-1 text-left">Skill Name</th>
                  <th className="py-0.5 px-1 text-center w-8">Total</th>
                  <th className="py-0.5 px-1 text-center w-7">Ab</th>
                  <th className="py-0.5 px-1 text-center w-7">Rnk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 border border-slate-900">
                {fullSkills.slice(0, 26).map((sk) => {
                  const total = calculateSkillBonus(char, sk);
                  const abMod = getAbilityMod(char.abilities[sk.ability]);
                  const ranks = sk.pf1Ranks ?? (sk.rank !== 'untrained' ? char.level : 0);
                  return (
                    <tr key={sk.id}>
                      <td className="py-[2px] px-1 text-center">
                        {sk.isClassSkill ? '■' : '□'}
                      </td>
                      <td className="py-[2px] px-1 truncate">
                        {sk.name}{' '}
                        <span className="text-[6.5px] text-slate-400">
                          ({SYSTEM_ABILITY_LABELS[sk.ability]})
                        </span>
                      </td>
                      <td className="py-[2px] px-1 text-center font-mono-tabular font-bold bg-slate-50">
                        {formatSigned(total)}
                      </td>
                      <td className="py-[2px] px-1 text-center font-mono-tabular">
                        {formatSigned(abMod)}
                      </td>
                      <td className="py-[2px] px-1 text-center font-mono-tabular">
                        {ranks}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div className="border border-slate-900">
              <div className="bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5">
                Languages
              </div>
              <div className="p-1.5 text-[8.5px]">
                {char.languages?.length ? char.languages.join(', ') : 'Common'}
              </div>
            </div>

            <div className="border border-slate-900">
              <div className="bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 flex justify-between">
                <span>Gear &amp; Money</span>
                <span className="font-mono-tabular">
                  {typeof char.goldPieces === 'number' ? `${char.goldPieces} gp` : '— gp'}
                </span>
              </div>
              <div className="p-1.5 text-[8px] space-y-0.5">
                {char.inventory && char.inventory.length > 0 ? (
                  char.inventory.slice(0, 8).map((it) => (
                    <div key={it.id} className="truncate">
                      • {it.name}
                      {it.quantity > 1 ? ` ×${it.quantity}` : ''}
                    </div>
                  ))
                ) : (
                  <div className="text-slate-500">Standard class equipment</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* PAGE 2: PF1E SPELLCASTING & CASTER LEVEL SHEET */}
      {includePage2 && (
        <article className="print-sheet-page print-page-break bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[9.5px] leading-tight space-y-3">
          <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
            <div>
              <div className="font-display text-base font-bold">{char.name}</div>
              <div className="text-[8px] uppercase tracking-wider text-slate-600">
                Pathfinder 1e · Spells &amp; Caster Level Sheet
              </div>
            </div>
            <div className="flex items-center gap-2 font-mono-tabular text-[8.5px]">
              <div className="border border-slate-900 px-2 py-1 text-center">
                <div className="text-[6.5px] uppercase text-slate-500">Caster Level</div>
                <div className="font-bold">CL {char.level}</div>
              </div>
              <div className="border border-slate-900 px-2 py-1 text-center">
                <div className="text-[6.5px] uppercase text-slate-500">Concentration</div>
                <div className="font-bold">
                  {formatSigned(char.level + getAbilityMod(char.abilities[char.castingAbility]))}
                </div>
              </div>
              <div className="border border-slate-900 px-2 py-1 text-center">
                <div className="text-[6.5px] uppercase text-slate-500">Base Save DC</div>
                <div className="font-bold">10 + Lvl + {getAbilityMod(char.abilities[char.castingAbility])}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-1.5">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((lvl) => {
              const slot = char.spellSlots.find((s) => s.level === lvl);
              const dc = 10 + lvl + getAbilityMod(char.abilities[char.castingAbility]);
              return (
                <div key={lvl} className="border border-slate-800 p-1 text-center">
                  <div className="bg-slate-900 text-white text-[6.5px] font-bold uppercase -mx-1 -mt-1 mb-1 py-0.5">
                    Level {lvl} · DC {dc}
                  </div>
                  <div className="font-mono-tabular text-[8.5px]">
                    Per Day: <strong>{lvl === 0 ? '∞' : slot?.max ?? 0}</strong>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border border-slate-900">
            <div className="bg-slate-900 text-white text-[7.5px] font-bold uppercase px-2 py-1">
              Prepared / Known Spells (Spell Attack {formatSigned(spellStats.spellAttackBonus)})
            </div>
            <table className="w-full text-[8.5px] border-collapse">
              <thead>
                <tr className="border-b border-slate-400 text-[7px] uppercase text-slate-600">
                  <th className="py-1 px-1.5 text-center w-8">Lvl</th>
                  <th className="py-1 px-1.5 text-left">Spell</th>
                  <th className="py-1 px-1.5 text-left w-20">School</th>
                  <th className="py-1 px-1.5 text-center w-12">DC</th>
                  <th className="py-1 px-1.5 text-left">Summary / Scaling</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {char.spells.map((sp) => (
                  <tr key={sp.id}>
                    <td className="py-1 px-1.5 text-center font-mono-tabular font-bold">
                      {sp.baseLevel}
                    </td>
                    <td className="py-1 px-1.5 font-semibold">{sp.name}</td>
                    <td className="py-1 px-1.5">{sp.school}</td>
                    <td className="py-1 px-1.5 text-center font-mono-tabular">
                      {10 + sp.baseLevel + getAbilityMod(char.abilities[char.castingAbility])}
                    </td>
                    <td className="py-1 px-1.5 text-slate-700">{sp.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      )}
    </div>
  );
};

/* ============================================================================
 * 4. PATHFINDER 2e — OFFICIAL REMASTER CHARACTER SHEET (TEML + 3-ACTION)
 * ========================================================================== */
const Pathfinder2ePrintSheet: React.FC<{
  char: CharacterSheet;
  includePage2: boolean;
  blankPlayFields: boolean;
}> = ({ char, includePage2, blankPlayFields }) => {
  const ac = calculateArmorClass(char);
  const spellStats = calculateSpellcastingStats(char);
  const fullSkills = resolveFullSkillList(char, STANDARD_PF2E_SKILLS);
  const perceptionSkill = char.skills.find((s) => s.id === 'perception');
  const perceptionBonus = perceptionSkill
    ? calculateSkillBonus(char, perceptionSkill)
    : getAbilityMod(char.abilities.wis) + char.level + 2;
  const perceptionRank: ProficiencyRank = perceptionSkill?.rank ?? 'trained';

  const fort = getSaveBonusByKey(char, 'fort', 'con');
  const ref = getSaveBonusByKey(char, 'ref', 'dex');
  const will = getSaveBonusByKey(char, 'will', 'wis');
  const classDc =
    10 +
    getAbilityMod(char.abilities[char.castingAbility]) +
    char.level +
    2;
  const autoCantripRank = Math.max(1, Math.ceil(char.level / 2));

  return (
    <div className="space-y-6">
      {/* PAGE 1: PF2E REMASTER SHEET */}
      <article className="print-sheet-page bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[9.5px] leading-tight">
        {/* PF2e Remaster Header Banner */}
        <div className="grid grid-cols-12 gap-2 border-b-2 border-slate-900 pb-2.5 mb-2.5">
          <div className="col-span-4 border-2 border-slate-900 rounded p-2 bg-slate-50 flex flex-col justify-between">
            <div className="font-display text-lg font-bold tracking-tight truncate">
              {char.name}
            </div>
            <div className="text-[7px] font-bold uppercase tracking-widest text-slate-600 border-t border-slate-400 pt-0.5">
              Character Name · PF2e Remaster
            </div>
          </div>
          <div className="col-span-6 grid grid-cols-2 gap-x-2 gap-y-1 border border-slate-700 rounded p-1.5">
            <div>
              <div className="font-semibold truncate">{char.ancestry}</div>
              <div className="text-[6.5px] uppercase text-slate-500 border-t border-slate-300">
                Ancestry &amp; Heritage
              </div>
            </div>
            <div>
              <div className="font-semibold truncate">{char.biographical?.background || '—'}</div>
              <div className="text-[6.5px] uppercase text-slate-500 border-t border-slate-300">
                Background
              </div>
            </div>
            <div>
              <div className="font-semibold truncate">
                {char.className} {char.subclassName ? `(${char.subclassName})` : ''}
              </div>
              <div className="text-[6.5px] uppercase text-slate-500 border-t border-slate-300">
                Class
              </div>
            </div>
            <div>
              <div className="font-semibold truncate">
                {char.biographical?.deity || '—'} · {char.biographical?.size || 'Medium'}
              </div>
              <div className="text-[6.5px] uppercase text-slate-500 border-t border-slate-300">
                Deity &amp; Size
              </div>
            </div>
          </div>
          <div className="col-span-2 grid grid-rows-2 gap-1">
            <div className="border-2 border-slate-900 rounded text-center bg-slate-900 text-white py-0.5">
              <div className="text-[6.5px] uppercase opacity-80">Level</div>
              <div className="font-mono-tabular text-base font-bold">{char.level}</div>
            </div>
            <div className="border border-slate-800 rounded text-center py-0.5">
              <div className="text-[6.5px] uppercase text-slate-500">Hero Points</div>
              <div className="text-xs tracking-widest">
                {blankPlayFields
                  ? '○○○'
                  : [1, 2, 3].map((n) => (n <= char.heroPoints ? '●' : '○')).join('')}
              </div>
            </div>
          </div>
        </div>

        {/* PF2e Remaster Attribute Modifiers Strip */}
        <div className="grid grid-cols-6 gap-1.5 mb-2.5">
          {ABILITY_ORDER.map((ab) => {
            const mod = getAbilityMod(char.abilities[ab]);
            return (
              <div
                key={ab}
                className="border-2 border-slate-800 rounded p-1 text-center bg-slate-50"
              >
                <div className="text-[7px] font-bold uppercase tracking-wider text-slate-600">
                  {SYSTEM_ABILITY_LABELS[ab]}
                </div>
                <div className="font-mono-tabular text-base font-bold text-slate-950">
                  {formatSigned(mod)}
                </div>
                <div className="text-[6.5px] text-slate-500">
                  □ Partial Boost
                </div>
              </div>
            );
          })}
        </div>

        {/* 3-Column PF2e Remaster Core */}
        <div className="grid grid-cols-12 gap-2.5 items-start">
          {/* LEFT 4 COLS: DEFENSES (AC + SHIELD + SAVES + HP + DYING/WOUNDED + PERCEPTION/CLASS DC) */}
          <div className="col-span-4 space-y-2">
            {/* Defenses / Armor Class + TEML */}
            <div className="border border-slate-900 rounded p-1.5 space-y-1.5">
              <div className="bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 -mx-1.5 -mt-1.5 rounded-t">
                Defenses &amp; Armor Class
              </div>
              <div className="flex items-center justify-between">
                <div className="border-2 border-slate-900 rounded-md px-2.5 py-1 text-center bg-slate-50">
                  <div className="font-mono-tabular text-lg font-bold">{ac.standard}</div>
                  <div className="text-[6.5px] font-bold uppercase">AC</div>
                </div>
                <div className="text-right space-y-1">
                  <div className="text-[7.5px] font-semibold capitalize">
                    {char.armor.category} Armor
                  </div>
                  <TemlBoxes rank={char.armor.armorProficiency} />
                </div>
              </div>
              <div className="grid grid-cols-4 gap-1 border-t border-slate-300 pt-1 text-center text-[7px]">
                <div>
                  <div className="font-mono-tabular font-bold">
                    {char.armor.shieldBonus > 0 ? `+${char.armor.shieldBonus}` : '—'}
                  </div>
                  <div className="text-slate-500">Shield AC</div>
                </div>
                <div>
                  <div className="font-mono-tabular font-bold">
                    {char.armor.shieldBonus > 0 ? '5' : '—'}
                  </div>
                  <div className="text-slate-500">Hardness</div>
                </div>
                <div>
                  <div className="font-mono-tabular font-bold">
                    {char.armor.shieldBonus > 0 ? '20' : '—'}
                  </div>
                  <div className="text-slate-500">Max HP</div>
                </div>
                <div>
                  <div className="font-mono-tabular font-bold">
                    {char.armor.shieldBonus > 0 ? '10' : '—'}
                  </div>
                  <div className="text-slate-500">BT</div>
                </div>
              </div>
            </div>

            {/* Saving Throws w/ TEML */}
            <div className="border border-slate-900 rounded p-1.5 space-y-1">
              <div className="bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 -mx-1.5 -mt-1.5 rounded-t">
                Saving Throws
              </div>
              {[
                { label: 'Fortitude', ab: 'CON', data: fort },
                { label: 'Reflex', ab: 'DEX', data: ref },
                { label: 'Will', ab: 'WIS', data: will },
              ].map((s) => (
                <div
                  key={s.label}
                  className="flex items-center justify-between border-b border-slate-200 pb-1 last:border-b-0"
                >
                  <div>
                    <div className="font-bold text-[8.5px]">{s.label}</div>
                    <div className="text-[7px] text-slate-500">{s.ab}</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <TemlBoxes rank={s.data.rank} />
                    <span className="font-mono-tabular text-sm font-bold w-8 text-right">
                      {formatSigned(s.data.bonus)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Hit Points + Dying / Wounded */}
            <div className="border border-slate-900 rounded p-1.5 space-y-1.5">
              <div className="bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 -mx-1.5 -mt-1.5 rounded-t">
                Hit Points
              </div>
              <div className="grid grid-cols-3 gap-1 text-center">
                <div className="border border-slate-300 rounded py-1 bg-slate-50">
                  <div className="font-mono-tabular text-sm font-bold">{char.hp.max}</div>
                  <div className="text-[6.5px] uppercase text-slate-500">Max</div>
                </div>
                <div className="border border-slate-300 rounded py-1">
                  <div className="font-mono-tabular text-sm font-bold">
                    {blankPlayFields ? '\u00A0' : char.hp.current}
                  </div>
                  <div className="text-[6.5px] uppercase text-slate-500">Current</div>
                </div>
                <div className="border border-slate-300 rounded py-1">
                  <div className="font-mono-tabular text-sm font-bold">
                    {blankPlayFields ? '\u00A0' : char.hp.temp || '—'}
                  </div>
                  <div className="text-[6.5px] uppercase text-slate-500">Temp</div>
                </div>
              </div>
              <div className="flex items-center justify-between text-[7.5px] border-t border-slate-200 pt-1">
                <span>Dying: ○○○○</span>
                <span>Wounded: [ ]</span>
              </div>
            </div>

            {/* Perception, Speed & Class DC */}
            <div className="border border-slate-900 rounded p-1.5 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[8.5px]">Perception (WIS)</span>
                <div className="flex items-center gap-1.5">
                  <TemlBoxes rank={perceptionRank} />
                  <span className="font-mono-tabular font-bold text-xs">
                    {formatSigned(perceptionBonus)}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-1 text-[8.5px]">
                <span className="font-bold">Speed</span>
                <span className="font-mono-tabular font-bold">{char.speed} feet</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-1 text-[8.5px]">
                <span className="font-bold">Class DC</span>
                <span className="font-mono-tabular font-bold">{classDc}</span>
              </div>
            </div>
          </div>

          {/* CENTER 4 COLS: FULL PF2E REMASTER SKILLS WITH TEML BOXES + LANGUAGES */}
          <div className="col-span-4 space-y-2">
            <div className="border border-slate-900 rounded p-1.5">
              <div className="bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 -mx-1.5 -mt-1.5 mb-1 rounded-t flex justify-between">
                <span>Skills</span>
                <span>T E M L</span>
              </div>
              <div className="divide-y divide-slate-200">
                {fullSkills.slice(0, 17).map((sk) => {
                  const bonus = calculateSkillBonus(char, sk);
                  return (
                    <div
                      key={sk.id}
                      className="py-[2.5px] flex items-center justify-between gap-1 text-[8px]"
                    >
                      <span className="truncate font-medium">
                        {sk.name}{' '}
                        <span className="text-[6.5px] text-slate-400">
                          ({SYSTEM_ABILITY_LABELS[sk.ability]})
                        </span>
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <TemlBoxes rank={sk.rank} />
                        <span className="font-mono-tabular font-bold w-6 text-right">
                          {formatSigned(bonus)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border border-slate-900 rounded p-1.5">
              <div className="text-[7px] font-bold uppercase text-slate-600 border-b border-slate-300 pb-0.5 mb-1">
                Languages
              </div>
              <div className="text-[8px]">
                {char.languages?.length ? char.languages.join(', ') : 'Common'}
              </div>
            </div>
          </div>

          {/* RIGHT 4 COLS: STRIKES (WITH 3-ACTION SYMBOLS & MAP) + FEATS & FEATURES */}
          <div className="col-span-4 space-y-2">
            <div className="border border-slate-900 rounded p-1.5 space-y-1.5">
              <div className="bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 -mx-1.5 -mt-1.5 rounded-t">
                Strikes (◆ 1 Action · MAP Shown)
              </div>
              {char.weapons.map((w) => {
                const calc = calculateWeaponAttack(char, w);
                return (
                  <div
                    key={w.id}
                    className="border border-slate-300 rounded p-1.5 bg-slate-50/50 space-y-0.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[8.5px]">◆ {w.name}</span>
                      <span className="font-mono-tabular font-bold text-[8.5px]">
                        {calc.iterativeBonuses.map(formatSigned).join(' / ')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[7.5px] text-slate-600">
                      <span className="font-mono-tabular">{calc.damageFormula}</span>
                      <span>{calc.masteryOrTrait}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Ancestry, Class & General Feats */}
            <div className="border border-slate-900 rounded p-1.5 min-h-[265px] space-y-1">
              <div className="bg-slate-900 text-white text-[7px] font-bold uppercase px-1.5 py-0.5 -mx-1.5 -mt-1.5 mb-1 rounded-t">
                Ancestry, Class &amp; Skill Feats
              </div>
              {char.feats && char.feats.length > 0 && (
                <div className="text-[8px] border-b border-slate-300 pb-1">
                  <span className="font-bold">Feats:</span> {char.feats.join(' · ')}
                </div>
              )}
              {char.features.slice(0, 9).map((f, idx) => (
                <div
                  key={idx}
                  className="text-[8px] border-b border-slate-200 pb-1 last:border-b-0"
                >
                  <div className="font-bold">
                    {f.name}{' '}
                    <span className="font-normal text-slate-500 text-[7px]">
                      ({f.source})
                    </span>
                  </div>
                  <div className="text-slate-700">{f.summary}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* PAGE 2: PF2E REMASTER SPELLCASTING & INVENTORY / BULK */}
      {includePage2 && (
        <article className="print-sheet-page print-page-break bg-white text-slate-900 border border-slate-300 shadow-sm p-5 w-[816px] mx-auto text-[9.5px] leading-tight space-y-3">
          <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
            <div>
              <div className="font-display text-base font-bold">{char.name}</div>
              <div className="text-[8px] uppercase tracking-wider text-slate-600">
                Pathfinder 2e Remaster · Spellcasting &amp; Bulk Inventory
              </div>
            </div>
            <div className="flex items-center gap-2 font-mono-tabular">
              <div className="border border-slate-900 rounded px-2 py-1 text-center">
                <div className="text-[6.5px] uppercase text-slate-500">Spell Attack</div>
                <div className="font-bold">{formatSigned(spellStats.spellAttackBonus)}</div>
              </div>
              <div className="border border-slate-900 rounded px-2 py-1 text-center">
                <div className="text-[6.5px] uppercase text-slate-500">Spell DC</div>
                <div className="font-bold">{spellStats.spellSaveDc}</div>
              </div>
              <div className="border border-slate-900 rounded px-2 py-1 text-center">
                <div className="text-[6.5px] uppercase text-slate-500">Focus Points</div>
                <div className="font-bold">
                  {char.focusPoints
                    ? blankPlayFields
                      ? '○'.repeat(char.focusPoints.max)
                      : '●'.repeat(char.focusPoints.current) +
                        '○'.repeat(Math.max(0, char.focusPoints.max - char.focusPoints.current))
                    : '—'}
                </div>
              </div>
            </div>
          </div>

          {/* Rank 1-10 Spell Slots */}
          <div className="grid grid-cols-10 gap-1">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((rank) => {
              const slot = char.spellSlots.find((s) => s.level === rank);
              return (
                <div key={rank} className="border border-slate-800 rounded p-1 text-center">
                  <div className="text-[6.5px] font-bold uppercase text-slate-500">
                    Rank {rank}
                  </div>
                  <div className="font-mono-tabular text-xs font-bold">
                    {slot?.max ?? 0}
                  </div>
                  <div className="text-[6px] text-slate-500">
                    Left: {blankPlayFields ? '__' : Math.max(0, (slot?.max ?? 0) - (slot?.used ?? 0))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Spells & Auto-Heightened Cantrips */}
          <div className="border border-slate-900 rounded p-2">
            <div className="flex items-center justify-between border-b border-slate-400 pb-0.5 mb-1">
              <span className="text-[8px] font-bold uppercase">
                Spells &amp; Cantrips (Auto-Heightened Cantrip Rank {autoCantripRank})
              </span>
              <TemlBoxes rank={char.castingProficiency} />
            </div>
            <table className="w-full text-[8.5px] border-collapse">
              <thead>
                <tr className="text-[7px] uppercase text-slate-500 border-b border-slate-300">
                  <th className="text-center py-0.5 w-10">Rank</th>
                  <th className="text-left py-0.5">Spell Name</th>
                  <th className="text-left py-0.5 w-16">Actions</th>
                  <th className="text-left py-0.5 w-16">Range</th>
                  <th className="text-left py-0.5">Effect / Heighten</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {char.spells.map((sp) => (
                  <tr key={sp.id}>
                    <td className="py-1 text-center font-mono-tabular font-bold">
                      {sp.baseLevel === 0 ? `C(${autoCantripRank})` : sp.baseLevel}
                    </td>
                    <td className="py-1 font-semibold pr-2">{sp.name}</td>
                    <td className="py-1">{sp.castingTime}</td>
                    <td className="py-1">{sp.range}</td>
                    <td className="py-1 text-slate-700">{sp.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Bulk & Inventory */}
          <div className="border border-slate-900 rounded p-2">
            <div className="flex items-center justify-between border-b border-slate-400 pb-1 mb-1">
              <span className="text-[8px] font-bold uppercase">Inventory &amp; Bulk</span>
              <span className="font-mono-tabular text-[8px]">
                Encumbered: {5 + getAbilityMod(char.abilities.str)} Bulk · Max:{' '}
                {10 + getAbilityMod(char.abilities.str)} Bulk · Coins:{' '}
                {typeof char.goldPieces === 'number' ? `${char.goldPieces} gp` : '—'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[8px]">
              {char.inventory && char.inventory.length > 0 ? (
                char.inventory.map((it) => (
                  <div key={it.id} className="flex justify-between border-b border-slate-200 pb-0.5">
                    <span>
                      {it.name}
                      {it.quantity > 1 ? ` ×${it.quantity}` : ''}
                    </span>
                    <span className="font-mono-tabular text-slate-500">{it.costGp} gp</span>
                  </div>
                ))
              ) : (
                <div className="text-slate-500">Standard adventuring kit &amp; equipped gear.</div>
              )}
            </div>
          </div>
        </article>
      )}
    </div>
  );
};

const PAPER_WIDTH_PX = 816;

export const PrintableCharacterSheetModal: React.FC<
  PrintableCharacterSheetModalProps
> = ({ isOpen, character, onClose }) => {
  const [selectedLayout, setSelectedLayout] = useState<GameSystem>(
    character.system
  );
  const [includePage2, setIncludePage2] = useState(true);
  const [blankPlayFields, setBlankPlayFields] = useState(false);
  const [zoomMode, setZoomMode] = useState<'fit' | 'custom'>('fit');
  const [customZoom, setCustomZoom] = useState<number>(1);
  const [mobileOptionsOpen, setMobileOptionsOpen] = useState(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const sheetContentRef = useRef<HTMLDivElement | null>(null);
  const [viewportWidth, setViewportWidth] = useState<number>(900);
  const [contentHeight, setContentHeight] = useState<number>(1100);

  // Always default to the character's native edition layout & Fit zoom when opened
  useEffect(() => {
    if (isOpen) {
      setSelectedLayout(character.system);
      setZoomMode('fit');
      setCustomZoom(1);
      setMobileOptionsOpen(false);
    }
  }, [isOpen, character.id, character.system]);

  // Measure preview viewport & sheet height for responsive Fit-to-Screen scaling
  useEffect(() => {
    if (!isOpen) return;
    const measure = () => {
      if (viewportRef.current) {
        setViewportWidth(viewportRef.current.clientWidth);
      }
      if (sheetContentRef.current) {
        setContentHeight(sheetContentRef.current.scrollHeight);
      }
    };
    measure();

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(measure)
        : null;
    if (observer) {
      if (viewportRef.current) observer.observe(viewportRef.current);
      if (sheetContentRef.current) observer.observe(sheetContentRef.current);
    }
    window.addEventListener('resize', measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [isOpen, selectedLayout, includePage2, blankPlayFields]);

  // Escape key closes preview
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Responsive horizontal padding budget: 24px on mobile, 64px on desktop
  const horizontalMargin = viewportWidth < 640 ? 24 : 64;
  const availableWidth = Math.max(280, viewportWidth - horizontalMargin);
  const fitScale = Math.min(1, availableWidth / PAPER_WIDTH_PX);
  const activeScale =
    zoomMode === 'fit'
      ? fitScale
      : Math.max(0.4, Math.min(1.5, customZoom));
  const zoomPercent = Math.round(activeScale * 100);

  function stepZoom(delta: number) {
    const base = zoomMode === 'fit' ? fitScale : customZoom;
    const next = Math.max(0.4, Math.min(1.5, Math.round((base + delta) * 20) / 20));
    setZoomMode('custom');
    setCustomZoom(next);
  }

  function jumpToPage(pageIndex: 0 | 1) {
    const container = viewportRef.current;
    const inner = sheetContentRef.current;
    if (!container || !inner) return;
    const pages = inner.querySelectorAll('.print-sheet-page');
    const target = pages[pageIndex] as HTMLElement | undefined;
    if (!target) return;
    container.scrollTo({
      top: Math.max(0, target.offsetTop * activeScale - 8),
      behavior: 'smooth',
    });
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Print ${character.name} Character Sheet`}
      className="print-reset-container fixed inset-0 z-50 flex flex-col bg-slate-900/75 backdrop-blur-xs"
    >
      {/* Top Control Bar: Compact 52px App Bar on Mobile, Full Toolbar on Desktop */}
      <header className="no-print bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-3 sm:px-6 py-2 md:py-3 shrink-0">
        <div className="flex items-center justify-between gap-2 md:gap-4">
          {/* Left: Close (mobile) + Title */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              aria-label="Close print preview"
              onClick={onClose}
              className="md:hidden min-h-[44px] min-w-[44px] -ml-1 inline-flex items-center justify-center rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
            <FileText className="hidden md:block w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0" />
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                {character.name}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {LAYOUT_TITLES[selectedLayout]}
              </p>
            </div>
          </div>

          {/* Mobile Right Trigger: Collapsible Sheet Options */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <button
              type="button"
              aria-expanded={mobileOptionsOpen}
              onClick={() => setMobileOptionsOpen((v) => !v)}
              className={`min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${
                mobileOptionsOpen
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-rose-700 dark:border-rose-700'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Options</span>
            </button>
          </div>

          {/* Desktop Controls: Layout, Toggles, Zoom, Print, Close */}
          <div className="hidden md:flex flex-wrap items-center justify-end gap-2.5">
            <label className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
              <span className="whitespace-nowrap">Layout</span>
              <select
                aria-label="Edition Print Sheet Layout"
                value={selectedLayout}
                onChange={(e) => setSelectedLayout(e.target.value as GameSystem)}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-medium text-slate-900 dark:text-slate-100"
              >
                {(['5e-2014', '5e-2024', 'pf1e', 'pf2e'] as GameSystem[]).map(
                  (sys) => (
                    <option key={sys} value={sys}>
                      {SYSTEM_LABELS[sys]}
                      {sys === character.system ? ' (Native)' : ''}
                    </option>
                  )
                )}
              </select>
            </label>

            <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer select-none whitespace-nowrap">
              <input
                type="checkbox"
                checked={includePage2}
                onChange={(e) => setIncludePage2(e.target.checked)}
                className="rounded border-slate-300 text-rose-700 focus:ring-rose-600"
              />
              <span>Page 2</span>
            </label>

            <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer select-none whitespace-nowrap">
              <input
                type="checkbox"
                checked={blankPlayFields}
                onChange={(e) => setBlankPlayFields(e.target.checked)}
                className="rounded border-slate-300 text-rose-700 focus:ring-rose-600"
              />
              <span>Blank HP/Slots</span>
            </label>

            {/* Desktop Zoom Controls */}
            <div className="inline-flex items-center gap-0.5 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => stepZoom(-0.15)}
                className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoomMode('fit')}
                className={`px-2 py-1 rounded-md text-xs font-mono-tabular font-medium transition-colors whitespace-nowrap ${
                  zoomMode === 'fit'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                }`}
              >
                {zoomMode === 'fit' ? `Fit (${zoomPercent}%)` : `${zoomPercent}%`}
              </button>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => stepZoom(0.15)}
                className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            {includePage2 && (
              <div className="inline-flex items-center gap-0.5 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                <button
                  type="button"
                  onClick={() => jumpToPage(0)}
                  className="px-2 py-1 rounded-md text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white whitespace-nowrap"
                >
                  P1
                </button>
                <button
                  type="button"
                  onClick={() => jumpToPage(1)}
                  className="px-2 py-1 rounded-md text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white whitespace-nowrap"
                >
                  P2
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[38px] inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-rose-700 text-white text-xs font-semibold hover:bg-rose-800 transition-colors whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              Print / Save PDF
            </button>

            <button
              type="button"
              aria-label="Close print preview"
              onClick={onClose}
              className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Collapsible Mobile Options Panel (only shown on mobile when toggled) */}
        {mobileOptionsOpen && (
          <div className="md:hidden mt-2.5 pt-2.5 border-t border-slate-200 dark:border-slate-800 space-y-3 pb-1">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Edition Sheet Layout
              </span>
              <select
                aria-label="Edition Print Sheet Layout (Mobile)"
                value={selectedLayout}
                onChange={(e) => setSelectedLayout(e.target.value as GameSystem)}
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-medium text-slate-900 dark:text-slate-100"
              >
                {(['5e-2014', '5e-2024', 'pf1e', 'pf2e'] as GameSystem[]).map(
                  (sys) => (
                    <option key={sys} value={sys}>
                      {SYSTEM_LABELS[sys]}
                      {sys === character.system ? ' (Native)' : ''}
                    </option>
                  )
                )}
              </select>
            </label>

            <div className="grid grid-cols-2 gap-2">
              <label className="min-h-[44px] flex items-center gap-2 px-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includePage2}
                  onChange={(e) => setIncludePage2(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-rose-700 focus:ring-rose-600"
                />
                <span>Include Page 2</span>
              </label>

              <label className="min-h-[44px] flex items-center gap-2 px-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={blankPlayFields}
                  onChange={(e) => setBlankPlayFields(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-rose-700 focus:ring-rose-600"
                />
                <span>Blank HP &amp; Slots</span>
              </label>
            </div>

            {includePage2 && (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    jumpToPage(0);
                    setMobileOptionsOpen(false);
                  }}
                  className="min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900"
                >
                  Jump to Page 1
                </button>
                <button
                  type="button"
                  onClick={() => {
                    jumpToPage(1);
                    setMobileOptionsOpen(false);
                  }}
                  className="min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900"
                >
                  Jump to Page 2
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Scrollable & Pan-Friendly Paper Preview Canvas */}
      <div
        ref={viewportRef}
        className="print-reset-container flex-1 overflow-auto p-3 sm:p-6 md:p-8 bg-slate-200/90 dark:bg-slate-950/95"
      >
        <div
          className="print-unscale-outer mx-auto"
          style={{
            width: `${Math.round(PAPER_WIDTH_PX * activeScale)}px`,
            height: `${Math.ceil(contentHeight * activeScale)}px`,
          }}
        >
          <div
            ref={sheetContentRef}
            className="print-unscale-inner origin-top-left"
            style={{
              width: `${PAPER_WIDTH_PX}px`,
              transform: `scale(${activeScale})`,
            }}
          >
            {selectedLayout === '5e-2014' && (
              <Dnd5e2014PrintSheet
                char={character}
                includePage2={includePage2}
                blankPlayFields={blankPlayFields}
              />
            )}
            {selectedLayout === '5e-2024' && (
              <Dnd5e2024PrintSheet
                char={character}
                includePage2={includePage2}
                blankPlayFields={blankPlayFields}
              />
            )}
            {selectedLayout === 'pf1e' && (
              <Pathfinder1ePrintSheet
                char={character}
                includePage2={includePage2}
                blankPlayFields={blankPlayFields}
              />
            )}
            {selectedLayout === 'pf2e' && (
              <Pathfinder2ePrintSheet
                char={character}
                includePage2={includePage2}
                blankPlayFields={blankPlayFields}
              />
            )}
          </div>
        </div>
      </div>

      {/* Mobile Thumb-Zone Bottom Bar (Zoom / Fit + Primary Print CTA) */}
      <div className="no-print md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Zoom out"
            onClick={() => stepZoom(-0.2)}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-950"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (zoomMode === 'fit') {
                setZoomMode('custom');
                setCustomZoom(1);
              } else {
                setZoomMode('fit');
              }
            }}
            className="min-h-[44px] px-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-mono-tabular font-semibold text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{zoomMode === 'fit' ? `Fit · ${zoomPercent}%` : `${zoomPercent}%`}</span>
          </button>
          <button
            type="button"
            aria-label="Zoom in"
            onClick={() => stepZoom(0.2)}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-950"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="min-h-[44px] flex-1 max-w-[170px] inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-rose-700 text-white text-xs font-semibold hover:bg-rose-800 active:scale-[0.98] transition-all whitespace-nowrap"
        >
          <Printer className="w-4 h-4" />
          <span>Print / PDF</span>
        </button>
      </div>
    </div>
  );
};
