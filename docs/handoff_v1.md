# Homebirth Risk Assessment Tool — Developer Handoff v1

## Project Overview
A web-based clinical risk stratification tool for homebirth midwifery practices. The tool collects clinical data across 7 assessment sections, calculates a risk score, identifies auto-red triggers, and produces a clinical classification with actionable output.

## Tech Stack
- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Row Level Security)
- **Deployment**: Vercel
- **PDF Export**: Client-side generation (html2canvas + jsPDF or react-pdf)

## Architecture

### Data Flow
```
User Login → New Assessment → 7-Section Form → Score Calculation →
Classification → Output Display → Save to Database → PDF Export
```

### Authentication
- Supabase Auth with email/password
- Each provider has their own account
- Row Level Security ensures providers only see their own assessments
- Anonymous patient IDs (no PHI in patient identification)

### Database Tables
1. `profiles` — Provider profile data (linked to auth.users)
2. `assessments` — Complete assessment records
3. `assessment_sections` — Individual section data (JSONB)
4. `auto_red_triggers` — Log of triggered auto-reds per assessment

### Scoring Engine
- Pure TypeScript function — no database dependency for calculation
- Input: complete form data object
- Output: { totalScore, classification, autoRedTriggers[], sectionScores{} }
- Must be deterministic and testable

### Key Business Rules
1. Auto-red triggers immediately override score-based classification
2. Combination trigger: placenta previa (any) + previous cesarean = auto-red
3. Growth trajectory modifier: LGA + previous cesarean = +8 instead of +5
4. Provider can override classification with documented rationale
5. Override does NOT change the calculated score — it adds a separate classification

### Form Behavior
- Save progress between sections (localStorage + database)
- Conditional fields appear/disappear based on parent field values
- Validation on each section before proceeding
- Back navigation preserves entered data
- Assessment can be resumed from any section

### Output Requirements
- Summary card with classification badge (color-coded)
- Section-by-section score breakdown
- List of all auto-red triggers (if any)
- List of all contributing risk factors with point values
- Provider override section (if applicable)
- Print-friendly layout
- PDF export
- Timestamp and provider signature line

## File Structure
```
src/
├── app/
│   ├── page.tsx                    # Dashboard / assessment list
│   ├── layout.tsx                  # Root layout with auth
│   ├── auth/
│   │   └── page.tsx                # Login / register
│   ├── assessment/
│   │   ├── page.tsx                # New assessment entry
│   │   ├── [id]/
│   │   │   ├── page.tsx            # Assessment form (multi-section)
│   │   │   └── results/
│   │   │       └── page.tsx        # Results display
│   ├── api/
│   │   └── auth/
│   │       └── callback/
│   │           └── route.ts        # Supabase auth callback
├── components/
│   ├── AssessmentForm.tsx           # Main form container
│   ├── sections/                    # One component per form section
│   │   ├── Section1Demographics.tsx
│   │   ├── Section2Complications.tsx
│   │   ├── Section3ObstetricHistory.tsx
│   │   ├── Section4MedicalHistory.tsx
│   │   ├── Section5LabWork.tsx
│   │   ├── Section6FetalAssessment.tsx
│   │   └── Section7Psychosocial.tsx
│   ├── ResultsDisplay.tsx
│   ├── RiskBadge.tsx
│   ├── AutoRedAlert.tsx
│   └── FormField.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts               # Browser client
│   │   ├── server.ts               # Server client
│   │   └── middleware.ts            # Auth middleware
│   ├── scoring.ts                   # Scoring engine
│   └── validation.ts               # Form validation
├── types/
│   └── assessment.ts                # TypeScript types
└── middleware.ts                     # Next.js middleware for auth
```

## Security Requirements
- No PHI in patient identification fields
- Row Level Security on all tables
- HTTPS only (handled by Vercel)
- Session-based auth with Supabase
- Provider override requires authenticated signature
