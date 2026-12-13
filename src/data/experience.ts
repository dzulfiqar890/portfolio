import type { ExperienceItem } from '@/types/portfolio';

// TODO: Replace with real experience entries from CONTENT.md (newest first)
export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: { id: 'Frontend Developer (TODO)', en: 'Frontend Developer (TODO)' },
    org: 'Company Name (TODO)',
    location: { id: 'Kota, Negara', en: 'City, Country' },
    period: { id: '2025 - Sekarang', en: '2025 - Present' },
    type: 'work',
    achievements: [
      {
        id: 'Pencapaian contoh 1 yang akan diisi data asli (TODO).',
        en: 'Placeholder achievement 1 to be replaced with real impact (TODO).',
      },
      {
        id: 'Pencapaian contoh 2 yang akan diisi data asli (TODO).',
        en: 'Placeholder achievement 2 to be replaced with real impact (TODO).',
      },
      {
        id: 'Pencapaian contoh 3 yang akan diisi data asli (TODO).',
        en: 'Placeholder achievement 3 to be replaced with real impact (TODO).',
      },
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'exp-2',
    role: { id: 'Magang Web Developer (TODO)', en: 'Web Developer Intern (TODO)' },
    org: 'Studio Name (TODO)',
    location: { id: 'Remote', en: 'Remote' },
    period: { id: '2024 - 2025', en: '2024 - 2025' },
    type: 'internship',
    achievements: [
      {
        id: 'Pencapaian contoh magang 1 (TODO).',
        en: 'Placeholder internship achievement 1 (TODO).',
      },
      {
        id: 'Pencapaian contoh magang 2 (TODO).',
        en: 'Placeholder internship achievement 2 (TODO).',
      },
      {
        id: 'Pencapaian contoh magang 3 (TODO).',
        en: 'Placeholder internship achievement 3 (TODO).',
      },
    ],
    technologies: ['React', 'JavaScript', 'Git'],
  },
];
