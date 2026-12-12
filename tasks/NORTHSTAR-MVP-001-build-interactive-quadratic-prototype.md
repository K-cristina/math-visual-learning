# NORTHSTAR-MVP-001 — Build the First Interactive Quadratic-Function Reasoning Prototype

- Status: In Progress — expression prototype quality gate passed; natural-language text input and provider-neutral server reasoning API implemented; current integration CI pending
- Priority: P0
- Governing decisions: DR-004 and DR-005
- Owner: Project owner / AI work partner

## System-level delivery principle

AI Work System's primary value is not increasing process completeness; it is shortening the distance from a product problem to validated user value. Prefer the smallest end-to-end user experience that can be tested over infrastructure that does not unblock user testing.

## Repository audit

The master branch was inspected before implementation.

- No existing application source code, frontend framework, backend service, package manifest, or build configuration was found.
- The technical directory contains only a placeholder file.
- Reusable assets are product decisions, V1 scope, explanation specification (subject to DR-004 alignment), quadratic-function candidate test set, and existing explanation examples.
- No application code needs refactoring. A new web application scaffold is required.
- The current explanation specification includes interactive prompts and feedback behavior that are not V1 requirements under DR-004.

## Initial technical direction

- React + TypeScript + Vite single-page web prototype.
- Keep deterministic quadratic calculations separate from presentation.
- Generate the graph and explanation from the same parsed coefficients.
- No account, profile, database, OCR, adaptive tutoring, or deployment in this slice.
- This first slice supports a constrained quadratic expression and a rule-based explanation. It is not a general natural-language AI solver.
- Never place model API keys in browser code. Any later model integration must be server-side.

## Initial user journey

1. Open the web page.
2. Enter a supported quadratic expression in the form y = ax² + bx + c.
3. Submit and see the recognized function.
4. Read the structure, completing-square rationale and derivation, vertex, axis, extremum, range, and roots where applicable.
5. Inspect a graph generated from the same coefficients.

## Current supported input boundary

- Input: a quadratic polynomial with optional `y =` or `f(x) =` prefix.
- Supports decimal coefficients, omitted unit coefficients, repeated like terms, and explicit multiplication symbols.
- Terms must be separated by explicit plus or minus operators.
- Coefficient absolute values must not exceed 1,000,000; the absolute value of the quadratic coefficient must be at least 0.000000000001.
- General natural-language questions, inequalities, systems, image input, and non-quadratic expressions are not supported.

## Acceptance criteria

- [ ] App installs and runs locally using documented commands.
- [ ] Supported quadratic expressions produce a structured explanation.
- [x] Unsupported and malformed input is rejected with a clear message, not guessed.
- [x] Decimal coefficients, omitted unit coefficients, and repeated like terms are handled correctly.
- [ ] Vertex, roots, discriminant, extremum, and range are correct for test cases.
- [x] Numerically ill-conditioned roots are handled without avoidable cancellation.
- [ ] Graph and explanation use the same parsed coefficients; axes are shown only when within the plotted domain.
- [x] Unit tests pass, including malformed inputs, decimal coefficients, repeated terms, numerical stability, and graph-axis visibility.
- [x] Full Vite production build passes.
- [ ] Layout is usable on desktop and mobile.
- [ ] No claim of arbitrary AI problem understanding or verified learning outcomes is made.
- [ ] Later usability test includes at least five target students; this is not satisfied by code completion.

## Current evidence

- Audited master HEAD: ae8d0c2cad5b9a6582bc7435e2c21a9901a14d5f.
- Read AGENTS.md, README.md, DR-004, DR-005, V1 Scope v0.2, Product Definition v0.2, Explanation Specification v0.1, and quadratic evaluation artifacts.
- No application implementation existed on the audited default branch.
- Baseline GitHub Actions run for commit 825d19a completed successfully: npm install, npm test, and npm run build all passed. This predates the current hardening changes and is not evidence that the current head has passed.
- The current hardening batch adds strict term parsing, coefficient bounds, scale-relative discriminant tolerance, numerically stable quadratic roots, graph-axis visibility, and explicit completing-the-square steps.
- GitHub Actions run 48936363607 for current HEAD 777b8b29c9a8a0e8c33164486250c657518bfeda completed successfully. npm install, npm test, and npm run build all passed.
- The added test suite covers valid upward/downward parabolas, repeated roots, decimals, omitted unit coefficients, repeated like terms, malformed input, coefficient bounds, numerical stability for roots of very different magnitudes, small-number formatting, and graph-axis visibility.

## Natural-language input and server-side reasoning interface

- Accept one simplified-Chinese text problem containing exactly one explicit `y = ...` or `f(x) = ...` quadratic expression.
- Preserve the original problem and record the extracted expression's source span.
- Return typed `success`, `needs_clarification`, `unsupported`, or `failed` states.
- Keep reasoning behind a provider-neutral `ReasoningProvider` interface. The first implementation is deterministic and rule-based; no model provider has been selected or connected.
- Return structured interpretation, structure, strategy, reasoning steps, conclusions, and graph geometry.
- Do not support image input, word-problem modeling, inequalities, multiple-function intersections, or multi-turn tutoring in this slice.
- Mark all generated explanations as `draft`; no teacher review or release approval is implied.

## Current validation evidence

- Expression-based quality gate passed on the prior branch head: GitHub Actions run 48936483883, including install, unit tests, and production build.
- New API and UI integration requires its own CI pass and endpoint tests before acceptance.
