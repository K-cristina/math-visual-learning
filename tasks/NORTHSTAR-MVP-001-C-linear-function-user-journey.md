# NORTHSTAR-MVP-001-C — Implement the First User-Testable Linear-Function Journey

- **Status:** Ready for implementation; not started
- **Priority:** P0
- **Work mode:** Delegation / Engineering implementation
- **Governing decisions:** DR-006; approved function concept and representation slice
- **Specification:** `product/northstar-mvp-user-test-spec-v0.1.md`
- **Related work:** Existing quadratic prototype task; Issue #10 / MVP Phase B
- **Base:** `master` at `0dcaaf3ed7398b24d2177987947649ae81ad3a0d`
- **Owner:** Coding Agent; project owner performs independent acceptance

## 1. Objective

Deliver the smallest working, learner-facing non-quadratic slice for NORTHSTAR-MVP-001: a learner can enter a bounded explicit linear function, calculate values, inspect a value table and graph, and understand that the rule, table rows and plotted points represent the same input-output relationship.

The existing quadratic module remains intact as the technical validation module and regression baseline. This task extends the current application; it does not recreate the scaffold or replace the quadratic implementation.

## 2. User journey and primary scenarios

### Primary: UT-02

Given `f(x) = 2x + 1` with the task fixture explicitly stating domain ℝ:

1. Accept the bounded linear function rule.
2. Calculate `f(-1)` and `f(2)` with visible substitution.
3. Generate a value table for `x = -2, -1, 0, 1, 2`.
4. Show exact values consistent with the rule.

Expected table:

| x | f(x) |
|---:|---:|
| -2 | -3 |
| -1 | -1 |
| 0 | 1 |
| 1 | 3 |
| 2 | 5 |

### Primary: UT-03

1. Render the graph for the same function and stated domain.
2. Plot and label the sample points corresponding to the table rows.
3. Explain that each table row `(x, f(x))` corresponds to the graph point with the same coordinates.
4. Help the learner connect the input `x`, output `f(x)`, and point `(x, f(x))`.

### Secondary, conditional: UT-01

Implement a bounded finite-relation function check only if it does not delay UT-02/UT-03. Given explicit finite input/output sets and a relation, identify whether each input maps to exactly one output. A repeated input paired with two different outputs must be rejected as a function. If deferred, record it as a separate follow-up task; do not make it a dependency of the primary journey.

## 3. Required implementation boundaries

- Inspect the current `master` code and existing contracts/tests before editing. Reuse the React + TypeScript + Vite app, local API and provider boundary.
- Preserve the current quadratic parser, provider, API behavior, UI journey and regression fixtures.
- Add a separate, bounded linear-function module/provider. Do not broaden the quadratic parser into a universal expression parser.
- Support only the explicitly agreed first-slice linear notation, including a documented grammar and clear positive/negative cases.
- Domain must be explicit in the task/request contract or supplied by a clearly documented fixture default. Never infer the mathematical domain from the visible graph window or finite table.
- Use one normalized function representation as the source for exact evaluation, table generation, graph sample points and explanation.
- Keep unsupported, ambiguous, out-of-domain and failed states explicit. Never guess an answer.
- Keep explanation status as `draft`; do not imply teacher approval or demonstrated learning effectiveness.
- No model provider, OCR, image input, accounts, learner profiles, mastery tracking, adaptive learning, mandatory answer submission, multi-turn tutoring, deployment or broad architecture refactor.

## 4. Existing prototype browser baseline

Before changing the user-facing flow, run the existing local application using the repository instructions and record a short baseline smoke test:

- local server and browser app start successfully;
- existing quadratic example can be submitted;
- explanation and graph render;
- unsupported input is handled visibly;
- desktop and mobile layout are checked.

This is a baseline check, not a reason to expand this task into a quadratic redesign. If a pre-existing blocker prevents the app from starting or invalidates the regression baseline, report it with reproduction evidence before making unrelated repairs. Do not silently widen scope.

## 5. Acceptance criteria

### Engineering and math hard gates

