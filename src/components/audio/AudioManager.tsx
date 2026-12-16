'use client';

import { useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import { playSfx, type SfxName } from './sfxEngine';

const VALID_SFX = new Set<string>([
  'hover',
  'click',
  'next',
  'before',
  'toggle',
  'open',
  'close',
  'success',
  'error',
  'chat',
]);

export function AudioManager() {
  const { soundEnabled } = useApp();
  const lastHoveredElRef = useRef<Element | null>(null);
  const lastHoverTimeRef = useRef<number>(0);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const handleMouseOver = (e: MouseEvent) => {
      if (!soundEnabled || !canHover) return;
      const target = (e.target as Element | null)?.closest('a, button, [role="button"]');
      if (!target) {
        lastHoveredElRef.current = null;
        return;
      }
      if (target === lastHoveredElRef.current) return;

      const now = performance.now();
      if (now - lastHoverTimeRef.current < 75) return;

      lastHoveredElRef.current = target;
      lastHoverTimeRef.current = now;
      playSfx('hover', true);
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest('a, button, [role="button"]');
      if (target && target === lastHoveredElRef.current) {
        const related = (e.relatedTarget as Element | null)?.closest('a, button, [role="button"]');
        if (related !== target) {
          lastHoveredElRef.current = null;
        }
      }
    };

    const handleClick = (e: MouseEvent) => {
      if (!soundEnabled) return;
      const target = (e.target as Element | null)?.closest('[data-sfx], a, button');
      if (!target) return;
      const sfxAttr = target.getAttribute('data-sfx');
      const sfxName: SfxName =
        sfxAttr && VALID_SFX.has(sfxAttr) ? (sfxAttr as SfxName) : 'click';
      playSfx(sfxName, true);
    };

    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseout', handleMouseOut, { passive: true });
    document.addEventListener('click', handleClick, { passive: true });

    return () => {
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.removeEventListener('click', handleClick);
    };
  }, [soundEnabled]);

  return null;
}
