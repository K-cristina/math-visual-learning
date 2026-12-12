# Northstar V1 Core Capability Contracts v0.1

- **Status:** Draft for product/technical review; not an implementation-ready API
- **Date:** 2026-12-12
- **Scope authority:** DR-004 and `product/northstar-v1-scope.md` v0.2
- **Initial topic boundary:** Quadratic functions
- **Related workstream:** PS-005
- **Important limitation:** NORTHSTAR-006 and NORTHSTAR-007 source task documents were not located during this execution. This draft is grounded in the approved V1 Scope v0.2 and must be reconciled with those canonical task outputs before being called final.

## 1. Purpose

Define the minimum capability boundaries and handoff contracts needed to implement and test the first complete Northstar user journey. These contracts are API-agnostic. They do not select a framework, model provider, database, deployment target, or orchestration technology.

The product objective is a one-way mathematical reasoning explanation tool: a learner submits one problem and receives a structured explanation. V1 does not require learner answer submission, multi-turn tutoring, adaptive feedback, student profiles, or mastery tracking.

## 2. End-to-end flow

`ProblemSubmission → ProblemInterpretation → AmbiguityResolution → StructureAnalysis → StrategySelection → ExplanationGeneration → OptionalVisualization → MathematicalValidation → ExplanationPresentation`

A stage may return a typed non-success state. Downstream stages must not silently proceed from unresolved material ambiguity or unsupported input.

## 3. Shared contract principles

1. **Problem fidelity:** Preserve the exact submitted problem and version through every stage.
2. **Traceability:** Every extracted condition, mathematical claim, and reasoning step must be traceable to the problem or a stated mathematical rule.
3. **Explicit uncertainty:** Distinguish observed input, interpreted content, inferred assumptions, and unresolved ambiguity.
4. **Correctness before fluency:** A fluent explanation is not evidence of mathematical correctness.
5. **Selective visualization:** Generate a visual only when it adds explanatory value; symbolic and visual representations must agree.
6. **No hidden student diagnosis:** Problem-only input cannot establish an individual learner's misconception.
7. **Bounded V1:** Support quadratic-function problems within the declared evaluation boundary; unsupported topics or problem types return an explicit unsupported state.
8. **No false completion:** Draft, mathematically checked, teacher reviewed, and approved example are distinct review states.

## 4. Shared data envelope

The following is a logical contract, not a mandated wire format.

### 4.1 ProblemSubmission

| Field | Type | Required | Meaning |
|---|---|---:|---|
| submission_id | string | Yes | Unique submission identifier |
| input_kind | text / image | Yes | Input modality |
| text | string | Conditional | Required for text input |
| image_reference | string | Conditional | Opaque reference to uploaded image; not an assumed public URL |
| locale | string | Yes | Language/notation context |
| declared_topic | string / null | No | User or system topic hint; not authoritative |
| submitted_at | timestamp | Yes | Submission time |

Validation:
- Exactly one primary input payload is required for a single-problem submission.
- Empty, unreadable, or unsupported input must return an explicit error/status.
- Image storage, file size, accepted formats, handwriting threshold, and retention policy remain open technical/product decisions.

### 4.2 StageResult envelope

| Field | Type | Meaning |
|---|---|---|
| status | success / needs_clarification / unsupported / failed | Stage outcome |
| submission_id | string | Original submission |
| problem_version | integer | Version of the interpreted problem |
| data | object / null | Stage-specific result |
| uncertainty | array | Uncertain readings or assumptions |
| issues | array | Errors, warnings, or unsupported conditions |
| provenance | array | Source spans, image regions, or derivation references |

A downstream stage must reject stale `problem_version` data.

### 4.3 ReviewStatus

- `draft`: authored/generated, not reviewed.
- `mathematically_checked`: mathematical reasoning checked with recorded evidence.
- `teacher_reviewed`: mathematics teacher review recorded, including reviewer count and unresolved comments.
- `approved_example`: passes the agreed mathematical and teaching-quality rubric.