- [ ] **AC-01 Regression:** Existing quadratic unit, API and UI behavior remains unchanged; all existing regression tests pass.
- [ ] **AC-02 Bounded parser:** Linear notation grammar is documented; valid examples parse and malformed/out-of-scope examples are rejected.
- [ ] **AC-03 Explicit domain:** Domain is represented explicitly and applied consistently to evaluation, table and graph.
- [ ] **AC-04 Exact evaluation:** `f(-1) = -1` and `f(2) = 5` for `f(x)=2x+1`; substitution steps are correct.
- [ ] **AC-05 Table:** The five expected rows in UT-02 are generated from the same normalized rule and match exactly.
- [ ] **AC-06 Graph consistency:** Every displayed sample point matches its table row exactly; axes, scale and labels are legible and not misleading.
- [ ] **AC-07 Explanation:** Explanation links the rule, substitution, table row and graph point without introducing a conflicting value or domain.
- [ ] **AC-08 Non-success states:** Ambiguous, unsupported, malformed and out-of-domain inputs do not return fabricated success results.
- [ ] **AC-09 Automated validation:** Run `npm test` and `npm run build` on the final task commit; record command output and commit SHA.
- [ ] **AC-10 Browser validation:** Complete desktop and mobile manual smoke tests for UT-02/UT-03 and record browser/device viewport, steps, results and any defects.
- [ ] **AC-11 Independent math check:** Expected values, table and plotted sample coordinates are checked independently of the implementation.

### User-value validation, separate from engineering completion

- [ ] Prepare the five-student exploratory test materials and anonymized observation template.
- [ ] Run UT-02 and UT-03 with five Grade 10 students after all engineering/math hard gates pass.
- [ ] Record prior exposure to function concepts and textbook edition/volume where voluntarily supplied and relevant.
- [ ] Record completion, independent completion, time, confusion, errors, graph usefulness/misleading moments and willingness to reuse.
- [ ] Summarize observed user problems and proposed next iteration. Do not claim learning gains or retention from this small qualitative round.

## 6. Test fixture requirements

At minimum include:

- valid `f(x)=2x+1` with domain ℝ;
- valid equivalent supported notation only if explicitly included in the parser grammar;
- malformed expression;
- unsupported function family (for example, exponential or trigonometric);
- missing/ambiguous domain when the request contract requires one;
- out-of-domain evaluation for a bounded-domain fixture;
- exact UT-02 values and table rows;
- table-to-graph point equality;
- regression fixtures for existing quadratic cases.

Do not claim the broader Foundation-001-A fixture target (20 input-fidelity cases and 10 each for classification, evaluation, domain and representation) is satisfied by this minimum set.

## 7. Execution sequence

1. Read the current contracts, provider/reasoner, intake, UI and test files on the latest `master`.
2. Run and record the existing quadratic browser baseline (Section 4).
3. Propose the smallest contract/module changes needed for a separate linear-function path. Avoid unrelated refactoring.
4. Implement UT-02 end-to-end.
5. Implement UT-03 using the same normalized function object and table data.
6. Add bounded negative cases and preserve all quadratic regression tests.
7. Add UT-01 only if it does not delay the primary journey; otherwise write a separate follow-up card.
8. Run automated tests, build and desktop/mobile browser validation.
9. Request independent mathematical and product-owner review. Do not self-approve.
10. After engineering acceptance, conduct the five-student exploratory round and report findings separately.

## 8. Deliverables

- Linear-function contract/parser/module integrated with the existing app.
- Updated UI/API path for UT-02 and UT-03.
- Unit and integration tests, including negative and quadratic regression cases.
- Mathematical consistency evidence for rule, values, table and graph.
- Build/test logs and desktop/mobile QA record.
- Implementation report with changed files, commit SHA, limitations and unresolved issues.
- If UT-01 is deferred, a separate follow-up task card.

## 9. Definition of done

This task is **Engineering Complete** only when AC-01 through AC-11 are evidenced and independently reviewed. It is **User-Tested** only after five target learners complete the exploratory sessions and observations are documented. These statuses must not be conflated.

No deployment, merge to `master`, model-provider integration or expansion beyond the scope above is authorized by this task card.

## 10. System delivery principle

AI Work System's primary value is not increasing process completeness; it is shortening the distance from a product problem to validated user value. Prioritize the smallest end-to-end learner journey that can be tested. Non-user-value-blocking documentation and curriculum cleanup must not delay this slice; mathematical correctness, domain integrity and representation consistency remain hard gates.
