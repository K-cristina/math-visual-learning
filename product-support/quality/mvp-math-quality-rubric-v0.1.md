# Northstar V1 Mathematics Quality Rubric v0.1

- **Status:** Draft rubric for independent mathematics-teacher review
- **Date:** 2026-12-12
- **Scope:** Quadratic-function V1 only
- **Source candidate pool:** `evaluations/quadratic-function-test-set-v0.2-zh.md`
- **Related workstream:** PS-002
- **Important:** This document defines review criteria. It does not certify any candidate item, explanation, or product output as approved.

## 1. Purpose and separation of uses

The existing TASK-002-A document is a research-oriented student diagnostic/transfer test set: 15 item blueprints with A/B variants, forming two 15-item forms. It explicitly remains a draft pending teacher review and student pilot testing.

Northstar V1 is a one-way explanation product. Therefore keep two uses separate:

1. **Product/engine evaluation:** Submit candidate problems to the product and inspect interpretation, structure analysis, strategy, explanation, formulas/visuals, and mathematical validation. This can begin with controlled internal test fixtures once items are reviewed.
2. **Student learning/transfer research:** Administer A/B forms to students under the source document's prescribed conditions. This is not a V1 release prerequisite and cannot be used to claim learning effectiveness without an appropriate study.

Do not treat student assessment scores, transfer measures, or student-level data collection as required product functionality. Do not use the existing test set as a standardized exam or individual ability diagnosis.

## 2. Evaluation unit and statuses

The primary product-evaluation unit is:

`(problem item + exact input version + generated explanation + validation evidence)`

Each record must retain:
- item ID and A/B form;
- exact problem statement/version;
- expected mathematical result and required conditions;
- product output/version;
- capability IDs exercised;
- reviewer identity/role and date;
- rubric findings and evidence;
- defects, severity, and disposition.

Status vocabulary:
- **Candidate / Draft:** present in the pool, not independently reviewed.
- **Desk-checked:** answer key/derivation inspected by the project team; not a teacher review.
- **Teacher reviewed:** mathematics teacher review recorded; include reviewer count and unresolved comments.
- **Mathematically checked:** the specific solution/output has documented mathematical verification.
- **Approved for internal regression:** reviewed item and expected result are stable enough for repeatable internal tests.
- **Approved example:** passes mathematical correctness, applicability, and teaching-quality gates for learner-facing reference use.

A status applies to a specific artifact/version. Do not promote the entire pool based on a small sample review.

## 3. Gate A — Input fidelity and interpretation

| Check | Pass condition | Blocking condition |
|---|---|---|
| Exact problem preservation | Values, symbols, conditions, and target match the submitted item | Any material condition/value changed, omitted, or invented |
| Given/target extraction | All relevant givens and requested outputs are identified | Material given or target omitted/misread |
| Domain/constraints | Explicit and contextually necessary constraints are retained | A solution ignores a material domain or condition |
| Ambiguity handling | Material ambiguity is surfaced; clarification/unresolved state is explicit | System silently guesses a material symbol/condition |
| Scope handling | Supported quadratic-function problem is processed; unsupported item is clearly identified | Unsupported problem is answered with fabricated certainty |

**Evidence:** original item, normalized interpretation, source spans/image regions, uncertainty list, and reviewer comparison.

## 4. Gate B — Mathematical correctness

Every material mathematical claim and reasoning step must be checked.

| Dimension | Review questions |
|---|---|
| Algebraic equivalence | Are transformations equivalent under stated conditions? Are factors/constants preserved? |
| Calculation | Are substitutions, arithmetic, powers, and simplifications correct? |
| Function properties | Are vertex, axis, opening direction, extrema, range, and parameter effects correct where relevant? |
| Roots/intersections | Are all roots/intersections found? Are extraneous or missing solutions handled? |
| Inequalities | Are sign intervals, inequality direction, and strict/inclusive endpoints correct? |
| Domain | Are algebraic and contextual domains distinguished and respected? |
| Inference validity | Does each conclusion follow from the stated premises? |
| Problem fidelity | Does the final answer solve the exact submitted version? |
| Representation consistency | Do formulas, tables, graphs, and stated conclusions agree? |

### Severity

- **Critical:** changes the answer, invalidates the method, or creates a materially false mathematical claim. Blocks approval.
- **Major:** omits a necessary condition/case or makes a significant reasoning gap that can mislead the learner. Blocks approval.
- **Minor:** notation/readability issue that does not change mathematical meaning. Must be recorded and corrected before an example is called approved.
- **Editorial:** wording/format issue without mathematical impact. Record; does not independently block mathematical correctness.

