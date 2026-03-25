'use client';

import type { AutoRedTrigger } from '@/types/assessment';

interface AutoRedAlertProps {
  triggers: AutoRedTrigger[];
}

export default function AutoRedAlert({ triggers }: AutoRedAlertProps) {
  if (triggers.length === 0) return null;

  return (
    <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6 mb-6">
      <h3 className="text-lg font-bold text-red-800 mb-4">
        Absolute Contraindications Identified
      </h3>
      <p className="text-red-700 text-sm mb-4">
        One or more absolute contraindications to homebirth have been identified. Hospital-based
        birth is strongly advised. The following conditions require hospital-level resources that
        cannot be replicated in a home setting:
      </p>
      <ul className="space-y-3">
        {triggers.map((trigger, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="text-red-600 mt-0.5 flex-shrink-0 text-lg">&#x26A0;</span>
            <div>
              <p className="font-semibold text-red-800 text-sm">{trigger.description}</p>
              <p className="text-red-700 text-xs mt-0.5">{trigger.clinical_text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
