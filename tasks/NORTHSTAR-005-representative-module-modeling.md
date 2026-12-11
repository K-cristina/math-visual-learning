# NORTHSTAR-005 — Representative Cross-Domain Module Modeling

- Task ID: NORTHSTAR-005
- Status: Planned
- Priority: P1
- Owner: Project owner / AI work partner
- Depends on: NORTHSTAR-003 and NORTHSTAR-004
- Related decision: DR-005
- Scope note: These modules validate the model; they are not automatically V1 release scope.

## Objective

Test whether one canonical knowledge model can represent substantially different mathematical domains without creating a separate schema for each topic.

## Candidate modules

1. Quadratic functions — reuse current project assets; algebra, graph, parameter, and function relationships.
2. Plane geometry — definitions, theorems, conditions, constructions, and proof dependencies.
3. Trigonometric functions — unit circle, periodicity, graph, parameters, and representations.
4. Sequences — recursive definitions, general terms, sums, and algebraic relationships.
5. Analytic geometry — equations, loci, geometric constraints, and coordinate representations.

## Scope

For each module:
- identify a bounded set of candidate knowledge points;
- map relevant curriculum requirements;
- model core properties and conditions;
- add prerequisite and cross-topic relations;
- model representative problem structures and strategies;
- identify symbolic and visual representations;
- provide at least three representative problem examples;
- record mathematical review and unresolved issues.

## Deliverables

- `knowledge/modules/<module-id>/`
- `evaluations/<module>/module-model-review.md`
- Cross-domain schema fit report.

## Acceptance criteria

- [ ] All five candidate modules can be represented using the same schema.
- [ ] Schema gaps and domain-specific extensions are documented.
- [ ] Each module has source-traceable curriculum mappings.
- [ ] Each module includes reviewed mathematical examples.
- [ ] Visualizations are selected by mathematical purpose, not forced.
- [ ] Cross-domain fit is assessed by evidence, not by schema flexibility claims.
- [ ] The report clearly distinguishes validation modules from V1 scope.
