# Foundation 001 — V1 curriculum and capability gap audit v0.1

- **Status:** First-pass repository audit; not a complete curriculum coverage audit
- **Date:** 2026-12-12
- **Authority:** DR-006
- **Target user:** Grade 10 students
- **V1 curriculum boundary:** Junior-high prerequisite mathematics through Grade 10 mathematics
- **Quadratic functions:** Existing technical validation module; not the sole V1 scope

## 1. Objective

Establish the evidence-backed baseline for expanding Northstar from a quadratic-function prototype to a Grade 10-focused mathematics explanation product. This audit compares the approved product direction with inspected curriculum assets, capability contracts, and current implementation. It does not claim that the full curriculum inventory or graph has been completed.

## 2. Decision baseline

DR-006 is approved. It supersedes the quadratic-functions-only V1 topic boundary while preserving the one-way explanation experience and existing exclusions: no required student answer submission, multi-turn tutoring, student profiles, mastery tracking, or adaptive learning paths.

A topic is not considered product-supported merely because it appears in a curriculum inventory or graph. Support requires a representative problem to pass input fidelity, structure analysis, strategy, explanation, optional representation, and mathematical validation gates.

## 3. Assets inspected

| Asset | Observed state | Audit implication |
|---|---|---|
| `curriculum/sources/curriculum-source-register.md` | Junior-high 2022 standard and senior-high 2017/2020-revised standard registered; currency check bounded to 2026-12-12 | Reuse sources; verify Grade 10 course placement before mapping individual topics |
| `curriculum/requirements-extraction-log.md` | Unit/topic-level extraction; candidate modules and cross-stage links remain interpretations/hypotheses | Not an atomic knowledge catalogue or approved dependency graph |
| `evaluations/quadratic-function-test-set-v0.2-zh.md` | 15 blueprints with A/B variants; draft pending teacher review and student pilot | Reuse as a quadratic validation suite, not as V1-wide coverage |
| `product/northstar-v1-scope.md` | Previously quadratic-only; now amended by DR-006 | Full scope needs a new controlled-release boundary and evaluation set |
| `product-support/contracts/core-capability-contracts-v0.1.md` | Six API-agnostic capability contracts, originally quadratic-only | Generalize scope and traceability across the expanded V1 curriculum |
| `product-support/quality/mvp-math-quality-rubric-v0.1.md` | Separate input, correctness, applicability/teaching, and visual-symbolic gates; quadratic-only scope | Extend representative item coverage while preserving the quality gates |
| `src/App.tsx` | UI hard-codes quadratic problem wording and `declared_topic: "quadratic-functions"`; renders quadratic-specific outputs | Current UI is a quadratic validation experience |
| `src/contracts.ts` | `QuadraticTarget`, `QuadraticReasoningData`; submission is text-only | Data contracts are topic-specific and do not yet model general math objects/representations |
| `src/quadratic.ts` | Parses and analyzes explicit quadratic polynomials; computes properties and graph geometry | Reusable quadratic engine, not a general math engine |
| `server/intake.ts` | Extracts explicit `y=` / `f(x)=` polynomial expressions; rejects many other topics/problem forms | Intake is not yet a curriculum-general problem interpreter |
| `server/reasoner.ts` | `DeterministicQuadraticProvider` routes through quadratic analysis and explanation | No evidence of non-quadratic reasoning support |
| `server/explanation.ts` | Target-specific quadratic explanation builders | Explanation generation is currently tied to quadratic concepts |
| `package.json` | React/Vite/TypeScript/Vitest; no OCR, image processing, model provider, or broader symbolic engine dependency | Do not infer image input or general math capabilities from the written contracts |

## 4. Current capability baseline

| Capability | Current evidence | Status against DR-006 |
|---|---|---|
| CAP-01 Input and interpretation | Text-only explicit quadratic expression extraction; source spans; typed statuses | Partial; does not cover broad Grade 10 problem forms or image input |
| CAP-02 Structure analysis | Quadratic coefficient/vertex/discriminant structure | Implemented only for quadratic validation domain |
| CAP-03 Strategy selection | Target-specific quadratic strategy selection | Implemented only for quadratic validation domain |
| CAP-04 Explanation generation | Structured quadratic explanation, target answers, reasoning steps | Implemented only for quadratic validation domain |
| CAP-05 Formula/visual representation | Quadratic formulas and SVG graph | Implemented only for quadratic validation domain |
| CAP-06 Mathematical validation | Deterministic calculations and test suite; rubric defines broader review | Partial; no evidence of a general validation pipeline or teacher review across expanded scope |

## 5. Verified gaps

### G-01 — Curriculum atomization and Grade 10 boundary

The existing extraction is at unit/topic level and explicitly says candidate modules and cross-stage links require review. The Grade 10-specific mapping must be established from the senior-high standard's compulsory course structure without inventing a semester or textbook sequence.

