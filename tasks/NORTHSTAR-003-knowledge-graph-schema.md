# NORTHSTAR-003 — Canonical Mathematical Knowledge Graph Schema

- Task ID: NORTHSTAR-003
- Status: Planned
- Priority: P0
- Owner: Project owner / AI work partner
- Depends on: NORTHSTAR-001; initial NORTHSTAR-002 taxonomy
- Related decision: DR-005

## Objective

Define a textbook-independent canonical data model for mathematical knowledge that can support curriculum mapping, prerequisite reasoning, problem analysis, explanation generation, and selective visualization.

## Inputs

- DR-005.
- Verified curriculum source register.
- Initial curriculum domain taxonomy.
- Representative existing quadratic-function assets.

## Scope

1. Define entity types: domain, module, knowledge point, definition/property/theorem, representation, problem structure, strategy, curriculum requirement, textbook item, and review evidence.
2. Define stable ID rules, naming, aliases, versioning, and deprecation.
3. Define required, optional, and type-specific metadata.
4. Define typed relationship references and cardinality rules.
5. Define provenance, review status, and evidence references.
6. Provide machine-readable examples and validation rules.
7. Demonstrate that textbook mappings do not change canonical IDs.

## Deliverables

- `knowledge/knowledge-graph-schema.md`
- `knowledge/entity-types.md`
- `knowledge/schema-examples/`
- `specifications/knowledge-graph-specification.md`

## Acceptance criteria

- [ ] Entity types are unambiguous and not conflated.
- [ ] Knowledge points have stable canonical IDs.
- [ ] Curriculum and textbook mappings are separate entities/layers.
- [ ] Required versus optional fields are defined.
- [ ] Relationship types are typed and documented.
- [ ] Provenance and review status are represented.
- [ ] Examples can represent at least two distinct mathematical domains.
- [ ] Schema validation rules catch missing IDs and invalid references.
- [ ] No implementation technology is mandated without a separate architecture decision.
