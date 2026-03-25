'use client';

import { Section1Data } from '@/types/assessment';
import FormField, { TextInput, SelectInput } from '@/components/FormField';

interface Section1Props {
  data: Partial<Section1Data>;
  onChange: (field: string, value: string | number | boolean) => void;
}

const bloodTypeOptions = [
  { value: 'A+', label: 'A+' },
  { value: 'A-', label: 'A-' },
  { value: 'B+', label: 'B+' },
  { value: 'B-', label: 'B-' },
  { value: 'AB+', label: 'AB+' },
  { value: 'AB-', label: 'AB-' },
  { value: 'O+', label: 'O+' },
  { value: 'O-', label: 'O-' },
];

const rhStatusOptions = [
  { value: 'Positive', label: 'Positive' },
  { value: 'Negative', label: 'Negative' },
];

export default function Section1Demographics({ data, onChange }: Section1Props) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
        Section 1: Patient Demographics &amp; Pregnancy History
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
        <FormField label="Patient ID" htmlFor="patient_id" required>
          <TextInput
            id="patient_id"
            value={data.patient_id ?? ''}
            onChange={(v) => onChange('patient_id', v)}
            placeholder="Enter patient ID"
            required
          />
        </FormField>

        <FormField label="Age" htmlFor="age" required hint="14–55 years">
          <TextInput
            id="age"
            type="number"
            value={data.age ?? ''}
            onChange={(v) => onChange('age', v === '' ? '' : Number(v))}
            min={14}
            max={55}
            required
          />
        </FormField>

        <FormField label="Gravida" htmlFor="gravida" required hint="Total pregnancies (1–20)">
          <TextInput
            id="gravida"
            type="number"
            value={data.gravida ?? ''}
            onChange={(v) => onChange('gravida', v === '' ? '' : Number(v))}
            min={1}
            max={20}
            required
          />
        </FormField>

        <FormField label="Para" htmlFor="para" required hint="Prior deliveries (0–20)">
          <TextInput
            id="para"
            type="number"
            value={data.para ?? ''}
            onChange={(v) => onChange('para', v === '' ? '' : Number(v))}
            min={0}
            max={20}
            required
          />
        </FormField>

        <FormField label="Gestational Age (weeks)" htmlFor="gestational_age_weeks" required hint="20–44 weeks">
          <TextInput
            id="gestational_age_weeks"
            type="number"
            value={data.gestational_age_weeks ?? ''}
            onChange={(v) => onChange('gestational_age_weeks', v === '' ? '' : Number(v))}
            min={20}
            max={44}
            required
          />
        </FormField>

        <FormField label="Estimated Due Date" htmlFor="edd" required>
          <TextInput
            id="edd"
            type="date"
            value={data.edd ?? ''}
            onChange={(v) => onChange('edd', v)}
            required
          />
        </FormField>

        <FormField label="BMI" htmlFor="bmi" required hint="15–60">
          <TextInput
            id="bmi"
            type="number"
            value={data.bmi ?? ''}
            onChange={(v) => onChange('bmi', v === '' ? '' : Number(v))}
            min={15}
            max={60}
            step={0.1}
            required
          />
        </FormField>

        <FormField label="Blood Type" htmlFor="blood_type" required>
          <SelectInput
            id="blood_type"
            value={data.blood_type ?? ''}
            onChange={(v) => onChange('blood_type', v)}
            options={bloodTypeOptions}
            placeholder="Select blood type"
            required
          />
        </FormField>

        <FormField label="Rh Status" htmlFor="rh_status" required>
          <SelectInput
            id="rh_status"
            value={data.rh_status ?? ''}
            onChange={(v) => onChange('rh_status', v)}
            options={rhStatusOptions}
            placeholder="Select Rh status"
            required
          />
        </FormField>
      </div>
    </div>
  );
}
