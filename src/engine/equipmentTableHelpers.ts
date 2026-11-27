import {
  EQUIPMENT_CATALOG,
  type EquipmentCatalogItem,
} from '../data/characterBuilderData.ts';
import type { CharacterInventoryItem, GameSystem } from '../types/ttrpg.ts';

export type ArmorBookGroupId = 'light' | 'medium' | 'heavy' | 'shield';
export type WeaponBookGroupId =
  | 'simple-melee'
  | 'simple-ranged'
  | 'martial-melee'
  | 'martial-ranged';
export type GearBookGroupId = 'packs' | 'tools-kits' | 'magic-potions' | 'gear';

export interface ArmorAcAdditionSummary {
  armorBonus: number;
  shieldBonus: number;
  totalAddition: number;
  armorName: string | null;
  shieldName: string | null;
  displayBadge: string;
  breakdownText: string;
}

export interface RulebookArmorDetails {
  group: ArmorBookGroupId;
  groupLabel: string;
  acDisplay: string;
  acAddition: number;
  strengthReq: string;
  maxDexText: string;
  stealthText: string;
  weightText: string;
  costText: string;
  description: string;
}

export interface RulebookWeaponDetails {
  group: WeaponBookGroupId;
  groupLabel: string;
  damageText: string;
  propertiesText: string;
  masteryOrCritLabel: string;
  masteryOrCritText: string;
  weightText: string;
  costText: string;
  description: string;
}

export const ARMOR_BOOK_GROUPS: { id: ArmorBookGroupId; label: string }[] = [
  { id: 'light', label: 'Light Armor' },
  { id: 'medium', label: 'Medium Armor' },
  { id: 'heavy', label: 'Heavy Armor' },
  { id: 'shield', label: 'Shields' },
];

export const WEAPON_BOOK_GROUPS: { id: WeaponBookGroupId; label: string }[] = [
  { id: 'simple-melee', label: 'Simple Melee Weapons' },
  { id: 'simple-ranged', label: 'Simple Ranged Weapons' },
  { id: 'martial-melee', label: 'Martial Melee Weapons' },
  { id: 'martial-ranged', label: 'Martial Ranged Weapons' },
];

export const GEAR_BOOK_GROUPS: { id: GearBookGroupId; label: string }[] = [
  { id: 'packs', label: 'Equipment Packs' },
  { id: 'tools-kits', label: 'Tools & Kits' },
  { id: 'magic-potions', label: 'Potions & Wondrous Items' },
  { id: 'gear', label: 'Adventuring Gear' },
];

type ArmorOrCatalogItem = Pick<
  CharacterInventoryItem,
  'name' | 'category' | 'costGp' | 'weightLb' | 'summary' | 'armorStats' | 'shieldBonus'
> & {
  equipped?: boolean;
};

type WeaponOrCatalogItem = {
  name: string;
  category: CharacterInventoryItem['category'];
  costGp: number;
  weightLb?: number;
  summary?: string;
  weaponStats?: CharacterInventoryItem['weaponStats'];
  weaponTemplate?: EquipmentCatalogItem['weaponTemplate'];
};

const SIMPLE_MELEE_KEYWORDS = [
  'club',
  'dagger',
  'greatclub',
  'handaxe',
  'javelin',
  'light hammer',
  'mace',
  'quarterstaff',
  'sickle',
  'spear',
  'unarmed',
  'gauntlet',
  'morningstar',
];

const SIMPLE_RANGED_KEYWORDS = [
  'light crossbow',
  'shortbow',
  'dart',
  'sling',
];

const MARTIAL_RANGED_KEYWORDS = [
  'longbow',
  'heavy crossbow',
  'hand crossbow',
  'blowgun',
  'net',
  'oathbow',
  'musket',
  'pistol',
  'composite',
  'repeating crossbow',
];

function formatCost(costGp: number): string {
  if (!Number.isFinite(costGp) || costGp <= 0) return '—';
  return `${costGp.toLocaleString()} gp`;
}

