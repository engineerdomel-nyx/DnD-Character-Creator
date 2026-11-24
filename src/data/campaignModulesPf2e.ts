import type { CampaignModuleEntry } from '../types/ttrpg.ts';

/**
 * Complete Pathfinder 2e Exclusive Adventure Paths (all published APs)
 * and flagship standalone adventures, including all multi-book volumes
 * and associated Map Folio / Flip-Mat collections.
 */
export const CAMPAIGN_MODULES_PF2E: CampaignModuleEntry[] = [
  {
    id: 'mod-pf2e-age-of-ashes',
    title: 'Age of Ashes',
    publisher: 'Paizo',
    setting: 'Breachill & Across Golarion',
    levelRange: 'Levels 1–20',
    supportedSystems: ['pf2e'],
    summary:
      'Claim Citadel Altaerein and journey through ancient elven aiudara portals across Golarion to shatter the Scarlet Triad and an aspect of Dahak.',
    tags: ['portals', 'dragons', 'globe-trotting', 'stronghold', 'adventure-path'],
    year: 2019,
    books: [
      { volumeNumber: 1, title: 'Hellknight Hill', levelRange: 'Levels 1–4', summary: 'Answer Breachill’s Call for Heroes, reclaim Citadel Altaerein, and discover the Ring of Alseta.' },
      { volumeNumber: 2, title: 'Cult of Cinders', levelRange: 'Levels 5–8', summary: 'Step into the Mwangi Jungle to dismantle the Cinderclaw cult and their draconic totem.' },
      { volumeNumber: 3, title: 'Tomorrow Must Burn', levelRange: 'Levels 9–11', summary: 'Track the Scarlet Triad’s slaving operations through Ravounel and Kintargo.' },
      { volumeNumber: 4, title: 'Fires of the Haunted City', levelRange: 'Levels 12–14', summary: 'Travel to the Five Kings Mountains and Saggorak to confront the Scarlet Triad’s dwarven allies.' },
      { volumeNumber: 5, title: 'Against the Scarlet Triad', levelRange: 'Levels 15–17', summary: 'Infiltrate Katapesh to strike at the heart of the Scarlet Triad’s guildhouse.' },
      { volumeNumber: 6, title: 'Broken Promises', levelRange: 'Levels 18–20', summary: 'Defeat the true mastermind behind Mengkare’s utopia on Hermea and banish Dahak’s manifestation.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-age-of-ashes',
        title: 'Age of Ashes Map Folio & Citadel Altaerein Flip-Mat Pack',
        description: 'Poster maps of Citadel Altaerein, the Ring of Alseta, and the Scarlet Triad vaults.',
        maps: [
          {
            id: 'map-aoa-citadel',
            name: 'Citadel Altaerein Battlements',
            description: 'Ruined Hellknight fortress overlooking Breachill.',
            theme: 'castle',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'keep',
          },
          {
            id: 'map-aoa-ring',
            name: 'Alseta’s Ring Portal Vault',
            description: 'Subterranean chamber housing the six elven aiudara gates.',
            theme: 'dungeon',
            gridCols: 18,
            gridRows: 14,
            layoutPreset: 'temple',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-pf2e-extinction-curse',
    title: 'Extinction Curse',
    publisher: 'Paizo',
    setting: 'Isle of Kortos (Starstone Isle)',
    levelRange: 'Levels 1–20',
    supportedSystems: ['pf2e'],
    summary:
      'Perform as traveling circus stars across the Isle of Kortos while uncovering an ancient xulgath plot to extinguish Aroden’s aeon orbs.',
    tags: ['circus', 'xulgath', 'kortos', 'dinosaurs', 'adventure-path'],
    year: 2020,
    books: [
      { volumeNumber: 1, title: 'The Show Must Go On', levelRange: 'Levels 1–4', summary: 'Keep the Circus of Wayward Wonders afloat in Abberton while investigating a murdered ringmaster and Hermitage ruins.' },
      { volumeNumber: 2, title: 'Legacy of the Lost God', levelRange: 'Levels 5–8', summary: 'Journey to Escadar and the Moonstone Hall to stop xulgath saboteurs.' },
      { volumeNumber: 3, title: 'Life’s Long Shadows', levelRange: 'Levels 9–11', summary: 'Cross the Kortos Mounts to defend Saringallow from blight and subterranean raiders.' },
      { volumeNumber: 4, title: 'Siege of the Dinosaurs', levelRange: 'Levels 12–14', summary: 'Break a xulgath-led dinosaur siege outside Willowside and delve into the Darklands.' },
      { volumeNumber: 5, title: 'Lord of the Black Sands', levelRange: 'Levels 15–17', summary: 'Traverse the Vault of the Black Desert to confront xulgath warlords.' },
      { volumeNumber: 6, title: 'The Apocalypse Prophet', levelRange: 'Levels 18–20', summary: 'Race to the Isle of Erran to stop Sarvel Everhunger from shattering Kortos’s final aeon orb.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-extinction-curse',
        title: 'Extinction Curse Circus & Kortos Map Folio',
        description: 'Big-top circus arena and Darklands cavern maps across the Isle of Kortos.',
        maps: [
          {
            id: 'map-ec-bigtop',
            name: 'Circus of Wayward Wonders Big Top',
            description: 'Center ring, bleachers, and backstage wagons under canvas.',
            theme: 'tavern',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'arena',
          },
          {
            id: 'map-ec-vault',
            name: 'Aeon Orb Shrine Cavern',
            description: 'Glowing subterranean spire carved into Kortos bedrock.',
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
    id: 'mod-pf2e-agents-edgewatch',
    title: 'Agents of Edgewatch',
    publisher: 'Paizo',
    setting: 'Absalom (Starstone Isle)',
    levelRange: 'Levels 1–20',
    supportedSystems: ['pf2e'],
    summary:
      'Patrol the bustling Radiant Festival in Absalom as rookie guards investigating a string of macabre crimes tied to the Twilight Four.',
    tags: ['urban', 'investigation', 'absalom', 'mystery', 'adventure-path'],
    year: 2020,
    books: [
      { volumeNumber: 1, title: 'Devil at the Dreaming Palace', levelRange: 'Levels 1–4', summary: 'Keep peace at the Radiant Festival and expose the murder hotel run by Hendrid Pratchett.' },
      { volumeNumber: 2, title: 'Sixty Feet Under', levelRange: 'Levels 5–8', summary: 'Descend into the Catacombs of Absalom to stop the Skinner cult of Norgorber.' },
      { volumeNumber: 3, title: 'All or Nothing', levelRange: 'Levels 9–11', summary: 'Go undercover at the Irorium and the Lucky Nimbus casino to bust the Copper Hand.' },
      { volumeNumber: 4, title: 'Assault on Hunting Lodge Seven', levelRange: 'Levels 12–14', summary: 'Raid a secret assassins’ lodge and confront the Gray Queen.' },
      { volumeNumber: 5, title: 'Belly of the Black Whale', levelRange: 'Levels 15–17', summary: 'Quell a riot inside Absalom’s floating prison barge and defend the First Bank.' },
      { volumeNumber: 6, title: 'Ruins of the Radiant Siege', levelRange: 'Levels 18–20', summary: 'Confront the final Twilight Four mastermind before they unleash Norgorber’s ritual on Absalom.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-agents-edgewatch',
        title: 'Agents of Edgewatch Absalom Map Folio',
        description: 'Absalom Precipice Quarter streets, Dreaming Palace floorplans, and Black Whale deck plans.',
        maps: [
          {
            id: 'map-aoe-palace',
            name: 'Dreaming Palace Trap Hotel',
            description: 'Deceptive festival inn hiding sliding walls and secret passages.',
            theme: 'town',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'urban',
          },
          {
            id: 'map-aoe-whale',
            name: 'The Black Whale Prison Barge',
            description: 'Iron-plated prison hulk moored in Absalom Harbor.',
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
    id: 'mod-pf2e-fists-ruby-phoenix',
    title: 'Fists of the Ruby Phoenix',
    publisher: 'Paizo',
    setting: 'Goka & Danger Island (Tian Xia)',
    levelRange: 'Levels 11–20',
    supportedSystems: ['pf2e'],
    summary:
      'Enter the legendary once-a-decade martial arts tournament hosted by Hao Jin, battling rival champion teams and a syndicate conspiracy.',
    tags: ['tournament', 'martial-arts', 'high-level', 'tian-xia', 'adventure-path'],
    year: 2021,
    books: [
      { volumeNumber: 1, title: 'Despair on Danger Island', levelRange: 'Levels 11–14', summary: 'Survive the qualifying island battle royale to earn a seed in the Ruby Phoenix Tournament.' },
      { volumeNumber: 2, title: 'Ready? Fight!', levelRange: 'Levels 15–17', summary: 'Compete in bracketed exhibitions in Goka while investigating sabotage by the Golden League.' },
      { volumeNumber: 3, title: 'King of the Mountain', levelRange: 'Levels 18–20', summary: 'Enter the Sky Citadel finals and stop Syndara the Sculptor from seizing Hao Jin’s tapestry power.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-ruby-phoenix',
        title: 'Fists of the Ruby Phoenix Tournament Arena Folio',
        description: 'Official Danger Island and Goka Grand Exhibition Arena battlemaps.',
        maps: [
          {
            id: 'map-rp-arena',
            name: 'Ruby Phoenix Exhibition Ring',
            description: 'Elevated tournament dais ringed by pillars and elemental hazards.',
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
    id: 'mod-pf2e-strength-thousands',
    title: 'Strength of Thousands',
    publisher: 'Paizo',
    setting: 'Magaambya Academy (Mwangi Expanse)',
    levelRange: 'Levels 1–20',
    supportedSystems: ['pf2e'],
    summary:
      'Enroll as initiates at Golarion’s oldest academy of magic, rise to become teachers, and safeguard the Mwangi Expanse from an ancient insectoid menace.',
    tags: ['academy', 'magic', 'roleplay', 'mwangi', 'adventure-path'],
    year: 2021,
    books: [
      { volumeNumber: 1, title: 'Kindled Magic', levelRange: 'Levels 1–4', summary: 'Complete your Magaambya initiation and uncover Stone Ghost’s gremlin sabotage.' },
      { volumeNumber: 2, title: 'Spoken on the Song Wind', levelRange: 'Levels 5–8', summary: 'Serve Nantambu as Attendants and expose the serpentfolk cell beneath the city.' },
      { volumeNumber: 3, title: 'Hurricane’s Howl', levelRange: 'Levels 9–11', summary: 'Lead field missions to Kiutu and confront the Knights of Abendego.' },
      { volumeNumber: 4, title: 'Secrets of the Temple-City', levelRange: 'Levels 12–14', summary: 'Act as Magaambyan diplomats in the undead-ruled city of Mzali.' },
      { volumeNumber: 5, title: 'Doorway to the Red Star', levelRange: 'Levels 15–17', summary: 'Journey via ancient portal to Akiton to rescue the lost founder Old-Mage Jatembe.' },
      { volumeNumber: 6, title: 'Shadows of the Ancients', levelRange: 'Levels 18–20', summary: 'Defend the Magaambya campus from the returning King of Biting Ants.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-strength-thousands',
        title: 'Strength of Thousands Magaambya Campus Map Folio',
        description: 'Nantambu canal districts, Magaambya spire grounds, and ancient temple courts.',
        maps: [
          {
            id: 'map-sot-campus',
            name: 'Magaambya Academy Courtyard',
            description: 'Sunlit study pavilions, reflecting pools, and banyan pathways.',
            theme: 'town',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'urban',
          },
          {
            id: 'map-sot-mzali',
            name: 'Temple-City Sun Plaza',
            description: 'Stepped obsidian pyramid courtyard in Mzali.',
            theme: 'ruins',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'temple',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-pf2e-quest-frozen-flame',
    title: 'Quest for the Frozen Flame',
    publisher: 'Paizo',
    setting: 'Realm of the Mammoth Lords',
    levelRange: 'Levels 1–10',
    supportedSystems: ['pf2e'],
    summary:
      'Scout ahead for the Broken Tusk following across tundra and megafauna herds to reclaim the sacred Primordial Flame.',
    tags: ['wilderness', 'hex-crawl', 'arctic', 'survival', 'adventure-path'],
    year: 2022,
    books: [
      { volumeNumber: 1, title: 'Broken Tusk Moon', levelRange: 'Levels 1–4', summary: 'Flee Burning Mammoth raiders and lead the Broken Tusk following through the Red Cat Cave.' },
      { volumeNumber: 2, title: 'Lost Mammoth Valley', levelRange: 'Levels 5–7', summary: 'Explore a hidden glacial valley teeming with megafauna to earn the trust of ancient guardians.' },
      { volumeNumber: 3, title: 'Burning Tundra', levelRange: 'Levels 8–10', summary: 'Assault the Burning Mammoth warcamp and claim the Primordial Flame.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-frozen-flame',
        title: 'Quest for the Frozen Flame Tundra & Valley Folio',
        description: 'Tactical wilderness hexes and frozen canyon crossings.',
        maps: [
          {
            id: 'map-qff-valley',
            name: 'Lost Mammoth Glacier Crossing',
            description: 'Ice-rimmed river ford flanked by megafauna trails.',
            theme: 'snow',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'wilderness',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-pf2e-outlaws-alkenstar',
    title: 'Outlaws of Alkenstar',
    publisher: 'Paizo',
    setting: 'Alkenstar (Mana Wastes)',
    levelRange: 'Levels 1–10',
    supportedSystems: ['pf2e'],
    summary:
      'Framed by corrupt tycoons in the clockwork city of smog and black powder, pull off wild heists across the wild-magic wastes to clear your name.',
    tags: ['steampunk', 'heist', 'gunslingers', 'western', 'adventure-path'],
    year: 2022,
    books: [
      { volumeNumber: 1, title: 'Punks in a Powderkeg', levelRange: 'Levels 1–3', summary: 'Rob the Gold Tank bank and hunt down leads in Alkenstar’s Smokeside factories.' },
      { volumeNumber: 2, title: 'Cradle of Quartz', levelRange: 'Levels 4–7', summary: 'Ride an airship into the Spellscar Desert to recover the formula for pyronite.' },
      { volumeNumber: 3, title: 'The Smoking Gun', levelRange: 'Levels 8–10', summary: 'Return to Alkenstar to expose Shieldmarshal Loveless and Ambrose Mugland in a final showdown.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-outlaws-alkenstar',
        title: 'Outlaws of Alkenstar Smokeside & Airship Map Folio',
        description: 'Gold Tank Bank heist floorplans, clockwork gunworks, and Spellscar airship decks.',
        maps: [
          {
            id: 'map-oa-bank',
            name: 'Gold Tank Bank Vault',
            description: 'Reinforced clockwork bank hall with vault alcoves and guard stations.',
            theme: 'town',
            gridCols: 18,
            gridRows: 14,
            layoutPreset: 'urban',
          },
          {
            id: 'map-oa-airship',
            name: 'Mana Wastes Clockwork Airship',
            description: 'Armored sky-galleon soaring over the Spellscar Desert.',
            theme: 'ship',
            gridCols: 20,
            gridRows: 12,
            layoutPreset: 'ship',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-pf2e-blood-lords',
    title: 'Blood Lords',
    publisher: 'Paizo',
    setting: 'Geb (Garund)',
    levelRange: 'Levels 1–20',
    supportedSystems: ['pf2e'],
    summary:
      'Navigate undead aristocracy in the necromantic nation of Geb, uncovering a food-supply conspiracy to ascend into the ranks of the Blood Lords.',
    tags: ['undead', 'intrigue', 'necromancy', 'geb', 'adventure-path'],
    year: 2022,
    books: [
      { volumeNumber: 1, title: 'Zombie Feast', levelRange: 'Levels 1–4', summary: 'Investigate rogue ghouls disrupting Graydirge’s undead-tended farmlands.' },
      { volumeNumber: 2, title: 'Graveclaw', levelRange: 'Levels 5–8', summary: 'Hunt a rogue hag-spawn necromancer through the bone-fields of Geb.' },
      { volumeNumber: 3, title: 'Field of Maidens', levelRange: 'Levels 9–11', summary: 'Travel to Yled and cross the petrified battlefield of the Field of Maidens.' },
      { volumeNumber: 4, title: 'The Ghouls Hunger', levelRange: 'Levels 12–14', summary: 'Infiltrate the subterranean ghoul metropolis of Nemret Noktoria.' },
      { volumeNumber: 5, title: 'A Taste of Ashes', levelRange: 'Levels 15–17', summary: 'Unravel a treasonous faction inside Mechitar’s Reanimators’ Guild.' },
      { volumeNumber: 6, title: 'Ghost King’s Rage', levelRange: 'Levels 18–20', summary: 'Prevent a coup against the Ghost King Geb himself to cement your seat as a Blood Lord.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-blood-lords',
        title: 'Blood Lords Geb & Mechitar Map Folio',
        description: 'Graydirge manor halls, Mechitar crypts, and ghoul catacombs.',
        maps: [
          {
            id: 'map-bl-crypt',
            name: 'Mechitar Bone Palace Crypts',
            description: 'Necromantic ossuary galleries beneath Geb’s capital.',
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
    id: 'mod-pf2e-gatewalkers',
    title: 'Gatewalkers',
    publisher: 'Paizo',
    setting: 'River Kingdoms, Castrovel & Beyond',
    levelRange: 'Levels 1–10',
    supportedSystems: ['pf2e'],
    summary:
      'Investigate the Missing Moment—a mass amnesia event that left your party with strange deviant powers—across paranormal mysteries and alien worlds.',
    tags: ['paranormal', 'mystery', 'planar', 'investigation', 'adventure-path'],
    year: 2023,
    books: [
      { volumeNumber: 1, title: 'The Seventh Arch', levelRange: 'Levels 1–3', summary: 'Trace your Missing Moment visions to an elven portal in Sevenarches and step onto Castrovel.' },
      { volumeNumber: 2, title: 'They Watched the Stars', levelRange: 'Levels 4–7', summary: 'Cross the alien jungles of Castrovel and pursue clues to the frozen Crown of the World.' },
      { volumeNumber: 3, title: 'Dreamers of the Nameless Spires', levelRange: 'Levels 8–10', summary: 'Traverse the polar icefields to stop the ancient god-being Osoyo from waking.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-gatewalkers',
        title: 'Gatewalkers Portal & Polar Spires Map Folio',
        description: 'Sevenarches portal glade and the Nameless Spires frozen sanctum.',
        maps: [
          {
            id: 'map-gw-arch',
            name: 'The Seventh Arch Clearing',
            description: 'Mist-wreathed elven stone gate deep inside the Oaksteward forest.',
            theme: 'forest',
            gridCols: 18,
            gridRows: 14,
            layoutPreset: 'wilderness',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-pf2e-stolen-fate',
    title: 'Stolen Fate',
    publisher: 'Paizo',
    setting: 'Absalom & the Demiplane of Fate',
    levelRange: 'Levels 11–20',
    supportedSystems: ['pf2e'],
    summary:
      'A high-level race across Golarion and the planes to gather the scattered cards of the mythic Deck of Destiny before rival factions reshape fate.',
    tags: ['high-level', 'planar', 'harrow', 'fate', 'adventure-path'],
    year: 2023,
    books: [
      { volumeNumber: 1, title: 'The Choosing', levelRange: 'Levels 11–13', summary: 'Claim your first Harrow cards and unlock the extradimensional Harrow Court.' },
      { volumeNumber: 2, title: 'The Destiny War', levelRange: 'Levels 14–16', summary: 'Outmaneuver planar rivals across Axis, the First World, and Golarion for the remaining suits.' },
      { volumeNumber: 3, title: 'Worst of All Possible Worlds', levelRange: 'Levels 17–20', summary: 'Confront the Architect of Fate in a reality-bending climax for control of destiny.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-stolen-fate',
        title: 'Stolen Fate Harrow Court Map Folio',
        description: 'Extradimensional Harrow Court chambers and planar battlefields.',
        maps: [
          {
            id: 'map-sf-court',
            name: 'The Harrow Court Demiplane',
            description: 'Starlit planar sanctum adorned with giant floating tarot arches.',
            theme: 'ruins',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'temple',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-pf2e-sky-kings-tomb',
    title: "Sky King's Tomb",
    publisher: 'Paizo',
    setting: 'Highhelm & the Darklands',
    levelRange: 'Levels 1–10',
    supportedSystems: ['pf2e'],
    summary:
      'Begin in the mighty dwarven Sky Citadel of Highhelm and descend into the Darklands to uncover forgotten dwarven history and a legendary tomb.',
    tags: ['dwarves', 'highhelm', 'darklands', 'exploration', 'adventure-path'],
    year: 2023,
    books: [
      { volumeNumber: 1, title: 'Mantle of Gold', levelRange: 'Levels 1–4', summary: 'Earn renown in Highhelm during the Festival of Torag and uncover the Vault of the Voracious.' },
      { volumeNumber: 2, title: 'Cult of the Cave Worm', levelRange: 'Levels 5–7', summary: 'Lead a Darklands expedition past fungal forests and subterranean shrines.' },
      { volumeNumber: 3, title: 'Heavy is the Crown', levelRange: 'Levels 8–10', summary: 'Breach Sky King Taargick’s lost tomb and decide how to preserve dwarven truth.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-sky-kings-tomb',
        title: "Sky King's Tomb Highhelm & Darklands Map Folio",
        description: 'Highhelm clan halls and deep Darklands tomb sanctums.',
        maps: [
          {
            id: 'map-skt-tomb',
            name: 'Taargick’s Vaulted Antechamber',
            description: 'Monumental dwarven hall flanked by rune-carved pillars and lava channels.',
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
    id: 'mod-pf2e-season-ghosts',
    title: 'Season of Ghosts',
    publisher: 'Paizo',
    setting: 'Willowshore (Shenmen, Tian Xia)',
    levelRange: 'Levels 1–12',
    supportedSystems: ['pf2e'],
    summary:
      'Survive a haunting year cut off from the outside world as your rural Tian Xia hometown faces curses, spirits, and seasonal mysteries.',
    tags: ['horror', 'tian-xia', 'mystery', 'spirits', 'roleplay', 'adventure-path'],
    year: 2023,
    books: [
      { volumeNumber: 1, title: 'The Summer that Never Was', levelRange: 'Levels 1–3', summary: 'Reclaim Willowshore after a spectral fog seals the town away from Shenmen.' },
      { volumeNumber: 2, title: 'Let the Leaves Fall', levelRange: 'Levels 4–6', summary: 'Unmask the autumn monastery’s corruption and fortify the town for winter.' },
      { volumeNumber: 3, title: 'No Breath to Cry', levelRange: 'Levels 7–9', summary: 'Endure the bitter winter curses and uncover the shocking secret of Willowshore’s fate.' },
      { volumeNumber: 4, title: 'To Bloom Below the Web', levelRange: 'Levels 10–12', summary: 'Break Kugaptee’s ancient cycle of torment and liberate Willowshore forever.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-season-ghosts',
        title: 'Season of Ghosts Willowshore Seasonal Map Folio',
        description: 'Willowshore town bridge, cursed monastery grounds, and spirit shrines.',
        maps: [
          {
            id: 'map-sg-willowshore',
            name: 'Willowshore River Bridge & Square',
            description: 'Lantern-lit Tian Xia river town shrouded in unnatural mist.',
            theme: 'town',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'urban',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-pf2e-seven-dooms-sandpoint',
    title: 'Seven Dooms for Sandpoint',
    publisher: 'Paizo',
    setting: 'Sandpoint (Varisia)',
    levelRange: 'Levels 4–12',
    supportedSystems: ['pf2e'],
    summary:
      'Return to the iconic town of Sandpoint for Pathfinder’s 200th Adventure Path volume, confronting seven interlocking prophecies beneath the Pit.',
    tags: ['sandpoint', 'dungeon-crawl', 'varisia', 'prophecy', 'adventure-path'],
    year: 2024,
    books: [
      { volumeNumber: 1, title: 'Seven Dooms for Sandpoint (AP #200 Hardcover)', levelRange: 'Levels 4–12', summary: 'Investigate seven ominous cults and plumb the sprawling twelve-level Pit beneath Sandpoint.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-seven-dooms',
        title: 'Seven Dooms for Sandpoint Poster Map Folio',
        description: 'Updated Sandpoint town poster map and Pit megadungeon battlemaps.',
        maps: [
          {
            id: 'map-7d-pit',
            name: 'The Pit Beneath Sandpoint',
            description: 'Ancient Thassilonian chambers and collapsed smugglers’ tunnels.',
            theme: 'dungeon',
            gridCols: 20,
            gridRows: 16,
            layoutPreset: 'dungeon',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-pf2e-wardens-wildwood',
    title: 'Wardens of Wildwood',
    publisher: 'Paizo',
    setting: 'The Verduran Forest',
    levelRange: 'Levels 5–14',
    supportedSystems: ['pf2e'],
    summary:
      'Mediate a volatile treaty between primal fey druids and timber barons in the ancient Verduran Forest before nature erupts into war.',
    tags: ['fey', 'wilderness', 'druids', 'remaster', 'adventure-path'],
    year: 2024,
    books: [
      { volumeNumber: 1, title: 'Pactbreaker', levelRange: 'Levels 5–7', summary: 'Investigate the assassination of a Wildwood Lodge elder during the Treaty of the Wildwood gala.' },
      { volumeNumber: 2, title: 'Severed at the Root', levelRange: 'Levels 8–10', summary: 'Track the Greenwood insurgents across primal glades and lumber camps.' },
      { volumeNumber: 3, title: 'Shepherd of Decay', levelRange: 'Levels 11–14', summary: 'Halt a fungal apocalypse threatening to consume both the Verduran Forest and Taldor.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-wardens-wildwood',
        title: 'Wardens of Wildwood Verduran Glades Folio',
        description: 'Wildwood Lodge canopy halls and overgrown forest shrines.',
        maps: [
          {
            id: 'map-ww-glade',
            name: 'Verduran Treaty Clearing',
            description: 'Ancient standing-stone glade crossed by forest streams.',
            theme: 'forest',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'wilderness',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-pf2e-curtain-call',
    title: 'Curtain Call',
    publisher: 'Paizo',
    setting: 'Kintargo (Ravounel)',
    levelRange: 'Levels 11–20',
    supportedSystems: ['pf2e'],
    summary:
      'Mount a grand opera celebrating your legendary past exploits in Kintargo—while thwarting an infernal plot to hijack opening night.',
    tags: ['high-level', 'urban', 'opera', 'remaster', 'adventure-path'],
    year: 2024,
    books: [
      { volumeNumber: 1, title: 'Stage Fright', levelRange: 'Levels 11–13', summary: 'Acquire the Kintargo Opera House, recruit performers, and banish backstage haunts.' },
      { volumeNumber: 2, title: 'Singer, Stalker, Skinsaw Man', levelRange: 'Levels 14–16', summary: 'Unmask a Norgorberite serial killer targeting your lead cast across Ravounel.' },
      { volumeNumber: 3, title: 'Bring the House Down', levelRange: 'Levels 17–20', summary: 'Defend opening night from an infernal incursion and deliver a standing-ovation finale.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-curtain-call',
        title: 'Curtain Call Kintargo Opera House Map Folio',
        description: 'Grand stage, orchestra pit, balconies, and catwalk battlemaps.',
        maps: [
          {
            id: 'map-cc-opera',
            name: 'Kintargo Grand Opera Stage',
            description: 'Opulent theater auditorium with backstage wings and trapdoors.',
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
    id: 'mod-pf2e-triumph-tusk',
    title: 'Triumph of the Tusk',
    publisher: 'Paizo',
    setting: 'Hold of Belkzen',
    levelRange: 'Levels 3–11',
    supportedSystems: ['pf2e'],
    summary:
      'Attend the historic Flood Truce summit in Belkzen and defend the orc holds from necromantic armies marching out of the Gravelands.',
    tags: ['orcs', 'belkzen', 'undead', 'remaster', 'adventure-path'],
    year: 2024,
    books: [
      { volumeNumber: 1, title: 'The Resurrection Flood', levelRange: 'Levels 3–5', summary: 'Survive an undead ambush at the Flood Road summit and rally the scattered orc holds.' },
      { volumeNumber: 2, title: 'Hoof, Cinder, and Storm', levelRange: 'Levels 6–8', summary: 'Forge alliances with Belkzen warbands and disrupt Whispering Way supply lines.' },
      { volumeNumber: 3, title: 'Destroyer’s Doom', levelRange: 'Levels 9–11', summary: 'Lead the united orc army against a Gravelands necropolis fortress.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-triumph-tusk',
        title: 'Triumph of the Tusk Belkzen Map Folio',
        description: 'Flood Road canyon pass and orc stronghold ramparts.',
        maps: [
          {
            id: 'map-tt-fort',
            name: 'Belkzen Warcamp Palisade',
            description: 'Spiked stone fortifications overlooking the Flood Road gorge.',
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
    id: 'mod-pf2e-spore-war',
    title: 'Spore War',
    publisher: 'Paizo',
    setting: 'Kyonin & Tanglebriar',
    levelRange: 'Levels 11–20',
    supportedSystems: ['pf2e'],
    summary:
      'Join the elven armies of Kyonin in a decisive high-level war to purge the demon lord Treerazer from the corrupted swamp of Tanglebriar.',
    tags: ['elves', 'demons', 'high-level', 'remaster', 'adventure-path'],
    year: 2025,
    books: [
      { volumeNumber: 1, title: 'Whispers in the Dirt', levelRange: 'Levels 11–13', summary: 'Uncover Treerazer’s fungal spies inside Iadara before the diplomatic summit.' },
      { volumeNumber: 2, title: 'The Secret of Deathstalk Tower', levelRange: 'Levels 14–16', summary: 'Storm Treerazer’s corrupted border citadels in the Tanglebriar.' },
      { volumeNumber: 3, title: 'A Voice in the Blight', levelRange: 'Levels 17–20', summary: 'Strike Witchbole itself and confront the Lord of the Blasted Swamp.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-spore-war',
        title: 'Spore War Kyonin & Tanglebriar Folio',
        description: 'Elven spire courts and blighted Tanglebriar bog sanctums.',
        maps: [
          {
            id: 'map-sw-blight',
            name: 'Tanglebriar Blighted Crossing',
            description: 'Twisted root bridges spanning acid mire and fungal mounds.',
            theme: 'forest',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'wilderness',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-pf2e-shades-of-blood',
    title: 'Shades of Blood',
    publisher: 'Paizo',
    setting: 'Azlant & the Sunken Observatory',
    levelRange: 'Levels 1–10',
    supportedSystems: ['pf2e'],
    summary:
      'Investigate a strange eclipse over an Azlanti island observatory only to discover an ancient society of subterranean vampires plotting eternal night.',
    tags: ['vampires', 'dungeon-crawl', 'azlant', 'remaster', 'adventure-path'],
    year: 2025,
    books: [
      { volumeNumber: 1, title: 'Thirst for Blood', levelRange: 'Levels 1–3', summary: 'Explore the sunken Azlanti observatory on Talasantri and survive the first crimson eclipse.' },
      { volumeNumber: 2, title: 'The Broken Palace', levelRange: 'Levels 4–7', summary: 'Descend into the blood-vaults beneath the island to weaken the vampiric covens.' },
      { volumeNumber: 3, title: 'To Blot Out the Sun', levelRange: 'Levels 8–10', summary: 'Destroy the solar-eclipse engine before eternal darkness spreads across the Arcadian Ocean.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-shades-blood',
        title: 'Shades of Blood Azlanti Observatory Folio',
        description: 'Azlanti celestial dome and flooded vampire crypts.',
        maps: [
          {
            id: 'map-sob-observatory',
            name: 'Sunken Azlanti Observatory',
            description: 'Circular celestial chamber surrounded by flooded stone corridors.',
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
    id: 'mod-pf2e-myth-speaker',
    title: 'Myth-Speaker',
    publisher: 'Paizo',
    setting: 'Iblydos (Inner Sea)',
    levelRange: 'Levels 1–10',
    supportedSystems: ['pf2e'],
    summary:
      'Ascend as mythic hero-gods across the Greek-inspired islands of Iblydos, performing great labors while the War of Immortals shakes the heavens.',
    tags: ['mythic', 'iblydos', 'nautical', 'remaster', 'adventure-path'],
    year: 2025,
    books: [
      { volumeNumber: 1, title: 'The Acropolis Pyre', levelRange: 'Levels 1–3', summary: 'Receive a mythic calling in Aelyosos and defend the acropolis from titanspawn.' },
      { volumeNumber: 2, title: 'Titanbane', levelRange: 'Levels 4–7', summary: 'Sail the Iblydan archipelago to complete mythic trials and quell awakened monsters.' },
      { volumeNumber: 3, title: 'The God-Eater’s Wake', levelRange: 'Levels 8–10', summary: 'Confront a resurgent mythic colossus threatening to drown the hero-gods’ cities.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-myth-speaker',
        title: 'Myth-Speaker Iblydos Archipelago Map Folio',
        description: 'Marble acropolis sanctuaries and mythic trireme deck plans.',
        maps: [
          {
            id: 'map-ms-acropolis',
            name: 'Aelyosos Marble Acropolis',
            description: 'Colonnaded hilltop shrine overlooking the Iblydan sea.',
            theme: 'ruins',
            gridCols: 20,
            gridRows: 14,
            layoutPreset: 'temple',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-pf2e-beginner-box',
    title: 'Beginner Box: Menace Under Otari & Troubles in Otari',
    publisher: 'Paizo',
    setting: 'Otari (Isle of Kortos)',
    levelRange: 'Levels 1–5',
    supportedSystems: ['pf2e'],
    summary:
      'Start beneath the Otari fishery learning Pathfinder 2e’s 3-action combat, then continue directly into the three-part sequel anthology Troubles in Otari.',
    tags: ['starter', 'otari', 'dungeon-crawl', 'kobolds', 'remaster'],
    year: 2024,
    books: [
      { volumeNumber: 1, title: 'Menace Under Otari (Beginner Box)', levelRange: 'Levels 1–2', summary: 'Clear two basement dungeon tiers beneath Otari’s fishery and defeat a juvenile green dragon.' },
      { volumeNumber: 2, title: 'Troubles in Otari', levelRange: 'Levels 2–4', summary: 'Claim a headquarters, investigate fish-camp mysteries, and stop the Crimson Ochre cult.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-beginner-box',
        title: 'Beginner Box Otari Flip-Mat',
        description: 'Double-sided Flip-Mat for both levels beneath the Otari Fishery.',
        maps: [
          {
            id: 'map-bb-fishery',
            name: 'Otari Fishery Under-Vaults',
            description: 'Secret cellar chambers leading to kobold warrens and a dragon lair.',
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
    id: 'mod-pf2e-fall-plaguestone',
    title: 'The Fall of Plaguestone',
    publisher: 'Paizo',
    setting: 'Etran’s Folly (Isger)',
    levelRange: 'Levels 1–4',
    supportedSystems: ['pf2e'],
    summary:
      'Solve a caravan murder in the bleak village of Etran’s Folly and track a vengeful alchemist’s blight through the surrounding woods.',
    tags: ['starter', 'alchemy', 'mystery', 'standalone'],
    year: 2019,
    books: [
      { volumeNumber: 1, title: 'The Fall of Plaguestone', levelRange: 'Levels 1–4', summary: 'Investigate Bort Bargith’s murder, clear the sculptor’s den, and assault Spite’s Cradle.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-plaguestone',
        title: 'The Fall of Plaguestone Flip-Mat',
        description: 'Spite’s Cradle alchemical fortress and Turnip Inn courtyard.',
        maps: [
          {
            id: 'map-fp-cradle',
            name: 'Spite’s Cradle Alchemical Lair',
            description: 'Hilltop stone compound bubbling with mutagen vats.',
            theme: 'dungeon',
            gridCols: 18,
            gridRows: 14,
            layoutPreset: 'keep',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-pf2e-malevolence',
    title: 'Malevolence',
    publisher: 'Paizo',
    setting: 'Xarwin Manor (Ravounel)',
    levelRange: 'Levels 3–6',
    supportedSystems: ['pf2e'],
    summary:
      'Survive a haunted-house horror investigation inside derelict Xarwin Manor, where eldritch visions and malevolent spirits twist reality.',
    tags: ['horror', 'haunted-house', 'investigation', 'standalone'],
    year: 2021,
    books: [
      { volumeNumber: 1, title: 'Malevolence', levelRange: 'Levels 3–6', summary: 'Catalog Xarwin Manor’s forbidden library, survive its haunts, and sever its link to the Dimension of Dreams.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-malevolence',
        title: 'Malevolence Xarwin Manor Map Pack',
        description: 'Multi-floor haunted manor blueprints and cellar catacombs.',
        maps: [
          {
            id: 'map-mal-manor',
            name: 'Xarwin Manor Ground Floor',
            description: 'Decaying Victorian manor packed with locked studies and haunts.',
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
    id: 'mod-pf2e-rusthenge',
    title: 'Rusthenge',
    publisher: 'Paizo',
    setting: 'Chakikoth Isle (New Thassilon)',
    levelRange: 'Levels 1–4',
    supportedSystems: ['pf2e'],
    summary:
      'Investigate eerie rusting ruins near the coastal village of Osprey Cove and uncover a resurfacing cult of Runelord Xanderghul.',
    tags: ['starter', 'ruins', 'remaster', 'thassilon', 'dungeon-crawl'],
    year: 2023,
    books: [
      { volumeNumber: 1, title: 'Rusthenge', levelRange: 'Levels 1–4', summary: 'Explore Stonehome, infiltrate the rusted citadel of Rusthenge, and stop the Ironbound cult.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-rusthenge',
        title: 'Rusthenge Coastal Ruins Map Pack',
        description: 'Osprey Cove village pier and the rusted Thassilonian citadel.',
        maps: [
          {
            id: 'map-rh-citadel',
            name: 'Rusthenge Inner Sanctuary',
            description: 'Corroded iron monoliths encircling a subterranean ritual chamber.',
            theme: 'ruins',
            gridCols: 18,
            gridRows: 14,
            layoutPreset: 'temple',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-pf2e-prey-for-death',
    title: 'Prey for Death',
    publisher: 'Paizo',
    setting: 'Mediogalti Island & Bloodcove',
    levelRange: 'Levels 14–17',
    supportedSystems: ['pf2e'],
    summary:
      'Play as elite Red Mantis Assassins caught in a high-stakes conspiracy of divine upheaval during the War of Immortals.',
    tags: ['assassins', 'high-level', 'intrigue', 'remaster', 'standalone'],
    year: 2024,
    books: [
      { volumeNumber: 1, title: 'Prey for Death', levelRange: 'Levels 14–17', summary: 'Execute covert contracts, survive a betrayal inside the Crimson Citadel, and expose the rogue Vernai.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-prey-death',
        title: 'Prey for Death Crimson Citadel Folio',
        description: 'Ilizmagorti docks and the rooftop sanctums of the Crimson Citadel.',
        maps: [
          {
            id: 'map-pfd-citadel',
            name: 'Crimson Citadel Training Courtyard',
            description: 'Scarlet-stone fortress ringed by assassin watchtowers.',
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
    id: 'mod-pf2e-claws-tyrant',
    title: 'Claws of the Tyrant',
    publisher: 'Paizo',
    setting: 'Gravelands (Lastwall)',
    levelRange: 'Levels 1–19',
    supportedSystems: ['pf2e'],
    summary:
      'A three-part anthology spanning low, mid, and high-tier adventures across the undead-haunted Gravelands in the shadow of Tar-Baphon.',
    tags: ['anthology', 'undead', 'gravelands', 'remaster', 'standalone'],
    year: 2025,
    books: [
      { volumeNumber: 1, title: 'Gravelands Survivors', levelRange: 'Levels 1–4', summary: 'Escort refugees out of a besieged border watchtower.' },
      { volumeNumber: 2, title: 'Ashes of Ozem', levelRange: 'Levels 7–10', summary: 'Recover a lost Knights of Lastwall relic from an undead garrison.' },
      { volumeNumber: 3, title: 'Shattered Phylactery', levelRange: 'Levels 16–19', summary: 'Assault a Whispering Way spire to cripple Tar-Baphon’s ritual network.' },
    ],
    mapFolios: [
      {
        id: 'folio-pf2e-claws-tyrant',
        title: 'Claws of the Tyrant Gravelands Map Folio',
        description: 'Blighted watchtowers and necromantic Ossuary vaults.',
        maps: [
          {
            id: 'map-cot-ossuary',
            name: 'Whispering Way Ossuary Spire',
            description: 'Bone-lined necromantic bastion rising from ash plains.',
            theme: 'dungeon',
            gridCols: 20,
            gridRows: 15,
            layoutPreset: 'crypt',
          },
        ],
      },
    ],
  },
];
