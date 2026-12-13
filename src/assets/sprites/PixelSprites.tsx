import React from 'react';

export function PixelCloud({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 24"
      fill="currentColor"
      aria-hidden="true"
      className={`pixel-render ${className}`}
    >
      <rect x="16" y="4" width="24" height="4" />
      <rect x="12" y="8" width="36" height="4" />
      <rect x="4" y="12" width="52" height="4" />
      <rect x="0" y="16" width="64" height="4" />
      <rect x="8" y="20" width="48" height="4" />
    </svg>
  );
}

export function PixelSticker({
  kind,
  className = '',
}: {
  kind: 'heart' | 'alien' | 'star';
  className?: string;
}) {
  if (kind === 'heart') {
    return (
      <svg
        width="36"
        height="36"
        viewBox="0 0 16 16"
        aria-hidden="true"
        className={`pixel-render ${className}`}
      >
        <path
          d="M2 4h1V3h3v1h1v1h2V4h1V3h3v1h1v4h-1v2h-2v2H9v2H7v-2H5v-2H3V8H2V4z"
          fill="#FF3E9E"
        />
        <rect x="4" y="5" width="2" height="2" fill="#FFFFFF" />
      </svg>
    );
  }

  if (kind === 'alien') {
    return (
      <svg
        width="40"
        height="40"
        viewBox="0 0 16 16"
        aria-hidden="true"
        className={`pixel-render ${className}`}
      >
        <rect x="4" y="2" width="2" height="2" fill="#3FBF4A" />
        <rect x="10" y="2" width="2" height="2" fill="#3FBF4A" />
        <rect x="4" y="4" width="8" height="2" fill="#3FBF4A" />
        <rect x="2" y="6" width="12" height="4" fill="#3FBF4A" />
        <rect x="4" y="7" width="2" height="2" fill="#141414" />
        <rect x="10" y="7" width="2" height="2" fill="#141414" />
        <rect x="3" y="10" width="10" height="2" fill="#3FBF4A" />
        <rect x="3" y="12" width="2" height="2" fill="#3FBF4A" />
        <rect x="11" y="12" width="2" height="2" fill="#3FBF4A" />
      </svg>
    );
  }

  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`pixel-render ${className}`}
    >
      <rect x="7" y="1" width="2" height="14" fill="#FFEF5E" />
      <rect x="1" y="7" width="14" height="2" fill="#FFEF5E" />
      <rect x="5" y="5" width="6" height="6" fill="#FFEF5E" />
      <rect x="7" y="7" width="2" height="2" fill="#141414" />
    </svg>
  );
}

export function PixelDeskIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 120"
      aria-hidden="true"
      className={`w-full h-auto pixel-render ${className}`}
    >
      {/* Desk */}
      <rect x="16" y="84" width="128" height="10" fill="#141414" />
      <rect x="20" y="86" width="120" height="6" fill="#FFEF5E" />
      <rect x="24" y="94" width="10" height="22" fill="#141414" />
      <rect x="126" y="94" width="10" height="22" fill="#141414" />

      {/* Laptop */}
      <rect x="52" y="52" width="56" height="32" fill="#141414" />
      <rect x="56" y="56" width="48" height="24" fill="#3A2CFF" />
      <rect x="60" y="60" width="20" height="4" fill="#FFEF5E" />
      <rect x="60" y="68" width="32" height="4" fill="#FF3E9E" />
      <rect x="44" y="80" width="72" height="4" fill="#F3F1F4" />

      {/* Coffee Mug */}
      <rect x="118" y="68" width="14" height="16" fill="#FF3E9E" />
      <rect x="132" y="72" width="4" height="8" fill="#141414" />
      <rect x="122" y="60" width="2" height="4" fill="#FFFFFF" />
      <rect x="126" y="58" width="2" height="4" fill="#FFFFFF" />

      {/* Plant */}
      <rect x="26" y="70" width="14" height="14" fill="#A445F0" />
      <rect x="28" y="58" width="10" height="12" fill="#3FBF4A" />
      <rect x="24" y="62" width="4" height="6" fill="#3FBF4A" />
      <rect x="38" y="62" width="4" height="6" fill="#3FBF4A" />
    </svg>
  );
}
