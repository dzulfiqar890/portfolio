'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Language, LocalizedString, QualityTier, ThemeMode } from '@/types/portfolio';
import { getLocalized, UI_STRINGS } from '@/data/i18n';
import { useQualityTier } from '@/hooks/useQualityTier';

interface AppContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  language: Language;
  toggleLanguage: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  toggleSound: () => void;
  qualityTier: QualityTier;
  downgradeTier: (tier: QualityTier) => void;
  debugMode: boolean;
  l: (str: LocalizedString) => string;
  isWipingTheme: boolean;
  isSwitchingLang: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>('day');
  const [language, setLanguage] = useState<Language>('en');
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(false);
  const [isWipingTheme, setIsWipingTheme] = useState(false);
  const [isSwitchingLang, setIsSwitchingLang] = useState(false);
  const { tier: qualityTier, downgradeTier, debugMode } = useQualityTier();

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('pixel-portfolio-theme');
      if (savedTheme === 'day' || savedTheme === 'night') {
        setTheme(savedTheme);
      } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setTheme('night');
      }

      const savedLang = localStorage.getItem('pixel-portfolio-lang');
      if (savedLang === 'id' || savedLang === 'en') {
        setLanguage(savedLang);
      } else {
        const navLang = navigator.language.toLowerCase();
        setLanguage(navLang.startsWith('id') ? 'id' : 'en');
      }

      const savedSound = localStorage.getItem('pixel-portfolio-sound');
      if (savedSound === 'true') {
        setSoundEnabledState(false); // Audio always starts off on fresh load until user interaction
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'night' ? '#1B1830' : '#F3F1F4');
    }
    try {
      localStorage.setItem('pixel-portfolio-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = getLocalized(UI_STRINGS.siteTitle, language);
    try {
      localStorage.setItem('pixel-portfolio-lang', language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  const toggleTheme = useCallback(() => {
    setIsWipingTheme(true);
    setTheme((prev) => (prev === 'day' ? 'night' : 'day'));
    window.setTimeout(() => setIsWipingTheme(false), 360);
  }, []);

  const toggleLanguage = useCallback(() => {
    setIsSwitchingLang(true);
    setLanguage((prev) => (prev === 'id' ? 'en' : 'id'));
    window.setTimeout(() => setIsSwitchingLang(false), 240);
  }, []);

  const setSoundEnabled = useCallback((enabled: boolean) => {
    setSoundEnabledState(enabled);
    try {
      localStorage.setItem('pixel-portfolio-sound', String(enabled));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled(!soundEnabled);
  }, [soundEnabled, setSoundEnabled]);

  const l = useCallback((str: LocalizedString) => getLocalized(str, language), [language]);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        language,
        toggleLanguage,
        soundEnabled,
        setSoundEnabled,
        toggleSound,
        qualityTier,
        downgradeTier,
        debugMode,
        l,
        isWipingTheme,
        isSwitchingLang,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
