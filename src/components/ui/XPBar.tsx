import React from 'react';

interface XPBarProps {
  level: number;
  max?: number;
  label?: string;
  colorClass?: string;
}

export function XPBar({
  level,
  max = 5,
  label,
  colorClass = 'bg-[var(--grass)]',
}: XPBarProps) {
  return (
    <div
      className="flex items-center gap-1"
      role="meter"
      aria-label={label}
      aria-valuenow={level}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      {Array.from({ length: max }).map((_, idx) => {
        const filled = idx < level;
        return (
          <span
            key={idx}
            className={`inline-block w-4 h-3 border-2 border-[var(--ink)] ${
              filled ? colorClass : 'bg-transparent'
            }`}
          />
        );
      })}
    </div>
  );
}
