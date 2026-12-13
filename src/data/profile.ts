import type { ProfileData } from '@/types/portfolio';

// TODO: Replace placeholder values below with real data from CONTENT.md
export const PROFILE_DATA: ProfileData = {
  name: 'YOUR NAME', // TODO: fill real name
  monogram: 'YN', // TODO: 2-3 letter monogram
  role: {
    id: 'Frontend Developer & Desainer UI', // TODO: review translation
    en: 'Frontend Developer & UI Designer',
  },
  tagline: {
    id: 'Saya membangun [[antarmuka web yang cepat]] dan berkarakter.', // TODO: review translation
    en: 'I build [[fast and memorable]] web interfaces.',
  },
  location: {
    id: 'Kota, Negara (TODO)',
    en: 'City, Country (TODO)',
  },
  availability: 'open',
  availabilityText: {
    id: 'Terbuka untuk peluang kerja & kolaborasi (TODO)',
    en: 'Open to opportunities & collaboration (TODO)',
  },
  stats: [
    {
      id: 'years',
      value: 2,
      suffix: '+',
      label: { id: 'Tahun Pengalaman', en: 'Years Experience' },
    },
    {
      id: 'projects',
      value: 8,
      suffix: '+',
      label: { id: 'Proyek Selesai', en: 'Projects Built' },
    },
    {
      id: 'certs',
      value: 5,
      suffix: '',
      label: { id: 'Sertifikasi', en: 'Certifications' },
    },
    {
      id: 'tech',
      value: 12,
      suffix: '+',
      label: { id: 'Teknologi', en: 'Technologies' },
    },
  ],
  marqueeRoles: [
    { id: 'Frontend', en: 'Frontend' },
    { id: 'UI Design', en: 'UI Design' },
    { id: 'Web 3D', en: 'Web 3D' },
    { id: 'Pixel Craft', en: 'Pixel Craft' },
  ],
  cvPaths: {
    id: '/cv/cv-id.pdf',
    en: '/cv/cv-en.pdf',
  },
  profileImage: {
    src: '/images/profile.png',
    alt: {
      id: 'Foto profil pemilik portofolio',
      en: 'Portfolio owner profile portrait',
    },
  },
};
