// Homebirth Risk Assessment Tool — Type Definitions

export type BloodType = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
export type RhStatus = 'Positive' | 'Negative';
export type GestationalDiabetes = 'None' | 'Diet-controlled' | 'Medication-managed';
export type PlacentaPrevia = 'None' | 'Low-lying' | 'Marginal' | 'Complete';
export type CesareanType = 'Low transverse' | 'Classical' | 'Unknown';
export type PPHSeverity = 'Mild' | 'Severe';
export type ThyroidDisorder = 'None' | 'Hypothyroid-controlled' | 'Hypothyroid-uncontrolled' | 'Hyperthyroid-controlled' | 'Hyperthyroid-uncontrolled';
export type GBSStatus = 'Positive' | 'Negative' | 'Unknown' | 'Pending';
export type Proteinuria = 'None' | 'Trace' | '1+' | '2+' | '3+' | '4+';
export type GlucoseScreening = 'Normal' | 'Abnormal-managed' | 'Abnormal-unmanaged';
export type Presentation = 'Cephalic' | 'Breech' | 'Transverse' | 'Oblique' | 'Unknown';
export type FetalNumber = 'Singleton' | 'Twins' | 'Higher-order multiples';
export type GrowthTrajectory = 'Appropriate' | 'Small-for-gestational-age' | 'Large-for-gestational-age';
export type AmnioticFluidIndex = 'Normal' | 'Low' | 'High';
export type NSTResult = 'Reactive' | 'Non-reactive' | 'Not performed';
export type MentalHealth = 'None' | 'Mild-managed' | 'Moderate' | 'Severe';
export type SubstanceUse = 'None' | 'Cannabis' | 'Tobacco' | 'Alcohol' | 'Other' | 'Multiple';
export type DomesticViolenceScreen = 'Negative' | 'Positive' | 'Declined';

export type RiskClassification = 'LOW' | 'MODERATE' | 'HIGH' | 'NOT_RECOMMENDED';

// Section 1: Patient Demographics & Pregnancy History
export interface Section1Data {
  patient_id: string;
  age: number;
  gravida: number;
  para: number;
  gestational_age_weeks: number;
  edd: string; // ISO date
  bmi: number;
  blood_type: BloodType;
  rh_status: RhStatus;
}

// Section 2: Current Pregnancy Complications
export interface Section2Data {
  preeclampsia: boolean;
  gestational_diabetes: GestationalDiabetes;
  placenta_previa: PlacentaPrevia;
  placental_abruption: boolean;
  preterm_labor_history: boolean;
  current_preterm_labor: boolean;
  cervical_insufficiency: boolean;
  iugr: boolean;
  oligohydramnios: boolean;
  polyhydramnios: boolean;
  cholestasis: boolean;
}

// Section 3: Obstetric History
export interface Section3Data {
  previous_cesarean: number;
  cesarean_type?: CesareanType;
  previous_uterine_surgery: boolean;
  uterine_surgery_type?: string;
  previous_pph: boolean;
  pph_severity?: PPHSeverity;
  previous_shoulder_dystocia: boolean;
  previous_stillbirth: boolean;
  previous_neonatal_death: boolean;
  inter_pregnancy_interval?: number; // months
}

// Section 4: Medical History
export interface Section4Data {
  chronic_hypertension: boolean;
  cardiac_disease: boolean;
  cardiac_disease_type?: string;
  seizure_disorder: boolean;
  seizure_controlled?: boolean;
  blood_clotting_disorder: boolean;
  clotting_disorder_type?: string;
  autoimmune_disease: boolean;
  autoimmune_type?: string;
  thyroid_disorder: ThyroidDisorder;
  renal_disease: boolean;
  hepatic_disease: boolean;
  sickle_cell_disease: boolean;
  current_medications?: string;
}

// Section 5: Lab Work & Vitals
export interface Section5Data {
  hemoglobin: number;
  hematocrit: number;
  platelet_count: number;
  gbs_status: GBSStatus;
  bp_systolic: number;
  bp_diastolic: number;
  proteinuria: Proteinuria;
  glucose_screening: GlucoseScreening;
}

// Section 6: Fetal Assessment
export interface Section6Data {
  presentation: Presentation;
  fetal_number: FetalNumber;
  estimated_fetal_weight?: number;
  fetal_growth_trajectory: GrowthTrajectory;
  amniotic_fluid_index: AmnioticFluidIndex;
  fetal_heart_rate_baseline: number;
  nst_result?: NSTResult;
}

// Section 7: Psychosocial & Logistics
export interface Section7Data {
  distance_to_hospital: number; // minutes
  transport_plan: boolean;
  support_person_available: boolean;
  mental_health_concerns: MentalHealth;
  substance_use: SubstanceUse;
  domestic_violence_screen: DomesticViolenceScreen;
  informed_consent_signed: boolean;
}

// Complete assessment form data
export interface AssessmentFormData {
  section1: Section1Data;
  section2: Section2Data;
  section3: Section3Data;
  section4: Section4Data;
  section5: Section5Data;
  section6: Section6Data;
  section7: Section7Data;
}

// Auto-red trigger record
export interface AutoRedTrigger {
  field: string;
  section: number;
  description: string;
  clinical_text: string;
}

// Section score breakdown
export interface SectionScore {
  section: number;
  name: string;
  score: number;
  factors: { field: string; points: number; description: string }[];
}

// Scoring engine result
export interface ScoringResult {
  totalScore: number;
  classification: RiskClassification;
  autoRedTriggers: AutoRedTrigger[];
  sectionScores: SectionScore[];
  hasAutoRed: boolean;
}

// Provider override
export interface ProviderOverride {
  provider_override: boolean;
  override_classification?: RiskClassification;
  override_rationale?: string;
  provider_signature: string;
  assessment_date: string; // ISO date
}

// Full assessment record (database)
export interface Assessment {
  id: string;
  user_id: string;
  patient_id: string;
  form_data: AssessmentFormData;
  scoring_result: ScoringResult;
  provider_override?: ProviderOverride;
  status: 'in_progress' | 'completed';
  created_at: string;
  updated_at: string;
}
