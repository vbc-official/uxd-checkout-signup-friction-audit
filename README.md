# Auditing Signup, Onboarding, and Checkout Flows to Cut Friction (Kiểm toán luồng đăng ký, Onboarding và thanh toán để giảm ma sát)

> **Category / Danh mục:** UI/UX & Design Systems | **Repository:** `vbc-official/uxd-checkout-signup-friction-audit` | **License:** MIT

- **EN:** Systematically audits registration, onboarding, and checkout funnels to eliminate unnecessary fields, cognitive load, surprise costs, and technical friction that cause abandonment.
- **VI:** **Kiểm toán luồng đăng ký, Onboarding và thanh toán để giảm ma sát** - Rà soát có hệ thống các phễu đăng ký, làm quen sản phẩm và thanh toán nhằm loại bỏ trường nhập thừa, giảm tải nhận thức, tránh chi phí ẩn và khắc phục lỗi kỹ thuật gây bỏ giỏ hàng.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Auditing Signup, Onboarding, and Checkout Flows to Cut Friction** (**Kiểm toán luồng đăng ký, Onboarding và thanh toán để giảm ma sát**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Diagnosing high drop-off rates in signup, trial activation, or e-commerce checkout funnels.
- Redesigning multi-step forms, payment screens, or account creation flows before launch.
- Reducing time-to-value and form completion errors on mobile and desktop.

**Sample Prompts (EN / VI):**
- *"Use `uxd-checkout-signup-friction-audit` to execute Auditing Signup, Onboarding, and Checkout Flows to Cut Friction for my current project."*
- *"Áp dụng skill `uxd-checkout-signup-friction-audit` (Kiểm toán luồng đăng ký, Onboarding và thanh toán để giảm ma sát) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Auditing Signup, Onboarding, and Checkout Flows to Cut Friction."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Ask only for information strictly required at the current step; defer optional profile fields until after value is delivered.
- Eliminate surprises early: show total pricing, shipping, taxes, and plan terms before the final payment step.
- Support guest checkout, autofill, social/passkey sign-in, and inline validation to minimize typing effort.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Funnel Screens / URL** | Screenshots, Figma flows, or live staging screens from entry to confirmation. |
| **Funnel Analytics** | Step-by-step conversion rates, drop-off points, and top form validation errors if available. |
| **Business & Legal Constraints** | Mandatory compliance fields (KYC, VAT/tax ID, consent checkboxes, payment methods). |
| **Target Device Mix** | Mobile vs. desktop traffic split to prioritize keyboard and autofill ergonomics. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Funnel Screens / URL": "<Screenshots, Figma flows, or live staging screen>",
  "Funnel Analytics": "<Step-by-step conversion rates, drop-off points, >",
  "Business & Legal Constraints": "<Mandatory compliance fields (KYC, VAT/tax ID, co>",
  "Target Device Mix": "<Mobile vs. desktop traffic split to prioritize k>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Walk Through the Flow & Map Every Interaction
  - Count total steps, required fields, optional fields, clicks/taps, and external redirects (e.g., email verification loops).
  - Record time-to-complete on both mobile and desktop with realistic test data.

### Step 2: Audit Field Necessity & Deferral Opportunities
  - Challenge every input field: mark each as 'Legally/Technically Required Now', 'Deferrable to Post-Activation', or 'Removable'.
  - Replace redundant inputs (e.g., separate First/Last name when Full Name suffices, or Confirm Password when show-password toggle exists).

### Step 3: Inspect Form Ergonomics, Autofill, and Validation
  - Check HTML autocomplete attributes, mobile inputmode (numeric, email, tel), and single-column form layout.
  - Verify inline validation fires on blur (not prematurely on keystroke) and preserves all entered data on error.

### Step 4: Evaluate Trust Signals, Cost Transparency, and Escape Hatches
  - Identify hidden fees, forced account creation before checkout, or unclear cancellation/refund terms.
  - Ensure clear progress indicators, order summary visibility, and easy step-back editing without losing state.

### Step 5: Prioritize Friction Fixes by Impact vs. Effort
  - Rank findings into Quick Wins (copy, field removal, inputmode), Medium (inline validation, guest checkout), and Structural (flow consolidation).
  - Define A/B test hypotheses and primary metrics (step completion rate, time-to-checkout, error rate).

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Field Reduction Rule: Every removed non-essential field measurably reduces cognitive load; aim for <= 3-4 fields on initial signup.
- Single-Column Rule: Always use single-column layouts for forms (except paired short fields like City/State/ZIP or MM/YY + CVC).
- Premature Validation Rule: Validate format on blur (after user leaves field), clear errors immediately on valid input.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Forcing email verification before letting the user see the product workspace.
- [!] Requiring users to create an account before they can view shipping costs or complete a one-time purchase.
- [!] Showing a generic 'Invalid card' or 'Form error' banner at the top without scrolling to or highlighting the failing field.

### Verification Checklist
- [ ] Step-by-step friction audit table scoring field count, cognitive load, and technical blockers.
- [ ] Field-rationalization matrix (Keep / Defer / Delete) for every form input.
- [ ] Prioritized remediation backlog with projected conversion impact and A/B test metrics.
- [ ] Mobile form ergonomics check (inputmode, autocomplete, sticky primary CTA, error scroll).

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/uxd-checkout-signup-friction-audit.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\uxd-checkout-signup-friction-audit` (Windows) or `~/.gemini/config/plugins/uxd-checkout-signup-friction-audit` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/uxd-checkout-signup-friction-audit/` into `.agents/skills/uxd-checkout-signup-friction-audit` or `.claude/skills/uxd-checkout-signup-friction-audit`.

### Repository Layout / Cấu trúc tệp
```text
uxd-checkout-signup-friction-audit/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/uxd-checkout-signup-friction-audit/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
