'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PROFILE_DATA } from '@/data/profile';
import { UI_STRINGS } from '@/data/i18n';
import { PixelButton } from '@/components/ui/PixelButton';
import { PixelIcon } from '@/components/ui/PixelIcon';

const NAV_ITEMS = [
  { id: 'home', key: 'home' },
  { id: 'tech-stack', key: 'tech' },
  { id: 'experience', key: 'experience' },
  { id: 'certifications', key: 'certifications' },
  { id: 'projects', key: 'projects' },
  { id: 'contact', key: 'contact' },
] as const;

export function Navbar() {
  const { theme, toggleTheme, language, toggleLanguage, soundEnabled, toggleSound, l } = useApp();
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  // Scrollspy using a single IntersectionObserver
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((sec) => obs.observe(sec));
    return () => obs.disconnect();
  }, []);

  // Mobile pause menu focus trap & Esc close
  useEffect(() => {
    if (!mobileOpen) return;
    menuRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        triggerRef.current?.focus();
      } else if (e.key === 'Tab' && menuRef.current) {
        const focusables = menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const cvHref = PROFILE_DATA.cvPaths[language];

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--paper)] text-[var(--ink)] border-b-4 border-[var(--ink)]">
      <nav
        aria-label="Primary"
        className="max-w-[1280px] mx-auto px-6 sm:px-12 lg:px-16 h-[68px] flex items-center justify-between gap-4"
      >
        {/* Monogram Logo */}
        <a
          href="#home"
          className="font-pixel text-[14px] px-3 py-2 bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--blue)] hover:text-[#FFFFFF] min-h-[40px] inline-flex items-center"
        >
          {PROFILE_DATA.monogram}
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`font-pixel text-[12px] px-3 py-2 inline-flex items-center gap-2 transition-colors ${
                    isActive
                      ? 'bg-[var(--yellow)] text-[#141414] border-2 border-[var(--ink)]'
                      : 'hover:bg-[var(--pink)] hover:text-[#141414]'
                  }`}
                >
                  {isActive && <span aria-hidden="true">►</span>}
                  <span>{l(UI_STRINGS.nav[item.key])}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#contact"
            className="hidden md:inline-flex font-pixel text-[12px] min-h-[40px] px-4 py-2 items-center bg-[var(--pink)] text-[#141414] pixel-box-sm pixel-btn-press"
          >
            {l(UI_STRINGS.nav.letsTalk)}
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={theme === 'night'}
            aria-label={theme === 'day' ? l(UI_STRINGS.nav.themeDay) : l(UI_STRINGS.nav.themeNight)}
            data-sfx="toggle"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-[var(--paper)] text-[var(--ink)] border-2 border-[var(--ink)] hover:bg-[var(--yellow)] hover:text-[#141414]"
          >
            <PixelIcon name={theme === 'day' ? 'moon' : 'sun'} size={16} />
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={l(UI_STRINGS.nav.languageSwitch)}
            data-sfx="toggle"
            className="min-w-[48px] min-h-[44px] px-2 font-pixel text-[12px] inline-flex items-center justify-center bg-[var(--paper)] text-[var(--ink)] border-2 border-[var(--ink)] hover:bg-[var(--yellow)] hover:text-[#141414]"
          >
            {language.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? l(UI_STRINGS.nav.soundOn) : l(UI_STRINGS.nav.soundOff)}
            data-sfx="toggle"
            className={`min-w-[44px] min-h-[44px] inline-flex items-center justify-center border-2 border-[var(--ink)] ${
              soundEnabled
                ? 'bg-[var(--grass)] text-[#141414]'
                : 'bg-[var(--paper)] text-[var(--ink)]'
            }`}
          >
            <PixelIcon name={soundEnabled ? 'volume-on' : 'volume-off'} size={16} />
          </button>

          {/* Mobile Hamburger */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={l(UI_STRINGS.nav.menuOpen)}
            aria-expanded={mobileOpen}
            className="lg:hidden min-w-[48px] min-h-[48px] inline-flex items-center justify-center bg-[var(--blue)] text-[#FFFFFF] border-2 border-[var(--ink)]"
          >
            <PixelIcon name="menu" size={20} />
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Pause Menu */}
      {mobileOpen && (
        <div
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Pause Menu"
          tabIndex={-1}
          className="fixed inset-0 z-50 h-[100dvh] bg-[var(--surface-dark)] text-[var(--ink-on-dark)] p-6 flex flex-col justify-between overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b-4 border-[#F3F1F4] pb-4">
            <span className="font-pixel text-[14px] bg-[var(--pink)] text-[#141414] px-3 py-2">
              PAUSE MENU
            </span>
            <PixelButton
              variant="ghost"
              size="sm"
              onClick={() => {
                setMobileOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label={l(UI_STRINGS.nav.menuClose)}
            >
              <PixelIcon name="close" size={16} />
            </PixelButton>
          </div>

          <ul className="flex flex-col gap-3 my-6">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`font-pixel text-[14px] min-h-[48px] px-4 py-3 flex items-center justify-between border-2 border-[#F3F1F4] ${
                    activeSection === item.id
                      ? 'bg-[var(--yellow)] text-[#141414]'
                      : 'bg-transparent text-[#F3F1F4]'
                  }`}
                >
                  <span>{l(UI_STRINGS.nav[item.key])}</span>
                  {activeSection === item.id && <span aria-hidden="true">◄</span>}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4 border-t-4 border-[#F3F1F4] pt-4">
            <a
              href={cvHref}
              download
              onClick={() => setMobileOpen(false)}
              className="font-pixel text-[12px] min-h-[48px] px-4 py-3 inline-flex items-center justify-center gap-2 bg-[var(--blue)] text-[#FFFFFF] pixel-box-sm"
            >
              <PixelIcon name="download" size={16} />
              <span>{l(UI_STRINGS.hero.downloadCv)}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
