import React from 'react';

interface PixelBadgeProps {
  children: React.ReactNode;
  color?: 'paper' | 'yellow' | 'pink' | 'blue' | 'grass';
  className?: string;
}

const BADGE_COLORS = {
  paper: 'bg-[var(--paper)] text-[var(--ink)]',
  yellow: 'bg-[var(--yellow)] text-[#141414]',
  pink: 'bg-[var(--pink)] text-[#141414]',
  blue: 'bg-[var(--blue)] text-[#FFFFFF]',
  grass: 'bg-[var(--grass)] text-[#141414]',
};

export function PixelBadge({
  children,
  color = 'paper',
  className = '',
}: PixelBadgeProps) {
  return (
    <span
      className={`font-pixel inline-block text-[12px] leading-none px-3 py-2 border-2 border-[var(--ink)] ${BADGE_COLORS[color]} ${className}`}
    >
      {children}
    </span>
  );
}
