import React from 'react';

interface NewBadgeProps {
  show?: boolean;
  className?: string;
}

export function NewBadge({ show = true, className = '' }: NewBadgeProps) {
  if (!show) return null;

  return (
    <span
      className={`bg-[#dd4b39] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-[2px] uppercase tracking-wider shrink-0 ${className}`}
    >
      NEW
    </span>
  );
}
