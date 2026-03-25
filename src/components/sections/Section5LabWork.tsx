'use client';

import { Section5Data } from '@/types/assessment';
import FormField, { TextInput, SelectInput } from '@/components/FormField';

interface Section5Props {
  data: Partial<Section5Data>;
  onChange: (field: string, value: string | number | boolean) => void;
}

const gbsStatusOptions = [
  { value: 'Positive', label: 'Positive' },
  { value: 'Negative', label: 'Negative' },
  { value: 'Unknown', label: 'Unknown' },
  { value: 'Pending', label: 'Pending' },
];

const proteinuriaOptions = [
  { value: 'None', label: 'None' },
  { value: 'Trace', label: 'Trace' },
  { value: '1+', label: '1+' },
  { value: '2+', label: '2+' },
  { value: '3+', label: '3+' },
  { value: '4+', label: '4+' },
];

const glucoseScreeningOptions = [
  { value: 'Normal', label: 'Normal' },
  { value: 'Abnormal-managed', label: 'Abnormal-managed' },
  { value: 'Abnormal-unmanaged', label: 'Abnormal-unmanaged' },
];

export default function Section5LabWork({ data, onChange }: Section5Props) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
        Section 5: Lab Work &amp; Vitals
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
        <FormField label="Hemoglobin" htmlFor="hemoglobin" required hint="4–20 g/dL">
          <TextInput
            id="hemoglobin"
            type="number"
            value={data.hemoglobin ?? ''}
            onChange={(v) => onChange('hemoglobin', v === '' ? '' : Number(v))}
            min={4}
            max={20}
            step={0.1}
            required
          />
        </FormField>

        <FormField label="Hematocrit" htmlFor="hematocrit" required hint="15–65 %">
          <TextInput
            id="hematocrit"
            type="number"
            value={data.hematocrit ?? ''}
            onChange={(v) => onChange('hematocrit', v === '' ? '' : Number(v))}
            min={15}
            max={65}
            step={0.1}
            required
          />
        </FormField>

        <FormField label="Platelet Count" htmlFor="platelet_count" required hint="20–600 x10³/μL">
          <TextInput
            id="platelet_count"
            type="number"
            value={data.platelet_count ?? ''}
            onChange={(v) => onChange('platelet_count', v === '' ? '' : Number(v))}
            min={20}
            max={600}
            required
          />
        </FormField>

        <FormField label="GBS Status" htmlFor="gbs_status" required>
          <SelectInput
            id="gbs_status"
            value={data.gbs_status ?? ''}
            onChange={(v) => onChange('gbs_status', v)}
            options={gbsStatusOptions}
            placeholder="Select GBS status"
            required
          />
        </FormField>

        <FormField label="BP Systolic" htmlFor="bp_systolic" required hint="60–250 mmHg">
          <TextInput
            id="bp_systolic"
            type="number"
            value={data.bp_systolic ?? ''}
            onChange={(v) => onChange('bp_systolic', v === '' ? '' : Number(v))}
            min={60}
            max={250}
            required
          />
        </FormField>

        <FormField label="BP Diastolic" htmlFor="bp_diastolic" required hint="30–150 mmHg">
          <TextInput
            id="bp_diastolic"
            type="number"
            value={data.bp_diastolic ?? ''}
            onChange={(v) => onChange('bp_diastolic', v === '' ? '' : Number(v))}
            min={30}
            max={150}
            required
          />
        </FormField>

        <FormField label="Proteinuria" htmlFor="proteinuria" required>
          <SelectInput
            id="proteinuria"
            value={data.proteinuria ?? ''}
            onChange={(v) => onChange('proteinuria', v)}
            options={proteinuriaOptions}
            placeholder="Select proteinuria level"
            required
          />
        </FormField>

        <FormField label="Glucose Screening" htmlFor="glucose_screening" required>
          <SelectInput
            id="glucose_screening"
            value={data.glucose_screening ?? ''}
            onChange={(v) => onChange('glucose_screening', v)}
            options={glucoseScreeningOptions}
            placeholder="Select glucose screening result"
            required
          />
        </FormField>
      </div>
    </div>
  );
}
