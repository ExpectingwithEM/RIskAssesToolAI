'use client';

import { Section2Data } from '@/types/assessment';
import FormField, { SelectInput, BooleanInput } from '@/components/FormField';

interface Section2Props {
  data: Partial<Section2Data>;
  onChange: (field: string, value: string | number | boolean) => void;
}

const gestationalDiabetesOptions = [
  { value: 'None', label: 'None' },
  { value: 'Diet-controlled', label: 'Diet-controlled' },
  { value: 'Medication-managed', label: 'Medication-managed' },
];

const placentaPreviaOptions = [
  { value: 'None', label: 'None' },
  { value: 'Low-lying', label: 'Low-lying' },
  { value: 'Marginal', label: 'Marginal' },
  { value: 'Complete', label: 'Complete' },
];

export default function Section2Complications({ data, onChange }: Section2Props) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2">
        Section 2: Current Pregnancy Complications
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
        <FormField label="Preeclampsia" htmlFor="preeclampsia" required>
          <BooleanInput
            id="preeclampsia"
            value={data.preeclampsia}
            onChange={(v) => onChange('preeclampsia', v)}
            required
          />
        </FormField>

        <FormField label="Gestational Diabetes" htmlFor="gestational_diabetes" required>
          <SelectInput
            id="gestational_diabetes"
            value={data.gestational_diabetes ?? ''}
            onChange={(v) => onChange('gestational_diabetes', v)}
            options={gestationalDiabetesOptions}
            placeholder="Select status"
            required
          />
        </FormField>

        <FormField label="Placenta Previa" htmlFor="placenta_previa" required>
          <SelectInput
            id="placenta_previa"
            value={data.placenta_previa ?? ''}
            onChange={(v) => onChange('placenta_previa', v)}
            options={placentaPreviaOptions}
            placeholder="Select status"
            required
          />
        </FormField>

        <FormField label="Placental Abruption" htmlFor="placental_abruption" required>
          <BooleanInput
            id="placental_abruption"
            value={data.placental_abruption}
            onChange={(v) => onChange('placental_abruption', v)}
            required
          />
        </FormField>

        <FormField label="History of Preterm Labor" htmlFor="preterm_labor_history" required>
          <BooleanInput
            id="preterm_labor_history"
            value={data.preterm_labor_history}
            onChange={(v) => onChange('preterm_labor_history', v)}
            required
          />
        </FormField>

        <FormField label="Current Preterm Labor" htmlFor="current_preterm_labor" required>
          <BooleanInput
            id="current_preterm_labor"
            value={data.current_preterm_labor}
            onChange={(v) => onChange('current_preterm_labor', v)}
            required
          />
        </FormField>

        <FormField label="Cervical Insufficiency" htmlFor="cervical_insufficiency" required>
          <BooleanInput
            id="cervical_insufficiency"
            value={data.cervical_insufficiency}
            onChange={(v) => onChange('cervical_insufficiency', v)}
            required
          />
        </FormField>

        <FormField label="IUGR (Intrauterine Growth Restriction)" htmlFor="iugr" required>
          <BooleanInput
            id="iugr"
            value={data.iugr}
            onChange={(v) => onChange('iugr', v)}
            required
          />
        </FormField>

        <FormField label="Oligohydramnios" htmlFor="oligohydramnios" required>
          <BooleanInput
            id="oligohydramnios"
            value={data.oligohydramnios}
            onChange={(v) => onChange('oligohydramnios', v)}
            required
          />
        </FormField>

        <FormField label="Polyhydramnios" htmlFor="polyhydramnios" required>
          <BooleanInput
            id="polyhydramnios"
            value={data.polyhydramnios}
            onChange={(v) => onChange('polyhydramnios', v)}
            required
          />
        </FormField>

        <FormField label="Cholestasis of Pregnancy" htmlFor="cholestasis" required>
          <BooleanInput
            id="cholestasis"
            value={data.cholestasis}
            onChange={(v) => onChange('cholestasis', v)}
            required
          />
        </FormField>
      </div>
    </div>
  );
}
