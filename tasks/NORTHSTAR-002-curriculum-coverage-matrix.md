# NORTHSTAR-002 — Junior-High and Senior-High Curriculum Coverage Matrix

- Task ID: NORTHSTAR-002
- Status: In Progress — draft artifacts created; mathematics review and D-07 audit remain open
- Priority: P0
- Owner: Project owner / AI work partner
- Depends on: NORTHSTAR-001 (closed for draft progression with D-07 caveat retained)
- Related decision: DR-005
- Working branch: northstar-002/curriculum-coverage-matrix

## Objective

Translate the NORTHSTAR-001 source-traceable junior-high and senior-high curriculum requirement inventory into a structured, auditable coverage matrix. Establish the long-term product coverage inventory while keeping curriculum requirements separate from canonical mathematical knowledge points and V1 delivery scope.

## Inputs

- Approved DR-005.
- DR-004 and current V1 Scope v0.2.
- NORTHSTAR-001 source register v0.4.
- NORTHSTAR-001 extraction log v0.4.
- NORTHSTAR-001 teacher review and post-review correction log.
- Official curriculum standards and source references.

## Scope

1. Organize requirements by stage, domain, content area, and course/module where explicitly supported.
2. Identify candidate knowledge-module groupings without assuming each curriculum bullet equals one atomic knowledge point.
3. Record stage/grade/module placement only where supported by official sources.
4. Preserve compulsory, selective-compulsory, elective A–E, and optional (*) status.
5. Identify junior-to-senior continuity and possible prerequisite candidates as hypotheses until relation semantics are approved.
6. Track coverage completeness, source traceability, and unresolved ambiguity.
7. Separate national requirements from regional and textbook-specific sequencing.
8. Keep long-term curriculum coverage separate from V1 quadratic-function delivery scope.

## Constraints and non-goals

- The matrix is not the canonical knowledge graph.
- Candidate modules are provisional analyst interpretations; do not assign canonical IDs.
- Do not create or approve prerequisite/dependency edges in this task.
- Do not infer grade-by-grade placement from textbook sequence.
- Do not treat elective A–E as universal compulsory curriculum.
- D-07 remains Open / Pending verification until the affected senior-high page ranges are audited.
- DR-005 does not expand V1. The V1 topic boundary remains quadratic functions under the current scope document.
- Do not implement product code in NORTHSTAR-002.

## Acceptance criteria

- [ ] Every matrix row links to a source requirement ID and registered official source.
- [ ] Junior-high and senior-high requirements remain distinguishable.
- [ ] Candidate modules are marked as interpretations, not official wording or canonical nodes.
- [ ] Compulsory, selective-compulsory, elective, and optional status are preserved.
- [ ] Grade/stage placement is limited to what the official sources support.
- [ ] Coverage gaps and uncertain mappings are explicit.
- [ ] D-07 is explicitly Open / Pending verification.
- [ ] Long-term coverage is not confused with V1 support.
- [ ] Cross-stage links remain hypotheses pending NORTHSTAR-004.
- [ ] A mathematics reviewer can audit the mapping.

## Current outputs and status

- [x] Draft coverage matrix created: curriculum/curriculum-coverage-matrix.md.
- [x] Draft domain taxonomy created: curriculum/domain-taxonomy-draft.md.
- [x] Draft gaps/ambiguities register created: curriculum/coverage-gaps-and-ambiguities.md.
- [ ] Internal consistency review completed.
- [ ] D-07 printed-page audit completed.
- [ ] Mathematics teacher review completed.
- [ ] Owner acceptance / matrix freeze decision recorded.

## Exit decision

NORTHSTAR-002 is not complete until acceptance criteria are reviewed with evidence. Draft artifacts may be used as inputs for review and schema design only with their draft status and unresolved caveats preserved.
