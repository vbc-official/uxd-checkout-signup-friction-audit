---
name: uxd-checkout-signup-friction-audit
description: >-
  Use when: Diagnosing high drop-off rates in signup, trial activation, or e-commerce checkout funnels. Systematically audits registration, onboarding, and checkout funnels to eliminate unnecessary fields, cognitive load, surprise costs, and technical friction that cause abandonment. Produces: Step-by-step friction audit table scoring field count, cognitive load, and technical blockers. | Kích hoạt khi cần: Kiểm toán luồng đăng ký, Onboarding và thanh toán để giảm ma sát - Rà soát có hệ thống các phễu đăng ký, làm quen sản phẩm và thanh toán nhằm loại bỏ trường nhập thừa, giảm tải nhận thức, tránh chi phí ẩn và khắc phục lỗi kỹ thuật gây bỏ giỏ hàng..
---

# Auditing Signup, Onboarding, and Checkout Flows to Cut Friction (Kiểm toán luồng đăng ký, Onboarding và thanh toán để giảm ma sát)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** UI/UX & Design Systems | **Repository:** `vbc-official/uxd-checkout-signup-friction-audit`
> **VI Summary:** Rà soát có hệ thống các phễu đăng ký, làm quen sản phẩm và thanh toán nhằm loại bỏ trường nhập thừa, giảm tải nhận thức, tránh chi phí ẩn và khắc phục lỗi kỹ thuật gây bỏ giỏ hàng.

## 1. When to Use / Khi nào kích hoạt
- Diagnosing high drop-off rates in signup, trial activation, or e-commerce checkout funnels.
- Redesigning multi-step forms, payment screens, or account creation flows before launch.
- Reducing time-to-value and form completion errors on mobile and desktop.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Ask only for information strictly required at the current step; defer optional profile fields until after value is delivered.
- Eliminate surprises early: show total pricing, shipping, taxes, and plan terms before the final payment step.
- Support guest checkout, autofill, social/passkey sign-in, and inline validation to minimize typing effort.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Funnel Screens / URL** | Screenshots, Figma flows, or live staging screens from entry to confirmation. |
| **Funnel Analytics** | Step-by-step conversion rates, drop-off points, and top form validation errors if available. |
| **Business & Legal Constraints** | Mandatory compliance fields (KYC, VAT/tax ID, consent checkboxes, payment methods). |
| **Target Device Mix** | Mobile vs. desktop traffic split to prioritize keyboard and autofill ergonomics. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Field Reduction Rule: Every removed non-essential field measurably reduces cognitive load; aim for <= 3-4 fields on initial signup.
- Single-Column Rule: Always use single-column layouts for forms (except paired short fields like City/State/ZIP or MM/YY + CVC).
- Premature Validation Rule: Validate format on blur (after user leaves field), clear errors immediately on valid input.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Forcing email verification before letting the user see the product workspace.
- [!] Requiring users to create an account before they can view shipping costs or complete a one-time purchase.
- [!] Showing a generic 'Invalid card' or 'Form error' banner at the top without scrolling to or highlighting the failing field.

### Verification Checklist
- [ ] Step-by-step friction audit table scoring field count, cognitive load, and technical blockers.
- [ ] Field-rationalization matrix (Keep / Defer / Delete) for every form input.
- [ ] Prioritized remediation backlog with projected conversion impact and A/B test metrics.
- [ ] Mobile form ergonomics check (inputmode, autocomplete, sticky primary CTA, error scroll).
