'use client';

import React, { useRef } from 'react';
import { useApp } from '@/context/AppContext';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface Tilt3DProps {
  children: React.ReactNode;
  maxDeg?: number;
  className?: string;
}

export function Tilt3D({ children, maxDeg = 8, className = '' }: Tilt3DProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const { qualityTier } = useApp();
  const reducedMotion = usePrefersReducedMotion();

  const disabled = qualityTier === 'low' || reducedMotion;
  const effectiveMax = qualityTier === 'medium' ? Math.min(maxDeg, 4) : maxDeg;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(800px) rotateX(${(-py * effectiveMax).toFixed(2)}deg) rotateY(${(px * effectiveMax).toFixed(2)}deg)`;
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const el = ref.current;
    if (el) {
      el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-transform duration-150 ease-out ${className}`}
    >
      {children}
    </div>
  );
}
