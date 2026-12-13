'use client';

import React, { useEffect, useRef } from 'react';
import { PixelButton } from '@/components/ui/PixelButton';
import { PixelIcon } from '@/components/ui/PixelIcon';
import { useApp } from '@/context/AppContext';
import { UI_STRINGS } from '@/data/i18n';

interface PixelModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function PixelModal({ open, onClose, title, children }: PixelModalProps) {
  const { l } = useApp();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141414]/80"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="w-full max-w-[680px] max-h-[90dvh] overflow-y-auto pixel-box bg-[var(--paper)] text-[var(--ink)]"
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3 border-b-4 border-[var(--ink)] bg-[var(--yellow)] text-[#141414]">
          <h3 className="font-pixel text-[12px] sm:text-[14px]">{title}</h3>
          <PixelButton
            variant="ghost"
            size="sm"
            sfx="close"
            onClick={onClose}
            aria-label={l(UI_STRINGS.common.close)}
          >
            <PixelIcon name="close" size={16} />
          </PixelButton>
        </div>
        <div className="p-4 sm:p-6">{children}</div>
      </div>
    </div>
  );
}
