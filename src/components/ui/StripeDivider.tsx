import React from 'react';

interface StripeDividerProps {
  lightColor?: string;
  darkColor?: string;
  className?: string;
}

export function StripeDivider({
  lightColor = 'var(--paper)',
  darkColor = 'var(--surface-dark)',
  className = '',
}: StripeDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full h-[24px] flex flex-col ${className}`}
      style={{ backgroundColor: lightColor }}
    >
      <div className="h-[4px] w-full" style={{ backgroundColor: darkColor }} />
      <div className="h-[4px] w-full" style={{ backgroundColor: lightColor }} />
      <div className="h-[8px] w-full" style={{ backgroundColor: darkColor }} />
      <div className="h-[4px] w-full" style={{ backgroundColor: lightColor }} />
      <div className="h-[4px] w-full" style={{ backgroundColor: darkColor }} />
    </div>
  );
}
