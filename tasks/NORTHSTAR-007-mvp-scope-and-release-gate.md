# NORTHSTAR-007 — MVP Scope and Release Gate

- Task ID: NORTHSTAR-007
- Status: Planned
- Priority: P1
- Owner: Project owner
- Depends on: NORTHSTAR-001 through NORTHSTAR-006
- Related decisions: DR-004, DR-005

## Objective

Produce a bounded, evidence-based MVP proposal that separates long-term junior-high/senior-high coverage from the capabilities and content approved for a specific release.

## Inputs

- DR-004 and DR-005.
- Current `product/northstar-v1-scope.md`.
- Curriculum coverage matrix.
- Knowledge graph schema and representative module reviews.
- Mathematical capability specifications.
- Reviewed evaluation examples and known defects.

## Scope

1. Define the primary learner scenario and release value proposition.
2. Preserve the current quadratic-function V1 boundary unless a separate approved decision changes it.
3. Define supported problem types, input assumptions, and output behavior.
4. Define capability dependencies and implementation sequence.
5. Define correctness, applicability, teacher-review, and release gates.
6. List explicit non-goals and deferred capabilities.
7. Estimate scope and identify unresolved human decisions.

## Deliverables

- `product/mvp-scope.md`
- `product/release-acceptance-criteria.md`
- MVP risk and dependency register.
- A decision request for any proposed expansion beyond the existing quadratic-function V1 boundary.

## Acceptance criteria

- [ ] Long-term curriculum coverage and release scope are separate.
- [ ] The current quadratic-function V1 boundary is preserved unless explicitly changed.
- [ ] Every MVP requirement has acceptance evidence.
- [ ] Mathematical correctness and review gates are explicit.
- [ ] Dependencies, risks, and non-goals are documented.
- [ ] Scope is implementable by a bounded team and can be tested.
- [ ] Project-owner approval is recorded before implementation expands.
