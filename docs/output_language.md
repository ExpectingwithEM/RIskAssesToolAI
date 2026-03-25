# Homebirth Risk Assessment Tool — Clinical Output Language v1

## Classification Output Text

### LOW RISK (0–15 points, no auto-red triggers)
**Badge**: Green
**Heading**: LOW RISK — Appropriate Candidate for Homebirth
**Summary Text**:
> Based on the clinical data provided, this patient presents as a low-risk candidate for planned homebirth. Standard homebirth protocols and monitoring are appropriate. Continue routine prenatal care and ensure transport plan is current.

### MODERATE RISK (16–30 points, no auto-red triggers)
**Badge**: Yellow
**Heading**: MODERATE RISK — Homebirth with Enhanced Monitoring
**Summary Text**:
> Based on the clinical data provided, this patient presents with moderate risk factors for planned homebirth. Homebirth may proceed with an enhanced monitoring plan. Review the identified risk factors below and document your enhanced monitoring plan addressing each factor.

**Additional**: Display "Enhanced Monitoring Recommendations" section with factor-specific suggestions.

### HIGH RISK (31–50 points, no auto-red triggers)
**Badge**: Orange
**Heading**: HIGH RISK — Significant Risk Factors Identified
**Summary Text**:
> Based on the clinical data provided, this patient presents with significant risk factors for planned homebirth. A thorough informed consent process addressing each identified risk factor is required. Consider whether the cumulative risk profile warrants hospital-based care. Document detailed discussion with patient.

**Additional**: Display "Required Informed Consent Discussion Points" with each risk factor.

### NOT RECOMMENDED (51+ points OR any auto-red trigger)
**Badge**: Red
**Heading**: NOT RECOMMENDED — Hospital Birth Advised
**Summary Text (score-based)**:
> Based on the clinical data provided, the cumulative risk score exceeds the threshold for recommended homebirth. Hospital-based birth is advised. If the patient elects to proceed with homebirth against recommendation, detailed informed consent and against-medical-advice documentation are required.

**Summary Text (auto-red trigger)**:
> Based on the clinical data provided, one or more absolute contraindications to homebirth have been identified. Hospital-based birth is strongly advised. The following conditions require hospital-level resources that cannot be replicated in a home setting:
> [List of triggered auto-red conditions]

---

## Auto-Red Trigger Output Text

Each auto-red trigger displays with a red alert icon and specific clinical language:

| Trigger | Clinical Output Text |
|---------|---------------------|
| Age < 16 | "Patient age under 16 — requires high-risk obstetric management" |
| Age > 45 | "Advanced maternal age over 45 — elevated risk for chromosomal abnormalities, hypertensive disorders, and placental complications" |
| BMI > 45 | "BMI > 45 — elevated risk for labor complications, anesthetic challenges, and postpartum hemorrhage requiring hospital resources" |
| Preeclampsia | "Active preeclampsia — risk of seizure, HELLP syndrome, and placental abruption requiring continuous monitoring and IV access" |
| Placenta previa (complete/marginal) | "Placenta previa — high risk of hemorrhage requiring immediate surgical capability" |
| Placental abruption | "Placental abruption — obstetric emergency requiring immediate surgical intervention" |
| Current preterm labor < 37w | "Active preterm labor — neonatal resuscitation and NICU access required" |
| Previous cesarean ≥ 2 | "Two or more previous cesarean deliveries — uterine rupture risk exceeds homebirth safety threshold" |
| Classical cesarean | "Previous classical cesarean incision — significantly elevated uterine rupture risk" |
| Cardiac disease | "Active cardiac disease — requires continuous cardiac monitoring and anesthetic team availability" |
| Seizure disorder (uncontrolled) | "Uncontrolled seizure disorder — risk of seizure during labor without emergency management resources" |
| Blood clotting disorder | "Blood clotting disorder — hemorrhage risk requires immediate access to blood products and surgical intervention" |
| Sickle cell disease | "Sickle cell disease — risk of crisis during labor stress requiring hospital management" |
| Hemoglobin < 8.0 | "Severe anemia (Hgb < 8.0) — inadequate oxygen-carrying capacity for labor demands; hemorrhage risk" |
| Platelets < 100k | "Thrombocytopenia (platelets < 100k) — bleeding risk and epidural contraindication relevant to emergency transfer" |
| BP ≥ 160/110 | "Severe-range blood pressure — risk of stroke, seizure, and end-organ damage requiring IV antihypertensives" |
| Transverse lie ≥ 37w | "Persistent transverse lie at term — vaginal delivery not possible; cesarean delivery required" |
| Multiple gestation | "Multiple gestation — requires continuous fetal monitoring and immediate surgical capability" |
| Non-reactive NST | "Non-reactive non-stress test — fetal status requires further evaluation with hospital-based monitoring" |
| Combination: placenta + surgery | "Previous uterine surgery combined with placenta previa — compounded hemorrhage and rupture risk" |

---

## Score Breakdown Output

For each contributing factor, display:
```
[Factor Name] .......................... +[X] points
  Clinical note: [brief explanation]
```

Example:
```
Previous cesarean (low transverse, 1) ... +15 points
  Clinical note: TOLAC/VBAC at home carries approximately 0.5-0.7%
  uterine rupture risk. Ensure transport time under 20 minutes.

Distance to hospital (35 minutes) ....... +10 points
  Clinical note: Transport time exceeds 30-minute threshold.
  Emergency cesarean capability not available within optimal window.

Previous PPH (severe) ................... +10 points
  Clinical note: History of severe hemorrhage increases recurrence
  risk. Ensure oxytocin and transport supplies readily available.
```

---

## Provider Override Output

When a provider override is applied, display:
```
⚠ PROVIDER OVERRIDE APPLIED
Calculated Classification: [ORIGINAL]
Override Classification: [NEW]
Provider Rationale: [free text from provider]
Provider: [name]
Date: [date]

This assessment has been modified by the clinical provider.
The calculated risk score and classification remain on record.
```