function formatWeight(weightLb?: number): string {
  if (typeof weightLb !== 'number' || !Number.isFinite(weightLb) || weightLb <= 0) {
    return '—';
  }
  const rounded = Math.round(weightLb * 10) / 10;
  return `${rounded} lb.`;
}

/**
 * Computes the total AC addition granted by currently equipped armor and shield.
 */
export function computeArmorAcAddition(
  inventory: CharacterInventoryItem[],
  system: GameSystem
): ArmorAcAdditionSummary {
  const equippedArmor = inventory.find(
    (item) => item.category === 'armor' && item.equipped
  );
  const equippedShield = inventory.find(
    (item) => item.category === 'shield' && item.equipped
  );

  let armorBonus = 0;
  if (equippedArmor?.armorStats) {
    armorBonus =
      system === 'pf2e'
        ? Math.max(0, equippedArmor.armorStats.itemBonus)
        : Math.max(0, equippedArmor.armorStats.baseAc - 10);
  } else if (equippedArmor) {
    const acMatch = (equippedArmor.summary ?? '').match(/AC\s*(\d+)/i);
    if (acMatch) {
      armorBonus = Math.max(0, Number(acMatch[1]) - 10);
    }
  }

  const shieldBonus = equippedShield
    ? Math.max(0, equippedShield.shieldBonus ?? 2)
    : 0;

  const totalAddition = armorBonus + shieldBonus;
  const parts: string[] = [];
  if (equippedArmor) {
    parts.push(`${equippedArmor.name} +${armorBonus}`);
  }
  if (equippedShield) {
    parts.push(
      system === 'pf2e'
        ? `${equippedShield.name} +${shieldBonus} (Raised)`
        : `${equippedShield.name} +${shieldBonus}`
    );
  }

  return {
    armorBonus,
    shieldBonus,
    totalAddition,
    armorName: equippedArmor?.name ?? null,
    shieldName: equippedShield?.name ?? null,
    displayBadge: `+${totalAddition} AC`,
    breakdownText:
      parts.length > 0 ? parts.join(' · ') : 'Unarmored (+0 from armor/shield)',
  };
}

/**
 * Classifies an armor or shield item into its physical-rulebook table group.
 */
export function classifyArmorSubcategory(
  item: Pick<ArmorOrCatalogItem, 'name' | 'category' | 'summary' | 'armorStats'>
): ArmorBookGroupId {
  if (item.category === 'shield') return 'shield';
  const cat = item.armorStats?.armorCategory;
  if (cat === 'light' || cat === 'medium' || cat === 'heavy') {
    return cat;
  }
  const hay = `${item.name} ${item.summary}`.toLowerCase();
  if (hay.includes('shield') || hay.includes('buckler')) return 'shield';
  if (
    hay.includes('heavy') ||
    hay.includes('plate') && !hay.includes('half plate') && !hay.includes('breastplate') ||
    hay.includes('splint') ||
    hay.includes('chain mail') ||
    hay.includes('ring mail')
  ) {
    return 'heavy';
  }
  if (
    hay.includes('medium') ||
    hay.includes('half plate') ||
    hay.includes('breastplate') ||
    hay.includes('scale') ||
    hay.includes('chain shirt') ||
    hay.includes('hide') ||
    hay.includes('elven chain')
  ) {
    return 'medium';
  }
  return 'light';
}

/**
 * Classifies a weapon item into its physical-rulebook table group
 * (Simple Melee, Simple Ranged, Martial Melee, Martial Ranged).
 */
export function classifyWeaponSubcategory(
  item: WeaponOrCatalogItem
): WeaponBookGroupId {
  const stats = item.weaponStats ?? item.weaponTemplate;
  const lowerName = item.name.toLowerCase();
  const lowerSummary = (item.summary || '').toLowerCase();
  const isRanged =
    Boolean(stats?.isRanged) ||
    lowerSummary.includes('ranged') ||
    SIMPLE_RANGED_KEYWORDS.some((k) => lowerName.includes(k)) ||
    MARTIAL_RANGED_KEYWORDS.some((k) => lowerName.includes(k));

  if (isRanged) {
    if (
      SIMPLE_RANGED_KEYWORDS.some((k) => lowerName.includes(k)) &&
      !lowerName.includes('heavy crossbow') &&
      !lowerName.includes('longbow')
    ) {
      return 'simple-ranged';
    }
    if (lowerSummary.includes('simple')) return 'simple-ranged';
    return 'martial-ranged';
  }

  if (
    SIMPLE_MELEE_KEYWORDS.some((k) => lowerName.includes(k)) ||
    lowerSummary.includes('simple')
  ) {
    return 'simple-melee';
  }

  return 'martial-melee';
}

