import type { TechItem } from '@/types/portfolio';

// TODO: Replace with real tech stack items from CONTENT.md
export const TECH_STACK_DATA: TechItem[] = [
  { id: 'react', name: 'React', category: 'Frontend', level: 4, colorToken: 'blue', iconKey: 'code' },
  { id: 'nextjs', name: 'Next.js', category: 'Frontend', level: 4, colorToken: 'pink', iconKey: 'layers' },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend', level: 4, colorToken: 'sky', iconKey: 'terminal' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', level: 4, colorToken: 'yellow', iconKey: 'palette' },
  { id: 'nodejs', name: 'Node.js', category: 'Backend', level: 3, colorToken: 'grass', iconKey: 'server' },
  { id: 'postgres', name: 'PostgreSQL', category: 'Database', level: 3, colorToken: 'violet', iconKey: 'database' },
  { id: 'git', name: 'Git', category: 'Tools', level: 4, colorToken: 'pink', iconKey: 'git' },
  { id: 'figma', name: 'Figma', category: 'Design', level: 3, colorToken: 'yellow', iconKey: 'grid' },
];
