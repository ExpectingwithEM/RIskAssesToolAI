'use client';

import { useState, useCallback } from 'react';
import type { AssessmentFormData, ScoringResult } from '@/types/assessment';
import { calculateRiskScore } from '@/lib/scoring';
import Section1Demographics from './sections/Section1Demographics';
import Section2Complications from './sections/Section2Complications';
import Section3ObstetricHistory from './sections/Section3ObstetricHistory';
import Section4MedicalHistory from './sections/Section4MedicalHistory';
import Section5LabWork from './sections/Section5LabWork';
import Section6FetalAssessment from './sections/Section6FetalAssessment';
import Section7Psychosocial from './sections/Section7Psychosocial';

const SECTION_NAMES = [
  'Demographics & Pregnancy History',
  'Current Pregnancy Complications',
  'Obstetric History',
  'Medical History',
  'Lab Work & Vitals',
  'Fetal Assessment',
  'Psychosocial & Logistics',
];

interface AssessmentFormProps {
  initialData?: Partial<AssessmentFormData>;
  onComplete: (data: AssessmentFormData, result: ScoringResult) => void;
  onSaveProgress?: (data: Partial<AssessmentFormData>, currentSection: number) => void;
}

export default function AssessmentForm({ initialData, onComplete, onSaveProgress }: AssessmentFormProps) {
  const [currentSection, setCurrentSection] = useState(1);
  const [formData, setFormData] = useState<Partial<AssessmentFormData>>({
    section1: initialData?.section1 ?? ({} as AssessmentFormData['section1']),
    section2: initialData?.section2 ?? ({} as AssessmentFormData['section2']),
    section3: initialData?.section3 ?? ({} as AssessmentFormData['section3']),
    section4: initialData?.section4 ?? ({} as AssessmentFormData['section4']),
    section5: initialData?.section5 ?? ({} as AssessmentFormData['section5']),
    section6: initialData?.section6 ?? ({} as AssessmentFormData['section6']),
    section7: initialData?.section7 ?? ({} as AssessmentFormData['section7']),
  });

  const updateSection = useCallback(
    (sectionKey: keyof AssessmentFormData) => (field: string, value: unknown) => {
      setFormData((prev) => ({
        ...prev,
        [sectionKey]: {
          ...(prev[sectionKey] as unknown as Record<string, unknown>),
          [field]: value,
        },
      }));
    },
    []
  );

  function handleNext() {
    if (currentSection < 7) {
      const nextSection = currentSection + 1;
      setCurrentSection(nextSection);
      onSaveProgress?.(formData, nextSection);
      window.scrollTo(0, 0);
    } else {
      // Complete — calculate score
      const data = formData as AssessmentFormData;
      const result = calculateRiskScore(data);
      onComplete(data, result);
    }
  }

  function handleBack() {
    if (currentSection > 1) {
      setCurrentSection(currentSection - 1);
      window.scrollTo(0, 0);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress indicator */}
      <div className="mb-8">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span>Section {currentSection} of 7</span>
          <span>{SECTION_NAMES[currentSection - 1]}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentSection / 7) * 100}%` }}
          />
        </div>
        {/* Section dots */}
        <div className="flex justify-between mt-2">
          {SECTION_NAMES.map((name, i) => (
            <button
              key={i}
              onClick={() => {
                setCurrentSection(i + 1);
                window.scrollTo(0, 0);
              }}
              className={`w-8 h-8 rounded-full text-xs font-medium transition-colors ${
                i + 1 === currentSection
                  ? 'bg-blue-600 text-white'
                  : i + 1 < currentSection
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-100 text-gray-400'
              }`}
              title={name}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Form sections */}
      <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
        {currentSection === 1 && (
          <Section1Demographics data={formData.section1 ?? {}} onChange={updateSection('section1')} />
        )}
        {currentSection === 2 && (
          <Section2Complications data={formData.section2 ?? {}} onChange={updateSection('section2')} />
        )}
        {currentSection === 3 && (
          <Section3ObstetricHistory
            data={formData.section3 ?? {}}
            onChange={updateSection('section3')}
            section1Para={formData.section1?.para}
          />
        )}
        {currentSection === 4 && (
          <Section4MedicalHistory data={formData.section4 ?? {}} onChange={updateSection('section4')} />
        )}
        {currentSection === 5 && (
          <Section5LabWork data={formData.section5 ?? {}} onChange={updateSection('section5')} />
        )}
        {currentSection === 6 && (
          <Section6FetalAssessment data={formData.section6 ?? {}} onChange={updateSection('section6')} />
        )}
        {currentSection === 7 && (
          <Section7Psychosocial data={formData.section7 ?? {}} onChange={updateSection('section7')} />
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={handleBack}
            disabled={currentSection === 1}
            className="px-6 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            Back
          </button>
          <button
            onClick={handleNext}
            className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
          >
            {currentSection === 7 ? 'Calculate Risk Score' : 'Next Section'}
          </button>
        </div>
      </div>
    </div>
  );
}
