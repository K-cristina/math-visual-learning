# Northstar Curriculum Coverage Gaps and Ambiguities

- Version: 0.1-draft
- Date: 2026-12-12
- Status: Open review register — not all items are resolved
- Task: NORTHSTAR-002
- Related: [Coverage Matrix](./curriculum-coverage-matrix.md), [Domain Taxonomy Draft](./domain-taxonomy-draft.md)

## 1. Purpose

Record what the current curriculum coverage matrix does and does not establish. This file prevents a topic-level index from being mistaken for a complete, verified curriculum model.

## 2. Open items

| Gap ID | Issue | Evidence / affected records | Impact | Current status | Required next action |
|---|---|---|---|---|---|
| CG-01 | Senior-high printed-page ranges overlap and have not been audited page-by-page against the complete PDFs | NORTHSTAR-001 D-07; SH-C-05/06/07; SH-SC-03/04/06/07 | Page-level traceability is not yet reliable at individual bullet granularity | **Open — D-07 remains pending verification** | Compare each affected section and numbered requirement with the complete official PDF; record printed page and PDF viewer page separately if useful |
| CG-02 | Current extraction is at unit/topic level, not every numbered requirement, teaching prompt, example, or assessment indicator | NORTHSTAR-001 extraction log v0.4, limitations | Matrix is a coverage index, not an exhaustive requirement-by-requirement compliance map | Open | Decide whether the next audit needs numbered sub-requirement rows; expand only where needed for product coverage or assessment |
| CG-03 | Junior-high grade-level allocation is not available in the current source extraction | JH requirements are mapped to fourth stage, grades 7–9 | Cannot produce a reliable grade 7/8/9 sequence from this standard-only inventory | Explicitly unassigned | Keep stage-level mapping; add grade mapping only from a separately governed curriculum/textbook mapping source |
| CG-04 | Senior-high grade-level allocation is not established | SH requirements are mapped by compulsory/selective-compulsory/elective course | Cannot infer grade placement from course structure or common textbook order | Explicitly unassigned | Keep course type as the primary classification; add local/textbook mappings separately |
| CG-05 | Elective A–E content is indexed by topic family only | SH-E-01 to SH-E-05 | Elective catalogues vary by school/provider and are not a universal mandatory curriculum | Partially indexed | Define whether Northstar will support school/provider-specific elective mappings in a later phase |
| CG-06 | Candidate modules have not been normalized into canonical mathematical entities | NORTHSTAR-001 typed candidates; NORTHSTAR-003 pending | No stable canonical IDs, complete definitions, scope, validity conditions, or deduplicated entity identity | Not started | Define graph entity schema and atomicity rules in NORTHSTAR-003 |
| CG-07 | Cross-stage continuity links are hypotheses, not reviewed mathematical relationships | X-01 to X-10 | Risk of treating curriculum continuity as a prerequisite/dependency edge | Open by design | Define relation semantics and evidence requirements in NORTHSTAR-004; review each proposed link |
| CG-08 | The exact V1 subset within quadratic-function curriculum requirements must be governed by V1 scope and its test/review set | JH-NA-08, SH-C-04, SH-C-05, SH-C-08 and relevant supporting rows | Curriculum inclusion does not prove implementation or mathematical approval | Open / scope-controlled | Reconcile V1 test-set coverage and acceptance criteria; do not broaden topic scope without a separate decision |
| CG-09 | The source-currency check is bounded to official Ministry and Institute notices/catalogues checked on 2026-12-12 | Source register v0.4 | Future or unindexed revisions may exist | Watch item | Re-check official catalogues before matrix freeze and when a relevant policy/standard notice appears |
| CG-10 | Curriculum outcomes and implementation guidance are not knowledge-point content | JH-AQ, SH-AQ, SH-IMP | Risk of inflating graph scope with outcomes, teaching advice, or mapping metadata | Separated in draft | Preserve separate outcome/implementation mapping layers in future schema |

## 3. Explicitly retained decisions and caveats

- D-07 is not resolved by this matrix. It remains Open / Pending verification.
- No individual grade is assigned where the official standard/extraction only supports stage or course type.
- Senior-high elective A–E are not treated as universal compulsory requirements.
- Mathematical induction remains marked optional (*) in SH-SC-01.
- Simple three-variable linear systems remain marked optional (*) in JH-NA-04.
- Candidate knowledge modules remain analyst interpretations and do not become canonical graph nodes.
- X-01 to X-10 remain continuity hypotheses, not approved prerequisite edges.
- Long-term curriculum coverage does not expand the V1 quadratic-function boundary.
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
| 2026-12-12 | AI drafting pass | Draft created; not independently reviewed | Based on NORTHSTAR-001 v0.4 and current DR-004/DR-005. D-07 remains open. |
