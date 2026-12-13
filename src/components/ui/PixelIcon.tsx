import React from 'react';

export type PixelIconName =
  | 'sun'
  | 'moon'
  | 'volume-on'
  | 'volume-off'
  | 'arrow-left'
  | 'arrow-right'
  | 'arrow-up'
  | 'arrow-down'
  | 'close'
  | 'menu'
  | 'download'
  | 'heart'
  | 'star'
  | 'mail'
  | 'copy'
  | 'check'
  | 'play'
  | 'pause'
  | 'music'
  | 'chat'
  | 'code'
  | 'external';

interface PixelIconProps {
  name: PixelIconName;
  size?: number;
  className?: string;
}

const ICON_PATHS: Record<PixelIconName, React.ReactNode> = {
  sun: (
    <>
      <rect x="6" y="6" width="4" height="4" />
      <rect x="7" y="1" width="2" height="3" />
      <rect x="7" y="12" width="2" height="3" />
      <rect x="1" y="7" width="3" height="2" />
      <rect x="12" y="7" width="3" height="2" />
      <rect x="3" y="3" width="2" height="2" />
      <rect x="11" y="3" width="2" height="2" />
      <rect x="3" y="11" width="2" height="2" />
      <rect x="11" y="11" width="2" height="2" />
    </>
  ),
  moon: (
    <>
      <rect x="6" y="2" width="4" height="2" />
      <rect x="10" y="3" width="2" height="2" />
      <rect x="4" y="4" width="4" height="2" />
      <rect x="3" y="6" width="3" height="4" />
      <rect x="4" y="10" width="4" height="2" />
      <rect x="10" y="11" width="2" height="2" />
      <rect x="6" y="12" width="4" height="2" />
    </>
  ),
  'volume-on': (
    <>
      <path d="M2 6h3l4-3v10L5 10H2V6z" />
      <rect x="11" y="5" width="2" height="6" />
      <rect x="13" y="3" width="2" height="10" />
    </>
  ),
  'volume-off': (
    <>
      <path d="M2 6h3l4-3v10L5 10H2V6z" />
      <rect x="11" y="5" width="2" height="2" />
      <rect x="13" y="7" width="2" height="2" />
      <rect x="11" y="9" width="2" height="2" />
      <rect x="13" y="5" width="2" height="2" />
    </>
  ),
  'arrow-left': <path d="M10 3v2H8v2H6v2h2v2h2v2h2V3h-2z" />,
  'arrow-right': <path d="M4 3v10h2v-2h2V9h2V7H8V5H6V3H4z" />,
  'arrow-up': <path d="M7 3L2 8h3v5h4V8h3L7 3z" />,
  'arrow-down': <path d="M5 3v5H2l5 5 5-5H9V3H5z" />,
  close: (
    <>
      <rect x="3" y="3" width="2" height="2" />
      <rect x="5" y="5" width="2" height="2" />
      <rect x="7" y="7" width="2" height="2" />
      <rect x="9" y="9" width="2" height="2" />
      <rect x="11" y="11" width="2" height="2" />
      <rect x="11" y="3" width="2" height="2" />
      <rect x="9" y="5" width="2" height="2" />
      <rect x="5" y="9" width="2" height="2" />
      <rect x="3" y="11" width="2" height="2" />
    </>
  ),
  menu: (
    <>
      <rect x="2" y="3" width="12" height="2" />
      <rect x="2" y="7" width="12" height="2" />
      <rect x="2" y="11" width="12" height="2" />
    </>
  ),
  download: (
    <>
      <rect x="7" y="2" width="2" height="7" />
      <rect x="5" y="7" width="6" height="2" />
      <rect x="6" y="9" width="4" height="2" />
      <rect x="2" y="12" width="12" height="2" />
    </>
  ),
  heart: (
    <path d="M3 3h3v1h1v1h2V4h1V3h3v1h1v4h-1v2h-2v2H9v2H7v-2H5v-2H3V8H2V4h1V3z" />
  ),
  star: (
    <>
      <rect x="7" y="1" width="2" height="14" />
      <rect x="1" y="7" width="14" height="2" />
      <rect x="5" y="5" width="6" height="6" />
    </>
  ),
  mail: (
    <>
      <rect x="1" y="3" width="14" height="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="3" y="5" width="2" height="2" />
      <rect x="5" y="7" width="2" height="2" />
      <rect x="7" y="8" width="2" height="2" />
      <rect x="9" y="7" width="2" height="2" />
      <rect x="11" y="5" width="2" height="2" />
    </>
  ),
  copy: (
    <>
      <rect x="2" y="5" width="8" height="9" />
      <rect x="6" y="2" width="8" height="2" />
      <rect x="12" y="4" width="2" height="7" />
    </>
  ),
  check: (
    <>
      <rect x="2" y="8" width="2" height="2" />
      <rect x="4" y="10" width="2" height="2" />
      <rect x="6" y="8" width="2" height="2" />
      <rect x="8" y="6" width="2" height="2" />
      <rect x="10" y="4" width="2" height="2" />
      <rect x="12" y="2" width="2" height="2" />
    </>
  ),
  play: <path d="M4 2v12l9-6-9-6z" />,
  pause: (
    <>
      <rect x="4" y="3" width="3" height="10" />
      <rect x="9" y="3" width="3" height="10" />
    </>
  ),
  music: (
    <>
      <rect x="6" y="2" width="7" height="2" />
      <rect x="6" y="4" width="2" height="8" />
      <rect x="11" y="4" width="2" height="6" />
      <rect x="3" y="10" width="4" height="4" />
      <rect x="9" y="8" width="4" height="4" />
    </>
  ),
  chat: (
    <path d="M2 2h12v9H7l-3 3v-3H2V2z" />
  ),
  code: (
    <>
      <rect x="4" y="5" width="2" height="2" />
      <rect x="2" y="7" width="2" height="2" />
      <rect x="4" y="9" width="2" height="2" />
      <rect x="10" y="5" width="2" height="2" />
      <rect x="12" y="7" width="2" height="2" />
      <rect x="10" y="9" width="2" height="2" />
      <rect x="7" y="4" width="2" height="8" />
    </>
  ),
  external: (
    <>
      <rect x="2" y="4" width="6" height="2" />
      <rect x="2" y="6" width="2" height="8" />
      <rect x="4" y="12" width="8" height="2" />
      <rect x="10" y="8" width="2" height="4" />
      <rect x="8" y="2" width="6" height="2" />
      <rect x="12" y="4" width="2" height="4" />
      <rect x="9" y="5" width="2" height="2" />
    </>
  ),
};

export function PixelIcon({ name, size = 16, className = '' }: PixelIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={`inline-block shrink-0 pixel-render ${className}`}
    >
      {ICON_PATHS[name]}
    </svg>
  );
}
