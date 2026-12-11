# TASK-002 — Problem Discovery and Quadratic-Function Validation Specification

- **Task ID**: TASK-002
- **Status**: In progress — TASK-002-A draft prepared; independent review and pilot pending
- **Objective**: Build the research instruments and a bounded prototype specification to test whether dynamic graph exploration supports independent transfer.
- **Inputs**:
  - `research/learning-difficulty-model-v0.2.md`
  - `product/product-definition-v0.1.md`
  - `decisions/DR-001-initial-product-direction.md`
  - `decisions/DR-002-difficulty-led-product-structure.md`
- **Constraints**:
  - Do not treat exploratory samples as representative.
  - Do not treat unverified literature percentages as prevalence.
  - Do not assume difficulty categories are mutually exclusive.
  - Do not use graph assistance during the primary transfer assessment.
  - Do not use unchecked AI-generated items as assessment material.
  - Do not build full AI tutor, adaptive learning, or broad curriculum features.
  - Organize student diagnosis and the primary product structure around problem-solving difficulties and reasoning progression, not grade.
  - Use grade, textbook, and prerequisite information as knowledge-content metadata.

- **Expected outputs**:
  1. Student research protocol and interview guide.
  2. Student observation and multi-label difficulty coding sheet.
  3. Quadratic-function diagnostic and transfer test set.
  4. Item-level answer keys, expected reasoning, common errors, and scoring rubric.
  5. Prototype interaction specification for `a`, `h`, and `k`.
  6. Experiment protocol, data dictionary, and analysis template.
  7. Discovery findings and recommendation: proceed, revise, or stop.

## Work breakdown

### A. Research preparation
- [ ] Define participant inclusion and recruitment approach.
- [ ] Prepare consent / guardian permission process appropriate to participant age and location.
- [ ] Finalize interview guide and think-aloud instructions.
- [ ] Define multi-label coding rules for observed difficulties.

### B. Assessment design
- [x] Draft 15 quadratic-function item blueprints with Simplified Chinese Form A and Form B variants:
  - concept understanding;
  - parameter–graph relationship;
  - graph-change prediction;
  - standard application;
  - near transfer;
  - far transfer.
- [x] Draft Chinese item-level target constructs, expected reasoning, common errors, scoring guidance, and graph-support conditions. Prerequisite and acceptable-method review remains pending.
- [x] Draft Simplified Chinese parallel Forms A and B for the China-school context; curriculum alignment and empirical equivalence review remain pending.
- [x] Define operational near- and far-transfer criteria before administering tests.
- [ ] Review mathematical validity and difficulty.

### C. Prototype design
- [ ] Specify parameter ranges and safe interaction boundaries for `a`, `h`, and `k`.
- [ ] Specify graph, equation, and control synchronization.
- [ ] Add predict-before-reveal interactions.
- [ ] Add explanation prompts.
- [ ] Define graph-free transfer mode.
- [ ] Keep items manually authored and reviewed for the first experiment.

### D. Experiment design
- [ ] Prefer a comparable static-graph condition where feasible.
- [ ] Keep content, exposure time, and assessments comparable.
- [ ] Record prior knowledge and support use.
- [ ] Include a delayed check after 3–7 days where feasible.
- [ ] Plan analysis at both student and item levels.

## Preliminary real-test evidence

A real-test summary for **500 Grade 10 (高一) students from 10 schools** has been reported by the project owner. The six task-level pass rates and first-failure rates, plus the separately reported difficulty shares, are recorded without changing the supplied values in:

- [Initial analysis of real-test results (N=500)](../research/real-test-results-initial-analysis-n500.md)

The sample is a real-test evidence source for the tested cohort, not a representative estimate for all students. School-level sample sizes, regions, recruitment, task-specific denominators, missing responses, scoring procedures, and the calculation rules for the reported difficulty shares remain to be checked. Do not infer causal effects of graph interaction from these descriptive results.

## Product-structure principle

Follow [DR-002 — Difficulty-Led Product Structure](../decisions/DR-002-difficulty-led-product-structure.md):

- Student diagnosis and the primary product structure follow problem-solving difficulties and mathematical reasoning progression, not grade.
- Grade, textbook, chapter, and prerequisite relationships are metadata for locating and adapting knowledge content.
- A difficulty may appear across knowledge points from different grades; a knowledge point may involve multiple difficulties.
- Validate the proposed reasoning progression against student work; do not assume it is a universal fixed hierarchy.

## Acceptance criteria

- [ ] Research protocol can be run consistently by another researcher.
- [ ] Every test item has an explicit construct and scoring rubric.
- [ ] Every mathematical answer has been independently checked.
- [ ] The primary outcome is measured without graph, hints, or feedback.
- [ ] Data can distinguish final-answer correctness from explanation and strategy quality.
- [ ] Results can support a proceed / revise / stop decision without overstating causal evidence.

## Out of scope

- Production-ready application.
- Full AI question generation.
- AI tutor and personalized learning path.
- Whole-curriculum coverage.
- Monetization, user accounts, and growth systems.
