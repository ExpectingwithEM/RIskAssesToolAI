'use client';

import type { RiskClassification } from '@/types/assessment';
import { getClassificationDisplay } from '@/lib/scoring';

interface RiskBadgeProps {
  classification: RiskClassification;
  size?: 'sm' | 'md' | 'lg';
}

export default function RiskBadge({ classification, size = 'md' }: RiskBadgeProps) {
  const display = getClassificationDisplay(classification);

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-2',
  };

  return (
    <span className={`inline-block font-bold rounded-full border ${display.bgClass} ${sizeClasses[size]}`}>
      {display.label}
    </span>
  );
}
