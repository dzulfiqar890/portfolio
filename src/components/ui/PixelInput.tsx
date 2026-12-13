import React from 'react';

interface PixelInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function PixelInput({
  label,
  error,
  id,
  className = '',
  ...props
}: PixelInputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="font-pixel text-[12px] uppercase">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`w-full min-h-[48px] px-4 py-3 font-body text-[16px] bg-[var(--paper)] text-[var(--ink)] border-4 ${
          error ? 'border-[var(--danger)]' : 'border-[var(--ink)]'
        } ${className}`}
        {...props}
      />
      {error && (
        <span id={`${inputId}-error`} className="font-body text-[14px] text-[var(--danger)] font-bold">
          {error}
        </span>
      )}
    </div>
  );
}