export function classifyGearSubcategory(
  item: Pick<EquipmentCatalogItem, 'name' | 'summary' | 'costGp'>
): GearBookGroupId {
  const hay = `${item.name} ${item.summary}`.toLowerCase();
  if (hay.includes('pack')) return 'packs';
  if (hay.includes('kit') || hay.includes('tools') || hay.includes('supplies')) {
    return 'tools-kits';
  }
  if (
    hay.includes('potion') ||
    hay.includes('cloak') ||
    hay.includes('ring') ||
    hay.includes('amulet') ||
    hay.includes('belt') ||
    hay.includes('headband') ||
    hay.includes('boots') ||
    hay.includes('bag of holding') ||
    hay.includes('attunement') ||
    hay.includes('rare') ||
    hay.includes('uncommon') ||
    hay.includes('wand') ||
    hay.includes('staff') ||
    item.costGp >= 100
  ) {
    return 'magic-potions';
  }
  return 'gear';
}

/**
 * Formats an armor or shield item into authentic physical-rulebook table columns.
 */
export function getRulebookArmorDetails(
  item: ArmorOrCatalogItem,
  system: GameSystem
): RulebookArmorDetails {
  const group = classifyArmorSubcategory(item);
  const groupLabel =
    ARMOR_BOOK_GROUPS.find((g) => g.id === group)?.label ?? 'Armor';
  const lowerName = item.name.toLowerCase();
  const lowerSummary = (item.summary || '').toLowerCase();

  if (group === 'shield') {
    const bonus = Math.max(1, item.shieldBonus ?? 2);
    return {
      group,
      groupLabel,
      acDisplay: system === 'pf2e' ? `+${bonus} (Raise)` : `+${bonus}`,
      acAddition: bonus,
      strengthReq: '—',
      maxDexText: '—',
      stealthText: lowerName.includes('tower') ? 'Check -10' : '—',
      weightText: formatWeight(item.weightLb),
      costText: formatCost(item.costGp),
      description: item.summary || `+${bonus} bonus to Armor Class.`,
    };
  }

  const baseAc = item.armorStats?.baseAc ?? 11;
  const maxDex = item.armorStats?.maxDex ?? (group === 'heavy' ? 0 : group === 'medium' ? 2 : null);
  const itemBonus = item.armorStats?.itemBonus ?? Math.max(0, baseAc - 10);
  const acAddition = system === 'pf2e' ? itemBonus : Math.max(0, baseAc - 10);

  let acDisplay: string;
  if (system === 'pf2e') {
    acDisplay = `+${itemBonus} AC`;
  } else if (system === 'pf1e') {
    acDisplay = `+${Math.max(0, baseAc - 10)} AC`;
  } else {
    if (maxDex === 0) {
      acDisplay = `${baseAc}`;
    } else if (maxDex !== null) {
      acDisplay = `${baseAc} + Dex (max ${maxDex})`;
    } else {
      acDisplay = `${baseAc} + Dex`;
    }
  }

  const maxDexText =
    maxDex === 0 ? '+0' : maxDex !== null ? `+${maxDex}` : 'Unlimited';

  // Strength requirements matching PHB / PF tables
  let strengthReq = '—';
  const strMatch = (item.summary ?? '').match(/STR\s*(\d+)/i);
  if (strMatch) {
    strengthReq = `Str ${strMatch[1]}`;
  } else if (!lowerName.includes('mithral')) {
    if (lowerName.includes('plate') && group === 'heavy') strengthReq = 'Str 15';
    else if (lowerName.includes('splint')) strengthReq = 'Str 15';
    else if (lowerName.includes('chain mail')) strengthReq = 'Str 13';
  }

  // Stealth / Armor Check Penalty matching PHB / PF tables
  let stealthText = '—';
  const noStealthPenalty =
    lowerSummary.includes('no stealth') || lowerName.includes('mithral');
  if (!noStealthPenalty) {
    if (
      lowerSummary.includes('stealth disadvantage') ||
      lowerName.includes('padded') ||
      lowerName.includes('scale mail') ||
      lowerName.includes('half plate') ||
      group === 'heavy'
    ) {
      stealthText =
        system === 'pf1e' || system === 'pf2e'
          ? group === 'heavy'
            ? 'ACP -5'
            : 'ACP -2'
          : 'Disadvantage';
    }
  }

  return {
    group,
    groupLabel,
    acDisplay,
    acAddition,
    strengthReq,
    maxDexText,
    stealthText,
    weightText: formatWeight(item.weightLb),
    costText: formatCost(item.costGp),
    description: item.summary || `${groupLabel} (${acDisplay})`,
  };
}

