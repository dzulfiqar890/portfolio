export type Language = 'id' | 'en';
export type ThemeMode = 'day' | 'night';
export type QualityTier = 'high' | 'medium' | 'low';

export interface LocalizedString {
  id: string;
  en: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix?: string;
  label: LocalizedString;
}

export interface ProfileData {
  name: string;
  monogram: string;
  role: LocalizedString;
  tagline: LocalizedString;
  location: LocalizedString;
  availability: 'open' | 'busy';
  availabilityText: LocalizedString;
  stats: StatItem[];
  marqueeRoles: LocalizedString[];
  cvPaths: {
    id: string;
    en: string;
  };
  profileImage: {
    src: string;
    alt: LocalizedString;
  };
}

export type TechCategory = 'All' | 'Frontend' | 'Backend' | 'Database' | 'Tools' | 'Design' | 'Other';

export interface TechItem {
  id: string;
  name: string;
  category: Exclude<TechCategory, 'All'>;
  level: 1 | 2 | 3 | 4 | 5;
  colorToken: 'blue' | 'pink' | 'yellow' | 'sky' | 'grass' | 'violet';
  iconKey: string;
}

export type ExperienceType = 'work' | 'internship' | 'organization' | 'freelance';

export interface ExperienceItem {
  id: string;
  role: LocalizedString;
  org: string;
  location: LocalizedString;
  period: LocalizedString;
  type: ExperienceType;
  achievements: LocalizedString[];
  technologies: string[];
}

export interface CertificationItem {
  id: string;
  title: LocalizedString;
  issuer: string;
  date: string;
  credentialId?: string;
  verificationUrl?: string;
  image: string;
  category: string;
}

export type ProjectCategory = 'All' | 'Web' | 'Mobile' | 'Game' | 'Data' | 'Other';
export type CartridgeColor = 'blue' | 'pink' | 'yellow' | 'violet' | 'grass';

export interface ProjectCaseStudy {
  problem: LocalizedString;
  solution: LocalizedString;
  result: LocalizedString;
}

export interface ProjectItem {
  id: string;
  title: LocalizedString;
  summary: LocalizedString;
  role: LocalizedString;
  year: string;
  category: Exclude<ProjectCategory, 'All'>;
  technologies: string[];
  demoUrl?: string;
  sourceUrl?: string;
  coverImage: string;
  galleryImages: string[];
  caseStudy?: ProjectCaseStudy;
  cartridgeColor: CartridgeColor;
}

export interface ContactLink {
  id: 'email' | 'linkedin' | 'github' | 'whatsapp' | 'instagram';
  label: string;
  value: string;
  href: string;
}

export interface ContactData {
  heading: LocalizedString;
  email: string;
  links: ContactLink[];
}

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  src?: string; // Undefined for built-in Web Audio chiptune
  isBuiltIn?: boolean;
  license: string;
  creditUrl?: string;
}

export interface ChatFAQItem {
  id: string;
  keywords: string[];
  question: LocalizedString;
  answer: LocalizedString;
  action?: {
    label: LocalizedString;
    type: 'scroll' | 'cv' | 'link';
    target: string;
  };
}

export interface ChatConfig {
  botName: string;
  greeting: LocalizedString;
  fallbackReply: LocalizedString;
  faqs: ChatFAQItem[];
}
