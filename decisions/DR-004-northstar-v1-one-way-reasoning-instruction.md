# DR-004 — Northstar V1: One-Way Mathematical Reasoning Instruction

- Date: 2026-12-11
- Status: Accepted — approved by project owner on 2026-12-11
- Decision owner: Project owner
- Applies to: Northstar V1 scope
- Related documents:
  - `product/product-definition-northstar-v0.2.md`
  - `decisions/DR-003-northstar-mistake-first-reasoning-centered.md`
  - `specifications/explanation-specification-v0.1.md`
  - `tasks/EXPL-001-explanation-specification.md`
  - `tasks/EXPL-003-student-evidence-validation.md`
  - `tasks/TASK-002-discovery-validation-spec.md`

## Context

Northstar's approved long-term direction is mistake-first and reasoning-centered: help high-school learners improve mathematics performance, develop transferable mathematical thinking, and become more independent problem solvers.

The full product vision in Product Definition v0.2 includes learner understanding checks, student-specific evidence, targeted feedback, and independent-transfer evaluation. These are possible parts of the longer-term product, not mandatory capabilities for the first release.

The project owner clarified that student-level data and a student teaching/feedback system are not priorities for V1. The first version should teach directly through a high-quality explanation rather than operate as an adaptive tutor.

## Decision

Northstar V1 will be a **one-way mathematical reasoning instruction tool**.

Its core job is:

> Given a mathematics problem, produce a mathematically reliable, structured teaching explanation that helps a learner understand the problem's mathematical structure, why a solution method is appropriate, and how the reasoning proceeds.

V1 is an explanation-generation and presentation experience. It is not a student-management, adaptive-teaching, or conversational tutoring system.

### 1. V1 user flow

1. The user submits one mathematics problem as text or an image.
2. Northstar interprets the problem, identifying the givens, goal, mathematical objects, conditions, and constraints.
3. Northstar analyzes the mathematical structure and selects an appropriate solution approach.
4. Northstar generates a structured explanation that makes the reasoning and method-selection rationale visible.
5. Northstar presents the explanation using text, formulas, diagrams, graphs, or dynamic visualization when these materially clarify the mathematics.
6. The learner reads and thinks independently. The system does not require an answer submission or a feedback loop to complete the experience.

Student answers, working, or descriptions of confusion may be accepted as optional context only if useful to the explanation. V1 does not promise reliable student-specific diagnosis or adapt its teaching based on a student profile.

### 2. V1 explanation content

The explanation should include the following elements when relevant to the problem:

- **Problem understanding:** restate the givens, target, conditions, and constraints; disclose ambiguity rather than silently guessing.
- **Mathematical structure:** identify the key relationships, properties, and useful observations.
- **Strategy rationale:** explain which problem cues suggest the chosen method, what the method is intended to achieve, and why it is valid.
- **Complete derivation:** show the essential steps with mathematical justification and applicable conditions.
- **Method comparison:** include another method only when it is genuinely distinct, valid, and instructionally useful.
- **Relevant error branches:** explain a plausible invalid inference, missing condition, or common trap when it materially helps understanding. Do not present an unobserved error as this learner's personal mistake.
- **Visual reasoning:** use a graph, diagram, or dynamic representation when it clarifies a mathematical relationship. Visualization is not mandatory for every problem.
- **Thinking summary:** state the reusable mathematical insight and the conditions under which it applies.
- **Optional self-check or variation:** a static reflection prompt, prediction, or related problem with a reference answer may be included when useful. It does not require a learner response or system feedback.

Not every explanation must contain every element. Mathematical relevance, correctness, and clarity take priority over filling a fixed template.

### 3. Explicit V1 non-goals

The following are out of scope for V1:

- Automatic diagnosis of an individual student's misconceptions from problem-only input.
- Mandatory student answer or working submission.
- Multi-turn tutoring conversation.
- Real-time response interpretation or targeted feedback.
- Adaptive explanation or personalized teaching paths.
- Student profiles, ability labels, progress tracking, or learning analytics used to personalize instruction.
- A complete student teaching-management system.
- Mandatory quizzes, mastery checks, or feedback loops.
- Claims that the system has verified a learner's understanding merely because an explanation was displayed.

Static thinking prompts and optional reference answers are allowed; interactive response collection and adaptation are not V1 requirements.

