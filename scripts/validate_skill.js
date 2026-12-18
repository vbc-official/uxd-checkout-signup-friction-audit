#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
