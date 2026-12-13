import type { ChatConfig } from '@/types/portfolio';

// TODO: Customize FAQ answers in CONTENT.md
export const CHAT_CONFIG: ChatConfig = {
  botName: 'Pixel Bot',
  greeting: {
    id: 'Halo! Saya Pixel Bot (versi demo). Ada yang ingin ditanyakan soal portofolio ini?',
    en: 'Hello! I am Pixel Bot (demo version). Want to ask anything about this portfolio?',
  },
  fallbackReply: {
    id: 'Saya adalah bot demo berbasis aturan. Coba tanyakan tentang proyek, keahlian, kontak, atau CV.',
    en: 'I am a rule-based demo bot. Try asking about projects, skills, contact, or CV.',
  },
  faqs: [
    {
      id: 'faq-projects',
      keywords: ['project', 'proyek', 'karya', 'portfolio', 'work'],
      question: { id: 'Lihat proyek', en: 'View projects' },
      answer: {
        id: 'Anda dapat melihat seluruh kartrid proyek interaktif di bagian Proyek.',
        en: 'You can browse all interactive project cartridges in the Projects section.',
      },
      action: {
        label: { id: 'Ke Seksi Proyek', en: 'Go to Projects' },
        type: 'scroll',
        target: '#projects',
      },
    },
    {
      id: 'faq-skills',
      keywords: ['skill', 'tech', 'stack', 'keahlian', 'teknologi'],
      question: { id: 'Apa saja keahlianmu?', en: 'What skills do you have?' },
      answer: {
        id: 'Teknologi utama meliputi React, Next.js, TypeScript, Tailwind CSS, dan lainnya di bagian Tech Stack.',
        en: 'Core technologies include React, Next.js, TypeScript, Tailwind CSS, and more in the Tech Stack section.',
      },
      action: {
        label: { id: 'Lihat Tech Stack', en: 'View Tech Stack' },
        type: 'scroll',
        target: '#tech-stack',
      },
    },
    {
      id: 'faq-contact',
      keywords: ['contact', 'kontak', 'email', 'hire', 'hubungi'],
      question: { id: 'Bagaimana cara menghubungi?', en: 'How to contact' },
      answer: {
        id: 'Anda bisa mengirim pesan langsung atau menyalin alamat email di bagian Kontak.',
        en: 'You can send a message directly or copy the email address in the Contact section.',
      },
      action: {
        label: { id: 'Ke Seksi Kontak', en: 'Go to Contact' },
        type: 'scroll',
        target: '#contact',
      },
    },
    {
      id: 'faq-cv',
      keywords: ['cv', 'resume', 'unduh', 'download'],
      question: { id: 'Unduh CV', en: 'Download CV' },
      answer: {
        id: 'Silakan unduh file CV sesuai bahasa aktif melalui tombol di bawah ini.',
        en: 'You can download the CV in the active language using the button below.',
      },
      action: {
        label: { id: 'Unduh CV', en: 'Download CV' },
        type: 'cv',
        target: 'cv',
      },
    },
  ],
};
