# NORTHSTAR-MVP-001 — User-Testable MVP Specification v0.1

- **Status:** Draft for implementation handoff; not yet implemented or user-tested
- **Date:** 2026-12-12
- **Authority:** DR-006; project-owner approval of function concept and representation as the first non-quadratic technical slice
- **Related:** existing task `tasks/NORTHSTAR-MVP-001-build-interactive-quadratic-prototype.md`; Issue #10 / Phase B; Foundation-001 gap audit and capability-gap matrix; CAP-01–CAP-06
- **Repository baseline:** `master` at `13ff11e659d5564086e06a239547f8bd6752c2e8`
- **Target cohort:** Mainland China Grade 10 students

## 1. Purpose

Turn the approved V1 direction into the smallest real learner-facing slice that can be tested with Grade 10 students. This document does not replace the existing quadratic prototype or rewrite the original NORTHSTAR-MVP-001 task history.

The existing quadratic implementation remains the first technical validation module and regression baseline. The first non-quadratic implementation slice is **function concept and representation**. The user-testable release should add only the minimum linear/simple-function path needed to test whether students understand the relationship among a function rule, function values, a value table, and a graph.

The product remains a one-way mathematical explanation experience. No learner answer submission, student profile, mastery tracking, adaptive path, or multi-turn tutoring is introduced.

## 2. Decision and evidence baseline

### 2.1 Approved product boundary

DR-006 (approved 2026-12-12) establishes:
- Primary users: Grade 10 students.
- V1 curriculum boundary: junior-high prerequisite mathematics through Grade 10 mathematics.
- Quadratic functions remain a technical validation module, not the sole V1 topic.
- Six capabilities remain in scope: input/interpretation, structure analysis, strategy selection, explanation generation, selective visual representation, and mathematical validation.
- A curriculum node or graph edge alone does not establish product support.

### 2.2 First non-quadratic slice

Foundation-001-A identifies function concept and representation as the first non-quadratic slice, grounded in:
- JH-NA-06: function concept and table/graph/expression representations, printed pp. 56–60.
- SH-C-05: function concept, domain, properties and representations, printed pp. 18–20.

The national standard does not allocate this unit specifically to Grade 10. Do not claim that every Grade 10 student has already studied every item in this slice. The first user test must record the learner's current textbook edition, school/region where voluntarily provided, and whether the tested content has already been taught. Do not make a nationwide teaching-sequence inference.

The Foundation matrix's initial problem classes are:
- F-01: determine whether a finite relation/table satisfies the function condition, with explicit input/output sets.
- F-02: read a simple function rule and evaluate a requested value.
- F-03: determine the domain of a simple explicit function under elementary stated restrictions.
- F-04: translate a simple function among analytic expression, value table and graph.
- F-05: interpret what a table/graph/rule reveals about a simple function.

### 2.3 Current implementation baseline

The current application is not a general mathematics engine:
- React + TypeScript + Vite browser application.
- Local Node HTTP service, with `GET /api/health` and `POST /api/reason`.
- Provider-neutral `ReasoningProvider` interface currently backed by `DeterministicQuadraticProvider`.
- `src/quadratic.ts` parses bounded explicit quadratic polynomials and calculates vertex, discriminant, roots, extremum, range and SVG graph geometry.
- `src/contracts.ts` exposes quadratic-specific types, including `QuadraticReasoningData` and `QuadraticTarget`.
- `src/App.tsx` hard-codes quadratic wording and `declared_topic: "quadratic-functions"`.
- Current intake requires one explicit `y = ...` or `f(x) = ...` quadratic expression. Non-quadratic topics are unsupported.
- Existing output is labelled `draft`; it is not teacher-approved and has not been shown to establish learning effectiveness.

The expression prototype and API work are already present in the repository. Do not recreate the app scaffold, rewrite the quadratic engine, or describe those capabilities as new work.

## 3. MVP objective and user value hypothesis

**Objective:** A Grade 10 learner can use one simple function rule to calculate a function value, construct/read a small value table, inspect its graph, and explain how the same input-output relationship appears in all three representations.

**Hypothesis to test:** A coordinated rule → value → table → graph explanation helps learners understand function dependence and representation correspondence better than a formula-only explanation.

This is a hypothesis, not an established learning outcome.

## 4. User-testable scope

### 4.1 Included in the first testable slice

1. Text input of a bounded simple function rule. Initial non-quadratic implementation target: linear functions in explicit form, such as `f(x) = 2x + 1`.
2. Explicit domain handling. The test fixture must state the domain; the system must not silently infer a domain from a plotted window or a finite sample table.
3. Exact substitution and calculation for requested inputs.
4. Generation of a value table from the same normalized function rule and stated input values.
5. A graph generated from the same rule, with axes, scale, plotted sample points and labels.
6. Linked explanation: each table row corresponds to a point on the graph and to one input-output evaluation of the rule.
7. Clear clarification/unsupported/error states. Ambiguous or out-of-scope input must not be guessed.
8. Preserve the existing quadratic module and its current regression tests.

### 4.2 First-test scenarios

