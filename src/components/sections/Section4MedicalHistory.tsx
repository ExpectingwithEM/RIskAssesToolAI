'use client';

import { Section4Data } from '@/types/assessment';
import FormField, { TextInput, SelectInput, BooleanInput } from '@/components/FormField';

interface Section4Props {
  data: Partial<Section4Data>;
  onChange: (field: string, value: string | number | boolean) => void;
}

const thyroidDisorderOptions = [
  { value: 'None', label: 'None' },
  { value: 'Hypothyroid-controlled', label: 'Hypothyroid — controlled' },
  { value: 'Hypothyroid-uncontrolled', label: 'Hypothyroid — uncontrolled' },
  { value: 'Hyperthyroid-controlled', label: 'Hyperthyroid — controlled' },
  { value: 'Hyperthyroid-uncontrolled', label: 'Hyperthyroid — uncontrolled' },
];

export default function Section4MedicalHistory({ data, onChange }: Section4Props) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
        Section 4: Medical History
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
        <FormField label="Chronic Hypertension" htmlFor="chronic_hypertension" required>
          <BooleanInput
            id="chronic_hypertension"
            value={data.chronic_hypertension}
            onChange={(v) => onChange('chronic_hypertension', v)}
            required
          />
        </FormField>

        <FormField label="Cardiac Disease" htmlFor="cardiac_disease" required>
          <BooleanInput
            id="cardiac_disease"
            value={data.cardiac_disease}
            onChange={(v) => onChange('cardiac_disease', v)}
            required
          />
        </FormField>

        {data.cardiac_disease === true && (
          <FormField label="Cardiac Disease Type" htmlFor="cardiac_disease_type" required>
            <TextInput
              id="cardiac_disease_type"
              value={data.cardiac_disease_type ?? ''}
              onChange={(v) => onChange('cardiac_disease_type', v)}
              placeholder="Describe cardiac condition"
              required
            />
          </FormField>
        )}

        <FormField label="Seizure Disorder" htmlFor="seizure_disorder" required>
          <BooleanInput
            id="seizure_disorder"
            value={data.seizure_disorder}
            onChange={(v) => onChange('seizure_disorder', v)}
            required
          />
        </FormField>

        {data.seizure_disorder === true && (
          <FormField label="Seizure Disorder Controlled" htmlFor="seizure_controlled" required>
            <BooleanInput
              id="seizure_controlled"
              value={data.seizure_controlled}
              onChange={(v) => onChange('seizure_controlled', v)}
              required
            />
          </FormField>
        )}

        <FormField label="Blood Clotting Disorder" htmlFor="blood_clotting_disorder" required>
          <BooleanInput
            id="blood_clotting_disorder"
            value={data.blood_clotting_disorder}
            onChange={(v) => onChange('blood_clotting_disorder', v)}
            required
          />
        </FormField>

        {data.blood_clotting_disorder === true && (
          <FormField label="Clotting Disorder Type" htmlFor="clotting_disorder_type" required>
            <TextInput
              id="clotting_disorder_type"
              value={data.clotting_disorder_type ?? ''}
              onChange={(v) => onChange('clotting_disorder_type', v)}
              placeholder="Describe clotting disorder"
              required
            />
          </FormField>
        )}

        <FormField label="Autoimmune Disease" htmlFor="autoimmune_disease" required>
          <BooleanInput
            id="autoimmune_disease"
            value={data.autoimmune_disease}
            onChange={(v) => onChange('autoimmune_disease', v)}
            required
          />
        </FormField>

        {data.autoimmune_disease === true && (
          <FormField label="Autoimmune Disease Type" htmlFor="autoimmune_type" required>
            <TextInput
              id="autoimmune_type"
              value={data.autoimmune_type ?? ''}
              onChange={(v) => onChange('autoimmune_type', v)}
              placeholder="Describe autoimmune condition"
              required
            />
          </FormField>
        )}

        <FormField label="Thyroid Disorder" htmlFor="thyroid_disorder" required>
          <SelectInput
            id="thyroid_disorder"
            value={data.thyroid_disorder ?? ''}
            onChange={(v) => onChange('thyroid_disorder', v)}
            options={thyroidDisorderOptions}
            placeholder="Select status"
            required
          />
        </FormField>

        <FormField label="Renal Disease" htmlFor="renal_disease" required>
          <BooleanInput
            id="renal_disease"
            value={data.renal_disease}
            onChange={(v) => onChange('renal_disease', v)}
            required
          />
        </FormField>

        <FormField label="Hepatic Disease" htmlFor="hepatic_disease" required>
          <BooleanInput
            id="hepatic_disease"
            value={data.hepatic_disease}
            onChange={(v) => onChange('hepatic_disease', v)}
            required
          />
        </FormField>

        <FormField label="Sickle Cell Disease" htmlFor="sickle_cell_disease" required>
          <BooleanInput
            id="sickle_cell_disease"
            value={data.sickle_cell_disease}
            onChange={(v) => onChange('sickle_cell_disease', v)}
            required
          />
        </FormField>

        <div className="md:col-span-2">
          <FormField label="Current Medications" htmlFor="current_medications" hint="Optional — list all current medications">
            <TextInput
              id="current_medications"
              value={data.current_medications ?? ''}
              onChange={(v) => onChange('current_medications', v)}
              placeholder="List medications, separated by commas"
            />
          </FormField>
        </div>
      </div>
    </div>
  );
}
