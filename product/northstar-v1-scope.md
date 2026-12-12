# Northstar V1 Scope Definition

- **Status**: Draft — initial content boundary approved; remaining release decisions pending
- **Version**: V1 Scope v0.2
- **Date**: 2026-12-11
- **Decision authority**: DR-004
- **Product direction baseline**: Product Definition v0.2
- **Related decision**: DR-003, DR-004
- **Repository**: `K-cristina/math-visual-learning`

## 1. Purpose

This document translates the approved Northstar V1 decision into an implementable product boundary and acceptance contract.

It defines what the first version must do, what it deliberately will not do, what quality gates apply, and which decisions must be resolved before implementation expands.

This document narrows the V1 delivery scope. It does not replace Northstar's long-term educational purpose.

## 2. Product definition

**Northstar V1 is a one-way mathematical reasoning explanation tool.**

A learner submits a mathematics problem. Northstar produces a structured, mathematically reliable explanation that helps the learner understand:

- what the problem is asking and which conditions matter;
- what mathematical structure or relationship is useful;
- why a particular solution strategy is appropriate;
- how the reasoning proceeds and under what conditions it is valid;
- what reusable mathematical insight can be taken from the solution.

The learner can read and think independently. Completing the core experience does not require submitting an answer, entering a conversation, or providing feedback.

### 2.1 Relationship to the long-term vision

The long-term Northstar purpose remains:

1. Improve high-school mathematics performance.
2. Develop mathematical thinking that can be reused across topics and unfamiliar tasks.
3. Support independent problem solving.

V1 delivers a foundational teaching artifact. It does not claim to measure or prove that these long-term outcomes have been achieved.

## 3. Target user and use case

### Primary user

A high-school mathematics learner who has a problem they cannot solve, solved incorrectly, or wants to understand more deeply.

### Primary use case

The learner submits one mathematics problem and receives a clear explanation of its mathematical structure and solution reasoning.

### V1 usage assumptions

- The user may submit a problem as typed text or an image.
- Student answers, working, and a description of confusion are optional context, not required fields.
- The product may explain a problem without knowing why a particular learner made a mistake.
- The product must disclose uncertainty when the problem statement or image cannot be interpreted reliably.

## 4. V1 user workflow

1. **Submit problem** — The user enters text or supplies an image containing one mathematics problem.
2. **Interpret problem** — Northstar identifies the givens, target, mathematical objects, conditions, constraints, and uncertain readings.
3. **Resolve material ambiguity** — If a condition or symbol cannot be read reliably and could change the solution, the system asks the user to clarify or marks the interpretation as unresolved. It must not silently invent missing information.
4. **Analyze structure** — Northstar identifies the key mathematical relationships, properties, and possible entry points.
5. **Select solution strategy** — Northstar chooses a valid and appropriate approach. It may include another approach only when genuinely distinct and useful.
6. **Generate explanation** — Northstar produces the teaching explanation using the content structure in Section 5.
7. **Present explanation** — The learner reads the explanation, formulas, and any relevant visual representation.
8. **Finish** — The core task is complete without requiring a learner response or a feedback loop.

Optional static reflection prompts or a related problem with a reference answer may appear inside the explanation. They are not interactive assessment requirements.

## 5. Explanation output contract

The output is a structured explanation, not merely a final answer or a raw sequence of operations.

Include each component when it is relevant. Do not force every component into every problem.

### 5.1 Problem understanding

- Restate the known conditions and what must be found or proved.
- Identify mathematical objects, variables, domains, and constraints.
- Surface uncertain image/text interpretation.
- Keep the explanation aligned with the exact problem version submitted.

### 5.2 Mathematical structure

- Identify the key relationships, properties, patterns, or constraints.
- Separate mathematically relevant information from incidental wording.
- Explain the useful observation or subgoal that makes progress possible.

### 5.3 Strategy rationale

For each important strategic choice, explain:

- the cue noticed in the problem;
- the goal of the chosen step or method;
- why the method is suitable;
- the mathematical justification;
- the assumptions or conditions that must hold.