| ID | Learner task | Expected observable evidence |
|---|---|---|
| UT-01 | Given explicit finite input/output sets and a relation, decide whether it is a function. Include one case where an input has two different outputs. | Explanation identifies the one-input/one-output condition; repeated input with different outputs is rejected as a function. |
| UT-02 | Given `f(x)=2x+1` with domain ℝ, find `f(-1)` and `f(2)`, then generate values for `x=-2,-1,0,1,2`. | Exact values and substitutions; a table consistent with the same rule. |
| UT-03 | Inspect the graph for the same function and match table rows to plotted points. Explain how the graph shows the function's input-output dependence. | Every plotted point agrees with its table row; learner can connect `x`, `f(x)`, and `(x,f(x))`. |

UT-01 is a bounded concept check; UT-02 and UT-03 are the primary end-to-end product journey. These tasks are not a formal learning-effect or curriculum-mastery assessment.

### 4.3 Explicit exclusions

- Arbitrary natural-language mathematics and unrestricted problem solving.
- OCR, image/PDF/handwriting input.
- Non-linear non-quadratic function families (exponential, logarithmic, trigonometric, inverse-proportional).
- General rational-domain analysis in the first user-test build.
- Complex piecewise functions, inverse/composite functions, calculus, full monotonicity/periodicity analysis.
- Inferring a unique formula from arbitrary finite table data; finite samples do not uniquely determine a general function.
- Automatic diagnosis of an individual learner's misconception.
- Accounts, saved history, student profiles, analytics-based personalization, adaptive learning paths, mandatory answer submission, multi-turn tutoring.
- Full curriculum coverage or full knowledge-graph completion.

## 5. Product and technical behavior

### 5.1 Input and interpretation (CAP-01)

Input includes:
- original text;
- declared or selected topic/module;
- explicit function rule;
- explicit domain or a clearly identified default that is part of the task fixture;
- requested input values and/or table sample values.

Return a typed state: `success`, `needs_clarification`, `unsupported`, or `failed`. Preserve source text and provenance for the extracted rule and conditions. Do not silently replace a missing domain with ℝ unless the input contract explicitly says so.

### 5.2 Structure and strategy (CAP-02 / CAP-03)

For the first slice, identify:
- input variable and output variable;
- mapping/dependence relation;
- domain and the selected input values;
- function rule and requested evaluation;
- representation transformations used.

Use deterministic, bounded rules for the first linear module. Keep the quadratic provider as a separate topic module. Do not generalize the quadratic parser into a universal parser through unbounded regular expressions.

### 5.3 Explanation and representation (CAP-04 / CAP-05)

The explanation should:
- state the function rule and relevant domain;
- show substitution for requested values;
- show the value table;
- show the graph;
- explicitly connect a table row `(x, f(x))` to the graph point `(x, f(x))`;
- explain that graph/table/rule are representations of the same function, under the stated domain.

A graph is not required for every mathematics topic. For this slice it is required because representation correspondence is the user-value hypothesis.

### 5.4 Mathematical validation (CAP-06)

- Calculation, table values and plotted points must derive from one normalized function representation.
- The domain must be preserved across the rule, table and graph.
- A plotted sample point must exactly match its table value before display.
- If the graph is sampled/approximated, label the rendering as a visual representation, not a source of exact mathematical values.
- Unsupported or ambiguous cases must abstain rather than fabricate an answer.
- Existing quadratic regression fixtures must remain unchanged and pass.

## 6. Acceptance criteria

### 6.1 Engineering gate before student exposure

| ID | Acceptance criterion | Evidence |
|---|---|---|
| ENG-01 | Existing quadratic behavior remains unchanged. | Existing quadratic unit/API tests pass; regression comparison recorded. |
| ENG-02 | Linear function rule parsing is bounded and rejects malformed/unsupported input. | Positive and negative parser fixtures. |
| ENG-03 | Domain is explicit and consistently applied. | Cases with stated domain and invalid/out-of-domain input. |
| ENG-04 | Requested function values are correct. | Independently calculated expected results and substitution trace. |
| ENG-05 | Value table is generated from the same rule. | Exact row-by-row expected table. |
| ENG-06 | Graph and table are consistent. | Every plotted sample point checked against the exact table; axes/labels/domain reviewed. |
| ENG-07 | Explanation connects rule, table and graph. | CAP-04 review against the function-adapted quality rubric. |
| ENG-08 | Ambiguous/unsupported input returns a non-success state. | Negative fixtures; no guessed result. |
| ENG-09 | Full local build and automated test suite pass. | Fresh `npm test` and `npm run build` logs on the final task commit. |
| ENG-10 | Browser workflow works on desktop and mobile. | Manual smoke-test record and screenshots/observations. |

Mathematical correctness and representation consistency are hard gates. A user preference or positive usability observation cannot override a mathematical defect.

The larger Foundation-001-A proposed fixture targets (20 input-fidelity fixtures; 10 each for classification, evaluation, domain and representation conversion) remain the broader evaluation target. They are not to be misreported as completed or passed by the small user-test fixture set.

