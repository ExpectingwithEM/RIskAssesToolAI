import type {
  AssessmentFormData,
  AutoRedTrigger,
  ScoringResult,
  SectionScore,
  RiskClassification,
} from '@/types/assessment';

/**
 * Pure scoring engine — deterministic, no side effects.
 * Takes complete form data and returns risk classification.
 */
export function calculateRiskScore(data: AssessmentFormData): ScoringResult {
  const autoRedTriggers: AutoRedTrigger[] = [];
  const sectionScores: SectionScore[] = [];

  // --- Section 1: Demographics ---
  const s1Factors: SectionScore['factors'] = [];
  if (data.section1.age < 16) {
    autoRedTriggers.push({
      field: 'age',
      section: 1,
      description: 'Age under 16',
      clinical_text: 'Patient age under 16 — requires high-risk obstetric management',
    });
  }
  if (data.section1.age > 45) {
    autoRedTriggers.push({
      field: 'age',
      section: 1,
      description: 'Age over 45',
      clinical_text: 'Advanced maternal age over 45 — elevated risk for chromosomal abnormalities, hypertensive disorders, and placental complications',
    });
  }
  if (data.section1.bmi > 45) {
    autoRedTriggers.push({
      field: 'bmi',
      section: 1,
      description: 'BMI > 45',
      clinical_text: 'BMI > 45 — elevated risk for labor complications, anesthetic challenges, and postpartum hemorrhage requiring hospital resources',
    });
  }
  sectionScores.push({ section: 1, name: 'Demographics & Pregnancy History', score: 0, factors: s1Factors });

  // --- Section 2: Current Pregnancy Complications ---
  const s2Factors: SectionScore['factors'] = [];
  if (data.section2.preeclampsia) {
    autoRedTriggers.push({
      field: 'preeclampsia',
      section: 2,
      description: 'Active preeclampsia',
      clinical_text: 'Active preeclampsia — risk of seizure, HELLP syndrome, and placental abruption requiring continuous monitoring and IV access',
    });
  }
  if (data.section2.placenta_previa === 'Complete' || data.section2.placenta_previa === 'Marginal') {
    autoRedTriggers.push({
      field: 'placenta_previa',
      section: 2,
      description: `Placenta previa (${data.section2.placenta_previa.toLowerCase()})`,
      clinical_text: 'Placenta previa — high risk of hemorrhage requiring immediate surgical capability',
    });
  }
  if (data.section2.placental_abruption) {
    autoRedTriggers.push({
      field: 'placental_abruption',
      section: 2,
      description: 'Placental abruption',
      clinical_text: 'Placental abruption — obstetric emergency requiring immediate surgical intervention',
    });
  }
  if (data.section2.current_preterm_labor && data.section1.gestational_age_weeks < 37) {
    autoRedTriggers.push({
      field: 'current_preterm_labor',
      section: 2,
      description: 'Active preterm labor before 37 weeks',
      clinical_text: 'Active preterm labor — neonatal resuscitation and NICU access required',
    });
  }
  sectionScores.push({ section: 2, name: 'Current Pregnancy Complications', score: 0, factors: s2Factors });

  // --- Section 3: Obstetric History ---
  const s3Factors: SectionScore['factors'] = [];
  if (data.section3.previous_cesarean >= 2) {
    autoRedTriggers.push({
      field: 'previous_cesarean',
      section: 3,
      description: 'Two or more previous cesareans',
      clinical_text: 'Two or more previous cesarean deliveries — uterine rupture risk exceeds homebirth safety threshold',
    });
  }
  if (data.section3.cesarean_type === 'Classical') {
    autoRedTriggers.push({
      field: 'cesarean_type',
      section: 3,
      description: 'Previous classical cesarean incision',
      clinical_text: 'Previous classical cesarean incision — significantly elevated uterine rupture risk',
    });
  }
  // Combination trigger: uterine surgery + previous cesarean
  if (data.section3.previous_uterine_surgery && data.section3.previous_cesarean > 0) {
    autoRedTriggers.push({
      field: 'uterine_surgery_cesarean_combo',
      section: 3,
      description: 'Previous uterine surgery combined with previous cesarean',
      clinical_text: 'Previous uterine surgery combined with placenta previa — compounded hemorrhage and rupture risk',
    });
  }
  // Scoring: 1 previous low-transverse cesarean
  if (data.section3.previous_cesarean === 1 && data.section3.cesarean_type !== 'Classical') {
    s3Factors.push({ field: 'previous_cesarean', points: 15, description: 'Previous cesarean (low transverse, 1)' });
  }
  if (data.section3.previous_pph) {
    if (data.section3.pph_severity === 'Severe') {
      s3Factors.push({ field: 'previous_pph', points: 10, description: 'Previous postpartum hemorrhage (severe)' });
    } else {
      s3Factors.push({ field: 'previous_pph', points: 5, description: 'Previous postpartum hemorrhage (mild)' });
    }
  }
  if (data.section3.previous_shoulder_dystocia) {
    s3Factors.push({ field: 'previous_shoulder_dystocia', points: 8, description: 'Previous shoulder dystocia' });
  }
  const s3Score = s3Factors.reduce((sum, f) => sum + f.points, 0);
  sectionScores.push({ section: 3, name: 'Obstetric History', score: s3Score, factors: s3Factors });

  // --- Section 4: Medical History ---
  const s4Factors: SectionScore['factors'] = [];
  if (data.section4.cardiac_disease) {
    autoRedTriggers.push({
      field: 'cardiac_disease',
      section: 4,
      description: 'Active cardiac disease',
      clinical_text: 'Active cardiac disease — requires continuous cardiac monitoring and anesthetic team availability',
    });
  }
  if (data.section4.seizure_disorder && data.section4.seizure_controlled === false) {
    autoRedTriggers.push({
      field: 'seizure_disorder',
      section: 4,
      description: 'Uncontrolled seizure disorder',
      clinical_text: 'Uncontrolled seizure disorder — risk of seizure during labor without emergency management resources',
    });
  }
  if (data.section4.blood_clotting_disorder) {
    autoRedTriggers.push({
      field: 'blood_clotting_disorder',
      section: 4,
      description: 'Blood clotting disorder',
      clinical_text: 'Blood clotting disorder — hemorrhage risk requires immediate access to blood products and surgical intervention',
    });
  }
  if (data.section4.sickle_cell_disease) {
    autoRedTriggers.push({
      field: 'sickle_cell_disease',
      section: 4,
      description: 'Sickle cell disease',
      clinical_text: 'Sickle cell disease — risk of crisis during labor stress requiring hospital management',
    });
  }
  sectionScores.push({ section: 4, name: 'Medical History', score: 0, factors: s4Factors });

  // --- Section 5: Lab Work & Vitals ---
  const s5Factors: SectionScore['factors'] = [];
  if (data.section5.hemoglobin < 8.0) {
    autoRedTriggers.push({
      field: 'hemoglobin',
      section: 5,
      description: 'Severe anemia (Hgb < 8.0)',
      clinical_text: 'Severe anemia (Hgb < 8.0) — inadequate oxygen-carrying capacity for labor demands; hemorrhage risk',
    });
  } else if (data.section5.hemoglobin < 10.0) {
    s5Factors.push({ field: 'hemoglobin', points: 5, description: 'Hemoglobin 8.0–9.9 g/dL' });
  } else if (data.section5.hemoglobin < 11.0) {
    s5Factors.push({ field: 'hemoglobin', points: 2, description: 'Hemoglobin 10.0–10.9 g/dL' });
  }

  if (data.section5.platelet_count < 100) {
    autoRedTriggers.push({
      field: 'platelet_count',
      section: 5,
      description: 'Thrombocytopenia (platelets < 100k)',
      clinical_text: 'Thrombocytopenia (platelets < 100k) — bleeding risk and epidural contraindication relevant to emergency transfer',
    });
  }

  if (data.section5.bp_systolic >= 160 || data.section5.bp_diastolic >= 110) {
    autoRedTriggers.push({
      field: 'blood_pressure',
      section: 5,
      description: 'Severe-range blood pressure',
      clinical_text: 'Severe-range blood pressure — risk of stroke, seizure, and end-organ damage requiring IV antihypertensives',
    });
  } else if (data.section5.bp_systolic >= 140 || data.section5.bp_diastolic >= 90) {
    s5Factors.push({ field: 'blood_pressure', points: 8, description: 'Elevated blood pressure (140-159/90-109)' });
  }

  const proteinuriaLevel = ['None', 'Trace', '1+', '2+', '3+', '4+'].indexOf(data.section5.proteinuria);
  if (proteinuriaLevel >= 3) { // 2+ or higher
    s5Factors.push({ field: 'proteinuria', points: 5, description: `Proteinuria (${data.section5.proteinuria})` });
  }

  const s5Score = s5Factors.reduce((sum, f) => sum + f.points, 0);
  sectionScores.push({ section: 5, name: 'Lab Work & Vitals', score: s5Score, factors: s5Factors });

  // --- Section 6: Fetal Assessment ---
  const s6Factors: SectionScore['factors'] = [];
  if (data.section6.presentation === 'Transverse' && data.section1.gestational_age_weeks >= 37) {
    autoRedTriggers.push({
      field: 'presentation',
      section: 6,
      description: 'Persistent transverse lie at term',
      clinical_text: 'Persistent transverse lie at term — vaginal delivery not possible; cesarean delivery required',
    });
  }
  if (data.section6.fetal_number !== 'Singleton') {
    autoRedTriggers.push({
      field: 'fetal_number',
      section: 6,
      description: 'Multiple gestation',
      clinical_text: 'Multiple gestation — requires continuous fetal monitoring and immediate surgical capability',
    });
  }
  if (data.section6.nst_result === 'Non-reactive') {
    autoRedTriggers.push({
      field: 'nst_result',
      section: 6,
      description: 'Non-reactive NST',
      clinical_text: 'Non-reactive non-stress test — fetal status requires further evaluation with hospital-based monitoring',
    });
  }

  // Breech
  if (data.section6.presentation === 'Breech') {
    s6Factors.push({ field: 'presentation', points: 12, description: 'Breech presentation' });
  }

  // Growth trajectory with modifier
  if (data.section6.fetal_growth_trajectory === 'Large-for-gestational-age') {
    const lgaPoints = data.section3.previous_cesarean > 0 ? 8 : 5;
    s6Factors.push({
      field: 'fetal_growth_trajectory',
      points: lgaPoints,
      description: `Large for gestational age${data.section3.previous_cesarean > 0 ? ' (with previous cesarean modifier)' : ''}`,
    });
  } else if (data.section6.fetal_growth_trajectory === 'Small-for-gestational-age') {
    s6Factors.push({ field: 'fetal_growth_trajectory', points: 8, description: 'Small for gestational age' });
  }

  const s6Score = s6Factors.reduce((sum, f) => sum + f.points, 0);
  sectionScores.push({ section: 6, name: 'Fetal Assessment', score: s6Score, factors: s6Factors });

  // --- Section 7: Psychosocial & Logistics ---
  const s7Factors: SectionScore['factors'] = [];
  if (data.section7.distance_to_hospital > 30) {
    s7Factors.push({ field: 'distance_to_hospital', points: 10, description: 'Distance to hospital > 30 minutes' });
  } else if (data.section7.distance_to_hospital >= 20) {
    s7Factors.push({ field: 'distance_to_hospital', points: 5, description: 'Distance to hospital 20–30 minutes' });
  }
  if (!data.section7.transport_plan) {
    s7Factors.push({ field: 'transport_plan', points: 8, description: 'No written transport plan' });
  }
  if (data.section7.mental_health_concerns === 'Severe') {
    s7Factors.push({ field: 'mental_health_concerns', points: 5, description: 'Severe mental health concerns' });
  }
  if (data.section7.substance_use !== 'None') {
    s7Factors.push({ field: 'substance_use', points: 3, description: `Substance use: ${data.section7.substance_use.toLowerCase()}` });
  }
  if (data.section7.domestic_violence_screen === 'Positive') {
    s7Factors.push({ field: 'domestic_violence_screen', points: 5, description: 'Positive domestic violence screen' });
  }

  const s7Score = s7Factors.reduce((sum, f) => sum + f.points, 0);
  sectionScores.push({ section: 7, name: 'Psychosocial & Logistics', score: s7Score, factors: s7Factors });

  // --- Calculate total ---
  const totalScore = sectionScores.reduce((sum, s) => sum + s.score, 0);
  const hasAutoRed = autoRedTriggers.length > 0;

  let classification: RiskClassification;
  if (hasAutoRed || totalScore >= 51) {
    classification = 'NOT_RECOMMENDED';
  } else if (totalScore >= 31) {
    classification = 'HIGH';
  } else if (totalScore >= 16) {
    classification = 'MODERATE';
  } else {
    classification = 'LOW';
  }

  return {
    totalScore,
    classification,
    autoRedTriggers,
    sectionScores,
    hasAutoRed,
  };
}

