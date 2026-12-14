'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { PROFILE_DATA } from '@/data/profile';
import { UI_STRINGS } from '@/data/i18n';
import { useInView } from '@/hooks/useInView';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { PixelButton } from '@/components/ui/PixelButton';
import { PixelIcon } from '@/components/ui/PixelIcon';
import { Marker } from '@/components/ui/Marker';
import {
  PixelCloud,
  PixelDeskIllustration,
  PixelSticker,
} from '@/assets/sprites/PixelSprites';

const HeroVoxelScene = dynamic(
  () => import('@/components/three/HeroVoxelScene').then((m) => m.HeroVoxelScene),
  { ssr: false, loading: () => <PixelDeskIllustration /> }
);

function StatCounter({
  value,
  suffix = '',
  label,
  active,
  reducedMotion,
}: {
  value: number;
  suffix?: string;
  label: string;
  active: boolean;
  reducedMotion: boolean;
}) {
  const [display, setDisplay] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(value);
      return;
    }
    if (!active) return;

    let step = 0;
    const totalSteps = 6;
    const timer = window.setInterval(() => {
      step += 1;
      setDisplay(Math.round((value * step) / totalSteps));
      if (step >= totalSteps) {
        window.clearInterval(timer);
        setDisplay(value);
      }
    }, 80);

    return () => window.clearInterval(timer);
  }, [active, value, reducedMotion]);

  return (
    <div className="pixel-box-sm bg-[var(--paper)] text-[var(--ink)] p-4 flex flex-col gap-1">
      <span className="font-display text-[32px] sm:text-[40px] leading-none text-[var(--blue)] tabular-nums">
        {display}
        {suffix}
      </span>
      <span className="font-body text-[13px] text-[var(--muted-on-light)]">{label}</span>
    </div>
  );
}