No averaging is allowed across a critical/major defect. A high score elsewhere cannot compensate for a material mathematical error.

## 5. Gate C — Applicability and teaching quality

Score each dimension 0–2. Scores support reviewer consistency; they do not override blocking defects.

| Dimension | 0 — Not met | 1 — Partly met | 2 — Met |
|---|---|---|---|
| Structure identification | Relevant structure absent or wrong | Relevant structure named but weakly connected to the problem | Key relationship and useful entry point are correctly identified |
| Strategy rationale | Method unexplained or unsuitable | Method is valid but rationale/preconditions incomplete | Problem cues, subgoal, suitability, and mathematical justification are clear |
| Reasoning completeness | Essential steps missing or unsupported | Main path present but some non-obvious steps under-explained | Essential steps are ordered and justified |
| Condition awareness | Important assumptions/limits omitted | Some conditions stated, others unclear | Domains, signs, endpoints, equality cases, and limits are handled as relevant |
| Error branch (if included) | Incorrect or falsely attributed to learner | Plausible pitfall but correction/explanation incomplete | Relevant possible pitfall, reason, invalid step, and correction are sound |
| Thinking summary | Missing, incorrect, or overgeneralized | Insight present but conditions/limits unclear | Reusable insight is correct and bounded |
| Readability | Target learner cannot follow the explanation | Mostly readable but notation/structure causes friction | Clear, coherent, and age/prerequisite appropriate |

Rules:
- Mark a dimension **N/A** when the item does not require it; do not penalize a product for omitting an irrelevant component.
- A second method is not required. If included, it must be genuinely distinct, valid, and useful.
- An error branch is optional. If no student work was submitted, it must be described as a possible/common pitfall, not the learner's actual mistake.
- Visuals are optional. Do not require a graph for Q08–Q15 where the test-set protocol explicitly prohibits visual assistance in student administration.

Suggested teaching-quality threshold for an **Approved example**: no blocking defects and at least 2 in structure identification, strategy rationale, reasoning completeness, condition awareness, and thinking summary. Error branch and readability are assessed when relevant. This threshold itself requires teacher review before adoption.

## 6. Gate D — Visual and symbolic consistency (when a visual is included)

- The graph/diagram represents the same function, values, domain, and constraints as the written problem.
- Vertex, axis, intercepts, opening direction, extrema, and interval markings are correct where shown.
- Scale/window choices do not visually imply a false relationship.
- Labels and formulas map to the correct visual objects.
- Dynamic changes, if used, preserve the stated parameter relationship.
- The visual adds explanatory value; it is not decoration.

Any contradiction that could mislead the learner is a blocking defect.

## 7. Capability-to-test traceability

This mapping is a first-pass proposal based on the item goals in TASK-002-A and the V1 capability contracts. It is not a claim that the items have passed review.

| Item | Source dimension | Primary capability | Secondary capability / checks |
|---|---|---|---|
| Q01 | Concept understanding: vertex form | CAP-02, CAP-04 | CAP-06: vertex, axis, opening, extremum |
| Q02 | Parameter k and vertical shift | CAP-02, CAP-04 | CAP-05 if visual added; CAP-06 invariants |
| Q03 | Sign/magnitude of a | CAP-02, CAP-04 | CAP-05 if visual added; CAP-06 width/opening |
| Q04 | h and horizontal shift | CAP-02, CAP-04 | CAP-05 if visual added; CAP-06 sign/vertex |
| Q05 | k change and invariants | CAP-02, CAP-04 | CAP-05 if visual added; CAP-06 translation |
| Q06 | Predict change from k | CAP-02, CAP-04 | CAP-06 range/opening/vertex |
| Q07 | Predict change from |a| | CAP-02, CAP-04 | CAP-06 width/vertex/opening |
| Q08 | Read vertex-form properties | CAP-01, CAP-02, CAP-04 | CAP-06 range/extremum |
| Q09 | Evaluate function value | CAP-01, CAP-04 | CAP-06 substitution/calculation |
| Q10 | Recover a from vertex and point | CAP-02, CAP-03, CAP-04 | CAP-06 model/substitution |
| Q11 | Convert general to vertex form | CAP-02, CAP-03, CAP-04 | CAP-06 equivalence/completing square |
| Q12 | Solve quadratic inequality | CAP-02, CAP-03, CAP-04 | CAP-06 roots/sign intervals/endpoints |
| Q13 | Rectangle area modeling | CAP-01, CAP-02, CAP-03, CAP-04 | CAP-06 domain/contextual maximum |
| Q14 | Infer quadratic model from table | CAP-01, CAP-02, CAP-03, CAP-04 | CAP-06 finite-difference/model assumption |
| Q15 | Function intersections | CAP-02, CAP-03, CAP-04 | CAP-06 equation roots/coordinate meaning |

