'use client';

import React, { useRef } from 'react';
import { CarouselControls } from './CarouselControls';

interface PixelCarouselProps<T> {
  items: T[];
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  loop?: boolean;
  indicatorText: string;
  ariaLabel: string;
  renderContent: (item: T, index: number) => React.ReactNode;
}

export function PixelCarousel<T>({
  items,
  activeIndex,
  onChangeIndex,
  loop = false,
  indicatorText,
  ariaLabel,
  renderContent,
}: PixelCarouselProps<T>) {
  const touchStartX = useRef<number | null>(null);
  const total = items.length;

  if (total === 0) return null;

  const currentItem = items[activeIndex] ?? items[0];
  if (!currentItem) return null;

  const canGoBefore = loop || activeIndex > 0;
  const canGoNext = loop || activeIndex < total - 1;

  const handleBefore = () => {
    if (!canGoBefore) return;
    onChangeIndex(activeIndex === 0 ? total - 1 : activeIndex - 1);
  };

  const handleNext = () => {
    if (!canGoNext) return;
    onChangeIndex(activeIndex === total - 1 ? 0 : activeIndex + 1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleBefore();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== 'number') return;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 48) {
      if (diff > 0) handleNext();
      else handleBefore();
    }
    touchStartX.current = null;
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="outline-none focus-visible:outline-4 focus-visible:outline-[var(--yellow)]"
    >
      <div>{renderContent(currentItem, activeIndex)}</div>
      {total > 1 && (
        <CarouselControls
          onBefore={handleBefore}
          onNext={handleNext}
          disableBefore={!canGoBefore}
          disableNext={!canGoNext}
          indicatorText={indicatorText}
        />
      )}
    </div>
  );
}
