import React from 'react';

interface PixelTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export function PixelTextarea({
  label,
  error,
  id,
  className = '',
  ...props
}: PixelTextareaProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="font-pixel text-[12px] uppercase">
        {label}
      </label>
      <textarea
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`w-full min-h-[120px] px-4 py-3 font-body text-[16px] bg-[var(--paper)] text-[var(--ink)] border-4 ${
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
