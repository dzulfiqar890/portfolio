'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { PROFILE_DATA } from '@/data/profile';
import { CONTACT_DATA } from '@/data/contact';
import { MUSIC_TRACKS } from '@/data/music';
import { UI_STRINGS } from '@/data/i18n';
import { PixelDivider } from '@/components/ui/PixelDivider';
import { PixelIcon } from '@/components/ui/PixelIcon';

export function Footer() {
  const { language, l } = useApp();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--paper)] text-[var(--ink)]">
      <PixelDivider fromColor="var(--surface-dark)" toColor="var(--paper)" seed={777} />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12 flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b-4 border-[var(--ink)] pb-8">
          <div className="flex flex-col gap-2">
            <span className="font-pixel text-[14px] px-3 py-2 bg-[var(--ink)] text-[var(--paper)] w-fit">
              {PROFILE_DATA.monogram}
            </span>
            <p className="font-body text-[14px] text-[var(--muted-on-light)]">
              {PROFILE_DATA.name} — {l(PROFILE_DATA.role)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE_DATA.cvPaths[language]}
              download
              className="font-pixel text-[12px] min-h-[48px] px-4 py-3 inline-flex items-center gap-2 bg-[var(--blue)] text-[#FFFFFF] pixel-box-sm pixel-btn-press"
            >
              <PixelIcon name="download" size={16} />
              <span>{l(UI_STRINGS.hero.downloadCv)}</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label={l(UI_STRINGS.common.backToTop)}
              className="font-pixel text-[12px] min-h-[48px] px-4 py-3 inline-flex items-center gap-2 bg-[var(--yellow)] text-[#141414] pixel-box-sm pixel-btn-press"
            >
              <PixelIcon name="arrow-up" size={16} />
              <span className="hidden sm:inline">{l(UI_STRINGS.common.backToTop)}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 font-body text-[14px]">
          <div className="flex flex-col gap-2">
            <span className="font-pixel text-[12px] uppercase">Links</span>
            <div className="flex flex-wrap gap-3">
              {CONTACT_DATA.links.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="underline hover:bg-[var(--pink)] hover:text-[#141414] px-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-pixel text-[12px] uppercase">Audio Credits</span>
            {MUSIC_TRACKS.map((track) => (
              <p key={track.id} className="text-[13px] text-[var(--muted-on-light)]">
                {track.title} — {track.artist} ({track.license})
              </p>
            ))}
          </div>

          <div className="flex flex-col gap-1 sm:text-right">
            <p>© {currentYear} {PROFILE_DATA.name}</p>
            <p className="text-[13px] text-[var(--muted-on-light)]">
              Built with Next.js + Tailwind CSS + R3F · v0.1.0
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
