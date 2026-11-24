import type { CampaignModuleEntry } from '../types/ttrpg.ts';

/**
 * Complete D&D 5e (2014)-exclusive, D&D 5.5 (2024)-exclusive,
 * and D&D 5e Cross-Compatible (2014 + 2024) campaign modules,
 * with all books/acts and associated Map Folio / Poster Map Packs.
 */
export const CAMPAIGN_MODULES_5E: CampaignModuleEntry[] = [
  // =========================================================================
  // D&D 5e CROSS-COMPATIBLE (5e-2014 & 5e-2024)
  // =========================================================================
  {
    id: 'mod-curse-of-strahd',
    title: 'Curse of Strahd',
    publisher: 'Wizards of the Coast',
    setting: 'Barovia (Domains of Dread)',
    levelRange: 'Levels 1–10',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'Trapped behind lethal mists in gothic Barovia, heroes must gather fated Tarokka relics and confront the vampire lord Strahd von Zarovich in Castle Ravenloft.',
    tags: ['gothic-horror', 'vampire', 'sandbox', 'ravenloft', 'undead'],
    year: 2016,
    books: [
      { volumeNumber: 1, title: 'Death House & Village of Barovia', levelRange: 'Levels 1–3', summary: 'Survive the Durst Manor haunt, escort Ireena Kolyana, and receive Madam Eva’s Tarokka reading.' },
      { volumeNumber: 2, title: 'Vallaki, Old Bonegrinder & Krezk', levelRange: 'Levels 4–7', summary: 'Navigate Barovian politics, night hags, the Wizard of Wines, and the Abbey of Saint Markovia.' },
      { volumeNumber: 3, title: 'Amber Temple & Castle Ravenloft', levelRange: 'Levels 8–10', summary: 'Uncover Strahd’s dark pact in the Amber Temple and storm Castle Ravenloft for the final battle.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-curse-strahd',
        title: 'Curse of Strahd Tarokka & Castle Ravenloft Poster Map Pack',
        description: 'Official fold-out Barovia overland map, Castle Ravenloft isometric halls, and crypts.',
        maps: [
          {
            id: 'map-cos-ravenloft',
            name: 'Castle Ravenloft Main Hall & Chapel',
            description: 'Candlelit gothic hall with organ loft, trapdoors, and soaring spires.',
            theme: 'castle',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'keep',
          },
          {
            id: 'map-cos-crypts',
            name: 'Castle Ravenloft Catacombs',
            description: 'Mist-choked vampire crypts beneath the castle keep.',
            theme: 'dungeon',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'crypt',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-tomb-of-annihilation',
    title: 'Tomb of Annihilation',
    publisher: 'Wizards of the Coast',
    setting: 'Chult (Forgotten Realms)',
    levelRange: 'Levels 1–11',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'Expedition through dinosaur-infested jungles to end the world-wide Death Curse emanating from the trap-laden Tomb of the Nine Gods.',
    tags: ['jungle', 'hex-crawl', 'traps', 'undead', 'survival'],
    year: 2017,
    books: [
      { volumeNumber: 1, title: 'Port Nyanzaru & Jungles of Chult', levelRange: 'Levels 1–5', summary: 'Hire guides, race dinosaurs, and hex-crawl through Chult’s ruined shrines and undead forests.' },
      { volumeNumber: 2, title: 'Forbidden City of Omu & Fane of the Night Serpent', levelRange: 'Levels 6–8', summary: 'Recover the nine puzzle cubes from rival Red Wizards and yuan-ti inside sunken Omu.' },
      { volumeNumber: 3, title: 'Tomb of the Nine Gods', levelRange: 'Levels 9–11', summary: 'Survive Acererak’s six-level death trap and shatter the Soulmonger.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-tomb-annihilation',
        title: 'Tomb of Annihilation Chult & Omu Map Pack',
        description: 'Player Chult hex-crawl poster, Omu ruins, and Tomb of the Nine Gods levels.',
        maps: [
          {
            id: 'map-toa-jungle',
            name: 'Chult River Shrine Ruins',
            description: 'Overgrown vine-choked ziggurat beside a crocodile river.',
            theme: 'forest',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'wilderness',
          },
          {
            id: 'map-toa-tomb',
            name: 'Tomb of the Nine Gods Cradle',
            description: 'Lava-rimmed Soulmonger chamber suspended over a lethal abyss.',
            theme: 'dungeon',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'temple',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-waterdeep-dragon-heist',
    title: 'Waterdeep: Dragon Heist',
    publisher: 'Wizards of the Coast',
    setting: 'Waterdeep (Sword Coast)',
    levelRange: 'Levels 1–5',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'An urban caper through the City of Splendors as rival crime syndicates race to locate half a million hidden gold dragons.',
    tags: ['urban', 'heist', 'intrigue', 'factions', 'sword-coast'],
    year: 2018,
    books: [
      { volumeNumber: 1, title: 'A Friend in Need & Trollskull Alley', levelRange: 'Levels 1–2', summary: 'Rescue Renaer Neverember from the Xanathar Guild and renovate Trollskull Manor.' },
      { volumeNumber: 2, title: 'Fireball & Dragon Season', levelRange: 'Levels 3–4', summary: 'Pursue the Stone of Golorr across Waterdeep’s wards in a frantic rooftop chase.' },
      { volumeNumber: 3, title: 'The Vault of Dragons & Villain Lairs', levelRange: 'Level 5', summary: 'Unlock Lord Neverember’s hidden vault while outwitting Xanathar, Manshoon, Jarlaxle, or the Cassalanters.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-dragon-heist',
        title: 'Waterdeep: Dragon Heist City & Trollskull Map Pack',
        description: 'Fold-out Waterdeep ward map, Trollskull Tavern blueprint, and Vault of Dragons.',
        maps: [
          {
            id: 'map-wdh-trollskull',
            name: 'Trollskull Alley & Manor',
            description: 'Bustling North Ward cobblestone lane and party-owned tavern.',
            theme: 'town',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'urban',
          },
          {
            id: 'map-wdh-vault',
            name: 'The Vault of Dragons',
            description: 'Dwarven treasury chamber guarded by a gold dragon.',
            theme: 'dungeon',
            gridCols: 18,
            gridRows: 14,
            layoutPreset: 'dungeon',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-storm-kings-thunder',
    title: "Storm King's Thunder",
    publisher: 'Wizards of the Coast',
    setting: 'The Savage Frontier (Sword Coast)',
    levelRange: 'Levels 1–11',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'When the ancient Ordning shatters, giant clans rampage across the North—only a bold band of heroes can uncover the secret behind King Hekaton’s disappearance.',
    tags: ['giants', 'sandbox', 'sword-coast', 'epic', 'travel'],
    year: 2016,
    books: [
      { volumeNumber: 1, title: 'A Great Upheaval & Rumblings', levelRange: 'Levels 1–5', summary: 'Defend Nightstone and repel giant sieges on Bryn Shander, Goldenfields, or Triboar.' },
      { volumeNumber: 2, title: 'The Savage Frontier & Eye of the All-Father', levelRange: 'Levels 6–8', summary: 'Explore the Sword Coast North and consult the ancient giant oracle.' },
      { volumeNumber: 3, title: 'Giant Strongholds, Maelstrom & Doom of the Desert', levelRange: 'Levels 9–11', summary: 'Claim a teleportation conch, uncover Iymrith’s treachery in Maelstrom, and slay the Dragon of the Statues.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-storm-kings',
        title: "Storm King's Thunder Savage Frontier & Giant Lair Map Pack",
        description: 'Sword Coast North overland map and colossal giant stronghold battlemaps.',
        maps: [
          {
            id: 'map-skt-oracle',
            name: 'Eye of the All-Father Sanctum',
            description: 'Colossal frozen giant temple carved inside the Spine of the World.',
            theme: 'snow',
            gridCols: 22,
            gridRows: 15,
            layoutPreset: 'temple',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-rime-frostmaiden',
    title: 'Icewind Dale: Rime of the Frostmaiden',
    publisher: 'Wizards of the Coast',
    setting: 'Icewind Dale (Ten-Towns)',
    levelRange: 'Levels 1–12',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'Endure an endless arctic winter cast by the goddess Auril while uncovering duergar war machines and a buried Netherese glacier city.',
    tags: ['arctic', 'survival', 'horror', 'sandbox', 'exploration'],
    year: 2020,
    books: [
      { volumeNumber: 1, title: 'Ten-Towns & Icewind Dale Sandbox', levelRange: 'Levels 1–4', summary: 'Aid the frozen settlements of Ten-Towns and brave tundra blizzards.' },
      { volumeNumber: 2, title: 'Sunblight & Destruction’s Light', levelRange: 'Levels 5–7', summary: 'Storm Xardorok Sunblight’s fortress and intercept the chardalyn dragon.' },
      { volumeNumber: 3, title: 'Auril’s Abode, Caves of Hunger & Ythryn', levelRange: 'Levels 8–12', summary: 'Claim the Codicil of White on Solstice and unlock the fallen flying city of Ythryn.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-frostmaiden',
        title: 'Icewind Dale Ten-Towns & Ythryn Poster Map Pack',
        description: 'Fold-out Icewind Dale regional map, Grimskalle fortress, and Ythryn glacier ruins.',
        maps: [
          {
            id: 'map-rotf-tundra',
            name: 'Ten-Towns Frozen Outpost',
            description: 'Wind-scoured snowy pass illuminated by lantern posts.',
            theme: 'snow',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'wilderness',
          },
          {
            id: 'map-rotf-ythryn',
            name: 'Ythryn Spire of Iriolarthas',
            description: 'Ice-encased Netherese arcane tower beneath the Reghed Glacier.',
            theme: 'snow',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'temple',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-wild-beyond-witchlight',
    title: 'The Wild Beyond the Witchlight',
    publisher: 'Wizards of the Coast',
    setting: 'Prismeer (The Feywild)',
    levelRange: 'Levels 1–8',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'Step through a whimsical traveling carnival into a fractured Feywild domain where clever roleplay can resolve almost every encounter.',
    tags: ['feywild', 'whimsical', 'roleplay', 'hags', 'carnival'],
    year: 2021,
    books: [
      { volumeNumber: 1, title: 'The Witchlight Carnival', levelRange: 'Level 1', summary: 'Explore fey attractions, win prizes, and slip through the looking-glass portal to Prismeer.' },
      { volumeNumber: 2, title: 'Hither, Thither & Yon', levelRange: 'Levels 2–6', summary: 'Confront the Hourglass Coven across three surreal splinter realms.' },
      { volumeNumber: 3, title: 'Palace of Heart’s Desire', levelRange: 'Levels 7–8', summary: 'Free Archfey Zybilna from temporal stasis and outwit the League of Malevolence.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-witchlight',
        title: 'Witchlight Carnival & Prismeer Poster Map Pack',
        description: 'Double-sided Carnival grounds and Feywild domain map.',
        maps: [
          {
            id: 'map-wbw-carnival',
            name: 'Witchlight Carnival Pavilions',
            description: 'Starlit fey fairground with swan canals and mirrored tents.',
            theme: 'forest',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'urban',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-phandelver-obelisk',
    title: 'Phandelver and Below: The Shattered Obelisk',
    publisher: 'Wizards of the Coast',
    setting: 'Phandalin & Underdark (Sword Coast)',
    levelRange: 'Levels 1–12',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'Begins with the beloved Wave Echo Cave quest before expanding into a cosmic-horror threat as mind flayer fanatics reassemble a psionic obelisk.',
    tags: ['starter', 'aberrations', 'mind-flayers', 'underdark', 'sword-coast'],
    year: 2023,
    books: [
      { volumeNumber: 1, title: 'Part I: The Lost Mine of Phandelver', levelRange: 'Levels 1–5', summary: 'Rescue Gundren Rockseeker, clear Cragmaw Castle, and reclaim Wave Echo Cave.' },
      { volumeNumber: 2, title: 'Part II: The Shattered Obelisk', levelRange: 'Levels 6–12', summary: 'Track sawplee goblin mutations into the Underdark and confront the mind flayers of Ilvaash.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-phandelver-obelisk',
        title: 'Phandelver and Below Poster Map Pack',
        description: 'Phandalin town poster, Wave Echo Cave, and the Far Realm Obelisk sanctum.',
        maps: [
          {
            id: 'map-pab-wave-echo',
            name: 'Wave Echo Cave Forge of Spells',
            description: 'Echoing dwarven mine passages leading to the emerald-lit magical forge.',
            theme: 'cavern',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'cavern',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-vecna-eve-of-ruin',
    title: 'Vecna: Eve of Ruin',
    publisher: 'Wizards of the Coast',
    setting: 'The Multiverse (Faerûn, Eberron, Ravenloft, Krynn, Greyhawk)',
    levelRange: 'Levels 10–20',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'Assemble the Rod of Seven Parts across iconic D&D worlds to stop the archlich Vecna from remaking the multiverse in his image.',
    tags: ['high-level', 'multiverse', 'lich', 'planar', 'epic'],
    year: 2024,
    books: [
      { volumeNumber: 1, title: 'Neverwinter & The Wizards Three', levelRange: 'Levels 10–11', summary: 'Link souls with Vecna’s secret in Neverwinter and join Alustriel, Tasha, and Mordenkainen in Sigil.' },
      { volumeNumber: 2, title: 'Hunt for the Rod of Seven Parts', levelRange: 'Levels 12–17', summary: 'Claim fragments across Underdark, Astral Sea, Eberron, Ravenloft, Dragonlance, Greyhawk, and Avernus.' },
      { volumeNumber: 3, title: 'Cave of Shattered Reflection', levelRange: 'Levels 18–20', summary: 'Storm Pandesmos to interrupt Vecna’s Ritual of Remaking.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-vecna',
        title: 'Vecna: Eve of Ruin Multiverse Map Pack',
        description: 'Sigil Sanctum, Tomb of Wayward Souls, and Cave of Shattered Reflection.',
        maps: [
          {
            id: 'map-veor-cave',
            name: 'Cave of Shattered Reflection',
            description: 'Crystalline planar cavern warping across fractured realities.',
            theme: 'cavern',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'temple',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-ghosts-of-saltmarsh',
    title: 'Ghosts of Saltmarsh',
    publisher: 'Wizards of the Coast',
    setting: 'Saltmarsh (Greyhawk)',
    levelRange: 'Levels 1–12',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'Seafaring anthology uniting classic coastal adventures—smugglers, lizardfolk alliances, sunken sahuagin fortresses, and haunted ships.',
    tags: ['nautical', 'pirates', 'anthology', 'coastal', 'greyhawk'],
    year: 2019,
    books: [
      { volumeNumber: 1, title: 'Sinister Secret, Danger at Dunwater & Salvage Operation', levelRange: 'Levels 1–5', summary: 'Clear the haunted smugglers’ mansion, forge peace with lizardfolk, and salvage a spider-haunted hulk.' },
      { volumeNumber: 2, title: 'Isle of the Abbey, Final Enemy, Tammeraut’s Fate & The Styes', levelRange: 'Levels 6–12', summary: 'Assault the submerged sahuagin fortress and confront an abyssal kraken cult.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-saltmarsh',
        title: 'Ghosts of Saltmarsh Ship Deck & Coastal Map Pack',
        description: 'Sea Ghost smuggling vessel, Saltmarsh harbor, and sunken fortress.',
        maps: [
          {
            id: 'map-gos-seaghost',
            name: 'The Sea Ghost Smuggler Ship',
            description: 'Two-masted coastal galleon anchored off the cliffs of Saltmarsh.',
            theme: 'ship',
            gridCols: 22,
            gridRows: 12,
            layoutPreset: 'ship',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-tales-yawning-portal',
    title: 'Tales from the Yawning Portal',
    publisher: 'Wizards of the Coast',
    setting: 'Multi-Setting Anthology',
    levelRange: 'Levels 1–15+',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'Seven classic dungeons—from The Sunless Citadel and White Plume Mountain to Tomb of Horrors—updated for modern tabletop play.',
    tags: ['anthology', 'dungeon-crawl', 'classic', 'traps'],
    year: 2017,
    books: [
      { volumeNumber: 1, title: 'The Sunless Citadel & The Forge of Fury', levelRange: 'Levels 1–5', summary: 'Explore a sunken fortress of kobolds and goblins, then reclaim Khundrukar.' },
      { volumeNumber: 2, title: 'Hidden Shrine of Tamoachan & White Plume Mountain', levelRange: 'Levels 5–9', summary: 'Escape a poison-filled jungle temple and recover three stolen artifacts.' },
      { volumeNumber: 3, title: 'Dead in Thay, Against the Giants & Tomb of Horrors', levelRange: 'Levels 9–15+', summary: 'Infiltrate the Doomvault, raid giant strongholds, and test your wits against Acererak.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-yawning-portal',
        title: 'Yawning Portal Classic Dungeon Map Folio',
        description: 'Tactical dungeon grids for Sunless Citadel, White Plume Mountain, and Tomb of Horrors.',
        maps: [
          {
            id: 'map-typ-citadel',
            name: 'The Sunless Citadel Sunken Courtyard',
            description: 'Shattered stone ravine leading into ancient dragon-cult corridors.',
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
    id: 'mod-dragonlance-shadow',
    title: 'Dragonlance: Shadow of the Dragon Queen',
    publisher: 'Wizards of the Coast',
    setting: 'Ansalon (Krynn)',
    levelRange: 'Levels 1–11',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'Stand on the front lines of the War of the Lance as the Red Dragon Army marches across Solamnia beneath a darkened sky.',
    tags: ['war', 'dragons', 'dragonlance', 'military', 'epic'],
    year: 2022,
    books: [
      { volumeNumber: 1, title: 'Vogler & Siege of Kalaman', levelRange: 'Levels 1–5', summary: 'Evacuate Vogler from invading draconians and join Kalaman’s militia.' },
      { volumeNumber: 2, title: 'Northern Wastes & City of Lost Names', levelRange: 'Levels 6–11', summary: 'Cross the wastelands to stop Lord Soth and Kansaldi Fire-Eyes from unleashing a flying citadel.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-dragonlance',
        title: 'Dragonlance War of the Lance Poster Map Pack',
        description: 'Kalaman region map and Flying Citadel battlements.',
        maps: [
          {
            id: 'map-dl-citadel',
            name: 'Flying Citadel Battlements',
            description: 'Floating obsidian fortress sweeping above Kalaman’s spires.',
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
    id: 'mod-call-netherdeep',
    title: 'Critical Role: Call of the Netherdeep',
    publisher: 'Wizards of the Coast',
    setting: 'Xhorhas, Marquet & the Netherdeep (Exandria)',
    levelRange: 'Levels 3–12',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'Compete against a dynamic rival adventuring party across Exandria to unravel the sorrowful legacy of the Apotheon beneath the sea.',
    tags: ['exandria', 'rivals', 'underwater', 'epic', 'mystery'],
    year: 2022,
    books: [
      { volumeNumber: 1, title: 'Jigow, Bazzoxan & Betrayers’ Rise', levelRange: 'Levels 3–6', summary: 'Claim the Jewel of Three Prayers and survive the shifting halls of Betrayers’ Rise.' },
      { volumeNumber: 2, title: 'Ank’Harel, Cael Morrow & The Netherdeep', levelRange: 'Levels 7–12', summary: 'Join Marquet’s factions, dive into drowned Cael Morrow, and redeem or defeat Alyxian.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-netherdeep',
        title: 'Call of the Netherdeep Ank’Harel & Abyssal Map Pack',
        description: 'Fold-out Ank’Harel map and submerged Cael Morrow ruins.',
        maps: [
          {
            id: 'map-cn-netherdeep',
            name: 'Heart of Despair Sanctum',
            description: 'Abyssal sunken chamber pulsing with red ruidium crystals.',
            theme: 'cavern',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'cavern',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-spelljammer-xaryxis',
    title: 'Spelljammer: Light of Xaryxis',
    publisher: 'Wizards of the Coast',
    setting: 'Wildspace & the Astral Sea',
    levelRange: 'Levels 5–8',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'Sail spelljamming vessels across Wildspace in a pulp sci-fantasy race to save your homeworld from the astral elves of the Xaryxian Empire.',
    tags: ['spelljammer', 'space', 'astral-sea', 'nautical', 'swashbuckling'],
    year: 2022,
    books: [
      { volumeNumber: 1, title: 'Astral Adventurer’s Guide & Boo’s Astral Menagerie', levelRange: 'Setting Rules', summary: 'Ship rules, Wildspace vessels, and 60+ cosmic creatures.' },
      { volumeNumber: 2, title: 'Light of Xaryxis (12 Episodes)', levelRange: 'Levels 5–8', summary: 'Escape astral seeds, visit the Rock of Bral, and board the Imperial Citadel above Xaryxis.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-spelljammer',
        title: 'Spelljammer Rock of Bral & Ship Deck Map Pack',
        description: 'Double-sided Rock of Bral poster and spelljamming vessel deck plans.',
        maps: [
          {
            id: 'map-sj-ship',
            name: 'Moondancer Spelljamming Galleon',
            description: 'Star-sailing galleon armed with ballistae and mangonel in Wildspace.',
            theme: 'ship',
            gridCols: 22,
            gridRows: 12,
            layoutPreset: 'ship',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-planescape-fortunes-wheel',
    title: "Planescape: Turn of Fortune's Wheel",
    publisher: 'Wizards of the Coast',
    setting: 'Sigil & the Outlands',
    levelRange: 'Levels 3–17',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'Awaken in the Mortuary of Sigil with fractured planar identities and traverse the gate-towns of the Outlands to mend a cosmic glitch.',
    tags: ['planar', 'sigil', 'multiverse', 'mystery', 'outer-planes'],
    year: 2023,
    books: [
      { volumeNumber: 1, title: 'Sigil and the Outlands & Morte’s Planar Parade', levelRange: 'Setting Rules', summary: 'Faction guides, Sigil wards, and planar bestiary.' },
      { volumeNumber: 2, title: 'Turn of Fortune’s Wheel', levelRange: 'Levels 3–17', summary: 'Visit Fortune’s Wheel casino, tour the Outlands gate-towns, and restore your true incarnations.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-planescape',
        title: 'Planescape Sigil & Outlands Poster Map Pack',
        description: 'Double-sided City of Doors and Great Ring Outlands poster maps.',
        maps: [
          {
            id: 'map-ps-sigil',
            name: 'Fortune’s Wheel Casino Hall',
            description: 'Extravagant Sigil planar gambling hall run by Shemeshka the Marauder.',
            theme: 'tavern',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'urban',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-drakkenheim',
    title: 'Dungeons of Drakkenheim',
    publisher: 'Ghostfire Gaming',
    setting: 'Ruins of Drakkenheim',
    levelRange: 'Levels 1–13',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'Scavenge eldritch delerium crystals from a meteor-shattered capital while navigating five competing factions in a dark fantasy urban sandbox.',
    tags: ['dark-fantasy', 'urban', 'factions', 'eldritch', 'sandbox'],
    year: 2022,
    books: [
      { volumeNumber: 1, title: 'Dungeons of Drakkenheim Campaign Book', levelRange: 'Levels 1–13', summary: 'Explore Emberwood Village, the Outer & Inner City ruins, and Castle Drakken.' },
      { volumeNumber: 2, title: 'Sebastian Crowe’s Guide to Drakkenheim', levelRange: 'Setting Companion', summary: 'Expanded subclasses, contamination spells, and continental lore.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-drakkenheim',
        title: 'Dungeons of Drakkenheim Cloth & Battlemap Pack',
        description: 'Shattered Drakkenheim districts, St. Brenna’s Chapel, and Castle Drakken.',
        maps: [
          {
            id: 'map-drk-crater',
            name: 'Drakkenheim Haze-Choked Plaza',
            description: 'Shattered cobblestone square glowing with eldritch delerium shards.',
            theme: 'ruins',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'urban',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-odyssey-dragonlords',
    title: 'Odyssey of the Dragonlords',
    publisher: 'Modiphius / Arcanum Worlds',
    setting: 'Thylea',
    levelRange: 'Levels 1–20',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'Fulfill an ancient oracle’s prophecy across a Greek-mythic archipelago, sailing the Forgotten Sea to stop the Titans from reclaiming the world.',
    tags: ['mythic', 'nautical', 'dragons', 'epic', 'prophecy'],
    year: 2020,
    books: [
      { volumeNumber: 1, title: 'The Great Labors & The Ultros Voyage', levelRange: 'Levels 1–10', summary: 'Complete the Oracle’s labors, launch the mythic trireme Ultros, and unite the island kingdoms.' },
      { volumeNumber: 2, title: 'Battle of Mytros & The Apokalypsis', levelRange: 'Levels 11–20', summary: 'Defend Mytros from the Titans and voyage into the Nether Sea.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-odyssey-dragonlords',
        title: 'Odyssey of the Dragonlords Thylea Map Pack',
        description: 'Forgotten Sea archipelago poster and the deck of the Ultros.',
        maps: [
          {
            id: 'map-ood-ultros',
            name: 'The Ultros Mythic Trireme',
            description: 'Bronze-prowed warship sailing across the Forgotten Sea.',
            theme: 'ship',
            gridCols: 22,
            gridRows: 12,
            layoutPreset: 'ship',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-humblewood',
    title: 'Humblewood Campaign Setting & Tales',
    publisher: 'Hit Point Press',
    setting: 'The Wood (Everden)',
    levelRange: 'Levels 1–8',
    supportedSystems: ['5e-2014', '5e-2024'],
    summary:
      'Unite woodland birdfolk and humblefolk as raging ash-fires spread out of the Scorched Grove to threaten Alderheart’s canopy capital.',
    tags: ['woodland', 'animals', 'whimsical', 'wildfire', 'starter'],
    year: 2019,
    books: [
      { volumeNumber: 1, title: 'Humblewood Campaign Adventure', levelRange: 'Levels 1–5', summary: 'Save Meadowfen, negotiate with the Bandit Coalition, and quell the Aspect of Fire.' },
      { volumeNumber: 2, title: 'Humblewood Tales', levelRange: 'Levels 3–8', summary: 'Five follow-up woodland adventures expanding Alderheart and the Great Tree.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e-humblewood',
        title: 'Humblewood Alderheart & Forest Map Pack',
        description: 'Canopy city map and Scorched Grove battlemaps.',
        maps: [
          {
            id: 'map-hw-canopy',
            name: 'Alderheart Canopy Crossroads',
            description: 'Elevated wooden walkways suspended among colossal ancient branches.',
            theme: 'forest',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'wilderness',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // D&D 5.5 (2024) EXCLUSIVE MODULES
  // =========================================================================
  {
    id: 'mod-dragon-delves-2024',
    title: 'Dragon Delves (2024 Anthology)',
    publisher: 'Wizards of the Coast',
    setting: 'Multi-Setting Dragon Lairs',
    levelRange: 'Levels 1–12',
    supportedSystems: ['5e-2024'],
    summary:
      'Ten ready-to-run dragon-centric adventures built specifically for the 2024 Core Rules, featuring all ten chromatic and metallic dragons.',
    tags: ['dragons', 'anthology', 'lairs', '2024-rules', 'dungeon-crawl'],
    year: 2025,
    books: [
      { volumeNumber: 1, title: 'Tier 1–2 Dragon Lairs (Levels 1–6)', levelRange: 'Levels 1–6', summary: 'Five delves spanning brass, white, black, copper, and green dragon domains.' },
      { volumeNumber: 2, title: 'Tier 2–3 Dragon Lairs (Levels 7–12)', levelRange: 'Levels 7–12', summary: 'Five epic delves culminating against blue, silver, red, and gold dragon legends.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e24-dragon-delves',
        title: 'Dragon Delves 2024 Lair Poster Map Pack',
        description: 'Ten regional lair battlemaps formatted for 2024 tactical combat.',
        maps: [
          {
            id: 'map-dd24-caldera',
            name: 'Red Dragon Volcanic Caldera',
            description: 'Obsidian bridge spanning lava vents inside a smoldering hoard cavern.',
            theme: 'cavern',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'cavern',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-quests-infinite-staircase-2024',
    title: 'Quests from the Infinite Staircase (2024)',
    publisher: 'Wizards of the Coast',
    setting: 'The Infinite Staircase',
    levelRange: 'Levels 1–13',
    supportedSystems: ['5e-2024'],
    summary:
      'Six timeless adventures—including Expedition to the Barrier Peaks and The Lost City—connected via the planar Infinite Staircase and Nafas the noble genie.',
    tags: ['anthology', 'classic', 'planar', '2024-rules'],
    year: 2024,
    books: [
      { volumeNumber: 1, title: 'The Lost City, When a Star Falls & Beyond the Crystal Cave', levelRange: 'Levels 1–6', summary: 'Explore a buried Cynidicean pyramid, recover a fallen star, and enter a timeless Feywild garden.' },
      { volumeNumber: 2, title: 'Pharaoh, Lost Caverns of Tsojcanth & Barrier Peaks', levelRange: 'Levels 7–13', summary: 'Plunder Amun-Re’s desert tomb, brave Iggwilv’s caverns, and board a crashed starship.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e24-staircase',
        title: 'Infinite Staircase Classic Maps Pack',
        description: 'Updated poster maps for the Lost City pyramid and Barrier Peaks spacecraft.',
        maps: [
          {
            id: 'map-qis-pyramid',
            name: 'Ziggurat of the Lost City',
            description: 'Sand-buried subterranean tiers lit by flickering braziers.',
            theme: 'ruins',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'temple',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-borderlands-starter-2024',
    title: 'Heroes of the Borderlands (2024 Starter Set)',
    publisher: 'Wizards of the Coast',
    setting: 'The Borderlands',
    levelRange: 'Levels 1–3',
    supportedSystems: ['5e-2024'],
    summary:
      'Designed from the ground up for D&D 2024 Weapon Masteries and Origin Feats, introducing new parties to wilderness raids and dungeon delves.',
    tags: ['starter', '2024-rules', 'frontier', 'dungeon-crawl'],
    year: 2025,
    books: [
      { volumeNumber: 1, title: 'The Keep on the Borderlands (2024 Booklet)', levelRange: 'Level 1', summary: 'Muster at the frontier fortress and gather rumors from merchants and guards.' },
      { volumeNumber: 2, title: 'The Wilderness & Caves of Chaos (2024 Booklets)', levelRange: 'Levels 1–3', summary: 'Track goblin and cultist raids into the multi-cave ravine.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e24-borderlands',
        title: 'Heroes of the Borderlands Starter Poster Maps',
        description: 'Ready-to-play 1-inch gridded poster maps of the Keep, Tavern, and Caves of Chaos.',
        maps: [
          {
            id: 'map-hb24-caves',
            name: 'Caves of Chaos Ravine Entrance',
            description: 'Steep rocky gorge perforated by goblin, orc, and cultist cavern mouths.',
            theme: 'cavern',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'cavern',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-fr-heroes-faerun-2024',
    title: 'Forgotten Realms: Adventures in Faerûn (2024)',
    publisher: 'Wizards of the Coast',
    setting: 'Baldur’s Gate, Dalelands, Icewind Dale & Calimshan',
    levelRange: 'Levels 1–15',
    supportedSystems: ['5e-2024'],
    summary:
      'A 2024 campaign anthology spanning five distinct regions of Faerûn with Bastion hooks, updated monster tactics, and regional patrons.',
    tags: ['forgotten-realms', 'bastions', '2024-rules', 'anthology'],
    year: 2025,
    books: [
      { volumeNumber: 1, title: 'Forgotten Realms: Heroes of Faerûn', levelRange: 'Player Guide', summary: '2024 regional backgrounds, circle magic, and faction patrons.' },
      { volumeNumber: 2, title: 'Forgotten Realms: Adventures in Faerûn', levelRange: 'Levels 1–15', summary: 'Five full regional campaign arcs from Baldur’s Gate to Calimshan.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e24-faerun',
        title: 'Faerûn 2024 Regional & Bastion Map Folio',
        description: 'High-resolution Faerûn atlas and modular party Bastion floorplans.',
        maps: [
          {
            id: 'map-fr24-bastion',
            name: 'Party Bastion Keep & Courtyard',
            description: 'Customizable 2024 stronghold with smithy, sanctuary, and watchtower.',
            theme: 'castle',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'keep',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-uni-lost-horn-2024',
    title: 'Uni and the Hunt for the Lost Horn (2024)',
    publisher: 'Wizards of the Coast',
    setting: 'The Realm (2024 Showcase)',
    levelRange: 'Level 4',
    supportedSystems: ['5e-2024'],
    summary:
      'A brisk 2024 rules showcase adventure where heroes race to recover a stolen unicorn horn from a wicked wizard’s carnival trap.',
    tags: ['one-shot', '2024-rules', 'fey', 'rescue'],
    year: 2024,
    books: [
      { volumeNumber: 1, title: 'Uni and the Hunt for the Lost Horn', levelRange: 'Level 4', summary: 'Outwit Kelek and Venger’s agents across a magical woodland carnival.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e24-uni',
        title: 'Hunt for the Lost Horn Battlemap',
        description: 'Enchanted carnival ring and woodland clearing.',
        maps: [
          {
            id: 'map-uni-clearing',
            name: 'Kelek’s Enchanted Carnival Tent',
            description: 'Arcane circus pavilion ringed by forest glades.',
            theme: 'forest',
            gridCols: 18,
            gridRows: 12,
            layoutPreset: 'arena',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-hold-back-dead-2024',
    title: 'Hold Back the Dead (2024 Defense Showcase)',
    publisher: 'Wizards of the Coast',
    setting: 'Ironspine Keep (Sword Coast)',
    levelRange: 'Level 4',
    supportedSystems: ['5e-2024'],
    summary:
      'Defend a besieged border fortress through escalating waves of Szass Tam’s undead legions using the 2024 Monster Manual statblocks.',
    tags: ['one-shot', '2024-rules', 'undead', 'siege'],
    year: 2025,
    books: [
      { volumeNumber: 1, title: 'Hold Back the Dead', levelRange: 'Level 4', summary: 'Coordinate wall defenses, arcane wards, and counter-sorties at Ironspine Keep.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e24-hold-back',
        title: 'Ironspine Keep Siege Battlemap',
        description: 'Fortified curtain wall, gatehouse, and undead approach trench.',
        maps: [
          {
            id: 'map-hbd-keep',
            name: 'Ironspine Keep Gatehouse',
            description: 'Torchlit battlements braced against an undead horde.',
            theme: 'castle',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'keep',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // D&D 5e (2014) EXCLUSIVE MODULES
  // =========================================================================
  {
    id: 'mod-lost-mine-phandelver-2014',
    title: 'Lost Mine of Phandelver (2014 Starter Set)',
    publisher: 'Wizards of the Coast',
    setting: 'Phandalin (Sword Coast)',
    levelRange: 'Levels 1–5',
    supportedSystems: ['5e-2014'],
    summary:
      'Escort Gundren Rockseeker’s supply wagon, clear Cragmaw Hideout, and reclaim the legendary Forge of Spells from the Black Spider.',
    tags: ['starter', 'goblins', 'sword-coast', 'dungeon-crawl', 'classic'],
    year: 2014,
    books: [
      { volumeNumber: 1, title: 'Lost Mine of Phandelver (2014 Booklet)', levelRange: 'Levels 1–5', summary: 'Goblin Arrows, Phandalin Redbrands, Cragmaw Castle, and Wave Echo Cave.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e14-lmop',
        title: 'Lost Mine of Phandelver Map Pack',
        description: 'Cragmaw Hideout, Redbrand Hideout, Cragmaw Castle, and Wave Echo Cave.',
        maps: [
          {
            id: 'map-lmop-cragmaw',
            name: 'Cragmaw Hideout Goblin Cave',
            description: 'Stream-fed goblin cavern with floodgate pools and kennel alcove.',
            theme: 'cavern',
            gridCols: 18,
            gridRows: 14,
            layoutPreset: 'cavern',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-tyranny-of-dragons-2014',
    title: 'Tyranny of Dragons (Hoard of the Dragon Queen & Rise of Tiamat)',
    publisher: 'Wizards of the Coast',
    setting: 'The Sword Coast',
    levelRange: 'Levels 1–15',
    supportedSystems: ['5e-2014'],
    summary:
      'Track the Cult of the Dragon across Faerûn and rally the Council of Waterdeep to thwart the summoning of Tiamat from the Nine Hells.',
    tags: ['dragons', 'cultists', 'epic', 'sword-coast'],
    year: 2014,
    books: [
      { volumeNumber: 1, title: 'Hoard of the Dragon Queen', levelRange: 'Levels 1–8', summary: 'Defend Greenest, follow the cult’s treasure caravan north, and assault Skyreach Castle.' },
      { volumeNumber: 2, title: 'The Rise of Tiamat', levelRange: 'Levels 8–15', summary: 'Unite the factions of the Sword Coast and storm the Well of Dragons.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e14-tyranny',
        title: 'Tyranny of Dragons Skyreach & Well of Dragons Map Pack',
        description: 'Cloud-giant Skyreach Castle and the volcanic Temple of Tiamat.',
        maps: [
          {
            id: 'map-tod-well',
            name: 'Well of Dragons Ritual Temple',
            description: 'Five-spired caldera temple channeling draconic summoning fire.',
            theme: 'ruins',
            gridCols: 22,
            gridRows: 15,
            layoutPreset: 'temple',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-princes-apocalypse-2014',
    title: 'Princes of the Apocalypse',
    publisher: 'Wizards of the Coast',
    setting: 'Sumber Hills & Dessarin Valley',
    levelRange: 'Levels 1–15',
    supportedSystems: ['5e-2014'],
    summary:
      'Investigate a missing delegation and confront four warring Elemental Evil cults burrowed beneath the haunted Sumber Hills.',
    tags: ['elementals', 'sandbox', 'dungeon-crawl', 'cults'],
    year: 2015,
    books: [
      { volumeNumber: 1, title: 'Red Larch & Haunted Keeps', levelRange: 'Levels 1–5', summary: 'Uncover Feathergale Spire, Rivergard Keep, Sacred Stone Monastery, and Scarlet Moon Hall.' },
      { volumeNumber: 2, title: 'Temples of the Elder Elemental Eye & Fane', levelRange: 'Levels 6–15', summary: 'Descend into Tyar-Besil’s interconnected elemental temples and close the elemental nodes.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e14-pota',
        title: 'Princes of the Apocalypse Dessarin Valley & Temples Folio',
        description: 'Dessarin Valley sandbox map and all four elemental cult keeps.',
        maps: [
          {
            id: 'map-pota-fane',
            name: 'Fane of the Eye Crossroads',
            description: 'Ancient subterranean hub linking fire, water, air, and earth shrines.',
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
    id: 'mod-out-of-the-abyss-2014',
    title: 'Out of the Abyss',
    publisher: 'Wizards of the Coast',
    setting: 'The Underdark',
    levelRange: 'Levels 1–15',
    supportedSystems: ['5e-2014'],
    summary:
      'Escape drow captivity and survive madness-swept caverns as Demon Lords—including Demogorgon and Zuggtmoy—are unleashed upon the Underdark.',
    tags: ['underdark', 'demons', 'survival', 'drow', 'epic'],
    year: 2015,
    books: [
      { volumeNumber: 1, title: 'Prisoners of Velkynvelve & Escape to the Surface', levelRange: 'Levels 1–7', summary: 'Break out of drow chains, cross the Darklake, and visit Gracklstugh, Neverlight Grove, and Blingdenstone.' },
      { volumeNumber: 2, title: 'Return to the Underdark & Menzoberranzan', levelRange: 'Levels 8–15', summary: 'Enter the drow capital to steal Gromph’s grimoire and pit the Demon Lords against one another.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e14-oota',
        title: 'Out of the Abyss Underdark Map Pack',
        description: 'Underdark travel routes, Velkynvelve stalactite outpost, and Menzoberranzan.',
        maps: [
          {
            id: 'map-oota-velkynvelve',
            name: 'Velkynvelve Drow Outpost',
            description: 'Suspended stalactite guard towers linked by web bridges over a chasm.',
            theme: 'cavern',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'cavern',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-descent-avernus-2014',
    title: "Baldur's Gate: Descent into Avernus",
    publisher: 'Wizards of the Coast',
    setting: "Baldur's Gate & Avernus (Nine Hells)",
    levelRange: 'Levels 1–13',
    supportedSystems: ['5e-2014'],
    summary:
      'Unravel a diabolical conspiracy in Baldur’s Gate, then ride infernal war machines across the blasted plains of Avernus to save the fallen city of Elturel.',
    tags: ['fiends', 'nine-hells', 'baldurs-gate', 'planar', 'infernal'],
    year: 2019,
    books: [
      { volumeNumber: 1, title: 'A Tale of Two Cities & Elturel Has Fallen', levelRange: 'Levels 1–6', summary: 'Expose the Vanthampur cult in Baldur’s Gate and descend to chained Elturel.' },
      { volumeNumber: 2, title: 'Avernus, Sword of Zariel & Redemption', levelRange: 'Levels 7–13', summary: 'Race infernal war machines across the Blood War to claim Zariel’s angelic blade.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e14-avernus',
        title: "Descent into Avernus Baldur's Gate & Nine Hells Poster Map Pack",
        description: 'Fold-out Baldur’s Gate city poster and Avernus hellscape map.',
        maps: [
          {
            id: 'map-dia-avernus',
            name: 'Avernus Styx Crossing & War Machines',
            description: 'Brimstone canyon bisected by the River Styx and infernal wreckage.',
            theme: 'ruins',
            gridCols: 22,
            gridRows: 14,
            layoutPreset: 'wilderness',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-dungeon-mad-mage-2014',
    title: 'Waterdeep: Dungeon of the Mad Mage',
    publisher: 'Wizards of the Coast',
    setting: 'Undermountain (Waterdeep)',
    levelRange: 'Levels 5–20',
    supportedSystems: ['5e-2014'],
    summary:
      'Descend through the Yawning Portal into twenty-three sprawling levels of Halaster Blackcloak’s ever-shifting Undermountain.',
    tags: ['megadungeon', 'undermountain', 'high-level', 'dungeon-crawl'],
    year: 2018,
    books: [
      { volumeNumber: 1, title: 'Upper Undermountain & Skullport (Levels 1–8)', levelRange: 'Levels 5–10', summary: 'Traverse the Dungeon Level, Arcane Chambers, Sargauth Level, and Wyllowwood.' },
      { volumeNumber: 2, title: 'Mid Undermountain (Levels 9–16)', levelRange: 'Levels 10–15', summary: 'Enroll in Dweomercore, raid the Obstacle Course, and cross the Crystal Labyrinth.' },
      { volumeNumber: 3, title: 'Deep Undermountain & Mad Wizard’s Lair (Levels 17–23)', levelRange: 'Levels 15–20', summary: 'Confront mind flayers, shadowdusk nobles, and Halaster Blackcloak himself.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e14-mad-mage',
        title: 'Dungeon of the Mad Mage Miscellany Map Pack',
        description: 'Official 16-card tactical map deck covering Undermountain and Skullport.',
        maps: [
          {
            id: 'map-dotmm-l1',
            name: 'Undermountain Entry Well & Hall of Mirrors',
            description: 'Iconic rope-hoist chamber beneath the Yawning Portal taproom.',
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
    id: 'mod-dragon-icespire-peak-2014',
    title: 'Dragon of Icespire Peak & Beyond the Dragon Trilogy (Essentials Kit)',
    publisher: 'Wizards of the Coast',
    setting: 'Phandalin, Leilon & Sword Mountains',
    levelRange: 'Levels 1–13',
    supportedSystems: ['5e-2014'],
    summary:
      'Begin with Phandalin job-board quests against Cryovain the white dragon, then continue through the full three-book Leilon sequel trilogy.',
    tags: ['starter', 'dragons', 'job-board', 'sandbox', 'sword-coast'],
    year: 2019,
    books: [
      { volumeNumber: 1, title: 'Dragon of Icespire Peak', levelRange: 'Levels 1–6', summary: 'Protect Phandalin’s frontier homesteads and slay Cryovain at Icespire Hold.' },
      { volumeNumber: 2, title: 'Storm Lord’s Wrath', levelRange: 'Levels 7–9', summary: 'Rebuild Leilon while repelling cultists of Talos and Myrkul.' },
      { volumeNumber: 3, title: 'Sleeping Dragon’s Wake', levelRange: 'Levels 9–11', summary: 'Investigate bronze dragon Claugiyliamatar’s schemes along the Mere of Dead Men.' },
      { volumeNumber: 4, title: 'Divine Contention', levelRange: 'Levels 11–13', summary: 'Defend Leilon from the final clash of Storm and Death cults.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e14-icespire',
        title: 'Essentials Kit Sword Coast & Icespire Poster Map',
        description: 'Double-sided Phandalin & Sword Coast poster plus Icespire Hold battlements.',
        maps: [
          {
            id: 'map-doip-hold',
            name: 'Icespire Hold Frozen Gatehouse',
            description: 'Snow-blasted stone bastion perched atop an icy crag.',
            theme: 'snow',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'keep',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-candlekeep-mysteries-2014',
    title: 'Candlekeep Mysteries',
    publisher: 'Wizards of the Coast',
    setting: 'Candlekeep Library Fortress',
    levelRange: 'Levels 1–16',
    supportedSystems: ['5e-2014'],
    summary:
      'Seventeen mystery-driven adventures each sparked by a curious tome discovered within the legendary library citadel of Candlekeep.',
    tags: ['mystery', 'anthology', 'library', 'investigation'],
    year: 2021,
    books: [
      { volumeNumber: 1, title: 'Lower Stacks Mysteries (Levels 1–8)', levelRange: 'Levels 1–8', summary: 'Joy of Extradimensional Spaces, Mazfroth’s Mighty Digressions, Shemshime’s Bedtime Rhyme, and more.' },
      { volumeNumber: 2, title: 'Inner Ward Mysteries (Levels 9–16)', levelRange: 'Levels 9–16', summary: 'Zikran’s Zephyrean Tome, Kandlekeep Dekonstruktion, Alkazaar’s Appendix, and Xanthoria.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e14-candlekeep',
        title: 'Candlekeep Poster & Extradimensional Mansion Map Pack',
        description: 'Fold-out Candlekeep fortress poster and Fistandia’s Mansion.',
        maps: [
          {
            id: 'map-ck-mansion',
            name: 'Fistandia’s Extradimensional Study',
            description: 'Arcane pocket-dimension library filled with animated brooms and bookshelves.',
            theme: 'castle',
            gridCols: 18,
            gridRows: 14,
            layoutPreset: 'dungeon',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-strixhaven-2014',
    title: 'Strixhaven: A Curriculum of Chaos',
    publisher: 'Wizards of the Coast',
    setting: 'Strixhaven University (Arcavios)',
    levelRange: 'Levels 1–10',
    supportedSystems: ['5e-2014'],
    summary:
      'Spend four magical academic years across Strixhaven’s five colleges, balancing exams, clubs, rivalries, and a sinister arcane conspiracy.',
    tags: ['academy', 'magic', 'roleplay', 'urban'],
    year: 2021,
    books: [
      { volumeNumber: 1, title: 'Campus Kerfuffle & Hunt for Mage Tower', levelRange: 'Levels 1–5', summary: 'First and second year mysteries across Biblioplex, Sedgemoor, and the Mage Tower stadium.' },
      { volumeNumber: 2, title: 'The Magister’s Masquerade & A Reckoning in Ruins', levelRange: 'Levels 6–10', summary: 'Confront Murgaxor’s eldritch balm before graduation night.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e14-strixhaven',
        title: 'Strixhaven Campus & Biblioplex Map Pack',
        description: 'Five-college campus map and Mage Tower arena.',
        maps: [
          {
            id: 'map-stx-biblioplex',
            name: 'The Grand Biblioplex Hall',
            description: 'Soaring arcane university hall flanked by floating lanterns and lore stacks.',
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
    id: 'mod-radiant-citadel-2014',
    title: 'Journeys through the Radiant Citadel',
    publisher: 'Wizards of the Coast',
    setting: 'The Radiant Citadel (Ethereal Plane)',
    levelRange: 'Levels 1–14',
    supportedSystems: ['5e-2014'],
    summary:
      'Thirteen vibrant adventures radiating from a shimmering Ethereal sanctuary city linked to fifteen mythic civilizations.',
    tags: ['anthology', 'planar', 'multicultural', 'mystery'],
    year: 2022,
    books: [
      { volumeNumber: 1, title: 'Radiant Citadel Gazetteer & Early Journeys', levelRange: 'Levels 1–7', summary: 'Salted Legacy, Written in Blood, The Fiend of Hollow Mine, and Wages of Vice.' },
      { volumeNumber: 2, title: 'High-Tier Ethereal Journeys', levelRange: 'Levels 8–14', summary: 'Between Tangled Roots, Shadow of the Sun, and Orchids of the Invisible Mountain.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e14-citadel',
        title: 'Radiant Citadel Night Market & Plaza Map Pack',
        description: 'Ethereal diamond city plaza and Dyn Singh Night Market.',
        maps: [
          {
            id: 'map-jtrc-market',
            name: 'Dyn Singh Night Market',
            description: 'Lantern-strung market stalls pulsing with spice aromas and rival families.',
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
    id: 'mod-golden-vault-2014',
    title: 'Keys from the Golden Vault',
    publisher: 'Wizards of the Coast',
    setting: 'Multi-Setting Heist Anthology',
    levelRange: 'Levels 1–11',
    supportedSystems: ['5e-2014'],
    summary:
      'Thirteen standalone high-stakes heist adventures—from museum thefts and train robberies to infernal vault infiltrations.',
    tags: ['heist', 'anthology', 'stealth', 'urban'],
    year: 2023,
    books: [
      { volumeNumber: 1, title: 'Low & Mid-Tier Heists (Levels 1–6)', levelRange: 'Levels 1–6', summary: 'The Murkmire Malevolence, Prisoner 13, Reach for the Stars, and The Stygian Gambit.' },
      { volumeNumber: 2, title: 'Mastermind Heists (Levels 7–11)', levelRange: 'Levels 7–11', summary: 'Heart of Ashes, Affair on the Concordant Express, and Fire and Darkness.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e14-golden-vault',
        title: 'Golden Vault Blueprint & Casino Map Pack',
        description: 'Player-facing heist blueprints for the Murkmire Museum and Afterlife Casino.',
        maps: [
          {
            id: 'map-kgv-museum',
            name: 'Varkenbluff Museum of Natural History',
            description: 'Guarded exhibition halls with skylights, display cases, and locked vaults.',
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
    id: 'mod-stormwreck-isle-2014',
    title: 'Dragons of Stormwreck Isle (Starter Set)',
    publisher: 'Wizards of the Coast',
    setting: 'Stormwreck Isle (Sea of Swords)',
    levelRange: 'Levels 1–3',
    supportedSystems: ['5e-2014'],
    summary:
      'Arrive at Dragon’s Rest cloister on an ancient island forged by draconic conflict and resolve coastal hazards, sunken wrecks, and a blue dragon wyrmling.',
    tags: ['starter', 'dragons', 'coastal', 'island'],
    year: 2022,
    books: [
      { volumeNumber: 1, title: 'Dragons of Stormwreck Isle', levelRange: 'Levels 1–3', summary: 'Dragon’s Rest, Seagrow Caves, Cursed Shipwreck, and Clifftop Observatory.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e14-stormwreck',
        title: 'Stormwreck Isle Starter Map Pack',
        description: 'Dragon’s Rest cloister and Clifftop Observatory ruins.',
        maps: [
          {
            id: 'map-dosi-observatory',
            name: 'Stormwreck Clifftop Observatory',
            description: 'Cracked stone bridge leading to a lightning-scarred dragon lair.',
            theme: 'ruins',
            gridCols: 18,
            gridRows: 14,
            layoutPreset: 'keep',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-acquisitions-inc-2014',
    title: 'Acquisitions Incorporated: The Orrery of the Wanderer',
    publisher: 'Wizards of the Coast',
    setting: 'Waterdeep & Sword Coast',
    levelRange: 'Levels 1–6',
    supportedSystems: ['5e-2014'],
    summary:
      'Launch your own franchised adventuring company while racing corporate rivals to assemble the reality-warping Orrery of the Wanderer.',
    tags: ['comedy', 'urban', 'franchise', 'sword-coast'],
    year: 2019,
    books: [
      { volumeNumber: 1, title: 'The Orrery of the Wanderer', levelRange: 'Levels 1–6', summary: 'Six irreverent corporate delves from Red Larch to Phandalin and Horn Enclave.' },
    ],
    mapFolios: [
      {
        id: 'folio-5e14-acq-inc',
        title: 'Acquisitions Incorporated Franchise HQ Map Pack',
        description: 'Modular party franchise tavern & airship office plans.',
        maps: [
          {
            id: 'map-ai-hq',
            name: 'Franchise Headquarters Floorplan',
            description: 'Reception hall, trophy vault, and secret escape tunnel.',
            theme: 'tavern',
            gridCols: 18,
            gridRows: 12,
            layoutPreset: 'urban',
          },
        ],
      },
    ],
  },
];
