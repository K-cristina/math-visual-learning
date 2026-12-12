# Northstar Curriculum Coverage Gaps and Ambiguities

- Version: 0.2-draft
- Date: 2026-12-12
- Status: Open review register — not all items are resolved
- Task: NORTHSTAR-002
- Related: [Coverage Matrix](./curriculum-coverage-matrix.md), [Domain Taxonomy Draft](./domain-taxonomy-draft.md)

## 1. Purpose

Record what the current curriculum coverage matrix does and does not establish. This file prevents a topic-level index from being mistaken for a complete, verified curriculum model.

## 2. Open items

| Gap ID | Issue | Evidence / affected records | Impact | Current status | Required next action |
|---|---|---|---|---|---|
| CG-01 | D-07 completion state conflicts across source artifacts | Extraction log v0.4 reports D-07 completed with three range corrections; source register and v0.1 matrix still say open | Page-level evidence and governance status are not synchronized | **Open — reconciliation required** | Reconcile corrected page ranges, source register, extraction log, and matrix; preserve printed-page vs PDF-page distinction |
| CG-02 | Current extraction is at unit/topic level, not every numbered requirement, teaching prompt, example, or assessment indicator | NORTHSTAR-001 extraction log v0.4, limitations | Matrix is a coverage index, not an exhaustive requirement-by-requirement compliance map | Open | Decide whether the next audit needs numbered sub-requirement rows; expand only where needed for product coverage or assessment |
| CG-03 | Junior-high grade-level allocation is not available in the current source extraction | JH requirements are mapped to fourth stage, grades 7–9 | Cannot produce a reliable grade 7/8/9 sequence from this standard-only inventory | Explicitly unassigned | Keep stage-level mapping; add grade mapping only from a separately governed curriculum/textbook mapping source |
| CG-04 | Senior-high grade-level allocation is not established | SH requirements are mapped by compulsory/selective-compulsory/elective course; compulsory course is 8 credits / 144 suggested hours | Cannot infer Grade 10 placement from course structure or common textbook order | Explicitly unassigned | Keep course type as the primary classification; add local/textbook mappings separately |
| CG-05 | Elective A–E content is indexed by topic family only | SH-E-01 to SH-E-05 | Elective catalogues vary by school/provider and are not a universal mandatory curriculum | Partially indexed | Define whether Northstar will support school/provider-specific elective mappings in a later phase |
| CG-06 | Candidate modules have not been normalized into canonical mathematical entities | NORTHSTAR-001 typed candidates; NORTHSTAR-003 pending | No stable canonical IDs, complete definitions, scope, validity conditions, or deduplicated entity identity | Not started | Define graph entity schema and atomicity rules in NORTHSTAR-003 |
| CG-07 | Cross-stage continuity links are hypotheses, not reviewed mathematical relationships | X-01 to X-10 | Risk of treating curriculum continuity as a prerequisite/dependency edge | Open by design | Define relation semantics and evidence requirements in NORTHSTAR-004; review each proposed link |
| CG-08 | The exact V1 subset within quadratic-function curriculum requirements must be governed by V1 scope and its test/review set | JH-NA-08, SH-C-04, SH-C-05, SH-C-08 and relevant supporting rows | Curriculum inclusion does not prove implementation or mathematical approval | Open / scope-controlled | Reconcile V1 test-set coverage and acceptance criteria; do not broaden topic scope without a separate decision |
| CG-09 | The source-currency check is bounded to official Ministry and Institute notices/catalogues checked on 2026-12-12 | Source register v0.4 | Future or unindexed revisions may exist | Watch item | Re-check official catalogues before matrix freeze and when a relevant policy/standard notice appears |
| CG-10 | Curriculum outcomes and implementation guidance are not knowledge-point content | JH-AQ, SH-AQ, SH-IMP | Risk of inflating graph scope with outcomes, teaching advice, or mapping metadata | Separated in draft | Preserve separate outcome/implementation mapping layers in future schema |

## 3. Explicitly retained decisions and caveats

- D-07 has conflicting statuses: extraction log v0.4 says completed with three corrections; source register and older matrix say open. Treat as unresolved governance reconciliation, not as silently closed.
- No individual grade is assigned where the official standard/extraction only supports stage or course type.
- Senior-high elective A–E are not treated as universal compulsory requirements.
- Mathematical induction remains marked optional (*) in SH-SC-01.
- Simple three-variable linear systems remain marked optional (*) in JH-NA-04.
- Candidate knowledge modules remain analyst interpretations and do not become canonical graph nodes.
- X-01 to X-10 remain continuity hypotheses, not approved prerequisite edges.
- DR-006 supersedes the old quadratic-only V1 boundary. V1 targets Grade 10 and junior-high prerequisites through Grade 10; exact grade placement remains unassigned where standards do not specify it.
- A matrix row does not establish implementation, mathematical verification, teacher approval, or learner-use readiness.

## 4. Freeze blockers

The matrix must not be labeled frozen until:
1. D-07 page-level audit has been completed or an explicit owner decision accepts a documented residual limitation.
2. A mathematics reviewer has reviewed the topic groupings and course/optional classifications.
3. The coverage omissions and ambiguity register has been reviewed.
4. The V1 overlay has been reconciled with the current V1 scope and test set.

## 5. Review log

| Date | Reviewer | Outcome | Notes |
|---|---|---|---|
| 2026-12-12 | AI drafting pass | Draft created; not independently reviewed | Based on NORTHSTAR-001 v0.4 and DR-006 amendment. D-07 status discrepancy remains open. |

## 6. DR-006 amendment and additional gaps (2026-12-12)

| Gap ID | Issue | Evidence / affected records | Impact | Current status | Required next action |
|---|---|---|---|---|---|
| CG-11 | Grade 10-specific curriculum placement is not supported by national standards alone | JH standard gives grades 7–9 as one stage; SH standard organizes content by course type, not school grade | Grade 10 product scope cannot be equated to all senior-high compulsory content | Explicitly unassigned | Select an authoritative textbook edition or school teaching plan as a separate mapping source; do not infer semester order |
| CG-12 | DR-006 expands V1 beyond the old quadratic-only overlay, but old matrix rows still contain DR-004-era labels | `curriculum-coverage-matrix.md` v0.1 and DR-006 | Release coverage could be misread as quadratic-only or as all curriculum content | Amendment recorded in v0.2; teacher review pending | Maintain module-level V1 support status and link each supported module to tests and capability evidence |
| CG-13 | The first non-quadratic topic is not yet supported by a verified implementation/test slice | Current code audit; CAP-01–06 contracts | Recommendation cannot be treated as implemented support | Not implemented / not tested | Build one bounded function-concept vertical slice only after product-owner acceptance and task decomposition |

## 7. DR-006 interpretation

- Grade 10 is the initial learner cohort, not an official course allocation asserted by either standard.
- Junior-high content is a prerequisite inventory at grades 7–9 stage level.
- Senior-high compulsory content is a course-level inventory; Grade 10 mapping remains unknown.
- Selective-compulsory and elective content is not assumed to be universal Grade 10 scope.
- Quadratic functions are retained as a technical validation module, not the entire V1 curriculum.
- The first non-quadratic vertical slice recommendation is function concept and representation; its Grade 10 timing requires separate curriculum/textbook mapping review.
