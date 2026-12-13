'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export function GlobalTransitions() {
  const { isWipingTheme, isSwitchingLang } = useApp();
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) return null;

  return (
    <>
      {isWipingTheme && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[70] pointer-events-none grid grid-cols-4 grid-rows-4"
        >
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className="bg-[var(--ink)] opacity-25"
              style={{
                transition: 'opacity 180ms steps(2)',
              }}
            />
          ))}
        </div>
      )}

      {isSwitchingLang && (
        <div
          aria-hidden="true"
          className="fixed top-[68px] left-0 right-0 h-2 z-[70] pointer-events-none bg-[var(--pink)]"
        />
      )}
    </>
  );
}
