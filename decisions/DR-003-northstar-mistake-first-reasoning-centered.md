# DR-003 — Northstar: Mistake-First, Reasoning-Centered Product Framing

- Date: 2026-12-11
- Status: Accepted — approved by project owner on 2026-12-11; learning hypotheses remain subject to validation
- Decision owner: Project owner
- Related documents:
  - `product/product-definition-northstar-v0.2.md`
  - `product/product-definition-v0.1.md` (historical graph-exploration framing)
  - `decisions/DR-001-initial-product-direction.md`
  - `decisions/DR-002-difficulty-led-product-structure.md`
  - `tasks/TASK-002-discovery-validation-spec.md`

## Context

The earlier product framing drifted toward a dynamic quadratic-function graph exploration tool. A separate decision also placed problem-solving difficulty categories near the center of the student-facing product structure.

The project owner clarified the intended Northstar direction:

- The student's mistake or unsolved problem is the product entry point.
- The system should use mathematical reasoning to provide a solution, potentially with multiple valid approaches.
- Number-shape connections are important, but should be selected when appropriate rather than forced onto every problem.
- The product should help the student understand the reasoning, not merely display a final answer.

This clarification changes the product's organizing principle. It is not a small feature addition to the previous graph-first definition.

## Decision approved

Adopt a **mistake-first, reasoning-centered** product framing for Northstar:

1. The primary student workflow starts with a submitted math problem.
2. The system interprets the mathematical structure before constructing solution paths.
3. It provides one or more valid and applicable approaches, selected according to the problem's structure.
4. It explains the mathematical basis and conditions of each approach and compares methods when comparison adds value.
5. Visual and dynamic representations are used when they clarify mathematical relationships; they are not mandatory for every problem.
6. The experience includes a way to test whether the student understands the reasoning and can apply it independently.
7. Student difficulty and error categories remain internal diagnostic models, not the primary student navigation or product identity.
8. Grade, textbook, curriculum, and prerequisite relationships remain knowledge-content metadata.

## Input and diagnostic boundary

- Required: the problem statement.
- Optional and strongly valuable: student's answer, working, and self-reported point of confusion.
- Problem-only input supports problem analysis and solution generation, but does not support a reliable claim about why an individual student made an error.
- Student-specific error analysis must be grounded in observable work and expressed with uncertainty where evidence is incomplete.

## Multi-path solution principle

"Multiple solutions" means multiple genuinely distinct, mathematically valid and applicable reasoning paths where they exist. It does not mean generating a fixed number of answers for every problem.

Each path should expose:
- why the method is appropriate;
- mathematical justification and required conditions;
- essential reasoning steps;
- limitations or likely failure points;
- what the method makes easier to understand.

Correctness and applicability take priority over path count.

## Relationship to DR-002

DR-002 remains useful as an internal diagnostic and content-model principle:
- reasoning difficulties can occur across knowledge points and grades;
- grade and curriculum details are metadata;
- observed difficulty should be grounded in student work.

However, its proposal to organize the primary student-facing product structure around difficulty categories is superseded by this proposed mistake-first workflow. Difficulty categories should support analysis behind the workflow rather than replace it.

## Relationship to DR-001

DR-001 remains a historical record of the initial graph-exploration hypothesis and the choice of quadratic functions as an initial experimental topic. It should not be interpreted as proof that Northstar is fundamentally a graph-first product.

## Validation implication

The first validation should not ask only whether dynamic graph interaction works. It should examine whether a structured explanation of a mistake — mathematical structure, valid solution path(s), method comparison, and relevant visualization — helps students understand and independently solve a related problem better than a conventional single worked solution.

The initial quadratic-function scope can be retained as a bounded validation unit. It is not a permanent product boundary.

## Revisit conditions

Revisit this framing if:
- students do not naturally bring mistakes or unsolved problems as a useful entry point;
- solution-path explanations do not improve understanding or independent performance;
- the cost and error rate of mathematical interpretation or solution verification make the workflow impractical;
- research shows a different entry point or learning mechanism creates greater validated value.


## Explanation design principle proposed by the project owner

Northstar explanations should make the reasoning process visible, not merely display correct operations. The explanation design has three required dimensions:

1. **Strategic motivation:** explain why a step is considered, which problem cue motivates it, what goal it serves, why the method is suitable, and which assumptions need checking.
2. **Error branches and counterexamples:** expose relevant tempting but invalid inferences, missing conditions, and counterexamples. Examples include confusing necessary and sufficient conditions, dividing by a possibly zero expression, changing the domain through transformations, and assuming every stationary point is an extremum.
3. **Learner generation and testing:** do not always reveal the full solution immediately. At meaningful decision points, ask the student to predict, choose, justify, or test a step; use their response for targeted feedback and another attempt.

The learning loop is: attempt → reveal a reasoning gap → targeted explanation → revise → independent application.

These principles should be implemented with progressive disclosure. Do not overwhelm students with every possible error branch; prioritize errors evidenced in the student's work or highly relevant to the item.

Explanation quality should be evaluated separately from mathematical correctness, including strategic transparency, correction of relevant error models, and meaningful learner agency.


## Educational purpose and scope of transfer

The project owner's core purpose is to help high-school students improve mathematics performance while developing mathematical thinking that can be reused beyond a particular problem, topic, grade, or textbook.

The product has three levels of purpose:
1. **Near-term outcome:** improve high-school mathematics learning and assessment performance.
2. **Core educational objective:** develop transferable ways of noticing structure, representing relationships, decomposing problems, selecting strategies, reasoning logically, checking conditions, using counterexamples, and verifying conclusions.
3. **Long-term value:** support independent problem solving in unfamiliar contexts, not only repetition of practiced question types.

High-school mathematics is the initial learning and validation environment, not the boundary of the intended thinking capabilities.

The capability list is a working model, not a fixed universal taxonomy. Mathematical thinking is reusable but not context-free: applying it to a new problem still depends on relevant knowledge, interpretation, and adaptation. Therefore transfer must be demonstrated across different topics, representations, and surface contexts rather than assumed.

Evaluate both curriculum performance and evidence of reasoning/transfer. Do not equate a score increase on practiced items with broad mathematical-thinking development.