### 6.2 Exploratory user-test gate

Recruit **5 Grade 10 students** for the first qualitative usability round. This is a problem-discovery sample, not a statistically representative sample.

For each participant, record:
- anonymized participant ID;
- grade and whether the function concept has already been taught;
- textbook edition/volume and region/school context only where voluntarily provided and necessary to interpret curriculum exposure;
- task start/end and completion;
- whether the learner completed without help;
- points of hesitation, wrong interpretation, or abandonment;
- learner's explanation of the rule/table/graph correspondence;
- whether the product resolved the specific confusion;
- willingness to use the product again for a similar mathematics problem.

Do not collect names, school IDs, contact details, or unrelated personal information in the research dataset.

**Exploratory indicators (report counts and observations, not statistical claims):**
- task completion rate;
- independent completion rate;
- completion time;
- critical misunderstanding/error count;
- whether the graph helped or confused the learner;
- stated willingness to use again.

Do not use time-on-page or satisfaction alone as evidence of learning. Do not claim learning gains or retention from this round.

## 7. Release boundary and status language

Use these status labels precisely:
- **Implemented:** code exists on the inspected branch.
- **Engineering-verified:** required automated/manual engineering evidence was executed and passed.
- **Mathematically reviewed:** the relevant mathematics and explanations were independently checked.
- **User-tested:** target learners completed the defined tasks and observations were recorded.
- **Supported:** only after the relevant capability, problem classes and quality gates have evidence.

A successful build is not a user test. A student saying the graph looks clear is not proof that the mathematics is correct. A curriculum row or graph node is not proof of product support.

## 8. Implementation sequence

1. Complete the existing MVP-001 manual browser smoke test for the quadratic prototype; record desktop/mobile findings. Do not block this on curriculum review tasks that do not affect the tested path.
2. Keep the existing quadratic engine/provider and regression suite intact.
3. Add a small topic-neutral request/result boundary only where needed to host a separate linear-function module. Avoid broad architectural refactoring.
4. Implement UT-02/UT-03 end-to-end for explicit linear functions and domain handling.
5. Implement the bounded finite-relation check for UT-01 if it can be delivered without delaying the primary rule/table/graph journey; otherwise record it as the next incremental slice, not as a hidden dependency.
6. Add mathematical fixtures and verify rule/table/graph consistency.
7. Run automated tests, build, and desktop/mobile browser smoke tests.
8. Conduct the five-student exploratory usability round.
9. Prioritize the next iteration from observed user task failures and confusion, not from document completeness.

## 9. Dependencies and non-blockers

**Required for this slice:**
- DR-006 and the project-owner-approved function concept/representation direction.
- Existing application and provider boundary.
- A bounded function notation/domain contract.
- A small independently checked mathematical fixture set.

**Parallel support; not MVP blockers unless the specific implementation depends on them:**
- Full textbook-version reconciliation.
- Full curriculum matrix completion and canonical knowledge graph.
- Broad teacher review of every candidate item.
- Full V1 evaluation-set completion.
- OCR/provider/deployment decisions.

Any unresolved mathematical ambiguity affecting the actual supported input or output remains a blocker for that behavior.

## 10. Known repository issues to reconcile

- The original task card `tasks/NORTHSTAR-MVP-001-build-interactive-quadratic-prototype.md` still lists DR-004/DR-005 as governing decisions and describes a quadratic-only objective. This document is a scope-aligned user-test specification under DR-006; the original card should be updated in a separate, explicit change so historical implementation evidence is not erased.
- `product/northstar-v1-scope.md` remains labelled Draft v0.2 and is historically quadratic-only. DR-006 supersedes its topic boundary, but the file itself needs a controlled update.
- `AGENTS.md` and some support artifacts do not yet consistently surface DR-006 in their top-level decision summaries.
- Foundation-001-A records first-slice selection as recommended/pending, while the project owner has since approved function concept and representation as the first non-quadratic direction. Update that status with a traceable decision note when this specification is accepted.
- Grade 10 exact teaching placement remains unresolved by the national standard. The first user test must record actual learner exposure and must not imply a universal sequence.
- The earlier referenced PR #51 does not exist in this repository (GitHub returned 404 for `K-cristina/math-visual-learning/pull/51`). Do not use files or review state from another repository as evidence. The relevant curriculum assets currently present on `master` are the merged curriculum matrix and Foundation-001-A gap analysis.

## 11. Definition of done for NORTHSTAR-MVP-001 user-testable slice

- The existing quadratic prototype remains functional and its regression tests pass.
- A Grade 10 learner can complete UT-02 and UT-03 using the linear-function module.
- Rule, domain, exact values, table and graph are mathematically consistent.
- Unsupported/ambiguous inputs are handled explicitly.
- Build, automated tests and desktop/mobile smoke tests pass with recorded evidence.
- Five target learners complete the exploratory session and their observations are documented.
- The product owner reviews the findings and selects the next user-value iteration.

**Current status:** Specification draft only. No new linear-function implementation, fresh test run, browser QA or student session is claimed by this document.
