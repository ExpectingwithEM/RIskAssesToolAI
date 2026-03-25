'use client';

import { Section7Data } from '@/types/assessment';
import FormField, { TextInput, SelectInput, BooleanInput } from '@/components/FormField';

interface Section7Props {
  data: Partial<Section7Data>;
  onChange: (field: string, value: string | number | boolean) => void;
}

const mentalHealthOptions = [
  { value: 'None', label: 'None' },
  { value: 'Mild-managed', label: 'Mild-managed' },
  { value: 'Moderate', label: 'Moderate' },
  { value: 'Severe', label: 'Severe' },
];

const substanceUseOptions = [
  { value: 'None', label: 'None' },
  { value: 'Cannabis', label: 'Cannabis' },
  { value: 'Tobacco', label: 'Tobacco' },
  { value: 'Alcohol', label: 'Alcohol' },
  { value: 'Other', label: 'Other' },
  { value: 'Multiple', label: 'Multiple' },
];

const domesticViolenceOptions = [
  { value: 'Negative', label: 'Negative' },
  { value: 'Positive', label: 'Positive' },
  { value: 'Declined', label: 'Declined' },
];

export default function Section7Psychosocial({ data, onChange }: Section7Props) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
        Section 7: Psychosocial &amp; Logistics
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
        <FormField label="Distance to Hospital" htmlFor="distance_to_hospital" required hint="Travel time in minutes">
          <TextInput
            id="distance_to_hospital"
            type="number"
            value={data.distance_to_hospital ?? ''}
            onChange={(v) => onChange('distance_to_hospital', v === '' ? '' : Number(v))}
            min={0}
            required
          />
        </FormField>

        <FormField label="Written Transport Plan in Place" htmlFor="transport_plan" required>
          <BooleanInput
            id="transport_plan"
            value={data.transport_plan}
            onChange={(v) => onChange('transport_plan', v)}
            required
          />
        </FormField>

        <FormField label="Support Person Available" htmlFor="support_person_available" required>
          <BooleanInput
            id="support_person_available"
            value={data.support_person_available}
            onChange={(v) => onChange('support_person_available', v)}
            required
          />
        </FormField>

        <FormField label="Mental Health Concerns" htmlFor="mental_health_concerns" required>
          <SelectInput
            id="mental_health_concerns"
            value={data.mental_health_concerns ?? ''}
            onChange={(v) => onChange('mental_health_concerns', v)}
            options={mentalHealthOptions}
            placeholder="Select mental health status"
            required
          />
        </FormField>

        <FormField label="Substance Use" htmlFor="substance_use" required>
          <SelectInput
            id="substance_use"
            value={data.substance_use ?? ''}
            onChange={(v) => onChange('substance_use', v)}
            options={substanceUseOptions}
            placeholder="Select substance use"
            required
          />
        </FormField>

        <FormField label="Domestic Violence Screen" htmlFor="domestic_violence_screen" required>
          <SelectInput
            id="domestic_violence_screen"
            value={data.domestic_violence_screen ?? ''}
            onChange={(v) => onChange('domestic_violence_screen', v)}
            options={domesticViolenceOptions}
            placeholder="Select screening result"
            required
          />
        </FormField>

        <FormField label="Informed Consent Signed" htmlFor="informed_consent_signed" required>
          <BooleanInput
            id="informed_consent_signed"
            value={data.informed_consent_signed}
            onChange={(v) => onChange('informed_consent_signed', v)}
            required
          />
        </FormField>
      </div>
    </div>
  );
}