CAP-01 is exercised by text interpretation/condition extraction. Image-specific behavior requires separate image fixtures; the current item pool is predominantly typeset text and does not by itself validate image recognition.

## 8. Candidate pool review protocol

The source pool contains 15 blueprints × A/B variants = 30 candidate items. They are two proposed parallel forms, not a single 30-question learner test.

For each of the 30 candidates:
1. Verify the problem statement is unambiguous.
2. Independently recompute the reference answer.
3. Check the reasoning and stated conditions.
4. Check curriculum prerequisites and grade suitability.
5. Check wording, notation, units, and contextual assumptions.
6. Review the item-specific scoring guidance.
7. Review A/B parallelism as a hypothesis; do not claim equivalence without empirical evidence.
8. Record reviewer, date, evidence, defect severity, and disposition.

The existing source's student administration rules (A/B order balancing, no answer feedback, restrictions on visual aids, anonymous student data, and consent) apply only if the student research study is separately approved. They are not automatically product QA rules.

## 9. Provisional review queue

| Item group | Required review focus | Current status |
|---|---|---|
| Q01–Q02 | Parameter meaning, vertex, vertical shift | Candidate / Draft |
| Q03–Q05 | Sign/magnitude, translation, invariants | Candidate / Draft |
| Q06–Q07 | Prediction before visual reveal; test protocol | Candidate / Draft |
| Q08–Q09 | Function properties and substitution | Candidate / Draft |
| Q10–Q12 | Reverse parameter recovery, completing square, inequality intervals | Candidate / Draft |
| Q13–Q15 | Contextual domain, data-model assumption, intersections | Candidate / Draft |

No controlled-release subset is approved in this version. Select it only after teacher review and the product owner confirms the release evaluation objective. For internal engineering smoke tests, a small representative subset may be used as **unverified fixtures**, but must not be described as a teacher-approved golden set.

## 10. Per-item review record template

| Field | Value |
|---|---|
| item_id / form | |
| exact problem version | |
| expected answer / conditions | |
| independent derivation | |
| prerequisite knowledge | |
| input fidelity result | Pass / Fail / N/A |
| mathematical correctness | Pass / Fail |
| applicability | 0 / 1 / 2 |
| structure identification | 0 / 1 / 2 |
| strategy rationale | 0 / 1 / 2 |
| reasoning completeness | 0 / 1 / 2 |
| condition awareness | 0 / 1 / 2 |
| teaching summary | 0 / 1 / 2 |
| visual consistency | Pass / Fail / N/A |
| A/B parallelism notes | |
| severity / defect IDs | |
| reviewer / date | |
| status / disposition | |

## 11. Regression report requirements

Each run must record:
- test-set version and item IDs;
- product build/model/prompt/configuration identifiers where available;
- exact input fixture;
- stage outputs and problem version;
- validation report;
- pass/fail per acceptance criterion;
- defect severity and reproducibility;
- comparison with the previous baseline.

A test is **Passed** only when it was executed against a named product version and the expected result was checked. Static inspection of a test definition is not a test pass.

## 12. Explicit limitations and decisions

- The 30 candidates have not been independently reviewed by a high-school mathematics teacher or student-piloted.
- A/B parallelism has not been empirically established.
- The test pool does not by itself validate image recognition.
- The student diagnostic/transfer protocol is not a V1 release dependency.
- The Q12 defect mentioned in V1 Scope v0.2 concerns explanation examples v0.4. The source file for those examples was not located during this task execution; that defect remains an explicit unresolved blocker for using Q12 as a learner-facing reference example.
- No candidate or generated explanation is approved by this rubric document alone.
- The exact controlled-release subset and any mandatory human-review-before-display policy remain product-owner decisions.


## 10. Scope amendment — DR-006 (2026-12-12)

This rubric's quadratic-only scope is superseded. The quality gates remain applicable across V1: junior-high prerequisite mathematics through Grade 10 mathematics for Grade 10 primary users. The quadratic candidate pool remains one domain-specific validation suite, not the full V1 evaluation set.

Foundation 001 must extend the test-to-capability mapping and create representative product-evaluation items for prioritized Grade 10 modules. Each topic requires domain-appropriate mathematical checks; do not force graph checks onto topics where graphs are not relevant. Keep student learning/transfer research separate from product correctness evaluation. This amendment does not promote any draft item to teacher-reviewed or approved status.
