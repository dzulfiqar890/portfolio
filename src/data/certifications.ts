import type { CertificationItem } from '@/types/portfolio';

// TODO: Replace with real certifications from CONTENT.md
export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'cert-1',
    title: { id: 'Sertifikasi Contoh 1 (TODO)', en: 'Sample Certification 1 (TODO)' },
    issuer: 'Issuer Name (TODO)',
    date: '2025-03',
    credentialId: 'CERT-001-TODO',
    image: '/images/placeholder-cert.svg',
    category: 'Frontend',
  },
  {
    id: 'cert-2',
    title: { id: 'Sertifikasi Contoh 2 (TODO)', en: 'Sample Certification 2 (TODO)' },
    issuer: 'Issuer Name (TODO)',
    date: '2024-11',
    credentialId: 'CERT-002-TODO',
    image: '/images/placeholder-cert.svg',
    category: 'Design',
  },
  {
    id: 'cert-3',
    title: { id: 'Sertifikasi Contoh 3 (TODO)', en: 'Sample Certification 3 (TODO)' },
    issuer: 'Issuer Name (TODO)',
    date: '2024-06',
    credentialId: 'CERT-003-TODO',
    image: '/images/placeholder-cert.svg',
    category: 'Backend',
  },
];