These statuses are not interchangeable.

## 5. Capability contracts

### CAP-01 — Problem input and interpretation

**Purpose:** Accept one text or image problem and produce a faithful structured interpretation.

**Input:** `ProblemSubmission`.

**Output — ProblemInterpretation:**
- original problem reference and version;
- normalized problem text (without overwriting the original);
- givens;
- target (solve / prove / compare / explain / other);
- mathematical objects and variables;
- conditions, constraints, and domains when stated or safely derivable;
- uncertain symbol/word readings with source location;
- interpretation confidence or explicit uncertainty descriptors.

**Failure/uncertainty behavior:**
- If a material symbol or condition is ambiguous, return `needs_clarification`.
- Do not invent missing values or silently choose one of multiple materially different readings.
- If the image is unreadable or the problem is outside supported scope, return a clear status and reason.
- Preserve alternative readings when clarification is needed.

**Acceptance evidence:**
- A reviewer can trace each extracted condition to the submitted text/image.
- No material condition is silently dropped or added.
- Ambiguous input is surfaced.
- The exact problem version is retained.

### CAP-02 — Mathematical structure analysis

**Purpose:** Identify the mathematical relationships and useful entry points for a supported quadratic-function problem.

**Input:** A successful `ProblemInterpretation` for the current problem version.

**Output — StructureAnalysis:**
- relevant mathematical objects and representations;
- key relationships/properties;
- constraints and relevant conditions;
- candidate subgoals;
- prerequisite knowledge actually used;
- distinction between given facts and inferred relationships;
- optional references to the minimal knowledge support data, if consumed.

**Failure/uncertainty behavior:**
- If the problem is outside the V1 topic/problem boundary, return `unsupported`.
- If a needed condition is unresolved, return `needs_clarification` or identify the analysis as provisional.
- Do not force a graph lookup where direct mathematical reasoning is sufficient.

**Acceptance evidence:**
- The identified structure is relevant to the stated target.
- Conditions and constraints are preserved.
- Inferred relationships are distinguishable from givens.
- A reviewer can explain why the proposed entry point follows from the problem.

### CAP-03 — Solution strategy selection

**Purpose:** Select a valid and appropriate approach based on the problem structure.

**Input:** Current-version `ProblemInterpretation` and `StructureAnalysis`.

**Output — StrategyPlan:**
- selected strategy;
- problem cues supporting the choice;
- intended subgoals;
- mathematical preconditions;
- applicability limits;
- optional alternative strategy only when genuinely distinct and useful.

**Failure/uncertainty behavior:**
- Do not select a strategy whose preconditions are not met.
- If no valid strategy can be established, return a failure/unsupported result rather than fabricating a solution.
- Do not generate multiple methods merely to satisfy a count.

**Acceptance evidence:**
- The strategy applies to the exact problem and stated constraints.
- The rationale connects problem cues, subgoals, and mathematical justification.
- Any alternative method is distinct, valid, and instructionally useful.

### CAP-04 — Reasoning and explanation generation

**Purpose:** Produce the learner-facing structured explanation.

**Input:** Current-version interpretation, structure analysis, and strategy plan.

**Output — ExplanationDraft:**
- problem understanding;
- mathematical structure;
- strategy rationale;
- ordered essential reasoning steps;
- justifications for non-obvious transformations/inferences;
- relevant error branch when useful;
- thinking summary and conditions/limits;
- optional static reflection prompt or related problem with reference answer.

Each reasoning step should expose its mathematical statement, justification, and references to the conditions/previous steps it uses. This is an inspectable explanation, not a dump of hidden internal reasoning.

**Failure/uncertainty behavior:**
- Do not state an unproved conclusion as proved.
- Preserve domains, signs, equivalence, endpoints, and equality cases.
- Without student work, label an error branch as a common/possible pitfall, never as the learner's actual mistake.
- If the derivation is incomplete or uncertain, mark it draft and do not imply verification.

