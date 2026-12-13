import type { ContactData } from '@/types/portfolio';

// TODO: Replace with real contact links from CONTENT.md
export const CONTACT_DATA: ContactData = {
  heading: {
    id: 'Player 2 join?',
    en: 'Player 2 join?',
  },
  email: 'hello@example.com', // TODO: fill real email
  links: [
    {
      id: 'email',
      label: 'Email',
      value: 'hello@example.com',
      href: 'mailto:hello@example.com',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/username',
      href: 'https://linkedin.com',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/username',
      href: 'https://github.com',
    },
  ],
};
