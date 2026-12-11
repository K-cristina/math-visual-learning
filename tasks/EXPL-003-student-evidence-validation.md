# EXPL-003 — 学生证据审计与解释机制验证

- **Task ID**: EXPL-003
- **Status**: In progress — initial data audit completed; metric semantics unresolved
- **Parent**: EXPL-001
- **Owner**: Project owner
- **Related**:
  - [Northstar Explanation Specification v0.1](../specifications/explanation-specification-v0.1.md)
  - [Student test data audit v0.1](../evaluations/student-test-data-audit-v0.1-zh.md)
  - [Teacher-reviewed examples v0.3](../evaluations/explanation-examples-v0.3-teacher-reviewed-zh.md)
  - [Q03/Q12 revision v0.4](../evaluations/explanation-examples-v0.4-q03-q12-revision-zh.md)

## Objective

Use the teacher review and de-identified student-level test evidence to decide which explanation-design requirements are supported, which need revision, and what evidence is still required before claiming learning effectiveness.

This task does not assume that the v0.4 revisions caused improvement. It separates descriptive student results, teacher judgments, learner-reported readability, and causal learning-effect evidence.

## Inputs

- Teacher-reviewed five-example document v0.3.
- Q03/Q12 revised explanation text v0.4.
- Owner-confirmed de-identified student-level CSV (120 records, 18 fields).
- Existing Explanation Specification v0.1.
- Existing EXPL-001 and EXPL-002 records.

## Work packages

### WP1 — Data dictionary and metric reconciliation

- [x] Load the de-identified CSV and inspect row/column completeness.
- [x] Verify unique student IDs and missing values.
- [x] Recompute item-level understanding scores and readability distributions.
- [ ] Confirm Probe A/C question wording, construct, 0/1 encoding, and denominator.
- [ ] Reconcile v0.4's Probe A 46.7% and Probe C 32.5% error-rate claims with the CSV.
- [ ] Confirm total score, M, U, and “true understanding / suspected memorization / below threshold” definitions.
- [ ] Record sample grade, school count/distribution, test date, recruitment method, and administration process where available.

### WP2 — Evidence interpretation

- [x] Separate item understanding scores from readability ratings.
- [x] Identify lower-performing items for further diagnosis (Q11, Q12, Q13).
- [ ] Review student response evidence for the actual reasoning behind errors, if response-level artifacts are available.
- [ ] Distinguish observed error patterns from plausible instructional hypotheses.
- [ ] Determine whether Q03/Q12 revisions address the observed error patterns; do not infer efficacy from cross-sectional aggregate data.
- [x] Flag v0.4 Q12 as blocked due to mathematical correctness defects.

### WP3 — Teacher-reviewed design requirements

- [x] Extract teacher review requirements from v0.3: mathematical precision, curriculum timing, textbook method alignment, testable strategic motivation, error-branch validity, differentiated checking methods, and learner justification.
- [ ] Integrate confirmed requirements into Explanation Specification v0.2.
- [ ] Preserve unresolved curriculum-version questions and reviewer limitations.
- [ ] Review whether Q11's lower understanding score suggests a missing explanation requirement or a task/prerequisite issue.

### WP4 — v0.4 mathematical correctness gate

- [x] Recheck Q12 algebra and all numeric substitutions in v0.4.
- [x] Identify a sign error in the factorization step and mismatched A/B-version error example.
- [ ] Correct the Q12 explanation using one explicitly selected version at a time.
- [ ] Independently recheck every transformation, root, interval, endpoint, and substitution.
- [ ] Obtain a second mathematics review before v0.4 is used with students.

### WP5 — Validation design

- [ ] Define the next validation question and target learner behavior.
- [ ] If testing v0.4 revisions, specify comparison design, exposure/version tracking, scoring rubric, and predeclared success criteria.
- [ ] Keep answer correctness, understanding, readability, strategy justification, and transfer as separate outcomes.
- [ ] Define an independent transfer task that changes surface form or context.
- [ ] Obtain teacher review of any revised examples before learner testing.

## Deliverables

1. `evaluations/explanation-examples-v0.3-teacher-reviewed-zh.md`
2. `evaluations/explanation-examples-v0.4-q03-q12-revision-zh.md`
3. `evaluations/student-test-data-audit-v0.1-zh.md`
4. `specifications/explanation-specification-v0.2.md` (after metric and evidence review)
5. Updated EXPL-001 / EXPL-002 status records, with limitations preserved.

## Acceptance criteria

- Probe A/C coding and denominators are documented and v0.4 metrics are reconciled or explicitly marked unresolved.
- Score fields and “true understanding” classification have documented definitions.
- Teacher review findings are represented as instructional requirements, not as proof of learning effectiveness.
- Student observations are traceable to fields or response evidence.
- The specification distinguishes readability, item performance, strategy reasoning, and transfer.
- No causal or broad transfer claim is made without an appropriate validation design.
- All outputs are committed and read back from GitHub; student-level CSV remains out of repository unless a separately approved privacy-safe storage decision is made.

## Current findings

- CSV: 120 records, 18 fields, 120 unique IDs, no missing cells.
- Item understanding rates: Q03 70.0%, Q07 79.2%, Q11 51.7%, Q12 61.7%, Q13 62.5%.
- “Clear” readability rates: Q03 62.5%, Q07 60.8%, Q11 70.8%, Q12 51.7%, Q13 69.2%.
- Probe A/C metrics conflict with the v0.4 error-rate statements under the CSV field names; see the audit report.
- No version exposure or pre/post/control-group fields are present, so the current CSV does not establish v0.4 effectiveness.
- v0.4 Q12 currently contains a factorization sign error, mixes A/B item variants, and includes incorrect substitution values; it is blocked pending correction and independent review.

## Exit decision

EXPL-003 is complete only after the data dictionary is reconciled, teacher-reviewed requirements are integrated into the next specification version, and a defensible validation design is documented. Completion of EXPL-003 does not authorize full product implementation or establish learning gains.
