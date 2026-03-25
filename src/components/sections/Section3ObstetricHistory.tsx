'use client';

import { Section3Data } from '@/types/assessment';
import FormField, { TextInput, SelectInput, BooleanInput } from '@/components/FormField';

interface Section3Props {
  data: Partial<Section3Data>;
  onChange: (field: string, value: string | number | boolean) => void;
  section1Para?: number;
}

const cesareanTypeOptions = [
  { value: 'Low transverse', label: 'Low transverse' },
  { value: 'Classical', label: 'Classical' },
  { value: 'Unknown', label: 'Unknown' },
];

const pphSeverityOptions = [
  { value: 'Mild', label: 'Mild' },
  { value: 'Severe', label: 'Severe' },
];

export default function Section3ObstetricHistory({ data, onChange, section1Para }: Section3Props) {
  const hasPreviousCesarean = (data.previous_cesarean ?? 0) > 0;
  const hasUterineSurgery = data.previous_uterine_surgery === true;
  const hasPPH = data.previous_pph === true;
  const showInterPregnancyInterval = (section1Para ?? 0) > 0;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
        Section 3: Obstetric History
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
        <FormField label="Previous Cesarean Sections" htmlFor="previous_cesarean" required hint="0–10">
          <TextInput
            id="previous_cesarean"
            type="number"
            value={data.previous_cesarean ?? ''}
            onChange={(v) => onChange('previous_cesarean', v === '' ? '' : Number(v))}
            min={0}
            max={10}
            required
          />
        </FormField>

        {hasPreviousCesarean && (
          <FormField label="Cesarean Type" htmlFor="cesarean_type" required>
            <SelectInput
              id="cesarean_type"
              value={data.cesarean_type ?? ''}
              onChange={(v) => onChange('cesarean_type', v)}
              options={cesareanTypeOptions}
              placeholder="Select type"
              required
            />
          </FormField>
        )}

        <FormField label="Previous Uterine Surgery" htmlFor="previous_uterine_surgery" required>
          <BooleanInput
            id="previous_uterine_surgery"
            value={data.previous_uterine_surgery}
            onChange={(v) => onChange('previous_uterine_surgery', v)}
            required
          />
        </FormField>

        {hasUterineSurgery && (
          <FormField label="Uterine Surgery Type" htmlFor="uterine_surgery_type" required>
            <TextInput
              id="uterine_surgery_type"
              value={data.uterine_surgery_type ?? ''}
              onChange={(v) => onChange('uterine_surgery_type', v)}
              placeholder="Describe surgery type"
              required
            />
          </FormField>
        )}

        <FormField label="Previous Postpartum Hemorrhage" htmlFor="previous_pph" required>
          <BooleanInput
            id="previous_pph"
            value={data.previous_pph}
            onChange={(v) => onChange('previous_pph', v)}
            required
          />
        </FormField>

        {hasPPH && (
          <FormField label="PPH Severity" htmlFor="pph_severity" required>
            <SelectInput
              id="pph_severity"
              value={data.pph_severity ?? ''}
              onChange={(v) => onChange('pph_severity', v)}
              options={pphSeverityOptions}
              placeholder="Select severity"
              required
            />
          </FormField>
        )}

        <FormField label="Previous Shoulder Dystocia" htmlFor="previous_shoulder_dystocia" required>
          <BooleanInput
            id="previous_shoulder_dystocia"
            value={data.previous_shoulder_dystocia}
            onChange={(v) => onChange('previous_shoulder_dystocia', v)}
            required
          />
        </FormField>

        <FormField label="Previous Stillbirth" htmlFor="previous_stillbirth" required>
          <BooleanInput
            id="previous_stillbirth"
            value={data.previous_stillbirth}
            onChange={(v) => onChange('previous_stillbirth', v)}
            required
          />
        </FormField>

        <FormField label="Previous Neonatal Death" htmlFor="previous_neonatal_death" required>
          <BooleanInput
            id="previous_neonatal_death"
            value={data.previous_neonatal_death}
            onChange={(v) => onChange('previous_neonatal_death', v)}
            required
          />
        </FormField>

        {showInterPregnancyInterval && (
          <FormField label="Inter-Pregnancy Interval" htmlFor="inter_pregnancy_interval" required hint="Months since last delivery">
            <TextInput
              id="inter_pregnancy_interval"
              type="number"
              value={data.inter_pregnancy_interval ?? ''}
              onChange={(v) => onChange('inter_pregnancy_interval', v === '' ? '' : Number(v))}
              min={0}
              placeholder="Months"
              required
            />
          </FormField>
        )}
      </div>
    </div>
  );
}
