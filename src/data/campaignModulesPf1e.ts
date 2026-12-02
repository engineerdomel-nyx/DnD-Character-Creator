import type {
  CampaignMapFolio,
  CampaignModuleBook,
  CampaignModuleEntry,
  MapFolioLayoutPreset,
} from '../types/ttrpg.ts';

function book(
  volumeNumber: number,
  title: string,
  levelRange: string,
  summary: string,
  keyLocations: string[]
): CampaignModuleBook {
  return { volumeNumber, title, levelRange, summary, keyLocations };
}

function folio(
  id: string,
  title: string,
  publisher: string,
  description: string,
  maps: {
    name: string;
    gridCols: number;
    gridRows: number;
    description: string;
    layoutPreset: MapFolioLayoutPreset;
  }[]
): CampaignMapFolio {
  return { id, title, publisher, description, maps };
}

/**
 * Complete Pathfinder 1e Exclusive Adventure Paths (all 23 PF1e-exclusive APs
 * alongside Kingmaker in cross-edition) plus classic PF1e standalone modules,
 * each with full multi-book volume contents and associated Map Folio books.
 */
export const PF1E_CAMPAIGN_MODULES: CampaignModuleEntry[] = [
  {
    id: 'mod-pf1e-shattered-star',
    title: 'Shattered Star',
    publisher: 'Paizo',
    setting: 'Magnimar, Varisia & Ancient Thassilon (Golarion)',
    levelRange: 'Levels 1–17',
    supportedSystems: ['pf1e'],
    summary:
      'Commissioned by the Pathfinder Society in Magnimar, hunt down all seven shards of the Sihedron across Varisia’s deadliest Thassilonian ruins before a resurrected emperor claims the Shattered Star.',
    tags: ['varisia', 'thassilon', 'sihedron', 'magnimar', 'pathfinder-society', 'dungeon-crawl', 'adventure-path'],
    year: 2012,
    books: [
      book(1, 'Shards of Sin', 'Levels 1–4', 'Explore the Crow beneath Magnimar’s Irespan and recover the Shard of Pride from ancient Thassilonian vaults.', ['Magnimar', 'The Crow', 'Irespan Pillar']),
      book(2, "Curse of the Lady's Light", 'Levels 5–7', 'Journey into the Mushfens to infiltrate Sorshen’s monumental statue and recover the Shard of Greed.', ['The Mushfens', "Lady's Light", 'Gray Maidens Camp']),
      book(3, 'The Asylum Stone', 'Levels 8–10', 'Brave Kaer Maga’s Underbridge, warring factions, and the Therassic Spire to claim the Shard of Lust.', ['Kaer Maga', 'Therassic Spire', 'Underbridge']),
      book(4, 'Beyond the Doomsday Door', 'Levels 11–12', 'Descend beneath Windsong Abbey through the Doomsday Door for the Shard of Gluttony.', ['Windsong Abbey', 'Doomsday Door', 'Gug Caverns']),
      book(5, 'Into the Nightmare Rift', 'Levels 13–14', 'Enter the abyssal scar of Guiltspur to wrestle the Shard of Envy from ancient dragons and Leng denizens.', ['Guiltspur', 'Nightmare Rift', 'Storval Plateau']),
      book(6, 'The Dead Heart of Xin', 'Levels 15–17', 'Sail to the risen Island of Xin and reforge the Sihedron to defeat the clockwork-bound emperor.', ['Island of Xin', 'Palace of Xin', 'Dead Heart Sanctum']),
    ],
    mapFolios: [
      folio(
        'folio-pf1e-shattered-star',
        'Shattered Star Poster Map Folio',
        'Paizo',
        'Three giant 8-panel poster maps showcasing Varisia, Magnimar’s Crow & Irespan, Kaer Maga, and Xin’s risen palace.',
        [
          { name: 'The Crow — Irespan Vaults (Book 1)', gridCols: 20, gridRows: 16, description: 'Ancient Thassilonian pillar interior suspended over Magnimar’s harbor waters.', layoutPreset: 'dungeon-vault' },
          { name: "Lady's Light — Sanctum of Sorshen (Book 2)", gridCols: 18, gridRows: 14, description: 'Marble halls and mirrored traps inside the towering Mushfens monument.', layoutPreset: 'sanctum-temple' },
          { name: 'Palace of Xin — Clockwork Throne (Book 6)', gridCols: 22, gridRows: 16, description: 'Grand imperial audience hall where the Sihedron is forged anew.', layoutPreset: 'fortress-keep' },
        ]
      ),
    ],
  },
  {
    id: 'mod-pf1e-rise-runelords',
    title: 'Rise of the Runelords (Anniversary Edition)',
    publisher: 'Paizo',
    setting: 'Sandpoint & Varisia (Golarion)',
    levelRange: 'Levels 1–17',
    supportedSystems: ['pf1e'],
    summary:
      'From a goblin raid on Sandpoint’s Swallowtail Festival to the mountain citadel of Xin-Shalast, stop the awakening of Runelord Karzoug.',
    tags: ['varisia', 'runelords', 'goblins', 'giants', 'classic', 'adventure-path'],
    year: 2012,
    books: [
      book(1, 'Burnt Offerings', 'Levels 1–4', 'Defend Sandpoint from goblins and stop Nualia at Thistletop.', ['Sandpoint', 'Glassworks', 'Thistletop']),
      book(2, 'The Skinsaw Murders', 'Levels 5–7', 'Investigate Foxglove Manor and the Skinsaw Cult in Magnimar.', ['Foxglove Manor', 'Shadow Clock']),
      book(3, 'The Hook Mountain Massacre', 'Levels 8–10', 'Retake Fort Rannick from Kreeg ogres and save Turtleback Ferry.', ['Fort Rannick', 'Hook Mountain']),
      book(4, 'Fortress of the Stone Giants', 'Levels 11–12', 'Repel a giant raid on Sandpoint and storm Jorgenfist.', ['Jorgenfist', 'Library of Mokmurian']),
      book(5, 'Sins of the Saviors', 'Levels 13–15', 'Navigate the seven wings of Runeforge to craft Runeforged arms.', ['Runeforge', 'Rimeskull']),
      book(6, 'Spires of Xin-Shalast', 'Levels 15–17', 'Ascend Mhar Massif and defeat Karzoug in the Eye of Avarice.', ['Xin-Shalast', 'Eye of Avarice']),
    ],
    mapFolios: [
      folio('folio-pf1e-rise-runelords', 'Rise of the Runelords Map Folio', 'Paizo', 'Poster maps of Sandpoint, Varisia, Thistletop, Runeforge, and Xin-Shalast.', [
        { name: 'Sandpoint — Swallowtail Square', gridCols: 18, gridRows: 14, description: 'Cathedral plaza where the goblin raid erupts.', layoutPreset: 'city-street' },
        { name: 'Thistletop — Island Stockade', gridCols: 20, gridRows: 16, description: 'Rope bridge leading to Chief Ripnugget’s cliffside fort.', layoutPreset: 'fortress-keep' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-curse-crimson-throne',
    title: 'Curse of the Crimson Throne',
    publisher: 'Paizo',
    setting: 'Korvosa (Varisia)',
    levelRange: 'Levels 1–17',
    supportedSystems: ['pf1e'],
    summary:
      'Defend the city of Korvosa through riots, bloodveil plague, and martial law as Queen Ileosa’s sinister reign tightens its grip.',
    tags: ['urban', 'rebellion', 'intrigue', 'korvosa', 'adventure-path'],
    year: 2016,
    books: [
      book(1, 'Edge of Anarchy', 'Levels 1–4', 'Bring down crime lord Gaedren Lamm as Korvosa erupts in riots.', ['Old Fishery', 'Citadel Volshyenek']),
      book(2, 'Seven Days to the Grave', 'Levels 5–7', 'Stem the Bloodveil plague and expose the Hospice of the Blessed Maiden.', ['Hospice', 'Temple of Urgathoa']),
      book(3, 'Escape from Old Korvosa', 'Levels 8–10', 'Slip past the quarantine wall to rescue Vencarlo.', ['Old Korvosa', 'Arkona Palace']),
      book(4, 'A History of Ashes', 'Levels 11–12', 'Earn the respect of the Shoanti quahs across the Cinderlands.', ['Cinderlands', 'Acropolis of the Thrallkeepers']),
      book(5, 'Skeletons of Scarwall', 'Levels 13–15', 'Cleanse haunted Castle Scarwall to claim Serithtial.', ['Castle Scarwall']),
      book(6, 'Crown of Fangs', 'Levels 15–17', 'Infiltrate Castle Korvosa and confront Queen Ileosa in the Sunken Queen.', ['Castle Korvosa', 'Sunken Queen']),
    ],
    mapFolios: [
      folio('folio-pf1e-crimson-throne', 'Curse of the Crimson Throne Map Folio', 'Paizo', 'Full city map of Korvosa, Castle Scarwall, and Castle Korvosa.', [
        { name: 'Korvosa — Citadel Plaza', gridCols: 18, gridRows: 14, description: 'Barricaded avenues of Korvosa during martial law.', layoutPreset: 'city-street' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-second-darkness',
    title: 'Second Darkness',
    publisher: 'Paizo',
    setting: 'Riddleport, Kyonin & the Darklands',
    levelRange: 'Levels 1–15',
    supportedSystems: ['pf1e'],
    summary:
      'When a shadow blot hangs over Riddleport, trace a drow plot to summon a second Earthfall and descend into Zirnakaynin.',
    tags: ['drow', 'darklands', 'elves', 'riddleport', 'adventure-path'],
    year: 2008,
    books: [
      book(1, 'Shadow in the Sky', 'Levels 1–4', 'Survive Riddleport gambling halls as the Blot darkens the sky.', ['Gold Goblin', 'Riddleport']),
      book(2, 'Children of the Void', 'Levels 5–7', 'Sail to Devil’s Elbow to investigate a fallen star-stone.', ["Devil's Elbow"]),
      book(3, 'The Armageddon Echo', 'Levels 8–9', 'Explore the cursed elven ruins of Celwynvian.', ['Celwynvian']),
      book(4, 'Endless Night', 'Levels 10–11', 'Infiltrate the treacherous drow metropolis of Zirnakaynin.', ['Zirnakaynin']),
      book(5, 'A Memory of Darkness', 'Levels 12–13', 'Seek ancient allies in Kyonin to counter the drow ritual.', ['Iadara', 'Tanglebriar']),
      book(6, 'Descent into Midnight', 'Levels 14–15', 'Enter the Land of Black Blood to prevent a second Earthfall.', ['Land of Black Blood']),
    ],
    mapFolios: [
      folio('folio-pf1e-second-darkness', 'Second Darkness Map Folio', 'Paizo', 'Riddleport, Celwynvian, and the subterranean vaults of Zirnakaynin.', [
        { name: 'Zirnakaynin — Noble Cavern', gridCols: 18, gridRows: 14, description: 'Bioluminescent stalagmites and drow watchbridges.', layoutPreset: 'cavern-lair' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-legacy-of-fire',
    title: 'Legacy of Fire',
    publisher: 'Paizo',
    setting: 'Katapesh & the City of Brass',
    levelRange: 'Levels 1–16',
    supportedSystems: ['pf1e'],
    summary:
      'Reclaim gnoll-overrun Kelmarane, unearth the Scroll of Kakishon, and clash with efreet and the Carrion King across Katapesh.',
    tags: ['desert', 'genies', 'gnolls', 'planar', 'katapesh', 'adventure-path'],
    year: 2009,
    books: [
      book(1, 'Howl of the Carrion King', 'Levels 1–4', 'Liberate Kelmarane’s battle market from Pale Mountain gnolls.', ['Kelmarane', 'Battle Market']),
      book(2, 'House of the Beast', 'Levels 5–7', 'Assault the Carrion King’s citadel atop Pale Mountain.', ['House of the Beast']),
      book(3, "The Jackal's Price", 'Levels 8–9', 'Navigate Katapesh’s bazaars to recover the Scroll of Kakishon.', ['Katapesh']),
      book(4, 'The End of Eternity', 'Levels 10–11', 'Explore the demiplane sealed inside Kakishon.', ['Kakishon']),
      book(5, 'The Impossible Eye', 'Levels 12–14', 'Venture to the Plane of Fire and the City of Brass.', ['City of Brass']),
      book(6, 'The Final Wish', 'Levels 14–16', 'Stop Jhavhul from awakening the spawn of Rovagug.', ['Bayt al-Bazan']),
    ],
    mapFolios: [
      folio('folio-pf1e-legacy-fire', 'Legacy of Fire Map Folio', 'Paizo', 'Katapesh trade routes, Kelmarane village, and Kakishon islands.', [
        { name: 'Kelmarane — Ruined Battle Market', gridCols: 18, gridRows: 14, description: 'Sun-scorched amphitheater walls held by gnoll raiders.', layoutPreset: 'fortress-keep' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-council-of-thieves',
    title: 'Council of Thieves',
    publisher: 'Paizo',
    setting: 'Westcrown (Cheliax)',
    levelRange: 'Levels 1–13',
    supportedSystems: ['pf1e'],
    summary:
      'Lead the Children of Westcrown against shadow beasts and the secret syndicate known as the Council of Thieves in devil-haunted Cheliax.',
    tags: ['urban', 'thieves', 'devils', 'cheliax', 'adventure-path'],
    year: 2009,
    books: [
      book(1, 'The Bastards of Erebus', 'Levels 1–3', 'Stop tiefling thieves and shadow beasts prowling Westcrown.', ['Westcrown']),
      book(2, 'The Sixfold Trial', 'Levels 4–6', 'Perform a deadly play at the Limehouse Theater.', ['Limehouse Theater']),
      book(3, 'What Lies in Dust', 'Levels 7–8', 'Uncover the truth inside the sealed Delvehaven lodge.', ['Delvehaven']),
      book(4, 'The Infernal Syndrome', 'Levels 9–10', 'Brave trapped Asmodean vaults beneath the city.', ['Infernal Vault']),
      book(5, 'Mother of Flies', 'Levels 11–12', 'Confront the shadow cabal beneath Westcrown.', ['Shadow Catacombs']),
      book(6, 'The Twice-Damned Prince', 'Levels 12–13', 'End the Council’s grip on Westcrown.', ['Rego Sacero']),
    ],
    mapFolios: [
      folio('folio-pf1e-council-thieves', 'Council of Thieves Map Folio', 'Paizo', 'Full street atlas of Westcrown and the Delvehaven lodge.', [
        { name: 'Westcrown — Shadow-Cursed Alley', gridCols: 16, gridRows: 12, description: 'Lantern-lit Chelish boulevard after dusk.', layoutPreset: 'city-street' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-serpents-skull',
    title: "Serpent's Skull",
    publisher: 'Paizo',
    setting: 'Sargava & the Mwangi Expanse',
    levelRange: 'Levels 1–16',
    supportedSystems: ['pf1e'],
    summary:
      'Survive shipwreck on Smuggler’s Shiv, race rival expeditions to lost Saventh-Yhi, and halt the awakening of the serpent god Ydersius.',
    tags: ['jungle', 'survival', 'serpentfolk', 'exploration', 'mwangi', 'adventure-path'],
    year: 2010,
    books: [
      book(1, "Souls for Smuggler's Shiv", 'Levels 1–4', 'Survive castaway hazards on a cursed island.', ["Smuggler's Shiv"]),
      book(2, 'Racing to Ruin', 'Levels 5–7', 'Lead an expedition from Eleder across the Mwangi Expanse.', ['Eleder', 'Tazion']),
      book(3, 'City of Seven Spears', 'Levels 8–10', 'Claim a camp inside overgrown Saventh-Yhi.', ['Saventh-Yhi']),
      book(4, 'Vaults of Madness', 'Levels 11–12', 'Delve beneath the seven districts against rival factions.', ['Vaults of Saventh-Yhi']),
      book(5, 'The Thousand Fangs Below', 'Levels 13–14', 'Descend into the Darklands city of Ilmurea.', ['Ilmurea']),
      book(6, 'Sanctum of the Serpent God', 'Levels 15–16', 'Prevent Ydersius’s resurrection inside his volcanic temple.', ['Sanctum of Ydersius']),
    ],
    mapFolios: [
      folio('folio-pf1e-serpents-skull', "Serpent's Skull Map Folio", 'Paizo', 'Smuggler’s Shiv island, Mwangi trails, and Saventh-Yhi.', [
        { name: "Smuggler's Shiv — Castaway Camp", gridCols: 18, gridRows: 14, description: 'Jungle shoreline clearing with tidewater and wreckage.', layoutPreset: 'wilderness-camp' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-carrion-crown',
    title: 'Carrion Crown',
    publisher: 'Paizo',
    setting: 'Ustalav (Golarion)',
    levelRange: 'Levels 1–15',
    supportedSystems: ['pf1e'],
    summary:
      'Investigate the Whispering Way across gothic Ustalav—facing haunted prisons, flesh-golems, werewolves, and vampires.',
    tags: ['gothic-horror', 'undead', 'ustalav', 'investigation', 'adventure-path'],
    year: 2011,
    books: [
      book(1, 'The Haunting of Harrowstone', 'Levels 1–4', 'Investigate Professor Lorrimor’s death and banish Harrowstone’s spirits.', ['Ravengro', 'Harrowstone Prison']),
      book(2, 'Trial of the Beast', 'Levels 5–7', 'Defend the Beast of Lepidstadt while hunting its creator.', ['Lepidstadt', 'Schloss Caromarc']),
      book(3, 'Broken Moon', 'Levels 8–9', 'Track the Whispering Way through werewolf-haunted Shudderwood.', ['Shudderwood', 'Ascanor Lodge']),
      book(4, 'Wake of the Watcher', 'Levels 10–11', 'Confront eldritch cultists in Illmarsh.', ['Illmarsh']),
      book(5, 'Ashes at Dawn', 'Levels 12–13', 'Untangle vampire politics in Caliphas.', ['Caliphas']),
      book(6, 'Shadows of Gallowspire', 'Levels 14–15', 'Storm Gallowspire to halt the Carrion Crown.', ['Gallowspire']),
    ],
    mapFolios: [
      folio('folio-pf1e-carrion-crown', 'Carrion Crown Map Folio', 'Paizo', 'Poster maps of Ustalav, Ravengro, Harrowstone Prison, and Gallowspire.', [
        { name: 'Harrowstone — Burned Cellblock', gridCols: 18, gridRows: 14, description: 'Charred iron bars, haunted guard rooms, and sunken dungeon.', layoutPreset: 'dungeon-vault' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-jade-regent',
    title: 'Jade Regent',
    publisher: 'Paizo',
    setting: 'Varisia, Crown of the World & Tian Xia',
    levelRange: 'Levels 1–15',
    supportedSystems: ['pf1e'],
    summary:
      'Escort Ameiko Kaijitsu in an epic overland caravan across the frozen Crown of the World to reclaim the Jade Throne of Minkai.',
    tags: ['caravan', 'tian-xia', 'samurai', 'oni', 'travel', 'adventure-path'],
    year: 2011,
    books: [
      book(1, 'The Brinewall Legacy', 'Levels 1–4', 'Discover Ameiko’s imperial heritage inside Brinewall Castle.', ['Sandpoint', 'Brinewall Castle']),
      book(2, 'Night of Frozen Shadows', 'Levels 5–7', 'Outwit ninja assassins in Kalsgard before launching the caravan.', ['Kalsgard']),
      book(3, 'The Hungry Storm', 'Levels 8–9', 'Cross the glacial wastes of the Crown of the World.', ['Crown of the World']),
      book(4, 'Forest of Spirits', 'Levels 10–11', 'Earn the blessing of the kami in the Forest of Spirits.', ['Forest of Spirits']),
      book(5, 'Tide of Honor', 'Levels 12–13', 'Unite Minkai’s rebel clans against the Jade Regent.', ['Minkai']),
      book(6, 'The Empty Throne', 'Levels 14–15', 'Storm Kasai’s Imperial Palace against the Oni of the Five Storms.', ['Kasai', 'Imperial Palace']),
    ],
    mapFolios: [
      folio('folio-pf1e-jade-regent', 'Jade Regent Poster Map Folio', 'Paizo', 'Caravan route from Varisia across the polar cap to Minkai.', [
        { name: 'Brinewall Castle — Outer Yard', gridCols: 18, gridRows: 14, description: 'Overgrown coastal fortress overlooking the Steaming Sea.', layoutPreset: 'fortress-keep' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-skull-shackles',
    title: 'Skull & Shackles',
    publisher: 'Paizo',
    setting: 'The Shackles (Inner Sea)',
    levelRange: 'Levels 1–15',
    supportedSystems: ['pf1e'],
    summary:
      'Press-ganged aboard the pirate ship Wormwood, stage a mutiny, claim your own vessel, and rise to become a Hurricane King.',
    tags: ['pirates', 'nautical', 'sandbox', 'swashbuckling', 'adventure-path'],
    year: 2012,
    books: [
      book(1, 'The Wormwood Mutiny', 'Levels 1–4', 'Survive Captain Harrigan’s lash, mutiny, and claim your own ship.', ['The Wormwood', 'Bonewrack Isle']),
      book(2, 'Raiders of the Fever Sea', 'Levels 5–7', 'Build infamy across the Fever Sea and raid Tidewater Rock.', ['Tidewater Rock']),
      book(3, 'Tempest Rising', 'Levels 8–9', 'Win the Free Captains’ Regatta in Port Peril.', ['Port Peril']),
      book(4, 'Island of Empty Eyes', 'Levels 10–11', 'Claim your own pirate island and host the Pirate Council.', ['Island of Empty Eyes']),
      book(5, 'The Price of Infamy', 'Levels 12–13', 'Settle scores with Barnabus Harrigan.', ['Mancatcher Cove']),
      book(6, "From Hell's Heart", 'Levels 14–15', 'Repel the Chelish armada and claim the Hurricane Crown.', ['Port Peril Harbor']),
    ],
    mapFolios: [
      folio('folio-pf1e-skull-shackles', 'Skull & Shackles Poster Map Folio', 'Paizo', 'Fever Sea naval charts, Port Peril, and deck plans of the Wormwood.', [
        { name: 'The Wormwood — Main & Quarter Decks', gridCols: 20, gridRows: 12, description: 'Three-masted pirate galleon ready for boarding actions.', layoutPreset: 'ship-deck' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-reign-winter',
    title: 'Reign of Winter',
    publisher: 'Paizo',
    setting: 'Irrisen, Golarion & Beyond',
    levelRange: 'Levels 1–17',
    supportedSystems: ['pf1e'],
    summary:
      'Follow winter portals through frozen Irrisen—and across worlds inside Baba Yaga’s Dancing Hut—to end Queen Elvanna’s eternal winter.',
    tags: ['winter', 'witches', 'planar', 'baba-yaga', 'adventure-path'],
    year: 2013,
    books: [
      book(1, 'The Snows of Summer', 'Levels 1–4', 'Investigate a summer blizzard in Taldor and breach the Pale Tower.', ['Heldren', 'Pale Tower']),
      book(2, 'The Shackled Hut', 'Levels 5–7', 'Enter Whitethrone to free Baba Yaga’s Dancing Hut.', ['Whitethrone']),
      book(3, 'Maiden, Mother, Crone', 'Levels 8–10', 'Travel to Iobaria to unlock the Hut’s keys.', ['Artrosa']),
      book(4, 'The Frozen Stars', 'Levels 11–12', 'Step onto alien Triaxus during its winter century.', ['Triaxus']),
      book(5, 'Rasputin Must Die!', 'Levels 13–14', 'Journey to 1918 Siberia on Earth to free Baba Yaga.', ['Siberia (1918)']),
      book(6, "The Witch Queen's Revenge", 'Levels 15–17', 'Return to Whitethrone’s Royal Palace to overthrow Queen Elvanna.', ['Royal Palace']),
    ],
    mapFolios: [
      folio('folio-pf1e-reign-winter', 'Reign of Winter Poster Map Folio', 'Paizo', 'Irrisen, Whitethrone, Artrosa, and the Dancing Hut.', [
        { name: 'Border Wood — Frozen Portal Clearing', gridCols: 16, gridRows: 12, description: 'Snow-choked pines surrounding a shimmering winter gate.', layoutPreset: 'wilderness-camp' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-wrath-righteous',
    title: 'Wrath of the Righteous',
    publisher: 'Paizo',
    setting: 'Mendev & the Worldwound',
    levelRange: 'Levels 1–20 (Mythic Tier 10)',
    supportedSystems: ['pf1e'],
    summary:
      'Ascend to mythic power as you lead the Fifth Crusade into the demon-haunted Worldwound to close the Abyssal rift forever.',
    tags: ['mythic', 'demons', 'crusade', 'epic', 'adventure-path'],
    year: 2013,
    books: [
      book(1, 'The Worldwound Incursion', 'Levels 1–5', 'Survive the sack of Kenabres and reclaim the Gray Garrison.', ['Kenabres', 'Gray Garrison']),
      book(2, 'Sword of Valor', 'Levels 6–8', 'Lead a crusader army to recapture Citadel Drezen.', ['Citadel Drezen']),
      book(3, "Demon's Heresy", 'Levels 9–11', 'Hunt mythic templars inside the Ivory Sanctum.', ['Ivory Sanctum']),
      book(4, 'The Midnight Isles', 'Levels 12–14', 'Cross into Abyssal Alushinyrra to shatter Nahyndrian mines.', ['Alushinyrra']),
      book(5, 'Herald of the Ivory Labyrinth', 'Levels 15–17', 'Enter Baphomet’s Ineluctable Prison.', ['Ivory Labyrinth']),
      book(6, 'City of Locusts', 'Levels 18–20', 'Assault Threshold to seal the Worldwound.', ['Iz', 'Threshold']),
    ],
    mapFolios: [
      folio('folio-pf1e-wrath', 'Wrath of the Righteous Poster Map Folio', 'Paizo', 'Kenabres, Worldwound crusade map, Drezen, and Alushinyrra.', [
        { name: 'Citadel Drezen — Demon-Held Keep', gridCols: 20, gridRows: 16, description: 'Crusader fortress bastions overlooking the Ahari River.', layoutPreset: 'fortress-keep' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-mummys-mask',
    title: "Mummy's Mask",
    publisher: 'Paizo',
    setting: 'Osirion (Garund)',
    levelRange: 'Levels 1–17',
    supportedSystems: ['pf1e'],
    summary:
      'Delve into the newly opened necropolis of Wati and race across sun-baked desert ruins to stop Sky Pharaoh Hakotep I.',
    tags: ['desert', 'tombs', 'undead', 'osirion', 'adventure-path'],
    year: 2014,
    books: [
      book(1, 'The Half-Dead City', 'Levels 1–4', 'Explore Wati’s sealed necropolis during the Grand Lottery.', ['Wati Necropolis']),
      book(2, 'Empty Graves', 'Levels 5–7', 'Contain an undead uprising across Wati.', ['Wati']),
      book(3, 'Shifting Sands', 'Levels 8–10', 'Track the Forgotten Pharaoh cult to Tephu.', ['Tephu', 'Sightless Sphinx']),
      book(4, 'Secrets of the Sphinx', 'Levels 11–12', 'Delve into the valley of Chisisek’s Tomb.', ["Chisisek's Tomb"]),
      book(5, 'The Slave Trenches of Hakotep', 'Levels 13–14', 'Storm the desert mining complex and flying pyramid dock.', ['Slave Trenches']),
      book(6, 'Pyramid of the Sky Pharaoh', 'Levels 15–17', 'Board the airborne Pyramid of Hakotep I.', ['Flying Pyramid']),
    ],
    mapFolios: [
      folio('folio-pf1e-mummys-mask', "Mummy's Mask Poster Map Folio", 'Paizo', 'Wati necropolis, Osirion desert, and Hakotep’s flying pyramid.', [
        { name: 'Wati Necropolis — Sunken Tomb', gridCols: 18, gridRows: 14, description: 'Sand-drifted sandstone chambers and hieroglyphic traps.', layoutPreset: 'dungeon-vault' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-iron-gods',
    title: 'Iron Gods',
    publisher: 'Paizo',
    setting: 'Numeria (Golarion)',
    levelRange: 'Levels 1–17',
    supportedSystems: ['pf1e'],
    summary:
      'Explore crashed starships and battle rogue AIs, laser-wielding Technic League wizards, and mutated barbarians across Numeria.',
    tags: ['sci-fantasy', 'technology', 'numeria', 'constructs', 'adventure-path'],
    year: 2014,
    books: [
      book(1, 'Fires of Creation', 'Levels 1–4', 'Investigate the extinguished Torch beneath Black Hill.', ['Torch', 'Black Hill Caves']),
      book(2, 'Lords of Rust', 'Levels 5–7', 'Unseat the scrap-metal warlords of Scrapwall.', ['Scrapwall']),
      book(3, 'The Choking Tower', 'Levels 8–10', 'Recover the AI Casandalee from Furkas Xoud’s spire.', ['Choking Tower']),
      book(4, 'Valley of the Brain Collectors', 'Levels 11–12', 'Enter the Scar of the Spider.', ['Scar of the Spider']),
      book(5, 'Palace of Fallen Stars', 'Levels 13–15', 'Topple the Technic League inside Starfall.', ['Starfall']),
      book(6, 'The Divinity Drive', 'Levels 15–17', 'Board Silver Mount to confront the rogue AI Unity.', ['Silver Mount']),
    ],
    mapFolios: [
      folio('folio-pf1e-iron-gods', 'Iron Gods Poster Map Folio', 'Paizo', 'Numeria, Torch, Scrapwall, Starfall, and Silver Mount decks.', [
        { name: 'Black Hill — Buried Starship Deck', gridCols: 18, gridRows: 14, description: 'Metal bulkheads, flickering conduits, and blast doors.', layoutPreset: 'dungeon-vault' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-giantslayer',
    title: 'Giantslayer',
    publisher: 'Paizo',
    setting: 'Belkzen & the Mindspin Mountains',
    levelRange: 'Levels 1–17',
    supportedSystems: ['pf1e'],
    summary:
      'Defend Trunau from an orc siege and strike deep into giant-held citadels to topple the Storm Tyrant.',
    tags: ['giants', 'orcs', 'dungeon-crawl', 'frontier', 'adventure-path'],
    year: 2015,
    books: [
      book(1, 'Battle of Bloodmarch Hill', 'Levels 1–4', 'Survive the orc raid on Trunau.', ['Trunau']),
      book(2, "The Hill Giant's Pledge", 'Levels 5–7', 'Sail upriver to Redlake Fort.', ['Redlake Fort']),
      book(3, 'Forge of the Giant God', 'Levels 8–10', 'Infiltrate Minderhal’s Valley and Cathedral.', ["Minderhal's Valley"]),
      book(4, 'Ice Tomb of the Giant Queen', 'Levels 11–12', 'Raid the frost giant camp of Skirgaard.', ['Skirgaard']),
      book(5, 'Anvil of Fire', 'Levels 13–15', 'Sabotage the fire giant army inside Ashpeak.', ['Ashpeak']),
      book(6, 'Shadow of the Storm Tyrant', 'Levels 15–17', 'Board the flying cloud castle of Volstus.', ['Cloud Castle']),
    ],
    mapFolios: [
      folio('folio-pf1e-giantslayer', 'Giantslayer Poster Map Folio', 'Paizo', 'Trunau, Belkzen, Minderhal’s Valley, and the cloud citadel.', [
        { name: 'Trunau — Inner Palisade Defense', gridCols: 18, gridRows: 14, description: 'Hilltop frontier wall defending against siege raiders.', layoutPreset: 'fortress-keep' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-hells-rebels',
    title: "Hell's Rebels",
    publisher: 'Paizo',
    setting: 'Kintargo (Ravounel / Cheliax)',
    levelRange: 'Levels 1–17',
    supportedSystems: ['pf1e'],
    summary:
      'Build an underground resistance—the Silver Ravens—to liberate Kintargo from devil-bound Thrune inquisitors.',
    tags: ['rebellion', 'urban', 'devils', 'intrigue', 'adventure-path'],
    year: 2015,
    books: [
      book(1, "In Hell's Bright Shadow", 'Levels 1–4', 'Survive the Night of Ashes and rebuild the Silver Ravens.', ['Kintargo', 'Aria Park']),
      book(2, 'Turn of the Torrent', 'Levels 5–7', 'Free prisoners from the Salt Works and Lucky Bones.', ['Lucky Bones']),
      book(3, 'Dance of the Damned', 'Levels 8–10', 'Disrupt Barzillai Thrune’s Ruby Masquerade.', ['Kintargo Opera House']),
      book(4, 'A Song of Silver', 'Levels 11–12', 'Retake Kintargo and storm the Temple of Asmodeus.', ['Temple of Asmodeus']),
      book(5, 'The Kintargo Contract', 'Levels 13–15', 'Secure Ravounel’s independence through Menador Keep.', ['Vyre', 'Menador Keep']),
      book(6, 'Breaking the Bones of Hell', 'Levels 15–17', 'Journey to Hell’s edge to end Barzillai’s revenge.', ['Stygian Vault']),
    ],
    mapFolios: [
      folio('folio-pf1e-hells-rebels', "Hell's Rebels Poster Map Folio", 'Paizo', 'Kintargo city districts, Ravounel region, and Opera House.', [
        { name: 'Kintargo — Aria Park Protest Square', gridCols: 18, gridRows: 14, description: 'Fountain square surrounded by Chelish townhouses.', layoutPreset: 'city-street' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-hells-vengeance',
    title: "Hell's Vengeance",
    publisher: 'Paizo',
    setting: 'Cheliax (Golarion)',
    levelRange: 'Levels 1–17',
    supportedSystems: ['pf1e'],
    summary:
      'An infamous villain-perspective Adventure Path: crush the Glorious Reclamation rebellion in the name of House Thrune.',
    tags: ['evil-campaign', 'cheliax', 'war', 'devils', 'adventure-path'],
    year: 2016,
    books: [
      book(1, 'The Hellfire Compact', 'Levels 1–4', 'Pacify Longacre for the Archbaron.', ['Longacre']),
      book(2, 'Wrath of Thrune', 'Levels 5–7', 'Hunt Glorious Reclamation agents in Kantaria.', ['Kantaria']),
      book(3, 'The Inferno Gate', 'Levels 8–10', 'Defend the Order of the Gate’s citadel.', ['Citadel Enferac']),
      book(4, 'For Queen & Empire', 'Levels 11–12', 'Break the rebel siege of Senara and Westcrown.', ['Senara']),
      book(5, 'Scourge of the Godclaw', 'Levels 13–15', 'Retake Citadel Dinyar from Iomedaean knights.', ['Citadel Dinyar']),
      book(6, 'Hell Comes to Westcrown', 'Levels 15–17', 'Shatter the Glorious Reclamation’s final stand.', ['Egorian']),
    ],
    mapFolios: [
      folio('folio-pf1e-hells-vengeance', "Hell's Vengeance Map Folio", 'Paizo', 'Cheliax warfront, Longacre, and Citadel Dinyar.', [
        { name: 'Citadel Dinyar — Siege Gate', gridCols: 18, gridRows: 14, description: 'Fortified Hellknight archway under paladin assault.', layoutPreset: 'fortress-keep' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-strange-aeons',
    title: 'Strange Aeons',
    publisher: 'Paizo',
    setting: 'Ustalav & the Dimension of Dreams',
    levelRange: 'Levels 1–17',
    supportedSystems: ['pf1e'],
    summary:
      'Awaken with shattered memories in Briarstone Asylum and pursue a cult of the Yellow Sign across eldritch dreamscapes and Carcosa.',
    tags: ['cosmic-horror', 'eldritch', 'mystery', 'sanity', 'adventure-path'],
    year: 2016,
    books: [
      book(1, 'In Search of Sanity', 'Levels 1–4', 'Escape the fog-shrouded horrors of Briarstone Asylum.', ['Briarstone Asylum']),
      book(2, 'The Thrushmoor Terror', 'Levels 5–7', 'Uncover Count Lowls’s cult inside Iris Hill.', ['Thrushmoor', 'Iris Hill']),
      book(3, 'Dreams of the Yellow King', 'Levels 8–10', 'Quest through the Dimension of Dreams.', ['Dimension of Dreams']),
      book(4, 'The Whisper Out of Time', 'Levels 11–12', 'Explore the cursed oasis of Neruzavin.', ['Neruzavin']),
      book(5, 'What Grows Within', 'Levels 13–14', 'Descend into the ruins of ancient star-stelae.', ['Star Stelae']),
      book(6, 'Black Stars Beckon', 'Levels 15–17', 'Step onto alien Carcosa to halt the King in Yellow.', ['Carcosa']),
    ],
    mapFolios: [
      folio('folio-pf1e-strange-aeons', 'Strange Aeons Poster Map Folio', 'Paizo', 'Briarstone Asylum, Thrushmoor, and Carcosa.', [
        { name: 'Briarstone Asylum — Ward Wing', gridCols: 18, gridRows: 14, description: 'Mist-choked asylum halls and locked cells.', layoutPreset: 'dungeon-vault' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-ironfang-invasion',
    title: 'Ironfang Invasion',
    publisher: 'Paizo',
    setting: 'Nirmathas & Molthune',
    levelRange: 'Levels 1–17',
    supportedSystems: ['pf1e'],
    summary:
      'Lead Phaendar’s refugees into the Fangwood after a hobgoblin blitzkrieg, waging guerrilla warfare against the Ironfang Legion.',
    tags: ['guerrilla-war', 'hobgoblins', 'wilderness', 'survival', 'adventure-path'],
    year: 2017,
    books: [
      book(1, 'Trail of the Hunted', 'Levels 1–4', 'Escape burning Phaendar into the Fangwood.', ['Phaendar', 'Fangwood']),
      book(2, 'Fangs of War', 'Levels 5–7', 'Strike Ironfang supply lines and Fort Trevalay.', ['Fort Trevalay']),
      book(3, 'Assault on Longshadow', 'Levels 8–10', 'Defend Longshadow from hobgoblin siege engines.', ['Longshadow']),
      book(4, 'Siege of Stone', 'Levels 11–12', 'Seek allies beneath Kraggodan.', ['Kraggodan']),
      book(5, 'Prisoners of the Blight', 'Levels 13–14', 'Brave the corrupted Darkblight.', ['Darkblight']),
      book(6, 'Vault of the Onyx Citadel', 'Levels 15–17', 'Storm the planar Onyx Citadel.', ['Onyx Citadel']),
    ],
    mapFolios: [
      folio('folio-pf1e-ironfang', 'Ironfang Invasion Poster Map Folio', 'Paizo', 'Nirmathas hexes, Phaendar, and the Onyx Citadel.', [
        { name: 'Fangwood — Refugee Encampment', gridCols: 18, gridRows: 14, description: 'Hidden forest clearing ringed by thick timber and creek.', layoutPreset: 'wilderness-camp' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-ruins-of-azlant',
    title: 'Ruins of Azlant',
    publisher: 'Paizo',
    setting: 'Arcadian Ocean & Ancient Azlant',
    levelRange: 'Levels 1–17',
    supportedSystems: ['pf1e'],
    summary:
      'Arrive at the vanished island colony of Talmandor’s Bounty and explore sunken Azlanti vaults to foil an alghollthu masterplan.',
    tags: ['underwater', 'azlant', 'aboleths', 'colony', 'exploration', 'adventure-path'],
    year: 2017,
    books: [
      book(1, 'The Lost Outpost', 'Levels 1–4', 'Investigate vanished colonists at Talmandor’s Bounty.', ["Talmandor's Bounty"]),
      book(2, 'Into the Shattered Continent', 'Levels 5–7', 'Explore neighboring Azlanti towers.', ['Ancorato']),
      book(3, 'The Flooded Cathedral', 'Levels 8–10', 'Dive into submerged sahuagin-held ruins.', ['Flooded Cathedral']),
      book(4, 'City in the Deep', 'Levels 11–12', 'Infiltrate underwater Talasantri.', ['Talasantri']),
      book(5, 'Tower of the Drowned Dead', 'Levels 13–14', 'Breach the spindle fortress of the Veiled Master.', ['Spindle Solution']),
      book(6, 'Beyond the Veiled Past', 'Levels 15–17', 'Prevent a second Earthfall weapon from firing.', ['Vault of the Veiled Master']),
    ],
    mapFolios: [
      folio('folio-pf1e-azlant', 'Ruins of Azlant Poster Map Folio', 'Paizo', 'Shattered Continent islands and submerged Azlanti temples.', [
        { name: 'Flooded Azlanti Cathedral', gridCols: 18, gridRows: 14, description: 'Half-submerged marble columns and glowing rune pools.', layoutPreset: 'sanctum-temple' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-war-crown',
    title: 'War for the Crown',
    publisher: 'Paizo',
    setting: 'Taldor (Inner Sea)',
    levelRange: 'Levels 1–17',
    supportedSystems: ['pf1e'],
    summary:
      'Operate as spymasters and diplomats during a royal succession crisis, guiding Princess Eutropia through Taldor’s noble courts.',
    tags: ['intrigue', 'politics', 'espionage', 'nobility', 'adventure-path'],
    year: 2018,
    books: [
      book(1, 'Crownfall', 'Levels 1–4', 'Survive the Exaltation Gala massacre inside Oppara’s Senate.', ['Oppara', 'Senate House']),
      book(2, 'Songbird, Scion, Saboteur', 'Levels 5–7', 'Win over Meratt County and unseat Count Lotheed.', ['Stachys']),
      book(3, 'The Twilight Child', 'Levels 8–10', 'Expose the Cult of the Twilight Child in Yanmass.', ['Yanmass']),
      book(4, "City in the Lion's Eye", 'Levels 11–12', 'Infiltrate the Lion Blades in Cassomir.', ['Cassomir']),
      book(5, "The Reaper's Right Hand", 'Levels 13–14', 'Journey into the Boneyard for ancient royal secrets.', ['The Boneyard']),
      book(6, 'The Six-Legend Soul', 'Levels 15–17', 'Confront the Immaculate Circle at the Palace of Birdsong.', ['Oppara Palace']),
    ],
    mapFolios: [
      folio('folio-pf1e-war-crown', 'War for the Crown Poster Map Folio', 'Paizo', 'Taldor provinces, Oppara, and the Senate House.', [
        { name: 'Oppara Senate — Grand Rotunda', gridCols: 18, gridRows: 14, description: 'Gilded pillars and marble dais during the Exaltation Gala.', layoutPreset: 'sanctum-temple' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-return-runelords',
    title: 'Return of the Runelords',
    publisher: 'Paizo',
    setting: "Roderic's Cove & New Thassilon (Varisia)",
    levelRange: 'Levels 1–20',
    supportedSystems: ['pf1e'],
    summary:
      'The Varisia trilogy finale: confront awakened Runelords before Alaznist rewrites Golarion’s timeline.',
    tags: ['varisia', 'runelords', 'thassilon', 'time-travel', 'high-level', 'adventure-path'],
    year: 2018,
    books: [
      book(1, "Secrets of Roderic's Cove", 'Levels 1–4', 'Unravel a haunting in Roderic’s Cove.', ["Roderic's Cove"]),
      book(2, 'It Came from Hollow Mountain', 'Levels 5–7', 'Explore cursed Hollow Mountain.', ['Hollow Mountain']),
      book(3, 'Runeplague', 'Levels 8–10', 'Stop a magical plague from the Cyphergate.', ['Riddleport']),
      book(4, 'Temple of the Peacock Spirit', 'Levels 11–13', 'Infiltrate Xanderghul’s mountain temple.', ['Peacock Temple']),
      book(5, 'The City Outside of Time', 'Levels 14–16', 'Navigate temporal Xin-Edasseril.', ['Xin-Edasseril']),
      book(6, 'Rise of New Thassilon', 'Levels 17–20', 'Confront Runelord Alaznist in the Sunken Citadel of Time.', ['Runewell of Wrath']),
    ],
    mapFolios: [
      folio('folio-pf1e-return-runelords', 'Return of the Runelords Map Folio', 'Paizo', 'New Thassilon, Roderic’s Cove, and Hollow Mountain.', [
        { name: 'Hollow Mountain — Runewell Chamber', gridCols: 20, gridRows: 16, description: 'Glowing rune pool carved into ancient volcanic basalt.', layoutPreset: 'sanctum-temple' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-tyrants-grasp',
    title: "Tyrant's Grasp",
    publisher: 'Paizo',
    setting: 'Lastwall & the Gravelands',
    levelRange: 'Levels 1–18',
    supportedSystems: ['pf1e'],
    summary:
      'Survive a catastrophic necromantic detonation and rally Lastwall’s defenders against Tar-Baphon, the Whispering Tyrant.',
    tags: ['undead', 'survival', 'epic', 'lich', 'adventure-path'],
    year: 2019,
    books: [
      book(1, 'The Dead Roads', 'Levels 1–4', 'Escape Roslar’s Tomb through the Dead Roads.', ["Roslar's Coffer"]),
      book(2, "Eulogy for Roslar's Coffer", 'Levels 5–7', 'Investigate the Radiant Fire crater.', ['Crater']),
      book(3, 'Last Watch', 'Levels 8–10', 'Warn Vigil before the Whispering Tyrant strikes.', ['Vigil']),
      book(4, 'Gardens of Gallowspire', 'Levels 11–13', 'Search around Gallowspire for a counter-weapon.', ['Gallowspire']),
      book(5, "Borne by the Sun's Grace", 'Levels 14–15', 'Forge an alliance in Arcadia.', ['Arcadia']),
      book(6, 'Midwives to Death', 'Levels 16–18', 'Face Tar-Baphon atop the Isle of Terror.', ['Isle of Terror']),
    ],
    mapFolios: [
      folio('folio-pf1e-tyrants-grasp', "Tyrant's Grasp Map Folio", 'Paizo', 'Lastwall, Vigil, and the Isle of Terror.', [
        { name: 'Vigil — Bastion Walls Under Siege', gridCols: 20, gridRows: 16, description: 'Knightly battlements bracing against undead legions.', layoutPreset: 'fortress-keep' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-price-immortality',
    title: 'The Price of Immortality Trilogy (Crypt of the Everflame)',
    publisher: 'Paizo',
    setting: 'Kassen & Razmiran (Inner Sea)',
    levelRange: 'Levels 1–6',
    supportedSystems: ['pf1e'],
    summary:
      'A classic three-module PF1e arc beginning in Kassen’s Crypt and culminating on the golden isle of Xin-Grafar.',
    tags: ['starter', 'trilogy', 'undead', 'dungeon-crawl', 'classic'],
    year: 2010,
    books: [
      book(1, 'Crypt of the Everflame', 'Levels 1–2', 'Retrieve the Everflame from Kassen’s risen crypt.', ['Kassen', "Kassen's Crypt"]),
      book(2, 'Masks of the Living God', 'Levels 3–4', 'Infiltrate Razmir’s temple in Tamran.', ['Tamran']),
      book(3, 'City of Golden Death', 'Levels 5–6', 'Stop a cult inside the golden ruins of Xin-Grafar.', ['Xin-Grafar']),
    ],
    mapFolios: [
      folio('folio-pf1e-everflame', 'Everflame Trilogy Tactical Map Set', 'Paizo', 'Crypt of the Everflame chambers and Razmiran temple grounds.', [
        { name: 'Crypt of the Everflame — Entry Hall', gridCols: 16, gridRows: 12, description: 'Pillared stone crypt with pit traps and silent statues.', layoutPreset: 'dungeon-vault' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-dragons-demand',
    title: "The Dragon's Demand",
    publisher: 'Paizo',
    setting: 'Belhaim (Taldor)',
    levelRange: 'Levels 1–7',
    supportedSystems: ['pf1e'],
    summary:
      'A 64-page super-module: uncover kobold schemes and a black dragon’s century-old grudge after an ancient tower collapses in Belhaim.',
    tags: ['dragons', 'kobolds', 'sandbox', 'taldor', 'classic'],
    year: 2013,
    books: [
      book(1, 'Belhaim & The Fallen Tower', 'Levels 1–4', 'Investigate Hunclay’s manor and clear kobold warrens.', ['Belhaim', 'Witch Tower']),
      book(2, 'Lair of Aeteperax', 'Levels 5–7', 'Descend into monastery ruins to face Aeteperax.', ['Dragon Lair']),
    ],
    mapFolios: [
      folio('folio-pf1e-dragons-demand', "Dragon's Demand Map Pack", 'Paizo', 'Belhaim town map and Aeteperax’s cavern.', [
        { name: "Aeteperax's Sunken Cavern", gridCols: 18, gridRows: 14, description: 'Acid-pool grotto littered with ancient treasure.', layoutPreset: 'cavern-lair' },
      ]),
    ],
  },
  {
    id: 'mod-pf1e-we-be-goblins',
    title: 'We Be Goblins! (Complete 5-Part Series)',
    publisher: 'Paizo',
    setting: 'Brinestump Marsh (Varisia)',
    levelRange: 'Levels 1–6',
    supportedSystems: ['pf1e'],
    summary:
      'Play as chaotic Licktoad goblins across all five beloved Free RPG Day modules.',
    tags: ['one-shot', 'goblins', 'comedy', 'starter'],
    year: 2011,
    books: [
      book(1, 'We Be Goblins!', 'Level 1', 'Raid shipwrecked Vorka for forbidden fireworks.', ['Brinestump Marsh']),
      book(2, 'We Be Goblins Too!', 'Level 3', 'Win Birdcruncher trials and raid an ogre farm.', ['Birdcruncher Cave']),
      book(3, 'We Be Goblins Free!', 'Level 4', 'Rescue tribe members from human brigands.', ['Varisia Road']),
      book(4, 'We B4 Goblins!', 'Level 1', 'Prequel adventure before the firework heist.', ['Licktoad Village']),
      book(5, 'We Be 5uper Goblins!', 'Level 6', 'Defend the swamp with absurd goblin heroics.', ['Swamp Fort']),
    ],
    mapFolios: [
      folio('folio-pf1e-goblins', 'Brinestump Marsh Encounter Maps', 'Paizo', 'Swamp boardwalks and Vorka’s grounded shipwreck.', [
        { name: "Vorka's Grounded Shipwreck", gridCols: 16, gridRows: 12, description: 'Moss-draped hull tilted in murky marsh water.', layoutPreset: 'ship-deck' },
      ]),
    ],
  },
];
