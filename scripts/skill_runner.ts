import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "282",
  "slug": "uxd-checkout-signup-friction-audit",
  "title": "Auditing Signup, Onboarding, and Checkout Flows to Cut Friction",
  "description": "Systematically audits registration, onboarding, and checkout funnels to eliminate unnecessary fields, cognitive load, surprise costs, and technical friction that cause abandonment.",
  "category": "UI/UX & Design Systems",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Funnel Screens / URL",
      "detail": "Screenshots, Figma flows, or live staging screens from entry to confirmation."
    },
    {
      "field": "Funnel Analytics",
      "detail": "Step-by-step conversion rates, drop-off points, and top form validation errors if available."
    },
    {
      "field": "Business & Legal Constraints",
      "detail": "Mandatory compliance fields (KYC, VAT/tax ID, consent checkboxes, payment methods)."
    },
    {
      "field": "Target Device Mix",
      "detail": "Mobile vs. desktop traffic split to prioritize keyboard and autofill ergonomics."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Walk Through the Flow & Map Every Interaction",
      "actions": [
        "Count total steps, required fields, optional fields, clicks/taps, and external redirects (e.g., email verification loops).",
        "Record time-to-complete on both mobile and desktop with realistic test data."
      ]
    },
    {
      "stepTitle": "Audit Field Necessity & Deferral Opportunities",
      "actions": [
        "Challenge every input field: mark each as 'Legally/Technically Required Now', 'Deferrable to Post-Activation', or 'Removable'.",
        "Replace redundant inputs (e.g., separate First/Last name when Full Name suffices, or Confirm Password when show-password toggle exists)."
      ]
    },
    {
      "stepTitle": "Inspect Form Ergonomics, Autofill, and Validation",
      "actions": [
        "Check HTML autocomplete attributes, mobile inputmode (numeric, email, tel), and single-column form layout.",
        "Verify inline validation fires on blur (not prematurely on keystroke) and preserves all entered data on error."
      ]
    },
    {
      "stepTitle": "Evaluate Trust Signals, Cost Transparency, and Escape Hatches",
      "actions": [
        "Identify hidden fees, forced account creation before checkout, or unclear cancellation/refund terms.",
        "Ensure clear progress indicators, order summary visibility, and easy step-back editing without losing state."
      ]
    },
    {
      "stepTitle": "Prioritize Friction Fixes by Impact vs. Effort",
      "actions": [
        "Rank findings into Quick Wins (copy, field removal, inputmode), Medium (inline validation, guest checkout), and Structural (flow consolidation).",
        "Define A/B test hypotheses and primary metrics (step completion rate, time-to-checkout, error rate)."
      ]
    }
  ],
  "rules": [
    "Field Reduction Rule: Every removed non-essential field measurably reduces cognitive load; aim for <= 3-4 fields on initial signup.",
    "Single-Column Rule: Always use single-column layouts for forms (except paired short fields like City/State/ZIP or MM/YY + CVC).",
    "Premature Validation Rule: Validate format on blur (after user leaves field), clear errors immediately on valid input."
  ],
  "pitfalls": [
    "Forcing email verification before letting the user see the product workspace.",
    "Requiring users to create an account before they can view shipping costs or complete a one-time purchase.",
    "Showing a generic 'Invalid card' or 'Form error' banner at the top without scrolling to or highlighting the failing field."
  ],
  "checklist": [
    "Step-by-step friction audit table scoring field count, cognitive load, and technical blockers.",
    "Field-rationalization matrix (Keep / Defer / Delete) for every form input.",
    "Prioritized remediation backlog with projected conversion impact and A/B test metrics.",
    "Mobile form ergonomics check (inputmode, autocomplete, sticky primary CTA, error scroll)."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
