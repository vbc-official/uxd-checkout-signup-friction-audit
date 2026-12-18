#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="282"
SKILL_SLUG="uxd-checkout-signup-friction-audit"
REPO_URL="https://github.com/vbc-official/uxd-checkout-signup-friction-audit.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Funnel Screens / URL" "Screenshots, Figma flows, or live staging screens from entry to confirmation."
  printf '  - %s: %s\n' "Funnel Analytics" "Step-by-step conversion rates, drop-off points, and top form validation errors if available."
  printf '  - %s: %s\n' "Business & Legal Constraints" "Mandatory compliance fields (KYC, VAT/tax ID, consent checkboxes, payment methods)."
  printf '  - %s: %s\n' "Target Device Mix" "Mobile vs. desktop traffic split to prioritize keyboard and autofill ergonomics."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Step-by-step friction audit table scoring field count, cognitive load, and technical blockers."
  printf '%s\n' "2. [ ] Field-rationalization matrix (Keep / Defer / Delete) for every form input."
  printf '%s\n' "3. [ ] Prioritized remediation backlog with projected conversion impact and A/B test metrics."
  printf '%s\n' "4. [ ] Mobile form ergonomics check (inputmode, autocomplete, sticky primary CTA, error scroll)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
