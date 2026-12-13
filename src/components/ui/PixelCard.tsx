import React from 'react';

interface PixelCardProps {
  title?: string;
  headerColor?: 'blue' | 'pink' | 'yellow' | 'ink';
  className?: string;
  children: React.ReactNode;
}

const HEADER_COLORS = {
  blue: 'bg-[var(--blue)] text-[#FFFFFF]',
  pink: 'bg-[var(--pink)] text-[#141414]',
  yellow: 'bg-[var(--yellow)] text-[#141414]',
  ink: 'bg-[var(--ink)] text-[var(--paper)]',
};

export function PixelCard({
  title,
  headerColor = 'ink',
  className = '',
  children,
}: PixelCardProps) {
  return (
    <div className={`pixel-box ${className}`}>
      {title && (
        <div
          className={`font-pixel text-[12px] px-4 py-3 border-b-4 border-[var(--ink)] ${HEADER_COLORS[headerColor]}`}
        >
          {title}
        </div>
      )}
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}
