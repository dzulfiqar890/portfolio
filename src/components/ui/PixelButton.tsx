import React from 'react';

type ButtonVariant = 'primary' | 'accent' | 'ghost' | 'yellow';
type ButtonSize = 'sm' | 'md' | 'lg';

interface PixelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  sfx?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-[var(--blue)] text-[#FFFFFF] hover:brightness-110',
  accent: 'bg-[var(--pink)] text-[#141414] hover:brightness-110',
  yellow: 'bg-[var(--yellow)] text-[#141414] hover:brightness-105',
  ghost: 'bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--yellow)] hover:text-[#141414]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-3 py-2 text-[12px]',
  md: 'min-h-[48px] px-5 py-3 text-[12px] sm:text-[14px]',
  lg: 'min-h-[52px] px-6 py-4 text-[14px]',
};

export function PixelButton({
  variant = 'primary',
  size = 'md',
  sfx = 'click',
  className = '',
  children,
  type = 'button',
  ...props
}: PixelButtonProps) {
  return (
    <button
      type={type}
      data-sfx={sfx}
      className={`font-pixel inline-flex items-center justify-center gap-2 uppercase tracking-normal select-none pixel-box-sm pixel-btn-press disabled:opacity-45 disabled:pointer-events-none ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
