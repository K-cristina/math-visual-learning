# Northstar V1 Curriculum Handoff v0.1

- **Status:** Draft handoff; V1 boundary is explicit, evidence closure is pending
- **Date:** 2026-12-12
- **Related workstream:** PS-001
- **Product scope authority:** `product/northstar-v1-scope.md` v0.2 / DR-004
- **Curriculum baseline authority:** DR-005; NORTHSTAR-001 source register and extraction log
- **V1 topic boundary:** Quadratic functions only

## 1. Purpose

Provide the product team with the minimum curriculum-source and scope information required to build the Northstar V1 quadratic-function experience. This handoff does not attempt to freeze the complete junior-high/senior-high coverage matrix or canonical knowledge graph.

## 2. Approved product boundary

Northstar V1 is a one-way mathematical reasoning explanation tool. The learner submits one problem and receives a structured explanation. The core journey does not require student answer submission, multi-turn tutoring, student profiles, adaptive feedback, or mastery tracking.

**Initial V1 topic boundary: quadratic functions.**

DR-005's long-term junior-high/senior-high coverage ambition is not an instruction to implement all curriculum areas in V1.

## 3. Curriculum source baseline

The NORTHSTAR-001 source register records the following baseline as checked on 2026-12-12:

| Source ID | Stage | Standard | Authority / edition | Status |
|---|---|---|---|---|
| CN-MATH-JH-2022 | Junior high, grades 7–9 / fourth stage | 《义务教育数学课程标准（2022年版）》 | Ministry of Education; 2022-05-09 corrected attachment | Official source and current catalogue listing checked |
| CN-MATH-SH-2020R | Senior high | 《普通高中数学课程标准（2017年版2020年修订）》 | Ministry of Education; 2017 edition revised in 2020 | Official issuing notice, PDF and current catalogue listing checked |

The source register's currency conclusion is bounded to the Ministry and Institute notices/catalogues checked through 2026-12-12. It found no formally issued replacement mathematics standard in that checked scope. This is not a guarantee against future revisions.

## 4. V1-relevant curriculum traceability

The following references are directly identified in the current requirements extraction log:

| Requirement ID | Standard reference | Relevance to V1 | Use |
|---|---|---|---|
| JH-NA-08 | Junior-high mathematics, functions — quadratic functions, printed pp. 57–60 | Explicit quadratic-function curriculum requirement | Baseline for interpreting quadratic-function concepts, graphs, coefficient effects, symmetry axis, extrema and graph/equation relationships |
| SH-C-04 | Senior-high compulsory, quadratic equations/inequalities interpreted through the associated quadratic-function graph, printed pp. 14–17 | Explicit bridge between roots, sign/solution sets and quadratic-function graphs | Supports V1 problem types involving roots, signs and quadratic inequalities |
| SH-C-05 | Senior-high compulsory, function concept and properties, printed pp. 18–20 | General function framework | Context for function properties and representations; not a standalone claim that every subtopic is V1 scope |

These references establish curriculum relevance. They do not, by themselves, approve every test item, every prerequisite edge, or all possible quadratic-function problem types for V1.

## 5. Long-term coverage versus V1

- The junior-high and senior-high source inventory is a long-term curriculum baseline.
- The inventory is at unit/topic level; it is not an exhaustive atomic knowledge-point catalogue.
- Candidate knowledge modules are analyst interpretations, not official curriculum taxonomy or canonical graph nodes.
- Cross-stage links X-01–X-10 are continuity hypotheses, not approved prerequisite edges.
- Optional/starred content and senior-high course types must retain their original status.
- V1 implementation must remain within the approved quadratic-function boundary.

## 6. NORTHSTAR-001 evidence status

