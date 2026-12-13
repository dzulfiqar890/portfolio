'use client';

import React, { useEffect, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useCanvasRegistry } from './CanvasManager';

export function DebugOverlay() {
  const { debugMode, qualityTier } = useApp();
  const { activeCanvases, lastDrawCalls } = useCanvasRegistry();
  const [fps, setFps] = useState(60);

  useEffect(() => {
    if (!debugMode) return;
    let frames = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      frames += 1;
      if (now - lastTime >= 500) {
        setFps(Math.round((frames * 1000) / (now - lastTime)));
        frames = 0;
        lastTime = now;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [debugMode]);

  if (!debugMode) return null;

  return (
    <div
      aria-live="off"
      className="fixed top-20 right-4 z-[80] bg-[#141414] text-[#FFEF5E] border-2 border-[#FF3E9E] p-3 font-body text-[12px] leading-snug pointer-events-none"
    >
      <div>TIER: {qualityTier.toUpperCase()}</div>
      <div>FPS: {fps}</div>
      <div>CANVASES: {activeCanvases.length}/2</div>
      <div>DRAW CALLS: {lastDrawCalls}</div>
    </div>
  );
}
