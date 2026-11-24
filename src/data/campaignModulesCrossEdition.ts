import type { CampaignModuleEntry } from '../types/ttrpg.ts';

/**
 * Multi-System Cross-Edition Campaign Modules playable across combinations of
 * Pathfinder 1e, Pathfinder 2e, D&D 5e (2014), and D&D 5.5 (2024),
 * complete with all volumes/books and associated Map Folio books.
 */
export const CAMPAIGN_MODULES_CROSS_EDITION: CampaignModuleEntry[] = [
  {
    id: 'mod-kingmaker-ap',
    title: 'Kingmaker Adventure Path',
    publisher: 'Paizo',
    setting: 'The Stolen Lands (Golarion)',
    levelRange: 'Levels 1–20',
    supportedSystems: ['pf1e', 'pf2e', '5e-2014', '5e-2024'],
    summary:
      'Explore the untamed Stolen Lands, defeat the Stag Lord, found your own frontier kingdom, and survive ancient fey conspiracies in a full hex-crawl sandbox.',
    tags: ['sandbox', 'kingdom-building', 'hex-crawl', 'fey', 'wilderness', 'frontier'],
    year: 2022,
    books: [
      { volumeNumber: 1, title: 'Stolen Land', levelRange: 'Levels 1–4', summary: 'Chart the Greenbelt, defeat the Stag Lord’s bandits, and earn your charter.' },
      { volumeNumber: 2, title: 'Rivers Run Red', levelRange: 'Levels 5–7', summary: 'Found your capital and repel troll raiders from the southern Narlmarches.' },
      { volumeNumber: 3, title: 'The Varnhold Vanishing', levelRange: 'Levels 8–10', summary: 'Investigate a vanished neighboring colony and breach Vordakai’s ancient cyclops tomb.' },
      { volumeNumber: 4, title: 'Blood for Blood', levelRange: 'Levels 11–13', summary: 'Defeat the exiled baron Armag the Twice-Born and Fort Drelev’s treachery.' },
      { volumeNumber: 5, title: 'War of the River Kings', levelRange: 'Levels 14–16', summary: 'Win the Tournament of Rushlight and overthrow King Irovetti of Pitax.' },
      { volumeNumber: 6, title: 'Sound of a Thousand Screams', levelRange: 'Levels 17–20', summary: 'Cross into the First World to confront Nyrissa in the House at the Edge of Time.' },
    ],
    mapFolios: [
      {
        id: 'folio-cross-kingmaker',
        title: 'Kingmaker Stolen Lands Poster Map Folio & Companion Flip-Mats',
        description: 'Four-panel Stolen Lands hex map, Stag Lord’s Fort, and Kingdom Management sheet.',
        maps: [
          {
            id: 'map-km-stagfort',
            name: 'The Stag Lord’s Hilltop Fort',
            description: 'Palisaded ruin perched above the Tuskwater shore.',
            theme: 'forest',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'keep',
          },
          {
            id: 'map-km-greenbelt',
            name: 'Oleg’s Trading Post & Greenbelt',
            description: 'Walled frontier outpost at the edge of the untamed Stolen Lands.',
            theme: 'town',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'wilderness',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-abomination-vaults',
    title: 'Abomination Vaults',
    publisher: 'Paizo',
    setting: 'Otari & Gauntlight Keep (Golarion)',
    levelRange: 'Levels 1–10',
    supportedSystems: ['pf2e', '5e-2014', '5e-2024'],
    summary:
      'Descend beneath the eerie Gauntlight lighthouse into a sprawling ten-level megadungeon built by the wicked sorceress Belcorra Haruvex.',
    tags: ['megadungeon', 'undead', 'aberrations', 'dungeon-crawl', 'otari'],
    year: 2023,
    books: [
      { volumeNumber: 1, title: 'Ruins of Gauntlight', levelRange: 'Levels 1–4', summary: 'Explore Fogfen, breach Gauntlight Keep, and clear the upper cultist and library tiers.' },
      { volumeNumber: 2, title: 'Hands of the Devil', levelRange: 'Levels 5–7', summary: 'Delve into the arena, laboratory, and devil-bound prison floors.' },
      { volumeNumber: 3, title: 'Eyes of Empty Death', levelRange: 'Levels 8–10', summary: 'Traverse the Vaults of the Drow and destroy Belcorra’s ghost in the Empty Vault.' },
    ],
    mapFolios: [
      {
        id: 'folio-cross-abomination-vaults',
        title: 'Abomination Vaults Gauntlight Map Folio & Battle Cards',
        description: 'Ten-level Gauntlight megadungeon grid maps and Otari town map.',
        maps: [
          {
            id: 'map-av-gauntlight',
            name: 'Gauntlight Ruins Ground Floor',
            description: 'Collapsed lighthouse courtyard surrounded by misty Fogfen marsh.',
            theme: 'ruins',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'keep',
          },
          {
            id: 'map-av-vault',
            name: 'The Empty Vault Sanctum',
            description: 'Deep subterranean chamber crackling with ghostly blue Gauntlight energy.',
            theme: 'dungeon',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'crypt',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-rappan-athuk',
    title: 'Rappan Athuk: The Dungeon of Graves',
    publisher: 'Frog God Games',
    setting: 'The Lost Lands',
    levelRange: 'Levels 1–20',
    supportedSystems: ['pf1e', '5e-2014', '5e-2024'],
    summary:
      'A legendary, lethal old-school megadungeon brimming with devious traps, warring subterranean factions, and the shadowed Temple of Orcus.',
    tags: ['megadungeon', 'old-school', 'undead', 'orcus', 'dungeon-crawl'],
    year: 2018,
    books: [
      { volumeNumber: 1, title: 'Upper Dungeon & Wilderness Encounters', levelRange: 'Levels 1–6', summary: 'Cross the Forest of Hope, enter the Mouth of Doom, and explore the Well.' },
      { volumeNumber: 2, title: 'Middle Levels & The Cloister of the Frog-God', levelRange: 'Levels 7–13', summary: 'Navigate subterranean rivers, goblin markets, and ancient tombs.' },
      { volumeNumber: 3, title: 'Lower Levels & Sanctum of Orcus', levelRange: 'Levels 14–20', summary: 'Brave the darkest vaults to topple the cult of the Demon Prince of Undeath.' },
    ],
    mapFolios: [
      {
        id: 'folio-cross-rappan-athuk',
        title: 'Rappan Athuk Complete Map Folio',
        description: 'Over 40 tactical dungeon level blueprints and wilderness hex maps.',
        maps: [
          {
            id: 'map-ra-mouth',
            name: 'Mouth of Doom Entry Mausoleum',
            description: 'Fog-shrouded graveyard hill descending into the Dungeon of Graves.',
            theme: 'dungeon',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'crypt',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-zeitgeist',
    title: 'Zeitgeist: The Gears of Revolution',
    publisher: 'EN Publishing',
    setting: 'Risur & Lanjyr',
    levelRange: 'Levels 1–20',
    supportedSystems: ['pf1e', '5e-2014'],
    summary:
      'Serve as elite Royal Homeland Constables investigating industrial espionage, planar conspiracies, and the clash between magic and steam technology.',
    tags: ['intrigue', 'investigation', 'steampunk', 'conspiracy', 'urban'],
    year: 2015,
    books: [
      { volumeNumber: 1, title: 'Act One: The Investigation Begins (Adventures 1–5)', levelRange: 'Levels 1–9', summary: 'Island at the Axis of the World, Dying Skyseer, Digging for Lies, Always on Time, and Cauldron-Born.' },
      { volumeNumber: 2, title: 'Act Two: The Obscurati Plot (Adventures 6–9)', levelRange: 'Levels 10–15', summary: 'Revelations from the Mouth of a Madman, Schism, Dias de los Muertos, and The Last Starry Sky.' },
      { volumeNumber: 3, title: 'Act Three: World-Shaking Finale (Adventures 10–13)', levelRange: 'Levels 16–20', summary: 'Godmind, Gorged on Ruins, The Grinding Gears of Heaven, and Avatar of Revolution.' },
    ],
    mapFolios: [
      {
        id: 'folio-cross-zeitgeist',
        title: 'Zeitgeist Flint & Avery Coast Railroad Map Folio',
        description: 'Steam-age Flint docks, Avery Coast luxury express train, and Axis Island.',
        maps: [
          {
            id: 'map-zg-docks',
            name: 'Flint Harbor Industrial Docks',
            description: 'Gaslit stone piers, steam-cranes, and warehouse alleys in Risur.',
            theme: 'town',
            gridCols: 22,
            gridRows: 14,
            layoutPreset: 'urban',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-slumbering-tsar',
    title: 'The Slumbering Tsar Saga',
    publisher: 'Frog God Games',
    setting: 'The Desolation & Tsar (Lost Lands)',
    levelRange: 'Levels 7–20',
    supportedSystems: ['pf1e', '5e-2014'],
    summary:
      'Cross the blasted wasteland of the Desolation to breach the ruined, cursed citadel of Tsar where an army of darkness still broods.',
    tags: ['wasteland', 'hex-crawl', 'high-level', 'undead', 'citadel'],
    year: 2012,
    books: [
      { volumeNumber: 1, title: 'The Desolation (Parts 1–3)', levelRange: 'Levels 7–11', summary: 'Establish a base at The Camp and survive the cursed battlefield outside Tsar.' },
      { volumeNumber: 2, title: 'The Temple-City of Orcus (Parts 4–10)', levelRange: 'Levels 12–16', summary: 'Infiltrate the shattered quarters of the forbidden city.' },
      { volumeNumber: 3, title: 'The Citadel of Tsar (Parts 11–14)', levelRange: 'Levels 17–20', summary: 'Scale the central fortress and confront the dark legacy of Tsar.' },
    ],
    mapFolios: [
      {
        id: 'folio-cross-tsar',
        title: 'Slumbering Tsar Desolation & City Map Folio',
        description: 'Wasteland hex grid and Temple-City battlemaps.',
        maps: [
          {
            id: 'map-tsar-gate',
            name: 'Outer Gate of Ruined Tsar',
            description: 'Ashen wasteland approach flanked by collapsed obsidian watchtowers.',
            theme: 'ruins',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'keep',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-courts-shadow-fey',
    title: 'Courts of the Shadow Fey',
    publisher: 'Kobold Press',
    setting: 'Zobeck & the Shadow Realm (Midgard)',
    levelRange: 'Levels 7–10',
    supportedSystems: ['pf1e', '5e-2014', '5e-2024'],
    summary:
      'Navigate decadent planar politics, deadly duels, and shifting bargains in the twilight courts of the Queen of Night and Magic to save the Free City of Zobeck.',
    tags: ['fey', 'intrigue', 'planar', 'courtly', 'midgard'],
    year: 2019,
    books: [
      { volumeNumber: 1, title: 'Courts of the Shadow Fey', levelRange: 'Levels 7–10', summary: 'Attend the Shadow Road masquerade, gain courtly status, and win Zobeck’s freedom.' },
    ],
    mapFolios: [
      {
        id: 'folio-cross-shadow-fey',
        title: 'Courts of the Shadow Fey Palace Map Pack',
        description: 'Moonlit ballroom, dueling gardens, and the Queen’s obsidian throne.',
        maps: [
          {
            id: 'map-csf-court',
            name: 'Twilight Court Ballroom',
            description: 'Silver-mirrored fey pavilion bordered by shadow hedges.',
            theme: 'castle',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'arena',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-war-burning-sky',
    title: 'War of the Burning Sky',
    publisher: 'EN Publishing',
    setting: 'Gate Pass & Ragesia',
    levelRange: 'Levels 1–20',
    supportedSystems: ['pf1e', '5e-2014', '5e-2024'],
    summary:
      'Escape a besieged mountain city as an arcane war engulfs the realm, uniting fractured nations against the inquisitors of the Ragesian Empire.',
    tags: ['war', 'epic', 'resistance', 'inquisition', 'magic'],
    year: 2018,
    books: [
      { volumeNumber: 1, title: 'The Scouring of Gate Pass & Indomitable Fire Forest (1–4)', levelRange: 'Levels 1–8', summary: 'Smuggle vital intelligence through the burning forest of Innenotdar to Lyceum Academy.' },
      { volumeNumber: 2, title: 'Mission to the Monastery & Tears of the Burning Sky (5–8)', levelRange: 'Levels 9–14', summary: 'Seek the Torch of the Burning Sky and defend Seaquen from magical superweapons.' },
      { volumeNumber: 3, title: 'The Festival of Dreams & The Beating of the Aquiline Heart (9–12)', levelRange: 'Levels 15–20', summary: 'Lead the allied armies against Emperor Leska in a sky-shattering finale.' },
    ],
    mapFolios: [
      {
        id: 'folio-cross-burning-sky',
        title: 'War of the Burning Sky Campaign Map Folio',
        description: 'Gate Pass mountain fortress, Innenotdar fire-forest, and Seaquen harbor.',
        maps: [
          {
            id: 'map-wbs-gatepass',
            name: 'Gate Pass Mountain Barricade',
            description: 'Snowy stone streets braced against Ragesian wyvern-riders.',
            theme: 'town',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'urban',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-crown-kobold-king',
    title: 'Crown of the Kobold King (Anniversary Edition)',
    publisher: 'Paizo',
    setting: "Falcon's Hollow (Andoran)",
    levelRange: 'Levels 1–6',
    supportedSystems: ['pf1e', 'pf2e'],
    summary:
      'Rescue townsfolk abducted from the lumber town of Falcon’s Hollow and brave the haunted ruins of Droskar’s Crucible to topple the Kobold King.',
    tags: ['dungeon-crawl', 'kobolds', 'classic', 'undead', 'starter'],
    year: 2022,
    books: [
      { volumeNumber: 1, title: 'Hollow’s Last Hope', levelRange: 'Level 1', summary: 'Scour Darkmoon Vale for rare herbs to cure the blackscour taint.' },
      { volumeNumber: 2, title: 'Crown of the Kobold King', levelRange: 'Levels 2–4', summary: 'Delve into Droskar’s Crucible to rescue hostages from King Merlokrep.' },
      { volumeNumber: 3, title: 'Hungry Are the Dead & Revenge of the Kobold King', levelRange: 'Levels 5–6', summary: 'Confront the risen undead threat beneath the ruined monastery.' },
    ],
    mapFolios: [
      {
        id: 'folio-cross-kobold-king',
        title: 'Crown of the Kobold King Droskar’s Crucible Flip-Mat Pack',
        description: 'Falcon’s Hollow town map and multi-level Droskar’s Crucible dungeon.',
        maps: [
          {
            id: 'map-ckk-crucible',
            name: 'Droskar’s Crucible Forge Hall',
            description: 'Ruined dwarven monastery claimed by trap-happy Truescale kobolds.',
            theme: 'dungeon',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'dungeon',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-emerald-spire',
    title: 'The Emerald Spire Superdungeon',
    publisher: 'Paizo',
    setting: 'Echo Wood (River Kingdoms)',
    levelRange: 'Levels 1–13',
    supportedSystems: ['pf1e', 'pf2e'],
    summary:
      'Plumb sixteen distinct subterranean levels beneath a glowing green glass spire, each crafted by a different master designer.',
    tags: ['megadungeon', 'dungeon-crawl', 'constructs', 'river-kingdoms'],
    year: 2014,
    books: [
      { volumeNumber: 1, title: 'Upper Spire Levels (1–6)', levelRange: 'Levels 1–5', summary: 'Tower Ruins, Cellars, Splinter Den, Godhome, Drowned Level, and Clockwork Maze.' },
      { volumeNumber: 2, title: 'Middle Spire Levels (7–11)', levelRange: 'Levels 6–9', summary: 'Shrine of the Awakener, Circle of Vissk-Thar, Spire Axis, Magma Vault, and Tomb of Yarrix.' },
      { volumeNumber: 3, title: 'Deep Spire Levels (12–16)', levelRange: 'Levels 10–13', summary: 'Automaton Forge, The Pleasure Gardens, Thrall Keep, Order & Chaos, and The Emerald Root.' },
    ],
    mapFolios: [
      {
        id: 'folio-cross-emerald-spire',
        title: 'The Emerald Spire Flip-Mat Multi-Pack',
        description: 'Sixteen-level green-glass dungeon tactical grids.',
        maps: [
          {
            id: 'map-es-tower',
            name: 'Emerald Spire Level 1: Tower Ruins',
            description: 'Glowing green-glass central column ringed by shadowy corridors.',
            theme: 'dungeon',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'dungeon',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-keep-borderlands',
    title: 'Keep on the Borderlands (Multi-Edition Conversion)',
    publisher: 'Classic / Goodman Games',
    setting: 'The Borderlands & Caves of Chaos',
    levelRange: 'Levels 1–4',
    supportedSystems: ['5e-2014', '5e-2024', 'pf1e', 'pf2e'],
    summary:
      'Use a frontier fortress as your base of operations while exploring the infamous Caves of Chaos and dismantling rival humanoid warbands.',
    tags: ['classic', 'sandbox', 'frontier', 'dungeon-crawl', 'starter'],
    year: 2018,
    books: [
      { volumeNumber: 1, title: 'B1: In Search of the Unknown & B2: Keep on the Borderlands', levelRange: 'Levels 1–4', summary: 'Full multi-edition conversion of both classic frontier modules plus expanded wilderness encounters.' },
    ],
    mapFolios: [
      {
        id: 'folio-cross-borderlands',
        title: 'Keep on the Borderlands Collector Map Folio',
        description: 'Frontier Keep bailey, wilderness hexes, and Caves of Chaos valley.',
        maps: [
          {
            id: 'map-kotb-keep',
            name: 'The Borderland Keep Courtyard',
            description: 'High stone ramparts protecting the frontier tavern, chapel, and garrison.',
            theme: 'castle',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'keep',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-barrowmaze',
    title: 'Barrowmaze Complete',
    publisher: 'Greg Gillespie',
    setting: 'The Barrowmoor',
    levelRange: 'Levels 1–10',
    supportedSystems: ['5e-2014', '5e-2024', 'pf1e'],
    summary:
      'Delve through ancient burial mounds and an interconnected labyrinth of forgotten tombs filled with rival treasure hunters and restless undead.',
    tags: ['megadungeon', 'undead', 'old-school', 'tombs', 'sandbox'],
    year: 2019,
    books: [
      { volumeNumber: 1, title: 'Barrowmaze Complete', levelRange: 'Levels 1–10', summary: 'Helix frontier village, 60+ surface barrow mounds, and the sprawling subterranean necropolis.' },
    ],
    mapFolios: [
      {
        id: 'folio-cross-barrowmaze',
        title: 'Barrowmaze Complete Tomb Map Folio',
        description: 'Barrowmoor burial mound atlas and interconnected crypt chambers.',
        maps: [
          {
            id: 'map-bm-crypts',
            name: 'Barrowmaze Grand Necropolis',
            description: 'Sarcophagi-lined halls beneath misty moorland burial mounds.',
            theme: 'dungeon',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'crypt',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-caverns-thracia',
    title: 'The Caverns of Thracia',
    publisher: 'Goodman Games',
    setting: 'Ruins of Thracia',
    levelRange: 'Levels 1–7',
    supportedSystems: ['5e-2014', '5e-2024', 'pf1e'],
    summary:
      'Uncover a nonlinear, vertical labyrinth of ancient minotaur cults, rebel beastmen, and sunken Greek-inspired catacombs.',
    tags: ['classic', 'dungeon-crawl', 'mythic', 'labyrinth', 'factions'],
    year: 2024,
    books: [
      { volumeNumber: 1, title: 'The Caverns of Thracia (Collector Edition)', levelRange: 'Levels 1–7', summary: 'Four vertical dungeon tiers, faction politics, and mythic Thanatos cult sanctuaries.' },
    ],
    mapFolios: [
      {
        id: 'folio-cross-thracia',
        title: 'Caverns of Thracia Vertical Labyrinth Folio',
        description: 'All four interconnected dungeon tiers and surface temple ruins.',
        maps: [
          {
            id: 'map-cot-labyrinth',
            name: 'Thracia Minotaur Labyrinth',
            description: 'Multi-path stone corridors and sunken sacrificial pits.',
            theme: 'dungeon',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'dungeon',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-temple-elemental-evil',
    title: 'The Temple of Elemental Evil (Original Adventures Reincarnated)',
    publisher: 'Goodman Games',
    setting: 'Hommlet & Nulb (Greyhawk)',
    levelRange: 'Levels 1–10',
    supportedSystems: ['5e-2014', '5e-2024', 'pf1e'],
    summary:
      'Begin in the quiet Village of Hommlet, clear the Moathouse, and descend into the colossal Temple of Elemental Evil to prevent Zuggtmoy’s return.',
    tags: ['classic', 'megadungeon', 'cults', 'greyhawk', 'dungeon-crawl'],
    year: 2021,
    books: [
      { volumeNumber: 1, title: 'Volume 1: Village of Hommlet & The Moathouse', levelRange: 'Levels 1–4', summary: 'Uncover cult spies in Hommlet and clear Lareth the Beautiful’s ruined fortress.' },
      { volumeNumber: 2, title: 'Volume 2: Nulb, Temple Dungeons & Elemental Nodes', levelRange: 'Levels 5–10', summary: 'Infiltrate four levels of warring elemental priests and shatter the Golden Skull.' },
    ],
    mapFolios: [
      {
        id: 'folio-cross-toee',
        title: 'Temple of Elemental Evil Poster Map Folio',
        description: 'Hommlet village map, ruined Moathouse, and Temple Dungeon levels.',
        maps: [
          {
            id: 'map-toee-moathouse',
            name: 'The Ruined Moathouse',
            description: 'Bog-surrounded ruined keep sheltering bandits and a subterranean cult.',
            theme: 'ruins',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'keep',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-eyes-stone-thief',
    title: 'Eyes of the Stone Thief',
    publisher: 'Pelgrane Press',
    setting: 'The Living Dungeon',
    levelRange: 'Levels 4–14',
    supportedSystems: ['5e-2014', '5e-2024', 'pf1e', 'pf2e'],
    summary:
      'Hunt a colossal subterranean living dungeon that swallows entire fortresses whole, descending into its shifting gullet to strike its heart.',
    tags: ['megadungeon', 'living-dungeon', 'epic', 'surreal'],
    year: 2020,
    books: [
      { volumeNumber: 1, title: 'Eyes of the Stone Thief Campaign Book', levelRange: 'Levels 4–14', summary: 'Track the Stone Thief across the realm and conquer its shifting organ-chambers.' },
    ],
    mapFolios: [
      {
        id: 'folio-cross-stone-thief',
        title: 'Eyes of the Stone Thief Living Dungeon Folio',
        description: 'Modular shifting chambers of the Gauntlet, Gullet, and Heart.',
        maps: [
          {
            id: 'map-est-gullet',
            name: 'The Stone Thief’s Shifting Gullet',
            description: 'Colossal stone rib-arches and swallowed temple masonry.',
            theme: 'cavern',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'cavern',
          },
        ],
      },
    ],
  },
];
