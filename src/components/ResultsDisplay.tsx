'use client';

import type { ScoringResult, ProviderOverride } from '@/types/assessment';
import { getClassificationDisplay } from '@/lib/scoring';
import RiskBadge from './RiskBadge';
import AutoRedAlert from './AutoRedAlert';

interface ResultsDisplayProps {
  result: ScoringResult;
  patientId: string;
  providerOverride?: ProviderOverride;
}

export default function ResultsDisplay({ result, patientId, providerOverride }: ResultsDisplayProps) {
  const display = getClassificationDisplay(
    providerOverride?.provider_override
      ? providerOverride.override_classification!
      : result.classification
  );

  const allFactors = result.sectionScores.flatMap((s) =>
    s.factors.map((f) => ({ ...f, sectionName: s.name }))
  );

  return (
    <div className="max-w-3xl mx-auto" id="results-printable">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Risk Assessment Results</h1>
        <p className="text-gray-600">Patient ID: {patientId}</p>
        <p className="text-gray-500 text-sm">{new Date().toLocaleDateString()}</p>
      </div>

      {/* Classification Badge */}
      <div className={`border-2 rounded-lg p-6 mb-6 ${display.bgClass}`}>
        <div className="text-center">
          <RiskBadge classification={providerOverride?.provider_override ? providerOverride.override_classification! : result.classification} size="lg" />
          <h2 className="text-xl font-bold mt-3">{display.heading}</h2>
          <p className="mt-3 text-sm leading-relaxed">{display.summary}</p>
        </div>
      </div>

      {/* Auto-Red Triggers */}
      {result.hasAutoRed && <AutoRedAlert triggers={result.autoRedTriggers} />}

      {/* Score Summary */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-2">Score Summary</h3>
        <div className="flex items-center gap-4 mb-4">
          <div className="text-3xl font-bold text-gray-900">{result.totalScore}</div>
          <div className="text-sm text-gray-600">total points</div>
        </div>

        {/* Section breakdown */}
        <div className="space-y-2">
          {result.sectionScores.map((section) => (
            <div key={section.section} className="flex justify-between items-center py-1 border-b border-gray-100">
              <span className="text-sm text-gray-700">
                Section {section.section}: {section.name}
              </span>
              <span className={`text-sm font-medium ${section.score > 0 ? 'text-orange-600' : 'text-gray-400'}`}>
                +{section.score}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Contributing Factors */}
      {allFactors.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Contributing Risk Factors</h3>
          <div className="space-y-3">
            {allFactors.map((factor, i) => (
              <div key={i} className="flex justify-between items-start gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-800">{factor.description}</p>
                  <p className="text-xs text-gray-500">{factor.sectionName}</p>
                </div>
                <span className="text-sm font-bold text-orange-600 flex-shrink-0">+{factor.points}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Provider Override */}
      {providerOverride?.provider_override && (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-bold text-amber-800 mb-2">Provider Override Applied</h3>
          <div className="text-sm space-y-1">
            <p><span className="font-medium">Calculated Classification:</span> {result.classification}</p>
            <p><span className="font-medium">Override Classification:</span> {providerOverride.override_classification}</p>
            <p><span className="font-medium">Rationale:</span> {providerOverride.override_rationale}</p>
            <p><span className="font-medium">Provider:</span> {providerOverride.provider_signature}</p>
            <p><span className="font-medium">Date:</span> {providerOverride.assessment_date}</p>
          </div>
          <p className="text-xs text-amber-700 mt-3">
            This assessment has been modified by the clinical provider. The calculated risk score and classification remain on record.
          </p>
        </div>
      )}

      {/* Print button */}
      <div className="text-center mt-8 print:hidden">
        <button
          onClick={() => window.print()}
          className="px-6 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900 transition-colors text-sm"
        >
          Print / Save PDF
        </button>
      </div>
    </div>
  );
}
