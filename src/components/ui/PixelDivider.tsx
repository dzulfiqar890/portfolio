import React from 'react';

interface PixelDividerProps {
  fromColor: string;
  toColor: string;
  seed?: number;
  className?: string;
}

function seededHeights(seed: number, count: number): number[] {
  const heights: number[] = [];
  let s = seed || 1337;
  for (let i = 0; i < count; i++) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const step = (s % 4) * 8; // 0, 8, 16, 24 px
    heights.push(8 + step);
  }
  return heights;
}

export function PixelDivider({
  fromColor,
  toColor,
  seed = 42,
  className = '',
}: PixelDividerProps) {
  const cols = 48;
  const blockW = 16;
  const viewW = cols * blockW;
  const viewH = 40;
  const heights = seededHeights(seed, cols);

  let d = `M 0 ${viewH} `;
  for (let i = 0; i < cols; i++) {
    const x = i * blockW;
    const h = heights[i] ?? 16;
    const y = viewH - h;
    d += `L ${x} ${y} L ${x + blockW} ${y} `;
  }
  d += `L ${viewW} ${viewH} Z`;

  return (
    <svg
      viewBox={`0 0 ${viewW} ${viewH}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full h-[32px] sm:h-[40px] ${className}`}
      style={{ backgroundColor: fromColor }}
    >
      <path d={d} fill={toColor} />
    </svg>
  );
}
