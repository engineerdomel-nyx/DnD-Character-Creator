import React from 'react';

export interface SourcebookCoverTile {
  id: string;
  title: string;
  edition: string;
  src: string;
  fallbackGradient: string;
}

export const SOURCEBOOK_COVERS: SourcebookCoverTile[] = [
  {
    id: 'phb-5e',
    title: "Player's Handbook (5e 2014)",
    edition: 'D&D 5e',
    src: '/images/cover_phb_classic_1795854972289.jpg',
    fallbackGradient: 'from-[#3B160D] via-[#242129] to-[#111014]',
  },
  {
    id: 'phb-55e',
    title: "Player's Handbook (5.5e 2024)",
    edition: 'D&D 5.5e',
    src: '/images/cover_phb_revised_1795854973718.jpg',
    fallbackGradient: 'from-[#2A1742] via-[#242129] to-[#111014]',
  },
  {
    id: 'pf1e-core',
    title: 'Pathfinder 1e Core Rulebook',
    edition: 'PF1e',
    src: '/images/cover_pf1e_core_1795854976038.jpg',
    fallbackGradient: 'from-[#3B2610] via-[#242129] to-[#111014]',
  },
  {
    id: 'pf2e-core',
    title: 'Pathfinder 2e Player Core',
    edition: 'PF2e',
    src: '/images/cover_pf2e_remaster_1795854978399.jpg',
    fallbackGradient: 'from-[#2D1847] via-[#242129] to-[#111014]',
  },
  {
    id: 'arcane-expansions',
    title: 'Arcane & Rules Expansions',
    edition: '5e / PF',
    src: '/images/cover_arcane_tome_1795854974918.jpg',
    fallbackGradient: 'from-[#24143B] via-[#242129] to-[#111014]',
  },
  {
    id: 'bestiary-monsters',
    title: 'Monster Manual & Bestiary',
    edition: 'Core Bestiary',
    src: '/images/cover_bestiary_monsters_1795854976145.jpg',
    fallbackGradient: 'from-[#341812] via-[#242129] to-[#111014]',
  },
];

// Three shifted rows (18 tiles) so no identical sourcebook cover stacks directly above itself
const MOSAIC_TILES: (SourcebookCoverTile & { tileKey: string; rowIndex: number; colIndex: number })[] =
  [0, 2, 4].flatMap((rowOffset, rowIndex) =>
    Array.from({ length: 6 }, (_, colIndex) => {
      const cover = SOURCEBOOK_COVERS[(colIndex + rowOffset) % SOURCEBOOK_COVERS.length];
      return {
        ...cover,
        tileKey: `${cover.id}-r${rowIndex}-c${colIndex}`,
        rowIndex,
        colIndex,
      };
    })
  );

/**
 * Full-viewport fixed sourcebook cover collage backdrop.
 * Renders the tabletop RPG rulebook covers across all 4 editions behind solid Iron Ash UI blocks,
 * with a calibrated near-black Obsidian scrim (#111014) to preserve WCAG AA readability everywhere.
 */
export const SourcebookBackground: React.FC = () => {
  return (
    <div
      data-testid="sourcebook-background"
      aria-hidden="true"
      className="no-print fixed inset-0 -z-10 pointer-events-none overflow-hidden select-none bg-[#111014]"
    >
      {/* Staggered Sourcebook Hardcover Wall */}
      <div className="absolute -inset-x-4 -top-6 -bottom-10 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 p-3 sm:p-4 opacity-90">
        {MOSAIC_TILES.map((tile, idx) => (
          <div
            key={tile.tileKey}
            className={`relative aspect-[3/4] rounded-md overflow-hidden border border-[#D99A32]/25 shadow-2xl bg-gradient-to-br ${
              tile.fallbackGradient
            } ${idx % 2 === 1 ? 'translate-y-4 sm:translate-y-7' : ''}`}
          >
            <img
              src={tile.src}
              alt=""
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-center saturate-[0.82] brightness-[0.76]"
            />
            {/* Subtle gilded spine highlight on left edge of each hardcover */}
            <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-r from-black/55 to-transparent" />
          </div>
        ))}
      </div>

      {/* Calibrated Near-Black Obsidian Scrim + Atmospheric Arcane Violet & Forge Ember Aura */}
      <div className="absolute inset-0 bg-[#111014]/68" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_68%_46%_at_50%_-6%,rgba(232,91,36,0.22),transparent_72%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_62%_at_0%_48%,rgba(106,50,168,0.28),transparent_68%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_62%_at_100%_44%,rgba(106,50,168,0.26),transparent_68%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_56%_36%_at_50%_104%,rgba(217,154,50,0.12),transparent_70%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#111014]/50 via-[#161022]/36 to-[#111014]/88" />
    </div>
  );
};
