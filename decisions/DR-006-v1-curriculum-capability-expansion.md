# DR-006: Expand Northstar V1 curriculum and capability scope

- **Status:** Approved by project owner
- **Date:** 2026-12-12
- **Supersedes:** The quadratic-functions-only V1 topic boundary in DR-004 / V1 Scope v0.2
- **Preserves:** The one-way mathematical explanation experience and the non-goals in DR-004 unless explicitly amended below
- **Related:** DR-003, DR-004, DR-005; PS-001, PS-002, PS-003, PS-005

## Decision

Northstar V1 will serve **Grade 10 (高一) students** and cover the mathematics knowledge required from **junior high through the Grade 10 curriculum**.

Quadratic functions are retained as an existing technical validation module and regression domain. They are no longer the sole or defining topic boundary of V1.

## Product implications

1. The primary user cohort for the first release is Grade 10 students.
2. The supported curriculum boundary includes junior-high prerequisite knowledge and Grade 10 mathematics learning content. The exact Grade 10 curriculum mapping must be source-traceable and must preserve course/optional status.
3. V1 capabilities must operate as a coherent teaching experience across the declared supported scope: problem input and interpretation, mathematical structure analysis, strategy selection, explanation generation, selective visual representation, and mathematical validation.
4. Coverage is not defined by the number of knowledge nodes entered into a graph. A knowledge area is V1-supported only when representative learner problems can pass the full capability and quality gates.
5. The product remains a one-way explanation experience. This decision does not approve student profiles, mastery tracking, adaptive learning paths, required answer submission, or multi-turn tutoring.
6. Existing quadratic-function code is reused, tested and generalized where justified. It must not be treated as evidence that other topics are already supported.

## Required foundation work

- Build a traceable junior-high-to-Grade-10 curriculum coverage inventory.
- Separate curriculum requirements, canonical mathematical knowledge, prerequisite relationships, textbook mappings, and teaching sequence.
- Build a knowledge-to-capability coverage matrix.
- Identify the gap between required capabilities and current code.
- Create a representative problem evaluation set across the proposed V1 coverage, with mathematical and teaching-quality review.
- Prioritize implementation from high-frequency Grade 10 learning problems and prerequisite bottlenecks, rather than completing the graph for its own sake.

## Acceptance and release principle

A topic/module may be declared supported only when:
- its curriculum boundary and prerequisite assumptions are traceable;
- representative problem types are declared;
- all six relevant capability contracts have defined behavior, including unsupported/ambiguous cases;
- representative test items pass mathematical correctness and teaching-quality review;
- any visual output is consistent with the symbolic reasoning;
- implementation and regression evidence exists.

A curriculum node or graph edge alone is not proof of product support. The complete V1 scope and controlled-release gate must be updated after Foundation 001.

## Migration and governance

- DR-006 supersedes only the quadratic-functions-only V1 topic boundary. It does not erase the historical record of DR-004.
- Update `product/northstar-v1-scope.md`, README, PS-001, PS-002, PS-003, PS-005 and dependent implementation tasks.
- Preserve the current quadratic-function prototype as a validation module.
- Do not claim the expanded scope is implemented or release-ready until evidence meets the criteria above.
