'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import AssessmentForm from '@/components/AssessmentForm';
import ResultsDisplay from '@/components/ResultsDisplay';
import type { AssessmentFormData, ScoringResult } from '@/types/assessment';

export default function AssessmentPage() {
  const [result, setResult] = useState<ScoringResult | null>(null);
  const [formData, setFormData] = useState<AssessmentFormData | null>(null);
  const [saving, setSaving] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  async function handleComplete(data: AssessmentFormData, scoringResult: ScoringResult) {
    setFormData(data);
    setResult(scoringResult);
    window.scrollTo(0, 0);

    // Save to database
    setSaving(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      await supabase.from('assessments').insert({
        user_id: user.id,
        patient_id: data.section1.patient_id,
        status: 'completed',
        current_section: 7,
        section1_data: data.section1,
        section2_data: data.section2,
        section3_data: data.section3,
        section4_data: data.section4,
        section5_data: data.section5,
        section6_data: data.section6,
        section7_data: data.section7,
        total_score: scoringResult.totalScore,
        classification: scoringResult.classification,
        scoring_result: scoringResult,
      });

    } catch (err) {
      console.error('Failed to save assessment:', err);
    } finally {
      setSaving(false);
    }
  }

  if (result && formData) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        {saving && (
          <div className="max-w-3xl mx-auto mb-4 text-center text-sm text-gray-500">
            Saving assessment...
          </div>
        )}
        <ResultsDisplay result={result} patientId={formData.section1.patient_id} />
        <div className="max-w-3xl mx-auto text-center mt-6 print:hidden">
          <button
            onClick={() => router.push('/')}
            className="text-sm text-blue-600 hover:text-blue-800 underline"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <AssessmentForm onComplete={handleComplete} />
    </div>
  );
}
