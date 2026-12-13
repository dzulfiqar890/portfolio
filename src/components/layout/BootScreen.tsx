'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PROFILE_DATA } from '@/data/profile';
import { UI_STRINGS } from '@/data/i18n';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { PixelButton } from '@/components/ui/PixelButton';
import { PixelIcon } from '@/components/ui/PixelIcon';

export function BootScreen() {
  const { setSoundEnabled, l } = useApp();
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [readyForChoice, setReadyForChoice] = useState(false);

  const finishBoot = useCallback(
    (enableSound: boolean) => {
      setSoundEnabled(enableSound);
      setVisible(false);
      try {
        sessionStorage.setItem('pixel-boot-done', '1');
      } catch {
        // Ignore storage errors
      }
    },
    [setSoundEnabled]
  );

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }

    try {
      if (sessionStorage.getItem('pixel-boot-done') === '1') {
        setVisible(false);
        return;
      }
    } catch {
      // Ignore storage errors
    }

    setVisible(true);
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      setProgress(step * 20);
      if (step >= 5) {
        window.clearInterval(timer);
        setReadyForChoice(true);
      }
    }, 280); // 5 * 280ms = 1.4s <= 1.8s budget

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  useEffect(() => {
    if (!visible) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishBoot(false);
      } else if (e.key === 'Enter' && !readyForChoice) {
        finishBoot(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [visible, readyForChoice, finishBoot]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={l(UI_STRINGS.boot.loading)}
      onClick={(e) => {
        if (e.target === e.currentTarget) finishBoot(false);
      }}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center p-6 bg-[#141414] text-[#F3F1F4]"
    >
      <div className="w-full max-w-[440px] pixel-box bg-[#141414] text-[#F3F1F4] p-6 sm:p-8 flex flex-col items-center text-center gap-6">
        <div className="font-pixel text-[14px] px-4 py-2 bg-[var(--pink)] text-[#141414]">
          {PROFILE_DATA.monogram} OS v1.0
        </div>

        <p className="font-pixel text-[12px] sm:text-[14px]">
          {readyForChoice ? l(UI_STRINGS.boot.soundPrompt) : l(UI_STRINGS.boot.loading)}
        </p>

        {/* Progressive block bar (5 blocks) */}
        <div
          className="w-full grid grid-cols-5 gap-2 p-2 border-4 border-[#F3F1F4] bg-[#0D0B1A]"
          aria-hidden="true"
        >
          {[20, 40, 60, 80, 100].map((threshold) => (
            <div
              key={threshold}
              className={`h-6 ${progress >= threshold ? 'bg-[var(--yellow)]' : 'bg-transparent'}`}
            />
          ))}
        </div>

        {readyForChoice ? (
          <div className="flex flex-wrap items-center justify-center gap-4 w-full">
            <PixelButton
              variant="accent"
              size="md"
              onClick={() => finishBoot(true)}
              className="flex-1 min-w-[140px]"
            >
              <PixelIcon name="volume-on" size={16} />
              <span>{l(UI_STRINGS.boot.soundOn)}</span>
            </PixelButton>
            <PixelButton
              variant="ghost"
              size="md"
              onClick={() => finishBoot(false)}
              className="flex-1 min-w-[140px]"
            >
              <PixelIcon name="volume-off" size={16} />
              <span>{l(UI_STRINGS.boot.soundOff)}</span>
            </PixelButton>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => finishBoot(false)}
            className="font-body text-[13px] text-[#B5B2BE] underline min-h-[48px] px-4"
          >
            {l(UI_STRINGS.boot.skipHint)}
          </button>
        )}
      </div>
    </div>
  );
}
