# DR-001 — Initial Product Direction

- Date: 2026-12-11
- Status: Provisional decision for discovery
- Decision owner: Project owner
- Related documents:
  - `research/learning-difficulty-model-v0.2.md`
  - `product/product-definition-v0.1.md`

## Context

The project began with an observation that some students can follow explanations and worked examples but cannot independently solve new problems. The project is exploring number–shape integration and dynamic graphs as a possible intervention.

The project has not yet validated the cause of this learning difficulty or the effectiveness of dynamic graph interaction.

## Decision

For the first discovery cycle:

1. Primary intended outcome: **independent transfer**.
2. Candidate learning method: **dynamic graph exploration**.
3. Initial mathematical scope: **functions and graphs**.
4. First test unit: **parameter changes in quadratic functions**, using vertex form `y = a(x - h)^2 + k`.
5. Product stage: research and prototype validation; full MVP is not yet approved.

## Rationale

The selected quadratic-function unit offers explicit relationships between parameters and visible graph changes. It can support observation, prediction, explanation, and controlled variation in problem conditions within a bounded topic.

The selection is a practical experiment choice, not evidence that functions are the most difficult topic or that this method is best for every student.

## Consequences

- Research should diagnose multiple co-occurring learning difficulties rather than force each student into one category.
- Transfer failure must be treated as an outcome requiring causal diagnosis, not as a standalone diagnosis.
- The primary outcome must be measured without graph assistance.
- Build a reviewed task set before implementing a broad content-generation system.
- Defer a full AI tutor, adaptive learning, and curriculum-wide coverage.
- Do not use unverified percentage ranges as prevalence estimates or success thresholds.

## Revisit conditions

Revisit this decision if student observations show that:
- the dominant bottleneck is not mathematical relationship or representation understanding;
- dynamic graph interaction does not improve explanation or prediction;
- gains do not extend to unsupported problem solving;
- the quadratic-function unit is not appropriate for the recruited students.
