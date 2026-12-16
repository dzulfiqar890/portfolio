'use client';

import React, { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { useApp } from '@/context/AppContext';
import { TECH_STACK_DATA } from '@/data/techStack';
import { UI_STRINGS } from '@/data/i18n';
import type { TechCategory, TechItem } from '@/types/portfolio';
import { PixelButton } from '@/components/ui/PixelButton';
import { PixelIcon, type PixelIconName } from '@/components/ui/PixelIcon';
import { Tilt3D } from '@/components/ui/Tilt3D';
import { XPBar } from '@/components/ui/XPBar';

const CATEGORIES: TechCategory[] = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'Tools',
  'Design',
];

const TOKEN_BG: Record<TechItem['colorToken'], string> = {
  blue: 'bg-[var(--blue)] text-[#FFFFFF]',
  pink: 'bg-[var(--pink)] text-[#141414]',
  yellow: 'bg-[var(--yellow)] text-[#141414]',
  sky: 'bg-[var(--sky)] text-[#141414]',
  grass: 'bg-[var(--grass)] text-[#141414]',
  violet: 'bg-[var(--violet)] text-[#FFFFFF]',
};

const ICON_MAP: Record<string, PixelIconName> = {
  code: 'code',
  layers: 'code',
  terminal: 'code',
  palette: 'star',
  server: 'code',
  database: 'code',
  git: 'code',
  grid: 'star',
};

const CubePlayground3D = dynamic(
  () => import('@/components/three/CubePlayground3D').then((m) => m.CubePlayground3D),
  { ssr: false }
);

export function TechStackSection() {
  const { l } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>('All');
  const [mode, setMode] = useState<'2d' | '3d'>('2d');

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return TECH_STACK_DATA;
    return TECH_STACK_DATA.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="tech-stack"
      className="cv-auto bg-[var(--surface-dark)] text-[var(--ink-on-dark)] px-6 sm:px-12 lg:px-16 py-20 sm:py-28"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-[36px] sm:text-[56px] leading-none text-[var(--pink)] mb-3">
              {l(UI_STRINGS.sections.techTitle)}
            </h2>
            <p className="font-body text-[16px] text-[var(--muted-on-dark)] max-w-[56ch]">
              {l({
                id: 'Alat dan teknologi utama yang saya gunakan dalam membangun produk web.',
                en: 'Core tools and technologies I use to craft web products.',
              })}
            </p>
          </div>

          {/* 2D | 3D Toggle */}
          <div className="flex items-center gap-2 border-4 border-[#F3F1F4] p-1 bg-[#0D0B1A]">
            <PixelButton
              variant={mode === '2d' ? 'yellow' : 'ghost'}
              size="sm"
              onClick={() => setMode('2d')}
              aria-pressed={mode === '2d'}
            >
              2D TILES
            </PixelButton>
            <PixelButton
              variant={mode === '3d' ? 'accent' : 'ghost'}
              size="sm"
              onClick={() => setMode('3d')}
              aria-pressed={mode === '3d'}
            >
              3D CUBES
            </PixelButton>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-3 mb-10" role="group" aria-label="Tech categories">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                data-sfx="click"
                className={`font-pixel text-[12px] min-h-[44px] px-4 py-2 border-2 border-[#F3F1F4] transition-colors ${
                  active
                    ? 'bg-[var(--yellow)] text-[#141414]'
                    : 'bg-[#0D0B1A] text-[#F3F1F4] hover:bg-[var(--pink)] hover:text-[#141414]'
                }`}
              >
                {cat === 'All' ? l(UI_STRINGS.common.all) : cat}
              </button>
            );
          })}
        </div>

        {mode === '3d' ? (
          <div className="pixel-box bg-[#0D0B1A] text-[#F3F1F4] p-4">
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="font-pixel text-[12px] text-[var(--yellow)]">
                3D CUBE PLAYGROUND (CLICK TO SCATTER)
              </span>
              <PixelButton variant="yellow" size="sm" onClick={() => setMode('2d')}>
                2D TILES
              </PixelButton>
            </div>
            <CubePlayground3D
              fallback={
                <div className="p-8 text-center font-body text-[15px]">
                  {l({
                    id: 'Mode 3D dinonaktifkan pada tier kualitas rendah. Gunakan 2D Tiles.',
                    en: '3D mode is disabled on Low quality tier. Use 2D Tiles.',
                  })}
                </div>
              }
            />
          </div>
        ) : (
          /* Neat Asymmetric Grid */
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
            {filtered.map((item, idx) => {
              const isFeatured = idx % 5 === 0 || item.level >= 4;
              return (
                <div
                  key={item.id}
                  className={isFeatured ? 'col-span-2' : 'col-span-2 sm:col-span-2 lg:col-span-2'}
                >
                  <Tilt3D maxDeg={6} className="h-full">
                    <div className="h-full bg-[var(--paper)] text-[var(--ink)] border-4 border-[#F3F1F4] shadow-[6px_6px_0_0_var(--pink)] flex flex-col justify-between p-4 sm:p-5 group">
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <span
                          className={`inline-flex items-center justify-center w-10 h-10 border-2 border-[var(--ink)] transition-transform duration-150 group-hover:-translate-y-1 ${
                            TOKEN_BG[item.colorToken]
                          }`}
                        >
                          <PixelIcon name={ICON_MAP[item.iconKey] ?? 'code'} size={20} />
                        </span>
                        <span className="font-pixel text-[12px] px-2 py-1 bg-[var(--ink)] text-[var(--paper)]">
                          {item.category}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-[24px] leading-tight mb-3">
                          {item.name}
                        </h3>
                        <XPBar
                          level={item.level}
                          max={5}
                          label={`${item.name} level ${item.level} of 5`}
                        />
                      </div>
                    </div>
                  </Tilt3D>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
