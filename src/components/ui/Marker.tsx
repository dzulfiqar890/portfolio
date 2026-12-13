import React from 'react';

interface MarkerProps {
  text: string;
  variant?: 'pink' | 'yellow';
}

export function Marker({ text, variant = 'pink' }: MarkerProps) {
  const parts = text.split(/(\[\[.*?\]\])/g);
  const cls = variant === 'yellow' ? 'marker-yellow' : 'marker';

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('[[') && part.endsWith(']]')) {
          return (
            <mark key={idx} className={cls}>
              {part.slice(2, -2)}
            </mark>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}
