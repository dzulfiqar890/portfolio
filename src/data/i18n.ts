import type { Language, LocalizedString } from '@/types/portfolio';

export const UI_STRINGS = {
  siteTitle: {
    id: 'Nama Anda | Pixel Portfolio (TODO)',
    en: 'Your Name | Pixel Portfolio (TODO)',
  },
  nav: {
    home: { id: 'Beranda', en: 'Home' },
    tech: { id: 'Tech Stack', en: 'Tech Stack' },
    experience: { id: 'Pengalaman', en: 'Experience' },
    certifications: { id: 'Sertifikasi', en: 'Certifications' },
    projects: { id: 'Proyek', en: 'Projects' },
    contact: { id: 'Kontak', en: 'Contact' },
    letsTalk: { id: 'Hubungi', en: "Let's Talk" },
    menuOpen: { id: 'Buka menu', en: 'Open menu' },
    menuClose: { id: 'Tutup menu', en: 'Close menu' },
    themeDay: { id: 'Ganti ke mode malam', en: 'Switch to night theme' },
    themeNight: { id: 'Ganti ke mode siang', en: 'Switch to day theme' },
    soundOn: { id: 'Matikan suara', en: 'Mute sound' },
    soundOff: { id: 'Nyalakan suara', en: 'Enable sound' },
    languageSwitch: { id: 'Ganti bahasa', en: 'Switch language' },
  },
  boot: {
    loading: { id: 'MEMUAT...', en: 'LOADING...' },
    soundPrompt: { id: 'PILIH MODE AUDIO', en: 'SELECT AUDIO MODE' },
    soundOn: { id: 'SOUND ON', en: 'SOUND ON' },
    soundOff: { id: 'SOUND OFF', en: 'SOUND OFF' },
    skipHint: { id: 'Tekan ESC atau klik untuk lewati', en: 'Press ESC or click to skip' },
  },
  hero: {
    pressStart: { id: 'Press Start', en: 'Press Start' },
    downloadCv: { id: 'Unduh CV', en: 'Download CV' },
    scrollDown: { id: 'Gulir ke bawah', en: 'Scroll down' },
  },
  carousel: {
    before: { id: 'SEBELUMNYA', en: 'BEFORE' },
    next: { id: 'BERIKUTNYA', en: 'NEXT' },
  },
  sections: {
    techTitle: { id: 'TECH STACK', en: 'TECH STACK' },
    expTitle: { id: 'PENGALAMAN', en: 'EXPERIENCE' },
    certTitle: { id: 'SERTIFIKASI', en: 'CERTIFICATIONS' },
    projTitle: { id: 'PROYEK', en: 'PROJECTS' },
    contactTitle: { id: 'Player 2 join?', en: 'Player 2 join?' },
  },
  common: {
    all: { id: 'Semua', en: 'All' },
    close: { id: 'Tutup', en: 'Close' },
    copied: { id: 'TERSALIN!', en: 'COPIED!' },
    copyEmail: { id: 'Salin Email', en: 'Copy Email' },
    detail: { id: 'Detail', en: 'Detail' },
    liveDemo: { id: 'Demo Langsung', en: 'Live Demo' },
    sourceCode: { id: 'Kode Sumber', en: 'Source' },
    verify: { id: 'Verifikasi', en: 'Verify' },
    achievementUnlocked: { id: 'ACHIEVEMENT UNLOCKED', en: 'ACHIEVEMENT UNLOCKED' },
    backToTop: { id: 'Kembali ke atas', en: 'Back to top' },
  },
} as const;

export function getLocalized(str: LocalizedString, lang: Language): string {
  return str[lang];
}
