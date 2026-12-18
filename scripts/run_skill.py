#!/usr/bin/env python3
"""Python runner and input validator for uxd-checkout-signup-friction-audit."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
