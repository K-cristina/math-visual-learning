# NORTHSTAR-004 — Prerequisite and Mathematical Relationship Model

- Task ID: NORTHSTAR-004
- Status: Planned
- Priority: P0
- Owner: Project owner / AI work partner
- Depends on: NORTHSTAR-003
- Related decision: DR-005

## Objective

Define mathematically meaningful, reviewable relationships between knowledge entities, especially prerequisite dependencies and cross-topic connections.

## Inputs

- DR-005.
- Approved knowledge graph schema.
- Curriculum coverage matrix.
- Mathematics-teacher review input.

## Scope

Define relationship semantics and validation for at least:

- prerequisite_of
- contains
- generalizes
- specializes
- equivalent_to
- transforms_to
- represented_by
- used_in
- contrasts_with
- related_to

For each relation, define direction, inverse behavior, conditions, evidence, review state, and whether it is a mathematical relation or a curriculum/teaching-sequence relation.

## Deliverables

- `knowledge/relation-types.md`
- `knowledge/prerequisite-model.md`
- `knowledge/relation-validation-rules.md`
- Reviewed relation examples across junior-high and senior-high content.

## Acceptance criteria

- [ ] Mathematical dependency is distinct from textbook/teaching order.
- [ ] Each relation has explicit semantics and direction.
- [ ] Conditional relationships can represent applicable conditions.
- [ ] Cycles and invalid references can be detected where prohibited.
- [ ] Every critical prerequisite edge has a source or reviewer rationale.
- [ ] Cross-stage relationships are represented without collapsing stage mappings.
- [ ] Uncertain relationships remain hypotheses until reviewed.