Avoid generic statements such as “this method is easier” unless the explanation identifies exactly why it is suitable here.

### 5.4 Complete reasoning

- Present the essential steps in a logical order.
- Justify non-obvious transformations and inferences.
- Preserve equivalence, sign, domain, endpoint, and equality conditions.
- Distinguish exploratory ideas from conclusions that have been proved.

### 5.5 Method comparison

- A single valid method is sufficient.
- Add a second method only when it offers a genuinely different insight or useful comparison.
- Explain the applicability, strengths, or limitations of each method when comparison is included.
- Never generate extra methods merely to satisfy a fixed count.

### 5.6 Relevant error branch

When it materially improves the explanation:

- show a plausible but invalid inference;
- explain why it may seem reasonable;
- identify the missing condition or invalid step;
- use a valid counterexample, condition check, or calculation;
- show the corrected reasoning.

Without submitted student work, describe this as a common or possible pitfall for the problem. Do not claim it is the individual learner's actual mistake.

### 5.7 Visual reasoning

Use a graph, diagram, table, or dynamic representation only when it clarifies a mathematical relationship or makes a meaningful change observable.

- Visuals must match the symbolic mathematics and stated conditions.
- A visual is explanatory support, not decoration.
- Do not require visualization for every problem.
- Do not claim that viewing or manipulating a visual proves understanding.

### 5.8 Thinking summary

Conclude with the reusable insight, strategy, or relationship and state important conditions or limits on its use.

### 5.9 Optional static self-check

When useful, include one or more of:

- a prediction prompt;
- a question asking the learner to notice or explain a relationship;
- a short related problem;
- a reference answer or brief explanation.

The learner is not required to submit a response. Northstar does not interpret the response or adapt the lesson in V1.

## 6. Functional requirements

| ID | Requirement | Priority | Acceptance evidence |
|---|---|---|---|
| V1-FR-01 | Accept one mathematics problem as text input | Must | A valid text problem can be submitted and processed |
| V1-FR-02 | Accept an image containing a mathematics problem | Must | The system extracts or interprets the problem, or clearly reports unreadable content |
| V1-FR-03 | Preserve the exact problem conditions and version | Must | Output does not mix values, variants, or unrelated conditions |
| V1-FR-04 | Identify givens, target, objects, conditions, and constraints | Must | A reviewer can trace the interpretation to the submitted problem |
| V1-FR-05 | Surface material uncertainty and request clarification when needed | Must | Ambiguous symbols or conditions are not silently guessed |
| V1-FR-06 | Produce a valid solution path | Must | Every step and conclusion passes mathematical review |
| V1-FR-07 | Explain the rationale behind important strategic choices | Must | Explanation connects problem cues, goals, method, and justification |
| V1-FR-08 | Present the reasoning in a readable structured format | Must | Learner can follow the essential steps without relying on hidden reasoning |
| V1-FR-09 | Generate additional methods only when useful | Should | Any additional method is distinct, valid, and instructionally justified |
| V1-FR-10 | Include relevant error branches when useful | Should | Error branch is mathematically valid and not falsely attributed to the learner |
| V1-FR-11 | Include visual representations when they add explanatory value | Should | Visuals match the mathematics and have a stated explanatory purpose |
| V1-FR-12 | Provide an optional static thinking prompt or related problem | Could | Prompt/reference answer is correct and does not require response collection |
| V1-FR-13 | Complete the core experience without student feedback | Must | User can receive and read the explanation without answering a question |

Priority definitions:
- **Must**: required for V1 acceptance.
- **Should**: expected when relevant to supported problems; omission needs a reason.
- **Could**: optional enhancement, not a release blocker.

## 7. Explicitly out of scope

V1 will not include:

- student accounts or persistent student profiles unless independently required by a later approved decision;
- student ability labels, learning progress, or mastery tracking;
- automatic diagnosis of an individual student's misconception from problem-only input;
- required submission of student answers or working;
- multi-turn AI tutoring;
- response interpretation, targeted feedback, or adaptive explanation;
- personalized learning paths or recommendation systems;
- mandatory quizzes, interactive checks, or feedback loops;
- a teacher dashboard or student teaching-management system;
- learning-effectiveness analytics as a V1 product dependency;
- full high-school curriculum coverage by default;
- unrestricted automatic generation of unverified questions or solution paths;
- monetization, subscription, social, or growth features.

A later version may revisit interactive learning and personalization through a separate scope decision.

## 8. Mathematical correctness and content quality gates

A generated explanation is not considered verified merely because the model produced it fluently.

### Gate A — Mathematical correctness

Check at least:

- algebraic transformations and equivalence;
- calculations and substitutions;
- roots, intervals, endpoints, and equality cases;
- signs and inequality direction;
- domains, exceptional cases, and constraints;
- validity of each inference and final conclusion;
- consistency between symbolic work and visual representation;
- consistency with the exact submitted problem.

Any material mathematical error blocks approval.

### Gate B — Applicability and problem fidelity

- The method applies under the stated assumptions.
- Necessary conditions and limitations are disclosed.
- The explanation does not silently change the problem.
- Uncertain input is surfaced rather than fabricated.

### Gate C — Teaching quality

- The mathematical structure is identified.
- Important strategic choices are motivated.
- Essential steps are justified.
- Error branches, if present, are relevant and correct.
- The thinking summary states a valid reusable insight without overgeneralization.
- Visuals, if present, serve a clear explanatory purpose.

### Review status vocabulary

Use explicit labels:

- **Draft** — generated or authored, not yet reviewed.
- **Mathematically checked** — calculations and reasoning have been checked by a reviewer or documented verification process.
- **Teacher reviewed** — reviewed by a mathematics teacher; record reviewer count and unresolved comments.
- **Approved example** — passes the agreed mathematical and teaching-quality rubric.

Do not use “verified,” “golden,” or “approved” without the corresponding evidence.

The known Q12 defects in explanation examples v0.4 remain a blocker. Q12 must be corrected and independently checked before it is used as a learner-facing reference example.

## 9. V1 scope boundary and content coverage

V1 is not a promise of unrestricted coverage of all high-school mathematics.

Before implementation is treated as ready, the project must declare:

- supported mathematical topics and problem types;
- supported input formats and image quality assumptions;
- unsupported or out-of-scope problem handling;
- the initial reviewed evaluation set.

**Approved initial V1 topic boundary: quadratic functions.** The first release will focus on using quadratic-function problems to validate mathematical-structure analysis, solution-strategy explanation, and number-shape / algebra-graph connections.

The existing `evaluations/quadratic-function-test-set-v0.2-zh.md` is the candidate item pool. It contains 15 item blueprints, each with an A and B variant: 30 candidate items in total, arranged as two 15-item forms. It is not one 30-question test to be presented to every learner.

The test-set document explicitly remains a draft awaiting teacher review and student testing. Therefore:
- Use all 30 candidates as the initial review and evaluation pool.
- Do not label all 30 as release-approved or mathematically verified merely because they are present in the draft.
- Review the correctness, curriculum prerequisites, wording, scoring guidance, and A/B parallelism before selecting the controlled-release set.
- Preserve the distinction between quadratic-function coverage and the broader long-term Northstar ambition. This initial boundary does not establish general high-school mathematics coverage.

## 10. Non-functional requirements

- **Correctness first:** do not trade mathematical validity for speed, verbosity, or stylistic polish.
- **Traceability:** important claims and steps must be traceable to the problem conditions and mathematical rules.
- **Uncertainty handling:** unclear input must be visible to the user.
- **Consistency:** the same problem version must be used throughout interpretation, derivation, and visualization.
- **Readability:** explanations should be understandable to the declared target grade and prerequisite level.
- **Reviewability:** reviewers must be able to inspect the problem, interpretation, derivation, visuals, and quality decision.
- **Bounded claims:** the product must not claim measured understanding, mastery, grade improvement, or broad transfer from content delivery alone.

Performance, latency, cost, and availability targets are not specified in this scope document; they require separate technical/product decisions before production planning.

