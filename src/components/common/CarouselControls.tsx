'use client';

import React from 'react';
import { PixelButton } from '@/components/ui/PixelButton';
import { PixelIcon } from '@/components/ui/PixelIcon';
import { useApp } from '@/context/AppContext';
import { UI_STRINGS } from '@/data/i18n';

interface CarouselControlsProps {
  onBefore: () => void;
  onNext: () => void;
  disableBefore?: boolean;
  disableNext?: boolean;
  indicatorText: string;
}

export function CarouselControls({
  onBefore,
  onNext,
  disableBefore = false,
  disableNext = false,
  indicatorText,
}: CarouselControlsProps) {
  const { l } = useApp();

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
      <div className="flex items-center gap-3">
        <PixelButton
          variant="ghost"
          size="md"
          sfx="before"
          onClick={onBefore}
          disabled={disableBefore}
          aria-label={l(UI_STRINGS.carousel.before)}
        >
          <PixelIcon name="arrow-left" size={16} />
          <span>{l(UI_STRINGS.carousel.before)}</span>
        </PixelButton>
        <PixelButton
          variant="primary"
          size="md"
          sfx="next"
          onClick={onNext}
          disabled={disableNext}
          aria-label={l(UI_STRINGS.carousel.next)}
        >
          <span>{l(UI_STRINGS.carousel.next)}</span>
          <PixelIcon name="arrow-right" size={16} />
        </PixelButton>
      </div>
      <div
        aria-live="polite"
        className="font-pixel text-[12px] sm:text-[14px] px-3 py-2 bg-[var(--paper)] text-[var(--ink)] pixel-border"
      >
        {indicatorText}
      </div>
    </div>
  );
}
