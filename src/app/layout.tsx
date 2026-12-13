import type { Metadata, Viewport } from 'next';
import '@fontsource/silkscreen/700.css';
import '@fontsource/press-start-2p/400.css';
import '@fontsource/space-mono/400.css';
import '@fontsource/space-mono/700.css';
import { AppProvider } from '@/context/AppContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'Your Name | Pixel Portfolio (TODO)',
  description: 'Personal pixel-art portfolio website built with Next.js and Tailwind CSS.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F3F1F4' },
    { media: '(prefers-color-scheme: dark)', color: '#1B1830' },
  ],
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('pixel-portfolio-theme');
    var theme = saved === 'day' || saved === 'night'
      ? saved
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day');
    document.documentElement.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'night' ? '#1B1830' : '#F3F1F4');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
