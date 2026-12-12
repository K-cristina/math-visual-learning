# NORTHSTAR-MVP-001 — Build the First Interactive Quadratic-Function Reasoning Prototype

- **Status:** In Progress — expression prototype quality gate passed; natural-language text input and provider-neutral server API implemented; automated validation passed; manual browser smoke test remains.
- **Priority:** P0
- **Governing decisions:** DR-004 and DR-005
- **Owner:** Project owner / AI work partner

## Objective

Deliver the smallest end-to-end Northstar experience that lets a learner submit a quadratic-function problem and receive a structured, mathematically grounded explanation with a consistent visual representation.

## System-level delivery principle

AI Work System's primary value is not increasing process completeness; it is shortening the distance from a product problem to validated user value. Prefer the smallest end-to-end user experience that can be tested over infrastructure that does not unblock user testing.

## Repository audit

The original `master` branch was inspected before implementation.

- No application source code, frontend framework, backend service, package manifest, or build configuration existed.
- `technical/` contained only a placeholder.
- Reusable assets were DR-004, DR-005, V1 Scope v0.2, product definition, explanation specification (subject to DR-004 alignment), quadratic candidate test set, and reviewed product artifacts.
- No application code needed refactoring. A new web application scaffold was required.
- The current explanation specification includes interactive prompts and feedback behavior that are not V1 requirements under DR-004.
- Product-support capability contracts and math-quality rubric are drafts; they guide implementation but do not certify any generated explanation as approved.

## Technical implementation

- React + TypeScript + Vite browser application.
- Deterministic quadratic mathematics remains separate from presentation.
- Node HTTP server exposes a local reasoning API; Vite proxies `/api` to it in development.
- A provider-neutral `ReasoningProvider` interface separates the API from the current deterministic rule-based provider.
- No database, accounts, student profiles, image storage, external model call, or deployment.
- No model API keys are exposed to the browser.

## Phase A — Expression prototype quality gate

- Strict parsing for a bounded quadratic polynomial.
- Decimal coefficients, omitted unit coefficients, repeated like terms, and explicit multiplication are supported.
- Malformed and unsupported input is rejected.
- Vertex, discriminant, roots, extremum, range, and graph geometry are derived from the same coefficients.
- Numerically stable root calculation and graph-axis visibility checks are covered by tests.
- Completing-the-square steps are shown in the explanation.

## Phase B — Natural-language text input and server API

### User journey

1. Learner enters one simplified-Chinese problem in natural language.
2. The text must contain exactly one explicit `y = ...` or `f(x) = ...` quadratic expression.
3. The server preserves the original problem and records the extracted expression's source span.
4. The provider returns one of `success`, `needs_clarification`, `unsupported`, or `failed`.
5. On success, the browser renders interpretation, mathematical structure, strategy, reasoning steps, conclusions, and graph geometry.
6. The result is labeled `draft`; no teacher review or learning-effectiveness claim is implied.

### Initial supported boundary

- Simplified-Chinese text.
- One explicit quadratic-function expression.
- Vertex, axis of symmetry, opening direction, extremum, range, and real roots.
- A unique function expression; multiple functions return clarification rather than arbitrary selection.

Explicitly unsupported:
- image input/OCR;
- word problems requiring mathematical modeling;
- quadratic inequalities and sign-interval solutions;
- systems, multiple-function intersections, calculus, and non-quadratic topics;
- multi-turn tutoring, answer collection, student profiles, or adaptive feedback.

## Acceptance criteria

- [x] React application scaffold and production build configuration exist.
- [x] Quadratic expression parser rejects malformed and unsupported input.
- [x] Decimal coefficients, omitted unit coefficients, repeated terms, and explicit multiplication are supported.
- [x] Vertex, roots, discriminant, extremum, and range are generated from deterministic calculations.
- [x] Numerically ill-conditioned roots are handled without avoidable cancellation.
- [x] Graph geometry is generated from the same coefficients as the explanation.
- [x] Completing-the-square derivation is presented as ordered, justified steps.
- [x] `GET /api/health` and `POST /api/reason` are covered by HTTP integration tests.
- [x] API returns typed success, clarification, unsupported, and failure states.
- [x] Original problem text and extracted expression provenance are preserved.
- [x] Multiple expressions are not silently resolved by choosing one.
- [x] Unsupported quadratic inequalities are explicitly rejected.
- [x] All generated explanations remain labeled `draft`.
- [x] No model key or student-level data is used.
- [x] GitHub Actions installs dependencies, runs tests, checks the server and frontend build, and fails on high/critical dependency vulnerabilities.
- [ ] Manual browser smoke test confirms the two-terminal local startup and UI behavior.
- [ ] Desktop and mobile layout are visually checked.
- [ ] At least five target students complete a later usability session; code completion alone does not satisfy this.
- [ ] Product owner selects a model provider and approves the mathematical validation boundary before any model-backed provider is connected.
- [ ] Image input and OCR are implemented and separately verified before claiming the complete V1 scope is met.

## Current evidence

- Original repository audit baseline: master HEAD `ae8d0c2cad5b9a6582bc7435e2c21a9901a14d5f`.
- The expression-only prototype was merged through PR #3.
- The natural-language/API implementation is on `northstar-mvp-001/interactive-quadratic-prototype`; latest validated head is `844f983e7c764a7bd4b2aee54855fe38f75d488e`.
- Follow-up PR #11 contains the local HTTP server factory, HTTP integration tests, server build configuration, and dependency/CI hardening.
- GitHub Actions run `48937621077` completed successfully for the latest branch head:
  - `npm install`: passed
  - dependency audit: 0 vulnerabilities
  - Vitest: 3 test files, 30 tests passed
  - `npm run build`: passed
- HTTP integration tests cover health, successful natural-language reasoning, empty input, and non-JSON requests.
- Provider tests cover expression extraction, source-span provenance, clarification, multiple functions, unsupported inequalities, preservation of original text, discriminant, extremum, range, and roots.
- No manual browser smoke test or student usability test has been performed.
- No model provider has been selected or connected.

## Next action

Run the app locally in two terminals (`npm run dev:server`, then `npm run dev`) and complete a manual browser smoke test. After that, resolve the model-provider decision and validation boundary before adding a model-backed provider. Do not deploy without explicit approval.
