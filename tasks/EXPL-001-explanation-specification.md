# EXPL-001 — Northstar Explanation Specification

- **Task ID**: EXPL-001
- **Status**: In progress
- **Approved by**: Project owner
- **Approved on**: 2026-12-11
- **Owner**: Project owner
- **Related**:
  - [Northstar Product Definition v0.2](../product/product-definition-northstar-v0.2.md)
  - [DR-003](../decisions/DR-003-northstar-mistake-first-reasoning-centered.md)
  - [TASK-002](./TASK-002-discovery-validation-spec.md)
  - [Explanation Specification v0.1](../specifications/explanation-specification-v0.1.md)

## Objective

Turn the three owner-approved explanation principles into an executable and reviewable instructional specification:

1. Explain why a strategic step or method is considered.
2. Expose relevant invalid reasoning branches and use counterexamples or condition checks to correct them.
3. Preserve meaningful opportunities for learners to generate, justify, and test reasoning through progressive disclosure.

The specification must support both near-term high-school mathematics learning outcomes and the longer-term goal of transferable mathematical thinking. It must not claim that transfer has been achieved without evidence.

## Scope

### In scope
- Define a reusable explanation structure for a single math problem.
- Define when and how to explain strategic motivation.
- Define how to select and present likely error branches.
- Define learner prompts, response interpretation, feedback, and progressive reveal.
- Define mathematical correctness and applicability gates.
- Define an explanation-quality rubric separate from answer correctness.
- Produce five reviewed candidate examples from the quadratic-function item bank.
- Prepare the examples for independent teacher review.

### Out of scope
- Building the full AI tutor or adaptive learning system.
- Automatic unrestricted generation of questions or solution paths.
- Full curriculum coverage.
- UI implementation, animation engine, account system, or subscription.
- Claiming broad mathematical-thinking transfer from one topic or a small pilot.

## Inputs
- Approved Northstar Product Definition v0.2.
- Accepted DR-003.
- Existing quadratic-function test-set draft.
- Student work and error evidence when available. Problem-only examples must not be presented as student-specific diagnoses.

## Work plan

1. **Specify the explanation unit**
   - Define the problem interpretation, structure, strategy, reasoning, condition checks, and learning-check components.
2. **Specify strategic motivation**
   - For each important strategic move, connect a visible problem cue to the goal, selected method, justification, and applicable conditions.
3. **Specify error-branch selection**
   - Prioritize errors evidenced in student work or verified as relevant to the item.
   - Include the tempting inference, why it fails, the missing condition, and a counterexample or check where useful.
4. **Specify learner agency**
   - Identify decision points where students predict, choose, justify, complete, or verify.
   - Define progressive reveal and targeted feedback rules.
5. **Specify quality and correctness gates**
   - Separate mathematical correctness from explanation quality.
   - Define rejection conditions for invalid algebra, missing domain restrictions, unsupported diagnosis, and misleading transfer claims.
6. **Create five candidate examples**
   - Candidate items: Q03, Q07, Q11, Q12, and Q13.
   - Confirm item suitability and mathematical correctness before treating any example as a golden example.
7. **Prepare teacher review**
   - Provide a rubric, record reviewer feedback, revise, and preserve unresolved disagreements.

## Deliverables

- `specifications/explanation-specification-v0.1.md`
- `evaluations/explanation-examples-v0.1.md`
- Teacher-review rubric and review record (may be included with the examples initially).

## Acceptance criteria

EXPL-001 is complete only when:

- [ ] The explanation structure is explicit and usable across the five selected item types.
- [ ] Strategic steps explain the cue, goal, method choice, justification, and relevant assumptions.
- [ ] Error branches are relevant, mathematically valid, and not invented as student diagnoses without student evidence.
- [ ] Learner prompts require meaningful reasoning rather than recall of the immediately displayed answer.
- [ ] Progressive disclosure rules define what is revealed before and after a learner attempt.
- [ ] Mathematical correctness and explanation quality have separate review criteria.
- [ ] Five candidate examples are complete and independently checked for mathematical correctness.
- [ ] Teacher review feedback is recorded and critical issues are resolved or explicitly left open.
- [ ] The specification states its limitations and does not claim proven learning gains.

## Dependencies and risks

- The current 30-item quadratic test set is a draft; selected items may need revision after teacher review.
- The quality rubric is a working instrument and may need calibration between reviewers.
- The specification can define intended learning behavior, but only student testing can establish whether it works in practice.

## Exit decision

At completion, review the specification and examples before deciding whether to proceed to a student pilot. Completion of EXPL-001 does not itself authorize broad MVP development.
