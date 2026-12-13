import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Silkscreen"', 'monospace'],
        pixel: ['"Press Start 2P"', 'monospace'],
        body: ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
