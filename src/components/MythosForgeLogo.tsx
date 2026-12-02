import React from 'react';

interface MythosForgeLogoProps {
  className?: string;
  alt?: string;
  /**
   * 'crest' tightly frames the blazing Phoenix + d20 + Anvil emblem for compact UI badges.
   * 'full' renders the complete uploaded MythosForge emblem artwork.
   */
  variant?: 'crest' | 'full';
}

/**
 * Renders the official MythosForge emblem uploaded by the user (/mythosforge-logo.jpg)
 * inside a burnished Forge Gold obsidian frame.
 */
export const MythosForgeLogo: React.FC<MythosForgeLogoProps> = ({
  className = 'w-8 h-8 rounded-lg',
  alt = 'MythosForge logo',
  variant = 'crest',
}) => {
  return (
    <span
      className={`relative inline-flex items-center justify-center overflow-hidden bg-[#111014] border border-[#D99A32]/65 shadow-[0_0_16px_rgba(217,154,50,0.28),inset_0_0_8px_rgba(232,91,36,0.22)] shrink-0 ${className}`}
    >
      <img
        src="/mythosforge-logo.jpg"
        alt={alt}
        draggable={false}
        className={
          variant === 'full'
            ? 'w-full h-full object-cover object-center select-none'
            : 'w-full h-full object-cover object-[50%_18%] scale-[1.48] select-none'
        }
      />
      {/* Subtle gilded inner rim sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-[#F6D58E]/30"
      />
    </span>
  );
};
