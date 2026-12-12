# Product Support Workstreams v1.0

- **Status:** Proposed operating baseline
- **Version:** 1.0
- **Date:** 2026-12-12
- **Project:** Northstar — Math Visual Learning
- **Management location:** `product-support/` and dedicated GitHub Issues
- **Product scope authority:** DR-004 and `product/northstar-v1-scope.md`

## 1. Mission

The third layer exists to make Northstar's core product capabilities faster to build, easier to verify, and safer to iterate.

It is not a separate research program whose completion gates product development. It supplies the minimum curriculum, knowledge, quality, workflow, and interface support required by the current product scope.

**V1 boundary (DR-006):** Grade 10 students; junior-high prerequisite mathematics through Grade 10 curriculum. Quadratic functions remain a technical validation module, not the sole V1 topic. This does not imply full senior-high curriculum coverage.

## 2. Management model

The third layer is independently managed through this directory and the five dedicated GitHub Issues below. Canonical source artifacts remain in their existing locations; this directory is the workstream control plane, not a duplicate document repository.

| ID | Workstream | GitHub task | Owner role | Priority | Mode |
|---|---|---|---|---|---|
| PS-001 | Curriculum boundary and source/coverage handoff | [Issue #4](https://github.com/K-cristina/math-visual-learning/issues/4) | Product / Curriculum Lead | P0 | Close out existing work |
| PS-002 | MVP mathematics test set and review rubric | [Issue #5](https://github.com/K-cristina/math-visual-learning/issues/5) | Math Quality Lead | P0 | Parallel with development |
| PS-003 | Bounded MVP knowledge-graph support | [Issue #6](https://github.com/K-cristina/math-visual-learning/issues/6) | Knowledge Architecture Lead | P1 | Limited, non-blocking |
| PS-004 | AI Work System validation | [Issue #7](https://github.com/K-cristina/math-visual-learning/issues/7) | AI Work System Maintainer | P1 | Continuous, evidence-led |
| PS-005 | Core capability contracts and handoff | [Issue #8](https://github.com/K-cristina/math-visual-learning/issues/8) | Product / Technical Lead | P0 | Parallel with development |

Owner roles are accountable roles, not claims that a specific person has been assigned. Assign named GitHub users only after the project owner confirms the actual human/agent responsibility.

## 3. Workstream cards

### PS-001 — Curriculum boundary and source/coverage handoff

- **Objective:** Close the curriculum work required for the V1 boundary without expanding scope.
- **Inputs:** DR-003/004/005; `product/northstar-v1-scope.md`; NORTHSTAR-001 source baseline; NORTHSTAR-002 coverage matrix.
- **Outputs:** V1 curriculum handoff, source traceability status, unresolved gap list.
- **Dependencies:** Existing NORTHSTAR-001 and NORTHSTAR-002 work. Do not create duplicate tasks or copy canonical matrices.
- **Acceptance:** Grade 10 target and junior-high-to-Grade-10 scope are source-traceable; required coverage is separated from later senior-high content; unresolved mappings are explicit; scope claims are not confused with implemented support.
- **Current status:** Planned closeout. Existing artifacts must be inspected and reviewed before marking complete.

### PS-002 — MVP mathematics test set and review rubric

- **Objective:** Establish a repeatable quality gate for the junior-high-to-Grade-10 V1 experience.
- **Inputs:** V1 scope Sections 8–11; `evaluations/quadratic-function-test-set-v0.2-zh.md`; known Q12 defects in explanation examples v0.4.
- **Outputs:** Candidate release-set proposal, correctness and teaching-quality rubric, capability-to-test mapping, regression report format.
- **Dependencies:** Can start immediately. Release-set approval depends on review of candidate items and correction/independent checking of Q12 if included.
- **Acceptance:** Draft candidates remain draft until reviewed; mathematical correctness and teaching quality are assessed separately; test cases map to core capabilities; material errors block approval; pass status has evidence.
- **Current status:** Planned. The 30 candidate items are not approved test items merely by existing.

### PS-003 — Bounded MVP knowledge-graph support

- **Objective:** Supply the knowledge relationships required across the declared junior-high-to-Grade-10 V1 scope, prioritized by actual product problems.
- **Inputs:** DR-005; NORTHSTAR-003 schema; NORTHSTAR-004 relationship semantics; NORTHSTAR-005 representative validation; V1 scope.
- **Outputs:** Minimal schema/query contract or fixture, quadratic-function prerequisite mapping, deferred-capability list.
- **Dependencies:** Reuse NORTHSTAR-003/004/005. A stable minimal contract is sufficient for product consumption; full graph completion is not a development prerequisite.
- **Acceptance:** Mathematical dependency is distinct from textbook sequence; hypotheses are labeled; V1-only relations are included; product can consume required data; recommendations/personalization/full graph are deferred.
- **Current status:** Bounded / planned.

### PS-004 — AI Work System validation

- **Objective:** Validate whether the generic AI Work System improves delivery on a real Northstar task.
- **Inputs:** `K-cristina/ai-work-system`; Northstar `AGENTS.md`, task contract, scope, and evidence; one bounded task.
- **Outputs:** Executed task evidence, independent review, rework/friction findings, justified reusable workflow improvements.
- **Dependencies:** Generic workflows and skills remain in the AI Work System repository. Northstar-specific product context remains here.
- **Acceptance:** Task has clear input/output/scope/acceptance; agent produces inspectable artifacts; reviewer is independent; findings are recorded; efficiency claims are evidence-based; no speculative system expansion.
- **Current status:** Planned validation, not yet proven effective for this product.

### PS-005 — Core capability contracts and product-support handoff

- **Objective:** Make third-layer outputs consumable by core product development through explicit contracts and traceability.
- **Inputs:** V1 scope; NORTHSTAR-006 capability/engine boundaries; NORTHSTAR-007 MVP scope/release gate; outputs from PS-001/002/003.
- **Outputs:** Capability-to-support traceability matrix; input/output/error/uncertainty contracts; acceptance and handoff checklist.
- **Dependencies:** Can start from approved V1 scope and existing NORTHSTAR-006/007 drafts; refine as implementation boundaries become concrete.
- **Acceptance:** Each V1 capability has purpose, input, output, failure/uncertainty behavior, and acceptance evidence; tests map to capabilities; support dependencies are minimal; contract changes are versioned; integration is not claimed before the consuming module is tested.
- **Current status:** Planned. Prioritize the first end-to-end user journey.

## 4. Parallel execution and dependency rules

| Product development activity | Support work that runs in parallel | Blocking rule |
|---|---|---|
| Problem input and interpretation | PS-002 test cases for text/image interpretation; PS-005 input/error contract | Do not block a clickable prototype on the full curriculum graph |
| Mathematical structure analysis | PS-001 scope/source handoff; PS-003 minimal knowledge contract; PS-002 structural test cases | Only required V1 knowledge facts/relations may gate a specific feature |
| Strategy selection and reasoning | PS-002 correctness/reasoning rubric; PS-005 output contract | Mathematical correctness gate blocks release approval, not early prototyping |
| Formula/graph/visual explanation | PS-002 symbolic/visual consistency cases; PS-005 visual output contract | Do not require visualization for every problem |
| Mathematical validation | PS-002 regression suite and review process | Material math errors block approval |
| Development workflow | PS-004 real-task validation | AI Work System expansion requires evidence of product-delivery value |

## 5. Priority and sequencing

### P0 — Start now
1. PS-005: define contracts for the first end-to-end journey.
2. PS-002: establish initial test cases and review rubric alongside implementation.
3. PS-001: close curriculum source and coverage handoff; freeze the V1 boundary.

### P1 — Bounded parallel work
4. PS-003: define only the knowledge graph subset required by V1.
5. PS-004: validate the AI Work System on one real, bounded delivery task.

### Deferred
- Full junior-high/senior-high knowledge graph completion.
- Full curriculum mapping beyond the V1 boundary.
- Large-scale question-bank construction.
- Personalized recommendation, adaptive tutoring, and student mastery systems.
- Advanced AI Work System automation without demonstrated need.

## 6. Definition of done

A workstream may be closed only when:
- its outputs exist at the canonical path;
- acceptance criteria are checked against evidence;
- unresolved issues and limitations are documented;
- an independent review is recorded where mathematical or product correctness is involved;
- linked product tasks are updated;
- no out-of-scope V1 expansion has been introduced.

A document being written, an issue being closed, or an agent reporting success is not by itself evidence of completion.

## 7. Project-level operating review

Review the five workstreams at each meaningful product milestone. The review asks:
1. Which core product capability did this support work unblock or improve?
2. What evidence shows that it improved correctness, delivery speed, or reviewability?
3. What work is now unnecessary and should stop?
4. What new dependency has emerged from actual product development?
5. Is the next user-visible product milestone still moving forward?

The governing success measure is earlier delivery of a usable Northstar experience with reliable mathematical explanations, not completion of the support system itself.


## Approved scope amendment — DR-006 (2026-12-12)

DR-006 replaces the quadratic-functions-only V1 boundary. V1 targets Grade 10 students and covers junior-high prerequisite mathematics through Grade 10 mathematics. Quadratic functions remain the existing technical validation module. PS-001, PS-002, PS-003 and PS-005 must be re-baselined to this scope. Full senior-high curriculum coverage beyond Grade 10 remains out of scope unless separately approved. No topic is product-supported solely because it exists in the curriculum inventory or knowledge graph.