/**
 * Formats a weapon item into authentic physical-rulebook table columns.
 */
export function getRulebookWeaponDetails(
  item: WeaponOrCatalogItem,
  system: GameSystem
): RulebookWeaponDetails {
  const group = classifyWeaponSubcategory(item);
  const groupLabel =
    WEAPON_BOOK_GROUPS.find((g) => g.id === group)?.label ?? 'Weapons';
  const stats = item.weaponStats ?? item.weaponTemplate;

  const damageDice = stats?.damageDice ?? '1d6';
  const magicSuffix =
    stats?.magicBonus && stats.magicBonus > 0 ? `+${stats.magicBonus}` : '';
  const damageType = stats?.damageType ?? 'slashing';
  const damageText = `${damageDice}${magicSuffix} ${damageType}`;

  // Look up exact catalog entry AND root base weapon (e.g. "Flame Tongue Longsword" -> "Longsword")
  const lowerName = item.name.toLowerCase();
  const exactCatalogWeapon = EQUIPMENT_CATALOG.find(
    (c) => c.category === 'weapon' && c.name.toLowerCase() === lowerName
  );
  const rootBaseWeapon = EQUIPMENT_CATALOG.filter(
    (c) =>
      c.category === 'weapon' &&
      c.name.toLowerCase() !== lowerName &&
      !c.name.startsWith('+') &&
      c.name.length >= 4 &&
      lowerName.endsWith(` ${c.name.toLowerCase()}`)
  ).sort((a, b) => b.name.length - a.name.length)[0];
  const baseCatalogWeapon = exactCatalogWeapon ?? rootBaseWeapon;

  // Combine own summary + exact/root catalog summaries for trait extraction while scrubbing non-trait "light" phrases
  const combinedSource = `${item.summary || ''} ${exactCatalogWeapon?.summary ?? ''} ${rootBaseWeapon?.summary ?? ''}`;
  const scrubbedLower = combinedSource
    .toLowerCase()
    .replace(/\b(bright|dim|sun|torch|fire|flame)\s*light\b/g, '')
    .replace(/\bsunlight\b/g, '');

  const props: string[] = [];
  const seen = new Set<string>();
  const pushProp = (p: string) => {
    const key = p.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      props.push(p);
    }
  };

  if (stats?.isFinesse || /\bfinesse\b/.test(scrubbedLower)) pushProp('Finesse');
  if (/\blight\b/.test(scrubbedLower)) pushProp('Light');
  if (/\bheavy\b/.test(scrubbedLower)) pushProp('Heavy');
  if (/\btwo-handed\b/.test(scrubbedLower)) pushProp('Two-Handed');
  if (/\breach\b/.test(scrubbedLower)) pushProp('Reach');
  if (/\bloading\b/.test(scrubbedLower)) pushProp('Loading');

  const versatileMatch = combinedSource.match(/Versatile\s*\([^)]+\)/i);
  if (versatileMatch) pushProp(versatileMatch[0]);

  const thrownMatch = combinedSource.match(/Thrown\s*(?:\([^)]+\))?/i);
  if (thrownMatch) pushProp(thrownMatch[0].trim());

  const rangedMatch = combinedSource.match(/Ranged\s*\([^)]+\)/i);
  if (rangedMatch) pushProp(rangedMatch[0].replace(/^Ranged/i, 'Ammunition'));
  else if (stats?.isRanged && !thrownMatch) pushProp('Ammunition');

  if (system === 'pf2e' && stats?.isAgile) pushProp('Agile');
  if (stats?.magicBonus && stats.magicBonus > 0) {
    pushProp(`Magic +${stats.magicBonus}`);
  }
  if (/\battunement\b/i.test(item.summary || '')) {
    pushProp('Attunement');
  }

  let masteryOrCritLabel = 'Mastery';
  let masteryOrCritText = '—';
  if (system === '5e-2024') {
    masteryOrCritLabel = 'Mastery';
    masteryOrCritText =
      stats?.mastery ||
      exactCatalogWeapon?.weaponTemplate?.mastery ||
      rootBaseWeapon?.weaponTemplate?.mastery ||
      '—';
  } else if (system === 'pf1e') {
    masteryOrCritLabel = 'Critical';
    const range =
      stats?.critRange ??
      exactCatalogWeapon?.weaponTemplate?.critRange ??
      rootBaseWeapon?.weaponTemplate?.critRange ??
      '20';
    const mult =
      stats?.critMult ??
      exactCatalogWeapon?.weaponTemplate?.critMult ??
      rootBaseWeapon?.weaponTemplate?.critMult ??
      2;
    masteryOrCritText = range === '20' ? `×${mult}` : `${range}/×${mult}`;
  } else if (system === 'pf2e') {
    masteryOrCritLabel = 'Traits';
    const pf2Traits = [
      stats?.isAgile ? 'Agile' : '',
      stats?.isFinesse ? 'Finesse' : '',
      stats?.isRanged ? 'Ranged' : 'Melee',
    ].filter(Boolean);
    masteryOrCritText = pf2Traits.join(', ') || '—';
  } else {
    masteryOrCritLabel = 'Ability';
    masteryOrCritText = (stats?.ability ?? 'str').toUpperCase();
  }

  const effectiveCost =
    item.costGp > 0 ? item.costGp : baseCatalogWeapon?.costGp ?? 0;

  return {
    group,
    groupLabel,
    damageText,
    propertiesText: props.length > 0 ? props.join(', ') : '—',
    masteryOrCritLabel,
    masteryOrCritText,
    weightText: formatWeight(item.weightLb ?? baseCatalogWeapon?.weightLb),
    costText: formatCost(effectiveCost),
    description: item.summary || `${damageText} (${groupLabel})`,
  };
}

