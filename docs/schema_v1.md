# Homebirth Risk Assessment Tool — Form Schema v1

## Overview
This schema defines the complete data model for a midwifery homebirth risk stratification tool. The tool collects clinical data across 7 sections and produces a risk classification.

---

## Section 1: Patient Demographics & Pregnancy History

| Field | Type | Options/Validation | Required |
|-------|------|-------------------|----------|
| patient_id | text | Anonymous ID (e.g., "PT-20260101-001") | Yes |
| age | number | 14–55 | Yes |
| gravida | number | 1–20 | Yes |
| para | number | 0–20 | Yes |
| gestational_age_weeks | number | 20–44 | Yes |
| edd | date | Estimated due date | Yes |
| bmi | number | 15–60 | Yes |
| blood_type | select | A+, A-, B+, B-, AB+, AB-, O+, O- | Yes |
| rh_status | select | Positive, Negative | Yes |

### Auto-Red Triggers (Section 1)
- Age < 16 or > 45
- BMI > 45

---

## Section 2: Current Pregnancy Complications

| Field | Type | Options/Validation | Required |
|-------|------|-------------------|----------|
| preeclampsia | boolean | | Yes |
| gestational_diabetes | select | None, Diet-controlled, Medication-managed | Yes |
| placenta_previa | select | None, Low-lying, Marginal, Complete | Yes |
| placental_abruption | boolean | | Yes |
| preterm_labor_history | boolean | | Yes |
| current_preterm_labor | boolean | | Yes |
| cervical_insufficiency | boolean | | Yes |
| iugr | boolean | Intrauterine growth restriction | Yes |
| oligohydramnios | boolean | | Yes |
| polyhydramnios | boolean | | Yes |
| cholestasis | boolean | | Yes |

### Auto-Red Triggers (Section 2)
- Preeclampsia = true
- Placenta previa = Complete or Marginal
- Placental abruption = true
- Current preterm labor = true (before 37 weeks)

---

## Section 3: Obstetric History

| Field | Type | Options/Validation | Required |
|-------|------|-------------------|----------|
| previous_cesarean | number | 0–10 | Yes |
| cesarean_type | select (if > 0) | Low transverse, Classical, Unknown | Conditional |
| previous_uterine_surgery | boolean | | Yes |
| uterine_surgery_type | text (if true) | | Conditional |
| previous_pph | boolean | Previous postpartum hemorrhage | Yes |
| pph_severity | select (if true) | Mild (500-1000ml), Severe (>1000ml) | Conditional |
| previous_shoulder_dystocia | boolean | | Yes |
| previous_stillbirth | boolean | | Yes |
| previous_neonatal_death | boolean | | Yes |
| inter_pregnancy_interval | number | Months since last delivery | Conditional |

### Auto-Red Triggers (Section 3)
- Previous cesarean ≥ 2
- Cesarean type = Classical
- Previous uterine surgery = true AND previous_cesarean > 0 (combination trigger)

### Scoring
- 1 previous low-transverse cesarean: +15 points
- Previous PPH (severe): +10 points
- Previous PPH (mild): +5 points
- Previous shoulder dystocia: +8 points

---

## Section 4: Medical History

| Field | Type | Options/Validation | Required |
|-------|------|-------------------|----------|
| chronic_hypertension | boolean | | Yes |
| cardiac_disease | boolean | | Yes |
| cardiac_disease_type | text (if true) | | Conditional |
| seizure_disorder | boolean | | Yes |
| seizure_controlled | boolean (if true) | | Conditional |
| blood_clotting_disorder | boolean | | Yes |
| clotting_disorder_type | text (if true) | | Conditional |
| autoimmune_disease | boolean | | Yes |
| autoimmune_type | text (if true) | | Conditional |
| thyroid_disorder | select | None, Hypothyroid-controlled, Hypothyroid-uncontrolled, Hyperthyroid-controlled, Hyperthyroid-uncontrolled | Yes |
| renal_disease | boolean | | Yes |
| hepatic_disease | boolean | | Yes |
| sickle_cell_disease | boolean | | Yes |
| current_medications | text | Free text | No |

