# TASK-002 — Northstar Mistake-to-Reasoning Validation

- **Task ID**: TASK-002
- **Status**: In progress — existing quadratic-function assessment draft prepared; product framing and experiment design require revision
- **Objective**: Validate a bounded version of Northstar's mistake-first, reasoning-centered workflow using a selected family of quadratic-function problems.
- **Product definition**: [Northstar Product Definition v0.2](../product/product-definition-northstar-v0.2.md)
- **Decision record**: [DR-003 — Northstar Mistake-First, Reasoning-Centered Product Framing](../decisions/DR-003-northstar-mistake-first-reasoning-centered.md)
- **Existing research inputs**:
  - `research/learning-difficulty-model-v0.2.md`
  - `research/real-test-results-initial-analysis-n500.md`
  - `evaluations/quadratic-function-test-set-v0.2-zh.md`
  - `decisions/DR-001-initial-product-direction.md`
  - `decisions/DR-002-difficulty-led-product-structure.md`

## 1. Validation question

For selected quadratic-function mistakes, does an explanation that makes mathematical structure explicit, provides genuinely applicable solution path(s), compares methods where useful, and uses visual reasoning when it adds value help students understand and independently solve related problems better than a conventional single worked solution?

This question contains separable hypotheses:
- understanding the mathematical structure adds value;
- comparing distinct valid methods adds value;
- number-shape or graph-based explanation adds incremental value for selected problems;
- an unsupported related problem can reveal whether understanding transfers.

Do not treat evidence for one hypothesis as proof of the others.

## 2. Scope and constraints

### Include
- A bounded set of quadratic-function problems.
- Student-submitted problem statement as the required input.
- Student answer and working as optional but strongly preferred diagnostic evidence.
- Manually authored and independently reviewed solution paths.
- Explicit mathematical justifications and applicability conditions.
- Visual or dynamic representation only where it clarifies a relationship.
- A short understanding check and an independently completed related problem.
- Formative student observation and, where feasible, a comparison with one conventional worked solution.

### Exclude
- Full high-school curriculum.
- General-purpose AI tutor or adaptive learning paths.
- Unrestricted automatic question or solution generation without verification.
- Accounts, subscription, gamification, social features, and growth systems.
- Persistent student ability labels or claims of reliable personalized diagnosis from problem-only input.
- Mandatory visualization for every problem.

## 3. Existing assets

- [Quadratic-function test set v0.2 (Chinese)](../evaluations/quadratic-function-test-set-v0.2-zh.md): 30 candidate items across 15 blueprints and Forms A/B. Mathematical validity, curriculum alignment, parallel-form equivalence, and acceptable solution paths still require review.
- [Real-test initial analysis (N=500)](../research/real-test-results-initial-analysis-n500.md): descriptive evidence from 500 Grade 10 students across 10 schools. It is not a representative estimate and does not establish intervention effects.

## 4. Revised work breakdown

### A. Problem and input research
- [ ] Observe how students select a mistake or unsolved problem to submit.
- [ ] Record the submitted problem, final answer, working, and self-reported confusion separately.
- [ ] Test whether problem-only input is sufficient for the intended experience and where follow-up clarification is needed.
- [ ] Distinguish observed errors from inferred explanations.

### B. Mathematical structure and solution-path design
- [ ] Select a small subset of quadratic items suitable for more than one meaningful method.
- [ ] For each item, document givens, goal, constraints, mathematical objects, and key relationships.
- [ ] Author one conventional worked solution as a baseline.
- [ ] Author additional solution paths only where they are genuinely distinct and applicable.
- [ ] Record justification, conditions, essential steps, limitations, and likely errors for each path.
- [ ] Obtain independent teacher/mathematician review of every path.
- [ ] Identify which items genuinely benefit from a graph or dynamic representation and explain why.

### C. Student experience prototype
- [ ] Specify problem submission and image/text clarification.
- [ ] Show the system's interpreted problem structure for correction when needed.
- [ ] Present solution paths in a consistent, inspectable format.
- [ ] Explain method selection and comparison without overwhelming the student.
- [ ] Add a focused prediction, explanation, or missing-step check.
- [ ] Add a related problem completed without worked solution or visual support.