export function groupArmorItemsByBookCategory<
  T extends Pick<ArmorOrCatalogItem, 'name' | 'category' | 'summary' | 'armorStats'>,
>(items: T[]): { id: ArmorBookGroupId; label: string; items: T[] }[] {
  return ARMOR_BOOK_GROUPS.map((group) => ({
    id: group.id,
    label: group.label,
    items: items.filter((item) => classifyArmorSubcategory(item) === group.id),
  })).filter((g) => g.items.length > 0);
}

export function groupWeaponItemsByBookCategory<T extends WeaponOrCatalogItem>(
  items: T[]
): { id: WeaponBookGroupId; label: string; items: T[] }[] {
  return WEAPON_BOOK_GROUPS.map((group) => ({
    id: group.id,
    label: group.label,
    items: items.filter((item) => classifyWeaponSubcategory(item) === group.id),
  })).filter((g) => g.items.length > 0);
}

export function groupGearItemsByBookCategory<
  T extends Pick<EquipmentCatalogItem, 'name' | 'summary' | 'costGp'>,
>(items: T[]): { id: GearBookGroupId; label: string; items: T[] }[] {
  return GEAR_BOOK_GROUPS.map((group) => ({
    id: group.id,
    label: group.label,
    items: items.filter((item) => classifyGearSubcategory(item) === group.id),
  })).filter((g) => g.items.length > 0);
}
