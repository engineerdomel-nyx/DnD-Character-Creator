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
    src: '/src/assets/images/cover_phb_classic_1795854972289.jpg',
    fallbackGradient: 'from-[#3B1219] via-[#1C2D4A] to-[#0B111E]',
  },
  {
    id: 'phb-55e',
    title: "Player's Handbook (5.5e 2024)",
    edition: 'D&D 5.5e',
    src: '/src/assets/images/cover_phb_revised_1795854973718.jpg',
    fallbackGradient: 'from-[#162C56] via-[#1C2D4A] to-[#0B111E]',
  },
  {
    id: 'pf1e-core',
    title: 'Pathfinder 1e Core Rulebook',
    edition: 'PF1e',
    src: '/src/assets/images/cover_pf1e_core_1795854976038.jpg',
    fallbackGradient: 'from-[#3B2612] via-[#1C2D4A] to-[#0B111E]',
  },
  {
    id: 'pf2e-core',
    title: 'Pathfinder 2e Player Core',
    edition: 'PF2e',
    src: '/src/assets/images/cover_pf2e_remaster_1795854978399.jpg',
    fallbackGradient: 'from-[#22194A] via-[#1C2D4A] to-[#0B111E]',
  },
  {
    id: 'arcane-expansions',
    title: 'Arcane & Rules Expansions',
    edition: '5e / PF',
    src: '/src/assets/images/cover_arcane_tome_1795854974918.jpg',
    fallbackGradient: 'from-[#10343A] via-[#1C2D4A] to-[#0B111E]',
  },
  {
    id: 'bestiary-monsters',
    title: 'Monster Manual & Bestiary',
    edition: 'Core Bestiary',
    src: '/src/assets/images/cover_bestiary_monsters_1795854976145.jpg',
    fallbackGradient: 'from-[#261822] via-[#1C2D4A] to-[#0B111E]',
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
 * Renders the tabletop RPG rulebook covers across all 4 editions behind solid UI blocks,
 * with a calibrated royal-navy scrim to preserve WCAG AA text readability everywhere.
 */
export const SourcebookBackground: React.FC = () => {
  return (
    <div
      data-testid="sourcebook-background"
      aria-hidden="true"
      className="no-print fixed inset-0 -z-10 pointer-events-none overflow-hidden select-none bg-[#0B111E]"
    >
      {/* Staggered Sourcebook Hardcover Wall */}
      <div className="absolute -inset-x-4 -top-6 -bottom-10 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 p-3 sm:p-4 opacity-95">
        {MOSAIC_TILES.map((tile, idx) => (
          <div
            key={tile.tileKey}
            className={`relative aspect-[3/4] rounded-md overflow-hidden border border-[#D4A243]/25 shadow-2xl bg-gradient-to-br ${
              tile.fallbackGradient
            } ${idx % 2 === 1 ? 'translate-y-4 sm:translate-y-7' : ''}`}
          >
            <img
              src={tile.src}
              alt=""
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-center saturate-[0.9] brightness-[0.82]"
            />
            {/* Subtle gilded spine highlight on left edge of each hardcover */}
            <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-r from-black/45 to-transparent" />
          </div>
        ))}
      </div>

      {/* Calibrated Royal-Navy Scrim + Edge Vignette for crisp contrast */}
      <div className="absolute inset-0 bg-[#0B111E]/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B111E]/55 via-[#0B111E]/40 to-[#0B111E]/75" />
    </div>
  );
};