### 4. Quality and safety gates

The one-way scope does not lower the quality bar.

Every V1 explanation must satisfy these requirements before it is treated as ready for learner use:

1. **Mathematical correctness:** transformations, calculations, roots, intervals, endpoints, diagrams, and conclusions are correct.
2. **Applicability:** assumptions, domains, constraints, equality cases, and method limitations are stated where relevant.
3. **Problem fidelity:** the explanation answers the supplied problem version and does not mix variants or import unrelated values.
4. **Reasoning transparency:** important strategic choices are explained, not merely named.
5. **Evidence discipline:** do not infer a specific learner's misconception without observable student work.
6. **Reviewability:** examples and high-risk generated content must be checked against an explicit review rubric. Unreviewed content must not be labeled verified or golden.

The known mathematical defects in Q12 of explanation examples v0.4 remain a blocker. They must be corrected and independently checked before that example is used with learners. This blocker is independent of the decision to defer student-data and feedback features.

### 5. Student data and research

Student-level data already collected is not deleted by this decision. It may be retained as archived research material under the project's existing privacy and access constraints.

For V1:
- Do not make student-level data analysis a prerequisite for product implementation.
- Do not design student profiles, personalization, or adaptive behavior around the existing dataset.
- Pause unresolved student-data metric reconciliation unless a separate research decision makes it necessary.
- Preserve teacher-review findings and mathematical correctness requirements as direct inputs to explanation quality.
- Treat learning-effectiveness and transfer studies as future research, separate from V1 delivery acceptance.

This decision does not claim that student data is useless or that the product's learning effectiveness has been proven.

## Consequences

### Positive
- V1 has a smaller, more buildable scope centered on the primary teaching artifact: the mathematical explanation.
- Product quality can be improved through mathematical verification and structured teacher review without first building a student feedback system.
- The team can validate explanation generation and presentation before investing in personalization or student-management infrastructure.

### Trade-offs and risks
- V1 cannot reliably determine whether a particular learner understood the explanation.
- It cannot diagnose individual misconceptions without learner evidence.
- It cannot claim personalized learning gains, mastery, or transfer based only on content delivery.
- A one-way explanation may be read passively; optional static thinking prompts can encourage reflection but do not measure whether it occurred.

## Relationship to the long-term product direction

DR-004 narrows the **V1 delivery scope**. It does not replace DR-003 or cancel Northstar's long-term educational purpose.

The long-term direction remains:
- improve high-school mathematics performance;
- develop mathematical thinking that can be reused across topics and unfamiliar problems;
- support independent problem solving.

Interactive understanding checks, learner feedback, adaptation, and transfer measurement may be reconsidered in a later version based on a separate scope decision and appropriate evidence.

## V1 acceptance criteria

V1 scope is considered implemented only when:

- [ ] A user can submit a mathematics problem as text or image.
- [ ] The system can produce a faithful interpretation of the problem and surface uncertainty.
- [ ] The explanation identifies relevant mathematical structure and a valid solution approach.
- [ ] Important method choices and reasoning steps are explained.
- [ ] Visuals are used selectively and are mathematically consistent with the explanation.
- [ ] Optional error branches and static thinking prompts are relevant and correct.
- [ ] The output passes the mathematical correctness and applicability review gate.
- [ ] The user can read the explanation without being required to submit answers or enter a feedback loop.
- [ ] V1 does not depend on student profiles, adaptive teaching, or student-level analytics.

Passing these criteria demonstrates delivery of the V1 explanation experience. It does not by itself prove improved grades, durable understanding, or broad transfer of mathematical thinking.

## Follow-up work

After this decision is recorded:

1. Update the V1 product scope document to reflect this decision while preserving the long-term product vision.
2. Revise EXPL-001 and the explanation specification so interactive response interpretation, targeted feedback, and mandatory progressive disclosure are not V1 requirements; retain strategic rationale, relevant error branches, and optional static thinking prompts.
3. Re-scope EXPL-003 and TASK-002 so student-data analysis and learning-effect studies are not V1 implementation blockers. Preserve them as archived or future research where appropriate.
4. Correct the Q12 defects in explanation examples v0.4 and obtain an independent mathematical review.
5. Define the V1 explanation-generation and quality-review workflow before broad implementation.
