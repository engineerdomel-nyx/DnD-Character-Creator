import React, { useState } from 'react';

export const MYTHOS_REALM_ART = {
  heroCitadel: '/images/mf_hero_citadel_1796162649837.jpg',
  characterHall: '/images/mf_art_character_hall_1796162650661.jpg',
  dmWarroom: '/images/mf_art_dm_warroom_1796162650785.jpg',
  arcaneArchive: '/images/mf_art_arcane_archive_1796162652728.jpg',
  forgeOptions: '/images/mf_art_forge_options_1796162653086.jpg',
} as const;

export type OrnateTone = 'gold' | 'violet' | 'ember';

interface GildedCornersProps {
  tone?: OrnateTone;
  size?: 'sm' | 'md' | 'lg';
}

const CORNER_COLOR: Record<OrnateTone, string> = {
  gold: '#E8B95C',
  violet: '#B587EC',
  ember: '#FA9466',
};

const CORNER_DIM: Record<'sm' | 'md' | 'lg', number> = {
  sm: 14,
  md: 18,
  lg: 24,
};

const CORNER_POSITIONS: Record<
  'sm' | 'md' | 'lg',
  { tl: string; tr: string; bl: string; br: string }
> = {
  sm: {
    tl: 'top-1.5 left-1.5',
    tr: 'top-1.5 right-1.5 -scale-x-100',
    bl: 'bottom-1.5 left-1.5 -scale-y-100',
    br: 'bottom-1.5 right-1.5 -scale-100',
  },
  md: {
    tl: 'top-2 left-2',
    tr: 'top-2 right-2 -scale-x-100',
    bl: 'bottom-2 left-2 -scale-y-100',
    br: 'bottom-2 right-2 -scale-100',
  },
  lg: {
    tl: 'top-2.5 left-2.5',
    tr: 'top-2.5 right-2.5 -scale-x-100',
    bl: 'bottom-2.5 left-2.5 -scale-y-100',
    br: 'bottom-2.5 right-2.5 -scale-100',
  },
};

/**
 * Precision antique-gold / arcane-violet / ember filigree L-corners with subtle diamond studs.
 * Positioned strictly on the outer frame edges (pointer-events-none) so wording is never obstructed.
 */
export const GildedCorners: React.FC<GildedCornersProps> = ({
  tone = 'gold',
  size = 'md',
}) => {
  const stroke = CORNER_COLOR[tone];
  const dim = CORNER_DIM[size];
  const pos = CORNER_POSITIONS[size];

  const renderCorner = (positionClass: string) => (
    <svg
      aria-hidden="true"
      width={dim}
      height={dim}
      viewBox="0 0 24 24"
      fill="none"
      className={`no-print pointer-events-none absolute z-10 opacity-85 ${positionClass}`}
    >
      <path
        d="M2 20V5C2 3.34 3.34 2 5 2H20"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6 15V6H15"
        stroke={stroke}
        strokeOpacity="0.42"
        strokeWidth="1"
      />
      <polygon points="5,5 8,5 5,8" fill={stroke} fillOpacity="0.8" />
    </svg>
  );

  return (
    <>
      {renderCorner(pos.tl)}
      {renderCorner(pos.tr)}
      {renderCorner(pos.bl)}
      {renderCorner(pos.br)}
    </>
  );
};

/**
 * Delicate etched celestial runic astrolabe ring (inspired by the MythosForge crest sky arc).
 * Pure decorative background vector kept at low opacity so text contrast stays crisp.
 */
export const ArcaneCompassWatermark: React.FC<{
  className?: string;
  tone?: OrnateTone;
}> = ({ className = '', tone = 'gold' }) => {
  const stroke = CORNER_COLOR[tone];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 320"
      fill="none"
      className={`no-print pointer-events-none select-none ${className}`}
    >
      <circle cx="160" cy="160" r="146" stroke={stroke} strokeOpacity="0.24" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="160" cy="160" r="126" stroke={stroke} strokeOpacity="0.32" strokeWidth="1.1" />
      <circle cx="160" cy="160" r="96" stroke={stroke} strokeOpacity="0.18" strokeWidth="0.9" strokeDasharray="2 5" />
      <circle cx="160" cy="160" r="64" stroke={stroke} strokeOpacity="0.22" strokeWidth="1" />
      <polygon
        points="160,18 168,152 302,160 168,168 160,302 152,168 18,160 152,152"
        stroke={stroke}
        strokeOpacity="0.22"
        strokeWidth="0.9"
      />
      <polygon
        points="160,64 256,160 160,256 64,160"
        stroke={stroke}
        strokeOpacity="0.2"
        strokeWidth="0.9"
      />
      <circle cx="160" cy="34" r="3" fill={stroke} fillOpacity="0.45" />
      <circle cx="286" cy="160" r="3" fill={stroke} fillOpacity="0.45" />
      <circle cx="160" cy="286" r="3" fill={stroke} fillOpacity="0.45" />
      <circle cx="34" cy="160" r="3" fill={stroke} fillOpacity="0.45" />
    </svg>
  );
};