The current repository records:
- NORTHSTAR-001 extraction and correction pass complete.
- Human review by ktn (Senior Teacher), dated 2026-12-12, outcome “Approved with corrections”.
- D-01, D-02, D-03, D-04, D-05, D-06, D-08 and D-09 recorded as addressed in the post-review correction log.
- D-07 remains open in the current source register, extraction log and NORTHSTAR-001 task card: senior-high overlapping printed-page ranges have not been audited page-by-page against both complete PDFs.

**Owner-reported update requiring evidence reconciliation:** In the project conversation, the project owner stated that the planned reviews were completed. The current canonical GitHub artifacts still show D-07 as open. Do not silently overwrite the repository status. Attach the page-audit evidence or update the canonical records after the reviewer confirms the audit result.

NORTHSTAR-001 is closed for entry into NORTHSTAR-002 draft matrix work, with D-07 explicitly carried forward. This is not unconditional source/page verification.

## 7. NORTHSTAR-002 status and dependency

The current NORTHSTAR-002 task card is marked Planned and names these expected outputs:
- `curriculum/curriculum-coverage-matrix.md`
- `curriculum/domain-taxonomy-draft.md`
- `curriculum/coverage-gaps-and-ambiguities.md`

Those three deliverables were not found at their declared paths during this handoff preparation. The handoff therefore does not claim that the full long-term coverage matrix is complete or frozen.

PS-001's V1 boundary handoff can be used now. Full NORTHSTAR-002 matrix completion is not a prerequisite for quadratic-function V1 development, provided that the D-07 caveat and source traceability are preserved.

## 8. Product implementation constraints

1. Use the approved V1 quadratic-function boundary.
2. Reference source requirement IDs in curriculum-dependent capability/test specifications.
3. Do not infer exact grade placement where the standard only specifies a stage or course.
4. Do not turn candidate knowledge modules into canonical graph nodes without NORTHSTAR-003 review.
5. Do not turn continuity hypotheses into prerequisite edges without NORTHSTAR-004 review.
6. Do not expand the V1 scope to all junior-high/senior-high mathematics.
7. Keep student learning-effectiveness research separate from product correctness testing.

## 9. Open evidence / owner decisions

| ID | Item | Required action |
|---|---|---|
| H-01 | D-07 printed-page audit | Reconcile owner-reported completion with the current GitHub status; attach audit evidence or retain open status |
| H-02 | NORTHSTAR-002 deliverables | Confirm whether the declared matrix/taxonomy/gap files exist under other paths or remain unproduced |
| H-03 | V1 topic/problem-type boundary | Product owner confirms the precise supported quadratic-function problem types before release evaluation subset is frozen |

## 10. Handoff decision

**Usable now:** V1 quadratic-function scope and the source references JH-NA-08, SH-C-04, and SH-C-05 can guide MVP product development and test design.

**Not claimed complete:** full curriculum matrix, full atomic knowledge coverage, D-07 page audit, canonical knowledge graph, or controlled-release evaluation subset.

PS-001 remains **In progress** until H-01 is reconciled and the V1-relevant source/coverage handoff is accepted by the product owner. No full-curriculum expansion is authorized by this document.


## 11. Scope amendment — DR-006 (2026-12-12)

This handoff's quadratic-only boundary is superseded by DR-006. Northstar V1 targets Grade 10 students and covers junior-high prerequisite mathematics through Grade 10 mathematics. The registered junior-high and senior-high standards remain the source baseline, but Grade 10 mapping must be derived from the actual course structure in the senior-high standard. Do not infer semester placement or textbook sequence without source evidence.

Quadratic functions remain the existing technical validation module. The current requirement rows JH-NA-08, SH-C-04 and SH-C-05 are only a small subset and do not establish full V1 curriculum coverage. Candidate modules and cross-stage links remain hypotheses until reviewed. Foundation 001 must produce the expanded coverage inventory, knowledge-to-capability matrix, gaps, and prioritized module proposal. Until then, the expanded V1 scope is approved as direction but is not implemented or release-ready.

Authority: [DR-006](../../decisions/DR-006-v1-curriculum-capability-expansion.md).