/**
 * Get display info for a risk classification
 */
export function getClassificationDisplay(classification: RiskClassification) {
  switch (classification) {
    case 'LOW':
      return {
        label: 'LOW RISK',
        heading: 'LOW RISK — Appropriate Candidate for Homebirth',
        color: 'green',
        bgClass: 'bg-green-100 text-green-800 border-green-300',
        summary: 'Based on the clinical data provided, this patient presents as a low-risk candidate for planned homebirth. Standard homebirth protocols and monitoring are appropriate. Continue routine prenatal care and ensure transport plan is current.',
      };
    case 'MODERATE':
      return {
        label: 'MODERATE RISK',
        heading: 'MODERATE RISK — Homebirth with Enhanced Monitoring',
        color: 'yellow',
        bgClass: 'bg-yellow-100 text-yellow-800 border-yellow-300',
        summary: 'Based on the clinical data provided, this patient presents with moderate risk factors for planned homebirth. Homebirth may proceed with an enhanced monitoring plan. Review the identified risk factors below and document your enhanced monitoring plan addressing each factor.',
      };
    case 'HIGH':
      return {
        label: 'HIGH RISK',
        heading: 'HIGH RISK — Significant Risk Factors Identified',
        color: 'orange',
        bgClass: 'bg-orange-100 text-orange-800 border-orange-300',
        summary: 'Based on the clinical data provided, this patient presents with significant risk factors for planned homebirth. A thorough informed consent process addressing each identified risk factor is required. Consider whether the cumulative risk profile warrants hospital-based care. Document detailed discussion with patient.',
      };
    case 'NOT_RECOMMENDED':
      return {
        label: 'NOT RECOMMENDED',
        heading: 'NOT RECOMMENDED — Hospital Birth Advised',
        color: 'red',
        bgClass: 'bg-red-100 text-red-800 border-red-300',
        summary: 'Based on the clinical data provided, the cumulative risk score exceeds the threshold for recommended homebirth. Hospital-based birth is advised. If the patient elects to proceed with homebirth against recommendation, detailed informed consent and against-medical-advice documentation are required.',
      };
  }
}
