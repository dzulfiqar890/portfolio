import type { ProjectItem } from '@/types/portfolio';

// TODO: Replace with real projects from CONTENT.md
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-1',
    title: { id: 'Proyek Contoh 1 (TODO)', en: 'Sample Project 1 (TODO)' },
    summary: {
      id: 'Ringkasan proyek sementara untuk demonstrasi tata letak kartrid.',
      en: 'Temporary project summary for cartridge layout demonstration.',
    },
    role: { id: 'Frontend Developer', en: 'Frontend Developer' },
    year: '2026',
    category: 'Web',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    coverImage: '/images/placeholder-project.svg',
    galleryImages: ['/images/placeholder-project.svg'],
    cartridgeColor: 'blue',
    caseStudy: {
      problem: { id: 'Deskripsi masalah proyek (TODO).', en: 'Project problem description (TODO).' },
      solution: { id: 'Deskripsi solusi proyek (TODO).', en: 'Project solution description (TODO).' },
      result: { id: 'Hasil terukur proyek (TODO).', en: 'Measurable project result (TODO).' },
    },
  },
  {
    id: 'proj-2',
    title: { id: 'Proyek Contoh 2 (TODO)', en: 'Sample Project 2 (TODO)' },
    summary: {
      id: 'Ringkasan proyek sementara kedua dengan tema berbeda.',
      en: 'Second temporary project summary with a different theme.',
    },
    role: { id: 'UI Designer', en: 'UI Designer' },
    year: '2025',
    category: 'Game',
    technologies: ['React', 'Three.js', 'Web Audio'],
    coverImage: '/images/placeholder-project.svg',
    galleryImages: ['/images/placeholder-project.svg'],
    cartridgeColor: 'yellow',
  },
];
