# NORTHSTAR-006 — Mathematical Capability and Engine Specifications

- Task ID: NORTHSTAR-006
- Status: Planned
- Priority: P1
- Owner: Project owner / AI work partner
- Depends on: NORTHSTAR-003; preliminary NORTHSTAR-005 findings
- Related decisions: DR-004, DR-005

## Objective

Define the responsibilities, interfaces, inputs, outputs, and failure modes of the mathematical capabilities required by Northstar, while preserving the one-way explanation workflow in DR-004.

## Candidate capability boundaries

1. Knowledge Engine — retrieve canonical knowledge and curriculum context.
2. Structure Analysis Engine — identify mathematical objects, givens, goals, constraints, and structure.
3. Reasoning Engine — propose and organize valid solution strategies and steps.
4. Verification Engine — check calculations, symbolic transformations, domains, signs, equality cases, and constraints.
5. Visualization Engine — produce mathematically consistent diagrams, graphs, or dynamic scene descriptions.
6. Explanation layer — compose the verified result into a learner-facing structured explanation.

## Scope

- Define contracts and typed data exchanged between capabilities.
- Separate LLM-supported interpretation/planning from deterministic verification.
- Define confidence, uncertainty, abstention, and error propagation.
- Define traceability from problem input to explanation output.
- Define how visual outputs are checked against symbolic mathematics.
- Avoid student profiling, adaptive tutoring, and mandatory feedback loops.

## Deliverables

- `specifications/math-reasoning-specification.md`
- `specifications/math-verification-specification.md`
- `specifications/visualization-specification.md`
- `technical/capability-boundaries.md`
- Interface examples and failure-mode catalogue.

## Acceptance criteria

- [ ] Every capability has a bounded responsibility.
- [ ] Inputs and outputs are structured and testable.
- [ ] Failure and uncertainty states are explicit.
- [ ] Mathematical correctness does not rely only on LLM self-review.
- [ ] Visual and symbolic outputs can be cross-checked.
- [ ] Contracts support DR-004's one-way learner experience.
- [ ] No unapproved student analytics or personalization scope is introduced.
