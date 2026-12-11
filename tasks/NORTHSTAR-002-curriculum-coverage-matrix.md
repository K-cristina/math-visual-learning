# NORTHSTAR-002 — Junior-High and Senior-High Curriculum Coverage Matrix

- Task ID: NORTHSTAR-002
- Status: Planned
- Priority: P0
- Owner: Project owner / AI work partner
- Depends on: NORTHSTAR-001
- Related decision: DR-005

## Objective

Translate verified national curriculum requirements into a traceable junior-high and senior-high coverage matrix. Establish the long-term product coverage inventory while keeping curriculum requirements separate from canonical mathematical knowledge points and V1 delivery scope.

## Inputs

- Approved DR-005.
- NORTHSTAR-001 source register and extraction log.
- Official curriculum standards and verified requirement references.

## Scope

1. Organize requirements by stage, domain, content area, and course/module where explicitly supported.
2. Identify candidate knowledge-point groupings without assuming each curriculum bullet equals one atomic knowledge point.
3. Record stage/grade/module placement only where supported by official sources.
4. Identify junior-to-senior continuity and possible prerequisite candidates, marking them as hypotheses until reviewed.
5. Track coverage completeness and source traceability.
6. Separate national requirements from regional and textbook-specific sequencing.

## Deliverables

- `curriculum/curriculum-coverage-matrix.md`
- `curriculum/domain-taxonomy-draft.md`
- `curriculum/coverage-gaps-and-ambiguities.md`

## Acceptance criteria

- [ ] Every matrix row links to a verified source requirement.
- [ ] Junior-high and senior-high requirements remain distinguishable.
- [ ] Candidate knowledge points are marked as interpretations, not official wording.
- [ ] Coverage gaps and uncertain mappings are explicit.
- [ ] No textbook edition defines the canonical taxonomy.
- [ ] Long-term coverage is not confused with V1 support.
- [ ] A mathematics reviewer can audit the mapping.
