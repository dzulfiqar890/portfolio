'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { EXPERIENCE_DATA } from '@/data/experience';
import { UI_STRINGS } from '@/data/i18n';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { PixelCarousel } from '@/components/common/PixelCarousel';
import { PixelBadge } from '@/components/ui/PixelBadge';

export function ExperienceSection() {
  const { l } = useApp();
  const reducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  const total = EXPERIENCE_DATA.length;
  const padNum = (n: number) => String(n).padStart(2, '0');
  const indicatorText = `LEVEL ${padNum(activeIndex + 1)}/${padNum(total)}`;

  const handleSelect = (nextIdx: number) => {
    if (nextIdx === activeIndex) return;
    if (reducedMotion) {
      setActiveIndex(nextIdx);
      return;
    }
    setIsFlipping(true);
    window.setTimeout(() => {
      setActiveIndex(nextIdx);
      setIsFlipping(false);
    }, 150);
  };

  return (
    <section
      id="experience"
      className="cv-auto bg-[var(--yellow)] text-[#141414] px-6 sm:px-12 lg:px-16 py-20 sm:py-28"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-10">
          <h2 className="font-display text-[36px] sm:text-[56px] leading-none text-[#141414] mb-3">
            {l(UI_STRINGS.sections.expTitle)}
          </h2>
          <p className="font-body text-[16px] text-[#141414]/85 max-w-[56ch]">
            {l({
              id: 'Perjalanan karier dan peran yang disusun per level, terbaru lebih dulu.',
              en: 'Career journey organized by level, newest first.',
            })}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Isometric CSS 3D Timeline Nodes */}
          <div
            className="lg:col-span-4 flex flex-row lg:flex-col gap-4 overflow-x-auto pb-2 lg:pb-0"
            role="tablist"
            aria-label="Experience levels"
          >
            {EXPERIENCE_DATA.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelect(idx)}
                  data-sfx="click"
                  className={`min-w-[200px] lg:min-w-0 w-full text-left p-4 border-4 border-[#141414] transition-transform duration-150 ${
                    isActive
                      ? 'bg-[var(--pink)] text-[#141414] -translate-y-1 shadow-[6px_6px_0_0_#141414]'
                      : 'bg-[#F3F1F4] text-[#141414] shadow-[4px_4px_0_0_#141414] hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-pixel text-[12px] px-2 py-1 bg-[#141414] text-[#FFEF5E]">
                      LVL {padNum(idx + 1)}
                    </span>
                    {/* Isometric block visual */}
                    <span
                      aria-hidden="true"
                      className={`inline-block w-4 h-4 border-2 border-[#141414] ${
                        isActive ? 'bg-[#FFEF5E]' : 'bg-[var(--blue)]'
                      }`}
                      style={{ transform: 'skewY(-12deg)' }}
                    />
                  </div>
                  <div className="font-display text-[20px] leading-tight">{item.org}</div>
                  <div className="font-body text-[13px] opacity-80">{l(item.period)}</div>
                </button>
              );
            })}
          </div>

          {/* Active Level Card inside PixelCarousel */}
          <div className="lg:col-span-8">
            <PixelCarousel
              items={EXPERIENCE_DATA}
              activeIndex={activeIndex}
              onChangeIndex={handleSelect}
              loop={false}
              indicatorText={indicatorText}
              ariaLabel={l(UI_STRINGS.sections.expTitle)}
              renderContent={(exp) => (
                <div
                  className="bg-[#F3F1F4] text-[#141414] border-4 border-[#141414] shadow-[8px_8px_0_0_#141414] transition-transform duration-300"
                  style={{
                    transform: isFlipping
                      ? 'perspective(900px) rotateY(14deg) scale(0.98)'
                      : 'perspective(900px) rotateY(0deg) scale(1)',
                    opacity: isFlipping ? 0.65 : 1,
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b-4 border-[#141414] bg-[var(--blue)] text-[#FFFFFF]">
                    <span className="font-pixel text-[12px] uppercase">
                      {exp.type} · {l(exp.period)}
                    </span>
                    <span className="font-pixel text-[12px] px-2 py-1 bg-[#FFEF5E] text-[#141414]">
                      {indicatorText}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8 flex flex-col gap-5">
                    <div>
                      <h3 className="font-display text-[28px] sm:text-[36px] leading-tight text-[#141414]">
                        {l(exp.role)}
                      </h3>
                      <p className="font-body text-[15px] font-bold text-[#3A2CFF] mt-1">
                        {exp.org} · {l(exp.location)}
                      </p>
                    </div>

                    <ul className="flex flex-col gap-3 font-body text-[15px] sm:text-[16px]">
                      {exp.achievements.map((ach, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="inline-block w-3 h-3 mt-2 shrink-0 bg-[var(--pink)] border-2 border-[#141414]"
                          />
                          <span>{l(ach)}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-2 border-t-4 border-[#141414]/15">
                      {exp.technologies.map((tech) => (
                        <PixelBadge key={tech} color="yellow">
                          {tech}
                        </PixelBadge>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
