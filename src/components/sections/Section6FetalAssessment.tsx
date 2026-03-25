'use client';

import { Section6Data } from '@/types/assessment';
import FormField, { TextInput, SelectInput } from '@/components/FormField';

interface Section6Props {
  data: Partial<Section6Data>;
  onChange: (field: string, value: string | number | boolean) => void;
}

const presentationOptions = [
  { value: 'Cephalic', label: 'Cephalic' },
  { value: 'Breech', label: 'Breech' },
  { value: 'Transverse', label: 'Transverse' },
  { value: 'Oblique', label: 'Oblique' },
  { value: 'Unknown', label: 'Unknown' },
];

const fetalNumberOptions = [
  { value: 'Singleton', label: 'Singleton' },
  { value: 'Twins', label: 'Twins' },
  { value: 'Higher-order multiples', label: 'Higher-order multiples' },
];

const growthTrajectoryOptions = [
  { value: 'Appropriate', label: 'Appropriate' },
  { value: 'Small-for-gestational-age', label: 'Small-for-gestational-age' },
  { value: 'Large-for-gestational-age', label: 'Large-for-gestational-age' },
];

const amnioticFluidOptions = [
  { value: 'Normal', label: 'Normal' },
  { value: 'Low', label: 'Low' },
  { value: 'High', label: 'High' },
];

const nstResultOptions = [
  { value: 'Reactive', label: 'Reactive' },
  { value: 'Non-reactive', label: 'Non-reactive' },
  { value: 'Not performed', label: 'Not performed' },
];

export default function Section6FetalAssessment({ data, onChange }: Section6Props) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
        Section 6: Fetal Assessment
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
        <FormField label="Presentation" htmlFor="presentation" required>
          <SelectInput
            id="presentation"
            value={data.presentation ?? ''}
            onChange={(v) => onChange('presentation', v)}
            options={presentationOptions}
            placeholder="Select presentation"
            required
          />
        </FormField>

        <FormField label="Fetal Number" htmlFor="fetal_number" required>
          <SelectInput
            id="fetal_number"
            value={data.fetal_number ?? ''}
            onChange={(v) => onChange('fetal_number', v)}
            options={fetalNumberOptions}
            placeholder="Select fetal number"
            required
          />
        </FormField>

        <FormField label="Estimated Fetal Weight" htmlFor="estimated_fetal_weight" hint="300–6000 grams (optional)">
          <TextInput
            id="estimated_fetal_weight"
            type="number"
            value={data.estimated_fetal_weight ?? ''}
            onChange={(v) => onChange('estimated_fetal_weight', v === '' ? '' : Number(v))}
            min={300}
            max={6000}
          />
        </FormField>

        <FormField label="Fetal Growth Trajectory" htmlFor="fetal_growth_trajectory" required>
          <SelectInput
            id="fetal_growth_trajectory"
            value={data.fetal_growth_trajectory ?? ''}
            onChange={(v) => onChange('fetal_growth_trajectory', v)}
            options={growthTrajectoryOptions}
            placeholder="Select growth trajectory"
            required
          />
        </FormField>

        <FormField label="Amniotic Fluid Index" htmlFor="amniotic_fluid_index" required>
          <SelectInput
            id="amniotic_fluid_index"
            value={data.amniotic_fluid_index ?? ''}
            onChange={(v) => onChange('amniotic_fluid_index', v)}
            options={amnioticFluidOptions}
            placeholder="Select amniotic fluid level"
            required
          />
        </FormField>

        <FormField label="Fetal Heart Rate Baseline" htmlFor="fetal_heart_rate_baseline" required hint="80–220 bpm">
          <TextInput
            id="fetal_heart_rate_baseline"
            type="number"
            value={data.fetal_heart_rate_baseline ?? ''}
            onChange={(v) => onChange('fetal_heart_rate_baseline', v === '' ? '' : Number(v))}
            min={80}
            max={220}
            required
          />
        </FormField>

        <FormField label="NST Result" htmlFor="nst_result" hint="Optional">
          <SelectInput
            id="nst_result"
            value={data.nst_result ?? ''}
            onChange={(v) => onChange('nst_result', v)}
            options={nstResultOptions}
            placeholder="Select NST result"
          />
        </FormField>
      </div>
    </div>
  );
}