interface RealmBannerBackdropProps {
  imageSrc: string;
  tone?: OrnateTone;
  variant?: 'hero' | 'card' | 'header';
  objectPosition?: string;
}

const FALLBACK_GRADIENT: Record<OrnateTone, string> = {
  gold: 'from-[#2A1D12] via-[#1A1622] to-[#111014]',
  violet: 'from-[#25133D] via-[#181422] to-[#111014]',
  ember: 'from-[#33160B] via-[#1C1520] to-[#111014]',
};

const AMBIENT_GLOW: Record<OrnateTone, string> = {
  gold: 'bg-[radial-gradient(ellipse_55%_85%_at_14%_50%,rgba(232,91,36,0.22),transparent_68%),radial-gradient(ellipse_55%_90%_at_92%_20%,rgba(217,154,50,0.24),transparent_65%)]',
  violet: 'bg-[radial-gradient(ellipse_58%_85%_at_86%_35%,rgba(147,91,212,0.3),transparent_68%),radial-gradient(ellipse_48%_80%_at_10%_50%,rgba(217,154,50,0.16),transparent_65%)]',
  ember: 'bg-[radial-gradient(ellipse_58%_85%_at_84%_40%,rgba(232,91,36,0.28),transparent_68%),radial-gradient(ellipse_48%_80%_at_12%_50%,rgba(106,50,168,0.22),transparent_65%)]',
};

/**
 * Illustrated dark-fantasy banner backdrop with calibrated multi-stop obsidian scrim.
 * Guarantees crisp high-contrast foreground typography across mobile, tablet, and desktop
 * while revealing vibrant fantasy key art on the right and atmospheric edges.
 */
export const RealmBannerBackdrop: React.FC<RealmBannerBackdropProps> = ({
  imageSrc,
  tone = 'gold',
  variant = 'header',
  objectPosition = 'object-center',
}) => {
  const [imgError, setImgError] = useState(false);

  const imgOpacityClass =
    variant === 'hero'
      ? 'opacity-70 sm:opacity-80 group-hover:scale-[1.03]'
      : variant === 'card'
        ? 'opacity-65 sm:opacity-75 group-hover:scale-[1.04]'
        : 'opacity-45 sm:opacity-55';

  const scrimClass =
    variant === 'hero'
      ? 'bg-gradient-to-r from-[#111014]/92 via-[#15111E]/76 to-[#111014]/38 sm:from-[#111014]/90 sm:via-[#15111E]/68 sm:to-[#111014]/25'
      : variant === 'card'
        ? 'bg-gradient-to-r from-[#121017]/94 via-[#171320]/80 to-[#14111B]/42'
        : 'bg-gradient-to-r from-[#121017]/95 via-[#181422]/85 to-[#15121D]/55';

  return (
    <div
      aria-hidden="true"
      className={`no-print pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-br ${FALLBACK_GRADIENT[tone]}`}
    >
      {!imgError && (
        <img
          src={imageSrc}
          alt=""
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover ${objectPosition} transition-transform duration-500 ease-out ${imgOpacityClass}`}
        />
      )}
      {/* Directional Obsidian Contrast Scrim for effortless text legibility */}
      <div className={`absolute inset-0 ${scrimClass}`} />
      {/* Vertical grounding vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#14121A]/85 via-transparent to-[#111014]/45" />
      {/* Atmospheric MythosForge ember / gold / violet aura */}
      <div className={`absolute inset-0 ${AMBIENT_GLOW[tone]}`} />
    </div>
  );
};
