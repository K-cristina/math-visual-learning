# EXPL-002 — Five Northstar Explanation Examples

- **Task ID**: EXPL-002
- **Status**: Initial teacher review and student test data received; evidence audit in progress
- **Parent task**: EXPL-001
- **Owner**: Project owner
- **Related specification**: [Northstar Explanation Specification v0.1](../specifications/explanation-specification-v0.1.md)
- **Initial deliverable**: [Explanation Examples v0.1](../evaluations/explanation-examples-v0.1.md)
- **Evidence audit**: [Student Test Data Audit v0.1](../evaluations/student-test-data-audit-v0.1-zh.md)

## Objective

Apply the Northstar explanation specification to five representative quadratic-function items, compare conventional worked solutions with reasoning-centered explanations, and use teacher review plus student evidence to revise the examples without overstating learning effects.

## Selected items

- Q03 — parameter sign and magnitude.
- Q07 — predict the effect of changing |a|.
- Q11 — convert general form to vertex form.
- Q12 — solve quadratic inequalities using roots and sign intervals.
- Q13 — build a quadratic model for a fixed-perimeter rectangle.

## Required structure per example

- Problem interpretation and mathematical structure.
- Conventional worked solution.
- Northstar explanation with explicit strategic motivation.
- Relevant potential error branch, including why it fails and a check/counterexample.
- Learner-generation prompt with reference feedback.
- Independent follow-up task.
- Mathematical correctness and review status.

## Deliverable history

- v0.1: five author-drafted examples.
- v0.3: teacher-reviewed revision of all five examples; one high-school mathematics teacher reviewed the set, with curriculum-sequence corrections and mathematical-explanation refinements recorded.
- v0.4: targeted Q03 and Q12 revisions based on reported student-test findings. These revisions are not yet shown to have improved outcomes.

The v0.3 and v0.4 source documents are synchronized to the repository: [teacher-reviewed v0.3](../evaluations/explanation-examples-v0.3-teacher-reviewed-zh.md) and [Q03/Q12 revision v0.4](../evaluations/explanation-examples-v0.4-q03-q12-revision-zh.md).

## Acceptance criteria

- [x] Five candidate examples drafted.
- [x] Each includes a conventional baseline solution.
- [x] Each explains why the key strategy is selected.
- [x] Each includes a relevant potential error branch without inventing a student-specific diagnosis.
- [x] Each includes a meaningful learner prompt and reference feedback.
- [x] Each includes an independent follow-up task.
- [x] Author-side algebraic consistency check completed.
- [x] Initial independent high-school mathematics teacher review completed (single-reviewer limitation recorded).
- [x] Student formative test data collection completed; de-identified student-level data received (N=120).
- [x] Initial Q03/Q12 revisions produced in v0.4.
- [ ] Probe A/C metric definitions and denominators reconciled against the CSV.
- [ ] v0.4 revisions independently reviewed by a teacher.
- [ ] Follow-up test establishes whether the revisions improve the targeted reasoning outcomes.
- [ ] Transfer outcomes independently measured.
- [ ] External review revisions and final golden-example approval completed.

## Risks and limitations

- The source 30-item test set remains a draft and is not standardized.
- The student CSV contains 120 de-identified records but does not include full sampling/test metadata or a field codebook.
- Probe A/C values in the CSV do not reconcile with the error-rate statements in v0.4 under the current field names.
- The current dataset does not identify v0.3/v0.4 exposure groups or provide pre/post comparisons; it cannot establish that v0.4 caused improvement.
- Follow-up tasks are not yet empirically equated.
- Q13 includes modeling prerequisites beyond routine quadratic manipulation.
- One teacher review does not establish inter-rater agreement.
- Author-side checks do not replace independent review or learning-effect evaluation.

## Exit decision

EXPL-002 has completed the initial example drafting, one-teacher review, and receipt of student formative-test data. It must not be marked fully validated or approved as a golden-example set until metric definitions are reconciled, v0.4 is reviewed, and the relevant learning outcomes are independently tested. Continue evidence work under EXPL-003.