### Auto-Red Triggers (Section 4)
- Cardiac disease = true
- Seizure disorder uncontrolled
- Blood clotting disorder = true
- Sickle cell disease = true

---

## Section 5: Lab Work & Vitals

| Field | Type | Options/Validation | Required |
|-------|------|-------------------|----------|
| hemoglobin | number | g/dL (4–20) | Yes |
| hematocrit | number | % (15–65) | Yes |
| platelet_count | number | × 10³/μL (20–600) | Yes |
| gbs_status | select | Positive, Negative, Unknown, Pending | Yes |
| bp_systolic | number | mmHg (60–250) | Yes |
| bp_diastolic | number | mmHg (30–150) | Yes |
| proteinuria | select | None, Trace, 1+, 2+, 3+, 4+ | Yes |
| glucose_screening | select | Normal, Abnormal-managed, Abnormal-unmanaged | Yes |

### Auto-Red Triggers (Section 5)
- Hemoglobin < 8.0
- Platelet count < 100
- BP systolic ≥ 160 OR diastolic ≥ 110

### Scoring
- Hemoglobin 8.0–9.9: +5 points
- Hemoglobin 10.0–10.9: +2 points
- BP systolic 140–159 or diastolic 90–109: +8 points
- Proteinuria ≥ 2+: +5 points

---

## Section 6: Fetal Assessment

| Field | Type | Options/Validation | Required |
|-------|------|-------------------|----------|
| presentation | select | Cephalic, Breech, Transverse, Oblique, Unknown | Yes |
| fetal_number | select | Singleton, Twins, Higher-order multiples | Yes |
| estimated_fetal_weight | number | grams (300–6000) | No |
| fetal_growth_trajectory | select | Appropriate, Small-for-gestational-age, Large-for-gestational-age | Yes |
| amniotic_fluid_index | select | Normal, Low, High | Yes |
| fetal_heart_rate_baseline | number | bpm (80–220) | Yes |
| nst_result | select | Reactive, Non-reactive, Not performed | No |

### Auto-Red Triggers (Section 6)
- Presentation = Transverse (at ≥ 37 weeks)
- Fetal number ≠ Singleton
- Non-reactive NST

### Scoring
- Breech presentation: +12 points
- Large for gestational age: +5 points (modifier: if also previous cesarean, +8 instead)
- Small for gestational age: +8 points

---

## Section 7: Psychosocial & Logistics

| Field | Type | Options/Validation | Required |
|-------|------|-------------------|----------|
| distance_to_hospital | number | Minutes | Yes |
| transport_plan | boolean | Written transport plan in place | Yes |
| support_person_available | boolean | | Yes |
| mental_health_concerns | select | None, Mild-managed, Moderate, Severe | Yes |
| substance_use | select | None, Cannabis, Tobacco, Alcohol, Other, Multiple | Yes |
| domestic_violence_screen | select | Negative, Positive, Declined | Yes |
| informed_consent_signed | boolean | | Yes |

### Scoring
- Distance to hospital > 30 min: +10 points
- Distance to hospital 20–30 min: +5 points
- No transport plan: +8 points
- Severe mental health concerns: +5 points
- Substance use (any): +3 points
- Domestic violence positive: +5 points

---

## Risk Classification

| Classification | Score Range | Description |
|---------------|-------------|-------------|
| LOW RISK | 0–15 | Appropriate candidate for homebirth |
| MODERATE RISK | 16–30 | Homebirth with enhanced monitoring plan |
| HIGH RISK | 31–50 | Homebirth with significant risk factors — detailed informed consent required |
| NOT RECOMMENDED | 51+ OR any Auto-Red | Homebirth not recommended — hospital birth advised |

### Auto-Red Override
Any single auto-red trigger immediately classifies the assessment as "NOT RECOMMENDED" regardless of total score.

---

## Provider Override

| Field | Type | Required |
|-------|------|----------|
| provider_override | boolean | No |
| override_classification | select (if true) | Yes |
| override_rationale | text (if true) | Yes |
| provider_signature | text | Yes |
| assessment_date | date | Yes |