### G-02 — Canonical knowledge model and relationship semantics

No inspected evidence establishes a complete atomic knowledge graph, approved prerequisite edges, or a stable relation schema consumed by the current code. Curriculum requirement, canonical knowledge, prerequisite, textbook mapping, and teaching sequence must remain separate layers.

### G-03 — Knowledge-to-capability traceability

No complete matrix currently connects each Grade 10 learning requirement and prerequisite to representative problem types, CAP-01–CAP-06, implementation modules, and acceptance tests.

### G-04 — General problem input and interpretation

Current code requires a single explicit quadratic expression in text. It does not establish support for general equations, geometry, functions beyond quadratics, data/statistics, or image input. These are not small extensions to the current regex parser.

### G-05 — Topic-independent reasoning contracts

Current public types and engine modules are quadratic-specific. The six capability contracts are API-agnostic but their examples, topic boundary, and acceptance scenario remain quadratic-specific. A topic-neutral envelope with typed topic modules is required before expanding implementation.

### G-06 — Representative evaluation coverage

The existing 30 candidates represent only quadratic functions and remain draft. A new representative V1 problem set is required across the declared Grade 10 scope and prerequisite bottlenecks. Student learning research must remain separate from product correctness evaluation.

### G-07 — Review and release policy

The existing rubric provides useful quality dimensions, but the expanded V1 requires an explicit policy for which outputs can be shown as draft, which require human review, and which may be treated as approved examples. No broad teacher review or release approval is evidenced.

### G-08 — Image input and non-functional decisions

The V1 scope includes image input, but current implementation and package dependencies inspected do not demonstrate OCR/image interpretation. Image quality thresholds, review policy, presentation surface and latency/cost targets remain unresolved product/technical decisions.

## 6. Recommended capability architecture

Keep the six capabilities stable at the product-contract level, but separate shared orchestration from topic-specific mathematical modules:

1. Shared intake: text/image payload, source preservation, ambiguity, provenance.
2. Problem interpretation: identify mathematical objects, givens, targets, constraints and candidate topic.
3. Topic router: route only to a declared, tested topic module; otherwise return unsupported/clarification.
4. Topic module: define its own structures, valid strategies, derivations and representations.
5. Shared explanation envelope: render structured reasoning without assuming every topic has a graph.
6. Validation layer: topic-specific mathematical checks plus shared fidelity, teaching and representation gates.

Quadratic functions should be the first completed topic module and regression baseline. Do not generalize the current parser into a universal parser by adding unbounded regular expressions.

## 7. Priority recommendation

| Priority | Work | Why |
|---|---|---|
| P0 | Freeze Grade 10 curriculum coverage inventory and prerequisite assumptions | Defines what V1 is expected to cover |
| P0 | Build curriculum requirement → knowledge concept → problem type → capability → test matrix | Makes coverage measurable |
| P0 | Define topic-neutral contracts and topic-module boundary | Prevents quadratic-specific types from becoming the system-wide API |
| P0 | Audit Grade 10 student problem types and rank by frequency/learning importance | Determines product implementation sequence |
| P1 | Build reviewed representative evaluation set across prioritized modules | Makes capability claims testable |
| P1 | Select first non-quadratic vertical slice based on matrix gaps and user value | Tests whether the architecture generalizes |
| P2 | Expand knowledge graph and textbook mappings only as required by validated slices | Avoids graph completion becoming a substitute for product progress |

## 8. Acceptance criteria for Foundation 001

Foundation 001 is not complete until:
- [ ] Junior-high prerequisite and Grade 10 curriculum requirements are inventoried with source references and course/optional status.
- [ ] Grade 10 scope is mapped without inventing semester/textbook sequence.
- [ ] Atomic knowledge candidates are separated from official curriculum requirements.
- [ ] Prerequisite edges have explicit semantics and review status.
- [ ] A knowledge-to-capability-to-problem-to-test matrix exists.
- [ ] Current implementation gaps are mapped to the matrix.
- [ ] Candidate V1 modules are prioritized by Grade 10 learner problems and prerequisite bottlenecks.
- [ ] At least one first non-quadratic vertical slice is selected with measurable acceptance criteria.
- [ ] Product owner approves the revised scope and implementation sequence.

## 9. Limitations

This is a repository-level first-pass audit based on the files listed above. It does not independently re-verify every curriculum PDF page, inspect all repository files, run the application or tests, conduct teacher/student research, or establish that a capability works at runtime. No implementation change or test pass is claimed.

## 10. Next task

Proceed to Foundation 001-A: produce the source-traceable junior-high prerequisite and Grade 10 coverage matrix, then map the candidate knowledge areas to the six capability contracts and current code. Keep this as a bounded design/research task; do not start broad feature implementation until the first non-quadratic vertical slice is selected.