export function HeroSection() {
  const { language, l } = useApp();
  const reducedMotion = usePrefersReducedMotion();
  const { ref: heroRef, inView: heroInView } = useInView<HTMLElement>({ threshold: 0.05 });
  const { ref: statsRef, inView: statsInView } = useInView<HTMLDivElement>({
    threshold: 0.2,
    once: true,
  });
  const [heroViewMode, setHeroViewMode] = useState<'photo' | 'desk'>('photo');
  const [marqueePaused, setMarqueePaused] = useState(false);

  const pauseAnim = !heroInView || reducedMotion;

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden bg-[url('/images/sky.jpg')] bg-cover bg-center text-[#141414] pt-12 pb-16 sm:pt-20 sm:pb-24 px-6 sm:px-12 lg:px-16"
    > {/* bg-[var(--sky)] */}
      {/* Drifting Pixel Clouds (paused offscreen) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-6 left-4 w-28 sm:w-40 text-[#FFFFFF]/90 ${
          pauseAnim ? 'paused-offscreen' : 'animate-pixel-float'
        }`}
      >
        <PixelCloud />
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-20 right-6 w-24 sm:w-36 text-[#FFFFFF]/85 ${
          pauseAnim ? 'paused-offscreen' : 'animate-pixel-float'
        }`}
      >
        <PixelCloud />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* Decorative Stickers */}
        <div
          aria-hidden="true"
          className={`hidden sm:block absolute -top-2 right-12 ${
            pauseAnim ? 'paused-offscreen' : 'animate-pixel-float'
          }`}
        >
          <PixelSticker kind="alien" />
        </div>
        <div
          aria-hidden="true"
          className="hidden sm:block absolute bottom-24 left-0"
        >
          <PixelSticker kind="heart" />
        </div>

        {/* Main 2-column Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Giant Headline + Pitch + CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <h1 className="font-display text-[48px] sm:text-[72px] xl:text-[104px] leading-[0.95] text-[var(--blue)] hero-outline-text mb-6 uppercase break-words">
              {PROFILE_DATA.name}
            </h1>

            <p className="font-pixel text-[12px] sm:text-[14px] px-3 py-2 bg-[var(--paper)] text-[var(--ink)] pixel-border mb-6">
              {l(PROFILE_DATA.role)}
            </p>

            <p className="font-body text-[16px] sm:text-[18px] leading-[1.6] max-w-[60ch] bg-[var(--paper)]/95 text-[var(--ink)] p-4 pixel-border mb-8">
              <Marker text={l(PROFILE_DATA.tagline)} variant="yellow" />
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                data-sfx="click"
                className="font-pixel text-[14px] min-h-[52px] px-6 py-4 inline-flex items-center gap-2 bg-[var(--pink)] text-[#141414] pixel-box-sm pixel-btn-press"
              >
                <PixelIcon name="play" size={16} />
                <span>{l(UI_STRINGS.hero.pressStart)}</span>
              </a>

              <a
                href={PROFILE_DATA.cvPaths[language]}
                download
                data-sfx="click"
                className="font-pixel text-[14px] min-h-[52px] px-6 py-4 inline-flex items-center gap-2 bg-[var(--paper)] text-[var(--ink)] pixel-box-sm pixel-btn-press hover:bg-[var(--yellow)] hover:text-[#141414]"
              >
                <PixelIcon name="download" size={16} />
                <span>{l(UI_STRINGS.hero.downloadCv)}</span>
              </a>
            </div>
          </div>

          {/* Right: Main Profile Portrait Window + Desk Preview Switch */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[380px] pixel-box bg-[var(--paper)] text-[var(--ink)]">
              <div className="flex items-center justify-between px-4 py-2 border-b-4 border-[var(--ink)] bg-[var(--yellow)] text-[#141414]">
                <span className="font-pixel text-[12px]">PLAYER 01</span>
                <div className="flex gap-2">
                  <PixelButton
                    variant={heroViewMode === 'photo' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setHeroViewMode('photo')}
                  >
                    PHOTO
                  </PixelButton>
                  <PixelButton
                    variant={heroViewMode === 'desk' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setHeroViewMode('desk')}
                  >
                    DESK
                  </PixelButton>
                </div>
              </div>

              <div className="p-4 bg-[var(--sky)]/40 flex items-center justify-center min-h-[320px]">
                {heroViewMode === 'photo' ? (
                  <Image
                    src={PROFILE_DATA.profileImage.src}
                    alt={l(PROFILE_DATA.profileImage.alt)}
                    width={499}
                    height={579}
                    priority
                    className="w-full max-w-[280px] h-auto object-contain select-none"
                  />
                ) : (
                  <div className="w-full p-2">
                    <HeroVoxelScene />
                    <div className="absolute top-4 right-4 z-10 group/icon">
                      <Image
                        src="/images/mingkem.png"
                        alt=""
                        width={80}
                        height={80}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-cover
                                  transition-opacity duration-300
                                  group-hover/icon:opacity-0"
                      />

                      <Image
                        src="/images/mangap.png"
                        alt=""
                        width={80}
                        height={80}
                        className="absolute inset-0 w-16 h-16 sm:w-20 sm:h-20
                                  object-cover opacity-0 transition-opacity duration-300
                                  group-hover/icon:opacity-100"
                      />
                  </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Row */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12"
        >
          {PROFILE_DATA.stats.map((stat) => (
            <StatCounter
              key={stat.id}
              value={stat.value}
              suffix={stat.suffix}
              label={l(stat.label)}
              active={statsInView}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>

        {/* Thin Role Marquee */}
        <div
          onMouseEnter={() => setMarqueePaused(true)}
          onMouseLeave={() => setMarqueePaused(false)}
          className="mt-10 border-y-4 border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] py-3 px-4 overflow-hidden"
        >
          <div
            className={`flex flex-wrap items-center justify-center gap-6 font-pixel text-[12px] ${
              marqueePaused || pauseAnim ? '' : ''
            }`}
          >
            {PROFILE_DATA.marqueeRoles.map((role, idx) => (
              <span key={idx} className="inline-flex items-center gap-3">
                <PixelSticker kind="star" className="w-4 h-4" />
                <span>{l(role)}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-8 flex justify-center">
          <a
            href="#tech-stack"
            aria-label={l(UI_STRINGS.hero.scrollDown)}
            className={`inline-flex items-center gap-2 font-pixel text-[12px] px-4 py-2 bg-[var(--paper)] text-[var(--ink)] pixel-border ${
              pauseAnim ? 'paused-offscreen' : 'animate-pixel-float'
            }`}
          >
            <PixelIcon name="arrow-down" size={16} />
            <span>START</span>
          </a>
        </div>
      </div>
    </section>
  );
}
