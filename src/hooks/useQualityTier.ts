'use client';

import { useEffect, useState } from 'react';
import type { QualityTier } from '@/types/portfolio';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

function detectInitialTier(reducedMotion: boolean): QualityTier {
  if (typeof window === 'undefined') return 'high';

  const params = new URLSearchParams(window.location.search);
  const forced = params.get('quality');
  if (forced === 'low' || forced === 'medium' || forced === 'high') {
    return forced;
  }

  const saved = sessionStorage.getItem('pixel-quality-tier');
  if (saved === 'low' || saved === 'medium' || saved === 'high') {
    return saved;
  }

  if (reducedMotion) return 'low';

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return 'low';
  } catch {
    return 'low';
  }

  const cores = navigator.hardwareConcurrency || 4;
  const isMobile = window.innerWidth < 768;
  if (cores <= 4 || isMobile) return 'medium';

  return 'high';
}

export function useQualityTier() {
  const reducedMotion = usePrefersReducedMotion();
  const [tier, setTier] = useState<QualityTier>('high');
  const [debugMode, setDebugMode] = useState(false);

  useEffect(() => {
    setTier(detectInitialTier(reducedMotion));
    const params = new URLSearchParams(window.location.search);
    setDebugMode(params.get('debug') === '1');
  }, [reducedMotion]);

  const downgradeTier = (nextTier: QualityTier) => {
    setTier(nextTier);
    try {
      sessionStorage.setItem('pixel-quality-tier', nextTier);
    } catch {
      // Ignore storage errors
    }
  };

  return { tier, downgradeTier, debugMode };
}