### D. Evaluation design
- [ ] Define item-level outcomes for interpretation, reasoning, explanation, and final-answer correctness.
- [ ] Define independent performance on a related problem as the primary learning signal.
- [ ] Where feasible, compare a conventional single worked solution with the structured reasoning experience.
- [ ] Isolate the incremental contribution of visual reasoning where the sample and design permit.
- [ ] Record prior knowledge, time, hints, and support use.
- [ ] Include delayed retention after 3–7 days where feasible.
- [ ] Analyze student- and item-level patterns; avoid causal claims from an underpowered exploratory pilot.

## 5. Preliminary real-test evidence

A real-test summary for **500 Grade 10 (高一) students from 10 schools** is recorded in [Initial analysis of real-test results (N=500)](../research/real-test-results-initial-analysis-n500.md).

The sample describes the tested cohort only. School-level sample sizes, regions, recruitment, task-specific denominators, missing responses, scoring procedures, and coding rules for difficulty shares remain to be checked. These descriptive results motivate further investigation but do not prove that multi-path explanations or graph interaction will improve learning.

## 6. Acceptance criteria

- [ ] Research protocol can be run consistently by another researcher.
- [ ] Every selected item has an explicit construct, answer key, and scoring rubric.
- [ ] Every solution path is independently checked for mathematical correctness and applicability.
- [ ] The product distinguishes problem analysis from student-specific error diagnosis.
- [ ] The student can inspect and correct the interpreted problem where needed.
- [ ] The primary learning outcome is completed without a worked solution, hints, or visual assistance.
- [ ] Results distinguish final-answer correctness from reasoning and explanation quality.
- [ ] The evaluation can inform a proceed / revise / stop decision without overstating evidence.

## 7. Product-structure principles

Follow [DR-003](../decisions/DR-003-northstar-mistake-first-reasoning-centered.md):
- The student-facing workflow starts from a submitted problem and proceeds through mathematical structure, solution paths, explanation, and independent verification.
- Difficulty and error categories are internal diagnostic evidence, not the primary student navigation.
- Grade, textbook, chapter, and prerequisites are content metadata.
- Visual reasoning is selected when appropriate, not forced onto every problem.
- Multiple solution paths are generated only when distinct, valid, and useful.

DR-002 remains relevant for internal difficulty analysis and content metadata, but its difficulty-led student-facing navigation proposal is superseded by DR-003.

## 8. Out of scope

- Production-ready application.
- Full AI solution generation without review or verification.
- General-purpose AI tutor and personalized learning path.
- Whole-curriculum coverage.
- Monetization, accounts, and growth systems.


### E. Explanation design and interaction
- [ ] For each selected item, identify the strategic decision points where students need to understand why a step is chosen.
- [ ] Write the problem cue, intended goal, method-selection rationale, and assumptions for each key step.
- [ ] Identify a small number of likely invalid reasoning branches and construct counterexamples or condition checks.
- [ ] Distinguish errors observed in student work from common but unobserved misconceptions.
- [ ] Design progressive-disclosure prompts that ask students to predict, choose, justify, or test before revealing the next step.
- [ ] Define targeted feedback for different responses, then give the student another opportunity to generate the reasoning.
- [ ] Evaluate strategic transparency, error-model correction, and learner agency separately from final-answer correctness.


### F. Learning outcomes and transfer measurement
- [ ] Define near-term curriculum-performance outcomes separately from mathematical-thinking outcomes.
- [ ] For each selected item, identify which reasoning actions are required (e.g. structure noticing, representation, strategy selection, condition checking, counterexample, verification).
- [ ] Create at least one transfer task that changes surface context or representation while preserving a relevant reasoning demand.
- [ ] Where feasible, include a transfer task from a different mathematical topic; do not claim broad transfer from a single near-transfer item.
- [ ] Score the student's reasoning and justification separately from final-answer correctness.
- [ ] Record whether a student can explain why a method applies and identify conditions under which it would fail.