**Acceptance evidence:**
- The explanation addresses the actual target.
- Essential steps are complete and justified.
- Strategy rationale is specific rather than generic.
- Reusable insight is valid and bounded by its conditions.
- No learner response is required to complete V1.

### CAP-05 — Formula and optional visual representation

**Purpose:** Present symbolic mathematics and, when useful, a graph/diagram/table/dynamic representation that clarifies a relationship.

**Input:** Current-version interpretation and explanation/derivation content.

**Output — RepresentationSet:**
- formulas and mathematical notation;
- optional visual specification/renderable representation;
- the explanatory purpose of each visual;
- mapping between visual elements and symbolic objects/parameters;
- relevant domain/window/scale information.

**Failure/uncertainty behavior:**
- Omit a visual when it adds no explanatory value.
- If a visual cannot be rendered reliably, retain the valid symbolic explanation and report the visual issue.
- Never allow a visual to contradict or silently modify the symbolic derivation.

**Acceptance evidence:**
- Formula notation is consistent with the derivation.
- Any visual matches the same problem version, conditions, domain, and parameter values.
- Visuals have a clear explanatory purpose.
- No claim is made that viewing a visual proves learner understanding.

### CAP-06 — Mathematical validation and release status

**Purpose:** Evaluate the explanation and its representations before assigning a quality status.

**Input:** Problem interpretation, derivation, explanation, formulas, and any visual representation.

**Output — ValidationReport:**
- problem-fidelity result;
- mathematical correctness findings;
- applicability/condition findings;
- teaching-quality findings;
- symbolic/visual consistency findings when applicable;
- severity and location of defects;
- review status and reviewer/evidence references.

**Required checks:**
- algebraic transformations and equivalence;
- calculations and substitutions;
- roots, intervals, endpoints, and equality cases;
- signs and inequality direction;
- domains, exceptional cases, and constraints;
- validity of each inference and final conclusion;
- consistency with the exact submitted problem;
- symbolic/visual consistency where visuals exist;
- clarity of mathematical structure, strategy rationale, and essential steps.

**Failure/uncertainty behavior:**
- Any material mathematical error blocks approval.
- Unresolved problem ambiguity blocks a verified result.
- Missing teacher review must remain visible; do not label an item teacher reviewed.
- Validation failure returns findings for correction; it must not silently rewrite the problem.

**Acceptance evidence:**
- Each check has a result and supporting evidence.
- Material defects are blocking.
- Review status follows the defined vocabulary.
- No item is called approved without both mathematical and teaching-quality evidence.

## 6. Capability dependency and support traceability

| V1 user journey stage | Capability | V1 scope requirement | Support work |
|---|---|---|---|
| Submit text/image | CAP-01 | V1-FR-01, 02, 03, 05 | PS-002 test cases; PS-005 contract |
| Understand givens/target | CAP-01 | V1-FR-03, 04, 05 | PS-002; PS-001 scope boundary |
| Analyze structure | CAP-02 | V1 product workflow / explanation 5.2 | PS-001; PS-003 only if needed; PS-002 |
| Choose strategy | CAP-03 | V1-FR-06, 07, 09 | PS-002 correctness/rationale rubric |
| Generate explanation | CAP-04 | V1-FR-06–10, 12 | PS-002 rubric and regression cases |
| Present formulas/visuals | CAP-05 | V1-FR-08, 11 | PS-002 symbolic/visual checks |
| Validate output | CAP-06 | V1 quality gates A–C | PS-002 review rubric and evidence |
| Finish without interaction | End-to-end | V1-FR-13 | Product scope guard; no answer collection |

## 7. End-to-end acceptance scenario

Given a supported quadratic-function problem submitted as text or an accepted image:

