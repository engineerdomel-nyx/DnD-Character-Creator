import {
  EQUIPMENT_CATALOG,
  type ClassOption,
  type EquipmentCatalogItem,
} from '../data/characterBuilderData.ts';
import type {
  AbilityKey,
  CharacterInventoryItem,
  CharacterSheet,
  GameSystem,
  ProficiencyRank,
  WeaponEntry,
} from '../types/ttrpg.ts';

type ArmorSetup = CharacterSheet['armor'];

export interface CustomItemPayload {
  name: string;
  category: CharacterInventoryItem['category'];
  costGp?: number;
  quantity?: number;
  weightLb?: number;
  equipped?: boolean;
  summary?: string;
  armorStats?: CharacterInventoryItem['armorStats'];
  shieldBonus?: number;
  weaponStats?: CharacterInventoryItem['weaponStats'];
}

export function createInventoryId(prefix = 'inv'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

/**
 * Converts a catalog entry into an editable CharacterInventoryItem with full
 * armor, shield, and weapon stats preserved so equipping/editing updates AC & Strikes.
 */
export function catalogItemToInventoryItem(
  item: EquipmentCatalogItem,
  options?: {
    source?: CharacterInventoryItem['source'];
    equipped?: boolean;
    quantity?: number;
    id?: string;
  }
): CharacterInventoryItem {
  const defaultEquipped =
    options?.equipped ??
    (item.category === 'weapon' || item.category === 'armor' || item.category === 'shield');
  return {
    id: options?.id ?? createInventoryId(item.id),
    name: item.name,
    category: item.category,
    costGp: item.costGp,
    quantity: Math.max(1, options?.quantity ?? 1),
    weightLb: item.weightLb ?? 1,
    equipped: defaultEquipped,
    summary: item.summary,
    source: options?.source ?? 'catalog',
    armorStats: item.armorStats ? { ...item.armorStats } : undefined,
    shieldBonus: item.shieldBonus,
    weaponStats: item.weaponTemplate
      ? {
          ability: item.weaponTemplate.ability,
          damageDice: item.weaponTemplate.damageDice,
          damageType: item.weaponTemplate.damageType,
          magicBonus: item.weaponTemplate.magicBonus,
          isFinesse: item.weaponTemplate.isFinesse,
          isAgile: item.weaponTemplate.isAgile,
          isRanged: item.weaponTemplate.isRanged,
          mastery: item.weaponTemplate.mastery,
          critRange: item.weaponTemplate.critRange,
          critMult: item.weaponTemplate.critMult,
        }
      : undefined,
  };
}

/**
 * Builds rich, fully editable starting package inventory items from a ClassOption.
 * Separates Armor and Shield when the class kit grants both, so players can
 * independently edit, unequip, or swap either piece in Character Creation or later.
 */
export function buildStartingPackageInventory(
  cls: ClassOption
): CharacterInventoryItem[] {
  const items: CharacterInventoryItem[] = [];

  if (cls.armorSetup.category !== 'unarmored' || cls.armorSetup.baseAc > 10 || cls.armorSetup.itemBonus > 0) {
    const cleanArmorName = cls.armorSetup.label
      .replace(/\s*\+\s*Shield/i, '')
      .trim();
    items.push({
      id: `pkg-armor-${cls.id}`,
      name: cleanArmorName || cls.armorSetup.label,
      category: 'armor',
      costGp: 0,
      quantity: 1,
      weightLb:
        cls.armorSetup.category === 'heavy'
          ? 55
          : cls.armorSetup.category === 'medium'
            ? 25
            : 10,
      equipped: true,
      summary: `Starting ${cls.armorSetup.category} armor (AC ${cls.armorSetup.baseAc}${cls.armorSetup.maxDex === 0 ? '' : cls.armorSetup.maxDex !== null ? ` + DEX max ${cls.armorSetup.maxDex}` : ' + DEX'})`,
      source: 'creation',
      armorStats: {
        baseAc: cls.armorSetup.baseAc,
        maxDex: cls.armorSetup.maxDex,
        itemBonus: cls.armorSetup.itemBonus,
        armorCategory: cls.armorSetup.category,
      },
    });
  }

  if (cls.armorSetup.shieldBonus > 0) {
    items.push({
      id: `pkg-shield-${cls.id}`,
      name: 'Steel Shield',
      category: 'shield',
      costGp: 10,
      quantity: 1,
      weightLb: 6,
      equipped: true,
      summary: `+${cls.armorSetup.shieldBonus} AC Shield (Starting class kit)`,
      source: 'creation',
      shieldBonus: cls.armorSetup.shieldBonus,
    });
  }

  for (const w of cls.startingWeapons) {
    items.push({
      id: `pkg-wpn-${w.id}`,
      name: w.name,
      category: 'weapon',
      costGp: 0,
      quantity: 1,
      weightLb: w.isRanged ? 2 : 3,
      equipped: true,
      summary: `${w.damageDice} ${w.damageType}${w.mastery ? ` · ${w.mastery}` : ''}`,
      source: 'creation',
      weaponStats: {
        ability: w.ability,
        damageDice: w.damageDice,
        damageType: w.damageType,
        magicBonus: w.magicBonus,
        isFinesse: w.isFinesse,
        isAgile: w.isAgile,
        isRanged: w.isRanged,
        mastery: w.mastery,
        critRange: w.critRange,
        critMult: w.critMult,
      },
    });
  }

  items.push({
    id: `pkg-pack-${cls.id}`,
    name: "Explorer's Pack",
    category: 'gear',
    costGp: 10,
    quantity: 1,
    weightLb: 55,
    equipped: false,
    summary: 'Backpack, bedroll, rations (10 days), torches, 50 ft rope.',
    source: 'creation',
  });

  return items;
}

/**
 * Guarantees any made character (including pre-seeded sheets without an explicit
 * inventory array or with legacy items lacking structured combat stats) yields
 * a complete, editable CharacterInventoryItem list reflecting their armor, shield,
 * weapons, and gear.
 */
export function ensureSheetInventory(
  char: CharacterSheet
): CharacterInventoryItem[] {
  const existing = (char.inventory ?? []).map((item) => {
    // Hydrate structured stats onto legacy inventory items if missing
    if (item.category === 'armor' && !item.armorStats) {
      const catMatch = EQUIPMENT_CATALOG.find(
        (c) =>
          c.category === 'armor' &&
          item.name.toLowerCase().includes(c.name.toLowerCase())
      );
      return {
        ...item,
        armorStats: catMatch?.armorStats
          ? { ...catMatch.armorStats }
          : {
              baseAc: char.armor.baseAc,
              maxDex: char.armor.maxDex,
              itemBonus: char.armor.itemBonus,
              armorCategory: char.armor.category,
            },
      };
    }
    if (item.category === 'shield' && typeof item.shieldBonus !== 'number') {
      return { ...item, shieldBonus: Math.max(1, char.armor.shieldBonus || 2) };
    }
    if (item.category === 'weapon' && !item.weaponStats) {
      const wMatch = char.weapons.find(
        (w) => w.id === item.id || w.name.toLowerCase() === item.name.toLowerCase()
      );
      const catMatch = EQUIPMENT_CATALOG.find(
        (c) =>
          c.category === 'weapon' &&
          c.name.toLowerCase() === item.name.toLowerCase()
      );
      if (wMatch) {
        return {
          ...item,
          weaponStats: {
            ability: wMatch.ability,
            damageDice: wMatch.damageDice,
            damageType: wMatch.damageType,
            magicBonus: wMatch.magicBonus,
            isFinesse: wMatch.isFinesse,
            isAgile: wMatch.isAgile,
            isRanged: wMatch.isRanged,
            mastery: wMatch.mastery,
            critRange: wMatch.critRange,
            critMult: wMatch.critMult,
          },
        };
      }
      if (catMatch?.weaponTemplate) {
        return {
          ...item,
          weaponStats: {
            ability: catMatch.weaponTemplate.ability,
            damageDice: catMatch.weaponTemplate.damageDice,
            damageType: catMatch.weaponTemplate.damageType,
            magicBonus: catMatch.weaponTemplate.magicBonus,
            isFinesse: catMatch.weaponTemplate.isFinesse,
            isAgile: catMatch.weaponTemplate.isAgile,
            isRanged: catMatch.weaponTemplate.isRanged,
            mastery: catMatch.weaponTemplate.mastery,
            critRange: catMatch.weaponTemplate.critRange,
            critMult: catMatch.weaponTemplate.critMult,
          },
        };
      }
    }
    return { ...item };
  });

  if (existing.length > 0) {
    // If legacy inventory had armor label with "+ Shield" and no separate shield row, preserve cleanly
    const hasShieldRow = existing.some((i) => i.category === 'shield');
    if (!hasShieldRow && char.armor.shieldBonus > 0) {
      existing.push({
        id: `seed-shield-${char.id}`,
        name: 'Steel Shield',
        category: 'shield',
        costGp: 10,
        quantity: 1,
        weightLb: 6,
        equipped: true,
        summary: `+${char.armor.shieldBonus} AC Shield`,
        source: 'creation',
        shieldBonus: char.armor.shieldBonus,
      });
    }
    return existing;
  }

  // Synthesize inventory from pre-seeded character's armor + weapons
  const derived: CharacterInventoryItem[] = [];
  if (char.armor.category !== 'unarmored' || char.armor.baseAc > 10 || char.armor.itemBonus > 0) {
    const labelMap: Record<ArmorSetup['category'], string> = {
      unarmored: 'Traveler’s Clothes',
      light: 'Light Armor',
      medium: 'Medium Armor',
      heavy: 'Heavy Armor',
    };
    const catGuess = EQUIPMENT_CATALOG.find(
      (c) =>
        c.category === 'armor' &&
        c.armorStats?.armorCategory === char.armor.category &&
        c.armorStats?.baseAc === char.armor.baseAc
    );
    derived.push({
      id: `seed-armor-${char.id}`,
      name: catGuess?.name ?? labelMap[char.armor.category],
      category: 'armor',
      costGp: catGuess?.costGp ?? 0,
      quantity: 1,
      weightLb: catGuess?.weightLb ?? 20,
      equipped: true,
      summary:
        catGuess?.summary ??
        `AC ${char.armor.baseAc}${char.armor.maxDex === 0 ? '' : char.armor.maxDex !== null ? ` + DEX max ${char.armor.maxDex}` : ' + DEX'}`,
      source: 'creation',
      armorStats: {
        baseAc: char.armor.baseAc,
        maxDex: char.armor.maxDex,
        itemBonus: char.armor.itemBonus,
        armorCategory: char.armor.category,
      },
    });
  }

  if (char.armor.shieldBonus > 0) {
    derived.push({
      id: `seed-shield-${char.id}`,
      name: 'Steel Shield',
      category: 'shield',
      costGp: 10,
      quantity: 1,
      weightLb: 6,
      equipped: true,
      summary: `+${char.armor.shieldBonus} AC Shield`,
      source: 'creation',
      shieldBonus: char.armor.shieldBonus,
    });
  }

  for (const w of char.weapons) {
    derived.push({
      id: w.id,
      name: w.name,
      category: 'weapon',
      costGp: 0,
      quantity: 1,
      weightLb: w.isRanged ? 2 : 3,
      equipped: true,
      summary: `${w.damageDice} ${w.damageType}${w.magicBonus ? ` (+${w.magicBonus})` : ''}`,
      source: 'creation',
      weaponStats: {
        ability: w.ability,
        damageDice: w.damageDice,
        damageType: w.damageType,
        magicBonus: w.magicBonus,
        isFinesse: w.isFinesse,
        isAgile: w.isAgile,
        isRanged: w.isRanged,
        mastery: w.mastery,
        critRange: w.critRange,
        critMult: w.critMult,
      },
    });
  }

  derived.push({
    id: `seed-pack-${char.id}`,
    name: "Explorer's Pack",
    category: 'gear',
    costGp: 10,
    quantity: 1,
    weightLb: 55,
    equipped: false,
    summary: 'Backpack, bedroll, rations (10 days), torches, 50 ft rope.',
    source: 'creation',
  });

  return derived;
}

export function searchEquipmentCatalog(
  query: string,
  category: 'all' | 'armor' | 'shield' | 'weapon' | 'gear' = 'all'
): EquipmentCatalogItem[] {
  const q = query.trim().toLowerCase();
  return EQUIPMENT_CATALOG.filter((item) => {
    if (category !== 'all' && item.category !== category) return false;
    if (!q) return true;
    const hay = `${item.name} ${item.category} ${item.summary}`.toLowerCase();
    return hay.includes(q);
  });
}

/**
 * Adds a catalog item to inventory.
 * - Stackable gear increments quantity if an identical unedited gear item already exists.
 * - Armor/Shield added as equipped automatically unequips any previous item of the same slot (D&D Beyond rule).
 */
export function addCatalogItemToInventory(
  items: CharacterInventoryItem[],
  catalogItem: EquipmentCatalogItem,
  options?: {
    source?: CharacterInventoryItem['source'];
    equipOnAdd?: boolean;
  }
): CharacterInventoryItem[] {
  if (catalogItem.category === 'gear') {
    const existingIdx = items.findIndex(
      (i) =>
        i.category === 'gear' &&
        i.name.toLowerCase() === catalogItem.name.toLowerCase()
    );
    if (existingIdx !== -1) {
      return items.map((item, idx) =>
        idx === existingIdx ? { ...item, quantity: item.quantity + 1 } : item
      );
    }
  }

  const equipOnAdd =
    options?.equipOnAdd ??
    (catalogItem.category === 'weapon' ||
      (catalogItem.category === 'armor' &&
        !items.some((i) => i.category === 'armor' && i.equipped)) ||
      (catalogItem.category === 'shield' &&
        !items.some((i) => i.category === 'shield' && i.equipped)));

  const newItem = catalogItemToInventoryItem(catalogItem, {
    source: options?.source ?? 'catalog',
    equipped: equipOnAdd,
  });

  const next = items.map((item) => {
    if (equipOnAdd && catalogItem.category === 'armor' && item.category === 'armor') {
      return { ...item, equipped: false };
    }
    if (equipOnAdd && catalogItem.category === 'shield' && item.category === 'shield') {
      return { ...item, equipped: false };
    }
    return item;
  });

  return [...next, newItem];
}

export function addCustomItemToInventory(
  items: CharacterInventoryItem[],
  payload: CustomItemPayload
): CharacterInventoryItem[] {
  const trimmedName = payload.name.trim();
  if (!trimmedName) return items;

  const equipped =
    payload.equipped ??
    (payload.category === 'weapon' ||
      (payload.category === 'armor' &&
        !items.some((i) => i.category === 'armor' && i.equipped)) ||
      (payload.category === 'shield' &&
        !items.some((i) => i.category === 'shield' && i.equipped)));

  const newItem: CharacterInventoryItem = {
    id: createInventoryId('custom'),
    name: trimmedName,
    category: payload.category,
    costGp: Math.max(0, Number(payload.costGp) || 0),
    quantity: Math.max(1, Math.floor(Number(payload.quantity) || 1)),
    weightLb: Math.max(0, Number(payload.weightLb) || 0),
    equipped,
    summary: payload.summary?.trim() || 'Custom item',
    source: 'custom',
    armorStats:
      payload.category === 'armor'
        ? payload.armorStats ?? {
            baseAc: 12,
            maxDex: null,
            itemBonus: 2,
            armorCategory: 'light',
          }
        : undefined,
    shieldBonus:
      payload.category === 'shield'
        ? Math.max(1, Number(payload.shieldBonus) || 2)
        : undefined,
    weaponStats:
      payload.category === 'weapon'
        ? payload.weaponStats ?? {
            ability: 'str',
            damageDice: '1d8',
            damageType: 'slashing',
          }
        : undefined,
  };

  const next = items.map((item) => {
    if (equipped && payload.category === 'armor' && item.category === 'armor') {
      return { ...item, equipped: false };
    }
    if (equipped && payload.category === 'shield' && item.category === 'shield') {
      return { ...item, equipped: false };
    }
    return item;
  });

  return [...next, newItem];
}

export function updateInventoryItem(
  items: CharacterInventoryItem[],
  itemId: string,
  patch: Partial<Omit<CharacterInventoryItem, 'id'>>
): CharacterInventoryItem[] {
  const target = items.find((i) => i.id === itemId);
  if (!target) return items;

  const nextCategory = patch.category ?? target.category;
  const nextEquipped = patch.equipped ?? target.equipped;

  return items.map((item) => {
    if (item.id === itemId) {
      return {
        ...item,
        ...patch,
        name: patch.name !== undefined ? patch.name.trim() || item.name : item.name,
        costGp:
          patch.costGp !== undefined
            ? Math.max(0, Number(patch.costGp) || 0)
            : item.costGp,
        quantity:
          patch.quantity !== undefined
            ? Math.max(1, Math.floor(Number(patch.quantity) || 1))
            : item.quantity,
        weightLb:
          patch.weightLb !== undefined
            ? Math.max(0, Number(patch.weightLb) || 0)
            : item.weightLb,
      };
    }
    if (nextEquipped && nextCategory === 'armor' && item.category === 'armor') {
      return { ...item, equipped: false };
    }
    if (nextEquipped && nextCategory === 'shield' && item.category === 'shield') {
      return { ...item, equipped: false };
    }
    return item;
  });
}

export function removeInventoryItem(
  items: CharacterInventoryItem[],
  itemId: string
): CharacterInventoryItem[] {
  return items.filter((item) => item.id !== itemId);
}

export function adjustInventoryQuantity(
  items: CharacterInventoryItem[],
  itemId: string,
  delta: number
): CharacterInventoryItem[] {
  return items.flatMap((item) => {
    if (item.id !== itemId) return [item];
    const nextQty = item.quantity + delta;
    if (nextQty <= 0) return [];
    return [{ ...item, quantity: nextQty }];
  });
}

export function toggleEquipInventoryItem(
  items: CharacterInventoryItem[],
  itemId: string
): CharacterInventoryItem[] {
  const target = items.find((i) => i.id === itemId);
  if (!target) return items;
  const nextEquipped = !target.equipped;

  return items.map((item) => {
    if (item.id === itemId) {
      return { ...item, equipped: nextEquipped };
    }
    if (nextEquipped && target.category === 'armor' && item.category === 'armor') {
      return { ...item, equipped: false };
    }
    if (nextEquipped && target.category === 'shield' && item.category === 'shield') {
      return { ...item, equipped: false };
    }
    return item;
  });
}

export function computeTotalWeightLb(items: CharacterInventoryItem[]): number {
  const raw = items.reduce(
    (sum, item) => sum + (item.weightLb ?? 0) * Math.max(1, item.quantity),
    0
  );
  return Math.round(raw * 10) / 10;
}

/**
 * Derives live ArmorSetup, Armor Label, and WeaponEntry[] from an editable
 * inventory list according to the character's game system.
 */
export function deriveCombatLoadoutFromInventory(params: {
  inventory: CharacterInventoryItem[];
  system: GameSystem;
  defaultArmorProficiency: ProficiencyRank;
  defaultWeaponProficiency: ProficiencyRank;
  previousShieldRaised?: boolean;
}): {
  armor: ArmorSetup;
  armorLabel: string;
  weapons: WeaponEntry[];
} {
  const {
    inventory,
    system,
    defaultArmorProficiency,
    defaultWeaponProficiency,
    previousShieldRaised = false,
  } = params;

  const equippedArmor = inventory.find(
    (item) => item.category === 'armor' && item.equipped
  );
  const equippedShield = inventory.find(
    (item) => item.category === 'shield' && item.equipped
  );
  const shieldBonus = equippedShield
    ? Math.max(1, equippedShield.shieldBonus ?? 2)
    : 0;

  let armor: ArmorSetup;
  let armorLabel: string;

  if (equippedArmor?.armorStats) {
    armor = {
      baseAc: system === 'pf2e' ? 10 : equippedArmor.armorStats.baseAc,
      maxDex: equippedArmor.armorStats.maxDex,
      shieldBonus,
      shieldRaised: shieldBonus > 0 ? previousShieldRaised : false,
      itemBonus: system === 'pf2e' ? equippedArmor.armorStats.itemBonus : 0,
      armorProficiency: defaultArmorProficiency,
      category: equippedArmor.armorStats.armorCategory,
    };
    armorLabel = `${equippedArmor.name}${equippedShield ? ` + ${equippedShield.name}` : ''}`;
  } else {
    armor = {
      baseAc: 10,
      maxDex: system === 'pf2e' ? 5 : null,
      shieldBonus,
      shieldRaised: shieldBonus > 0 ? previousShieldRaised : false,
      itemBonus: 0,
      armorProficiency: defaultArmorProficiency,
      category: 'unarmored',
    };
    armorLabel = equippedShield
      ? `Unarmored + ${equippedShield.name}`
      : 'Unarmored';
  }

  const equippedWeaponItems = inventory.filter(
    (item) => item.category === 'weapon' && item.equipped
  );

  const weapons: WeaponEntry[] =
    equippedWeaponItems.length > 0
      ? equippedWeaponItems.map((item) => {
          const stats: NonNullable<CharacterInventoryItem['weaponStats']> =
            item.weaponStats ?? {
              ability: 'str',
              damageDice: '1d6',
              damageType: 'bludgeoning',
            };
          return {
            id: item.id,
            name: item.name,
            ability: stats.ability,
            damageDice: stats.damageDice,
            damageType: stats.damageType,
            magicBonus: stats.magicBonus,
            isFinesse: stats.isFinesse,
            isAgile: stats.isAgile,
            isRanged: stats.isRanged,
            mastery: system === '5e-2024' ? stats.mastery : undefined,
            critRange: system === 'pf1e' ? stats.critRange ?? '20' : undefined,
            critMult: system === 'pf1e' ? stats.critMult ?? 2 : undefined,
            proficiencyRank: defaultWeaponProficiency,
          };
        })
      : [
          {
            id: 'w-unarmed',
            name: 'Unarmed Strike',
            ability: 'str',
            damageDice: '1d4',
            damageType: 'bludgeoning',
            proficiencyRank: defaultWeaponProficiency,
          },
        ];

  return { armor, armorLabel, weapons };
}

/**
 * Updates a made CharacterSheet's inventory, gold, equipped armor, and Weapons & Strikes
 * in a single atomic pure operation (persisted via PUT /api/characters/:id).
 */
export function syncCharacterSheetFromInventory(
  char: CharacterSheet,
  nextInventory: CharacterInventoryItem[],
  nextGoldPieces?: number
): CharacterSheet {
  const defaultWeaponProficiency: ProficiencyRank =
    char.weapons[0]?.proficiencyRank ?? 'trained';

  const { armor, weapons } = deriveCombatLoadoutFromInventory({
    inventory: nextInventory,
    system: char.system,
    defaultArmorProficiency: char.armor.armorProficiency,
    defaultWeaponProficiency,
    previousShieldRaised: char.armor.shieldRaised,
  });

  return {
    ...char,
    inventory: nextInventory,
    goldPieces:
      typeof nextGoldPieces === 'number'
        ? Math.max(0, Math.round(nextGoldPieces))
        : char.goldPieces ?? 0,
    armor,
    weapons,
    builderConfig: char.builderConfig
      ? {
          ...char.builderConfig,
          customInventory: nextInventory,
        }
      : undefined,
  };
}