## 11. V1 acceptance criteria

V1 is ready for a controlled release review only when all Must requirements and the following conditions are met:

- [ ] The supported topic and problem-type boundary is explicitly declared.
- [ ] Text problem input works for the declared supported scope.
- [ ] Image problem input works for the declared image-quality assumptions, with uncertainty handling.
- [ ] The system faithfully interprets givens, target, and material constraints.
- [ ] The system produces a valid solution for every item in the release evaluation set.
- [ ] Important strategic choices and non-obvious reasoning steps are explained.
- [ ] Any additional method is genuinely distinct, valid, and useful.
- [ ] Any included error branch is mathematically sound and not falsely attributed to the learner.
- [ ] Any included visual is consistent with the mathematical derivation.
- [ ] Every release-set explanation passes the mathematical correctness gate.
- [ ] Teaching quality has been reviewed against a documented rubric.
- [ ] The core user journey does not require answer submission, student profiling, or adaptive feedback.
- [ ] Unsupported or ambiguous problems are handled transparently rather than answered with fabricated certainty.

Passing these criteria establishes readiness for a controlled V1 release review. It does not prove learning effectiveness or broad mathematical-thinking transfer.

## 12. Open decisions before implementation

The following items are intentionally not silently assumed:

1. **Image input acceptance:** What minimum image quality, handwriting, layout, and equation complexity must be supported?
2. **Review policy:** Which outputs require mandatory human review before display, and which may be generated directly with a clear unverified status?
3. **Presentation surface:** Is the first delivery a web application, an existing prototype, or another interface? This scope does not select a technology.
4. **Release evaluation set:** Which reviewed items and solution examples from the 30-candidate pool constitute the initial controlled-release gate?

The initial topic boundary is no longer open: V1 starts with quadratic functions. The remaining decisions should be resolved before implementation tasks are expanded. They do not change the approved one-way V1 direction.

## 13. Follow-up work

After project-owner approval of this scope:

1. Revise EXPL-001 and the Explanation Specification for one-way V1 teaching content.
2. Re-scope EXPL-003 and TASK-002 so student-data analysis and learning-effect studies are archived/future research, not V1 blockers.
3. Correct Q12 and obtain independent mathematical review.
4. Review the 30 quadratic-function candidates, then confirm the release evaluation subset and A/B form usage.
5. Define the explanation-generation pipeline and review workflow.
6. Only then derive implementation tasks and technical architecture.

## 14. Source alignment

This scope is derived from:

- Product Definition v0.2: long-term purpose, mistake-first entry, mathematical structure, reasoning-centered explanation, selective visualization, and limits on student-specific diagnosis.
- DR-003: approved mistake-first, reasoning-centered product framing.
- DR-004: approved one-way V1 scope, optional static thinking prompts, explicit non-goals, and mathematical quality gates.

If this document conflicts with DR-004, DR-004 governs V1 scope. If a later approved decision changes V1 scope, update this document and its dependent tasks together.


## 15. Approved scope amendment — DR-006 (2026-12-12)

DR-006 supersedes the quadratic-functions-only V1 topic boundary in Sections 9 and 12. Northstar V1 now targets Grade 10 students and covers junior-high prerequisite mathematics through Grade 10 mathematics. Quadratic functions remain an existing technical validation module, not the sole V1 topic.

The one-way explanation experience and existing non-goals remain in force. The expanded curriculum scope does not approve student profiles, mastery tracking, adaptive paths, required answer submission, or multi-turn tutoring.

A topic is supported only when curriculum traceability, representative problem coverage, all relevant capability contracts, mathematical correctness, teaching quality, and implementation/regression evidence are demonstrated. A knowledge-graph node alone does not establish product support.

This document remains a draft pending Foundation 001: the complete coverage inventory, knowledge-to-capability matrix, current-code gap analysis, representative evaluation set, and revised controlled-release gate. Do not treat the expanded scope as implemented or release-ready.

Authority: [DR-006](../decisions/DR-006-v1-curriculum-capability-expansion.md).