1. The system stores the original submission and creates a problem version.
2. CAP-01 extracts the givens, target, objects, conditions, and uncertainty.
3. If a material ambiguity exists, the system asks for clarification or stops with an explicit unresolved state.
4. CAP-02 identifies the relevant quadratic-function structure and constraints.
5. CAP-03 selects one valid strategy and records why it applies.
6. CAP-04 generates a complete, structured explanation.
7. CAP-05 provides formulas and only those visual representations that materially help.
8. CAP-06 checks mathematical correctness, problem fidelity, applicability, teaching quality, and visual consistency where applicable.
9. The user can read the explanation without submitting an answer or entering a conversation.

**Scenario passes only when:** the exact problem is preserved; no material ambiguity is hidden; the solution is mathematically valid; essential reasoning is justified; any visual is consistent; and review status is reported honestly.

## 8. Explicit V1 exclusions

The following are not required by these contracts:
- student accounts, persistent profiles, or mastery tracking;
- diagnosis of an individual student's misconception from problem-only input;
- required answer submission or multi-turn tutoring;
- adaptive feedback or personalized learning paths;
- a complete junior-high/senior-high knowledge graph;
- graph lookup for every problem;
- mandatory graph/animation generation for every problem;
- automatic publication of unreviewed examples as approved content.

## 9. Open decisions requiring product/technical owner approval

| ID | Decision | Why it remains open |
|---|---|---|
| O-01 | Minimum supported image quality, handwriting, layouts, and equation complexity | V1 scope asks for image support but does not specify thresholds |
| O-02 | Which outputs require human review before display vs may be displayed with draft/unverified status | V1 scope explicitly leaves review policy open |
| O-03 | First presentation surface (web app, existing prototype, or other) | V1 scope does not select a surface or technology |
| O-04 | Exact controlled-release evaluation subset from the 30 candidates | Candidate pool is draft and awaits teacher review |
| O-05 | Performance, latency, cost, and availability targets | Not specified in the approved scope |
| O-06 | Final alignment with NORTHSTAR-006 and NORTHSTAR-007 canonical outputs | Those source task documents were not available at the paths checked during this execution |

Do not resolve these by assumption inside implementation. Record decisions and update this contract when approved.

## 10. Handoff checklist for implementation

- [ ] Product/technical owner confirms the first end-to-end journey and presentation surface.
- [ ] Each implementing module references the relevant CAP contract.
- [ ] Input and output schemas are versioned before integration.
- [ ] Material ambiguity and unsupported states are implemented explicitly.
- [ ] Test cases are linked to CAP IDs and V1-FR IDs.
- [ ] Validation report is persisted or otherwise inspectable.
- [ ] The first user-visible prototype can proceed without waiting for full graph completion or full-curriculum mapping.
- [ ] NORTHSTAR-006/007 are reconciled and any conflicts resolved through the project decision process.

## 11. Change control

Changes to the approved V1 scope require a recorded product decision. Changes to capability inputs/outputs, error states, or acceptance evidence require a version update and impact review of linked tests and implementation tasks.

This document is a draft contract baseline. It does not claim that any capability is implemented, integrated, mathematically verified, or release-approved.


## 12. Scope amendment — DR-006 (2026-12-12)

The topic boundary in this draft is superseded. V1 targets Grade 10 students and covers junior-high prerequisite mathematics through Grade 10 mathematics. Quadratic functions are the first completed technical validation module, not the sole V1 topic.

CAP-01–CAP-06 remain the six product capabilities, but their contracts must be generalized to a topic-neutral shared envelope plus typed topic-specific modules. The quadratic-specific implementation types in the current code are not the system-wide contract. Each topic module must declare supported problem types, structures, strategies, outputs, unsupported cases, and mathematical validation evidence.

The end-to-end acceptance scenario must be exercised on representative problems across the declared V1 scope. Do not claim topic support based on curriculum/graph presence alone. This v0.1 document remains a draft until Foundation 001 and the capability-to-problem-to-test matrix are reviewed.
